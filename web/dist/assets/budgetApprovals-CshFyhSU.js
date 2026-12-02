import{c as j,k as b,e as o,l as L,q as F,s as I,t as z,m as O,j as U}from"./api-E5FGZ_ku.js";import{P as T}from"./proposalLogo-CEzMQcIk.js";const C={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"};function R(e,r){return r&&window[r]?Promise.resolve(window[r]):new Promise((d,v)=>{const i=document.querySelector(`script[src="${e}"]`);if(i){if(r&&window[r])return d(window[r]);i.addEventListener("load",()=>d(r?window[r]:!0)),i.addEventListener("error",()=>v(new Error("Failed to load "+e)));return}const m=document.createElement("script");m.src=e,m.async=!0,m.onload=()=>d(r?window[r]:!0),m.onerror=()=>v(new Error("Failed to load "+e)),document.head.appendChild(m)})}function D(e=4){return Array.from({length:e},(r,d)=>({no:d+1,task:"",quantity:""}))}function B(e){if(!e)return"";const r=String(e).trim(),d=r.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(d){const v=new Date(`${d[1]}-${d[2]}-${d[3]}T00:00:00`);return isNaN(v.getTime())?`${d[3]}-${d[2]}-${d[1]}`:v.toLocaleDateString("en-US",{month:"long",day:"2-digit",year:"numeric"})}return r}function P(e){return e==="Approved"?'<div style="font-size:10px;font-weight:800;color:#059669;border:1px solid #059669;border-radius:4px;padding:1px 6px;display:inline-block;margin-bottom:6px;letter-spacing:0.4px;">✓ APPROVED</div>':e==="Rejected"?'<div style="font-size:10px;font-weight:800;color:#dc2626;border:1px solid #dc2626;border-radius:4px;padding:1px 6px;display:inline-block;margin-bottom:6px;letter-spacing:0.4px;">✕ REJECTED</div>':'<div style="height:20px;"></div>'}function _(e){const r=Array.isArray(e.rows)?e.rows:[],d=Math.max(1,r.length),v=[];for(let u=0;u<d;u++){const y=r[u]||{};v.push({no:u+1,task:y.task||"",quantity:y.quantity||""})}const m=(e.justification||"").split(/\r?\n/).filter(Boolean).join(" ");return`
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
        <img src="${T}" alt="CI 360°" style="width:52px;height:52px;object-fit:contain;display:block;margin:0 auto 4px;" />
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
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${o(B(e.date||""))}</span>
        </div>
        <div style="display:flex;align-items:flex-end;margin-bottom:10px;">
          <span style="font-weight:700;min-width:125px;">Vendor Name:</span>
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${o(e.vendorName||"")}</span>
        </div>
        <div style="display:flex;align-items:flex-end;">
          <span style="font-weight:700;min-width:140px;">Task / Deliverables:</span>
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${o(e.taskDeliverables||"")}</span>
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
          ${v.map(u=>`
            <tr style="height:34px;">
              <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12.5px;text-align:center;font-weight:600;">${u.no}</td>
              <td style="border:1px solid #1f2937;padding:6px 10px;font-size:12.5px;text-align:left;word-break:break-word;">${o(u.task)}</td>
              <td style="border:1px solid #1f2937;padding:6px 10px;font-size:12.5px;text-align:left;word-break:break-word;">${o(u.quantity)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <!-- Amount -->
      <div style="display:flex;align-items:flex-end;margin-bottom:16px;font-size:13px;color:#111827;">
        <span style="font-weight:700;min-width:75px;">Amount:</span>
        <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:700;">${o(e.amount||"")}</span>
      </div>

      <!-- Justification -->
      <div style="margin-bottom:32px;font-size:13px;color:#111827;">
        <div style="font-weight:700;margin-bottom:8px;">Justification</div>
        <div style="min-height:112px;border-top:1px solid #d1d5db;padding:6px 4px;line-height:28px;background:repeating-linear-gradient(to bottom, transparent, transparent 27px, #1f2937 27px, #1f2937 28px);font-size:12.5px;">
          ${o(m)}
        </div>
      </div>

      <!-- 4 Approval Signature Boxes (with generous blank space above names for signing) -->
      <table style="width:100%;border-collapse:collapse;border:1.2px solid #1f2937;table-layout:fixed;">
        <tr>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${P(e.approver1Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${o(e.approver1Name||"Pramit Ghosh")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${P(e.approver2Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${o(e.approver2Name||"Aashit Shah")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${P(e.approver3Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${o(e.approver3Name||"Urna Banerji")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            <div style="height:20px;"></div>
            <div style="font-size:12px;font-weight:700;color:#111827;">Name: ${o(e.clientServicingName||"")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">${o(e.clientServicingRole||"Client Servicing")}</div>
          </td>
        </tr>
      </table>

      ${e.footerNotes?`
        <div style="margin-top:16px;font-size:12px;color:#374151;white-space:pre-wrap;">${o(e.footerNotes)}</div>
      `:""}
    </div>
  `}async function q(e,r){const d=r?r.textContent:"";r&&(r.disabled=!0,r.textContent="Generating PDF…");const v=document.createElement("div");v.style.cssText="position:fixed;top:-99999px;left:-99999px;width:760px;background:#ffffff;z-index:-1;",document.body.appendChild(v);try{const[i,m]=await Promise.all([R(C.html2canvas,"html2canvas"),R(C.jspdf,"jspdf")]),{jsPDF:u}=m||window.jspdf;v.innerHTML=_(e);const y=v.querySelector(".ba-pdf-sheet"),N=y.querySelectorAll("img");await Promise.all(Array.from(N).map(g=>g.complete?Promise.resolve():new Promise($=>{g.onload=$,g.onerror=$})));const h=await i(y,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),w=h.toDataURL("image/png"),A=new u({unit:"mm",format:"a4",orientation:"portrait"}),f=A.internal.pageSize.getWidth(),t=A.internal.pageSize.getHeight(),n=10,s=f-n*2,l=t-n*2;let p=s,x=h.height*p/h.width;x>l&&(x=l,p=h.width*x/h.height);const S=(f-p)/2,k=n;A.addImage(w,"PNG",S,k,p,x);const a=(e.vendorName||"Budget_Approval").replace(/[^a-zA-Z0-9_-]/g,"_"),c=(e.date||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");A.save(`Budget_Approval_${a}_${c}.pdf`),b("Budget Approval PDF downloaded! 📄")}catch(i){console.error("Budget Approval PDF Error:",i),b("Failed to generate PDF: "+i.message,!0)}finally{v.remove(),r&&(r.disabled=!1,r.textContent=d)}}function E(e){const r=_(e),d=window.open("","_blank","width=850,height=1050");if(!d){b("Popup blocked. Please allow popups to print.",!0);return}d.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Budget Approval - ${o(e.vendorName||B(e.date||""))}</title>
        <style>
          @page { size: A4 portrait; margin: 10mm; }
          body { margin: 0; padding: 0; background: #fff; display: flex; justify-content: center; }
          .ba-pdf-sheet { width: 100% !important; max-width: 760px !important; }
        </style>
      </head>
      <body>
        ${r}
        <script>
          window.onload = function() {
            setTimeout(function() { window.focus(); window.print(); }, 300);
          };
        <\/script>
      </body>
    </html>
  `),d.document.close()}async function J(e,r={}){if(!e)return;const d=r.currentUser||{},v=d.role==="superadmin"||d.role==="admin",i={docs:[],loading:!0,view:"list",editingDoc:null,search:""};async function m(){i.loading=!0,f();try{const t=await j("/budget-approvals");i.docs=Array.isArray(t)?t:[]}catch(t){b("Failed to load budget approvals: "+t.message,!0),i.docs=[]}finally{i.loading=!1,f()}}function u(){i.editingDoc={_id:null,date:new Date().toISOString().slice(0,10),vendorName:"",taskDeliverables:"",rows:D(4),amount:"",justification:"",approver1Name:"Pramit Ghosh",approver1Status:"Pending",approver2Name:"Aashit Shah",approver2Status:"Pending",approver3Name:"Urna Banerji",approver3Status:"Pending",clientServicingName:d.name||"",clientServicingRole:"Client Servicing",footerNotes:"",attachments:[]},i.view="editor",f()}function y(t){const n=Array.isArray(t.rows)&&t.rows.length>0?t.rows.map((s,l)=>({no:l+1,task:s.task||"",quantity:s.quantity||""})):D(4);i.editingDoc={_id:t._id,date:t.date||"",vendorName:t.vendorName||"",taskDeliverables:t.taskDeliverables||"",rows:n,amount:t.amount||"",justification:t.justification||"",approver1Name:t.approver1Name??"Pramit Ghosh",approver1Status:t.approver1Status||"Pending",approver2Name:t.approver2Name??"Aashit Shah",approver2Status:t.approver2Status||"Pending",approver3Name:t.approver3Name??"Urna Banerji",approver3Status:t.approver3Status||"Pending",clientServicingName:t.clientServicingName??"",clientServicingRole:t.clientServicingRole??"Client Servicing",footerNotes:t.footerNotes||"",attachments:Array.isArray(t.attachments)?[...t.attachments]:[]},i.view="editor",f()}function N(t){const n=[t.approver1Status,t.approver2Status,t.approver3Status];if(n.some(l=>l==="Rejected"))return'<span class="badge red">Rejected</span>';const s=n.filter(l=>l==="Approved").length;return s===3?'<span class="badge green">Fully Approved (3/3)</span>':s>0?`<span class="badge blue">Approved (${s}/3)</span>`:'<span class="badge amber">Pending Approval</span>'}function h(){const t=i.search.toLowerCase().trim(),n=i.docs.filter(a=>t?[a.date,a.vendorName,a.taskDeliverables,a.amount,a.justification,a.clientServicingName,a.createdByName,...Array.isArray(a.rows)?a.rows.flatMap(g=>[g.task,g.quantity]):[]].filter(Boolean).join(" ").toLowerCase().includes(t):!0),s=i.docs.length,l=i.docs.filter(a=>a.approver1Status==="Approved"||a.approver2Status==="Approved"||a.approver3Status==="Approved").length,p=s-l;e.innerHTML=`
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
            <input type="text" id="baSearchInput" class="input" placeholder="🔍 Search vendor, task, amount..." value="${o(i.search)}" style="width:240px;font-size:12.5px;">
            <button type="button" id="baNewBtn" class="btn primary">+ New Budget Approval</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Total Budget Sheets</div>
            <div class="kpi-value">${s}</div>
            <div class="kpi-sub">Submitted budget approvals</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Approved / In Progress</div>
            <div class="kpi-value">${l}</div>
            <div class="kpi-sub">With at least 1 approval</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Pending Approval</div>
            <div class="kpi-value">${p}</div>
            <div class="kpi-sub">Awaiting approver sign-off</div>
          </div>
        </div>

        ${i.loading?'<div class="empty">Loading budget approvals…</div>':n.length===0?`
          <div class="card" style="padding:42px 24px;text-align:center;">
            <div style="font-size:36px;margin-bottom:10px;">📑</div>
            <h3 style="margin:0 0 6px;color:var(--text-1);">No Budget Approvals Yet</h3>
            <p style="margin:0 0 16px;color:var(--text-3);font-size:13px;">Create your first Budget Approval form to fill vendor details, tasks, justification & export PDF.</p>
            <button type="button" id="baEmptyNewBtn" class="btn primary">+ Create Budget Approval</button>
          </div>
        `:`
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
                ${n.map(a=>`
                  <tr>
                    <td style="font-weight:700;white-space:nowrap;">${o(B(a.date)||"—")}</td>
                    <td style="font-weight:600;color:var(--text-1);">${o(a.vendorName||"—")}</td>
                    <td>
                      <div style="font-weight:600;color:var(--text-1);">${o(a.taskDeliverables||"—")}</div>
                      <div style="font-size:11.5px;color:var(--text-3);">${(a.rows||[]).filter(c=>c.task||c.quantity).length} task row(s)</div>
                    </td>
                    <td style="font-weight:700;color:var(--accent);">${o(a.amount||"—")}</td>
                    <td style="font-size:12.5px;color:var(--text-2);">${o(a.clientServicingName||a.createdByName||"—")}</td>
                    <td>${N(a)}</td>
                    <td style="text-align:right;white-space:nowrap;">
                      <div style="display:inline-flex;gap:6px;">
                        <button type="button" class="btn small ghost ba-edit-btn" data-id="${a._id}">✏️ Edit</button>
                        <button type="button" class="btn small primary ba-pdf-btn" data-id="${a._id}">📄 PDF</button>
                        <button type="button" class="btn small ghost ba-print-btn" data-id="${a._id}" title="Print">🖨️</button>
                        <button type="button" class="btn small danger ba-del-btn" data-id="${a._id}" title="Delete">🗑️</button>
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;const x=e.querySelector("#baSearchInput");x&&(x.oninput=a=>{i.search=a.target.value;const c=a.target.selectionStart;f();const g=e.querySelector("#baSearchInput");if(g){g.focus();try{g.setSelectionRange(c,c)}catch{}}});const S=e.querySelector("#baNewBtn"),k=e.querySelector("#baEmptyNewBtn");S&&(S.onclick=u),k&&(k.onclick=u),e.querySelectorAll(".ba-edit-btn").forEach(a=>{a.onclick=()=>{const c=i.docs.find(g=>String(g._id)===String(a.dataset.id));c&&y(c)}}),e.querySelectorAll(".ba-pdf-btn").forEach(a=>{a.onclick=()=>{const c=i.docs.find(g=>String(g._id)===String(a.dataset.id));c&&q(c,a)}}),e.querySelectorAll(".ba-print-btn").forEach(a=>{a.onclick=()=>{const c=i.docs.find(g=>String(g._id)===String(a.dataset.id));c&&E(c)}}),e.querySelectorAll(".ba-del-btn").forEach(a=>{a.onclick=async()=>{if(confirm("Are you sure you want to delete this Budget Approval sheet?"))try{await L(`/budget-approvals/${a.dataset.id}`),b("Budget approval deleted"),await m()}catch(c){b("Delete failed: "+c.message,!0)}}})}function w(){const t=i.editingDoc;if(!t)return t;const n=l=>e.querySelector(l)?.value??"";t.date=n("#baDate"),t.vendorName=n("#baVendorName"),t.taskDeliverables=n("#baTaskDeliverables"),t.amount=n("#baAmount"),t.justification=n("#baJustification"),t.approver1Name=n("#baApp1Name"),t.approver1Status=n("#baApp1Status")||t.approver1Status||"Pending",t.approver2Name=n("#baApp2Name"),t.approver2Status=n("#baApp2Status")||t.approver2Status||"Pending",t.approver3Name=n("#baApp3Name"),t.approver3Status=n("#baApp3Status")||t.approver3Status||"Pending",t.clientServicingName=n("#baCsName"),t.clientServicingRole=n("#baCsRole")||"Client Servicing",t.footerNotes=n("#baFooterNotes");const s=e.querySelectorAll(".ba-editor-row");return t.rows=Array.from(s).map((l,p)=>({no:p+1,task:l.querySelector(".ba-r-task")?.value||"",quantity:l.querySelector(".ba-r-qty")?.value||""})),t}function A(){const t=i.editingDoc;if(!t)return;const n=(s,l,p,x,S)=>`
      <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;gap:6px;">
        <input type="text" id="${x}" class="input" value="${o(l)}" style="font-size:12.5px;font-weight:700;text-align:center;" />
        <div style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;">Approver</div>
        ${v?`
          <select id="${S}" class="input" style="font-size:11.5px;padding:4px 6px;">
            <option value="Pending" ${p==="Pending"?"selected":""}>⏳ Pending</option>
            <option value="Approved" ${p==="Approved"?"selected":""}>✓ Approved</option>
            <option value="Rejected" ${p==="Rejected"?"selected":""}>✕ Rejected</option>
          </select>
        `:`
          <div style="text-align:center;font-size:11px;font-weight:700;color:${p==="Approved"?"#10b981":p==="Rejected"?"#ef4444":"var(--text-3)"};">
            ${p==="Approved"?"✓ Approved":p==="Rejected"?"✕ Rejected":"⏳ Pending"}
          </div>
          <input type="hidden" id="${S}" value="${o(p)}" />
        `}
      </div>
    `;e.innerHTML=`
      <div class="ba-editor-wrap" style="max-width:960px;margin:0 auto;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" id="baBackBtn" class="btn ghost small">← Back to List</button>
            <h2 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">
              ${t._id?"Edit Budget Approval":"New Budget Approval"}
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
              <img src="${T}" alt="CI 360°" style="width:48px;height:48px;object-fit:contain;display:block;margin:0 auto 4px;" />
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
                <input type="date" id="baDate" class="input" value="${o(t.date||"")}" style="max-width:220px;font-size:12.5px;" />
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="baVendorName" style="min-width:135px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Vendor Name:</label>
                <input type="text" id="baVendorName" class="input" placeholder="e.g. Thehrav - Akshat" value="${o(t.vendorName||"")}" style="font-size:12.5px;" />
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="baTaskDeliverables" style="min-width:135px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Task / Deliverables:</label>
                <input type="text" id="baTaskDeliverables" class="input" placeholder="e.g. November - 9 Reel Edits" value="${o(t.taskDeliverables||"")}" style="font-size:12.5px;" />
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
                ${t.rows.map((s,l)=>`
                  <tr class="ba-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${l+1}</td>
                    <td style="padding:5px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input ba-r-task" placeholder="Task description..." value="${o(s.task||"")}" style="padding:6px 8px;font-size:12.5px;" />
                    </td>
                    <td style="padding:5px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input ba-r-qty" placeholder="e.g. 9 reels" value="${o(s.quantity||"")}" style="padding:6px 8px;font-size:12.5px;" />
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small ba-remove-row-btn" data-idx="${l}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>

            <div style="margin-bottom:16px;">
              <button type="button" id="baAddRowBtn" class="btn small ghost" style="border:1px dashed var(--accent);color:var(--accent);font-weight:700;">+ Add Row</button>
            </div>

            <!-- Amount -->
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
              <label for="baAmount" style="min-width:90px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Amount:</label>
              <input type="text" id="baAmount" class="input" placeholder="e.g. 1000 Rs / reel Edit = 9,000 Rs" value="${o(t.amount||"")}" style="font-size:12.5px;font-weight:600;" />
            </div>

            <!-- Justification -->
            <div style="margin-bottom:20px;">
              <label for="baJustification" style="font-size:13px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Justification</label>
              <textarea id="baJustification" class="input" rows="3" placeholder="Enter justification details..." style="font-size:12.5px;resize:vertical;">${o(t.justification||"")}</textarea>
            </div>

            <!-- 4 Sign-Off Boxes -->
            <div style="display:grid;grid-template-columns:repeat(4, 1fr);gap:12px;margin-bottom:16px;">
              ${n(1,t.approver1Name,t.approver1Status,"baApp1Name","baApp1Status")}
              ${n(2,t.approver2Name,t.approver2Status,"baApp2Name","baApp2Status")}
              ${n(3,t.approver3Name,t.approver3Status,"baApp3Name","baApp3Status")}
              <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;gap:6px;">
                <input type="text" id="baCsName" class="input" placeholder="Your Name..." value="${o(t.clientServicingName||"")}" style="font-size:12.5px;font-weight:700;text-align:center;" />
                <input type="text" id="baCsRole" class="input" value="${o(t.clientServicingRole||"Client Servicing")}" style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;padding:3px 6px;" />
              </div>
            </div>

            <!-- Optional Notes & Attachments -->
            <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
              <div style="margin-bottom:10px;">
                <label for="baFooterNotes" style="font-size:12px;font-weight:700;color:var(--text-2);display:block;margin-bottom:4px;">Notes (Optional):</label>
                <input type="text" id="baFooterNotes" class="input" placeholder="e.g. For Dec - 2026" value="${o(t.footerNotes||"")}" style="font-size:12px;" />
              </div>
              ${F({id:"ba-attachments-uploader",label:"Attachments (Optional)",subtitle:"Attach supporting quotes, screenshots, or vendor bills"})}
            </div>
          </div>
        </div>
      </div>
    `,I("ba-attachments-uploader",{existing:Array.isArray(t.attachments)?t.attachments:[]}),e.querySelector("#baBackBtn").onclick=()=>{i.view="list",i.editingDoc=null,f()},e.querySelector("#baAddRowBtn").onclick=()=>{w(),t.attachments=z("ba-attachments-uploader"),t.rows.push({no:t.rows.length+1,task:"",quantity:""}),f()},e.querySelectorAll(".ba-remove-row-btn").forEach(s=>{s.onclick=l=>{l.preventDefault(),l.stopPropagation(),w(),t.attachments=z("ba-attachments-uploader");const p=parseInt(s.dataset.idx,10);t.rows.length<=1?t.rows=D(1):!isNaN(p)&&p>=0&&p<t.rows.length&&t.rows.splice(p,1),f()}}),e.querySelector("#baSaveBtn").onclick=async()=>{w(),t.attachments=z("ba-attachments-uploader");const s=e.querySelector("#baSaveBtn"),l=s.textContent;s.disabled=!0,s.textContent="Saving…";try{const p={date:t.date,vendorName:t.vendorName,taskDeliverables:t.taskDeliverables,rows:t.rows,amount:t.amount,justification:t.justification,approver1Name:t.approver1Name,approver1Status:t.approver1Status,approver2Name:t.approver2Name,approver2Status:t.approver2Status,approver3Name:t.approver3Name,approver3Status:t.approver3Status,clientServicingName:t.clientServicingName,clientServicingRole:t.clientServicingRole,footerNotes:t.footerNotes,attachments:t.attachments};if(t._id)await O(`/budget-approvals/${t._id}`,p),b("Budget approval updated! ✓");else{const x=await U("/budget-approvals",p);t._id=x._id,b("Budget approval saved! ✓")}j("/budget-approvals").then(x=>{Array.isArray(x)&&(i.docs=x)}).catch(()=>{})}catch(p){b("Failed to save: "+p.message,!0)}finally{s.disabled=!1,s.textContent=l}},e.querySelector("#baPdfEditorBtn").onclick=async s=>{w(),await q(t,s.currentTarget)},e.querySelector("#baPrintEditorBtn").onclick=()=>{w(),E(t)}}function f(){i.view==="editor"?A():h()}await m()}export{J as i};
