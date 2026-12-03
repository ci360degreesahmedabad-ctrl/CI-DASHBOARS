import{c as _,k as S,e as o,l as G,x as J,y as V,z as q,m as W,j as Q}from"./api-D6hmLVFE.js";import{P as M}from"./proposalLogo-CEzMQcIk.js";const L={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"};function O(e,s){return s&&window[s]?Promise.resolve(window[s]):new Promise((l,u)=>{const i=document.querySelector(`script[src="${e}"]`);if(i){if(s&&window[s])return l(window[s]);i.addEventListener("load",()=>l(s?window[s]:!0)),i.addEventListener("error",()=>u(new Error("Failed to load "+e)));return}const h=document.createElement("script");h.src=e,h.async=!0,h.onload=()=>l(s?window[s]:!0),h.onerror=()=>u(new Error("Failed to load "+e)),document.head.appendChild(h)})}function R(e=4){return Array.from({length:e},(s,l)=>({no:l+1,task:"",quantity:""}))}function T(e){if(!e)return"";const s=String(e).trim(),l=s.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(l){const u=new Date(`${l[1]}-${l[2]}-${l[3]}T00:00:00`);return isNaN(u.getTime())?`${l[3]}-${l[2]}-${l[1]}`:u.toLocaleDateString("en-US",{month:"long",day:"2-digit",year:"numeric"})}return s}function E(e){return e==="Approved"?'<div style="font-size:10px;font-weight:800;color:#059669;border:1px solid #059669;border-radius:4px;padding:1px 6px;display:inline-block;margin-bottom:6px;letter-spacing:0.4px;">✓ APPROVED</div>':e==="Rejected"?'<div style="font-size:10px;font-weight:800;color:#dc2626;border:1px solid #dc2626;border-radius:4px;padding:1px 6px;display:inline-block;margin-bottom:6px;letter-spacing:0.4px;">✕ REJECTED</div>':'<div style="height:20px;"></div>'}function H(e){const s=Array.isArray(e.rows)?e.rows:[],l=Math.max(1,s.length),u=[];for(let b=0;b<l;b++){const k=s[b]||{};u.push({no:b+1,task:k.task||"",quantity:k.quantity||""})}const h=(e.justification||"").split(/\r?\n/).filter(Boolean).join(" ");return`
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
        <img src="${M}" alt="CI 360°" style="width:52px;height:52px;object-fit:contain;display:block;margin:0 auto 4px;" />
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
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${o(T(e.date||""))}</span>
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
          ${u.map(b=>`
            <tr style="height:34px;">
              <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12.5px;text-align:center;font-weight:600;">${b.no}</td>
              <td style="border:1px solid #1f2937;padding:6px 10px;font-size:12.5px;text-align:left;word-break:break-word;">${o(b.task)}</td>
              <td style="border:1px solid #1f2937;padding:6px 10px;font-size:12.5px;text-align:left;word-break:break-word;">${o(b.quantity)}</td>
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
          ${o(h)}
        </div>
      </div>

      <!-- 4 Approval Signature Boxes (with generous blank space above names for signing) -->
      <table style="width:100%;border-collapse:collapse;border:1.2px solid #1f2937;table-layout:fixed;">
        <tr>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${E(e.approver1Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${o(e.approver1Name||"Pramit Ghosh")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${E(e.approver2Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${o(e.approver2Name||"Aashit Shah")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:52px 8px 10px;text-align:center;vertical-align:bottom;height:112px;">
            ${E(e.approver3Status)}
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
  `}async function I(e,s){const l=s?s.textContent:"";s&&(s.disabled=!0,s.textContent="Generating PDF…");const u=document.createElement("div");u.style.cssText="position:fixed;top:-99999px;left:-99999px;width:760px;background:#ffffff;z-index:-1;",document.body.appendChild(u);try{const[i,h]=await Promise.all([O(L.html2canvas,"html2canvas"),O(L.jspdf,"jspdf")]),{jsPDF:b}=h||window.jspdf;u.innerHTML=H(e);const k=u.querySelector(".ba-pdf-sheet"),D=k.querySelectorAll("img");await Promise.all(Array.from(D).map(x=>x.complete?Promise.resolve():new Promise(w=>{x.onload=w,x.onerror=w})));const y=await i(k,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),P=y.toDataURL("image/png"),N=new b({unit:"mm",format:"a4",orientation:"portrait"}),A=N.internal.pageSize.getWidth(),j=N.internal.pageSize.getHeight(),f=10,t=A-f*2,n=j-f*2;let d=t,c=y.height*d/y.width;c>n&&(c=n,d=y.width*c/y.height);const $=(A-d)/2,r=f;N.addImage(P,"PNG",$,r,d,c);const v=(e.vendorName||"Budget_Approval").replace(/[^a-zA-Z0-9_-]/g,"_"),g=(e.date||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");N.save(`Budget_Approval_${v}_${g}.pdf`),S("Budget Approval PDF downloaded! 📄")}catch(i){console.error("Budget Approval PDF Error:",i),S("Failed to generate PDF: "+i.message,!0)}finally{u.remove(),s&&(s.disabled=!1,s.textContent=l)}}function U(e){const s=H(e),l=window.open("","_blank","width=850,height=1050");if(!l){S("Popup blocked. Please allow popups to print.",!0);return}l.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Budget Approval - ${o(e.vendorName||T(e.date||""))}</title>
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
  `),l.document.close()}async function Y(e,s={}){if(!e)return;const l=s.currentUser||{},u=l.role==="superadmin"||l.role==="admin",i={docs:[],personnel:[],loading:!0,view:"list",editingDoc:null,search:"",monthFilter:"all",sortBy:"month_desc"};async function h(){i.loading=!0,f();try{const[t,n]=await Promise.all([_("/budget-approvals"),_("/personnel").catch(()=>[])]);i.docs=Array.isArray(t)?t:[],i.personnel=Array.isArray(n)?n:[]}catch(t){S("Failed to load budget approvals: "+t.message,!0),i.docs=[]}finally{i.loading=!1,f()}}function b(){i.editingDoc={_id:null,date:new Date().toISOString().slice(0,10),vendorName:"",taskDeliverables:"",rows:R(4),amount:"",justification:"",approver1Name:"Pramit Ghosh",approver1Status:"Pending",approver2Name:"Aashit Shah",approver2Status:"Pending",approver3Name:"Urna Banerji",approver3Status:"Pending",clientServicingName:l.name||"",clientServicingRole:"Client Servicing",footerNotes:"",attachments:[]},i.view="editor",f()}function k(t){const n=Array.isArray(t.rows)&&t.rows.length>0?t.rows.map((d,c)=>({no:c+1,task:d.task||"",quantity:d.quantity||""})):R(4);i.editingDoc={_id:t._id,date:t.date||"",vendorName:t.vendorName||"",taskDeliverables:t.taskDeliverables||"",rows:n,amount:t.amount||"",justification:t.justification||"",approver1Name:t.approver1Name??"Pramit Ghosh",approver1Status:t.approver1Status||"Pending",approver2Name:t.approver2Name??"Aashit Shah",approver2Status:t.approver2Status||"Pending",approver3Name:t.approver3Name??"Urna Banerji",approver3Status:t.approver3Status||"Pending",clientServicingName:t.clientServicingName??"",clientServicingRole:t.clientServicingRole??"Client Servicing",footerNotes:t.footerNotes||"",attachments:Array.isArray(t.attachments)?[...t.attachments]:[]},i.view="editor",f()}function D(t){const n=[t.approver1Status,t.approver2Status,t.approver3Status];if(n.some(c=>c==="Rejected"))return'<span class="badge red">Rejected</span>';const d=n.filter(c=>c==="Approved").length;return d===3?'<span class="badge green">Fully Approved (3/3)</span>':d>0?`<span class="badge blue">Approved (${d}/3)</span>`:'<span class="badge amber">Pending Approval</span>'}function y(t){const d=(t.date||(t.createdAt?new Date(t.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return d?d[1]:""}function P(t){if(!t)return"";const[n,d]=t.split("-"),c=new Date(Number(n),Number(d)-1,1);return isNaN(c.getTime())?t:c.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function N(){const t=i.search.toLowerCase().trim(),n=Array.from(new Set(i.docs.map(y).filter(Boolean))).sort((a,p)=>p.localeCompare(a)),d=i.docs.filter(a=>i.monthFilter!=="all"&&y(a)!==i.monthFilter?!1:t?[a.date,a.vendorName,a.taskDeliverables,a.amount,a.justification,a.clientServicingName,a.createdByName,...Array.isArray(a.rows)?a.rows.flatMap(m=>[m.task,m.quantity]):[]].filter(Boolean).join(" ").toLowerCase().includes(t):!0).sort((a,p)=>{const m=a.date||(a.createdAt?new Date(a.createdAt).toISOString().slice(0,10):""),C=p.date||(p.createdAt?new Date(p.createdAt).toISOString().slice(0,10):""),z=y(a),B=y(p);return i.sortBy==="month_asc"||i.sortBy==="date_asc"?z!==B?z.localeCompare(B):m.localeCompare(C):i.sortBy==="vendor_asc"?(a.vendorName||"zzzz").trim().toLowerCase().localeCompare((p.vendorName||"zzzz").trim().toLowerCase()):z!==B?B.localeCompare(z):C.localeCompare(m)}),c=i.docs.length,$=i.docs.filter(a=>a.approver1Status==="Approved"||a.approver2Status==="Approved"||a.approver3Status==="Approved").length,r=c-$;e.innerHTML=`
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
              <option value="month_desc" ${i.sortBy==="month_desc"?"selected":""}>Sort: Month-Wise (Newest)</option>
              <option value="month_asc" ${i.sortBy==="month_asc"?"selected":""}>Sort: Month-Wise (Oldest)</option>
              <option value="date_desc" ${i.sortBy==="date_desc"?"selected":""}>Sort: Date (Newest First)</option>
              <option value="date_asc" ${i.sortBy==="date_asc"?"selected":""}>Sort: Date (Oldest First)</option>
              <option value="vendor_asc" ${i.sortBy==="vendor_asc"?"selected":""}>Sort: Vendor (A–Z)</option>
            </select>
            <select id="baMonthFilter" class="input" style="width:165px;font-size:12.5px;">
              <option value="all" ${i.monthFilter==="all"?"selected":""}>All Months</option>
              ${n.map(a=>`<option value="${o(a)}" ${i.monthFilter===a?"selected":""}>${o(P(a))}</option>`).join("")}
            </select>
            <input type="text" id="baSearchInput" class="input" placeholder="🔍 Search vendor, task, amount..." value="${o(i.search)}" style="width:220px;font-size:12.5px;">
            <button type="button" id="baNewBtn" class="btn primary">+ New Budget Approval</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Total Budget Sheets</div>
            <div class="kpi-value">${c}</div>
            <div class="kpi-sub">Submitted budget approvals</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Approved / In Progress</div>
            <div class="kpi-value">${$}</div>
            <div class="kpi-sub">With at least 1 approval</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Pending Approval</div>
            <div class="kpi-value">${r}</div>
            <div class="kpi-sub">Awaiting approver sign-off</div>
          </div>
        </div>

        ${i.loading?'<div class="empty">Loading budget approvals…</div>':d.length===0?`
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
                ${d.map(a=>`
                  <tr>
                    <td style="font-weight:700;white-space:nowrap;">${o(T(a.date)||"—")}</td>
                    <td style="font-weight:600;color:var(--text-1);">${o(a.vendorName||"—")}</td>
                    <td>
                      <div style="font-weight:600;color:var(--text-1);">${o(a.taskDeliverables||"—")}</div>
                      <div style="font-size:11.5px;color:var(--text-3);">${(a.rows||[]).filter(p=>p.task||p.quantity).length} task row(s)</div>
                    </td>
                    <td style="font-weight:700;color:var(--accent);">${o(a.amount||"—")}</td>
                    <td style="font-size:12.5px;color:var(--text-2);">${o(a.clientServicingName||a.createdByName||"—")}</td>
                    <td>${D(a)}</td>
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
    `;const v=e.querySelector("#baSortBy");v&&(v.onchange=a=>{i.sortBy=a.target.value,f()});const g=e.querySelector("#baMonthFilter");g&&(g.onchange=a=>{i.monthFilter=a.target.value,f()});const x=e.querySelector("#baSearchInput");x&&(x.oninput=a=>{i.search=a.target.value;const p=a.target.selectionStart;f();const m=e.querySelector("#baSearchInput");if(m){m.focus();try{m.setSelectionRange(p,p)}catch{}}});const w=e.querySelector("#baNewBtn"),F=e.querySelector("#baEmptyNewBtn");w&&(w.onclick=b),F&&(F.onclick=b),e.querySelectorAll(".ba-edit-btn").forEach(a=>{a.onclick=()=>{const p=i.docs.find(m=>String(m._id)===String(a.dataset.id));p&&k(p)}}),e.querySelectorAll(".ba-pdf-btn").forEach(a=>{a.onclick=()=>{const p=i.docs.find(m=>String(m._id)===String(a.dataset.id));p&&I(p,a)}}),e.querySelectorAll(".ba-print-btn").forEach(a=>{a.onclick=()=>{const p=i.docs.find(m=>String(m._id)===String(a.dataset.id));p&&U(p)}}),e.querySelectorAll(".ba-del-btn").forEach(a=>{a.onclick=async()=>{if(confirm("Are you sure you want to delete this Budget Approval sheet?"))try{await G(`/budget-approvals/${a.dataset.id}`),S("Budget approval deleted"),await h()}catch(p){S("Delete failed: "+p.message,!0)}}})}function A(){const t=i.editingDoc;if(!t)return t;const n=c=>e.querySelector(c)?.value??"";t.date=n("#baDate"),t.vendorName=n("#baVendorName"),t.taskDeliverables=n("#baTaskDeliverables"),t.amount=n("#baAmount"),t.justification=n("#baJustification"),t.approver1Name=n("#baApp1Name"),t.approver1Status=n("#baApp1Status")||t.approver1Status||"Pending",t.approver2Name=n("#baApp2Name"),t.approver2Status=n("#baApp2Status")||t.approver2Status||"Pending",t.approver3Name=n("#baApp3Name"),t.approver3Status=n("#baApp3Status")||t.approver3Status||"Pending",t.clientServicingName=n("#baCsName"),t.clientServicingRole=n("#baCsRole")||"Client Servicing",t.footerNotes=n("#baFooterNotes");const d=e.querySelectorAll(".ba-editor-row");return t.rows=Array.from(d).map((c,$)=>({no:$+1,task:c.querySelector(".ba-r-task")?.value||"",quantity:c.querySelector(".ba-r-qty")?.value||""})),t}function j(){const t=i.editingDoc;if(!t)return;const n=Array.from(new Set(["Urna Banerji",...(i.personnel||[]).map(r=>(r.name||"").trim()).filter(Boolean),t.approver3Name?t.approver3Name.trim():""].filter(Boolean))),d=(r,v)=>u?`
      <select id="${v}" class="input" style="font-size:11.5px;padding:4px 6px;">
        <option value="Pending" ${r==="Pending"?"selected":""}>⏳ Pending</option>
        <option value="Approved" ${r==="Approved"?"selected":""}>✓ Approved</option>
        <option value="Rejected" ${r==="Rejected"?"selected":""}>✕ Rejected</option>
      </select>
    `:`
      <div style="text-align:center;font-size:11px;font-weight:700;color:${r==="Approved"?"#10b981":r==="Rejected"?"#ef4444":"var(--text-3)"};">
        ${r==="Approved"?"✓ Approved":r==="Rejected"?"✕ Rejected":"⏳ Pending"}
      </div>
      <input type="hidden" id="${v}" value="${o(r)}" />
    `,c=(r,v,g,x)=>`
      <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
        <div style="font-size:13px;font-weight:700;color:var(--text-1);text-align:center;padding:6px 4px 2px;">${o(r)}</div>
        <input type="hidden" id="${g}" value="${o(r)}" />
        <div style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;">Approver</div>
        ${d(v,x)}
      </div>
    `,$=(r,v,g,x)=>`
      <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;justify-content:space-between;gap:6px;">
        <select id="${g}" class="input" style="font-size:12.5px;font-weight:700;text-align:center;padding:5px 6px;">
          ${n.map(w=>`<option value="${o(w)}" ${r===w?"selected":""}>${o(w)}</option>`).join("")}
        </select>
        <div style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;">Approver</div>
        ${d(v,x)}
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
              <img src="${M}" alt="CI 360°" style="width:48px;height:48px;object-fit:contain;display:block;margin:0 auto 4px;" />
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
                ${t.rows.map((r,v)=>`
                  <tr class="ba-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${v+1}</td>
                    <td style="padding:5px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input ba-r-task" placeholder="Task description..." value="${o(r.task||"")}" style="padding:6px 8px;font-size:12.5px;" />
                    </td>
                    <td style="padding:5px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input ba-r-qty" placeholder="e.g. 9 reels" value="${o(r.quantity||"")}" style="padding:6px 8px;font-size:12.5px;" />
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small ba-remove-row-btn" data-idx="${v}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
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
              ${c("Pramit Ghosh",t.approver1Status,"baApp1Name","baApp1Status")}
              ${c("Aashit Shah",t.approver2Status,"baApp2Name","baApp2Status")}
              ${$(t.approver3Name||"Urna Banerji",t.approver3Status,"baApp3Name","baApp3Status")}
              <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;justify-content:center;gap:6px;">
                <input type="text" id="baCsName" class="input" placeholder="Client Servicing Name..." value="${o(t.clientServicingName||"")}" style="font-size:12.5px;font-weight:700;text-align:center;" />
                <div style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;">Client Servicing</div>
                <input type="hidden" id="baCsRole" value="Client Servicing" />
              </div>
            </div>

            <!-- Optional Notes & Attachments -->
            <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
              <div style="margin-bottom:10px;">
                <label for="baFooterNotes" style="font-size:12px;font-weight:700;color:var(--text-2);display:block;margin-bottom:4px;">Notes (Optional):</label>
                <input type="text" id="baFooterNotes" class="input" placeholder="e.g. For Dec - 2026" value="${o(t.footerNotes||"")}" style="font-size:12px;" />
              </div>
              ${J({id:"ba-attachments-uploader",label:"Attachments (Optional)",subtitle:"Attach supporting quotes, screenshots, or vendor bills"})}
            </div>
          </div>
        </div>
      </div>
    `,V("ba-attachments-uploader",{existing:Array.isArray(t.attachments)?t.attachments:[]}),e.querySelector("#baBackBtn").onclick=()=>{i.view="list",i.editingDoc=null,f()},e.querySelector("#baAddRowBtn").onclick=()=>{A(),t.attachments=q("ba-attachments-uploader"),t.rows.push({no:t.rows.length+1,task:"",quantity:""}),f()},e.querySelectorAll(".ba-remove-row-btn").forEach(r=>{r.onclick=v=>{v.preventDefault(),v.stopPropagation(),A(),t.attachments=q("ba-attachments-uploader");const g=parseInt(r.dataset.idx,10);t.rows.length<=1?t.rows=R(1):!isNaN(g)&&g>=0&&g<t.rows.length&&t.rows.splice(g,1),f()}}),e.querySelector("#baSaveBtn").onclick=async()=>{A(),t.attachments=q("ba-attachments-uploader");const r=e.querySelector("#baSaveBtn"),v=r.textContent;r.disabled=!0,r.textContent="Saving…";try{const g={date:t.date,vendorName:t.vendorName,taskDeliverables:t.taskDeliverables,rows:t.rows,amount:t.amount,justification:t.justification,approver1Name:t.approver1Name,approver1Status:t.approver1Status,approver2Name:t.approver2Name,approver2Status:t.approver2Status,approver3Name:t.approver3Name,approver3Status:t.approver3Status,clientServicingName:t.clientServicingName,clientServicingRole:t.clientServicingRole,footerNotes:t.footerNotes,attachments:t.attachments};if(t._id)await W(`/budget-approvals/${t._id}`,g),S("Budget approval updated! ✓");else{const x=await Q("/budget-approvals",g);t._id=x._id,S("Budget approval saved! ✓")}_("/budget-approvals").then(x=>{Array.isArray(x)&&(i.docs=x)}).catch(()=>{})}catch(g){S("Failed to save: "+g.message,!0)}finally{r.disabled=!1,r.textContent=v}},e.querySelector("#baPdfEditorBtn").onclick=async r=>{A(),await I(t,r.currentTarget)},e.querySelector("#baPrintEditorBtn").onclick=()=>{A(),U(t)}}function f(){i.view==="editor"?j():N()}await h()}export{Y as i};
