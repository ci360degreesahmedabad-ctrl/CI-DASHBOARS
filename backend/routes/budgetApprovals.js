const express = require('express');
const mongoose = require('mongoose');
const BudgetApproval = mongoose.models.BudgetApproval || require('../models/BudgetApproval');
const { verifyToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Accessible to Admin, Superadmin, Employee, and Accounts dashboards
router.use(verifyToken);
router.use(requireRole('superadmin', 'admin', 'employee', 'accounts'));

function sanitizeRows(rawRows) {
  if (!Array.isArray(rawRows)) return [];
  return rawRows.map((r, idx) => ({
    no: idx + 1,
    task: r && r.task ? String(r.task).trim() : '',
    quantity: r && r.quantity ? String(r.quantity).trim() : ''
  }));
}

function sanitizeStatus(s) {
  return (s === 'Approved' || s === 'Rejected' || s === 'Pending') ? s : 'Pending';
}

// GET /api/budget-approvals
router.get('/', async (req, res) => {
  try {
    const docs = await BudgetApproval.find({ isDeleted: { $ne: true } })
      .sort({ createdAt: -1 })
      .lean();
    res.json(docs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load budget approvals: ' + err.message });
  }
});

// GET /api/budget-approvals/:id
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid budget approval ID' });
    }
    const doc = await BudgetApproval.findOne({ _id: req.params.id, isDeleted: { $ne: true } }).lean();
    if (!doc) return res.status(404).json({ error: 'Budget approval not found' });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load budget approval: ' + err.message });
  }
});

// POST /api/budget-approvals
router.post('/', async (req, res) => {
  try {
    const {
      date,
      vendorName,
      taskDeliverables,
      rows,
      amount,
      justification,
      approver1Name,
      approver1Status,
      approver2Name,
      approver2Status,
      approver3Name,
      approver3Status,
      clientServicingName,
      clientServicingRole,
      footerNotes,
      attachments
    } = req.body;

    const doc = new BudgetApproval({
      date: date ? String(date).trim() : '',
      vendorName: vendorName ? String(vendorName).trim() : '',
      taskDeliverables: taskDeliverables ? String(taskDeliverables).trim() : '',
      rows: sanitizeRows(rows),
      amount: amount ? String(amount).trim() : '',
      justification: justification ? String(justification).trim() : '',
      approver1Name: approver1Name !== undefined ? String(approver1Name).trim() : 'Pramit Ghosh',
      approver1Status: sanitizeStatus(approver1Status),
      approver2Name: approver2Name !== undefined ? String(approver2Name).trim() : 'Aashit Shah',
      approver2Status: sanitizeStatus(approver2Status),
      approver3Name: approver3Name !== undefined ? String(approver3Name).trim() : 'Urna Banerji',
      approver3Status: sanitizeStatus(approver3Status),
      clientServicingName: clientServicingName !== undefined ? String(clientServicingName).trim() : (req.user.name || ''),
      clientServicingRole: clientServicingRole !== undefined ? String(clientServicingRole).trim() : 'Client Servicing',
      footerNotes: footerNotes ? String(footerNotes).trim() : '',
      attachments: Array.isArray(attachments) ? attachments : [],
      createdBy: req.user._id,
      createdByName: req.user.name || 'User',
      updatedBy: req.user._id,
      updatedByName: req.user.name || 'User'
    });

    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create budget approval: ' + err.message });
  }
});

// PUT /api/budget-approvals/:id
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid budget approval ID' });
    }
    const doc = await BudgetApproval.findOne({ _id: req.params.id, isDeleted: { $ne: true } });
    if (!doc) return res.status(404).json({ error: 'Budget approval not found' });

    const {
      date,
      vendorName,
      taskDeliverables,
      rows,
      amount,
      justification,
      approver1Name,
      approver1Status,
      approver2Name,
      approver2Status,
      approver3Name,
      approver3Status,
      clientServicingName,
      clientServicingRole,
      footerNotes,
      attachments
    } = req.body;

    if (date !== undefined) doc.date = String(date).trim();
    if (vendorName !== undefined) doc.vendorName = String(vendorName).trim();
    if (taskDeliverables !== undefined) doc.taskDeliverables = String(taskDeliverables).trim();
    if (Array.isArray(rows)) doc.rows = sanitizeRows(rows);
    if (amount !== undefined) doc.amount = String(amount).trim();
    if (justification !== undefined) doc.justification = String(justification).trim();
    if (approver1Name !== undefined) doc.approver1Name = String(approver1Name).trim();
    if (approver1Status !== undefined) doc.approver1Status = sanitizeStatus(approver1Status);
    if (approver2Name !== undefined) doc.approver2Name = String(approver2Name).trim();
    if (approver2Status !== undefined) doc.approver2Status = sanitizeStatus(approver2Status);
    if (approver3Name !== undefined) doc.approver3Name = String(approver3Name).trim();
    if (approver3Status !== undefined) doc.approver3Status = sanitizeStatus(approver3Status);
    if (clientServicingName !== undefined) doc.clientServicingName = String(clientServicingName).trim();
    if (clientServicingRole !== undefined) doc.clientServicingRole = String(clientServicingRole).trim();
    if (footerNotes !== undefined) doc.footerNotes = String(footerNotes).trim();
    if (Array.isArray(attachments)) doc.attachments = attachments;

    doc.updatedBy = req.user._id;
    doc.updatedByName = req.user.name || 'User';

    await doc.save();
    res.json(doc);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update budget approval: ' + err.message });
  }
});

// DELETE /api/budget-approvals/:id
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid budget approval ID' });
    }
    const doc = await BudgetApproval.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true, updatedBy: req.user._id, updatedByName: req.user.name || 'User' },
      { new: true }
    );
    if (!doc) return res.status(404).json({ error: 'Budget approval not found' });
    res.json({ ok: true, id: doc._id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete budget approval: ' + err.message });
  }
});

module.exports = router;
