import{c as z,k as h,e as r,l as F,x as L,y as I,z as D,m as U,j as O}from"./api-D6hmLVFE.js";import{P as T}from"./proposalLogo-CEzMQcIk.js";const C={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"};function R(e,s){return s&&window[s]?Promise.resolve(window[s]):new Promise((p,g)=>{const o=document.querySelector(`script[src="${e}"]`);if(o){if(s&&window[s])return p(window[s]);o.addEventListener("load",()=>p(s?window[s]:!0)),o.addEventListener("error",()=>g(new Error("Failed to load "+e)));return}const m=document.createElement("script");m.src=e,m.async=!0,m.onload=()=>p(s?window[s]:!0),m.onerror=()=>g(new Error("Failed to load "+e)),document.head.appendChild(m)})}function B(e=4){return Array.from({length:e},(s,p)=>({no:p+1,task:"",quantity:""}))}function j(e){if(!e)return"";const s=String(e).trim(),p=s.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(p){const g=new Date(`${p[1]}-${p[2]}-${p[3]}T00:00:00`);return isNaN(g.getTime())?`${p[3]}-${p[2]}-${p[1]}`:g.toLocaleDateString("en-US",{month:"long",day:"2-digit",year:"numeric"})}return s}function P(e){return e==="Approved"?'<div style="font-size:10px;font-weight:800;color:#059669;border:1px solid #059669;border-radius:4px;padding:1px 6px;display:inline-block;margin-bottom:6px;letter-spacing:0.4px;">✓ APPROVED</div>':e==="Rejected"?'<div style="font-size:10px;font-weight:800;color:#dc2626;border:1px solid #dc2626;border-radius:4px;padding:1px 6px;display:inline-block;margin-bottom:6px;letter-spacing:0.4px;">✕ REJECTED</div>':'<div style="height:20px;"></div>'}function _(e){const s=Array.isArray(e.rows)?e.rows:[],p=Math.max(1,s.length),g=[];for(let f=0;f<p;f++){const w=s[f]||{};g.push({no:f+1,task:w.task||"",quantity:w.quantity||""})}const m=(e.justification||"").split(/\r?\n/).filter(Boolean).join(" ");return`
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
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${r(j(e.date||""))}</span>
        </div>
        <div style="display:flex;align-items:flex-end;margin-bottom:10px;">
          <span style="font-weight:700;min-width:125px;">Vendor Name:</span>
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${r(e.vendorName||"")}</span>
        </div>
        <div style="display:flex;align-items:flex-end;">
          <span style="font-weight:700;min-width:140px;">Task / Deliverables:</span>
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${r(e.taskDeliverables||"")}</span>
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
          ${g.map(f=>`
            <tr style="height:34px;">
              <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12.5px;text-align:center;font-weight:600;">${f.no}</td>
              <td style="border:1px solid #1f2937;padding:6px 10px;font-size:12.5px;text-align:left;word-break:break-word;">${r(f.task)}</td>
              <td style="border:1px solid #1f2937;padding:6px 10px;font-size:12.5px;text-align:left;word-break:break-word;">${r(f.quantity)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <!-- Amount -->
      <div style="display:flex;align-items:flex-end;margin-bottom:16px;font-size:13px;color:#111827;">
        <span style="font-weight:700;min-width:75px;">Amount:</span>
        <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:700;">${r(e.amount||"")}</span>
      </div>

      <!-- Justification -->
      <div style="margin-bottom:32px;font-size:13px;color:#111827;">
        <div style="font-weight:700;margin-bottom:8px;">Justification</div>
        <div style="min-height:112px;border-top:1px solid #d1d5db;padding:6px 4px;line-height:28px;background:repeating-linear-gradient(to bottom, transparent, transparent 27px, #1f2937 27px, #1f2937 28px);font-size:12.5px;">
          ${r(m)}
        </div>
      </div>

      <!-- 4 Approval Signature Boxes (with generous blank space above names for signing) -->
      <table style="width:100%;border-collapse:collapse;border:1.2px solid #1f2937;table-layout:fixed;">
        <tr>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${P(e.approver1Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${r(e.approver1Name||"Pramit Ghosh")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${P(e.approver2Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${r(e.approver2Name||"Aashit Shah")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${P(e.approver3Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${r(e.approver3Name||"Urna Banerji")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            <div style="height:20px;"></div>
            <div style="font-size:12px;font-weight:700;color:#111827;">Name: ${r(e.clientServicingName||"")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">${r(e.clientServicingRole||"Client Servicing")}</div>
          </td>
        </tr>
      </table>

      ${e.footerNotes?`
        <div style="margin-top:16px;font-size:12px;color:#374151;white-space:pre-wrap;">${r(e.footerNotes)}</div>
      `:""}
    </div>
  `}async function q(e,s){const p=s?s.textContent:"";s&&(s.disabled=!0,s.textContent="Generating PDF…");const g=document.createElement("div");g.style.cssText="position:fixed;top:-99999px;left:-99999px;width:760px;background:#ffffff;z-index:-1;",document.body.appendChild(g);try{const[o,m]=await Promise.all([R(C.html2canvas,"html2canvas"),R(C.jspdf,"jspdf")]),{jsPDF:f}=m||window.jspdf;g.innerHTML=_(e);const w=g.querySelector(".ba-pdf-sheet"),$=w.querySelectorAll("img");await Promise.all(Array.from($).map(u=>u.complete?Promise.resolve():new Promise(N=>{u.onload=N,u.onerror=N})));const S=await o(w,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),A=S.toDataURL("image/png"),k=new f({unit:"mm",format:"a4",orientation:"portrait"}),b=k.internal.pageSize.getWidth(),t=k.internal.pageSize.getHeight(),n=10,x=b-n*2,d=t-n*2;let y=x,i=S.height*y/S.width;i>d&&(i=d,y=S.width*i/S.height);const c=(b-y)/2,v=n;k.addImage(A,"PNG",c,v,y,i);const a=(e.vendorName||"Budget_Approval").replace(/[^a-zA-Z0-9_-]/g,"_"),l=(e.date||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");k.save(`Budget_Approval_${a}_${l}.pdf`),h("Budget Approval PDF downloaded! 📄")}catch(o){console.error("Budget Approval PDF Error:",o),h("Failed to generate PDF: "+o.message,!0)}finally{g.remove(),s&&(s.disabled=!1,s.textContent=p)}}function E(e){const s=_(e),p=window.open("","_blank","width=850,height=1050");if(!p){h("Popup blocked. Please allow popups to print.",!0);return}p.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Budget Approval - ${r(e.vendorName||j(e.date||""))}</title>
        <style>
          @page { size: A4 portrait; margin: 10mm; }
          body { margin: 0; padding: 0; background: #fff; display: flex; justify-content: center; }
          .ba-pdf-sheet { width: 100% !important; max-width: 760px !important; }
        </style>
      </head>
      <body>
        ${s}
        <script>
          window.onload = function() {
            setTimeout(function() { window.focus(); window.print(); }, 300);
          };
        <\/script>
      </body>
    </html>
  `),p.document.close()}async function J(e,s={}){if(!e)return;const p=s.currentUser||{},g=p.role==="superadmin"||p.role==="admin",o={docs:[],personnel:[],loading:!0,view:"list",editingDoc:null,search:""};async function m(){o.loading=!0,b();try{const[t,n]=await Promise.all([z("/budget-approvals"),z("/personnel").catch(()=>[])]);o.docs=Array.isArray(t)?t:[],o.personnel=Array.isArray(n)?n:[]}catch(t){h("Failed to load budget approvals: "+t.message,!0),o.docs=[]}finally{o.loading=!1,b()}}function f(){o.editingDoc={_id:null,date:new Date().toISOString().slice(0,10),vendorName:"",taskDeliverables:"",rows:B(4),amount:"",justification:"",approver1Name:"Pramit Ghosh",approver1Status:"Pending",approver2Name:"Aashit Shah",approver2Status:"Pending",approver3Name:"Urna Banerji",approver3Status:"Pending",clientServicingName:p.name||"",clientServicingRole:"Client Servicing",footerNotes:"",attachments:[]},o.view="editor",b()}function w(t){const n=Array.isArray(t.rows)&&t.rows.length>0?t.rows.map((x,d)=>({no:d+1,task:x.task||"",quantity:x.quantity||""})):B(4);o.editingDoc={_id:t._id,date:t.date||"",vendorName:t.vendorName||"",taskDeliverables:t.taskDeliverables||"",rows:n,amount:t.amount||"",justification:t.justification||"",approver1Name:t.approver1Name??"Pramit Ghosh",approver1Status:t.approver1Status||"Pending",approver2Name:t.approver2Name??"Aashit Shah",approver2Status:t.approver2Status||"Pending",approver3Name:t.approver3Name??"Urna Banerji",approver3Status:t.approver3Status||"Pending",clientServicingName:t.clientServicingName??"",clientServicingRole:t.clientServicingRole??"Client Servicing",footerNotes:t.footerNotes||"",attachments:Array.isArray(t.attachments)?[...t.attachments]:[]},o.view="editor",b()}function $(t){const n=[t.approver1Status,t.approver2Status,t.approver3Status];if(n.some(d=>d==="Rejected"))return'<span class="badge red">Rejected</span>';const x=n.filter(d=>d==="Approved").length;return x===3?'<span class="badge green">Fully Approved (3/3)</span>':x>0?`<span class="badge blue">Approved (${x}/3)</span>`:'<span class="badge amber">Pending Approval</span>'}function S(){const t=o.search.toLowerCase().trim(),n=o.docs.filter(a=>t?[a.date,a.vendorName,a.taskDeliverables,a.amount,a.justification,a.clientServicingName,a.createdByName,...Array.isArray(a.rows)?a.rows.flatMap(u=>[u.task,u.quantity]):[]].filter(Boolean).join(" ").toLowerCase().includes(t):!0),x=o.docs.length,d=o.docs.filter(a=>a.approver1Status==="Approved"||a.approver2Status==="Approved"||a.approver3Status==="Approved").length,y=x-d;e.innerHTML=`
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
            <input type="text" id="baSearchInput" class="input" placeholder="🔍 Search vendor, task, amount..." value="${r(o.search)}" style="width:240px;font-size:12.5px;">
            <button type="button" id="baNewBtn" class="btn primary">+ New Budget Approval</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Total Budget Sheets</div>
            <div class="kpi-value">${x}</div>
            <div class="kpi-sub">Submitted budget approvals</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Approved / In Progress</div>
            <div class="kpi-value">${d}</div>
            <div class="kpi-sub">With at least 1 approval</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Pending Approval</div>
            <div class="kpi-value">${y}</div>
            <div class="kpi-sub">Awaiting approver sign-off</div>
          </div>
        </div>

        ${o.loading?'<div class="empty">Loading budget approvals…</div>':n.length===0?`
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
                    <td style="font-weight:700;white-space:nowrap;">${r(j(a.date)||"—")}</td>
                    <td style="font-weight:600;color:var(--text-1);">${r(a.vendorName||"—")}</td>
                    <td>
                      <div style="font-weight:600;color:var(--text-1);">${r(a.taskDeliverables||"—")}</div>
                      <div style="font-size:11.5px;color:var(--text-3);">${(a.rows||[]).filter(l=>l.task||l.quantity).length} task row(s)</div>
                    </td>
                    <td style="font-weight:700;color:var(--accent);">${r(a.amount||"—")}</td>
                    <td style="font-size:12.5px;color:var(--text-2);">${r(a.clientServicingName||a.createdByName||"—")}</td>
                    <td>${$(a)}</td>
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
    `;const i=e.querySelector("#baSearchInput");i&&(i.oninput=a=>{o.search=a.target.value;const l=a.target.selectionStart;b();const u=e.querySelector("#baSearchInput");if(u){u.focus();try{u.setSelectionRange(l,l)}catch{}}});const c=e.querySelector("#baNewBtn"),v=e.querySelector("#baEmptyNewBtn");c&&(c.onclick=f),v&&(v.onclick=f),e.querySelectorAll(".ba-edit-btn").forEach(a=>{a.onclick=()=>{const l=o.docs.find(u=>String(u._id)===String(a.dataset.id));l&&w(l)}}),e.querySelectorAll(".ba-pdf-btn").forEach(a=>{a.onclick=()=>{const l=o.docs.find(u=>String(u._id)===String(a.dataset.id));l&&q(l,a)}}),e.querySelectorAll(".ba-print-btn").forEach(a=>{a.onclick=()=>{const l=o.docs.find(u=>String(u._id)===String(a.dataset.id));l&&E(l)}}),e.querySelectorAll(".ba-del-btn").forEach(a=>{a.onclick=async()=>{if(confirm("Are you sure you want to delete this Budget Approval sheet?"))try{await F(`/budget-approvals/${a.dataset.id}`),h("Budget approval deleted"),await m()}catch(l){h("Delete failed: "+l.message,!0)}}})}function A(){const t=o.editingDoc;if(!t)return t;const n=d=>e.querySelector(d)?.value??"";t.date=n("#baDate"),t.vendorName=n("#baVendorName"),t.taskDeliverables=n("#baTaskDeliverables"),t.amount=n("#baAmount"),t.justification=n("#baJustification"),t.approver1Name=n("#baApp1Name"),t.approver1Status=n("#baApp1Status")||t.approver1Status||"Pending",t.approver2Name=n("#baApp2Name"),t.approver2Status=n("#baApp2Status")||t.approver2Status||"Pending",t.approver3Name=n("#baApp3Name"),t.approver3Status=n("#baApp3Status")||t.approver3Status||"Pending",t.clientServicingName=n("#baCsName"),t.clientServicingRole=n("#baCsRole")||"Client Servicing",t.footerNotes=n("#baFooterNotes");const x=e.querySelectorAll(".ba-editor-row");return t.rows=Array.from(x).map((d,y)=>({no:y+1,task:d.querySelector(".ba-r-task")?.value||"",quantity:d.querySelector(".ba-r-qty")?.value||""})),t}function k(){const t=o.editingDoc;if(!t)return;const n=Array.from(new Set(["Urna Banerji",...(o.personnel||[]).map(i=>(i.name||"").trim()).filter(Boolean),t.approver3Name?t.approver3Name.trim():""].filter(Boolean))),x=(i,c)=>g?`
      <select id="${c}" class="input" style="font-size:11.5px;padding:4px 6px;">
        <option value="Pending" ${i==="Pending"?"selected":""}>⏳ Pending</option>
        <option value="Approved" ${i==="Approved"?"selected":""}>✓ Approved</option>
        <option value="Rejected" ${i==="Rejected"?"selected":""}>✕ Rejected</option>
      </select>
    `:`
      <div style="text-align:center;font-size:11px;font-weight:700;color:${i==="Approved"?"#10b981":i==="Rejected"?"#ef4444":"var(--text-3)"};">
        ${i==="Approved"?"✓ Approved":i==="Rejected"?"✕ Rejected":"⏳ Pending"}
      </div>
      <input type="hidden" id="${c}" value="${r(i)}" />
    `,d=(i,c,v,a)=>`
      <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
        <div style="font-size:13px;font-weight:700;color:var(--text-1);text-align:center;padding:6px 4px 2px;">${r(i)}</div>
        <input type="hidden" id="${v}" value="${r(i)}" />
        <div style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;">Approver</div>
        ${x(c,a)}
      </div>
    `,y=(i,c,v,a)=>`
      <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
        <select id="${v}" class="input" style="font-size:12.5px;font-weight:700;text-align:center;padding:5px 6px;">
          ${n.map(l=>`<option value="${r(l)}" ${i===l?"selected":""}>${r(l)}</option>`).join("")}
        </select>
        <div style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;">Approver</div>
        ${x(c,a)}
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
                <input type="date" id="baDate" class="input" value="${r(t.date||"")}" style="max-width:220px;font-size:12.5px;" />
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="baVendorName" style="min-width:135px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Vendor Name:</label>
                <input type="text" id="baVendorName" class="input" placeholder="e.g. Thehrav - Akshat" value="${r(t.vendorName||"")}" style="font-size:12.5px;" />
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="baTaskDeliverables" style="min-width:135px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Task / Deliverables:</label>
                <input type="text" id="baTaskDeliverables" class="input" placeholder="e.g. November - 9 Reel Edits" value="${r(t.taskDeliverables||"")}" style="font-size:12.5px;" />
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
                ${t.rows.map((i,c)=>`
                  <tr class="ba-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${c+1}</td>
                    <td style="padding:5px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input ba-r-task" placeholder="Task description..." value="${r(i.task||"")}" style="padding:6px 8px;font-size:12.5px;" />
                    </td>
                    <td style="padding:5px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input ba-r-qty" placeholder="e.g. 9 reels" value="${r(i.quantity||"")}" style="padding:6px 8px;font-size:12.5px;" />
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small ba-remove-row-btn" data-idx="${c}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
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
              <input type="text" id="baAmount" class="input" placeholder="e.g. 1000 Rs / reel Edit = 9,000 Rs" value="${r(t.amount||"")}" style="font-size:12.5px;font-weight:600;" />
            </div>

            <!-- Justification -->
            <div style="margin-bottom:20px;">
              <label for="baJustification" style="font-size:13px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Justification</label>
              <textarea id="baJustification" class="input" rows="3" placeholder="Enter justification details..." style="font-size:12.5px;resize:vertical;">${r(t.justification||"")}</textarea>
            </div>

            <!-- 4 Sign-Off Boxes -->
            <div style="display:grid;grid-template-columns:repeat(4, 1fr);gap:12px;margin-bottom:16px;">
              ${d("Pramit Ghosh",t.approver1Status,"baApp1Name","baApp1Status")}
              ${d("Aashit Shah",t.approver2Status,"baApp2Name","baApp2Status")}
              ${y(t.approver3Name||"Urna Banerji",t.approver3Status,"baApp3Name","baApp3Status")}
              <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;justify-content:center;gap:6px;">
                <input type="text" id="baCsName" class="input" placeholder="Client Servicing Name..." value="${r(t.clientServicingName||"")}" style="font-size:12.5px;font-weight:700;text-align:center;" />
                <div style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;">Client Servicing</div>
                <input type="hidden" id="baCsRole" value="Client Servicing" />
              </div>
            </div>

            <!-- Optional Notes & Attachments -->
            <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
              <div style="margin-bottom:10px;">
                <label for="baFooterNotes" style="font-size:12px;font-weight:700;color:var(--text-2);display:block;margin-bottom:4px;">Notes (Optional):</label>
                <input type="text" id="baFooterNotes" class="input" placeholder="e.g. For Dec - 2026" value="${r(t.footerNotes||"")}" style="font-size:12px;" />
              </div>
              ${L({id:"ba-attachments-uploader",label:"Attachments (Optional)",subtitle:"Attach supporting quotes, screenshots, or vendor bills"})}
            </div>
          </div>
        </div>
      </div>
    `,I("ba-attachments-uploader",{existing:Array.isArray(t.attachments)?t.attachments:[]}),e.querySelector("#baBackBtn").onclick=()=>{o.view="list",o.editingDoc=null,b()},e.querySelector("#baAddRowBtn").onclick=()=>{A(),t.attachments=D("ba-attachments-uploader"),t.rows.push({no:t.rows.length+1,task:"",quantity:""}),b()},e.querySelectorAll(".ba-remove-row-btn").forEach(i=>{i.onclick=c=>{c.preventDefault(),c.stopPropagation(),A(),t.attachments=D("ba-attachments-uploader");const v=parseInt(i.dataset.idx,10);t.rows.length<=1?t.rows=B(1):!isNaN(v)&&v>=0&&v<t.rows.length&&t.rows.splice(v,1),b()}}),e.querySelector("#baSaveBtn").onclick=async()=>{A(),t.attachments=D("ba-attachments-uploader");const i=e.querySelector("#baSaveBtn"),c=i.textContent;i.disabled=!0,i.textContent="Saving…";try{const v={date:t.date,vendorName:t.vendorName,taskDeliverables:t.taskDeliverables,rows:t.rows,amount:t.amount,justification:t.justification,approver1Name:t.approver1Name,approver1Status:t.approver1Status,approver2Name:t.approver2Name,approver2Status:t.approver2Status,approver3Name:t.approver3Name,approver3Status:t.approver3Status,clientServicingName:t.clientServicingName,clientServicingRole:t.clientServicingRole,footerNotes:t.footerNotes,attachments:t.attachments};if(t._id)await U(`/budget-approvals/${t._id}`,v),h("Budget approval updated! ✓");else{const a=await O("/budget-approvals",v);t._id=a._id,h("Budget approval saved! ✓")}z("/budget-approvals").then(a=>{Array.isArray(a)&&(o.docs=a)}).catch(()=>{})}catch(v){h("Failed to save: "+v.message,!0)}finally{i.disabled=!1,i.textContent=c}},e.querySelector("#baPdfEditorBtn").onclick=async i=>{A(),await q(t,i.currentTarget)},e.querySelector("#baPrintEditorBtn").onclick=()=>{A(),E(t)}}function b(){o.view==="editor"?k():S()}await m()}export{J as i};
