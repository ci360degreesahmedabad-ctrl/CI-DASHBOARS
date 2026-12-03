import{c as _,k as z,e as r,g as S,l as U,x as V,y as M,z as q,m as G,j as Y}from"./api-D6hmLVFE.js";import{P as j}from"./proposalLogo-CEzMQcIk.js";const L={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"};function T(i,t){return t&&window[t]?Promise.resolve(window[t]):new Promise((u,f)=>{const y=document.querySelector(`script[src="${i}"]`);if(y){if(t&&window[t])return u(window[t]);y.addEventListener("load",()=>u(t?window[t]:!0)),y.addEventListener("error",()=>f(new Error("Failed to load "+i)));return}const v=document.createElement("script");v.src=i,v.async=!0,v.onload=()=>u(t?window[t]:!0),v.onerror=()=>f(new Error("Failed to load "+i)),document.head.appendChild(v)})}async function O(){return j}function P(i=7){return Array.from({length:i},(t,u)=>({srNo:u+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}))}function C(i){if(!i)return"";const t=String(i).trim(),u=t.match(/^(\d{4})-(\d{2})-(\d{2})$/);return u?`${u[3]}-${u[2]}-${u[1]}`:t}function E(i){return i===""||i===null||i===void 0||isNaN(Number(i))?"":"₹ "+Number(i).toLocaleString("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2})}function H(i,t){const u=Array.isArray(i.rows)?i.rows:[],f=Math.max(1,u.length),y=[];for(let c=0;c<f;c++){const x=u[c]||{};y.push({srNo:c+1,date:C(x.date||""),vendorName:x.vendorName||"",billNo:x.billNo||"",amount:E(x.amount),particulars:x.particulars||"",originalBillReceived:x.originalBillReceived||"",remarks:x.remarks||""})}const v=u.reduce((c,x)=>c+(x.amount!==""&&x.amount!=null&&!isNaN(Number(x.amount))?Number(x.amount):0),0);return`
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
            <img src="${t}" alt="CI 360" style="width:44px;height:44px;object-fit:contain;display:block;margin:0 auto 3px;" />
            <div style="font-size:11px;font-weight:800;color:#0369a1;letter-spacing:0.3px;">CI <span style="color:#06b6d4;">360°</span></div>
          </td>
          <td colspan="4" style="border:1.2px solid #1f2937;padding:10px 10px;text-align:center;vertical-align:middle;background:#ffffff !important;">
            <div style="font-size:18px;font-weight:800;letter-spacing:0.8px;color:#111827;text-transform:uppercase;">
              EXPENSES AGAINST REVENUE BILL
            </div>
            ${i.clientName?`<div style="font-size:12.5px;font-weight:700;color:#1f2937;margin-top:4px;">Client: ${r(i.clientName)}</div>`:""}
          </td>
          <td colspan="3" style="border:1.2px solid #1f2937;padding:8px 12px;text-align:left;vertical-align:middle;background:#ffffff !important;font-size:12px;font-weight:700;color:#111827;line-height:1.55;">
            <div>Date: <span style="font-weight:600;margin-left:6px;">${r(C(i.sheetDate||""))}</span></div>
            ${i.totalRevenue?`<div>Total Revenue: <span style="font-weight:700;margin-left:4px;">${r(E(i.totalRevenue))}</span></div>`:""}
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
        ${y.map(c=>`
          <tr style="height:34px;background:#ffffff;">
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${c.srNo}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${r(c.date)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${r(c.vendorName)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;word-break:break-word;">${r(c.billNo)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:right;color:#111827;background:#ffffff !important;font-weight:600;">${r(c.amount)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${r(c.particulars)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;font-weight:600;">${r(c.originalBillReceived)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${r(c.remarks)}</td>
          </tr>
        `).join("")}

        <!-- Light Grey Divider / Total Bar -->
        <tr class="eb-pdf-total-row" style="background:#d1d5db;height:24px;">
          <td colspan="4" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${v>0?"Total Expense :":""}
          </td>
          <td style="border:1px solid #1f2937;padding:4px 8px;font-size:12px;font-weight:800;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${v>0?r(E(v)):""}
          </td>
          <td colspan="3" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${i.totalRevenue!==""&&i.totalRevenue!==null&&i.totalRevenue!==void 0&&Number(i.totalRevenue)>0?`Total Revenue: ${r(E(i.totalRevenue))} &nbsp;|&nbsp; Net Revenue: ${r(E(Number(i.totalRevenue)-v))}`:""}
          </td>
        </tr>
      </table>

      ${i.description?`
        <div style="margin-top:10px;font-size:12px;color:#111827;white-space:pre-wrap;">
          <strong>Description:</strong> ${r(i.description)}
        </div>
      `:""}
      <div style="margin-top:8px;font-size:13px;font-weight:600;color:#111827;">
        Attachment Vendor Bill
      </div>
    </div>
  `}async function I(i,t){const u=t?t.textContent:"";t&&(t.disabled=!0,t.textContent="Generating PDF…");const f=document.createElement("div");f.style.cssText="position:fixed;top:-99999px;left:-99999px;width:1050px;background:#ffffff;z-index:-1;",document.body.appendChild(f);try{const[y,v,c]=await Promise.all([T(L.html2canvas,"html2canvas"),T(L.jspdf,"jspdf"),O()]),{jsPDF:x}=v||window.jspdf;f.innerHTML=H(i,c);const D=f.querySelector(".eb-pdf-sheet"),k=D.querySelectorAll("img");await Promise.all(Array.from(k).map(l=>l.complete?Promise.resolve():new Promise(g=>{l.onload=g,l.onerror=g})));const e=await y(D,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),b=e.toDataURL("image/png"),s=new x({unit:"mm",format:"a4",orientation:"landscape"}),m=s.internal.pageSize.getWidth(),w=s.internal.pageSize.getHeight(),N=8,a=m-N*2,d=w-N*2;let p=a,h=e.height*p/e.width;h>d&&(h=d,p=e.width*h/e.height);const R=(m-p)/2,o=(w-h)/2;s.addImage(b,"PNG",R,o,p,h);const n=(i.sheetDate||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");s.save(`Expenses_Against_Revenue_Bill_${n}.pdf`),z("PDF downloaded successfully! 📄")}catch(y){console.error("Expense Bill PDF Error:",y),z("Failed to generate PDF: "+y.message,!0)}finally{f.remove(),t&&(t.disabled=!1,t.textContent=u)}}async function F(i){const t=await O(),u=H(i,t),f=window.open("","_blank","width=1150,height=780");if(!f){z("Popup blocked. Please allow popups to print.",!0);return}f.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Expenses Against Revenue Bill - ${r(C(i.sheetDate||""))}</title>
        <style>
          @page { size: A4 landscape; margin: 10mm; }
          body { margin: 0; padding: 0; background: #fff; display: flex; justify-content: center; }
          .eb-pdf-sheet { width: 100% !important; max-width: 1050px !important; }
        </style>
      </head>
      <body>
        ${u}
        <script>
          window.onload = function() {
            setTimeout(function() { window.focus(); window.print(); }, 300);
          };
        <\/script>
      </body>
    </html>
  `),f.document.close()}async function Z(i){if(!i)return;const t={bills:[],clients:[],loading:!0,view:"list",editingBill:null,search:"",clientFilter:"all",sortBy:"client_asc"};async function u(){t.loading=!0,k();try{const[e,b]=await Promise.all([_("/expense-bills"),_("/clients").catch(()=>[])]);t.bills=Array.isArray(e)?e:[],t.clients=Array.isArray(b)?b:[]}catch(e){z("Failed to load expense bills: "+e.message,!0),t.bills=[]}finally{t.loading=!1,k()}}function f(){t.editingBill={_id:null,sheetDate:new Date().toISOString().slice(0,10),clientId:null,clientName:"",totalRevenue:"",rows:P(7),description:"",attachments:[]},t.view="editor",k()}function y(e){const b=Array.isArray(e.rows)&&e.rows.length>0?e.rows.map((s,m)=>({srNo:m+1,date:s.date||"",vendorName:s.vendorName||"",billNo:s.billNo||"",amount:s.amount!==null&&s.amount!==void 0?s.amount:"",particulars:s.particulars||"",originalBillReceived:s.originalBillReceived||"",remarks:s.remarks||""})):P(7);t.editingBill={_id:e._id,sheetDate:e.sheetDate||"",clientId:e.clientId||null,clientName:e.clientName||"",totalRevenue:e.totalRevenue!==null&&e.totalRevenue!==void 0&&e.totalRevenue!==0?e.totalRevenue:(e.totalRevenue===0,""),rows:b,description:e.description||"",attachments:Array.isArray(e.attachments)?[...e.attachments]:[]},t.view="editor",k()}function v(){const e=t.search.toLowerCase().trim(),b=Array.from(new Set(t.bills.map(o=>(o.clientName||"").trim()).filter(Boolean))).sort((o,n)=>o.localeCompare(n)),s=t.bills.filter(o=>{if(t.clientFilter!=="all"){const l=(o.clientName||"").trim();if(t.clientFilter==="__unassigned__"){if(l)return!1}else if(l.toLowerCase()!==t.clientFilter.toLowerCase())return!1}return e?[o.clientName,o.sheetDate,o.totalRevenue,...Array.isArray(o.rows)?o.rows.flatMap(l=>[l.vendorName,l.billNo,l.particulars,l.remarks]):[]].filter(Boolean).join(" ").toLowerCase().includes(e):!0}).sort((o,n)=>{const l=o.sheetDate||(o.createdAt?new Date(o.createdAt).toISOString().slice(0,10):""),g=n.sheetDate||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):"");if(t.sortBy==="date_desc")return l!==g?g.localeCompare(l):(o.clientName||"zzzz").trim().toLowerCase().localeCompare((n.clientName||"zzzz").trim().toLowerCase());if(t.sortBy==="date_asc")return l!==g?l.localeCompare(g):(o.clientName||"zzzz").trim().toLowerCase().localeCompare((n.clientName||"zzzz").trim().toLowerCase());const B=(o.clientName||"zzzz").trim().toLowerCase(),A=(n.clientName||"zzzz").trim().toLowerCase();return B!==A?B.localeCompare(A):g.localeCompare(l)}),m=s.length,w=s.reduce((o,n)=>o+(Number(n.totalAmount)||0),0),N=s.reduce((o,n)=>o+(Number(n.totalRevenue)||0),0);s.reduce((o,n)=>{const l=(n.rows||[]).filter(g=>g.vendorName||g.billNo||g.amount||g.particulars).length;return o+l},0),i.innerHTML=`
      <div class="eb-wrap" style="max-width:1280px;margin:0 auto;">
        <div class="section-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;">
          <div>
            <h2 style="margin:0;font-size:20px;font-weight:800;color:var(--text-1);display:flex;align-items:center;gap:8px;">
              <span>🧾</span> Expenses Against Revenue Bill
            </h2>
            <div style="font-size:12.5px;color:var(--text-3);margin-top:2px;">
              Client-wise expense voucher sheets — fill, edit, track Total Revenue & export landscape PDF with CI 360° logo
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <select id="ebSortBy" class="input" style="width:185px;font-size:12.5px;">
              <option value="client_asc" ${t.sortBy==="client_asc"?"selected":""}>Sort: Client-Wise (A–Z)</option>
              <option value="date_desc" ${t.sortBy==="date_desc"?"selected":""}>Sort: Date (Newest First)</option>
              <option value="date_asc" ${t.sortBy==="date_asc"?"selected":""}>Sort: Date (Oldest First)</option>
            </select>
            <select id="ebClientFilter" class="input" style="width:180px;font-size:12.5px;">
              <option value="all" ${t.clientFilter==="all"?"selected":""}>All Clients</option>
              ${b.map(o=>`<option value="${r(o)}" ${t.clientFilter===o?"selected":""}>${r(o)}</option>`).join("")}
              ${t.bills.some(o=>!(o.clientName||"").trim())?`<option value="__unassigned__" ${t.clientFilter==="__unassigned__"?"selected":""}>Unassigned Client</option>`:""}
            </select>
            <input type="text" id="ebSearchInput" class="input" placeholder="🔍 Search client, vendor, bill no..." value="${r(t.search)}" style="width:230px;font-size:12.5px;">
            <button type="button" id="ebNewBtn" class="btn primary">+ New Expense Bill Sheet</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Saved Sheets</div>
            <div class="kpi-value">${m}</div>
            <div class="kpi-sub">Sorted client-wise</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-value" style="color:#10b981;">${S(N)}</div>
            <div class="kpi-sub">Across displayed client bills</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Billed Expenses</div>
            <div class="kpi-value">${S(w)}</div>
            <div class="kpi-sub">Across displayed sheets</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Revenue</div>
            <div class="kpi-value" style="color:${N-w>=0?"#10b981":"#ef4444"};">${S(N-w)}</div>
            <div class="kpi-sub">Total Revenue − Total Expense</div>
          </div>
        </div>

        ${t.loading?'<div class="empty">Loading expense bill sheets…</div>':s.length===0?`
          <div class="card" style="padding:42px 24px;text-align:center;">
            <div style="font-size:36px;margin-bottom:10px;">🧾</div>
            <h3 style="margin:0 0 6px;color:var(--text-1);">No Expense Against Revenue Bills Yet</h3>
            <p style="margin:0 0 16px;color:var(--text-3);font-size:13px;">Create your first sheet to log client revenue, vendor bills, and export a formatted landscape PDF.</p>
            <button type="button" id="ebEmptyNewBtn" class="btn primary">+ Create First Sheet</button>
          </div>
        `:`
          <div class="card" style="overflow-x:auto;">
            <table class="table" style="width:100%;min-width:840px;">
              <thead>
                <tr>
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
                ${s.map(o=>{const n=(o.rows||[]).filter($=>$.vendorName||$.billNo||$.amount||$.particulars),l=n.map($=>$.vendorName).filter(Boolean).slice(0,3).join(", ")||"Empty draft",g=Number(o.totalRevenue)||0,B=Number(o.totalAmount)||0,A=g-B;return`
                    <tr>
                      <td style="font-weight:800;color:var(--text-1);">${r(o.clientName||"— Unassigned —")}</td>
                      <td style="font-weight:800;color:#10b981;white-space:nowrap;">${S(g)}</td>
                      <td style="font-weight:800;color:var(--accent);white-space:nowrap;">${S(B)}</td>
                      <td style="font-weight:800;color:${A>=0?"#10b981":"#ef4444"};white-space:nowrap;">${S(A)}</td>
                      <td style="font-weight:600;white-space:nowrap;">${r(C(o.sheetDate)||"—")}</td>
                      <td>
                        <div style="font-weight:600;color:var(--text-1);">${r(l)}${n.length>3?` +${n.length-3} more`:""}</div>
                        <div style="font-size:11.5px;color:var(--text-3);">${n.length} item${n.length===1?"":"s"}</div>
                      </td>
                      <td style="font-size:11.5px;color:var(--text-3);white-space:nowrap;">${o.updatedAt?new Date(o.updatedAt).toLocaleDateString("en-IN"):"—"}</td>
                      <td style="text-align:right;white-space:nowrap;">
                        <div style="display:inline-flex;gap:6px;">
                          <button type="button" class="btn small ghost eb-edit-btn" data-id="${o._id}">✏️ Edit</button>
                          <button type="button" class="btn small primary eb-pdf-btn" data-id="${o._id}">📄 PDF</button>
                          <button type="button" class="btn small ghost eb-print-btn" data-id="${o._id}" title="Print">🖨️</button>
                          <button type="button" class="btn small danger eb-del-btn" data-id="${o._id}" title="Delete">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;const a=i.querySelector("#ebSortBy");a&&(a.onchange=o=>{t.sortBy=o.target.value,k()});const d=i.querySelector("#ebClientFilter");d&&(d.onchange=o=>{t.clientFilter=o.target.value,k()});const p=i.querySelector("#ebSearchInput");p&&(p.oninput=o=>{t.search=o.target.value;const n=o.target.selectionStart;k();const l=i.querySelector("#ebSearchInput");if(l){l.focus();try{l.setSelectionRange(n,n)}catch{}}});const h=i.querySelector("#ebNewBtn"),R=i.querySelector("#ebEmptyNewBtn");h&&(h.onclick=f),R&&(R.onclick=f),i.querySelectorAll(".eb-edit-btn").forEach(o=>{o.onclick=()=>{const n=t.bills.find(l=>String(l._id)===String(o.dataset.id));n&&y(n)}}),i.querySelectorAll(".eb-pdf-btn").forEach(o=>{o.onclick=()=>{const n=t.bills.find(l=>String(l._id)===String(o.dataset.id));n&&I(n,o)}}),i.querySelectorAll(".eb-print-btn").forEach(o=>{o.onclick=()=>{const n=t.bills.find(l=>String(l._id)===String(o.dataset.id));n&&F(n)}}),i.querySelectorAll(".eb-del-btn").forEach(o=>{o.onclick=async()=>{if(confirm("Are you sure you want to delete this Expense Against Revenue Bill sheet?"))try{await U(`/expense-bills/${o.dataset.id}`),z("Expense bill sheet deleted"),await u()}catch(n){z("Delete failed: "+n.message,!0)}}})}function c(){const e=t.editingBill;if(!e)return e;const b=i.querySelector("#ebSheetDate"),s=i.querySelector("#ebClientName"),m=i.querySelector("#ebTotalRevenue"),w=i.querySelector("#ebDescription");if(b&&(e.sheetDate=b.value),s){e.clientName=s.value;const a=(t.clients||[]).find(d=>(d.name||"").trim().toLowerCase()===(e.clientName||"").trim().toLowerCase());e.clientId=a?a._id:null}m&&(e.totalRevenue=m.value),w&&(e.description=w.value);const N=i.querySelectorAll(".eb-editor-row");return e.rows=Array.from(N).map((a,d)=>({srNo:d+1,date:a.querySelector(".eb-r-date")?.value||"",vendorName:a.querySelector(".eb-r-vendor")?.value||"",billNo:a.querySelector(".eb-r-billno")?.value||"",amount:a.querySelector(".eb-r-amount")?.value??"",particulars:a.querySelector(".eb-r-part")?.value||"",originalBillReceived:a.querySelector(".eb-r-orig")?.value||"",remarks:a.querySelector(".eb-r-remarks")?.value||""})),e}function x(){if(!t.editingBill)return;const b=i.querySelectorAll(".eb-r-amount");let s=0;b.forEach(p=>{const h=Number(p.value);!isNaN(h)&&p.value!==""&&(s+=h)});const m=i.querySelector("#ebTotalRevenue"),N=(m&&m.value!==""&&!isNaN(Number(m.value))?Number(m.value):0)-s,a=i.querySelector("#ebLiveTotal");a&&(a.textContent=S(s));const d=i.querySelector("#ebLiveNetRevenue");d&&(d.textContent=S(N),d.style.color=N>=0?"#10b981":"#ef4444")}function D(){const e=t.editingBill;if(!e)return;const b=(e.rows||[]).reduce((a,d)=>a+(d.amount!==""&&d.amount!=null&&!isNaN(Number(d.amount))?Number(d.amount):0),0),m=(e.totalRevenue!==""&&e.totalRevenue!==null&&e.totalRevenue!==void 0&&!isNaN(Number(e.totalRevenue))?Number(e.totalRevenue):0)-b;i.innerHTML=`
      <div class="eb-editor-wrap" style="max-width:1320px;margin:0 auto;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" id="ebBackBtn" class="btn ghost small">← Back to List</button>
            <h2 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">
              ${e._id?"Edit Expense Against Revenue Bill":"New Expense Against Revenue Bill"}
            </h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="ebPrintEditorBtn" class="btn ghost small">🖨️ Print</button>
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
                <img src="${j}" alt="CI 360°" style="width:42px;height:42px;object-fit:contain;margin-bottom:3px;" />
                <span style="font-size:11.5px;font-weight:800;color:#0284c7;">CI <span style="color:#06b6d4;">360°</span></span>
              </div>
              <div style="padding:12px;display:flex;align-items:center;justify-content:center;border-right:1.5px solid var(--border-md);">
                <span style="font-size:17px;font-weight:800;letter-spacing:0.6px;color:var(--text-1);text-transform:uppercase;">
                  EXPENSES AGAINST REVENUE BILL
                </span>
              </div>
              <div style="padding:10px 14px;display:flex;align-items:center;gap:8px;">
                <label for="ebSheetDate" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Date:</label>
                <input type="date" id="ebSheetDate" class="input" value="${r(e.sheetDate||"")}" style="padding:5px 8px;font-size:12.5px;">
              </div>
            </div>

            <!-- Client Name & Total Revenue Bar -->
            <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;padding:12px 16px;border-bottom:1.5px solid var(--border-md);background:var(--bg-card);">
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebClientName" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Client Name:</label>
                <input type="text" id="ebClientName" list="ebClientsDatalist" class="input" placeholder="Select or type client name..." value="${r(e.clientName||"")}" style="font-size:12.5px;font-weight:600;">
                <datalist id="ebClientsDatalist">
                  ${(t.clients||[]).map(a=>`<option value="${r(a.name)}"></option>`).join("")}
                </datalist>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebTotalRevenue" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Total Revenue (₹):</label>
                <input type="number" step="0.01" id="ebTotalRevenue" class="input" placeholder="0" value="${e.totalRevenue!==""&&e.totalRevenue!==null&&e.totalRevenue!==void 0?r(String(e.totalRevenue)):""}" style="font-size:12.5px;font-weight:700;text-align:right;">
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
                ${e.rows.map((a,d)=>`
                  <tr class="eb-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${d+1}</td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="date" class="input eb-r-date" value="${r(a.date||"")}" style="padding:5px 6px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-vendor" placeholder="Vendor name..." value="${r(a.vendorName||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-billno" placeholder="Bill no..." value="${r(a.billNo||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="number" step="0.01" class="input eb-r-amount" placeholder="0" value="${a.amount!==""&&a.amount!=null?r(String(a.amount)):""}" style="padding:5px 7px;font-size:12px;text-align:right;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-part" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${a.particulars?"":"selected"}>— Select Activity —</option>
                        ${["SEO Optimization","Creators & Reels","Makeup","Collaboration"].map(p=>`
                          <option value="${r(p)}" ${a.particulars===p?"selected":""}>${r(p)}</option>
                        `).join("")}
                        ${a.particulars&&!["SEO Optimization","Creators & Reels","Makeup","Collaboration"].includes(a.particulars)?`
                          <option value="${r(a.particulars)}" selected>${r(a.particulars)}</option>
                        `:""}
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-orig" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${a.originalBillReceived?"":"selected"}>— Select —</option>
                        <option value="Yes" ${a.originalBillReceived==="Yes"?"selected":""}>Yes</option>
                        <option value="No" ${a.originalBillReceived==="No"?"selected":""}>No</option>
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-remarks" placeholder="Remarks..." value="${r(a.remarks||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small eb-remove-row-btn" data-idx="${d}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>

            <!-- Row Add & Total Bar -->
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:rgba(100,116,139,0.16);border-top:1px solid var(--border-md);">
              <button type="button" id="ebAddRowBtn" class="btn small ghost" style="border:1px dashed var(--accent);color:var(--accent);font-weight:700;">+ Add Row</button>
              <div style="text-align:right;line-height:1.6;">
                <div style="font-size:13.5px;font-weight:800;color:var(--text-1);">
                  Total Expense: <span id="ebLiveTotal" style="color:var(--accent);margin-left:6px;">${S(b)}</span>
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--text-1);">
                  Net Revenue: <span id="ebLiveNetRevenue" style="color:${m>=0?"#10b981":"#ef4444"};margin-left:6px;">${S(m)}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Description & Attachment Vendor Bill Section -->
          <div style="margin-top:16px;padding:14px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
            <div style="margin-bottom:14px;">
              <label for="ebDescription" style="font-size:12.5px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Description:</label>
              <textarea id="ebDescription" class="input" rows="3" placeholder="Enter description or notes for this expense bill..." style="font-size:12.5px;resize:vertical;">${r(e.description||"")}</textarea>
            </div>
            ${V({id:"eb-attachments-uploader",label:"Attachment Vendor Bills (Optional Files / Scans)",subtitle:"Upload vendor bill images or PDF scans for reference"})}
          </div>
        </div>
      </div>
    `,M("eb-attachments-uploader",{existing:Array.isArray(e.attachments)?e.attachments:[]}),i.querySelector("#ebBackBtn").onclick=()=>{t.view="list",t.editingBill=null,k()},i.querySelectorAll(".eb-r-amount").forEach(a=>{a.addEventListener("input",x)});const w=i.querySelector("#ebTotalRevenue");w&&w.addEventListener("input",x),i.querySelector("#ebAddRowBtn").onclick=()=>{c(),e.attachments=q("eb-attachments-uploader"),e.rows.push({srNo:e.rows.length+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}),k()},i.querySelectorAll(".eb-remove-row-btn").forEach(a=>{a.onclick=d=>{d.preventDefault(),d.stopPropagation(),c(),e.attachments=q("eb-attachments-uploader");const p=parseInt(a.dataset.idx,10);e.rows.length<=1?e.rows=P(1):!isNaN(p)&&p>=0&&p<e.rows.length&&e.rows.splice(p,1),k()}});const N=async()=>{c(),e.attachments=q("eb-attachments-uploader");const a=i.querySelector("#ebSaveBtn"),d=a.textContent;a.disabled=!0,a.textContent="Saving…";try{const p={sheetDate:e.sheetDate,clientId:e.clientId,clientName:e.clientName,totalRevenue:e.totalRevenue,rows:e.rows,description:e.description,attachments:e.attachments};let h;return e._id?(h=await G(`/expense-bills/${e._id}`,p),z("Expense bill sheet updated! ✓")):(h=await Y("/expense-bills",p),e._id=h._id,z("Expense bill sheet saved! ✓")),_("/expense-bills").then(R=>{Array.isArray(R)&&(t.bills=R)}).catch(()=>{}),h}catch(p){return z("Failed to save: "+p.message,!0),null}finally{a.disabled=!1,a.textContent=d}};i.querySelector("#ebSaveBtn").onclick=N,i.querySelector("#ebPdfEditorBtn").onclick=async a=>{c(),await I(e,a.currentTarget)},i.querySelector("#ebPrintEditorBtn").onclick=async()=>{c(),await F(e)}}function k(){t.view==="editor"?D():v()}await u()}export{Z as i};
