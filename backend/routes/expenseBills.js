const express = require('express');
const mongoose = require('mongoose');
const ExpenseBill = mongoose.models.ExpenseBill || require('../models/ExpenseBill');
const { verifyToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Admin, Superadmin & Accounts dashboards
router.use(verifyToken);
router.use(requireRole('superadmin', 'admin', 'accounts'));

const RESTORE_WINDOW_DAYS = 7;
const RESTORE_WINDOW_MS = RESTORE_WINDOW_DAYS * 24 * 60 * 60 * 1000;

function requireStrictSuperAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'superadmin') {
    return res.status(403).json({ error: 'Only Super Admin can view or restore deleted expense bill data.' });
  }
  next();
}

async function purgeExpiredDeletedBills() {
  const cutoff = new Date(Date.now() - RESTORE_WINDOW_MS);
  await ExpenseBill.deleteMany({
    isDeleted: true,
    $or: [
      { deletedAt: { $lte: cutoff } },
      { deletedAt: null, updatedAt: { $lte: cutoff } }
    ]
  });
}

function getBillMonthKeyServer(b) {
  const raw = String(b.sheetDate || (b.createdAt ? new Date(b.createdAt).toISOString().slice(0, 10) : '')).trim();
  const m = raw.match(/^(\d{4}-\d{2})/);
  return m ? m[1] : '';
}

function sanitizeRows(rawRows) {
  if (!Array.isArray(rawRows)) return [];
  return rawRows.map((r, idx) => {
    const amt = (r && r.amount !== '' && r.amount !== null && r.amount !== undefined && !isNaN(Number(r.amount)))
      ? Number(r.amount)
      : null;
    const orig = (r && (r.originalBillReceived === 'Yes' || r.originalBillReceived === 'No'))
      ? r.originalBillReceived
      : '';
    return {
      srNo: idx + 1,
      date: r && r.date ? String(r.date).trim() : '',
      vendorName: r && r.vendorName ? String(r.vendorName).trim() : '',
      billNo: r && r.billNo ? String(r.billNo).trim() : '',
      amount: amt,
      particulars: r && r.particulars ? String(r.particulars).trim() : '',
      originalBillReceived: orig,
      remarks: r && r.remarks ? String(r.remarks).trim() : ''
    };
  });
}

function calcTotal(rows) {
  return rows.reduce((sum, r) => sum + (typeof r.amount === 'number' && !isNaN(r.amount) ? r.amount : 0), 0);
}

// GET /api/expense-bills - List all non-deleted sheets sorted client-wise
router.get('/', async (req, res) => {
  try {
    const bills = await ExpenseBill.find({ isDeleted: { $ne: true } })
      .sort({ clientName: 1, sheetDate: -1, createdAt: -1 })
      .lean();
    res.json(bills);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load expense bills: ' + err.message });
  }
});

// GET /api/expense-bills/deleted - Super Admin only: list soft-deleted sheets within the 7-day restore window
router.get('/deleted', requireStrictSuperAdmin, async (req, res) => {
  try {
    await purgeExpiredDeletedBills();
    const cutoff = new Date(Date.now() - RESTORE_WINDOW_MS);
    const deleted = await ExpenseBill.find({
      isDeleted: true,
      $or: [
        { deletedAt: { $gt: cutoff } },
        { deletedAt: null, updatedAt: { $gt: cutoff } }
      ]
    })
      .sort({ deletedAt: -1, updatedAt: -1 })
      .lean();

    const now = Date.now();
    const enriched = deleted.map(b => {
      const delTime = new Date(b.deletedAt || b.updatedAt || now).getTime();
      const expiresAt = new Date(delTime + RESTORE_WINDOW_MS);
      const msLeft = Math.max(0, expiresAt.getTime() - now);
      const daysRemaining = Math.max(1, Math.ceil(msLeft / (24 * 60 * 60 * 1000)));
      return {
        ...b,
        deletedAt: b.deletedAt || b.updatedAt,
        expiresAt,
        daysRemaining
      };
    });

    res.json({
      retentionDays: RESTORE_WINDOW_DAYS,
      total: enriched.length,
      items: enriched
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load deleted expense bills: ' + err.message });
  }
});

// POST /api/expense-bills/bulk-delete - Soft delete all sheets for a selected month or selected IDs
router.post('/bulk-delete', async (req, res) => {
  try {
    const { month, ids } = req.body || {};
    const now = new Date();
    const actorName = req.user.name || req.user.email || 'Admin';
    let targetIds = [];

    if (Array.isArray(ids) && ids.length > 0) {
      targetIds = ids.filter(id => mongoose.Types.ObjectId.isValid(id));
      if (!targetIds.length) {
        return res.status(400).json({ error: 'No valid expense bill IDs provided.' });
      }
    } else if (month && /^\d{4}-\d{2}$/.test(String(month).trim())) {
      const targetMonth = String(month).trim();
      const activeBills = await ExpenseBill.find({ isDeleted: { $ne: true } })
        .select('_id sheetDate createdAt')
        .lean();
      targetIds = activeBills
        .filter(b => getBillMonthKeyServer(b) === targetMonth)
        .map(b => b._id);
    } else {
      return res.status(400).json({ error: 'Please specify a valid month (YYYY-MM) or list of sheet IDs to delete.' });
    }

    if (targetIds.length === 0) {
      return res.json({ ok: true, deletedCount: 0, retentionDays: RESTORE_WINDOW_DAYS });
    }

    const result = await ExpenseBill.updateMany(
      { _id: { $in: targetIds }, isDeleted: { $ne: true } },
      {
        $set: {
          isDeleted: true,
          deletedAt: now,
          deletedBy: req.user._id,
          deletedByName: actorName,
          updatedBy: req.user._id,
          updatedByName: actorName
        }
      }
    );

    res.json({
      ok: true,
      deletedCount: result.modifiedCount || 0,
      retentionDays: RESTORE_WINDOW_DAYS
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete expense bills: ' + err.message });
  }
});

// POST /api/expense-bills/restore/:id - Super Admin only: restore a single deleted sheet within 7 days
router.post('/restore/:id', requireStrictSuperAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid expense bill ID' });
    }
    await purgeExpiredDeletedBills();

    const doc = await ExpenseBill.findOne({ _id: req.params.id, isDeleted: true });
    if (!doc) {
      return res.status(404).json({ error: 'Deleted expense bill not found or 7-day restore window has expired.' });
    }

    const delTime = new Date(doc.deletedAt || doc.updatedAt || 0).getTime();
    if (Date.now() - delTime > RESTORE_WINDOW_MS) {
      await ExpenseBill.findByIdAndDelete(doc._id);
      return res.status(410).json({ error: 'This record is past the 7-day restore window and can no longer be restored.' });
    }

    doc.isDeleted = false;
    doc.deletedAt = null;
    doc.deletedBy = null;
    doc.deletedByName = '';
    doc.updatedBy = req.user._id;
    doc.updatedByName = req.user.name || 'Super Admin';
    await doc.save();

    res.json({ ok: true, id: doc._id, message: 'Expense bill sheet restored successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to restore expense bill: ' + err.message });
  }
});

// POST /api/expense-bills/restore-bulk - Super Admin only: restore by month, IDs, or all within 7 days
router.post('/restore-bulk', requireStrictSuperAdmin, async (req, res) => {
  try {
    await purgeExpiredDeletedBills();
    const { month, ids, all } = req.body || {};
    const cutoff = new Date(Date.now() - RESTORE_WINDOW_MS);

    const eligible = await ExpenseBill.find({
      isDeleted: true,
      $or: [
        { deletedAt: { $gt: cutoff } },
        { deletedAt: null, updatedAt: { $gt: cutoff } }
      ]
    })
      .select('_id sheetDate createdAt')
      .lean();

    let targetIds = [];
    if (all === true) {
      targetIds = eligible.map(b => b._id);
    } else if (Array.isArray(ids) && ids.length > 0) {
      const idSet = new Set(ids.map(String));
      targetIds = eligible.filter(b => idSet.has(String(b._id))).map(b => b._id);
    } else if (month && /^\d{4}-\d{2}$/.test(String(month).trim())) {
      const targetMonth = String(month).trim();
      targetIds = eligible.filter(b => getBillMonthKeyServer(b) === targetMonth).map(b => b._id);
    } else {
      return res.status(400).json({ error: 'Specify month, ids, or all:true to restore.' });
    }

    if (targetIds.length === 0) {
      return res.json({ ok: true, restoredCount: 0 });
    }

    const result = await ExpenseBill.updateMany(
      { _id: { $in: targetIds }, isDeleted: true },
      {
        $set: {
          isDeleted: false,
          deletedAt: null,
          deletedBy: null,
          deletedByName: '',
          updatedBy: req.user._id,
          updatedByName: req.user.name || 'Super Admin'
        }
      }
    );

    res.json({
      ok: true,
      restoredCount: result.modifiedCount || 0
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to restore expense bills: ' + err.message });
  }
});

// DELETE /api/expense-bills/permanent/:id - Super Admin only: permanently remove a soft-deleted sheet
router.delete('/permanent/:id', requireStrictSuperAdmin, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid expense bill ID' });
    }
    const deleted = await ExpenseBill.findOneAndDelete({ _id: req.params.id, isDeleted: true });
    if (!deleted) return res.status(404).json({ error: 'Deleted expense bill not found' });
    res.json({ ok: true, id: deleted._id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to permanently delete expense bill: ' + err.message });
  }
});

// GET /api/expense-bills/:id - Get single sheet
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid expense bill ID' });
    }
    const bill = await ExpenseBill.findOne({ _id: req.params.id, isDeleted: { $ne: true } }).lean();
    if (!bill) return res.status(404).json({ error: 'Expense bill sheet not found' });
    res.json(bill);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch expense bill: ' + err.message });
  }
});

// POST /api/expense-bills - Create new sheet
router.post('/', async (req, res) => {
  try {
    const {
      sheetDate,
      clientId,
      clientName,
      totalRevenue,
      rows,
      description,
      attachmentNote,
      attachments
    } = req.body;

    const cleanRows = sanitizeRows(rows);
    const totalAmount = calcTotal(cleanRows);
    const revNum = (totalRevenue !== '' && totalRevenue !== null && totalRevenue !== undefined && !isNaN(Number(totalRevenue)))
      ? Number(totalRevenue)
      : 0;

    const doc = new ExpenseBill({
      sheetDate: sheetDate ? String(sheetDate).trim() : '',
      clientId: (clientId && mongoose.Types.ObjectId.isValid(clientId)) ? clientId : null,
      clientName: clientName ? String(clientName).trim() : '',
      totalRevenue: revNum,
      rows: cleanRows,
      description: description ? String(description).trim() : '',
      attachmentNote: attachmentNote !== undefined ? String(attachmentNote).trim() : 'Attachment Vendor Bill',
      attachments: Array.isArray(attachments) ? attachments : [],
      totalAmount,
      createdBy: req.user._id,
      createdByName: req.user.name || 'Admin',
      updatedBy: req.user._id,
      updatedByName: req.user.name || 'Admin'
    });

    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save expense bill: ' + err.message });
  }
});

// PUT /api/expense-bills/:id - Update existing sheet
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid expense bill ID' });
    }
    const doc = await ExpenseBill.findOne({ _id: req.params.id, isDeleted: { $ne: true } });
    if (!doc) return res.status(404).json({ error: 'Expense bill sheet not found' });

    const {
      sheetDate,
      clientId,
      clientName,
      totalRevenue,
      rows,
      description,
      attachmentNote,
      attachments
    } = req.body;

    if (sheetDate !== undefined) doc.sheetDate = String(sheetDate).trim();
    if (clientId !== undefined) doc.clientId = (clientId && mongoose.Types.ObjectId.isValid(clientId)) ? clientId : null;
    if (clientName !== undefined) doc.clientName = String(clientName).trim();
    if (totalRevenue !== undefined) {
      doc.totalRevenue = (totalRevenue !== '' && totalRevenue !== null && !isNaN(Number(totalRevenue)))
        ? Number(totalRevenue)
        : 0;
    }
    if (Array.isArray(rows)) {
      doc.rows = sanitizeRows(rows);
      doc.totalAmount = calcTotal(doc.rows);
    }
    if (description !== undefined) doc.description = String(description).trim();
    if (attachmentNote !== undefined) doc.attachmentNote = String(attachmentNote).trim();
    if (Array.isArray(attachments)) doc.attachments = attachments;

    doc.updatedBy = req.user._id;
    doc.updatedByName = req.user.name || 'Admin';

    await doc.save();
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update expense bill: ' + err.message });
  }
});

// DELETE /api/expense-bills/:id - Soft delete sheet (restorable by Super Admin for 7 days)
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid expense bill ID' });
    }
    const actorName = req.user.name || req.user.email || 'Admin';
    const doc = await ExpenseBill.findByIdAndUpdate(
      req.params.id,
      {
        isDeleted: true,
        deletedAt: new Date(),
        deletedBy: req.user._id,
        deletedByName: actorName,
        updatedBy: req.user._id,
        updatedByName: actorName
      },
      { new: true }
    );
    if (!doc) return res.status(404).json({ error: 'Expense bill sheet not found' });
    res.json({ ok: true, id: doc._id, retentionDays: RESTORE_WINDOW_DAYS });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete expense bill: ' + err.message });
  }
});

module.exports = router;
