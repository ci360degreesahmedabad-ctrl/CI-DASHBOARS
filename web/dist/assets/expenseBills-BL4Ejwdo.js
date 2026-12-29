import{c as L,k as w,e as r,g as $,l as ee,p as te,j as T,m as V,x as ie,y as ne,z as j}from"./api-Dmem12zc.js";import{P as K}from"./proposalLogo-CEzMQcIk.js";const G={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"};function Y(i,n){return n&&window[n]?Promise.resolve(window[n]):new Promise((c,x)=>{const v=document.querySelector(`script[src="${i}"]`);if(v){if(n&&window[n])return c(window[n]);v.addEventListener("load",()=>c(n?window[n]:!0)),v.addEventListener("error",()=>x(new Error("Failed to load "+i)));return}const b=document.createElement("script");b.src=i,b.async=!0,b.onload=()=>c(n?window[n]:!0),b.onerror=()=>x(new Error("Failed to load "+i)),document.head.appendChild(b)})}async function Z(){return K}function M(i=7){return Array.from({length:i},(n,c)=>({srNo:c+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}))}function F(i){if(!i)return"";const n=String(i).trim(),c=n.match(/^(\d{4})-(\d{2})-(\d{2})$/);return c?`${c[3]}-${c[2]}-${c[1]}`:n}function _(i){return i===""||i===null||i===void 0||isNaN(Number(i))?"":"₹ "+Number(i).toLocaleString("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2})}function J(i,n){const c=Array.isArray(i.rows)?i.rows:[],x=Math.max(1,c.length),v=[];for(let m=0;m<x;m++){const g=c[m]||{};v.push({srNo:m+1,date:F(g.date||""),vendorName:g.vendorName||"",billNo:g.billNo||"",amount:_(g.amount),particulars:g.particulars||"",originalBillReceived:g.originalBillReceived||"",remarks:g.remarks||""})}const b=c.reduce((m,g)=>m+(g.amount!==""&&g.amount!=null&&!isNaN(Number(g.amount))?Number(g.amount):0),0);return`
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
            <img src="${n}" alt="CI 360" style="width:44px;height:44px;object-fit:contain;display:block;margin:0 auto 3px;" />
            <div style="font-size:11px;font-weight:800;color:#0369a1;letter-spacing:0.3px;">CI <span style="color:#06b6d4;">360°</span></div>
          </td>
          <td colspan="4" style="border:1.2px solid #1f2937;padding:10px 10px;text-align:center;vertical-align:middle;background:#ffffff !important;">
            <div style="font-size:18px;font-weight:800;letter-spacing:0.8px;color:#111827;text-transform:uppercase;">
              EXPENSES AGAINST REVENUE BILL
            </div>
            ${i.clientName?`<div style="font-size:12.5px;font-weight:700;color:#1f2937;margin-top:4px;">Client: ${r(i.clientName)}</div>`:""}
          </td>
          <td colspan="3" style="border:1.2px solid #1f2937;padding:8px 12px;text-align:left;vertical-align:middle;background:#ffffff !important;font-size:12px;font-weight:700;color:#111827;line-height:1.55;">
            <div>Date: <span style="font-weight:600;margin-left:6px;">${r(F(i.sheetDate||""))}</span></div>
            ${i.totalRevenue?`<div>Total Revenue: <span style="font-weight:700;margin-left:4px;">${r(_(i.totalRevenue))}</span></div>`:""}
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
        ${v.map(m=>`
          <tr style="height:34px;background:#ffffff;">
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${m.srNo}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${r(m.date)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${r(m.vendorName)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;word-break:break-word;">${r(m.billNo)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:right;color:#111827;background:#ffffff !important;font-weight:600;">${r(m.amount)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${r(m.particulars)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;font-weight:600;">${r(m.originalBillReceived)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${r(m.remarks)}</td>
          </tr>
        `).join("")}

        <!-- Light Grey Divider / Total Bar -->
        <tr class="eb-pdf-total-row" style="background:#d1d5db;height:24px;">
          <td colspan="4" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${b>0?"Total Expense :":""}
          </td>
          <td style="border:1px solid #1f2937;padding:4px 8px;font-size:12px;font-weight:800;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${b>0?r(_(b)):""}
          </td>
          <td colspan="3" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${i.totalRevenue!==""&&i.totalRevenue!==null&&i.totalRevenue!==void 0&&Number(i.totalRevenue)>0?`Total Revenue: ${r(_(i.totalRevenue))} &nbsp;|&nbsp; Net Revenue: ${r(_(Number(i.totalRevenue)-b))}`:""}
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
  `}async function W(i,n){const c=n?n.textContent:"";n&&(n.disabled=!0,n.textContent="Generating PDF…");const x=document.createElement("div");x.style.cssText="position:fixed;top:-99999px;left:-99999px;width:1050px;background:#ffffff;z-index:-1;",document.body.appendChild(x);try{const[v,b,m]=await Promise.all([Y(G.html2canvas,"html2canvas"),Y(G.jspdf,"jspdf"),Z()]),{jsPDF:g}=b||window.jspdf;x.innerHTML=J(i,m);const A=x.querySelector(".eb-pdf-sheet"),I=A.querySelectorAll("img");await Promise.all(Array.from(I).map(E=>E.complete?Promise.resolve():new Promise(q=>{E.onload=q,E.onerror=q})));const z=await v(A,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),N=z.toDataURL("image/png"),t=new g({unit:"mm",format:"a4",orientation:"landscape"}),f=t.internal.pageSize.getWidth(),p=t.internal.pageSize.getHeight(),s=8,k=f-s*2,y=p-s*2;let a=k,d=z.height*a/z.width;d>y&&(d=y,a=z.width*d/z.height);const u=(f-a)/2,S=(p-d)/2;t.addImage(N,"PNG",u,S,a,d);const B=(i.sheetDate||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");t.save(`Expenses_Against_Revenue_Bill_${B}.pdf`),w("PDF downloaded successfully! 📄")}catch(v){console.error("Expense Bill PDF Error:",v),w("Failed to generate PDF: "+v.message,!0)}finally{x.remove(),n&&(n.disabled=!1,n.textContent=c)}}async function X(i){const n=await Z(),c=J(i,n),x=window.open("","_blank","width=1150,height=780");if(!x){w("Popup blocked. Please allow popups to print.",!0);return}x.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Expenses Against Revenue Bill - ${r(F(i.sheetDate||""))}</title>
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
  `),x.document.close()}async function le(i){if(!i)return;const n={bills:[],clients:[],loading:!0,view:"list",editingBill:null,search:"",clientFilter:"all",monthFilter:"all"};async function c(){n.loading=!0,N();try{const[t,f]=await Promise.all([L("/expense-bills"),L("/clients").catch(()=>[])]);n.bills=Array.isArray(t)?t:[],n.clients=Array.isArray(f)?f:[]}catch(t){w("Failed to load expense bills: "+t.message,!0),n.bills=[]}finally{n.loading=!1,N()}}function x(){n.editingBill={_id:null,sheetDate:new Date().toISOString().slice(0,10),clientId:null,clientName:"",totalRevenue:"",rows:M(7),description:"",attachments:[]},n.view="editor",N()}function v(t){const f=Array.isArray(t.rows)&&t.rows.length>0?t.rows.map((p,s)=>({srNo:s+1,date:p.date||"",vendorName:p.vendorName||"",billNo:p.billNo||"",amount:p.amount!==null&&p.amount!==void 0?p.amount:"",particulars:p.particulars||"",originalBillReceived:p.originalBillReceived||"",remarks:p.remarks||""})):M(7);n.editingBill={_id:t._id,sheetDate:t.sheetDate||"",clientId:t.clientId||null,clientName:t.clientName||"",totalRevenue:t.totalRevenue!==null&&t.totalRevenue!==void 0&&t.totalRevenue!==0?t.totalRevenue:(t.totalRevenue===0,""),rows:f,description:t.description||"",attachments:Array.isArray(t.attachments)?[...t.attachments]:[]},n.view="editor",N()}function b(t){const p=(t.sheetDate||(t.createdAt?new Date(t.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return p?p[1]:""}function m(t){if(!t)return"";const[f,p]=t.split("-"),s=new Date(Number(f),Number(p)-1,1);return isNaN(s.getTime())?t:s.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function g(){const t=n.search.toLowerCase().trim(),f=Array.from(new Set(n.bills.map(e=>(e.clientName||"").trim()).filter(Boolean))).sort((e,o)=>e.localeCompare(o)),p=Array.from(new Set(n.bills.map(b).filter(Boolean))).sort((e,o)=>o.localeCompare(e)),s=n.bills.filter(e=>{if(n.clientFilter!=="all"){const l=(e.clientName||"").trim();if(n.clientFilter==="__unassigned__"){if(l)return!1}else if(l.toLowerCase()!==n.clientFilter.toLowerCase())return!1}return n.monthFilter!=="all"&&b(e)!==n.monthFilter?!1:t?[e.clientName,e.sheetDate,e.totalRevenue,...Array.isArray(e.rows)?e.rows.flatMap(l=>[l.vendorName,l.billNo,l.particulars,l.remarks]):[]].filter(Boolean).join(" ").toLowerCase().includes(t):!0}).sort((e,o)=>{const l=(e.clientName||"zzzz").trim().toLowerCase(),h=(o.clientName||"zzzz").trim().toLowerCase();if(l!==h)return l.localeCompare(h);const C=e.sheetDate||(e.createdAt?new Date(e.createdAt).toISOString().slice(0,10):"");return(o.sheetDate||(o.createdAt?new Date(o.createdAt).toISOString().slice(0,10):"")).localeCompare(C)}),k=s.length,y=s.reduce((e,o)=>e+(Number(o.totalAmount)||0),0),a=s.reduce((e,o)=>e+(Number(o.totalRevenue)||0),0);s.reduce((e,o)=>{const l=(o.rows||[]).filter(h=>h.vendorName||h.billNo||h.amount||h.particulars).length;return e+l},0),i.innerHTML=`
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
              <option value="all" ${n.monthFilter==="all"?"selected":""}>All Months</option>
              ${p.map(e=>`<option value="${r(e)}" ${n.monthFilter===e?"selected":""}>${r(m(e))}</option>`).join("")}
            </select>
            <select id="ebClientFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${n.clientFilter==="all"?"selected":""}>All Clients</option>
              ${f.map(e=>`<option value="${r(e)}" ${n.clientFilter===e?"selected":""}>${r(e)}</option>`).join("")}
              ${n.bills.some(e=>!(e.clientName||"").trim())?`<option value="__unassigned__" ${n.clientFilter==="__unassigned__"?"selected":""}>Unassigned Client</option>`:""}
            </select>
            <input type="text" id="ebSearchInput" class="input" placeholder="🔍 Search client, vendor, bill no..." value="${r(n.search)}" style="width:230px;font-size:12.5px;">
            ${s.length>0?'<button type="button" id="ebDuplicateAllBtn" class="btn ghost" title="Duplicate all displayed records">📋 Duplicate All</button>':""}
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
            <div class="kpi-value" style="color:#10b981;">${$(a)}</div>
            <div class="kpi-sub">Across displayed client bills</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Billed Expenses</div>
            <div class="kpi-value">${$(y)}</div>
            <div class="kpi-sub">Across displayed sheets</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Revenue</div>
            <div class="kpi-value" style="color:${a-y>=0?"#10b981":"#ef4444"};">${$(a-y)}</div>
            <div class="kpi-sub">Total Revenue − Total Expense</div>
          </div>
        </div>

        ${n.loading?'<div class="empty">Loading expense bill sheets…</div>':s.length===0?`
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
                ${s.map(e=>{const o=(e.rows||[]).filter(R=>R.vendorName||R.billNo||R.amount||R.particulars),l=o.map(R=>R.vendorName).filter(Boolean).slice(0,3).join(", ")||"Empty draft",h=Number(e.totalRevenue)||0,C=Number(e.totalAmount)||0,D=h-C;return`
                    <tr>
                      <td style="font-weight:800;color:var(--text-1);">${r(e.clientName||"— Unassigned —")}</td>
                      <td style="font-weight:800;color:#10b981;white-space:nowrap;">${$(h)}</td>
                      <td style="font-weight:800;color:var(--accent);white-space:nowrap;">${$(C)}</td>
                      <td style="font-weight:800;color:${D>=0?"#10b981":"#ef4444"};white-space:nowrap;">${$(D)}</td>
                      <td style="font-weight:600;white-space:nowrap;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span>${r(F(e.sheetDate)||"—")}</span>
                          <button type="button" class="btn small ghost eb-edit-date-btn" data-id="${e._id}" title="Edit Sheet Date" style="padding:2px 6px;font-size:11px;">📅</button>
                        </div>
                      </td>
                      <td>
                        <div style="font-weight:600;color:var(--text-1);">${r(l)}${o.length>3?` +${o.length-3} more`:""}</div>
                        <div style="font-size:11.5px;color:var(--text-3);">${o.length} item${o.length===1?"":"s"}</div>
                      </td>
                      <td style="font-size:11.5px;color:var(--text-3);white-space:nowrap;">${e.updatedAt?new Date(e.updatedAt).toLocaleDateString("en-IN"):"—"}</td>
                      <td style="text-align:right;white-space:nowrap;">
                        <div style="display:inline-flex;gap:6px;">
                          <button type="button" class="btn small ghost eb-edit-btn" data-id="${e._id}">✏️ Edit</button>
                          <button type="button" class="btn small ghost eb-dup-btn" data-id="${e._id}" title="Duplicate this record">📋 Duplicate</button>
                          <button type="button" class="btn small primary eb-pdf-btn" data-id="${e._id}">📄 PDF</button>
                          <button type="button" class="btn small ghost eb-print-btn" data-id="${e._id}" title="Print">🖨️</button>
                          <button type="button" class="btn small danger eb-del-btn" data-id="${e._id}" title="Delete">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;const d=i.querySelector("#ebMonthFilter");d&&(d.onchange=e=>{n.monthFilter=e.target.value,N()});const u=i.querySelector("#ebClientFilter");u&&(u.onchange=e=>{n.clientFilter=e.target.value,N()});const S=i.querySelector("#ebSearchInput");S&&(S.oninput=e=>{n.search=e.target.value;const o=e.target.selectionStart;N();const l=i.querySelector("#ebSearchInput");if(l){l.focus();try{l.setSelectionRange(o,o)}catch{}}});function B(e,o){return{sheetDate:o!==void 0?o:e.sheetDate||"",clientId:e.clientId||null,clientName:e.clientName||"",totalRevenue:Number(e.totalRevenue)||0,rows:(e.rows||[]).map((l,h)=>({srNo:h+1,date:l.date||"",vendorName:l.vendorName||"",billNo:l.billNo||"",amount:l.amount!==""&&l.amount!==null&&l.amount!==void 0&&!isNaN(Number(l.amount))?Number(l.amount):null,particulars:l.particulars||"",originalBillReceived:l.originalBillReceived||"",remarks:l.remarks||""})),description:e.description||"",attachmentNote:e.attachmentNote!==void 0?e.attachmentNote:"Attachment Vendor Bill",attachments:Array.isArray(e.attachments)?e.attachments:[]}}function E({title:e,subtitle:o,initialDate:l,confirmLabel:h,onConfirm:C}){const D=te(`
        <div style="padding:6px 4px;max-width:400px;">
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--text-1);">${r(e)}</h3>
          ${o?`<p style="margin:0 0 14px;font-size:12.5px;color:var(--text-3);">${r(o)}</p>`:""}
          <div style="margin-bottom:16px;">
            <label for="ebModalSheetDate" style="display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px;">Sheet Date</label>
            <input type="date" id="ebModalSheetDate" class="input" value="${r(l||"")}" style="width:100%;">
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" id="ebDateCancelBtn" class="btn ghost">Cancel</button>
            <button type="button" id="ebDateConfirmBtn" class="btn primary">${r(h||"Save Date")}</button>
          </div>
        </div>
      `),R=D.querySelector("#ebDateCancelBtn"),P=D.querySelector("#ebDateConfirmBtn"),H=D.querySelector("#ebModalSheetDate");R&&(R.onclick=()=>D.remove()),P&&(P.onclick=async()=>{P.disabled=!0;try{await C(H?H.value:""),D.remove()}catch(Q){w(Q.message||"Action failed",!0),P.disabled=!1}})}const q=i.querySelector("#ebDuplicateAllBtn");q&&(q.onclick=()=>{if(!s.length)return;const e=new Date().toISOString().slice(0,10);E({title:`Duplicate All (${s.length} Record${s.length===1?"":"s"})`,subtitle:"Choose the Sheet Date for the duplicated Expense Against Revenue Bill records.",initialDate:e,confirmLabel:`📋 Duplicate All (${s.length})`,onConfirm:async o=>{for(const l of s)await T("/expense-bills",B(l,o||l.sheetDate||""));w(`Duplicated ${s.length} record(s)`),await c()}})});const O=i.querySelector("#ebNewBtn"),U=i.querySelector("#ebEmptyNewBtn");O&&(O.onclick=x),U&&(U.onclick=x),i.querySelectorAll(".eb-edit-date-btn").forEach(e=>{e.onclick=()=>{const o=n.bills.find(l=>String(l._id)===String(e.dataset.id));o&&E({title:"Edit Sheet Date",subtitle:`Client: ${o.clientName||"Unassigned"}`,initialDate:o.sheetDate||"",confirmLabel:"💾 Save Date",onConfirm:async l=>{await V(`/expense-bills/${o._id}`,{sheetDate:l}),w("Sheet date updated"),await c()}})}}),i.querySelectorAll(".eb-edit-btn").forEach(e=>{e.onclick=()=>{const o=n.bills.find(l=>String(l._id)===String(e.dataset.id));o&&v(o)}}),i.querySelectorAll(".eb-dup-btn").forEach(e=>{e.onclick=()=>{const o=n.bills.find(l=>String(l._id)===String(e.dataset.id));o&&E({title:"Duplicate Record",subtitle:`Client: ${o.clientName||"Unassigned"} — set the Sheet Date for the duplicate.`,initialDate:o.sheetDate||new Date().toISOString().slice(0,10),confirmLabel:"📋 Duplicate",onConfirm:async l=>{await T("/expense-bills",B(o,l||o.sheetDate||"")),w("Record duplicated"),await c()}})}}),i.querySelectorAll(".eb-pdf-btn").forEach(e=>{e.onclick=()=>{const o=n.bills.find(l=>String(l._id)===String(e.dataset.id));o&&W(o,e)}}),i.querySelectorAll(".eb-print-btn").forEach(e=>{e.onclick=()=>{const o=n.bills.find(l=>String(l._id)===String(e.dataset.id));o&&X(o)}}),i.querySelectorAll(".eb-del-btn").forEach(e=>{e.onclick=async()=>{if(confirm("Are you sure you want to delete this Expense Against Revenue Bill sheet?"))try{await ee(`/expense-bills/${e.dataset.id}`),w("Expense bill sheet deleted"),await c()}catch(o){w("Delete failed: "+o.message,!0)}}})}function A(){const t=n.editingBill;if(!t)return t;const f=i.querySelector("#ebSheetDate"),p=i.querySelector("#ebClientName"),s=i.querySelector("#ebTotalRevenue"),k=i.querySelector("#ebDescription");if(f&&(t.sheetDate=f.value),p){t.clientName=p.value;const a=(n.clients||[]).find(d=>(d.name||"").trim().toLowerCase()===(t.clientName||"").trim().toLowerCase());t.clientId=a?a._id:null}s&&(t.totalRevenue=s.value),k&&(t.description=k.value);const y=i.querySelectorAll(".eb-editor-row");return t.rows=Array.from(y).map((a,d)=>({srNo:d+1,date:a.querySelector(".eb-r-date")?.value||"",vendorName:a.querySelector(".eb-r-vendor")?.value||"",billNo:a.querySelector(".eb-r-billno")?.value||"",amount:a.querySelector(".eb-r-amount")?.value??"",particulars:a.querySelector(".eb-r-part")?.value||"",originalBillReceived:a.querySelector(".eb-r-orig")?.value||"",remarks:a.querySelector(".eb-r-remarks")?.value||""})),t}function I(){if(!n.editingBill)return;const f=i.querySelectorAll(".eb-r-amount");let p=0;f.forEach(u=>{const S=Number(u.value);!isNaN(S)&&u.value!==""&&(p+=S)});const s=i.querySelector("#ebTotalRevenue"),y=(s&&s.value!==""&&!isNaN(Number(s.value))?Number(s.value):0)-p,a=i.querySelector("#ebLiveTotal");a&&(a.textContent=$(p));const d=i.querySelector("#ebLiveNetRevenue");d&&(d.textContent=$(y),d.style.color=y>=0?"#10b981":"#ef4444")}function z(){const t=n.editingBill;if(!t)return;const f=(t.rows||[]).reduce((a,d)=>a+(d.amount!==""&&d.amount!=null&&!isNaN(Number(d.amount))?Number(d.amount):0),0),s=(t.totalRevenue!==""&&t.totalRevenue!==null&&t.totalRevenue!==void 0&&!isNaN(Number(t.totalRevenue))?Number(t.totalRevenue):0)-f;i.innerHTML=`
      <div class="eb-editor-wrap" style="max-width:1320px;margin:0 auto;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" id="ebBackBtn" class="btn ghost small">← Back to List</button>
            <h2 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">
              ${t._id?"Edit Expense Against Revenue Bill":"New Expense Against Revenue Bill"}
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
                <img src="${K}" alt="CI 360°" style="width:42px;height:42px;object-fit:contain;margin-bottom:3px;" />
                <span style="font-size:11.5px;font-weight:800;color:#0284c7;">CI <span style="color:#06b6d4;">360°</span></span>
              </div>
              <div style="padding:12px;display:flex;align-items:center;justify-content:center;border-right:1.5px solid var(--border-md);">
                <span style="font-size:17px;font-weight:800;letter-spacing:0.6px;color:var(--text-1);text-transform:uppercase;">
                  EXPENSES AGAINST REVENUE BILL
                </span>
              </div>
              <div style="padding:10px 14px;display:flex;align-items:center;gap:8px;">
                <label for="ebSheetDate" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Date:</label>
                <input type="date" id="ebSheetDate" class="input" value="${r(t.sheetDate||"")}" style="padding:5px 8px;font-size:12.5px;">
              </div>
            </div>

            <!-- Client Name & Total Revenue Bar -->
            <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;padding:12px 16px;border-bottom:1.5px solid var(--border-md);background:var(--bg-card);">
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebClientName" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Client Name:</label>
                <input type="text" id="ebClientName" list="ebClientsDatalist" class="input" placeholder="Select or type client name..." value="${r(t.clientName||"")}" style="font-size:12.5px;font-weight:600;">
                <datalist id="ebClientsDatalist">
                  ${(n.clients||[]).map(a=>`<option value="${r(a.name)}"></option>`).join("")}
                </datalist>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebTotalRevenue" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Total Revenue (₹):</label>
                <input type="number" step="0.01" id="ebTotalRevenue" class="input" placeholder="0" value="${t.totalRevenue!==""&&t.totalRevenue!==null&&t.totalRevenue!==void 0?r(String(t.totalRevenue)):""}" style="font-size:12.5px;font-weight:700;text-align:right;">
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
                ${t.rows.map((a,d)=>`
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
                        ${["SEO Optimization","Creators & Reels","Makeup","Collaboration"].map(u=>`
                          <option value="${r(u)}" ${a.particulars===u?"selected":""}>${r(u)}</option>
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
                  Total Expense: <span id="ebLiveTotal" style="color:var(--accent);margin-left:6px;">${$(f)}</span>
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--text-1);">
                  Net Revenue: <span id="ebLiveNetRevenue" style="color:${s>=0?"#10b981":"#ef4444"};margin-left:6px;">${$(s)}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Description & Attachment Vendor Bill Section -->
          <div style="margin-top:16px;padding:14px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
            <div style="margin-bottom:14px;">
              <label for="ebDescription" style="font-size:12.5px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Description:</label>
              <textarea id="ebDescription" class="input" rows="3" placeholder="Enter description or notes for this expense bill..." style="font-size:12.5px;resize:vertical;">${r(t.description||"")}</textarea>
            </div>
            ${ie({id:"eb-attachments-uploader",label:"Attachment Vendor Bills (Optional Files / Scans)",subtitle:"Upload vendor bill images or PDF scans for reference"})}
          </div>
        </div>
      </div>
    `,ne("eb-attachments-uploader",{existing:Array.isArray(t.attachments)?t.attachments:[]}),i.querySelector("#ebBackBtn").onclick=()=>{n.view="list",n.editingBill=null,N()},i.querySelectorAll(".eb-r-amount").forEach(a=>{a.addEventListener("input",I)});const k=i.querySelector("#ebTotalRevenue");k&&k.addEventListener("input",I),i.querySelector("#ebAddRowBtn").onclick=()=>{A(),t.attachments=j("eb-attachments-uploader"),t.rows.push({srNo:t.rows.length+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}),N()},i.querySelectorAll(".eb-remove-row-btn").forEach(a=>{a.onclick=d=>{d.preventDefault(),d.stopPropagation(),A(),t.attachments=j("eb-attachments-uploader");const u=parseInt(a.dataset.idx,10);t.rows.length<=1?t.rows=M(1):!isNaN(u)&&u>=0&&u<t.rows.length&&t.rows.splice(u,1),N()}});const y=async()=>{A(),t.attachments=j("eb-attachments-uploader");const a=i.querySelector("#ebSaveBtn"),d=a.textContent;a.disabled=!0,a.textContent="Saving…";try{const u={sheetDate:t.sheetDate,clientId:t.clientId,clientName:t.clientName,totalRevenue:t.totalRevenue,rows:t.rows,description:t.description,attachments:t.attachments};let S;return t._id?(S=await V(`/expense-bills/${t._id}`,u),w("Expense bill sheet updated! ✓")):(S=await T("/expense-bills",u),t._id=S._id,w("Expense bill sheet saved! ✓")),L("/expense-bills").then(B=>{Array.isArray(B)&&(n.bills=B)}).catch(()=>{}),S}catch(u){return w("Failed to save: "+u.message,!0),null}finally{a.disabled=!1,a.textContent=d}};i.querySelector("#ebSaveBtn").onclick=y,i.querySelector("#ebPdfEditorBtn").onclick=async a=>{A(),await W(t,a.currentTarget)},i.querySelector("#ebPrintEditorBtn").onclick=async()=>{A(),await X(t)}}function N(){n.view==="editor"?z():g()}await c()}export{le as i};
