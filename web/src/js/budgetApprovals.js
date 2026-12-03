import {
  apiGet,
  apiPost,
  apiPut,
  apiDelete,
  escapeHtml,
  flashToast,
  renderAttachmentUploader,
  bindAttachmentUploader,
  getUploaderAttachments
} from '/src/js/api.js';
import { PROPOSAL_LOGO_DATA_URI } from '/src/js/proposalLogo.js';

const CDN = {
  html2canvas: 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js',
  jspdf: 'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'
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

function emptyRows(count = 4) {
  return Array.from({ length: count }, (_, idx) => ({
    no: idx + 1,
    task: '',
    quantity: ''
  }));
}

function formatDisplayDate(d) {
  if (!d) return '';
  const str = String(d).trim();
  const m = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) {
    const dt = new Date(`${m[1]}-${m[2]}-${m[3]}T00:00:00`);
    if (!isNaN(dt.getTime())) {
      return dt.toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' });
    }
    return `${m[3]}-${m[2]}-${m[1]}`;
  }
  return str;
}

function approvalStampHtml(status) {
  if (status === 'Approved') {
    return `<div style="font-size:10px;font-weight:800;color:#059669;border:1px solid #059669;border-radius:4px;padding:1px 6px;display:inline-block;margin-bottom:6px;letter-spacing:0.4px;">✓ APPROVED</div>`;
  }
  if (status === 'Rejected') {
    return `<div style="font-size:10px;font-weight:800;color:#dc2626;border:1px solid #dc2626;border-radius:4px;padding:1px 6px;display:inline-block;margin-bottom:6px;letter-spacing:0.4px;">✕ REJECTED</div>`;
  }
  return `<div style="height:20px;"></div>`;
}

function buildPrintableBudgetHTML(doc) {
  const rawRows = Array.isArray(doc.rows) ? doc.rows : [];
  const rowCount = Math.max(1, rawRows.length);
  const displayRows = [];
  for (let i = 0; i < rowCount; i++) {
    const r = rawRows[i] || {};
    displayRows.push({
      no: i + 1,
      task: r.task || '',
      quantity: r.quantity || ''
    });
  }

  const justLines = (doc.justification || '').split(/\r?\n/).filter(Boolean);
  const justText = justLines.join(' ');

  return `
    <div class="ba-pdf-sheet" style="width:760px;min-height:1040px;background:#ffffff;color:#111827;font-family:Arial,Helvetica,sans-serif;padding:36px 46px 64px;box-sizing:border-box;">
      <style>
        .ba-pdf-sheet, .ba-pdf-sheet * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          font-family: Arial, Helvetica, sans-serif !important;
          box-sizing: border-box !important;
        }
        .ba-pdf-sheet th {
          background: #d1d5db !important;
          color: #111827 !important;
          text-transform: none !important;
          letter-spacing: 0 !important;
        }
        .ba-pdf-sheet td {
          color: #111827 !important;
          background: #ffffff !important;
        }
      </style>

      <!-- Top Centered Colorful Logo -->
      <div style="text-align:center;margin-bottom:14px;">
        <img src="${PROPOSAL_LOGO_DATA_URI}" alt="CI 360°" style="width:52px;height:52px;object-fit:contain;display:block;margin:0 auto 4px;" />
        <div style="font-size:12.5px;font-weight:800;color:#0369a1;letter-spacing:0.5px;">CI <span style="color:#06b6d4;">360°</span></div>
      </div>

      <div style="border-top:1.5px solid #1f2937;margin-bottom:14px;"></div>

      <!-- Title -->
      <div style="text-align:center;font-size:17px;font-weight:800;letter-spacing:0.6px;color:#111827;margin-bottom:18px;text-transform:uppercase;">
        BUDGET APPROVAL
      </div>

      <!-- Header Underlined Fields -->
      <div style="margin-bottom:16px;font-size:13px;color:#111827;">
        <div style="display:flex;align-items:flex-end;margin-bottom:10px;">
          <span style="font-weight:700;min-width:125px;">Date:</span>
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${escapeHtml(formatDisplayDate(doc.date || ''))}</span>
        </div>
        <div style="display:flex;align-items:flex-end;margin-bottom:10px;">
          <span style="font-weight:700;min-width:125px;">Vendor Name:</span>
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${escapeHtml(doc.vendorName || '')}</span>
        </div>
        <div style="display:flex;align-items:flex-end;">
          <span style="font-weight:700;min-width:140px;">Task / Deliverables:</span>
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${escapeHtml(doc.taskDeliverables || '')}</span>
        </div>
      </div>

      <!-- Task / Quantity Table -->
      <table style="width:100%;border-collapse:collapse;border:1.5px solid #1f2937;table-layout:fixed;margin-bottom:18px;">
        <colgroup>
          <col style="width:10%;">
          <col style="width:66%;">
          <col style="width:24%;">
        </colgroup>
        <thead>
          <tr style="background:#d1d5db !important;">
            <th style="border:1.2px solid #1f2937;padding:8px 6px;font-size:12.5px;font-weight:700;text-align:center;background:#d1d5db !important;color:#111827 !important;">No.</th>
            <th style="border:1.2px solid #1f2937;padding:8px 10px;font-size:12.5px;font-weight:700;text-align:left;background:#d1d5db !important;color:#111827 !important;">Task</th>
            <th style="border:1.2px solid #1f2937;padding:8px 10px;font-size:12.5px;font-weight:700;text-align:left;background:#d1d5db !important;color:#111827 !important;">Quantity</th>
          </tr>
        </thead>
        <tbody>
          ${displayRows.map(r => `
            <tr style="height:34px;">
              <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12.5px;text-align:center;font-weight:600;">${r.no}</td>
              <td style="border:1px solid #1f2937;padding:6px 10px;font-size:12.5px;text-align:left;word-break:break-word;">${escapeHtml(r.task)}</td>
              <td style="border:1px solid #1f2937;padding:6px 10px;font-size:12.5px;text-align:left;word-break:break-word;">${escapeHtml(r.quantity)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <!-- Amount -->
      <div style="display:flex;align-items:flex-end;margin-bottom:16px;font-size:13px;color:#111827;">
        <span style="font-weight:700;min-width:75px;">Amount:</span>
        <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:700;">${escapeHtml(doc.amount || '')}</span>
      </div>

      <!-- Justification -->
      <div style="margin-bottom:32px;font-size:13px;color:#111827;">
        <div style="font-weight:700;margin-bottom:8px;">Justification</div>
        <div style="min-height:112px;border-top:1px solid #d1d5db;padding:6px 4px;line-height:28px;background:repeating-linear-gradient(to bottom, transparent, transparent 27px, #1f2937 27px, #1f2937 28px);font-size:12.5px;">
          ${escapeHtml(justText)}
        </div>
      </div>

      <!-- 4 Approval Signature Boxes (with generous blank space above names for signing) -->
      <table style="width:100%;border-collapse:collapse;border:1.2px solid #1f2937;table-layout:fixed;">
        <tr>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${approvalStampHtml(doc.approver1Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${escapeHtml(doc.approver1Name || 'Pramit Ghosh')}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${approvalStampHtml(doc.approver2Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${escapeHtml(doc.approver2Name || 'Aashit Shah')}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${approvalStampHtml(doc.approver3Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${escapeHtml(doc.approver3Name || 'Urna Banerji')}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            <div style="height:20px;"></div>
            <div style="font-size:12px;font-weight:700;color:#111827;">Name: ${escapeHtml(doc.clientServicingName || '')}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">${escapeHtml(doc.clientServicingRole || 'Client Servicing')}</div>
          </td>
        </tr>
      </table>

      ${doc.footerNotes ? `
        <div style="margin-top:16px;font-size:12px;color:#374151;white-space:pre-wrap;">${escapeHtml(doc.footerNotes)}</div>
      ` : ''}
    </div>
  `;
}

async function downloadBudgetPdf(doc, btn) {
  const oldText = btn ? btn.textContent : '';
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'Generating PDF…';
  }

  const stage = document.createElement('div');
  stage.style.cssText = 'position:fixed;top:-99999px;left:-99999px;width:760px;background:#ffffff;z-index:-1;';
  document.body.appendChild(stage);

  try {
    const [h2c, jspdfMod] = await Promise.all([
      loadScript(CDN.html2canvas, 'html2canvas'),
      loadScript(CDN.jspdf, 'jspdf')
    ]);
    const { jsPDF } = jspdfMod || window.jspdf;

    stage.innerHTML = buildPrintableBudgetHTML(doc);
    const sheetEl = stage.querySelector('.ba-pdf-sheet');
    const imgs = sheetEl.querySelectorAll('img');
    await Promise.all(Array.from(imgs).map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; })));

    const canvas = await h2c(sheetEl, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
      logging: false
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const margin = 10;
    const maxW = pageW - margin * 2;
    const maxH = pageH - margin * 2;

    let renderW = maxW;
    let renderH = (canvas.height * renderW) / canvas.width;
    if (renderH > maxH) {
      renderH = maxH;
      renderW = (canvas.width * renderH) / canvas.height;
    }
    const x = (pageW - renderW) / 2;
    const y = margin;

    pdf.addImage(imgData, 'PNG', x, y, renderW, renderH);
    const safeVendor = (doc.vendorName || 'Budget_Approval').replace(/[^a-zA-Z0-9_-]/g, '_');
    const safeDate = (doc.date || new Date().toISOString().slice(0, 10)).replace(/[^a-zA-Z0-9_-]/g, '_');
    pdf.save(`Budget_Approval_${safeVendor}_${safeDate}.pdf`);
    flashToast('Budget Approval PDF downloaded! 📄');
  } catch (err) {
    console.error('Budget Approval PDF Error:', err);
    flashToast('Failed to generate PDF: ' + err.message, true);
  } finally {
    stage.remove();
    if (btn) {
      btn.disabled = false;
      btn.textContent = oldText;
    }
  }
}

function printBudgetApproval(doc) {
  const html = buildPrintableBudgetHTML(doc);
  const win = window.open('', '_blank', 'width=850,height=1050');
  if (!win) {
    flashToast('Popup blocked. Please allow popups to print.', true);
    return;
  }
  win.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Budget Approval - ${escapeHtml(doc.vendorName || formatDisplayDate(doc.date || ''))}</title>
        <style>
          @page { size: A4 portrait; margin: 10mm; }
          body { margin: 0; padding: 0; background: #fff; display: flex; justify-content: center; }
          .ba-pdf-sheet { width: 100% !important; max-width: 760px !important; }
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

export async function initBudgetApprovals(container, options = {}) {
  if (!container) return;
  const currentUser = options.currentUser || {};
  const isAdminUser = currentUser.role === 'superadmin' || currentUser.role === 'admin';

  const state = {
    docs: [],
    personnel: [],
    loading: true,
    view: 'list',
    editingDoc: null,
    search: '',
    monthFilter: 'all',
    sortBy: 'month_desc'
  };

  async function loadDocs() {
    state.loading = true;
    render();
    try {
      const [data, personnel] = await Promise.all([
        apiGet('/budget-approvals'),
        apiGet('/personnel').catch(() => [])
      ]);
      state.docs = Array.isArray(data) ? data : [];
      state.personnel = Array.isArray(personnel) ? personnel : [];
    } catch (err) {
      flashToast('Failed to load budget approvals: ' + err.message, true);
      state.docs = [];
    } finally {
      state.loading = false;
      render();
    }
  }

  function startNewDoc() {
    state.editingDoc = {
      _id: null,
      date: new Date().toISOString().slice(0, 10),
      vendorName: '',
      taskDeliverables: '',
      rows: emptyRows(4),
      amount: '',
      justification: '',
      approver1Name: 'Pramit Ghosh',
      approver1Status: 'Pending',
      approver2Name: 'Aashit Shah',
      approver2Status: 'Pending',
      approver3Name: 'Urna Banerji',
      approver3Status: 'Pending',
      clientServicingName: currentUser.name || '',
      clientServicingRole: 'Client Servicing',
      footerNotes: '',
      attachments: []
    };
    state.view = 'editor';
    render();
  }

  function startEditDoc(doc) {
    const clonedRows = Array.isArray(doc.rows) && doc.rows.length > 0
      ? doc.rows.map((r, i) => ({
          no: i + 1,
          task: r.task || '',
          quantity: r.quantity || ''
        }))
      : emptyRows(4);

    state.editingDoc = {
      _id: doc._id,
      date: doc.date || '',
      vendorName: doc.vendorName || '',
      taskDeliverables: doc.taskDeliverables || '',
      rows: clonedRows,
      amount: doc.amount || '',
      justification: doc.justification || '',
      approver1Name: doc.approver1Name ?? 'Pramit Ghosh',
      approver1Status: doc.approver1Status || 'Pending',
      approver2Name: doc.approver2Name ?? 'Aashit Shah',
      approver2Status: doc.approver2Status || 'Pending',
      approver3Name: doc.approver3Name ?? 'Urna Banerji',
      approver3Status: doc.approver3Status || 'Pending',
      clientServicingName: doc.clientServicingName ?? '',
      clientServicingRole: doc.clientServicingRole ?? 'Client Servicing',
      footerNotes: doc.footerNotes || '',
      attachments: Array.isArray(doc.attachments) ? [...doc.attachments] : []
    };
    state.view = 'editor';
    render();
  }

  function statusBadge(doc) {
    const statuses = [doc.approver1Status, doc.approver2Status, doc.approver3Status];
    if (statuses.some(s => s === 'Rejected')) {
      return '<span class="badge red">Rejected</span>';
    }
    const approvedCount = statuses.filter(s => s === 'Approved').length;
    if (approvedCount === 3) {
      return '<span class="badge green">Fully Approved (3/3)</span>';
    }
    if (approvedCount > 0) {
      return `<span class="badge blue">Approved (${approvedCount}/3)</span>`;
    }
    return '<span class="badge amber">Pending Approval</span>';
  }

  function getMonthKey(d) {
    const raw = (d.date || (d.createdAt ? new Date(d.createdAt).toISOString().slice(0, 10) : '')).trim();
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
    const uniqueMonths = Array.from(new Set(
      state.docs.map(getMonthKey).filter(Boolean)
    )).sort((a, b) => b.localeCompare(a));

    const filtered = state.docs
      .filter(d => {
        if (state.monthFilter !== 'all' && getMonthKey(d) !== state.monthFilter) {
          return false;
        }
        if (!q) return true;
        const hay = [
          d.date,
          d.vendorName,
          d.taskDeliverables,
          d.amount,
          d.justification,
          d.clientServicingName,
          d.createdByName,
          ...(Array.isArray(d.rows) ? d.rows.flatMap(r => [r.task, r.quantity]) : [])
        ].filter(Boolean).join(' ').toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => {
        const da = a.date || (a.createdAt ? new Date(a.createdAt).toISOString().slice(0, 10) : '');
        const db = b.date || (b.createdAt ? new Date(b.createdAt).toISOString().slice(0, 10) : '');
        const ma = getMonthKey(a);
        const mb = getMonthKey(b);
        if (state.sortBy === 'month_asc' || state.sortBy === 'date_asc') {
          if (ma !== mb) return ma.localeCompare(mb);
          return da.localeCompare(db);
        }
        if (state.sortBy === 'vendor_asc') {
          return (a.vendorName || 'zzzz').trim().toLowerCase().localeCompare((b.vendorName || 'zzzz').trim().toLowerCase());
        }
        if (ma !== mb) return mb.localeCompare(ma);
        return db.localeCompare(da);
      });

    const totalCount = state.docs.length;
    const approvedCount = state.docs.filter(d =>
      d.approver1Status === 'Approved' || d.approver2Status === 'Approved' || d.approver3Status === 'Approved'
    ).length;
    const pendingCount = totalCount - approvedCount;

    container.innerHTML = `
      <div class="ba-wrap" style="max-width:1280px;margin:0 auto;">
        <div class="section-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;">
          <div>
            <h2 style="margin:0;font-size:20px;font-weight:800;color:var(--text-1);display:flex;align-items:center;gap:8px;">
              <span>📑</span> Budget Approval
            </h2>
            <div style="font-size:12.5px;color:var(--text-3);margin-top:2px;">
              Create, edit, approve & download formatted Budget Approval PDFs with the CI 360° logo
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <select id="baSortBy" class="input" style="width:195px;font-size:12.5px;">
              <option value="month_desc" ${state.sortBy === 'month_desc' ? 'selected' : ''}>Sort: Month-Wise (Newest)</option>
              <option value="month_asc" ${state.sortBy === 'month_asc' ? 'selected' : ''}>Sort: Month-Wise (Oldest)</option>
              <option value="date_desc" ${state.sortBy === 'date_desc' ? 'selected' : ''}>Sort: Date (Newest First)</option>
              <option value="date_asc" ${state.sortBy === 'date_asc' ? 'selected' : ''}>Sort: Date (Oldest First)</option>
              <option value="vendor_asc" ${state.sortBy === 'vendor_asc' ? 'selected' : ''}>Sort: Vendor (A–Z)</option>
            </select>
            <select id="baMonthFilter" class="input" style="width:165px;font-size:12.5px;">
              <option value="all" ${state.monthFilter === 'all' ? 'selected' : ''}>All Months</option>
              ${uniqueMonths.map(ym => `<option value="${escapeHtml(ym)}" ${state.monthFilter === ym ? 'selected' : ''}>${escapeHtml(formatMonthLabel(ym))}</option>`).join('')}
            </select>
            <input type="text" id="baSearchInput" class="input" placeholder="🔍 Search vendor, task, amount..." value="${escapeHtml(state.search)}" style="width:220px;font-size:12.5px;">
            <button type="button" id="baNewBtn" class="btn primary">+ New Budget Approval</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Total Budget Sheets</div>
            <div class="kpi-value">${totalCount}</div>
            <div class="kpi-sub">Submitted budget approvals</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Approved / In Progress</div>
            <div class="kpi-value">${approvedCount}</div>
            <div class="kpi-sub">With at least 1 approval</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Pending Approval</div>
            <div class="kpi-value">${pendingCount}</div>
            <div class="kpi-sub">Awaiting approver sign-off</div>
          </div>
        </div>

        ${state.loading ? `<div class="empty">Loading budget approvals…</div>` : filtered.length === 0 ? `
          <div class="card" style="padding:42px 24px;text-align:center;">
            <div style="font-size:36px;margin-bottom:10px;">📑</div>
            <h3 style="margin:0 0 6px;color:var(--text-1);">No Budget Approvals Yet</h3>
            <p style="margin:0 0 16px;color:var(--text-3);font-size:13px;">Create your first Budget Approval form to fill vendor details, tasks, justification & export PDF.</p>
            <button type="button" id="baEmptyNewBtn" class="btn primary">+ Create Budget Approval</button>
          </div>
        ` : `
          <div class="card" style="overflow-x:auto;">
            <table class="table" style="width:100%;min-width:780px;">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Vendor Name</th>
                  <th>Task / Deliverables</th>
                  <th>Amount</th>
                  <th>Client Servicing</th>
                  <th>Status</th>
                  <th style="text-align:right;">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(d => `
                  <tr>
                    <td style="font-weight:700;white-space:nowrap;">${escapeHtml(formatDisplayDate(d.date) || '—')}</td>
                    <td style="font-weight:600;color:var(--text-1);">${escapeHtml(d.vendorName || '—')}</td>
                    <td>
                      <div style="font-weight:600;color:var(--text-1);">${escapeHtml(d.taskDeliverables || '—')}</div>
                      <div style="font-size:11.5px;color:var(--text-3);">${(d.rows || []).filter(r => r.task || r.quantity).length} task row(s)</div>
                    </td>
                    <td style="font-weight:700;color:var(--accent);">${escapeHtml(d.amount || '—')}</td>
                    <td style="font-size:12.5px;color:var(--text-2);">${escapeHtml(d.clientServicingName || d.createdByName || '—')}</td>
                    <td>${statusBadge(d)}</td>
                    <td style="text-align:right;white-space:nowrap;">
                      <div style="display:inline-flex;gap:6px;">
                        <button type="button" class="btn small ghost ba-edit-btn" data-id="${d._id}">✏️ Edit</button>
                        <button type="button" class="btn small primary ba-pdf-btn" data-id="${d._id}">📄 PDF</button>
                        <button type="button" class="btn small ghost ba-print-btn" data-id="${d._id}" title="Print">🖨️</button>
                        <button type="button" class="btn small danger ba-del-btn" data-id="${d._id}" title="Delete">🗑️</button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;

    const sortByEl = container.querySelector('#baSortBy');
    if (sortByEl) {
      sortByEl.onchange = (e) => {
        state.sortBy = e.target.value;
        render();
      };
    }

    const monthFilterEl = container.querySelector('#baMonthFilter');
    if (monthFilterEl) {
      monthFilterEl.onchange = (e) => {
        state.monthFilter = e.target.value;
        render();
      };
    }

    const searchInp = container.querySelector('#baSearchInput');
    if (searchInp) {
      searchInp.oninput = (e) => {
        state.search = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const nextInp = container.querySelector('#baSearchInput');
        if (nextInp) {
          nextInp.focus();
          try { nextInp.setSelectionRange(pos, pos); } catch (_) {}
        }
      };
    }

    const newBtn = container.querySelector('#baNewBtn');
    const emptyNewBtn = container.querySelector('#baEmptyNewBtn');
    if (newBtn) newBtn.onclick = startNewDoc;
    if (emptyNewBtn) emptyNewBtn.onclick = startNewDoc;

    container.querySelectorAll('.ba-edit-btn').forEach(btn => {
      btn.onclick = () => {
        const d = state.docs.find(x => String(x._id) === String(btn.dataset.id));
        if (d) startEditDoc(d);
      };
    });

    container.querySelectorAll('.ba-pdf-btn').forEach(btn => {
      btn.onclick = () => {
        const d = state.docs.find(x => String(x._id) === String(btn.dataset.id));
        if (d) downloadBudgetPdf(d, btn);
      };
    });

    container.querySelectorAll('.ba-print-btn').forEach(btn => {
      btn.onclick = () => {
        const d = state.docs.find(x => String(x._id) === String(btn.dataset.id));
        if (d) printBudgetApproval(d);
      };
    });

    container.querySelectorAll('.ba-del-btn').forEach(btn => {
      btn.onclick = async () => {
        if (!confirm('Are you sure you want to delete this Budget Approval sheet?')) return;
        try {
          await apiDelete(`/budget-approvals/${btn.dataset.id}`);
          flashToast('Budget approval deleted');
          await loadDocs();
        } catch (err) {
          flashToast('Delete failed: ' + err.message, true);
        }
      };
    });
  }

  function readEditorDOMIntoState() {
    const d = state.editingDoc;
    if (!d) return d;

    const getVal = (id) => container.querySelector(id)?.value ?? '';
    d.date = getVal('#baDate');
    d.vendorName = getVal('#baVendorName');
    d.taskDeliverables = getVal('#baTaskDeliverables');
    d.amount = getVal('#baAmount');
    d.justification = getVal('#baJustification');
    d.approver1Name = getVal('#baApp1Name');
    d.approver1Status = getVal('#baApp1Status') || d.approver1Status || 'Pending';
    d.approver2Name = getVal('#baApp2Name');
    d.approver2Status = getVal('#baApp2Status') || d.approver2Status || 'Pending';
    d.approver3Name = getVal('#baApp3Name');
    d.approver3Status = getVal('#baApp3Status') || d.approver3Status || 'Pending';
    d.clientServicingName = getVal('#baCsName');
    d.clientServicingRole = getVal('#baCsRole') || 'Client Servicing';
    d.footerNotes = getVal('#baFooterNotes');

    const rowEls = container.querySelectorAll('.ba-editor-row');
    d.rows = Array.from(rowEls).map((tr, i) => ({
      no: i + 1,
      task: tr.querySelector('.ba-r-task')?.value || '',
      quantity: tr.querySelector('.ba-r-qty')?.value || ''
    }));

    return d;
  }

  function renderEditorView() {
    const d = state.editingDoc;
    if (!d) return;

    const approverOptions = Array.from(new Set([
      'Urna Banerji',
      ...(state.personnel || []).map(p => (p.name || '').trim()).filter(Boolean),
      d.approver3Name ? d.approver3Name.trim() : ''
    ].filter(Boolean)));

    const renderStatusControl = (statusVal, statusId) => isAdminUser ? `
      <select id="${statusId}" class="input" style="font-size:11.5px;padding:4px 6px;">
        <option value="Pending" ${statusVal === 'Pending' ? 'selected' : ''}>⏳ Pending</option>
        <option value="Approved" ${statusVal === 'Approved' ? 'selected' : ''}>✓ Approved</option>
        <option value="Rejected" ${statusVal === 'Rejected' ? 'selected' : ''}>✕ Rejected</option>
      </select>
    ` : `
      <div style="text-align:center;font-size:11px;font-weight:700;color:${statusVal === 'Approved' ? '#10b981' : statusVal === 'Rejected' ? '#ef4444' : 'var(--text-3)'};">
        ${statusVal === 'Approved' ? '✓ Approved' : statusVal === 'Rejected' ? '✕ Rejected' : '⏳ Pending'}
      </div>
      <input type="hidden" id="${statusId}" value="${escapeHtml(statusVal)}" />
    `;

    const renderFixedApproverCard = (fixedName, statusVal, nameId, statusId) => `
      <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
        <div style="font-size:13px;font-weight:700;color:var(--text-1);text-align:center;padding:6px 4px 2px;">${escapeHtml(fixedName)}</div>
        <input type="hidden" id="${nameId}" value="${escapeHtml(fixedName)}" />
        <div style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;">Approver</div>
        ${renderStatusControl(statusVal, statusId)}
      </div>
    `;

    const renderDropdownApproverCard = (selectedName, statusVal, nameId, statusId) => `
      <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
        <select id="${nameId}" class="input" style="font-size:12.5px;font-weight:700;text-align:center;padding:5px 6px;">
          ${approverOptions.map(opt => `<option value="${escapeHtml(opt)}" ${(selectedName || 'Urna Banerji') === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`).join('')}
        </select>
        <div style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;">Approver</div>
        ${renderStatusControl(statusVal, statusId)}
      </div>
    `;

    container.innerHTML = `
      <div class="ba-editor-wrap" style="max-width:960px;margin:0 auto;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" id="baBackBtn" class="btn ghost small">← Back to List</button>
            <h2 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">
              ${d._id ? 'Edit Budget Approval' : 'New Budget Approval'}
            </h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="baPrintEditorBtn" class="btn ghost small">🖨️ Print</button>
            <button type="button" id="baPdfEditorBtn" class="btn ghost small" style="border-color:var(--accent);color:var(--accent);">📄 Download PDF</button>
            <button type="button" id="baSaveBtn" class="btn primary small">💾 Save Sheet</button>
          </div>
        </div>

        <div class="card" style="padding:22px;overflow-x:auto;">
          <div style="min-width:680px;border:1.5px solid var(--border-md);border-radius:8px;padding:20px 24px;">
            <!-- Centered Logo -->
            <div style="text-align:center;margin-bottom:12px;">
              <img src="${PROPOSAL_LOGO_DATA_URI}" alt="CI 360°" style="width:48px;height:48px;object-fit:contain;display:block;margin:0 auto 4px;" />
              <div style="font-size:12px;font-weight:800;color:#0284c7;">CI <span style="color:#06b6d4;">360°</span></div>
            </div>
            <div style="border-top:1.5px solid var(--border-md);margin-bottom:14px;"></div>

            <div style="text-align:center;font-size:17px;font-weight:800;letter-spacing:0.6px;color:var(--text-1);margin-bottom:18px;text-transform:uppercase;">
              BUDGET APPROVAL
            </div>

            <!-- Header Inputs -->
            <div style="display:grid;grid-template-columns:1fr;gap:10px;margin-bottom:18px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="baDate" style="min-width:135px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Date:</label>
                <input type="date" id="baDate" class="input" value="${escapeHtml(d.date || '')}" style="max-width:220px;font-size:12.5px;" />
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="baVendorName" style="min-width:135px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Vendor Name:</label>
                <input type="text" id="baVendorName" class="input" placeholder="e.g. Thehrav - Akshat" value="${escapeHtml(d.vendorName || '')}" style="font-size:12.5px;" />
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="baTaskDeliverables" style="min-width:135px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Task / Deliverables:</label>
                <input type="text" id="baTaskDeliverables" class="input" placeholder="e.g. November - 9 Reel Edits" value="${escapeHtml(d.taskDeliverables || '')}" style="font-size:12.5px;" />
              </div>
            </div>

            <!-- Task & Quantity Table -->
            <table style="width:100%;border-collapse:collapse;table-layout:fixed;border:1.5px solid var(--border-md);margin-bottom:12px;">
              <colgroup>
                <col style="width:60px;">
                <col style="width:60%;">
                <col style="width:30%;">
                <col style="width:44px;">
              </colgroup>
              <thead>
                <tr style="background:rgba(148,163,184,0.22);border-bottom:1.5px solid var(--border-md);">
                  <th style="padding:9px 6px;font-size:12px;font-weight:700;text-align:center;border-right:1px solid var(--border-sm);">No.</th>
                  <th style="padding:9px 8px;font-size:12px;font-weight:700;text-align:left;border-right:1px solid var(--border-sm);">Task</th>
                  <th style="padding:9px 8px;font-size:12px;font-weight:700;text-align:left;border-right:1px solid var(--border-sm);">Quantity</th>
                  <th style="padding:9px 4px;font-size:11px;text-align:center;"></th>
                </tr>
              </thead>
              <tbody>
                ${d.rows.map((r, idx) => `
                  <tr class="ba-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${idx + 1}</td>
                    <td style="padding:5px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input ba-r-task" placeholder="Task description..." value="${escapeHtml(r.task || '')}" style="padding:6px 8px;font-size:12.5px;" />
                    </td>
                    <td style="padding:5px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input ba-r-qty" placeholder="e.g. 9 reels" value="${escapeHtml(r.quantity || '')}" style="padding:6px 8px;font-size:12.5px;" />
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small ba-remove-row-btn" data-idx="${idx}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>

            <div style="margin-bottom:16px;">
              <button type="button" id="baAddRowBtn" class="btn small ghost" style="border:1px dashed var(--accent);color:var(--accent);font-weight:700;">+ Add Row</button>
            </div>

            <!-- Amount -->
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
              <label for="baAmount" style="min-width:90px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Amount:</label>
              <input type="text" id="baAmount" class="input" placeholder="e.g. 1000 Rs / reel Edit = 9,000 Rs" value="${escapeHtml(d.amount || '')}" style="font-size:12.5px;font-weight:600;" />
            </div>

            <!-- Justification -->
            <div style="margin-bottom:20px;">
              <label for="baJustification" style="font-size:13px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Justification</label>
              <textarea id="baJustification" class="input" rows="3" placeholder="Enter justification details..." style="font-size:12.5px;resize:vertical;">${escapeHtml(d.justification || '')}</textarea>
            </div>

            <!-- 4 Sign-Off Boxes -->
            <div style="display:grid;grid-template-columns:repeat(4, 1fr);gap:12px;margin-bottom:16px;">
              ${renderFixedApproverCard('Pramit Ghosh', d.approver1Status, 'baApp1Name', 'baApp1Status')}
              ${renderFixedApproverCard('Aashit Shah', d.approver2Status, 'baApp2Name', 'baApp2Status')}
              ${renderDropdownApproverCard(d.approver3Name || 'Urna Banerji', d.approver3Status, 'baApp3Name', 'baApp3Status')}
              <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;justify-content:center;gap:6px;">
                <input type="text" id="baCsName" class="input" placeholder="Client Servicing Name..." value="${escapeHtml(d.clientServicingName || '')}" style="font-size:12.5px;font-weight:700;text-align:center;" />
                <div style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;">Client Servicing</div>
                <input type="hidden" id="baCsRole" value="Client Servicing" />
              </div>
            </div>

            <!-- Optional Notes & Attachments -->
            <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
              <div style="margin-bottom:10px;">
                <label for="baFooterNotes" style="font-size:12px;font-weight:700;color:var(--text-2);display:block;margin-bottom:4px;">Notes (Optional):</label>
                <input type="text" id="baFooterNotes" class="input" placeholder="e.g. For Dec - 2026" value="${escapeHtml(d.footerNotes || '')}" style="font-size:12px;" />
              </div>
              ${renderAttachmentUploader({
                id: 'ba-attachments-uploader',
                label: 'Attachments (Optional)',
                subtitle: 'Attach supporting quotes, screenshots, or vendor bills'
              })}
            </div>
          </div>
        </div>
      </div>
    `;

    bindAttachmentUploader('ba-attachments-uploader', {
      existing: Array.isArray(d.attachments) ? d.attachments : []
    });

    container.querySelector('#baBackBtn').onclick = () => {
      state.view = 'list';
      state.editingDoc = null;
      render();
    };

    container.querySelector('#baAddRowBtn').onclick = () => {
      readEditorDOMIntoState();
      d.attachments = getUploaderAttachments('ba-attachments-uploader');
      d.rows.push({ no: d.rows.length + 1, task: '', quantity: '' });
      render();
    };

    container.querySelectorAll('.ba-remove-row-btn').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        readEditorDOMIntoState();
        d.attachments = getUploaderAttachments('ba-attachments-uploader');
        const idx = parseInt(btn.dataset.idx, 10);
        if (d.rows.length <= 1) {
          d.rows = emptyRows(1);
        } else if (!isNaN(idx) && idx >= 0 && idx < d.rows.length) {
          d.rows.splice(idx, 1);
        }
        render();
      };
    });

    container.querySelector('#baSaveBtn').onclick = async () => {
      readEditorDOMIntoState();
      d.attachments = getUploaderAttachments('ba-attachments-uploader');
      const saveBtn = container.querySelector('#baSaveBtn');
      const oldTxt = saveBtn.textContent;
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving…';

      try {
        const payload = {
          date: d.date,
          vendorName: d.vendorName,
          taskDeliverables: d.taskDeliverables,
          rows: d.rows,
          amount: d.amount,
          justification: d.justification,
          approver1Name: d.approver1Name,
          approver1Status: d.approver1Status,
          approver2Name: d.approver2Name,
          approver2Status: d.approver2Status,
          approver3Name: d.approver3Name,
          approver3Status: d.approver3Status,
          clientServicingName: d.clientServicingName,
          clientServicingRole: d.clientServicingRole,
          footerNotes: d.footerNotes,
          attachments: d.attachments
        };
        if (d._id) {
          await apiPut(`/budget-approvals/${d._id}`, payload);
          flashToast('Budget approval updated! ✓');
        } else {
          const saved = await apiPost('/budget-approvals', payload);
          d._id = saved._id;
          flashToast('Budget approval saved! ✓');
        }
        apiGet('/budget-approvals').then(res => { if (Array.isArray(res)) state.docs = res; }).catch(() => {});
      } catch (err) {
        flashToast('Failed to save: ' + err.message, true);
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = oldTxt;
      }
    };

    container.querySelector('#baPdfEditorBtn').onclick = async (e) => {
      readEditorDOMIntoState();
      await downloadBudgetPdf(d, e.currentTarget);
    };

    container.querySelector('#baPrintEditorBtn').onclick = () => {
      readEditorDOMIntoState();
      printBudgetApproval(d);
    };
  }

  function render() {
    if (state.view === 'editor') {
      renderEditorView();
    } else {
      renderListView();
    }
  }

  await loadDocs();
}
