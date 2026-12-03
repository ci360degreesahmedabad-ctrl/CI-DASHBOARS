import{c as _,k as $,e as a,g as S,l as G,x as Y,y as W,z as T,m as X,j as K}from"./api-D6hmLVFE.js";import{P as U}from"./proposalLogo-CEzMQcIk.js";const I={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"};function j(i,t){return t&&window[t]?Promise.resolve(window[t]):new Promise((c,x)=>{const h=document.querySelector(`script[src="${i}"]`);if(h){if(t&&window[t])return c(window[t]);h.addEventListener("load",()=>c(t?window[t]:!0)),h.addEventListener("error",()=>x(new Error("Failed to load "+i)));return}const b=document.createElement("script");b.src=i,b.async=!0,b.onload=()=>c(t?window[t]:!0),b.onerror=()=>x(new Error("Failed to load "+i)),document.head.appendChild(b)})}async function H(){return U}function L(i=7){return Array.from({length:i},(t,c)=>({srNo:c+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}))}function F(i){if(!i)return"";const t=String(i).trim(),c=t.match(/^(\d{4})-(\d{2})-(\d{2})$/);return c?`${c[3]}-${c[2]}-${c[1]}`:t}function B(i){return i===""||i===null||i===void 0||isNaN(Number(i))?"":"₹ "+Number(i).toLocaleString("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2})}function V(i,t){const c=Array.isArray(i.rows)?i.rows:[],x=Math.max(1,c.length),h=[];for(let m=0;m<x;m++){const g=c[m]||{};h.push({srNo:m+1,date:F(g.date||""),vendorName:g.vendorName||"",billNo:g.billNo||"",amount:B(g.amount),particulars:g.particulars||"",originalBillReceived:g.originalBillReceived||"",remarks:g.remarks||""})}const b=c.reduce((m,g)=>m+(g.amount!==""&&g.amount!=null&&!isNaN(Number(g.amount))?Number(g.amount):0),0);return`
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
            ${i.clientName?`<div style="font-size:12.5px;font-weight:700;color:#1f2937;margin-top:4px;">Client: ${a(i.clientName)}</div>`:""}
          </td>
          <td colspan="3" style="border:1.2px solid #1f2937;padding:8px 12px;text-align:left;vertical-align:middle;background:#ffffff !important;font-size:12px;font-weight:700;color:#111827;line-height:1.55;">
            <div>Date: <span style="font-weight:600;margin-left:6px;">${a(F(i.sheetDate||""))}</span></div>
            ${i.totalRevenue?`<div>Total Revenue: <span style="font-weight:700;margin-left:4px;">${a(B(i.totalRevenue))}</span></div>`:""}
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
        ${h.map(m=>`
          <tr style="height:34px;background:#ffffff;">
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${m.srNo}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${a(m.date)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${a(m.vendorName)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;word-break:break-word;">${a(m.billNo)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:right;color:#111827;background:#ffffff !important;font-weight:600;">${a(m.amount)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${a(m.particulars)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;font-weight:600;">${a(m.originalBillReceived)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${a(m.remarks)}</td>
          </tr>
        `).join("")}

        <!-- Light Grey Divider / Total Bar -->
        <tr class="eb-pdf-total-row" style="background:#d1d5db;height:24px;">
          <td colspan="4" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${b>0?"Total Expense :":""}
          </td>
          <td style="border:1px solid #1f2937;padding:4px 8px;font-size:12px;font-weight:800;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${b>0?a(B(b)):""}
          </td>
          <td colspan="3" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${i.totalRevenue!==""&&i.totalRevenue!==null&&i.totalRevenue!==void 0&&Number(i.totalRevenue)>0?`Total Revenue: ${a(B(i.totalRevenue))} &nbsp;|&nbsp; Net Revenue: ${a(B(Number(i.totalRevenue)-b))}`:""}
          </td>
        </tr>
      </table>

      ${i.description?`
        <div style="margin-top:10px;font-size:12px;color:#111827;white-space:pre-wrap;">
          <strong>Description:</strong> ${a(i.description)}
        </div>
      `:""}
      <div style="margin-top:8px;font-size:13px;font-weight:600;color:#111827;">
        Attachment Vendor Bill
      </div>
    </div>
  `}async function O(i,t){const c=t?t.textContent:"";t&&(t.disabled=!0,t.textContent="Generating PDF…");const x=document.createElement("div");x.style.cssText="position:fixed;top:-99999px;left:-99999px;width:1050px;background:#ffffff;z-index:-1;",document.body.appendChild(x);try{const[h,b,m]=await Promise.all([j(I.html2canvas,"html2canvas"),j(I.jspdf,"jspdf"),H()]),{jsPDF:g}=b||window.jspdf;x.innerHTML=V(i,m);const R=x.querySelector(".eb-pdf-sheet"),C=R.querySelectorAll("img");await Promise.all(Array.from(C).map(E=>E.complete?Promise.resolve():new Promise(o=>{E.onload=o,E.onerror=o})));const z=await h(R,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),y=z.toDataURL("image/png"),e=new g({unit:"mm",format:"a4",orientation:"landscape"}),f=e.internal.pageSize.getWidth(),s=e.internal.pageSize.getHeight(),d=8,k=f-d*2,v=s-d*2;let n=k,l=z.height*n/z.width;l>v&&(l=v,n=z.width*l/z.height);const u=(f-n)/2,w=(s-l)/2;e.addImage(y,"PNG",u,w,n,l);const A=(i.sheetDate||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");e.save(`Expenses_Against_Revenue_Bill_${A}.pdf`),$("PDF downloaded successfully! 📄")}catch(h){console.error("Expense Bill PDF Error:",h),$("Failed to generate PDF: "+h.message,!0)}finally{x.remove(),t&&(t.disabled=!1,t.textContent=c)}}async function M(i){const t=await H(),c=V(i,t),x=window.open("","_blank","width=1150,height=780");if(!x){$("Popup blocked. Please allow popups to print.",!0);return}x.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Expenses Against Revenue Bill - ${a(F(i.sheetDate||""))}</title>
        <style>
          @page { size: A4 landscape; margin: 10mm; }
          body { margin: 0; padding: 0; background: #fff; display: flex; justify-content: center; }
          .eb-pdf-sheet { width: 100% !important; max-width: 1050px !important; }
        </style>
      </head>
      <body>
        ${c}
        <script>
          window.onload = function() {
            setTimeout(function() { window.focus(); window.print(); }, 300);
          };
        <\/script>
      </body>
    </html>
  `),x.document.close()}async function Q(i){if(!i)return;const t={bills:[],clients:[],loading:!0,view:"list",editingBill:null,search:"",clientFilter:"all",monthFilter:"all"};async function c(){t.loading=!0,y();try{const[e,f]=await Promise.all([_("/expense-bills"),_("/clients").catch(()=>[])]);t.bills=Array.isArray(e)?e:[],t.clients=Array.isArray(f)?f:[]}catch(e){$("Failed to load expense bills: "+e.message,!0),t.bills=[]}finally{t.loading=!1,y()}}function x(){t.editingBill={_id:null,sheetDate:new Date().toISOString().slice(0,10),clientId:null,clientName:"",totalRevenue:"",rows:L(7),description:"",attachments:[]},t.view="editor",y()}function h(e){const f=Array.isArray(e.rows)&&e.rows.length>0?e.rows.map((s,d)=>({srNo:d+1,date:s.date||"",vendorName:s.vendorName||"",billNo:s.billNo||"",amount:s.amount!==null&&s.amount!==void 0?s.amount:"",particulars:s.particulars||"",originalBillReceived:s.originalBillReceived||"",remarks:s.remarks||""})):L(7);t.editingBill={_id:e._id,sheetDate:e.sheetDate||"",clientId:e.clientId||null,clientName:e.clientName||"",totalRevenue:e.totalRevenue!==null&&e.totalRevenue!==void 0&&e.totalRevenue!==0?e.totalRevenue:(e.totalRevenue===0,""),rows:f,description:e.description||"",attachments:Array.isArray(e.attachments)?[...e.attachments]:[]},t.view="editor",y()}function b(e){const s=(e.sheetDate||(e.createdAt?new Date(e.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return s?s[1]:""}function m(e){if(!e)return"";const[f,s]=e.split("-"),d=new Date(Number(f),Number(s)-1,1);return isNaN(d.getTime())?e:d.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function g(){const e=t.search.toLowerCase().trim(),f=Array.from(new Set(t.bills.map(o=>(o.clientName||"").trim()).filter(Boolean))).sort((o,r)=>o.localeCompare(r)),s=Array.from(new Set(t.bills.map(b).filter(Boolean))).sort((o,r)=>r.localeCompare(o)),d=t.bills.filter(o=>{if(t.clientFilter!=="all"){const p=(o.clientName||"").trim();if(t.clientFilter==="__unassigned__"){if(p)return!1}else if(p.toLowerCase()!==t.clientFilter.toLowerCase())return!1}return t.monthFilter!=="all"&&b(o)!==t.monthFilter?!1:e?[o.clientName,o.sheetDate,o.totalRevenue,...Array.isArray(o.rows)?o.rows.flatMap(p=>[p.vendorName,p.billNo,p.particulars,p.remarks]):[]].filter(Boolean).join(" ").toLowerCase().includes(e):!0}).sort((o,r)=>{const p=(o.clientName||"zzzz").trim().toLowerCase(),N=(r.clientName||"zzzz").trim().toLowerCase();if(p!==N)return p.localeCompare(N);const q=o.sheetDate||(o.createdAt?new Date(o.createdAt).toISOString().slice(0,10):"");return(r.sheetDate||(r.createdAt?new Date(r.createdAt).toISOString().slice(0,10):"")).localeCompare(q)}),k=d.length,v=d.reduce((o,r)=>o+(Number(r.totalAmount)||0),0),n=d.reduce((o,r)=>o+(Number(r.totalRevenue)||0),0);d.reduce((o,r)=>{const p=(r.rows||[]).filter(N=>N.vendorName||N.billNo||N.amount||N.particulars).length;return o+p},0),i.innerHTML=`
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
            <select id="ebMonthFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${t.monthFilter==="all"?"selected":""}>All Months</option>
              ${s.map(o=>`<option value="${a(o)}" ${t.monthFilter===o?"selected":""}>${a(m(o))}</option>`).join("")}
            </select>
            <select id="ebClientFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${t.clientFilter==="all"?"selected":""}>All Clients</option>
              ${f.map(o=>`<option value="${a(o)}" ${t.clientFilter===o?"selected":""}>${a(o)}</option>`).join("")}
              ${t.bills.some(o=>!(o.clientName||"").trim())?`<option value="__unassigned__" ${t.clientFilter==="__unassigned__"?"selected":""}>Unassigned Client</option>`:""}
            </select>
            <input type="text" id="ebSearchInput" class="input" placeholder="🔍 Search client, vendor, bill no..." value="${a(t.search)}" style="width:230px;font-size:12.5px;">
            <button type="button" id="ebNewBtn" class="btn primary">+ New Expense Bill Sheet</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Saved Sheets</div>
            <div class="kpi-value">${k}</div>
            <div class="kpi-sub">Sorted client-wise</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-value" style="color:#10b981;">${S(n)}</div>
            <div class="kpi-sub">Across displayed client bills</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Billed Expenses</div>
            <div class="kpi-value">${S(v)}</div>
            <div class="kpi-sub">Across displayed sheets</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Revenue</div>
            <div class="kpi-value" style="color:${n-v>=0?"#10b981":"#ef4444"};">${S(n-v)}</div>
            <div class="kpi-sub">Total Revenue − Total Expense</div>
          </div>
        </div>

        ${t.loading?'<div class="empty">Loading expense bill sheets…</div>':d.length===0?`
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
                ${d.map(o=>{const r=(o.rows||[]).filter(D=>D.vendorName||D.billNo||D.amount||D.particulars),p=r.map(D=>D.vendorName).filter(Boolean).slice(0,3).join(", ")||"Empty draft",N=Number(o.totalRevenue)||0,q=Number(o.totalAmount)||0,P=N-q;return`
                    <tr>
                      <td style="font-weight:800;color:var(--text-1);">${a(o.clientName||"— Unassigned —")}</td>
                      <td style="font-weight:800;color:#10b981;white-space:nowrap;">${S(N)}</td>
                      <td style="font-weight:800;color:var(--accent);white-space:nowrap;">${S(q)}</td>
                      <td style="font-weight:800;color:${P>=0?"#10b981":"#ef4444"};white-space:nowrap;">${S(P)}</td>
                      <td style="font-weight:600;white-space:nowrap;">${a(F(o.sheetDate)||"—")}</td>
                      <td>
                        <div style="font-weight:600;color:var(--text-1);">${a(p)}${r.length>3?` +${r.length-3} more`:""}</div>
                        <div style="font-size:11.5px;color:var(--text-3);">${r.length} item${r.length===1?"":"s"}</div>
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
    `;const l=i.querySelector("#ebMonthFilter");l&&(l.onchange=o=>{t.monthFilter=o.target.value,y()});const u=i.querySelector("#ebClientFilter");u&&(u.onchange=o=>{t.clientFilter=o.target.value,y()});const w=i.querySelector("#ebSearchInput");w&&(w.oninput=o=>{t.search=o.target.value;const r=o.target.selectionStart;y();const p=i.querySelector("#ebSearchInput");if(p){p.focus();try{p.setSelectionRange(r,r)}catch{}}});const A=i.querySelector("#ebNewBtn"),E=i.querySelector("#ebEmptyNewBtn");A&&(A.onclick=x),E&&(E.onclick=x),i.querySelectorAll(".eb-edit-btn").forEach(o=>{o.onclick=()=>{const r=t.bills.find(p=>String(p._id)===String(o.dataset.id));r&&h(r)}}),i.querySelectorAll(".eb-pdf-btn").forEach(o=>{o.onclick=()=>{const r=t.bills.find(p=>String(p._id)===String(o.dataset.id));r&&O(r,o)}}),i.querySelectorAll(".eb-print-btn").forEach(o=>{o.onclick=()=>{const r=t.bills.find(p=>String(p._id)===String(o.dataset.id));r&&M(r)}}),i.querySelectorAll(".eb-del-btn").forEach(o=>{o.onclick=async()=>{if(confirm("Are you sure you want to delete this Expense Against Revenue Bill sheet?"))try{await G(`/expense-bills/${o.dataset.id}`),$("Expense bill sheet deleted"),await c()}catch(r){$("Delete failed: "+r.message,!0)}}})}function R(){const e=t.editingBill;if(!e)return e;const f=i.querySelector("#ebSheetDate"),s=i.querySelector("#ebClientName"),d=i.querySelector("#ebTotalRevenue"),k=i.querySelector("#ebDescription");if(f&&(e.sheetDate=f.value),s){e.clientName=s.value;const n=(t.clients||[]).find(l=>(l.name||"").trim().toLowerCase()===(e.clientName||"").trim().toLowerCase());e.clientId=n?n._id:null}d&&(e.totalRevenue=d.value),k&&(e.description=k.value);const v=i.querySelectorAll(".eb-editor-row");return e.rows=Array.from(v).map((n,l)=>({srNo:l+1,date:n.querySelector(".eb-r-date")?.value||"",vendorName:n.querySelector(".eb-r-vendor")?.value||"",billNo:n.querySelector(".eb-r-billno")?.value||"",amount:n.querySelector(".eb-r-amount")?.value??"",particulars:n.querySelector(".eb-r-part")?.value||"",originalBillReceived:n.querySelector(".eb-r-orig")?.value||"",remarks:n.querySelector(".eb-r-remarks")?.value||""})),e}function C(){if(!t.editingBill)return;const f=i.querySelectorAll(".eb-r-amount");let s=0;f.forEach(u=>{const w=Number(u.value);!isNaN(w)&&u.value!==""&&(s+=w)});const d=i.querySelector("#ebTotalRevenue"),v=(d&&d.value!==""&&!isNaN(Number(d.value))?Number(d.value):0)-s,n=i.querySelector("#ebLiveTotal");n&&(n.textContent=S(s));const l=i.querySelector("#ebLiveNetRevenue");l&&(l.textContent=S(v),l.style.color=v>=0?"#10b981":"#ef4444")}function z(){const e=t.editingBill;if(!e)return;const f=(e.rows||[]).reduce((n,l)=>n+(l.amount!==""&&l.amount!=null&&!isNaN(Number(l.amount))?Number(l.amount):0),0),d=(e.totalRevenue!==""&&e.totalRevenue!==null&&e.totalRevenue!==void 0&&!isNaN(Number(e.totalRevenue))?Number(e.totalRevenue):0)-f;i.innerHTML=`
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
                <img src="${U}" alt="CI 360°" style="width:42px;height:42px;object-fit:contain;margin-bottom:3px;" />
                <span style="font-size:11.5px;font-weight:800;color:#0284c7;">CI <span style="color:#06b6d4;">360°</span></span>
              </div>
              <div style="padding:12px;display:flex;align-items:center;justify-content:center;border-right:1.5px solid var(--border-md);">
                <span style="font-size:17px;font-weight:800;letter-spacing:0.6px;color:var(--text-1);text-transform:uppercase;">
                  EXPENSES AGAINST REVENUE BILL
                </span>
              </div>
              <div style="padding:10px 14px;display:flex;align-items:center;gap:8px;">
                <label for="ebSheetDate" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Date:</label>
                <input type="date" id="ebSheetDate" class="input" value="${a(e.sheetDate||"")}" style="padding:5px 8px;font-size:12.5px;">
              </div>
            </div>

            <!-- Client Name & Total Revenue Bar -->
            <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;padding:12px 16px;border-bottom:1.5px solid var(--border-md);background:var(--bg-card);">
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebClientName" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Client Name:</label>
                <input type="text" id="ebClientName" list="ebClientsDatalist" class="input" placeholder="Select or type client name..." value="${a(e.clientName||"")}" style="font-size:12.5px;font-weight:600;">
                <datalist id="ebClientsDatalist">
                  ${(t.clients||[]).map(n=>`<option value="${a(n.name)}"></option>`).join("")}
                </datalist>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebTotalRevenue" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Total Revenue (₹):</label>
                <input type="number" step="0.01" id="ebTotalRevenue" class="input" placeholder="0" value="${e.totalRevenue!==""&&e.totalRevenue!==null&&e.totalRevenue!==void 0?a(String(e.totalRevenue)):""}" style="font-size:12.5px;font-weight:700;text-align:right;">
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
                ${e.rows.map((n,l)=>`
                  <tr class="eb-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${l+1}</td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="date" class="input eb-r-date" value="${a(n.date||"")}" style="padding:5px 6px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-vendor" placeholder="Vendor name..." value="${a(n.vendorName||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-billno" placeholder="Bill no..." value="${a(n.billNo||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="number" step="0.01" class="input eb-r-amount" placeholder="0" value="${n.amount!==""&&n.amount!=null?a(String(n.amount)):""}" style="padding:5px 7px;font-size:12px;text-align:right;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-part" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${n.particulars?"":"selected"}>— Select Activity —</option>
                        ${["SEO Optimization","Creators & Reels","Makeup","Collaboration"].map(u=>`
                          <option value="${a(u)}" ${n.particulars===u?"selected":""}>${a(u)}</option>
                        `).join("")}
                        ${n.particulars&&!["SEO Optimization","Creators & Reels","Makeup","Collaboration"].includes(n.particulars)?`
                          <option value="${a(n.particulars)}" selected>${a(n.particulars)}</option>
                        `:""}
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-orig" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${n.originalBillReceived?"":"selected"}>— Select —</option>
                        <option value="Yes" ${n.originalBillReceived==="Yes"?"selected":""}>Yes</option>
                        <option value="No" ${n.originalBillReceived==="No"?"selected":""}>No</option>
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-remarks" placeholder="Remarks..." value="${a(n.remarks||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small eb-remove-row-btn" data-idx="${l}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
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
                  Total Expense: <span id="ebLiveTotal" style="color:var(--accent);margin-left:6px;">${S(f)}</span>
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--text-1);">
                  Net Revenue: <span id="ebLiveNetRevenue" style="color:${d>=0?"#10b981":"#ef4444"};margin-left:6px;">${S(d)}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Description & Attachment Vendor Bill Section -->
          <div style="margin-top:16px;padding:14px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
            <div style="margin-bottom:14px;">
              <label for="ebDescription" style="font-size:12.5px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Description:</label>
              <textarea id="ebDescription" class="input" rows="3" placeholder="Enter description or notes for this expense bill..." style="font-size:12.5px;resize:vertical;">${a(e.description||"")}</textarea>
            </div>
            ${Y({id:"eb-attachments-uploader",label:"Attachment Vendor Bills (Optional Files / Scans)",subtitle:"Upload vendor bill images or PDF scans for reference"})}
          </div>
        </div>
      </div>
    `,W("eb-attachments-uploader",{existing:Array.isArray(e.attachments)?e.attachments:[]}),i.querySelector("#ebBackBtn").onclick=()=>{t.view="list",t.editingBill=null,y()},i.querySelectorAll(".eb-r-amount").forEach(n=>{n.addEventListener("input",C)});const k=i.querySelector("#ebTotalRevenue");k&&k.addEventListener("input",C),i.querySelector("#ebAddRowBtn").onclick=()=>{R(),e.attachments=T("eb-attachments-uploader"),e.rows.push({srNo:e.rows.length+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}),y()},i.querySelectorAll(".eb-remove-row-btn").forEach(n=>{n.onclick=l=>{l.preventDefault(),l.stopPropagation(),R(),e.attachments=T("eb-attachments-uploader");const u=parseInt(n.dataset.idx,10);e.rows.length<=1?e.rows=L(1):!isNaN(u)&&u>=0&&u<e.rows.length&&e.rows.splice(u,1),y()}});const v=async()=>{R(),e.attachments=T("eb-attachments-uploader");const n=i.querySelector("#ebSaveBtn"),l=n.textContent;n.disabled=!0,n.textContent="Saving…";try{const u={sheetDate:e.sheetDate,clientId:e.clientId,clientName:e.clientName,totalRevenue:e.totalRevenue,rows:e.rows,description:e.description,attachments:e.attachments};let w;return e._id?(w=await X(`/expense-bills/${e._id}`,u),$("Expense bill sheet updated! ✓")):(w=await K("/expense-bills",u),e._id=w._id,$("Expense bill sheet saved! ✓")),_("/expense-bills").then(A=>{Array.isArray(A)&&(t.bills=A)}).catch(()=>{}),w}catch(u){return $("Failed to save: "+u.message,!0),null}finally{n.disabled=!1,n.textContent=l}};i.querySelector("#ebSaveBtn").onclick=v,i.querySelector("#ebPdfEditorBtn").onclick=async n=>{R(),await O(e,n.currentTarget)},i.querySelector("#ebPrintEditorBtn").onclick=async()=>{R(),await M(e)}}function y(){t.view==="editor"?z():g()}await c()}export{Q as i};
