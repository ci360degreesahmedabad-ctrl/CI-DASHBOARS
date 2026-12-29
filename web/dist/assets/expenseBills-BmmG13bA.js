import{c as T,k as y,e as l,g as $,j as I,l as X,x as K,y as Z,z as L,m as J}from"./api-Dmem12zc.js";import{P as G}from"./proposalLogo-CEzMQcIk.js";const M={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"};function U(i,o){return o&&window[o]?Promise.resolve(window[o]):new Promise((c,x)=>{const h=document.querySelector(`script[src="${i}"]`);if(h){if(o&&window[o])return c(window[o]);h.addEventListener("load",()=>c(o?window[o]:!0)),h.addEventListener("error",()=>x(new Error("Failed to load "+i)));return}const b=document.createElement("script");b.src=i,b.async=!0,b.onload=()=>c(o?window[o]:!0),b.onerror=()=>x(new Error("Failed to load "+i)),document.head.appendChild(b)})}async function Y(){return G}function j(i=7){return Array.from({length:i},(o,c)=>({srNo:c+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}))}function P(i){if(!i)return"";const o=String(i).trim(),c=o.match(/^(\d{4})-(\d{2})-(\d{2})$/);return c?`${c[3]}-${c[2]}-${c[1]}`:o}function C(i){return i===""||i===null||i===void 0||isNaN(Number(i))?"":"₹ "+Number(i).toLocaleString("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2})}function W(i,o){const c=Array.isArray(i.rows)?i.rows:[],x=Math.max(1,c.length),h=[];for(let m=0;m<x;m++){const g=c[m]||{};h.push({srNo:m+1,date:P(g.date||""),vendorName:g.vendorName||"",billNo:g.billNo||"",amount:C(g.amount),particulars:g.particulars||"",originalBillReceived:g.originalBillReceived||"",remarks:g.remarks||""})}const b=c.reduce((m,g)=>m+(g.amount!==""&&g.amount!=null&&!isNaN(Number(g.amount))?Number(g.amount):0),0);return`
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
            <img src="${o}" alt="CI 360" style="width:44px;height:44px;object-fit:contain;display:block;margin:0 auto 3px;" />
            <div style="font-size:11px;font-weight:800;color:#0369a1;letter-spacing:0.3px;">CI <span style="color:#06b6d4;">360°</span></div>
          </td>
          <td colspan="4" style="border:1.2px solid #1f2937;padding:10px 10px;text-align:center;vertical-align:middle;background:#ffffff !important;">
            <div style="font-size:18px;font-weight:800;letter-spacing:0.8px;color:#111827;text-transform:uppercase;">
              EXPENSES AGAINST REVENUE BILL
            </div>
            ${i.clientName?`<div style="font-size:12.5px;font-weight:700;color:#1f2937;margin-top:4px;">Client: ${l(i.clientName)}</div>`:""}
          </td>
          <td colspan="3" style="border:1.2px solid #1f2937;padding:8px 12px;text-align:left;vertical-align:middle;background:#ffffff !important;font-size:12px;font-weight:700;color:#111827;line-height:1.55;">
            <div>Date: <span style="font-weight:600;margin-left:6px;">${l(P(i.sheetDate||""))}</span></div>
            ${i.totalRevenue?`<div>Total Revenue: <span style="font-weight:700;margin-left:4px;">${l(C(i.totalRevenue))}</span></div>`:""}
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
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${l(m.date)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${l(m.vendorName)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;word-break:break-word;">${l(m.billNo)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:right;color:#111827;background:#ffffff !important;font-weight:600;">${l(m.amount)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${l(m.particulars)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;font-weight:600;">${l(m.originalBillReceived)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${l(m.remarks)}</td>
          </tr>
        `).join("")}

        <!-- Light Grey Divider / Total Bar -->
        <tr class="eb-pdf-total-row" style="background:#d1d5db;height:24px;">
          <td colspan="4" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${b>0?"Total Expense :":""}
          </td>
          <td style="border:1px solid #1f2937;padding:4px 8px;font-size:12px;font-weight:800;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${b>0?l(C(b)):""}
          </td>
          <td colspan="3" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${i.totalRevenue!==""&&i.totalRevenue!==null&&i.totalRevenue!==void 0&&Number(i.totalRevenue)>0?`Total Revenue: ${l(C(i.totalRevenue))} &nbsp;|&nbsp; Net Revenue: ${l(C(Number(i.totalRevenue)-b))}`:""}
          </td>
        </tr>
      </table>

      ${i.description?`
        <div style="margin-top:10px;font-size:12px;color:#111827;white-space:pre-wrap;">
          <strong>Description:</strong> ${l(i.description)}
        </div>
      `:""}
      <div style="margin-top:8px;font-size:13px;font-weight:600;color:#111827;">
        Attachment Vendor Bill
      </div>
    </div>
  `}async function H(i,o){const c=o?o.textContent:"";o&&(o.disabled=!0,o.textContent="Generating PDF…");const x=document.createElement("div");x.style.cssText="position:fixed;top:-99999px;left:-99999px;width:1050px;background:#ffffff;z-index:-1;",document.body.appendChild(x);try{const[h,b,m]=await Promise.all([U(M.html2canvas,"html2canvas"),U(M.jspdf,"jspdf"),Y()]),{jsPDF:g}=b||window.jspdf;x.innerHTML=W(i,m);const A=x.querySelector(".eb-pdf-sheet"),q=A.querySelectorAll("img");await Promise.all(Array.from(q).map(R=>R.complete?Promise.resolve():new Promise(E=>{R.onload=E,R.onerror=E})));const D=await h(A,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),w=D.toDataURL("image/png"),e=new g({unit:"mm",format:"a4",orientation:"landscape"}),f=e.internal.pageSize.getWidth(),p=e.internal.pageSize.getHeight(),r=8,S=f-r*2,v=p-r*2;let n=S,d=D.height*n/D.width;d>v&&(d=v,n=D.width*d/D.height);const u=(f-n)/2,N=(p-d)/2;e.addImage(w,"PNG",u,N,n,d);const z=(i.sheetDate||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");e.save(`Expenses_Against_Revenue_Bill_${z}.pdf`),y("PDF downloaded successfully! 📄")}catch(h){console.error("Expense Bill PDF Error:",h),y("Failed to generate PDF: "+h.message,!0)}finally{x.remove(),o&&(o.disabled=!1,o.textContent=c)}}async function V(i){const o=await Y(),c=W(i,o),x=window.open("","_blank","width=1150,height=780");if(!x){y("Popup blocked. Please allow popups to print.",!0);return}x.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Expenses Against Revenue Bill - ${l(P(i.sheetDate||""))}</title>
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
  `),x.document.close()}async function te(i){if(!i)return;const o={bills:[],clients:[],loading:!0,view:"list",editingBill:null,search:"",clientFilter:"all",monthFilter:"all"};async function c(){o.loading=!0,w();try{const[e,f]=await Promise.all([T("/expense-bills"),T("/clients").catch(()=>[])]);o.bills=Array.isArray(e)?e:[],o.clients=Array.isArray(f)?f:[]}catch(e){y("Failed to load expense bills: "+e.message,!0),o.bills=[]}finally{o.loading=!1,w()}}function x(){o.editingBill={_id:null,sheetDate:new Date().toISOString().slice(0,10),clientId:null,clientName:"",totalRevenue:"",rows:j(7),description:"",attachments:[]},o.view="editor",w()}function h(e){const f=Array.isArray(e.rows)&&e.rows.length>0?e.rows.map((p,r)=>({srNo:r+1,date:p.date||"",vendorName:p.vendorName||"",billNo:p.billNo||"",amount:p.amount!==null&&p.amount!==void 0?p.amount:"",particulars:p.particulars||"",originalBillReceived:p.originalBillReceived||"",remarks:p.remarks||""})):j(7);o.editingBill={_id:e._id,sheetDate:e.sheetDate||"",clientId:e.clientId||null,clientName:e.clientName||"",totalRevenue:e.totalRevenue!==null&&e.totalRevenue!==void 0&&e.totalRevenue!==0?e.totalRevenue:(e.totalRevenue===0,""),rows:f,description:e.description||"",attachments:Array.isArray(e.attachments)?[...e.attachments]:[]},o.view="editor",w()}function b(e){const p=(e.sheetDate||(e.createdAt?new Date(e.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return p?p[1]:""}function m(e){if(!e)return"";const[f,p]=e.split("-"),r=new Date(Number(f),Number(p)-1,1);return isNaN(r.getTime())?e:r.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function g(){const e=o.search.toLowerCase().trim(),f=Array.from(new Set(o.bills.map(t=>(t.clientName||"").trim()).filter(Boolean))).sort((t,a)=>t.localeCompare(a)),p=Array.from(new Set(o.bills.map(b).filter(Boolean))).sort((t,a)=>a.localeCompare(t)),r=o.bills.filter(t=>{if(o.clientFilter!=="all"){const s=(t.clientName||"").trim();if(o.clientFilter==="__unassigned__"){if(s)return!1}else if(s.toLowerCase()!==o.clientFilter.toLowerCase())return!1}return o.monthFilter!=="all"&&b(t)!==o.monthFilter?!1:e?[t.clientName,t.sheetDate,t.totalRevenue,...Array.isArray(t.rows)?t.rows.flatMap(s=>[s.vendorName,s.billNo,s.particulars,s.remarks]):[]].filter(Boolean).join(" ").toLowerCase().includes(e):!0}).sort((t,a)=>{const s=(t.clientName||"zzzz").trim().toLowerCase(),k=(a.clientName||"zzzz").trim().toLowerCase();if(s!==k)return s.localeCompare(k);const _=t.sheetDate||(t.createdAt?new Date(t.createdAt).toISOString().slice(0,10):"");return(a.sheetDate||(a.createdAt?new Date(a.createdAt).toISOString().slice(0,10):"")).localeCompare(_)}),S=r.length,v=r.reduce((t,a)=>t+(Number(a.totalAmount)||0),0),n=r.reduce((t,a)=>t+(Number(a.totalRevenue)||0),0);r.reduce((t,a)=>{const s=(a.rows||[]).filter(k=>k.vendorName||k.billNo||k.amount||k.particulars).length;return t+s},0),i.innerHTML=`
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
              <option value="all" ${o.monthFilter==="all"?"selected":""}>All Months</option>
              ${p.map(t=>`<option value="${l(t)}" ${o.monthFilter===t?"selected":""}>${l(m(t))}</option>`).join("")}
            </select>
            <select id="ebClientFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${o.clientFilter==="all"?"selected":""}>All Clients</option>
              ${f.map(t=>`<option value="${l(t)}" ${o.clientFilter===t?"selected":""}>${l(t)}</option>`).join("")}
              ${o.bills.some(t=>!(t.clientName||"").trim())?`<option value="__unassigned__" ${o.clientFilter==="__unassigned__"?"selected":""}>Unassigned Client</option>`:""}
            </select>
            <input type="text" id="ebSearchInput" class="input" placeholder="🔍 Search client, vendor, bill no..." value="${l(o.search)}" style="width:230px;font-size:12.5px;">
            ${r.length>0?'<button type="button" id="ebDuplicateAllBtn" class="btn ghost" title="Duplicate all displayed records">📋 Duplicate All</button>':""}
            <button type="button" id="ebNewBtn" class="btn primary">+ New Expense Bill Sheet</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Saved Sheets</div>
            <div class="kpi-value">${S}</div>
            <div class="kpi-sub">Sorted client-wise</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-value" style="color:#10b981;">${$(n)}</div>
            <div class="kpi-sub">Across displayed client bills</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Billed Expenses</div>
            <div class="kpi-value">${$(v)}</div>
            <div class="kpi-sub">Across displayed sheets</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Revenue</div>
            <div class="kpi-value" style="color:${n-v>=0?"#10b981":"#ef4444"};">${$(n-v)}</div>
            <div class="kpi-sub">Total Revenue − Total Expense</div>
          </div>
        </div>

        ${o.loading?'<div class="empty">Loading expense bill sheets…</div>':r.length===0?`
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
                ${r.map(t=>{const a=(t.rows||[]).filter(B=>B.vendorName||B.billNo||B.amount||B.particulars),s=a.map(B=>B.vendorName).filter(Boolean).slice(0,3).join(", ")||"Empty draft",k=Number(t.totalRevenue)||0,_=Number(t.totalAmount)||0,F=k-_;return`
                    <tr>
                      <td style="font-weight:800;color:var(--text-1);">${l(t.clientName||"— Unassigned —")}</td>
                      <td style="font-weight:800;color:#10b981;white-space:nowrap;">${$(k)}</td>
                      <td style="font-weight:800;color:var(--accent);white-space:nowrap;">${$(_)}</td>
                      <td style="font-weight:800;color:${F>=0?"#10b981":"#ef4444"};white-space:nowrap;">${$(F)}</td>
                      <td style="font-weight:600;white-space:nowrap;">${l(P(t.sheetDate)||"—")}</td>
                      <td>
                        <div style="font-weight:600;color:var(--text-1);">${l(s)}${a.length>3?` +${a.length-3} more`:""}</div>
                        <div style="font-size:11.5px;color:var(--text-3);">${a.length} item${a.length===1?"":"s"}</div>
                      </td>
                      <td style="font-size:11.5px;color:var(--text-3);white-space:nowrap;">${t.updatedAt?new Date(t.updatedAt).toLocaleDateString("en-IN"):"—"}</td>
                      <td style="text-align:right;white-space:nowrap;">
                        <div style="display:inline-flex;gap:6px;">
                          <button type="button" class="btn small ghost eb-edit-btn" data-id="${t._id}">✏️ Edit</button>
                          <button type="button" class="btn small ghost eb-dup-btn" data-id="${t._id}" title="Duplicate this record">📋 Duplicate</button>
                          <button type="button" class="btn small primary eb-pdf-btn" data-id="${t._id}">📄 PDF</button>
                          <button type="button" class="btn small ghost eb-print-btn" data-id="${t._id}" title="Print">🖨️</button>
                          <button type="button" class="btn small danger eb-del-btn" data-id="${t._id}" title="Delete">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;const d=i.querySelector("#ebMonthFilter");d&&(d.onchange=t=>{o.monthFilter=t.target.value,w()});const u=i.querySelector("#ebClientFilter");u&&(u.onchange=t=>{o.clientFilter=t.target.value,w()});const N=i.querySelector("#ebSearchInput");N&&(N.oninput=t=>{o.search=t.target.value;const a=t.target.selectionStart;w();const s=i.querySelector("#ebSearchInput");if(s){s.focus();try{s.setSelectionRange(a,a)}catch{}}});function z(t){return{sheetDate:t.sheetDate||"",clientId:t.clientId||null,clientName:t.clientName||"",totalRevenue:Number(t.totalRevenue)||0,rows:(t.rows||[]).map((a,s)=>({srNo:s+1,date:a.date||"",vendorName:a.vendorName||"",billNo:a.billNo||"",amount:a.amount!==""&&a.amount!==null&&a.amount!==void 0&&!isNaN(Number(a.amount))?Number(a.amount):null,particulars:a.particulars||"",originalBillReceived:a.originalBillReceived||"",remarks:a.remarks||""})),description:t.description||"",attachmentNote:t.attachmentNote!==void 0?t.attachmentNote:"Attachment Vendor Bill",attachments:Array.isArray(t.attachments)?t.attachments:[]}}const R=i.querySelector("#ebDuplicateAllBtn");R&&(R.onclick=async()=>{if(r.length&&confirm(`Duplicate all ${r.length} displayed Expense Against Revenue Bill record(s)?`))try{R.disabled=!0,R.textContent="Duplicating...";for(const t of r)await I("/expense-bills",z(t));y(`Duplicated ${r.length} record(s)`),await c()}catch(t){y("Duplicate all failed: "+t.message,!0),R.disabled=!1,R.textContent="📋 Duplicate All"}});const E=i.querySelector("#ebNewBtn"),O=i.querySelector("#ebEmptyNewBtn");E&&(E.onclick=x),O&&(O.onclick=x),i.querySelectorAll(".eb-edit-btn").forEach(t=>{t.onclick=()=>{const a=o.bills.find(s=>String(s._id)===String(t.dataset.id));a&&h(a)}}),i.querySelectorAll(".eb-dup-btn").forEach(t=>{t.onclick=async()=>{const a=o.bills.find(s=>String(s._id)===String(t.dataset.id));if(a)try{t.disabled=!0,await I("/expense-bills",z(a)),y("Record duplicated"),await c()}catch(s){y("Duplicate failed: "+s.message,!0),t.disabled=!1}}}),i.querySelectorAll(".eb-pdf-btn").forEach(t=>{t.onclick=()=>{const a=o.bills.find(s=>String(s._id)===String(t.dataset.id));a&&H(a,t)}}),i.querySelectorAll(".eb-print-btn").forEach(t=>{t.onclick=()=>{const a=o.bills.find(s=>String(s._id)===String(t.dataset.id));a&&V(a)}}),i.querySelectorAll(".eb-del-btn").forEach(t=>{t.onclick=async()=>{if(confirm("Are you sure you want to delete this Expense Against Revenue Bill sheet?"))try{await X(`/expense-bills/${t.dataset.id}`),y("Expense bill sheet deleted"),await c()}catch(a){y("Delete failed: "+a.message,!0)}}})}function A(){const e=o.editingBill;if(!e)return e;const f=i.querySelector("#ebSheetDate"),p=i.querySelector("#ebClientName"),r=i.querySelector("#ebTotalRevenue"),S=i.querySelector("#ebDescription");if(f&&(e.sheetDate=f.value),p){e.clientName=p.value;const n=(o.clients||[]).find(d=>(d.name||"").trim().toLowerCase()===(e.clientName||"").trim().toLowerCase());e.clientId=n?n._id:null}r&&(e.totalRevenue=r.value),S&&(e.description=S.value);const v=i.querySelectorAll(".eb-editor-row");return e.rows=Array.from(v).map((n,d)=>({srNo:d+1,date:n.querySelector(".eb-r-date")?.value||"",vendorName:n.querySelector(".eb-r-vendor")?.value||"",billNo:n.querySelector(".eb-r-billno")?.value||"",amount:n.querySelector(".eb-r-amount")?.value??"",particulars:n.querySelector(".eb-r-part")?.value||"",originalBillReceived:n.querySelector(".eb-r-orig")?.value||"",remarks:n.querySelector(".eb-r-remarks")?.value||""})),e}function q(){if(!o.editingBill)return;const f=i.querySelectorAll(".eb-r-amount");let p=0;f.forEach(u=>{const N=Number(u.value);!isNaN(N)&&u.value!==""&&(p+=N)});const r=i.querySelector("#ebTotalRevenue"),v=(r&&r.value!==""&&!isNaN(Number(r.value))?Number(r.value):0)-p,n=i.querySelector("#ebLiveTotal");n&&(n.textContent=$(p));const d=i.querySelector("#ebLiveNetRevenue");d&&(d.textContent=$(v),d.style.color=v>=0?"#10b981":"#ef4444")}function D(){const e=o.editingBill;if(!e)return;const f=(e.rows||[]).reduce((n,d)=>n+(d.amount!==""&&d.amount!=null&&!isNaN(Number(d.amount))?Number(d.amount):0),0),r=(e.totalRevenue!==""&&e.totalRevenue!==null&&e.totalRevenue!==void 0&&!isNaN(Number(e.totalRevenue))?Number(e.totalRevenue):0)-f;i.innerHTML=`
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
                <img src="${G}" alt="CI 360°" style="width:42px;height:42px;object-fit:contain;margin-bottom:3px;" />
                <span style="font-size:11.5px;font-weight:800;color:#0284c7;">CI <span style="color:#06b6d4;">360°</span></span>
              </div>
              <div style="padding:12px;display:flex;align-items:center;justify-content:center;border-right:1.5px solid var(--border-md);">
                <span style="font-size:17px;font-weight:800;letter-spacing:0.6px;color:var(--text-1);text-transform:uppercase;">
                  EXPENSES AGAINST REVENUE BILL
                </span>
              </div>
              <div style="padding:10px 14px;display:flex;align-items:center;gap:8px;">
                <label for="ebSheetDate" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Date:</label>
                <input type="date" id="ebSheetDate" class="input" value="${l(e.sheetDate||"")}" style="padding:5px 8px;font-size:12.5px;">
              </div>
            </div>

            <!-- Client Name & Total Revenue Bar -->
            <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;padding:12px 16px;border-bottom:1.5px solid var(--border-md);background:var(--bg-card);">
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebClientName" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Client Name:</label>
                <input type="text" id="ebClientName" list="ebClientsDatalist" class="input" placeholder="Select or type client name..." value="${l(e.clientName||"")}" style="font-size:12.5px;font-weight:600;">
                <datalist id="ebClientsDatalist">
                  ${(o.clients||[]).map(n=>`<option value="${l(n.name)}"></option>`).join("")}
                </datalist>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebTotalRevenue" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Total Revenue (₹):</label>
                <input type="number" step="0.01" id="ebTotalRevenue" class="input" placeholder="0" value="${e.totalRevenue!==""&&e.totalRevenue!==null&&e.totalRevenue!==void 0?l(String(e.totalRevenue)):""}" style="font-size:12.5px;font-weight:700;text-align:right;">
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
                ${e.rows.map((n,d)=>`
                  <tr class="eb-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${d+1}</td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="date" class="input eb-r-date" value="${l(n.date||"")}" style="padding:5px 6px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-vendor" placeholder="Vendor name..." value="${l(n.vendorName||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-billno" placeholder="Bill no..." value="${l(n.billNo||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="number" step="0.01" class="input eb-r-amount" placeholder="0" value="${n.amount!==""&&n.amount!=null?l(String(n.amount)):""}" style="padding:5px 7px;font-size:12px;text-align:right;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-part" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${n.particulars?"":"selected"}>— Select Activity —</option>
                        ${["SEO Optimization","Creators & Reels","Makeup","Collaboration"].map(u=>`
                          <option value="${l(u)}" ${n.particulars===u?"selected":""}>${l(u)}</option>
                        `).join("")}
                        ${n.particulars&&!["SEO Optimization","Creators & Reels","Makeup","Collaboration"].includes(n.particulars)?`
                          <option value="${l(n.particulars)}" selected>${l(n.particulars)}</option>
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
                      <input type="text" class="input eb-r-remarks" placeholder="Remarks..." value="${l(n.remarks||"")}" style="padding:5px 7px;font-size:12px;">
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
                  Total Expense: <span id="ebLiveTotal" style="color:var(--accent);margin-left:6px;">${$(f)}</span>
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--text-1);">
                  Net Revenue: <span id="ebLiveNetRevenue" style="color:${r>=0?"#10b981":"#ef4444"};margin-left:6px;">${$(r)}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Description & Attachment Vendor Bill Section -->
          <div style="margin-top:16px;padding:14px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
            <div style="margin-bottom:14px;">
              <label for="ebDescription" style="font-size:12.5px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Description:</label>
              <textarea id="ebDescription" class="input" rows="3" placeholder="Enter description or notes for this expense bill..." style="font-size:12.5px;resize:vertical;">${l(e.description||"")}</textarea>
            </div>
            ${K({id:"eb-attachments-uploader",label:"Attachment Vendor Bills (Optional Files / Scans)",subtitle:"Upload vendor bill images or PDF scans for reference"})}
          </div>
        </div>
      </div>
    `,Z("eb-attachments-uploader",{existing:Array.isArray(e.attachments)?e.attachments:[]}),i.querySelector("#ebBackBtn").onclick=()=>{o.view="list",o.editingBill=null,w()},i.querySelectorAll(".eb-r-amount").forEach(n=>{n.addEventListener("input",q)});const S=i.querySelector("#ebTotalRevenue");S&&S.addEventListener("input",q),i.querySelector("#ebAddRowBtn").onclick=()=>{A(),e.attachments=L("eb-attachments-uploader"),e.rows.push({srNo:e.rows.length+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}),w()},i.querySelectorAll(".eb-remove-row-btn").forEach(n=>{n.onclick=d=>{d.preventDefault(),d.stopPropagation(),A(),e.attachments=L("eb-attachments-uploader");const u=parseInt(n.dataset.idx,10);e.rows.length<=1?e.rows=j(1):!isNaN(u)&&u>=0&&u<e.rows.length&&e.rows.splice(u,1),w()}});const v=async()=>{A(),e.attachments=L("eb-attachments-uploader");const n=i.querySelector("#ebSaveBtn"),d=n.textContent;n.disabled=!0,n.textContent="Saving…";try{const u={sheetDate:e.sheetDate,clientId:e.clientId,clientName:e.clientName,totalRevenue:e.totalRevenue,rows:e.rows,description:e.description,attachments:e.attachments};let N;return e._id?(N=await J(`/expense-bills/${e._id}`,u),y("Expense bill sheet updated! ✓")):(N=await I("/expense-bills",u),e._id=N._id,y("Expense bill sheet saved! ✓")),T("/expense-bills").then(z=>{Array.isArray(z)&&(o.bills=z)}).catch(()=>{}),N}catch(u){return y("Failed to save: "+u.message,!0),null}finally{n.disabled=!1,n.textContent=d}};i.querySelector("#ebSaveBtn").onclick=v,i.querySelector("#ebPdfEditorBtn").onclick=async n=>{A(),await H(e,n.currentTarget)},i.querySelector("#ebPrintEditorBtn").onclick=async()=>{A(),await V(e)}}function w(){o.view==="editor"?D():g()}await c()}export{te as i};
