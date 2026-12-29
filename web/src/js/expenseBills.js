import {
  apiGet,
  apiPost,
  apiPut,
  apiDelete,
  getUser,
  escapeHtml,
  flashToast,
  fmtINR,
  openModal,
  renderAttachmentUploader,
  bindAttachmentUploader,
  getUploaderAttachments
} from '/src/js/api.js';
import { PROPOSAL_LOGO_DATA_URI } from '/src/js/proposalLogo.js';

const CDN = {
  html2canvas: 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
  jspdf: 'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js',
  xlsx: 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js'
};

function loadScript(src, globalName) {
  if (globalName && window[globalName]) return Promise.resolve(window[globalName]);
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (globalName && window[globalName]) return resolve(window[globalName]);
      existing.addEventListener('load', () => resolve(globalName ? window[globalName] : true));
      existing.addEventListener('error', () => reject(new Error('Failed to load ' + src)));
      return;
    }
    const s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = () => resolve(globalName ? window[globalName] : true);
    s.onerror = () => reject(new Error('Failed to load ' + src));
    document.head.appendChild(s);
  });
}

async function getLogoDataUrl() {
  return PROPOSAL_LOGO_DATA_URI || '/logo.png';
}

function emptyRows(count = 7) {
  return Array.from({ length: count }, (_, idx) => ({
    srNo: idx + 1,
    date: '',
    vendorName: '',
    billNo: '',
    amount: '',
    particulars: '',
    originalBillReceived: '',
    remarks: ''
  }));
}

function formatDisplayDate(d) {
  if (!d) return '';
  const str = String(d).trim();
  const m = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return `${m[3]}-${m[2]}-${m[1]}`;
  return str;
}

function formatAmountCell(val) {
  if (val === '' || val === null || val === undefined || isNaN(Number(val))) return '';
  const num = Number(val);
  return '₹ ' + num.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

function getBillMonthKey(b) {
  const raw = (b.sheetDate || (b.createdAt ? new Date(b.createdAt).toISOString().slice(0, 10) : '')).trim();
  const m = raw.match(/^(\d{4}-\d{2})/);
  return m ? m[1] : '';
}

function formatBillMonthLabel(ym) {
  if (!ym) return 'Unspecified';
  const [y, m] = ym.split('-');
  const dt = new Date(Number(y), Number(m) - 1, 1);
  return isNaN(dt.getTime()) ? ym : dt.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

function sanitizeFilePart(str) {
  return String(str || '')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 48) || 'Sheet';
}

function sanitizeSheetTabName(name, fallback = 'Sheet') {
  const cleaned = String(name || '')
    .replace(/[\[\]:*?/\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 31);
  return cleaned || fallback;
}

function computeColWidths(aoa) {
  const widths = [];
  aoa.forEach((row, rIdx) => {
    if (!Array.isArray(row)) return;
    row.forEach((cell, idx) => {
      // Avoid letting a single long banner title in A1 stretch column A excessively
      if (rIdx === 0 && idx === 0 && row.length === 1) return;
      const len = cell === null || cell === undefined ? 0 : String(cell).length;
      widths[idx] = Math.max(widths[idx] || 10, Math.min(42, len + 3));
    });
  });
  return widths.map(wch => ({ wch }));
}

function downloadHtmlExcelFallback(sheets, baseFilename) {
  const htmlParts = sheets.map(s => {
    const rowsHtml = s.aoa.map((row, rIdx) => {
      const cells = (row || []).map(v => {
        const tag = rIdx === 0 ? 'th' : 'td';
        return `<${tag} style="border:1px solid #cbd5e1;padding:5px 8px;">${escapeHtml(v === null || v === undefined ? '' : String(v))}</${tag}>`;
      }).join('');
      return `<tr>${cells}</tr>`;
    }).join('');
    return `<h3>${escapeHtml(s.name)}</h3><table border="1" style="border-collapse:collapse;margin-bottom:20px;">${rowsHtml}</table>`;
  }).join('');

  const doc = `<!doctype html><html><head><meta charset="UTF-8"></head><body>${htmlParts}</body></html>`;
  const blob = new Blob(['\ufeff' + doc], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${baseFilename}.xls`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function writeExcelWorkbook(sheets, baseFilename) {
  try {
    const XLSX = await loadScript(CDN.xlsx, 'XLSX');
    if (XLSX && XLSX.utils && typeof XLSX.writeFile === 'function') {
      const wb = XLSX.utils.book_new();
      const usedNames = new Set();
      sheets.forEach((s, idx) => {
        let tabName = sanitizeSheetTabName(s.name, `Sheet${idx + 1}`);
        let suffix = 2;
        while (usedNames.has(tabName.toLowerCase())) {
          const tail = `_${suffix++}`;
          tabName = tabName.slice(0, 31 - tail.length) + tail;
        }
        usedNames.add(tabName.toLowerCase());
        const ws = XLSX.utils.aoa_to_sheet(s.aoa);
        ws['!cols'] = computeColWidths(s.aoa);
        XLSX.utils.book_append_sheet(wb, ws, tabName);
      });
      XLSX.writeFile(wb, `${baseFilename}.xlsx`);
      return '.xlsx';
    }
  } catch (err) {
    console.warn('SheetJS CDN unavailable, falling back to .xls export:', err);
  }
  downloadHtmlExcelFallback(sheets, baseFilename);
  return '.xls';
}

async function downloadSingleBillExcel(bill, btn) {
  const oldText = btn ? btn.textContent : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Exporting…';
  }
  try {
    const rawRows = Array.isArray(bill.rows) ? bill.rows : [];
    const filledRows = rawRows.filter(r => r && (r.date || r.vendorName || r.billNo || (r.amount !== '' && r.amount != null) || r.particulars || r.originalBillReceived || r.remarks));
    const exportRows = filledRows.length > 0 ? filledRows : rawRows;
    const totalAmt = rawRows.reduce((s, r) => s + (r && r.amount !== '' && r.amount != null && !isNaN(Number(r.amount)) ? Number(r.amount) : 0), 0);
    const rev = Number(bill.totalRevenue) || 0;
    const net = rev - totalAmt;
    const monthLabel = formatBillMonthLabel(getBillMonthKey(bill));

    const aoa = [
      ['EXPENSES AGAINST REVENUE BILL'],
      ['Client Name', bill.clientName || 'Unassigned', '', 'Sheet Date', formatDisplayDate(bill.sheetDate || ''), '', 'Month', monthLabel],
      ['Total Revenue (₹)', rev, '', 'Total Expense (₹)', totalAmt, '', 'Net Revenue (₹)', net],
      [],
      ['Sr. No.', 'Date', 'Vendor Name', 'Bill No.', 'Amount (₹)', 'Activity / Particulars', 'Original Bill Received (Yes / No)', 'Remarks']
    ];

    if (exportRows.length === 0) {
      aoa.push([1, '', 'Empty draft', '', 0, '', '', '']);
    } else {
      exportRows.forEach((r, idx) => {
        const amt = (r.amount !== '' && r.amount !== null && r.amount !== undefined && !isNaN(Number(r.amount))) ? Number(r.amount) : '';
        aoa.push([
          idx + 1,
          formatDisplayDate(r.date || ''),
          r.vendorName || '',
          r.billNo || '',
          amt,
          r.particulars || '',
          r.originalBillReceived || '',
          r.remarks || ''
        ]);
      });
    }

    aoa.push([]);
    aoa.push(['', '', '', 'Total Expense (₹)', totalAmt, 'Total Revenue (₹): ' + rev, 'Net Revenue (₹)', net]);
    if (bill.description) {
      aoa.push(['Description', bill.description]);
    }

    const safeClient = sanitizeFilePart(bill.clientName || 'Unassigned');
    const safeDate = sanitizeFilePart(bill.sheetDate || new Date().toISOString().slice(0, 10));
    const ext = await writeExcelWorkbook(
      [{ name: bill.clientName || 'Expense Bill', aoa }],
      `Expenses_Against_Revenue_${safeClient}_${safeDate}`
    );
    flashToast(`Excel sheet downloaded (${ext}) 📊`);
  } catch (err) {
    console.error('Expense Bill Excel Error:', err);
    flashToast('Failed to export Excel: ' + err.message, true);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = oldText;
    }
  }
}

function formatBillMonthShortName(ym) {
  if (!ym) return 'Unspecified';
  const [y, m] = ym.split('-');
  const dt = new Date(Number(y), Number(m) - 1, 1);
  return isNaN(dt.getTime()) ? ym : dt.toLocaleDateString('en-US', { month: 'long' });
}

function shiftYearMonth(ym, offsetMonths) {
  let y;
  let m;
  if (ym && /^\d{4}-\d{2}$/.test(ym)) {
    [y, m] = ym.split('-').map(Number);
  } else {
    const now = new Date();
    y = now.getFullYear();
    m = now.getMonth() + 1;
  }
  const dt = new Date(y, (m - 1) + Number(offsetMonths || 0), 1);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  return `${yy}-${mm}`;
}

function buildTargetSheetDate(sourceSheetDate, targetYm, dateMode = 'same-day', customDay = 1) {
  if (!targetYm || !/^\d{4}-\d{2}$/.test(targetYm)) return sourceSheetDate || '';
  const [y, m] = targetYm.split('-').map(Number);
  const maxDay = new Date(y, m, 0).getDate();
  let day = 1;
  if (dateMode === 'first') {
    day = 1;
  } else if (dateMode === 'custom') {
    const parsed = parseInt(customDay, 10);
    day = Math.min(maxDay, Math.max(1, isNaN(parsed) ? 1 : parsed));
  } else {
    const match = String(sourceSheetDate || '').trim().match(/^\d{4}-\d{2}-(\d{2})$/);
    const srcDay = match ? parseInt(match[1], 10) : 1;
    day = Math.min(maxDay, Math.max(1, isNaN(srcDay) ? 1 : srcDay));
  }
  return `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function shiftLineItemDateToMonth(itemDate, targetYm) {
  const s = String(itemDate || '').trim();
  const match = s.match(/^\d{4}-\d{2}-(\d{2})$/);
  if (!match || !targetYm || !/^\d{4}-\d{2}$/.test(targetYm)) return s;
  const [y, m] = targetYm.split('-').map(Number);
  const maxDay = new Date(y, m, 0).getDate();
  const day = Math.min(maxDay, Math.max(1, parseInt(match[1], 10)));
  return `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function buildEntriesSheetAoa(titleText, bills, { includeMonthCol = false, clientLabel = 'All Clients', exportedOn = '' } = {}) {
  const aoa = [
    [titleText],
    ['Client Filter', clientLabel, 'Exported On', exportedOn, 'Total Sheets', bills.length],
    [],
    includeMonthCol
      ? ['Sr. No.', 'Month', 'Sheet Date', 'Client Name', 'Total Revenue (₹)', 'Item Date', 'Vendor Name', 'Bill No.', 'Expense Amount (₹)', 'Activity / Particulars', 'Original Bill Received', 'Remarks', 'Net Revenue (₹)', 'Description']
      : ['Sr. No.', 'Sheet Date', 'Client Name', 'Total Revenue (₹)', 'Item Date', 'Vendor Name', 'Bill No.', 'Expense Amount (₹)', 'Activity / Particulars', 'Original Bill Received', 'Remarks', 'Net Revenue (₹)', 'Description']
  ];

  let sr = 1;
  let totalRev = 0;
  let totalExp = 0;

  bills.forEach(b => {
    const mLabel = formatBillMonthLabel(getBillMonthKey(b));
    const rev = Number(b.totalRevenue) || 0;
    const rawRows = Array.isArray(b.rows) ? b.rows : [];
    const filledRows = rawRows.filter(r => r && (r.vendorName || r.billNo || (r.amount !== '' && r.amount != null) || r.particulars || r.remarks));
    const sheetExp = (b.totalAmount !== undefined && b.totalAmount !== null && !isNaN(Number(b.totalAmount)))
      ? Number(b.totalAmount)
      : rawRows.reduce((s, r) => s + (r && r.amount !== '' && r.amount != null && !isNaN(Number(r.amount)) ? Number(r.amount) : 0), 0);
    const sheetNet = rev - sheetExp;

    totalRev += rev;
    totalExp += sheetExp;

    if (filledRows.length === 0) {
      const row = [
        sr++,
        ...(includeMonthCol ? [mLabel] : []),
        formatDisplayDate(b.sheetDate || ''),
        b.clientName || 'Unassigned',
        rev,
        '',
        'Empty draft',
        '',
        0,
        '',
        '',
        '',
        sheetNet,
        b.description || ''
      ];
      aoa.push(row);
    } else {
      filledRows.forEach((r, idx) => {
        const amt = (r.amount !== '' && r.amount !== null && r.amount !== undefined && !isNaN(Number(r.amount))) ? Number(r.amount) : 0;
        const row = [
          sr++,
          ...(includeMonthCol ? [mLabel] : []),
          formatDisplayDate(b.sheetDate || ''),
          b.clientName || 'Unassigned',
          idx === 0 ? rev : '',
          formatDisplayDate(r.date || ''),
          r.vendorName || '',
          r.billNo || '',
          amt,
          r.particulars || '',
          r.originalBillReceived || '',
          r.remarks || '',
          idx === 0 ? sheetNet : '',
          idx === 0 ? (b.description || '') : ''
        ];
        aoa.push(row);
      });
    }
  });

  aoa.push([]);
  if (includeMonthCol) {
    aoa.push(['', '', '', 'GRAND TOTAL', totalRev, '', '', '', totalExp, '', '', '', totalRev - totalExp, '']);
  } else {
    aoa.push(['', '', 'TOTAL', totalRev, '', '', '', totalExp, '', '', '', totalRev - totalExp, '']);
  }
  return aoa;
}

async function downloadMultiBillsExcel(bills, meta = {}, btn) {
  if (!Array.isArray(bills) || bills.length === 0) {
    flashToast('No expense bill records to export', true);
    return;
  }
  const oldText = btn ? btn.textContent : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Exporting Excel…';
  }
  try {
    const isAllMonths = !meta.monthFilter || meta.monthFilter === 'all';
    const scopeLabel = isAllMonths ? 'All Months' : formatBillMonthLabel(meta.monthFilter);
    const clientLabel = meta.clientFilter && meta.clientFilter !== 'all'
      ? (meta.clientFilter === '__unassigned__' ? 'Unassigned Client' : meta.clientFilter)
      : 'All Clients';
    const exportedOn = formatDisplayDate(new Date().toISOString().slice(0, 10));

    // Group bills by month (YYYY-MM)
    const monthGroups = new Map();
    bills.forEach(b => {
      const mKey = getBillMonthKey(b) || '0000-00';
      if (!monthGroups.has(mKey)) {
        monthGroups.set(mKey, {
          key: mKey,
          shortName: formatBillMonthShortName(getBillMonthKey(b)),
          fullLabel: formatBillMonthLabel(getBillMonthKey(b)),
          bills: []
        });
      }
      monthGroups.get(mKey).bills.push(b);
    });

    const sortedGroups = Array.from(monthGroups.values()).sort((a, b) => b.key.localeCompare(a.key));

    // Count how many times each month short name appears across years
    const shortNameCounts = new Map();
    sortedGroups.forEach(g => {
      shortNameCounts.set(g.shortName, (shortNameCounts.get(g.shortName) || 0) + 1);
    });

    const sheets = [];

    // One tab per month named after that month (e.g. "December", or "December 2026" if multiple years share the month)
    sortedGroups.forEach(g => {
      const tabName = (shortNameCounts.get(g.shortName) || 0) > 1 ? g.fullLabel : g.shortName;
      const aoa = buildEntriesSheetAoa(
        `${g.fullLabel.toUpperCase()} — EXPENSES AGAINST REVENUE BILL`,
        g.bills,
        { includeMonthCol: false, clientLabel, exportedOn }
      );
      sheets.push({ name: tabName, aoa });
    });

    // When exporting All Months, also include the combined "All Months Entries" sheet
    if (isAllMonths) {
      const allEntriesAoa = buildEntriesSheetAoa(
        'ALL MONTHS ENTRIES — EXPENSES AGAINST REVENUE BILL',
        bills,
        { includeMonthCol: true, clientLabel, exportedOn }
      );
      sheets.push({ name: 'All Months Entries', aoa: allEntriesAoa });
    }

    const parts = ['Expenses_Against_Revenue', sanitizeFilePart(scopeLabel)];
    if (meta.clientFilter && meta.clientFilter !== 'all') {
      parts.push(sanitizeFilePart(clientLabel));
    }
    parts.push(new Date().toISOString().slice(0, 10));

    const ext = await writeExcelWorkbook(sheets, parts.join('_'));
    flashToast(`Exported ${bills.length} sheet(s) for ${scopeLabel} to Excel (${ext}) 📊`);
  } catch (err) {
    console.error('Multi Expense Bills Excel Error:', err);
    flashToast('Failed to export Excel: ' + err.message, true);
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = oldText;
    }
  }
}

function buildPrintableSheetHTML(bill, logoSrc) {
  const rawRows = Array.isArray(bill.rows) ? bill.rows : [];
  const rowCount = Math.max(1, rawRows.length);
  const displayRows = [];
  for (let i = 0; i < rowCount; i++) {
    const r = rawRows[i] || {};
    displayRows.push({
      srNo: i + 1,
      date: formatDisplayDate(r.date || ''),
      vendorName: r.vendorName || '',
      billNo: r.billNo || '',
      amount: formatAmountCell(r.amount),
      particulars: r.particulars || '',
      originalBillReceived: r.originalBillReceived || '',
      remarks: r.remarks || ''
    });
  }

  const totalAmt = rawRows.reduce((s, r) => s + (r.amount !== '' && r.amount != null && !isNaN(Number(r.amount)) ? Number(r.amount) : 0), 0);

  return `
    <div class="eb-pdf-sheet" style="width:1050px;background:#ffffff;color:#111827;font-family:Arial,Helvetica,sans-serif;padding:24px 28px;box-sizing:border-box;">
      <style>
        .eb-pdf-sheet, .eb-pdf-sheet * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        .eb-pdf-sheet table, .eb-pdf-sheet tr, .eb-pdf-sheet td, .eb-pdf-sheet th {
          font-family: Arial, Helvetica, sans-serif !important;
          box-sizing: border-box !important;
        }
        .eb-pdf-sheet th {
          background: #d1d5db !important;
          color: #111827 !important;
          text-transform: none !important;
          letter-spacing: 0 !important;
        }
        .eb-pdf-sheet td {
          color: #111827 !important;
          background: #ffffff !important;
        }
        .eb-pdf-sheet tr.eb-pdf-total-row td {
          background: #d1d5db !important;
          color: #111827 !important;
        }
      </style>
      <table style="width:100%;border-collapse:collapse;border:1.5px solid #1f2937;table-layout:fixed;">
        <colgroup>
          <col style="width:7%;">
          <col style="width:11%;">
          <col style="width:16%;">
          <col style="width:10%;">
          <col style="width:11%;">
          <col style="width:18%;">
          <col style="width:14%;">
          <col style="width:13%;">
        </colgroup>
        <!-- Top Header Row -->
        <tr>
          <td colspan="1" style="border:1.2px solid #1f2937;padding:8px 6px;text-align:center;vertical-align:middle;background:#ffffff !important;">
            <img src="${logoSrc}" alt="CI 360" style="width:44px;height:44px;object-fit:contain;display:block;margin:0 auto 3px;" />
            <div style="font-size:11px;font-weight:800;color:#0369a1;letter-spacing:0.3px;">CI <span style="color:#06b6d4;">360°</span></div>
          </td>
          <td colspan="4" style="border:1.2px solid #1f2937;padding:10px 10px;text-align:center;vertical-align:middle;background:#ffffff !important;">
            <div style="font-size:18px;font-weight:800;letter-spacing:0.8px;color:#111827;text-transform:uppercase;">
              EXPENSES AGAINST REVENUE BILL
            </div>
            ${bill.clientName ? `<div style="font-size:12.5px;font-weight:700;color:#1f2937;margin-top:4px;">Client: ${escapeHtml(bill.clientName)}</div>` : ''}
          </td>
          <td colspan="3" style="border:1.2px solid #1f2937;padding:8px 12px;text-align:left;vertical-align:middle;background:#ffffff !important;font-size:12px;font-weight:700;color:#111827;line-height:1.55;">
            <div>Date: <span style="font-weight:600;margin-left:6px;">${escapeHtml(formatDisplayDate(bill.sheetDate || ''))}</span></div>
            ${bill.totalRevenue ? `<div>Total Revenue: <span style="font-weight:700;margin-left:4px;">${escapeHtml(formatAmountCell(bill.totalRevenue))}</span></div>` : ''}
          </td>
        </tr>

        <!-- Column Headers -->
        <tr style="background:#d1d5db !important;">
          <th style="border:1.2px solid #1f2937;padding:9px 5px;font-size:12px;font-weight:700;background:#d1d5db !important;color:#111827 !important;text-align:center;">Sr. No.</th>
          <th style="border:1.2px solid #1f2937;padding:9px 5px;font-size:12px;font-weight:700;background:#d1d5db !important;color:#111827 !important;text-align:center;">Date</th>
          <th style="border:1.2px solid #1f2937;padding:9px 5px;font-size:12px;font-weight:700;background:#d1d5db !important;color:#111827 !important;text-align:center;">Vendor Name</th>
          <th style="border:1.2px solid #1f2937;padding:9px 5px;font-size:12px;font-weight:700;background:#d1d5db !important;color:#111827 !important;text-align:center;">Bill No.</th>
          <th style="border:1.2px solid #1f2937;padding:9px 5px;font-size:12px;font-weight:700;background:#d1d5db !important;color:#111827 !important;text-align:center;">Amount (₹)</th>
          <th style="border:1.2px solid #1f2937;padding:9px 5px;font-size:12px;font-weight:700;background:#d1d5db !important;color:#111827 !important;text-align:center;">Activity / Particulars</th>
          <th style="border:1.2px solid #1f2937;padding:9px 5px;font-size:11.5px;font-weight:700;background:#d1d5db !important;color:#111827 !important;text-align:center;line-height:1.25;">Original Bill<br/>Received (Yes / No)</th>
          <th style="border:1.2px solid #1f2937;padding:9px 5px;font-size:12px;font-weight:700;background:#d1d5db !important;color:#111827 !important;text-align:center;">Remarks</th>
        </tr>

        <!-- Data Rows -->
        ${displayRows.map(r => `
          <tr style="height:34px;background:#ffffff;">
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${r.srNo}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${escapeHtml(r.date)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${escapeHtml(r.vendorName)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;word-break:break-word;">${escapeHtml(r.billNo)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:right;color:#111827;background:#ffffff !important;font-weight:600;">${escapeHtml(r.amount)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${escapeHtml(r.particulars)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;font-weight:600;">${escapeHtml(r.originalBillReceived)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${escapeHtml(r.remarks)}</td>
          </tr>
        `).join('')}

        <!-- Light Grey Divider / Total Bar -->
        <tr class="eb-pdf-total-row" style="background:#d1d5db;height:24px;">
          <td colspan="4" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${totalAmt > 0 ? 'Total Expense :' : ''}
          </td>
          <td style="border:1px solid #1f2937;padding:4px 8px;font-size:12px;font-weight:800;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${totalAmt > 0 ? escapeHtml(formatAmountCell(totalAmt)) : ''}
          </td>
          <td colspan="3" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${(bill.totalRevenue !== '' && bill.totalRevenue !== null && bill.totalRevenue !== undefined && Number(bill.totalRevenue) > 0)
              ? `Total Revenue: ${escapeHtml(formatAmountCell(bill.totalRevenue))} &nbsp;|&nbsp; Net Revenue: ${escapeHtml(formatAmountCell(Number(bill.totalRevenue) - totalAmt))}`
              : ''}
          </td>
        </tr>
      </table>

      ${bill.description ? `
        <div style="margin-top:10px;font-size:12px;color:#111827;white-space:pre-wrap;">
          <strong>Description:</strong> ${escapeHtml(bill.description)}
        </div>
      ` : ''}
      <div style="margin-top:8px;font-size:13px;font-weight:600;color:#111827;">
        Attachment Vendor Bill
      </div>
    </div>
  `;
}

async function downloadExpenseBillPdf(bill, btn) {
  const oldText = btn ? btn.textContent : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Generating PDF…';
  }

  const stage = document.createElement('div');
  stage.style.cssText = 'position:fixed;top:-99999px;left:-99999px;width:1050px;background:#ffffff;z-index:-1;';
  document.body.appendChild(stage);

  try {
    const [h2c, jspdfMod, logoDataUrl] = await Promise.all([
      loadScript(CDN.html2canvas, 'html2canvas'),
      loadScript(CDN.jspdf, 'jspdf'),
      getLogoDataUrl()
    ]);
    const { jsPDF } = jspdfMod || window.jspdf;

    stage.innerHTML = buildPrintableSheetHTML(bill, logoDataUrl);
    const sheetEl = stage.querySelector('.eb-pdf-sheet');

    // Wait for logo image to decode
    const imgs = sheetEl.querySelectorAll('img');
    await Promise.all(Array.from(imgs).map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; })));

    const canvas = await h2c(sheetEl, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'landscape' });
    const pageW = pdf.internal.pageSize.getWidth(); // 297mm
    const pageH = pdf.internal.pageSize.getHeight(); // 210mm
    const margin = 8;
    const maxW = pageW - margin * 2;
    const maxH = pageH - margin * 2;

    let renderW = maxW;
    let renderH = (canvas.height * renderW) / canvas.width;
    if (renderH > maxH) {
      renderH = maxH;
      renderW = (canvas.width * renderH) / canvas.height;
    }
    const x = (pageW - renderW) / 2;
    const y = (pageH - renderH) / 2;

    pdf.addImage(imgData, 'PNG', x, y, renderW, renderH);
    const safeDate = (bill.sheetDate || new Date().toISOString().slice(0, 10)).replace(/[^a-zA-Z0-9_-]/g, '_');
    pdf.save(`Expenses_Against_Revenue_Bill_${safeDate}.pdf`);
    flashToast('PDF downloaded successfully! 📄');
  } catch (err) {
    console.error('Expense Bill PDF Error:', err);
    flashToast('Failed to generate PDF: ' + err.message, true);
  } finally {
    stage.remove();
    if (btn) {
      btn.disabled = false;
      btn.textContent = oldText;
    }
  }
}

async function printExpenseBill(bill) {
  const logoDataUrl = await getLogoDataUrl();
  const html = buildPrintableSheetHTML(bill, logoDataUrl);
  const win = window.open('', '_blank', 'width=1150,height=780');
  if (!win) {
    flashToast('Popup blocked. Please allow popups to print.', true);
    return;
  }
  win.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Expenses Against Revenue Bill - ${escapeHtml(formatDisplayDate(bill.sheetDate || ''))}</title>
        <style>
          @page { size: A4 landscape; margin: 10mm; }
          body { margin: 0; padding: 0; background: #fff; display: flex; justify-content: center; }
          .eb-pdf-sheet { width: 100% !important; max-width: 1050px !important; }
        </style>
      </head>
      <body>
        ${html}
        <script>
          window.onload = function() {
            setTimeout(function() { window.focus(); window.print(); }, 300);
          };
        </script>
      </body>
    </html>
  `);
  win.document.close();
}

export async function initExpenseBills(container) {
  if (!container) return;

  const currentUser = getUser();
  const isSuperAdmin = !!(currentUser && currentUser.role === 'superadmin');

  const state = {
    bills: [],
    clients: [],
    loading: true,
    view: 'list', // 'list' | 'editor'
    editingBill: null,
    search: '',
    clientFilter: 'all',
    monthFilter: 'all',
    selectedIds: new Set(),
    deletedCount: 0
  };

  async function loadBills() {
    state.loading = true;
    render();
    try {
      const [data, clients, deletedMeta] = await Promise.all([
        apiGet('/expense-bills'),
        apiGet('/clients').catch(() => []),
        isSuperAdmin ? apiGet('/expense-bills/deleted').catch(() => null) : Promise.resolve(null)
      ]);
      state.bills = Array.isArray(data) ? data : [];
      state.clients = Array.isArray(clients) ? clients : [];
      if (isSuperAdmin && deletedMeta && typeof deletedMeta.total === 'number') {
        state.deletedCount = deletedMeta.total;
      }
      const validIds = new Set(state.bills.map(b => String(b._id)));
      state.selectedIds.forEach(id => {
        if (!validIds.has(id)) state.selectedIds.delete(id);
      });
    } catch (err) {
      flashToast('Failed to load expense bills: ' + err.message, true);
      state.bills = [];
    } finally {
      state.loading = false;
      render();
    }
  }

  function startNewSheet() {
    const todayIso = new Date().toISOString().slice(0, 10);
    const defaultDate = (state.monthFilter !== 'all' && /^\d{4}-\d{2}$/.test(state.monthFilter) && !todayIso.startsWith(state.monthFilter))
      ? `${state.monthFilter}-01`
      : todayIso;
    state.editingBill = {
      _id: null,
      sheetDate: defaultDate,
      clientId: null,
      clientName: '',
      totalRevenue: '',
      rows: emptyRows(7),
      description: '',
      attachments: []
    };
    state.view = 'editor';
    render();
  }

  function startEditSheet(bill) {
    const clonedRows = Array.isArray(bill.rows) && bill.rows.length > 0
      ? bill.rows.map((r, i) => ({
        srNo: i + 1,
        date: r.date || '',
        vendorName: r.vendorName || '',
        billNo: r.billNo || '',
        amount: r.amount !== null && r.amount !== undefined ? r.amount : '',
        particulars: r.particulars || '',
        originalBillReceived: r.originalBillReceived || '',
        remarks: r.remarks || ''
      }))
      : emptyRows(7);

    state.editingBill = {
      _id: bill._id,
      sheetDate: bill.sheetDate || '',
      clientId: bill.clientId || null,
      clientName: bill.clientName || '',
      totalRevenue: bill.totalRevenue !== null && bill.totalRevenue !== undefined && bill.totalRevenue !== 0 ? bill.totalRevenue : (bill.totalRevenue === 0 ? '' : ''),
      rows: clonedRows,
      description: bill.description || '',
      attachments: Array.isArray(bill.attachments) ? [...bill.attachments] : []
    };
    state.view = 'editor';
    render();
  }

  function getMonthKey(b) {
    const raw = (b.sheetDate || (b.createdAt ? new Date(b.createdAt).toISOString().slice(0, 10) : '')).trim();
    const m = raw.match(/^(\d{4}-\d{2})/);
    return m ? m[1] : '';
  }

  function formatMonthLabel(ym) {
    if (!ym) return '';
    const [y, m] = ym.split('-');
    const dt = new Date(Number(y), Number(m) - 1, 1);
    return isNaN(dt.getTime()) ? ym : dt.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }

  function renderListView() {
    const q = state.search.toLowerCase().trim();
    const uniqueClients = Array.from(new Set(
      state.bills.map(b => (b.clientName || '').trim()).filter(Boolean)
    )).sort((a, b) => a.localeCompare(b));

    const uniqueMonths = Array.from(new Set(
      state.bills.map(getMonthKey).filter(Boolean)
    )).sort((a, b) => b.localeCompare(a));

    const filtered = state.bills
      .filter(b => {
        if (state.clientFilter !== 'all') {
          const cName = (b.clientName || '').trim();
          if (state.clientFilter === '__unassigned__') {
            if (cName) return false;
          } else if (cName.toLowerCase() !== state.clientFilter.toLowerCase()) {
            return false;
          }
        }
        if (state.monthFilter !== 'all') {
          if (getMonthKey(b) !== state.monthFilter) return false;
        }
        if (!q) return true;
        const hay = [
          b.clientName,
          b.sheetDate,
          b.totalRevenue,
          ...(Array.isArray(b.rows) ? b.rows.flatMap(r => [r.vendorName, r.billNo, r.particulars, r.remarks]) : [])
        ].filter(Boolean).join(' ').toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => {
        const ca = (a.clientName || 'zzzz').trim().toLowerCase();
        const cb = (b.clientName || 'zzzz').trim().toLowerCase();
        if (ca !== cb) return ca.localeCompare(cb);
        const da = a.sheetDate || (a.createdAt ? new Date(a.createdAt).toISOString().slice(0, 10) : '');
        const db = b.sheetDate || (b.createdAt ? new Date(b.createdAt).toISOString().slice(0, 10) : '');
        return db.localeCompare(da);
      });

    const totalSheets = filtered.length;
    const grandExpense = filtered.reduce((sum, b) => sum + (Number(b.totalAmount) || 0), 0);
    const grandRevenue = filtered.reduce((sum, b) => sum + (Number(b.totalRevenue) || 0), 0);
    const totalEntries = filtered.reduce((sum, b) => {
      const filled = (b.rows || []).filter(r => r.vendorName || r.billNo || r.amount || r.particulars).length;
      return sum + filled;
    }, 0);

    const selectedFilteredBills = filtered.filter(b => state.selectedIds.has(String(b._id)));
    const selectedAllCount = state.selectedIds.size;
    const allFilteredSelected = filtered.length > 0 && selectedFilteredBills.length === filtered.length;
    const selectedMonthBills = state.monthFilter !== 'all'
      ? state.bills.filter(b => getMonthKey(b) === state.monthFilter)
      : [];

    container.innerHTML = `
      <div class="eb-wrap" style="max-width:1280px;margin:0 auto;">
        <div class="section-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;">
          <div>
            <h2 style="margin:0;font-size:20px;font-weight:800;color:var(--text-1);display:flex;align-items:center;gap:8px;">
              <span>🧾</span> Expenses Against Revenue Bill
            </h2>
            <div style="font-size:12.5px;color:var(--text-3);margin-top:2px;">
              Client-wise expense voucher sheets — fill, edit, duplicate month-wise to future months & export Excel or PDF
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <select id="ebMonthFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${state.monthFilter === 'all' ? 'selected' : ''}>All Months</option>
              ${uniqueMonths.map(ym => `<option value="${escapeHtml(ym)}" ${state.monthFilter === ym ? 'selected' : ''}>${escapeHtml(formatMonthLabel(ym))}</option>`).join('')}
            </select>
            <select id="ebClientFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${state.clientFilter === 'all' ? 'selected' : ''}>All Clients</option>
              ${uniqueClients.map(c => `<option value="${escapeHtml(c)}" ${state.clientFilter === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
              ${state.bills.some(b => !(b.clientName || '').trim()) ? `<option value="__unassigned__" ${state.clientFilter === '__unassigned__' ? 'selected' : ''}>Unassigned Client</option>` : ''}
            </select>
            <input type="text" id="ebSearchInput" class="input" placeholder="🔍 Search client, vendor, bill no..." value="${escapeHtml(state.search)}" style="width:210px;font-size:12.5px;">
            ${state.monthFilter !== 'all' && selectedMonthBills.length > 0 ? `<button type="button" id="ebDeleteMonthBtn" class="btn danger" title="Delete all ${selectedMonthBills.length} sheet(s) in ${escapeHtml(formatMonthLabel(state.monthFilter))} (restorable by Super Admin for 7 days)">🗑️ Delete ${escapeHtml(formatMonthLabel(state.monthFilter))}</button>` : ''}
            ${state.bills.length > 0 ? `<button type="button" id="ebCopyToMonthBtn" class="btn ghost" style="border-color:var(--accent);color:var(--accent);font-weight:700;" title="Duplicate full month or selected sheets into next / future month(s)">📅 Duplicate to Month</button>` : ''}
            ${filtered.length > 0 ? `<button type="button" id="ebExportExcelBtn" class="btn ghost" style="border-color:#10b981;color:#10b981;font-weight:700;" title="Export ${state.monthFilter === 'all' ? 'All Months' : escapeHtml(formatMonthLabel(state.monthFilter))} data to Excel (.xlsx)">📊 Export Excel${state.monthFilter === 'all' ? ' (All Months)' : ''}</button>` : ''}
            ${isSuperAdmin ? `<button type="button" id="ebRestoreTrashBtn" class="btn ghost" style="border-color:#f59e0b;color:#f59e0b;font-weight:700;" title="Super Admin Only: Restore deleted sheets within 7 days">♻️ Restore Deleted${state.deletedCount > 0 ? ` (${state.deletedCount})` : ''}</button>` : ''}
            <button type="button" id="ebNewBtn" class="btn primary">+ New Expense Bill Sheet</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Saved Sheets</div>
            <div class="kpi-value">${totalSheets}</div>
            <div class="kpi-sub">Sorted client-wise</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-value" style="color:#10b981;">${fmtINR(grandRevenue)}</div>
            <div class="kpi-sub">Across displayed client bills</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Billed Expenses</div>
            <div class="kpi-value">${fmtINR(grandExpense)}</div>
            <div class="kpi-sub">Across displayed sheets</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Revenue</div>
            <div class="kpi-value" style="color:${(grandRevenue - grandExpense) >= 0 ? '#10b981' : '#ef4444'};">${fmtINR(grandRevenue - grandExpense)}</div>
            <div class="kpi-sub">Total Revenue − Total Expense</div>
          </div>
        </div>

        ${selectedAllCount > 0 ? `
          <div class="card" style="padding:10px 14px;margin-bottom:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border:1px solid var(--accent);background:rgba(59,130,246,0.08);">
            <div style="font-size:13px;font-weight:700;color:var(--text-1);display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:var(--accent);color:#fff;font-size:11.5px;font-weight:800;">${selectedAllCount}</span>
              <span>sheet${selectedAllCount === 1 ? '' : 's'} selected</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button type="button" id="ebBulkCopyMonthBtn" class="btn small primary">📅 Duplicate Selected to Month</button>
              <button type="button" id="ebBulkExportExcelBtn" class="btn small ghost" style="border-color:#10b981;color:#10b981;font-weight:700;">📊 Export Selected Excel</button>
              <button type="button" id="ebBulkDeleteBtn" class="btn small danger">🗑️ Delete Selected (${selectedAllCount})</button>
              <button type="button" id="ebClearSelBtn" class="btn small ghost">Clear Selection</button>
            </div>
          </div>
        ` : ''}

        ${state.loading ? `<div class="empty">Loading expense bill sheets…</div>` : filtered.length === 0 ? `
          <div class="card" style="padding:42px 24px;text-align:center;">
            <div style="font-size:36px;margin-bottom:10px;">🧾</div>
            <h3 style="margin:0 0 6px;color:var(--text-1);">No Expense Against Revenue Bills Yet</h3>
            <p style="margin:0 0 16px;color:var(--text-3);font-size:13px;">Create your first sheet to log client revenue, vendor bills, and export Excel or landscape PDF.</p>
            <button type="button" id="ebEmptyNewBtn" class="btn primary">+ Create First Sheet</button>
          </div>
        ` : `
          <div class="card" style="overflow-x:auto;">
            <table class="table" style="width:100%;min-width:880px;">
              <thead>
                <tr>
                  <th style="width:36px;text-align:center;">
                    <input type="checkbox" id="ebSelectAllChk" ${allFilteredSelected ? 'checked' : ''} title="Select / Deselect all displayed sheets" style="width:15px;height:15px;cursor:pointer;accent-color:var(--accent);">
                  </th>
                  <th>Client Name</th>
                  <th>Total Revenue</th>
                  <th>Total Expense</th>
                  <th>Net Revenue</th>
                  <th>Sheet Date</th>
                  <th>Vendors / Entries</th>
                  <th>Updated</th>
                  <th style="text-align:right;">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(b => {
      const filledRows = (b.rows || []).filter(r => r.vendorName || r.billNo || r.amount || r.particulars);
      const vendorsPreview = filledRows.map(r => r.vendorName).filter(Boolean).slice(0, 3).join(', ') || 'Empty draft';
      const rev = Number(b.totalRevenue) || 0;
      const exp = Number(b.totalAmount) || 0;
      const net = rev - exp;
      const isSelected = state.selectedIds.has(String(b._id));
      return `
                    <tr style="${isSelected ? 'background:rgba(59,130,246,0.08);' : ''}">
                      <td style="text-align:center;">
                        <input type="checkbox" class="eb-row-chk" data-id="${b._id}" ${isSelected ? 'checked' : ''} title="Select this sheet" style="width:15px;height:15px;cursor:pointer;accent-color:var(--accent);">
                      </td>
                      <td style="font-weight:800;color:var(--text-1);">${escapeHtml(b.clientName || '— Unassigned —')}</td>
                      <td style="font-weight:800;color:#10b981;white-space:nowrap;">${fmtINR(rev)}</td>
                      <td style="font-weight:800;color:var(--accent);white-space:nowrap;">${fmtINR(exp)}</td>
                      <td style="font-weight:800;color:${net >= 0 ? '#10b981' : '#ef4444'};white-space:nowrap;">${fmtINR(net)}</td>
                      <td style="font-weight:600;white-space:nowrap;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span>${escapeHtml(formatDisplayDate(b.sheetDate) || '—')}</span>
                          <button type="button" class="btn small ghost eb-edit-date-btn" data-id="${b._id}" title="Edit Sheet Date" style="padding:2px 6px;font-size:11px;">📅</button>
                        </div>
                      </td>
                      <td>
                        <div style="font-weight:600;color:var(--text-1);">${escapeHtml(vendorsPreview)}${filledRows.length > 3 ? ` +${filledRows.length - 3} more` : ''}</div>
                        <div style="font-size:11.5px;color:var(--text-3);">${filledRows.length} item${filledRows.length === 1 ? '' : 's'}</div>
                      </td>
                      <td style="font-size:11.5px;color:var(--text-3);white-space:nowrap;">${b.updatedAt ? new Date(b.updatedAt).toLocaleDateString('en-IN') : '—'}</td>
                      <td style="text-align:right;white-space:nowrap;">
                        <div style="display:inline-flex;gap:6px;">
                          <button type="button" class="btn small ghost eb-edit-btn" data-id="${b._id}">✏️ Edit</button>
                          <button type="button" class="btn small ghost eb-excel-btn" data-id="${b._id}" style="color:#10b981;" title="Export this sheet to Excel (.xlsx)">📊 Excel</button>
                          <button type="button" class="btn small primary eb-pdf-btn" data-id="${b._id}">📄 PDF</button>
                          <button type="button" class="btn small ghost eb-print-btn" data-id="${b._id}" title="Print">🖨️</button>
                          <button type="button" class="btn small danger eb-del-btn" data-id="${b._id}" title="Delete">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  `;
    }).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    const monthFilterEl = container.querySelector('#ebMonthFilter');
    if (monthFilterEl) {
      monthFilterEl.onchange = (e) => {
        state.monthFilter = e.target.value;
        render();
      };
    }

    const clientFilterEl = container.querySelector('#ebClientFilter');
    if (clientFilterEl) {
      clientFilterEl.onchange = (e) => {
        state.clientFilter = e.target.value;
        render();
      };
    }

    const searchInp = container.querySelector('#ebSearchInput');
    if (searchInp) {
      searchInp.oninput = (e) => {
        state.search = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const nextInp = container.querySelector('#ebSearchInput');
        if (nextInp) {
          nextInp.focus();
          try { nextInp.setSelectionRange(pos, pos); } catch (_) { }
        }
      };
    }

    function openSheetDateModal({ title, subtitle, initialDate, confirmLabel, onConfirm }) {
      const bg = openModal(`
        <div style="padding:6px 4px;max-width:400px;">
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--text-1);">${escapeHtml(title)}</h3>
          ${subtitle ? `<p style="margin:0 0 14px;font-size:12.5px;color:var(--text-3);">${escapeHtml(subtitle)}</p>` : ''}
          <div style="margin-bottom:16px;">
            <label for="ebModalSheetDate" style="display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px;">Sheet Date</label>
            <input type="date" id="ebModalSheetDate" class="input" value="${escapeHtml(initialDate || '')}" style="width:100%;">
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" id="ebDateCancelBtn" class="btn ghost">Cancel</button>
            <button type="button" id="ebDateConfirmBtn" class="btn primary">${escapeHtml(confirmLabel || 'Save Date')}</button>
          </div>
        </div>
      `);
      const cancelBtn = bg.querySelector('#ebDateCancelBtn');
      const confirmBtn = bg.querySelector('#ebDateConfirmBtn');
      const dateInp = bg.querySelector('#ebModalSheetDate');
      if (cancelBtn) cancelBtn.onclick = () => bg.remove();
      if (confirmBtn) {
        confirmBtn.onclick = async () => {
          confirmBtn.disabled = true;
          try {
            await onConfirm(dateInp ? dateInp.value : '');
            bg.remove();
          } catch (err) {
            flashToast(err.message || 'Action failed', true);
            confirmBtn.disabled = false;
          }
        };
      }
    }

    function openCopyToMonthModal(initialMode = null) {
      const selectedBills = state.bills.filter(b => state.selectedIds.has(String(b._id)));
      const hasSelected = selectedBills.length > 0;
      const defaultSourceMonth = (state.monthFilter !== 'all' && uniqueMonths.includes(state.monthFilter))
        ? state.monthFilter
        : (uniqueMonths[0] || new Date().toISOString().slice(0, 7));

      const monthCounts = new Map();
      state.bills.forEach(b => {
        const mk = getMonthKey(b);
        if (mk) monthCounts.set(mk, (monthCounts.get(mk) || 0) + 1);
      });

      const modalState = {
        sourceMode: initialMode || (hasSelected ? 'selected' : (uniqueMonths.length > 0 ? 'month' : 'displayed')),
        sourceMonth: defaultSourceMonth,
        targetMonths: new Set([shiftYearMonth(defaultSourceMonth, 1)]),
        dateMode: 'same-day', // 'same-day' | 'first' | 'custom'
        customDay: 1,
        copyMode: 'full', // 'full' | 'template'
        skipExisting: true
      };

      const bg = openModal(`
        <div id="ebCopyMonthModal" style="padding:6px 4px;max-width:580px;width:92vw;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;">
            <div>
              <h3 style="margin:0 0 4px;font-size:17px;font-weight:800;color:var(--text-1);">📅 Duplicate Expense Bills to Future Month</h3>
              <p style="margin:0;font-size:12.5px;color:var(--text-3);">Copy a full month or multi-selected sheets into next month or multiple future months at once.</p>
            </div>
            <button type="button" id="ebCopyCloseX" class="btn ghost small" style="padding:4px 8px;">✕</button>
          </div>

          <!-- Step 1: Source -->
          <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);margin-bottom:12px;">
            <div style="font-size:12px;font-weight:800;color:var(--text-2);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">1. Select Source Data</div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:${hasSelected ? 'var(--text-1)' : 'var(--text-3)'};cursor:${hasSelected ? 'pointer' : 'not-allowed'};">
                <input type="radio" name="ebCopySourceMode" value="selected" ${modalState.sourceMode === 'selected' ? 'checked' : ''} ${hasSelected ? '' : 'disabled'}>
                <span>Selected Sheets (${selectedBills.length})</span>
              </label>
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:var(--text-1);cursor:pointer;">
                <input type="radio" name="ebCopySourceMode" value="month" ${modalState.sourceMode === 'month' ? 'checked' : ''} ${uniqueMonths.length === 0 ? 'disabled' : ''}>
                <span>Full Month Data</span>
              </label>
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:var(--text-1);cursor:pointer;">
                <input type="radio" name="ebCopySourceMode" value="displayed" ${modalState.sourceMode === 'displayed' ? 'checked' : ''}>
                <span>Currently Displayed (${filtered.length})</span>
              </label>
            </div>
            <div id="ebCopySourceMonthWrap" style="margin-top:10px;display:${modalState.sourceMode === 'month' ? 'flex' : 'none'};align-items:center;gap:8px;flex-wrap:wrap;">
              <label for="ebCopySourceMonth" style="font-size:12px;font-weight:700;color:var(--text-2);">Source Month:</label>
              <select id="ebCopySourceMonth" class="input" style="max-width:240px;font-size:12.5px;">
                ${uniqueMonths.map(ym => `<option value="${escapeHtml(ym)}" ${ym === modalState.sourceMonth ? 'selected' : ''}>${escapeHtml(formatMonthLabel(ym))} (${monthCounts.get(ym) || 0} sheets)</option>`).join('')}
              </select>
            </div>
          </div>

          <!-- Step 2: Target Future Month(s) -->
          <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);margin-bottom:12px;">
            <div style="font-size:12px;font-weight:800;color:var(--text-2);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">2. Select Target Future Month(s)</div>
            <div id="ebQuickMonthChips" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;"></div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="month" id="ebCopyCustomMonth" class="input" style="max-width:190px;font-size:12.5px;" value="${escapeHtml(shiftYearMonth(defaultSourceMonth, 2))}">
              <button type="button" id="ebAddCustomMonthBtn" class="btn small ghost" style="border-color:var(--accent);color:var(--accent);font-weight:700;">+ Add Future Month</button>
            </div>
            <div id="ebSelectedTargetTags" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;"></div>
          </div>

          <!-- Step 3: Options -->
          <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);margin-bottom:12px;">
            <div style="font-size:12px;font-weight:800;color:var(--text-2);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">3. Sheet Date & Content Options</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
              <div>
                <label for="ebCopyDateMode" style="display:block;font-size:11.5px;font-weight:700;color:var(--text-2);margin-bottom:4px;">Sheet Date in Target Month</label>
                <select id="ebCopyDateMode" class="input" style="width:100%;font-size:12px;">
                  <option value="same-day" selected>Keep original day of month</option>
                  <option value="first">1st of target month</option>
                  <option value="custom">Custom day of month</option>
                </select>
              </div>
              <div id="ebCopyCustomDayWrap" style="display:none;">
                <label for="ebCopyCustomDay" style="display:block;font-size:11.5px;font-weight:700;color:var(--text-2);margin-bottom:4px;">Day (1–31)</label>
                <input type="number" id="ebCopyCustomDay" class="input" min="1" max="31" value="1" style="width:100%;font-size:12px;">
              </div>
              <div>
                <label for="ebCopyContentMode" style="display:block;font-size:11.5px;font-weight:700;color:var(--text-2);margin-bottom:4px;">What to Copy</label>
                <select id="ebCopyContentMode" class="input" style="width:100%;font-size:12px;">
                  <option value="full" selected>Full sheet (Revenue + vendor rows)</option>
                  <option value="template">Client & Revenue only (blank vendor rows)</option>
                </select>
              </div>
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--text-1);cursor:pointer;">
              <input type="checkbox" id="ebCopySkipExisting" checked style="width:15px;height:15px;accent-color:var(--accent);">
              <span>Skip clients that already have a sheet in the target month (prevents duplicates)</span>
            </label>
          </div>

          <!-- Live Preview -->
          <div id="ebCopyPreviewBox" style="padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;"></div>

          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" id="ebCopyCancelBtn" class="btn ghost">Cancel</button>
            <button type="button" id="ebCopyConfirmBtn" class="btn primary">📅 Duplicate to Month</button>
          </div>
        </div>
      `);

      function getSourceBills() {
        if (modalState.sourceMode === 'selected') return selectedBills;
        if (modalState.sourceMode === 'month') {
          return state.bills.filter(b => getMonthKey(b) === modalState.sourceMonth);
        }
        return filtered;
      }

      function getBaseMonth() {
        if (modalState.sourceMode === 'month' && modalState.sourceMonth) return modalState.sourceMonth;
        const src = getSourceBills();
        const srcMonths = src.map(getMonthKey).filter(Boolean).sort((a, b) => b.localeCompare(a));
        return srcMonths[0] || defaultSourceMonth;
      }

      function computePlan() {
        const srcBills = getSourceBills();
        const sortedTargets = Array.from(modalState.targetMonths).filter(Boolean).sort();
        const tasks = [];
        let skipped = 0;

        sortedTargets.forEach(targetYm => {
          const existingClients = new Set();
          if (modalState.skipExisting) {
            state.bills.forEach(b => {
              if (getMonthKey(b) === targetYm) {
                const key = (b.clientName || '').trim().toLowerCase();
                if (key) existingClients.add(key);
              }
            });
          }

          srcBills.forEach(b => {
            const clientKey = (b.clientName || '').trim().toLowerCase();
            if (modalState.skipExisting) {
              if (getMonthKey(b) === targetYm) {
                skipped++;
                return;
              }
              if (clientKey && existingClients.has(clientKey)) {
                skipped++;
                return;
              }
              if (clientKey) existingClients.add(clientKey);
            }
            tasks.push({ bill: b, targetYm });
          });
        });

        return { srcBills, sortedTargets, tasks, skipped };
      }

      function renderModalDynamic() {
        const baseYm = getBaseMonth();
        const quickChipsEl = bg.querySelector('#ebQuickMonthChips');
        const tagsEl = bg.querySelector('#ebSelectedTargetTags');
        const previewEl = bg.querySelector('#ebCopyPreviewBox');
        const confirmBtn = bg.querySelector('#ebCopyConfirmBtn');
        const srcMonthWrap = bg.querySelector('#ebCopySourceMonthWrap');
        const customDayWrap = bg.querySelector('#ebCopyCustomDayWrap');

        if (srcMonthWrap) srcMonthWrap.style.display = modalState.sourceMode === 'month' ? 'flex' : 'none';
        if (customDayWrap) customDayWrap.style.display = modalState.dateMode === 'custom' ? 'block' : 'none';

        if (quickChipsEl) {
          const offsets = [1, 2, 3, 4, 5, 6];
          quickChipsEl.innerHTML = offsets.map(off => {
            const ym = shiftYearMonth(baseYm, off);
            const active = modalState.targetMonths.has(ym);
            const label = off === 1 ? `${formatMonthLabel(ym)} (Next)` : formatMonthLabel(ym);
            return `<button type="button" class="btn small ${active ? 'primary' : 'ghost'} eb-quick-ym" data-ym="${escapeHtml(ym)}" style="font-size:11.5px;padding:4px 10px;">${active ? '✓ ' : '+ '}${escapeHtml(label)}</button>`;
          }).join('');
          quickChipsEl.querySelectorAll('.eb-quick-ym').forEach(btn => {
            btn.onclick = () => {
              const ym = btn.dataset.ym;
              if (modalState.targetMonths.has(ym)) modalState.targetMonths.delete(ym);
              else modalState.targetMonths.add(ym);
              renderModalDynamic();
            };
          });
        }

        const sortedTargets = Array.from(modalState.targetMonths).filter(Boolean).sort();
        if (tagsEl) {
          if (sortedTargets.length === 0) {
            tagsEl.innerHTML = `<span style="font-size:12px;color:#f59e0b;">Select at least one target month above.</span>`;
          } else {
            tagsEl.innerHTML = sortedTargets.map(ym => `
              <span style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:rgba(59,130,246,0.16);border:1px solid var(--accent);color:var(--text-1);font-size:12px;font-weight:700;">
                <span>${escapeHtml(formatMonthLabel(ym))}</span>
                <button type="button" class="eb-remove-ym" data-ym="${escapeHtml(ym)}" style="border:none;background:none;color:var(--text-2);cursor:pointer;font-weight:800;padding:0;line-height:1;">×</button>
              </span>
            `).join('');
            tagsEl.querySelectorAll('.eb-remove-ym').forEach(btn => {
              btn.onclick = () => {
                modalState.targetMonths.delete(btn.dataset.ym);
                renderModalDynamic();
              };
            });
          }
        }

        const plan = computePlan();
        if (previewEl) {
          if (plan.srcBills.length === 0) {
            previewEl.style.cssText = 'padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.4);color:#f59e0b;';
            previewEl.textContent = 'No source sheets available for the selected option.';
          } else if (plan.sortedTargets.length === 0) {
            previewEl.style.cssText = 'padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.4);color:#f59e0b;';
            previewEl.textContent = 'Please select at least one target future month.';
          } else if (plan.tasks.length === 0) {
            previewEl.style.cssText = 'padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.4);color:#f59e0b;';
            previewEl.textContent = `All ${plan.skipped} sheet(s) already exist in the selected target month(s). Uncheck "Skip clients..." only if you intentionally want extra copies.`;
          } else {
            previewEl.style.cssText = 'padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.4);color:#10b981;';
            const monthNames = plan.sortedTargets.map(formatMonthLabel).join(', ');
            previewEl.textContent = `Ready to create ${plan.tasks.length} sheet(s) across ${plan.sortedTargets.length} month(s): ${monthNames}${plan.skipped > 0 ? ` (${plan.skipped} duplicate/existing skipped)` : ''}.`;
          }
        }

        if (confirmBtn) {
          confirmBtn.disabled = plan.tasks.length === 0;
          confirmBtn.textContent = plan.tasks.length > 0
            ? `📅 Duplicate ${plan.tasks.length} Sheet${plan.tasks.length === 1 ? '' : 's'}`
            : '📅 Duplicate to Month';
        }
      }

      bg.querySelectorAll('input[name="ebCopySourceMode"]').forEach(radio => {
        radio.onchange = () => {
          modalState.sourceMode = radio.value;
          renderModalDynamic();
        };
      });

      const srcMonthEl = bg.querySelector('#ebCopySourceMonth');
      if (srcMonthEl) {
        srcMonthEl.onchange = () => {
          modalState.sourceMonth = srcMonthEl.value;
          modalState.targetMonths = new Set([shiftYearMonth(modalState.sourceMonth, 1)]);
          const customInp = bg.querySelector('#ebCopyCustomMonth');
          if (customInp) customInp.value = shiftYearMonth(modalState.sourceMonth, 2);
          renderModalDynamic();
        };
      }

      const addCustomMonthBtn = bg.querySelector('#ebAddCustomMonthBtn');
      const customMonthInp = bg.querySelector('#ebCopyCustomMonth');
      if (addCustomMonthBtn && customMonthInp) {
        addCustomMonthBtn.onclick = () => {
          const val = (customMonthInp.value || '').trim();
          if (!/^\d{4}-\d{2}$/.test(val)) {
            flashToast('Please choose a valid month (YYYY-MM)', true);
            return;
          }
          modalState.targetMonths.add(val);
          customMonthInp.value = shiftYearMonth(val, 1);
          renderModalDynamic();
        };
      }

      const dateModeEl = bg.querySelector('#ebCopyDateMode');
      if (dateModeEl) {
        dateModeEl.onchange = () => {
          modalState.dateMode = dateModeEl.value;
          renderModalDynamic();
        };
      }

      const customDayEl = bg.querySelector('#ebCopyCustomDay');
      if (customDayEl) {
        customDayEl.oninput = () => {
          modalState.customDay = parseInt(customDayEl.value, 10) || 1;
        };
      }

      const contentModeEl = bg.querySelector('#ebCopyContentMode');
      if (contentModeEl) {
        contentModeEl.onchange = () => {
          modalState.copyMode = contentModeEl.value;
        };
      }

      const skipExistingEl = bg.querySelector('#ebCopySkipExisting');
      if (skipExistingEl) {
        skipExistingEl.onchange = () => {
          modalState.skipExisting = !!skipExistingEl.checked;
          renderModalDynamic();
        };
      }

      const closeModal = () => bg.remove();
      const closeX = bg.querySelector('#ebCopyCloseX');
      const cancelBtn = bg.querySelector('#ebCopyCancelBtn');
      if (closeX) closeX.onclick = closeModal;
      if (cancelBtn) cancelBtn.onclick = closeModal;

      const confirmBtn = bg.querySelector('#ebCopyConfirmBtn');
      if (confirmBtn) {
        confirmBtn.onclick = async () => {
          const plan = computePlan();
          if (plan.tasks.length === 0) return;

          confirmBtn.disabled = true;
          if (cancelBtn) cancelBtn.disabled = true;
          let created = 0;

          try {
            for (let i = 0; i < plan.tasks.length; i++) {
              const { bill, targetYm } = plan.tasks[i];
              confirmBtn.textContent = `Duplicating ${i + 1} / ${plan.tasks.length}…`;

              const newSheetDate = buildTargetSheetDate(
                bill.sheetDate,
                targetYm,
                modalState.dateMode,
                modalState.customDay
              );

              const rowsPayload = modalState.copyMode === 'template'
                ? []
                : (Array.isArray(bill.rows) ? bill.rows : []).map((r, idx) => ({
                  srNo: idx + 1,
                  date: shiftLineItemDateToMonth(r.date || '', targetYm),
                  vendorName: r.vendorName || '',
                  billNo: r.billNo || '',
                  amount: (r.amount !== '' && r.amount !== null && r.amount !== undefined && !isNaN(Number(r.amount))) ? Number(r.amount) : null,
                  particulars: r.particulars || '',
                  originalBillReceived: r.originalBillReceived || '',
                  remarks: r.remarks || ''
                }));

              await apiPost('/expense-bills', {
                sheetDate: newSheetDate,
                clientId: bill.clientId || null,
                clientName: bill.clientName || '',
                totalRevenue: Number(bill.totalRevenue) || 0,
                rows: rowsPayload,
                description: bill.description || '',
                attachmentNote: bill.attachmentNote !== undefined ? bill.attachmentNote : 'Attachment Vendor Bill',
                attachments: modalState.copyMode === 'template' ? [] : (Array.isArray(bill.attachments) ? bill.attachments : [])
              });
              created++;
            }

            state.selectedIds.clear();
            if (plan.sortedTargets.length === 1) {
              state.monthFilter = plan.sortedTargets[0];
            }
            bg.remove();
            flashToast(
              `Duplicated ${created} sheet(s) to ${plan.sortedTargets.map(formatMonthLabel).join(', ')}${plan.skipped > 0 ? ` (${plan.skipped} skipped)` : ''}! 📅`
            );
            await loadBills();
          } catch (err) {
            flashToast(`Duplicated ${created} of ${plan.tasks.length} before error: ${err.message}`, true);
            confirmBtn.disabled = false;
            if (cancelBtn) cancelBtn.disabled = false;
            renderModalDynamic();
            if (created > 0) await loadBills();
          }
        };
      }

      renderModalDynamic();
    }

    const selectAllChk = container.querySelector('#ebSelectAllChk');
    if (selectAllChk) {
      selectAllChk.onchange = () => {
        if (selectAllChk.checked) {
          filtered.forEach(b => state.selectedIds.add(String(b._id)));
        } else {
          filtered.forEach(b => state.selectedIds.delete(String(b._id)));
        }
        render();
      };
    }

    container.querySelectorAll('.eb-row-chk').forEach(chk => {
      chk.onchange = () => {
        const id = String(chk.dataset.id);
        if (chk.checked) state.selectedIds.add(id);
        else state.selectedIds.delete(id);
        render();
      };
    });

    const copyToMonthBtn = container.querySelector('#ebCopyToMonthBtn');
    if (copyToMonthBtn) {
      copyToMonthBtn.onclick = () => openCopyToMonthModal();
    }

    const bulkCopyMonthBtn = container.querySelector('#ebBulkCopyMonthBtn');
    if (bulkCopyMonthBtn) {
      bulkCopyMonthBtn.onclick = () => openCopyToMonthModal('selected');
    }

    const bulkExportExcelBtn = container.querySelector('#ebBulkExportExcelBtn');
    if (bulkExportExcelBtn) {
      bulkExportExcelBtn.onclick = () => {
        const sel = state.bills.filter(b => state.selectedIds.has(String(b._id)));
        downloadMultiBillsExcel(sel, {
          monthFilter: 'all',
          clientFilter: state.clientFilter
        }, bulkExportExcelBtn);
      };
    }

    function openConfirmDeleteModal({ title, subtitle, billsToDelete = [], requireCheckbox = false, checkboxLabel = '', confirmLabel = '🗑️ Confirm Delete', onConfirm }) {
      const count = billsToDelete.length;
      const totRev = billsToDelete.reduce((s, b) => s + (Number(b.totalRevenue) || 0), 0);
      const totExp = billsToDelete.reduce((s, b) => s + (Number(b.totalAmount) || 0), 0);

      const bg = openModal(`
        <div style="padding:6px 4px;max-width:460px;width:92vw;">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;background:rgba(239,68,68,0.16);color:#ef4444;font-size:18px;">🗑️</span>
            <div>
              <h3 style="margin:0;font-size:16px;font-weight:800;color:var(--text-1);">${escapeHtml(title)}</h3>
              ${subtitle ? `<div style="font-size:12px;color:var(--text-3);margin-top:2px;">${escapeHtml(subtitle)}</div>` : ''}
            </div>
          </div>

          <div style="padding:10px 12px;border-radius:8px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.3);margin-bottom:12px;font-size:12.5px;color:var(--text-1);line-height:1.6;">
            <div><strong>Sheets to delete:</strong> ${count}</div>
            <div><strong>Total Revenue:</strong> ${fmtINR(totRev)} &nbsp;|&nbsp; <strong>Total Expense:</strong> ${fmtINR(totExp)}</div>
          </div>

          <div style="padding:10px 12px;border-radius:8px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.35);margin-bottom:14px;font-size:12px;color:#f59e0b;line-height:1.5;">
            ♻️ <strong>7-Day Recovery:</strong> Deleted sheets are retained for <strong>7 days</strong> and can only be restored by a <strong>Super Admin</strong>. After 7 days, they are permanently deleted.
          </div>

          ${requireCheckbox ? `
            <label style="display:flex;align-items:flex-start;gap:8px;font-size:12.5px;font-weight:600;color:var(--text-1);margin-bottom:14px;cursor:pointer;">
              <input type="checkbox" id="ebConfirmDeleteChk" style="width:16px;height:16px;margin-top:2px;accent-color:#ef4444;cursor:pointer;">
              <span>${escapeHtml(checkboxLabel || `Yes, I confirm I want to delete these ${count} sheet(s).`)}</span>
            </label>
          ` : ''}

          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" id="ebDelCancelBtn" class="btn ghost">Cancel</button>
            <button type="button" id="ebDelConfirmBtn" class="btn danger" ${requireCheckbox ? 'disabled' : ''}>${escapeHtml(confirmLabel)}</button>
          </div>
        </div>
      `);

      const cancelBtn = bg.querySelector('#ebDelCancelBtn');
      const confirmBtn = bg.querySelector('#ebDelConfirmBtn');
      const chk = bg.querySelector('#ebConfirmDeleteChk');

      if (cancelBtn) cancelBtn.onclick = () => bg.remove();
      if (chk && confirmBtn) {
        chk.onchange = () => {
          confirmBtn.disabled = !chk.checked;
        };
      }
      if (confirmBtn) {
        confirmBtn.onclick = async () => {
          confirmBtn.disabled = true;
          if (cancelBtn) cancelBtn.disabled = true;
          confirmBtn.textContent = 'Deleting…';
          try {
            await onConfirm();
            bg.remove();
          } catch (err) {
            flashToast('Delete failed: ' + (err.message || 'Unknown error'), true);
            confirmBtn.disabled = requireCheckbox && chk ? !chk.checked : false;
            if (cancelBtn) cancelBtn.disabled = false;
            confirmBtn.textContent = confirmLabel;
          }
        };
      }
    }

    async function openRestoreDeletedModal() {
      if (!isSuperAdmin) {
        flashToast('Only Super Admin can restore deleted expense bill data.', true);
        return;
      }

      const bg = openModal(`
        <div id="ebRestoreModal" style="padding:6px 4px;max-width:780px;width:94vw;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px;">
            <div>
              <h3 style="margin:0 0 4px;font-size:17px;font-weight:800;color:var(--text-1);">♻️ Deleted Expense Bills — 7-Day Super Admin Recovery</h3>
              <p style="margin:0;font-size:12.5px;color:var(--text-3);">Deleted sheets remain recoverable here for 7 days. After 7 days, they are automatically permanently removed.</p>
            </div>
            <button type="button" id="ebRestoreCloseX" class="btn ghost small" style="padding:4px 8px;">✕</button>
          </div>
          <div id="ebRestoreBody"><div class="empty" style="padding:28px;">Loading deleted sheets…</div></div>
          <div style="display:flex;justify-content:flex-end;margin-top:14px;">
            <button type="button" id="ebRestoreDoneBtn" class="btn ghost">Close</button>
          </div>
        </div>
      `);

      const closeModal = () => bg.remove();
      const closeX = bg.querySelector('#ebRestoreCloseX');
      const doneBtn = bg.querySelector('#ebRestoreDoneBtn');
      if (closeX) closeX.onclick = closeModal;
      if (doneBtn) doneBtn.onclick = closeModal;

      async function refreshDeletedView() {
        const bodyEl = bg.querySelector('#ebRestoreBody');
        if (!bodyEl) return;
        try {
          const resp = await apiGet('/expense-bills/deleted');
          const items = Array.isArray(resp?.items) ? resp.items : [];
          state.deletedCount = items.length;

          if (items.length === 0) {
            bodyEl.innerHTML = `
              <div style="padding:36px 20px;text-align:center;border:1px dashed var(--border-md);border-radius:8px;color:var(--text-3);">
                <div style="font-size:30px;margin-bottom:6px;">✨</div>
                <div style="font-weight:700;color:var(--text-1);margin-bottom:4px;">No Recently Deleted Expense Bills</div>
                <div style="font-size:12.5px;">Any sheets deleted within the last 7 days will appear here for Super Admin recovery.</div>
              </div>
            `;
            return;
          }

          // Group deleted sheets by month for 1-click full-month restore
          const monthGroups = new Map();
          items.forEach(it => {
            const mk = getMonthKey(it);
            if (!mk) return;
            if (!monthGroups.has(mk)) monthGroups.set(mk, { ym: mk, label: formatMonthLabel(mk), count: 0 });
            monthGroups.get(mk).count += 1;
          });
          const sortedMonths = Array.from(monthGroups.values()).sort((a, b) => b.ym.localeCompare(a.ym));

          bodyEl.innerHTML = `
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border-radius:8px;background:var(--bg-elevated);border:1px solid var(--border-sm);margin-bottom:12px;">
              <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                <span style="font-size:11.5px;font-weight:700;color:var(--text-3);margin-right:4px;">Restore Full Month:</span>
                ${sortedMonths.map(m => `
                  <button type="button" class="btn small ghost eb-restore-month-btn" data-ym="${escapeHtml(m.ym)}" style="border-color:#10b981;color:#10b981;font-weight:700;font-size:11.5px;">
                    ♻️ ${escapeHtml(m.label)} (${m.count})
                  </button>
                `).join('')}
              </div>
              <button type="button" id="ebRestoreAllBtn" class="btn small primary" style="background:#10b981;border-color:#10b981;">♻️ Restore All (${items.length})</button>
            </div>

            <div style="max-height:380px;overflow:auto;border:1px solid var(--border-sm);border-radius:8px;">
              <table class="table" style="width:100%;min-width:640px;">
                <thead>
                  <tr>
                    <th>Client Name</th>
                    <th>Sheet Date</th>
                    <th>Revenue / Expense</th>
                    <th>Deleted By</th>
                    <th>Expires In</th>
                    <th style="text-align:right;">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${items.map(it => {
            const daysLeft = Number(it.daysRemaining) || 1;
            const badgeColor = daysLeft <= 2 ? '#ef4444' : '#f59e0b';
            const delDateStr = it.deletedAt ? new Date(it.deletedAt).toLocaleDateString('en-IN') : '—';
            return `
                      <tr>
                        <td style="font-weight:700;color:var(--text-1);">${escapeHtml(it.clientName || 'Unassigned')}</td>
                        <td style="white-space:nowrap;">
                          <div style="font-weight:600;">${escapeHtml(formatDisplayDate(it.sheetDate) || '—')}</div>
                          <div style="font-size:11px;color:var(--text-3);">${escapeHtml(formatMonthLabel(getMonthKey(it)) || '')}</div>
                        </td>
                        <td style="white-space:nowrap;font-size:12px;">
                          <div style="color:#10b981;font-weight:700;">Rev: ${fmtINR(Number(it.totalRevenue) || 0)}</div>
                          <div style="color:var(--text-3);">Exp: ${fmtINR(Number(it.totalAmount) || 0)}</div>
                        </td>
                        <td style="font-size:12px;">
                          <div style="font-weight:600;color:var(--text-1);">${escapeHtml(it.deletedByName || 'Admin')}</div>
                          <div style="font-size:11px;color:var(--text-3);">${escapeHtml(delDateStr)}</div>
                        </td>
                        <td style="white-space:nowrap;">
                          <span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:${daysLeft <= 2 ? 'rgba(239,68,68,0.14)' : 'rgba(245,158,11,0.14)'};color:${badgeColor};">
                            ${daysLeft} day${daysLeft === 1 ? '' : 's'} left
                          </span>
                        </td>
                        <td style="text-align:right;white-space:nowrap;">
                          <div style="display:inline-flex;gap:6px;">
                            <button type="button" class="btn small ghost eb-restore-one-btn" data-id="${it._id}" style="border-color:#10b981;color:#10b981;font-weight:700;">♻️ Restore</button>
                            <button type="button" class="btn small danger eb-perm-del-btn" data-id="${it._id}" title="Permanently Delete">🗑️</button>
                          </div>
                        </td>
                      </tr>
                    `;
          }).join('')}
                </tbody>
              </table>
            </div>
          `;

          const restoreAllBtn = bodyEl.querySelector('#ebRestoreAllBtn');
          if (restoreAllBtn) {
            restoreAllBtn.onclick = async () => {
              restoreAllBtn.disabled = true;
              restoreAllBtn.textContent = 'Restoring…';
              try {
                const res = await apiPost('/expense-bills/restore-bulk', { all: true });
                flashToast(`Restored ${res.restoredCount || items.length} sheet(s)! ♻️`);
                await Promise.all([refreshDeletedView(), loadBills()]);
              } catch (err) {
                flashToast('Restore failed: ' + err.message, true);
                restoreAllBtn.disabled = false;
                restoreAllBtn.textContent = `♻️ Restore All (${items.length})`;
              }
            };
          }

          bodyEl.querySelectorAll('.eb-restore-month-btn').forEach(btn => {
            btn.onclick = async () => {
              const ym = btn.dataset.ym;
              btn.disabled = true;
              try {
                const res = await apiPost('/expense-bills/restore-bulk', { month: ym });
                flashToast(`Restored ${res.restoredCount || 0} sheet(s) for ${formatMonthLabel(ym)}! ♻️`);
                await Promise.all([refreshDeletedView(), loadBills()]);
              } catch (err) {
                flashToast('Restore failed: ' + err.message, true);
                btn.disabled = false;
              }
            };
          });

          bodyEl.querySelectorAll('.eb-restore-one-btn').forEach(btn => {
            btn.onclick = async () => {
              btn.disabled = true;
              try {
                await apiPost(`/expense-bills/restore/${btn.dataset.id}`, {});
                flashToast('Expense bill sheet restored! ♻️');
                await Promise.all([refreshDeletedView(), loadBills()]);
              } catch (err) {
                flashToast('Restore failed: ' + err.message, true);
                btn.disabled = false;
              }
            };
          });

          bodyEl.querySelectorAll('.eb-perm-del-btn').forEach(btn => {
            btn.onclick = async () => {
              if (!confirm('Permanently delete this sheet forever? This cannot be undone.')) return;
              btn.disabled = true;
              try {
                await apiDelete(`/expense-bills/permanent/${btn.dataset.id}`);
                flashToast('Sheet permanently deleted.');
                await Promise.all([refreshDeletedView(), loadBills()]);
              } catch (err) {
                flashToast('Permanent delete failed: ' + err.message, true);
                btn.disabled = false;
              }
            };
          });
        } catch (err) {
          bodyEl.innerHTML = `<div style="padding:20px;color:#ef4444;font-weight:600;">Failed to load deleted sheets: ${escapeHtml(err.message)}</div>`;
        }
      }

      await refreshDeletedView();
    }

    const deleteMonthBtn = container.querySelector('#ebDeleteMonthBtn');
    if (deleteMonthBtn) {
      deleteMonthBtn.onclick = () => {
        if (state.monthFilter === 'all' || selectedMonthBills.length === 0) return;
        const mLabel = formatMonthLabel(state.monthFilter);
        const targetYm = state.monthFilter;
        openConfirmDeleteModal({
          title: `Delete All Data for ${mLabel}?`,
          subtitle: `This will remove all ${selectedMonthBills.length} Expense Against Revenue Bill sheet(s) in ${mLabel}.`,
          billsToDelete: selectedMonthBills,
          requireCheckbox: true,
          checkboxLabel: `Yes, I confirm I want to delete all ${selectedMonthBills.length} sheet(s) for ${mLabel}.`,
          confirmLabel: `🗑️ Delete ${mLabel}`,
          onConfirm: async () => {
            const res = await apiPost('/expense-bills/bulk-delete', { month: targetYm });
            state.selectedIds.clear();
            state.monthFilter = 'all';
            flashToast(`Deleted ${res.deletedCount || selectedMonthBills.length} sheet(s) from ${mLabel}. Super Admin can restore within 7 days.`);
            await loadBills();
          }
        });
      };
    }

    const bulkDeleteBtn = container.querySelector('#ebBulkDeleteBtn');
    if (bulkDeleteBtn) {
      bulkDeleteBtn.onclick = () => {
        const selBills = state.bills.filter(b => state.selectedIds.has(String(b._id)));
        if (selBills.length === 0) return;
        openConfirmDeleteModal({
          title: `Delete ${selBills.length} Selected Sheet${selBills.length === 1 ? '' : 's'}?`,
          subtitle: 'The selected Expense Against Revenue Bill sheets will be moved to 7-day Super Admin recovery.',
          billsToDelete: selBills,
          requireCheckbox: selBills.length > 1,
          checkboxLabel: `Yes, I confirm I want to delete ${selBills.length} selected sheet(s).`,
          confirmLabel: `🗑️ Delete Selected (${selBills.length})`,
          onConfirm: async () => {
            const res = await apiPost('/expense-bills/bulk-delete', { ids: selBills.map(b => b._id) });
            state.selectedIds.clear();
            flashToast(`Deleted ${res.deletedCount || selBills.length} selected sheet(s). Super Admin can restore within 7 days.`);
            await loadBills();
          }
        });
      };
    }

    const restoreTrashBtn = container.querySelector('#ebRestoreTrashBtn');
    if (restoreTrashBtn) {
      restoreTrashBtn.onclick = () => openRestoreDeletedModal();
    }

    const clearSelBtn = container.querySelector('#ebClearSelBtn');
    if (clearSelBtn) {
      clearSelBtn.onclick = () => {
        state.selectedIds.clear();
        render();
      };
    }

    const exportExcelBtn = container.querySelector('#ebExportExcelBtn');
    if (exportExcelBtn) {
      exportExcelBtn.onclick = () => {
        downloadMultiBillsExcel(filtered, {
          monthFilter: state.monthFilter,
          clientFilter: state.clientFilter
        }, exportExcelBtn);
      };
    }

    const newBtn = container.querySelector('#ebNewBtn');
    const emptyNewBtn = container.querySelector('#ebEmptyNewBtn');
    if (newBtn) newBtn.onclick = startNewSheet;
    if (emptyNewBtn) emptyNewBtn.onclick = startNewSheet;

    container.querySelectorAll('.eb-edit-date-btn').forEach(btn => {
      btn.onclick = () => {
        const b = state.bills.find(x => String(x._id) === String(btn.dataset.id));
        if (!b) return;
        openSheetDateModal({
          title: 'Edit Sheet Date',
          subtitle: `Client: ${b.clientName || 'Unassigned'}`,
          initialDate: b.sheetDate || '',
          confirmLabel: '💾 Save Date',
          onConfirm: async (newDate) => {
            await apiPut(`/expense-bills/${b._id}`, { sheetDate: newDate });
            flashToast('Sheet date updated');
            await loadBills();
          }
        });
      };
    });

    container.querySelectorAll('.eb-edit-btn').forEach(btn => {
      btn.onclick = () => {
        const b = state.bills.find(x => String(x._id) === String(btn.dataset.id));
        if (b) startEditSheet(b);
      };
    });

    container.querySelectorAll('.eb-excel-btn').forEach(btn => {
      btn.onclick = () => {
        const b = state.bills.find(x => String(x._id) === String(btn.dataset.id));
        if (b) downloadSingleBillExcel(b, btn);
      };
    });

    container.querySelectorAll('.eb-pdf-btn').forEach(btn => {
      btn.onclick = () => {
        const b = state.bills.find(x => String(x._id) === String(btn.dataset.id));
        if (b) downloadExpenseBillPdf(b, btn);
      };
    });

    container.querySelectorAll('.eb-print-btn').forEach(btn => {
      btn.onclick = () => {
        const b = state.bills.find(x => String(x._id) === String(btn.dataset.id));
        if (b) printExpenseBill(b);
      };
    });

    container.querySelectorAll('.eb-del-btn').forEach(btn => {
      btn.onclick = () => {
        const b = state.bills.find(x => String(x._id) === String(btn.dataset.id));
        if (!b) return;
        openConfirmDeleteModal({
          title: 'Delete Expense Bill Sheet?',
          subtitle: `${b.clientName || 'Unassigned'} — ${formatDisplayDate(b.sheetDate) || 'No date'}`,
          billsToDelete: [b],
          requireCheckbox: false,
          confirmLabel: '🗑️ Confirm Delete',
          onConfirm: async () => {
            await apiDelete(`/expense-bills/${b._id}`);
            state.selectedIds.delete(String(b._id));
            flashToast('Expense bill sheet deleted. Super Admin can restore within 7 days.');
            await loadBills();
          }
        });
      };
    });
  }

  function readEditorDOMIntoState() {
    const b = state.editingBill;
    if (!b) return b;
    const sheetDateEl = container.querySelector('#ebSheetDate');
    const clientNameEl = container.querySelector('#ebClientName');
    const totalRevEl = container.querySelector('#ebTotalRevenue');
    const descEl = container.querySelector('#ebDescription');

    if (sheetDateEl) b.sheetDate = sheetDateEl.value;
    if (clientNameEl) {
      b.clientName = clientNameEl.value;
      const matched = (state.clients || []).find(c => (c.name || '').trim().toLowerCase() === (b.clientName || '').trim().toLowerCase());
      b.clientId = matched ? matched._id : null;
    }
    if (totalRevEl) b.totalRevenue = totalRevEl.value;
    if (descEl) b.description = descEl.value;

    const rowEls = container.querySelectorAll('.eb-editor-row');
    b.rows = Array.from(rowEls).map((tr, i) => ({
      srNo: i + 1,
      date: tr.querySelector('.eb-r-date')?.value || '',
      vendorName: tr.querySelector('.eb-r-vendor')?.value || '',
      billNo: tr.querySelector('.eb-r-billno')?.value || '',
      amount: tr.querySelector('.eb-r-amount')?.value ?? '',
      particulars: tr.querySelector('.eb-r-part')?.value || '',
      originalBillReceived: tr.querySelector('.eb-r-orig')?.value || '',
      remarks: tr.querySelector('.eb-r-remarks')?.value || ''
    }));
    return b;
  }

  function updateTotalDisplay() {
    const b = state.editingBill;
    if (!b) return;
    const amounts = container.querySelectorAll('.eb-r-amount');
    let total = 0;
    amounts.forEach(inp => {
      const n = Number(inp.value);
      if (!isNaN(n) && inp.value !== '') total += n;
    });
    const revInput = container.querySelector('#ebTotalRevenue');
    const rev = (revInput && revInput.value !== '' && !isNaN(Number(revInput.value))) ? Number(revInput.value) : 0;
    const net = rev - total;

    const totalEl = container.querySelector('#ebLiveTotal');
    if (totalEl) totalEl.textContent = fmtINR(total);
    const netEl = container.querySelector('#ebLiveNetRevenue');
    if (netEl) {
      netEl.textContent = fmtINR(net);
      netEl.style.color = net >= 0 ? '#10b981' : '#ef4444';
    }
  }

  function renderEditorView() {
    const b = state.editingBill;
    if (!b) return;

    const total = (b.rows || []).reduce((s, r) => s + (r.amount !== '' && r.amount != null && !isNaN(Number(r.amount)) ? Number(r.amount) : 0), 0);
    const revNum = (b.totalRevenue !== '' && b.totalRevenue !== null && b.totalRevenue !== undefined && !isNaN(Number(b.totalRevenue))) ? Number(b.totalRevenue) : 0;
    const netRev = revNum - total;

    container.innerHTML = `
      <div class="eb-editor-wrap" style="max-width:1320px;margin:0 auto;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" id="ebBackBtn" class="btn ghost small">← Back to List</button>
            <h2 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">
              ${b._id ? 'Edit Expense Against Revenue Bill' : 'New Expense Against Revenue Bill'}
            </h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="ebPrintEditorBtn" class="btn ghost small">🖨️ Print</button>
            <button type="button" id="ebExcelEditorBtn" class="btn ghost small" style="border-color:#10b981;color:#10b981;">📊 Export Excel</button>
            <button type="button" id="ebPdfEditorBtn" class="btn ghost small" style="border-color:var(--accent);color:var(--accent);">📄 Download PDF</button>
            <button type="button" id="ebSaveBtn" class="btn primary small">💾 Save Sheet</button>
          </div>
        </div>

        <!-- Paper-like Interactive Form -->
        <div class="card" style="padding:18px;overflow-x:auto;">
          <div style="min-width:980px;border:1.5px solid var(--border-md);border-radius:8px;overflow:hidden;">
            <!-- Header Bar matching printed layout -->
            <div style="display:grid;grid-template-columns:110px 1fr 220px;border-bottom:1.5px solid var(--border-md);background:var(--bg-elevated);">
              <div style="padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-right:1.5px solid var(--border-md);">
                <img src="${PROPOSAL_LOGO_DATA_URI}" alt="CI 360°" style="width:42px;height:42px;object-fit:contain;margin-bottom:3px;" />
                <span style="font-size:11.5px;font-weight:800;color:#0284c7;">CI <span style="color:#06b6d4;">360°</span></span>
              </div>
              <div style="padding:12px;display:flex;align-items:center;justify-content:center;border-right:1.5px solid var(--border-md);">
                <span style="font-size:17px;font-weight:800;letter-spacing:0.6px;color:var(--text-1);text-transform:uppercase;">
                  EXPENSES AGAINST REVENUE BILL
                </span>
              </div>
              <div style="padding:10px 14px;display:flex;align-items:center;gap:8px;">
                <label for="ebSheetDate" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Date:</label>
                <input type="date" id="ebSheetDate" class="input" value="${escapeHtml(b.sheetDate || '')}" style="padding:5px 8px;font-size:12.5px;">
              </div>
            </div>

            <!-- Client Name & Total Revenue Bar -->
            <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;padding:12px 16px;border-bottom:1.5px solid var(--border-md);background:var(--bg-card);">
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebClientName" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Client Name:</label>
                <input type="text" id="ebClientName" list="ebClientsDatalist" class="input" placeholder="Select or type client name..." value="${escapeHtml(b.clientName || '')}" style="font-size:12.5px;font-weight:600;">
                <datalist id="ebClientsDatalist">
                  ${(state.clients || []).map(c => `<option value="${escapeHtml(c.name)}"></option>`).join('')}
                </datalist>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebTotalRevenue" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Total Revenue (₹):</label>
                <input type="number" step="0.01" id="ebTotalRevenue" class="input" placeholder="0" value="${b.totalRevenue !== '' && b.totalRevenue !== null && b.totalRevenue !== undefined ? escapeHtml(String(b.totalRevenue)) : ''}" style="font-size:12.5px;font-weight:700;text-align:right;">
              </div>
            </div>

            <!-- Table Grid -->
            <table class="eb-editor-table" style="width:100%;border-collapse:collapse;table-layout:fixed;">
              <colgroup>
                <col style="width:58px;">
                <col style="width:128px;">
                <col style="width:160px;">
                <col style="width:108px;">
                <col style="width:112px;">
                <col style="width:185px;">
                <col style="width:148px;">
                <col style="width:138px;">
                <col style="width:42px;">
              </colgroup>
              <thead>
                <tr style="background:rgba(148,163,184,0.22);border-bottom:1.5px solid var(--border-md);">
                  <th style="padding:9px 4px;font-size:11.5px;font-weight:700;text-align:center;border-right:1px solid var(--border-sm);white-space:normal !important;word-break:break-word;">Sr. No.</th>
                  <th style="padding:9px 6px;font-size:11.5px;font-weight:700;text-align:center;border-right:1px solid var(--border-sm);white-space:normal !important;word-break:break-word;">Date</th>
                  <th style="padding:9px 6px;font-size:11.5px;font-weight:700;text-align:center;border-right:1px solid var(--border-sm);white-space:normal !important;word-break:break-word;">Vendor Name</th>
                  <th style="padding:9px 6px;font-size:11.5px;font-weight:700;text-align:center;border-right:1px solid var(--border-sm);white-space:normal !important;word-break:break-word;">Bill No.</th>
                  <th style="padding:9px 6px;font-size:11.5px;font-weight:700;text-align:center;border-right:1px solid var(--border-sm);white-space:normal !important;word-break:break-word;">Amount (₹)</th>
                  <th style="padding:9px 6px;font-size:11.5px;font-weight:700;text-align:center;border-right:1px solid var(--border-sm);white-space:normal !important;word-break:break-word;">Activity / Particulars</th>
                  <th style="padding:9px 6px;font-size:11px;font-weight:700;text-align:center;border-right:1px solid var(--border-sm);line-height:1.25;white-space:normal !important;word-break:break-word;">Original Bill<br/>Received (Yes / No)</th>
                  <th style="padding:9px 6px;font-size:11.5px;font-weight:700;text-align:center;border-right:1px solid var(--border-sm);white-space:normal !important;word-break:break-word;">Remarks</th>
                  <th style="padding:9px 4px;font-size:11px;text-align:center;white-space:normal !important;"></th>
                </tr>
              </thead>
              <tbody>
                ${b.rows.map((r, idx) => `
                  <tr class="eb-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${idx + 1}</td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="date" class="input eb-r-date" value="${escapeHtml(r.date || '')}" style="padding:5px 6px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-vendor" placeholder="Vendor name..." value="${escapeHtml(r.vendorName || '')}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-billno" placeholder="Bill no..." value="${escapeHtml(r.billNo || '')}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="number" step="0.01" class="input eb-r-amount" placeholder="0" value="${r.amount !== '' && r.amount != null ? escapeHtml(String(r.amount)) : ''}" style="padding:5px 7px;font-size:12px;text-align:right;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-part" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${!r.particulars ? 'selected' : ''}>— Select Activity —</option>
                        ${['SEO Optimization', 'Creators & Reels', 'Makeup', 'Collaboration'].map(opt => `
                          <option value="${escapeHtml(opt)}" ${r.particulars === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>
                        `).join('')}
                        ${r.particulars && !['SEO Optimization', 'Creators & Reels', 'Makeup', 'Collaboration'].includes(r.particulars) ? `
                          <option value="${escapeHtml(r.particulars)}" selected>${escapeHtml(r.particulars)}</option>
                        ` : ''}
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-orig" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${!r.originalBillReceived ? 'selected' : ''}>— Select —</option>
                        <option value="Yes" ${r.originalBillReceived === 'Yes' ? 'selected' : ''}>Yes</option>
                        <option value="No" ${r.originalBillReceived === 'No' ? 'selected' : ''}>No</option>
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-remarks" placeholder="Remarks..." value="${escapeHtml(r.remarks || '')}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small eb-remove-row-btn" data-idx="${idx}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>

            <!-- Row Add & Total Bar -->
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:rgba(100,116,139,0.16);border-top:1px solid var(--border-md);">
              <button type="button" id="ebAddRowBtn" class="btn small ghost" style="border:1px dashed var(--accent);color:var(--accent);font-weight:700;">+ Add Row</button>
              <div style="text-align:right;line-height:1.6;">
                <div style="font-size:13.5px;font-weight:800;color:var(--text-1);">
                  Total Expense: <span id="ebLiveTotal" style="color:var(--accent);margin-left:6px;">${fmtINR(total)}</span>
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--text-1);">
                  Net Revenue: <span id="ebLiveNetRevenue" style="color:${netRev >= 0 ? '#10b981' : '#ef4444'};margin-left:6px;">${fmtINR(netRev)}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Description & Attachment Vendor Bill Section -->
          <div style="margin-top:16px;padding:14px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
            <div style="margin-bottom:14px;">
              <label for="ebDescription" style="font-size:12.5px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Description:</label>
              <textarea id="ebDescription" class="input" rows="3" placeholder="Enter description or notes for this expense bill..." style="font-size:12.5px;resize:vertical;">${escapeHtml(b.description || '')}</textarea>
            </div>
            ${renderAttachmentUploader({
      id: 'eb-attachments-uploader',
      label: 'Attachment Vendor Bills (Optional Files / Scans)',
      subtitle: 'Upload vendor bill images or PDF scans for reference'
    })}
          </div>
        </div>
      </div>
    `;

    bindAttachmentUploader('eb-attachments-uploader', {
      existing: Array.isArray(b.attachments) ? b.attachments : []
    });

    container.querySelector('#ebBackBtn').onclick = () => {
      state.view = 'list';
      state.editingBill = null;
      render();
    };

    container.querySelectorAll('.eb-r-amount').forEach(inp => {
      inp.addEventListener('input', updateTotalDisplay);
    });
    const revInpEl = container.querySelector('#ebTotalRevenue');
    if (revInpEl) {
      revInpEl.addEventListener('input', updateTotalDisplay);
    }

    container.querySelector('#ebAddRowBtn').onclick = () => {
      readEditorDOMIntoState();
      b.attachments = getUploaderAttachments('eb-attachments-uploader');
      b.rows.push({
        srNo: b.rows.length + 1,
        date: '',
        vendorName: '',
        billNo: '',
        amount: '',
        particulars: '',
        originalBillReceived: '',
        remarks: ''
      });
      render();
    };

    container.querySelectorAll('.eb-remove-row-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        readEditorDOMIntoState();
        b.attachments = getUploaderAttachments('eb-attachments-uploader');
        const idx = parseInt(btn.dataset.idx, 10);
        if (b.rows.length <= 1) {
          b.rows = emptyRows(1);
        } else if (!isNaN(idx) && idx >= 0 && idx < b.rows.length) {
          b.rows.splice(idx, 1);
        }
        render();
      };
    });

    const saveSheet = async () => {
      readEditorDOMIntoState();
      b.attachments = getUploaderAttachments('eb-attachments-uploader');
      const saveBtn = container.querySelector('#ebSaveBtn');
      const oldTxt = saveBtn.textContent;
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving…';

      try {
        const payload = {
          sheetDate: b.sheetDate,
          clientId: b.clientId,
          clientName: b.clientName,
          totalRevenue: b.totalRevenue,
          rows: b.rows,
          description: b.description,
          attachments: b.attachments
        };
        let saved;
        if (b._id) {
          saved = await apiPut(`/expense-bills/${b._id}`, payload);
          flashToast('Expense bill sheet updated! ✓');
        } else {
          saved = await apiPost('/expense-bills', payload);
          b._id = saved._id;
          flashToast('Expense bill sheet saved! ✓');
        }
        // Refresh list in background
        apiGet('/expense-bills').then(d => { if (Array.isArray(d)) state.bills = d; }).catch(() => { });
        return saved;
      } catch (err) {
        flashToast('Failed to save: ' + err.message, true);
        return null;
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = oldTxt;
      }
    };

    container.querySelector('#ebSaveBtn').onclick = saveSheet;

    const excelEditorBtn = container.querySelector('#ebExcelEditorBtn');
    if (excelEditorBtn) {
      excelEditorBtn.onclick = async (e) => {
        readEditorDOMIntoState();
        await downloadSingleBillExcel(b, e.currentTarget);
      };
    }

    container.querySelector('#ebPdfEditorBtn').onclick = async (e) => {
      readEditorDOMIntoState();
      await downloadExpenseBillPdf(b, e.currentTarget);
    };

    container.querySelector('#ebPrintEditorBtn').onclick = async () => {
      readEditorDOMIntoState();
      await printExpenseBill(b);
    };
  }

  function render() {
    if (state.view === 'editor') {
      renderEditorView();
    } else {
      renderListView();
    }
  }

  await loadBills();
}
