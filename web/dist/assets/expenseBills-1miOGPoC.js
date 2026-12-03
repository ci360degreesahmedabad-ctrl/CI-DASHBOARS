import{c as P,k as $,e as r,g as S,l as Y,x as X,y as Z,z as T,m as K,j as J}from"./api-D6hmLVFE.js";import{P as V}from"./proposalLogo-CEzMQcIk.js";const O={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"};function M(i,t){return t&&window[t]?Promise.resolve(window[t]):new Promise((c,g)=>{const v=document.querySelector(`script[src="${i}"]`);if(v){if(t&&window[t])return c(window[t]);v.addEventListener("load",()=>c(t?window[t]:!0)),v.addEventListener("error",()=>g(new Error("Failed to load "+i)));return}const h=document.createElement("script");h.src=i,h.async=!0,h.onload=()=>c(t?window[t]:!0),h.onerror=()=>g(new Error("Failed to load "+i)),document.head.appendChild(h)})}async function G(){return V}function I(i=7){return Array.from({length:i},(t,c)=>({srNo:c+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}))}function F(i){if(!i)return"";const t=String(i).trim(),c=t.match(/^(\d{4})-(\d{2})-(\d{2})$/);return c?`${c[3]}-${c[2]}-${c[1]}`:t}function L(i){return i===""||i===null||i===void 0||isNaN(Number(i))?"":"₹ "+Number(i).toLocaleString("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2})}function W(i,t){const c=Array.isArray(i.rows)?i.rows:[],g=Math.max(1,c.length),v=[];for(let m=0;m<g;m++){const b=c[m]||{};v.push({srNo:m+1,date:F(b.date||""),vendorName:b.vendorName||"",billNo:b.billNo||"",amount:L(b.amount),particulars:b.particulars||"",originalBillReceived:b.originalBillReceived||"",remarks:b.remarks||""})}const h=c.reduce((m,b)=>m+(b.amount!==""&&b.amount!=null&&!isNaN(Number(b.amount))?Number(b.amount):0),0);return`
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
            <div>Date: <span style="font-weight:600;margin-left:6px;">${r(F(i.sheetDate||""))}</span></div>
            ${i.totalRevenue?`<div>Total Revenue: <span style="font-weight:700;margin-left:4px;">${r(L(i.totalRevenue))}</span></div>`:""}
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
            ${h>0?"Total Expense :":""}
          </td>
          <td style="border:1px solid #1f2937;padding:4px 8px;font-size:12px;font-weight:800;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${h>0?r(L(h)):""}
          </td>
          <td colspan="3" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${i.totalRevenue!==""&&i.totalRevenue!==null&&i.totalRevenue!==void 0&&Number(i.totalRevenue)>0?`Total Revenue: ${r(L(i.totalRevenue))} &nbsp;|&nbsp; Net Revenue: ${r(L(Number(i.totalRevenue)-h))}`:""}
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
  `}async function U(i,t){const c=t?t.textContent:"";t&&(t.disabled=!0,t.textContent="Generating PDF…");const g=document.createElement("div");g.style.cssText="position:fixed;top:-99999px;left:-99999px;width:1050px;background:#ffffff;z-index:-1;",document.body.appendChild(g);try{const[v,h,m]=await Promise.all([M(O.html2canvas,"html2canvas"),M(O.jspdf,"jspdf"),G()]),{jsPDF:b}=h||window.jspdf;g.innerHTML=W(i,m);const R=g.querySelector(".eb-pdf-sheet"),q=R.querySelectorAll("img");await Promise.all(Array.from(q).map(C=>C.complete?Promise.resolve():new Promise(_=>{C.onload=_,C.onerror=_})));const B=await v(R,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),y=B.toDataURL("image/png"),e=new b({unit:"mm",format:"a4",orientation:"landscape"}),f=e.internal.pageSize.getWidth(),d=e.internal.pageSize.getHeight(),p=8,k=f-p*2,w=d-p*2;let n=k,s=B.height*n/B.width;s>w&&(s=w,n=B.width*s/B.height);const u=(f-n)/2,N=(d-s)/2;e.addImage(y,"PNG",u,N,n,s);const A=(i.sheetDate||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");e.save(`Expenses_Against_Revenue_Bill_${A}.pdf`),$("PDF downloaded successfully! 📄")}catch(v){console.error("Expense Bill PDF Error:",v),$("Failed to generate PDF: "+v.message,!0)}finally{g.remove(),t&&(t.disabled=!1,t.textContent=c)}}async function H(i){const t=await G(),c=W(i,t),g=window.open("","_blank","width=1150,height=780");if(!g){$("Popup blocked. Please allow popups to print.",!0);return}g.document.write(`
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
  `),g.document.close()}async function te(i){if(!i)return;const t={bills:[],clients:[],loading:!0,view:"list",editingBill:null,search:"",clientFilter:"all",monthFilter:"all",sortBy:"client_asc"};async function c(){t.loading=!0,y();try{const[e,f]=await Promise.all([P("/expense-bills"),P("/clients").catch(()=>[])]);t.bills=Array.isArray(e)?e:[],t.clients=Array.isArray(f)?f:[]}catch(e){$("Failed to load expense bills: "+e.message,!0),t.bills=[]}finally{t.loading=!1,y()}}function g(){t.editingBill={_id:null,sheetDate:new Date().toISOString().slice(0,10),clientId:null,clientName:"",totalRevenue:"",rows:I(7),description:"",attachments:[]},t.view="editor",y()}function v(e){const f=Array.isArray(e.rows)&&e.rows.length>0?e.rows.map((d,p)=>({srNo:p+1,date:d.date||"",vendorName:d.vendorName||"",billNo:d.billNo||"",amount:d.amount!==null&&d.amount!==void 0?d.amount:"",particulars:d.particulars||"",originalBillReceived:d.originalBillReceived||"",remarks:d.remarks||""})):I(7);t.editingBill={_id:e._id,sheetDate:e.sheetDate||"",clientId:e.clientId||null,clientName:e.clientName||"",totalRevenue:e.totalRevenue!==null&&e.totalRevenue!==void 0&&e.totalRevenue!==0?e.totalRevenue:(e.totalRevenue===0,""),rows:f,description:e.description||"",attachments:Array.isArray(e.attachments)?[...e.attachments]:[]},t.view="editor",y()}function h(e){const d=(e.sheetDate||(e.createdAt?new Date(e.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return d?d[1]:""}function m(e){if(!e)return"";const[f,d]=e.split("-"),p=new Date(Number(f),Number(d)-1,1);return isNaN(p.getTime())?e:p.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function b(){const e=t.search.toLowerCase().trim(),f=Array.from(new Set(t.bills.map(o=>(o.clientName||"").trim()).filter(Boolean))).sort((o,a)=>o.localeCompare(a)),d=Array.from(new Set(t.bills.map(h).filter(Boolean))).sort((o,a)=>a.localeCompare(o)),p=t.bills.filter(o=>{if(t.clientFilter!=="all"){const l=(o.clientName||"").trim();if(t.clientFilter==="__unassigned__"){if(l)return!1}else if(l.toLowerCase()!==t.clientFilter.toLowerCase())return!1}return t.monthFilter!=="all"&&h(o)!==t.monthFilter?!1:e?[o.clientName,o.sheetDate,o.totalRevenue,...Array.isArray(o.rows)?o.rows.flatMap(l=>[l.vendorName,l.billNo,l.particulars,l.remarks]):[]].filter(Boolean).join(" ").toLowerCase().includes(e):!0}).sort((o,a)=>{const l=o.sheetDate||(o.createdAt?new Date(o.createdAt).toISOString().slice(0,10):""),x=a.sheetDate||(a.createdAt?new Date(a.createdAt).toISOString().slice(0,10):""),E=h(o),D=h(a);if(t.sortBy==="month_desc")return E!==D?D.localeCompare(E):l!==x?x.localeCompare(l):(o.clientName||"zzzz").trim().toLowerCase().localeCompare((a.clientName||"zzzz").trim().toLowerCase());if(t.sortBy==="month_asc")return E!==D?E.localeCompare(D):l!==x?l.localeCompare(x):(o.clientName||"zzzz").trim().toLowerCase().localeCompare((a.clientName||"zzzz").trim().toLowerCase());if(t.sortBy==="date_desc")return l!==x?x.localeCompare(l):(o.clientName||"zzzz").trim().toLowerCase().localeCompare((a.clientName||"zzzz").trim().toLowerCase());if(t.sortBy==="date_asc")return l!==x?l.localeCompare(x):(o.clientName||"zzzz").trim().toLowerCase().localeCompare((a.clientName||"zzzz").trim().toLowerCase());const z=(o.clientName||"zzzz").trim().toLowerCase(),j=(a.clientName||"zzzz").trim().toLowerCase();return z!==j?z.localeCompare(j):x.localeCompare(l)}),k=p.length,w=p.reduce((o,a)=>o+(Number(a.totalAmount)||0),0),n=p.reduce((o,a)=>o+(Number(a.totalRevenue)||0),0);p.reduce((o,a)=>{const l=(a.rows||[]).filter(x=>x.vendorName||x.billNo||x.amount||x.particulars).length;return o+l},0),i.innerHTML=`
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
            <select id="ebSortBy" class="input" style="width:205px;font-size:12.5px;">
              <option value="client_asc" ${t.sortBy==="client_asc"?"selected":""}>Sort: Client-Wise (A–Z)</option>
              <option value="month_desc" ${t.sortBy==="month_desc"?"selected":""}>Sort: Month-Wise (Newest)</option>
              <option value="month_asc" ${t.sortBy==="month_asc"?"selected":""}>Sort: Month-Wise (Oldest)</option>
              <option value="date_desc" ${t.sortBy==="date_desc"?"selected":""}>Sort: Date (Newest First)</option>
              <option value="date_asc" ${t.sortBy==="date_asc"?"selected":""}>Sort: Date (Oldest First)</option>
            </select>
            <select id="ebMonthFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${t.monthFilter==="all"?"selected":""}>All Months</option>
              ${d.map(o=>`<option value="${r(o)}" ${t.monthFilter===o?"selected":""}>${r(m(o))}</option>`).join("")}
            </select>
            <select id="ebClientFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${t.clientFilter==="all"?"selected":""}>All Clients</option>
              ${f.map(o=>`<option value="${r(o)}" ${t.clientFilter===o?"selected":""}>${r(o)}</option>`).join("")}
              ${t.bills.some(o=>!(o.clientName||"").trim())?`<option value="__unassigned__" ${t.clientFilter==="__unassigned__"?"selected":""}>Unassigned Client</option>`:""}
            </select>
            <input type="text" id="ebSearchInput" class="input" placeholder="🔍 Search client, vendor, bill no..." value="${r(t.search)}" style="width:230px;font-size:12.5px;">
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
            <div class="kpi-value">${S(w)}</div>
            <div class="kpi-sub">Across displayed sheets</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Revenue</div>
            <div class="kpi-value" style="color:${n-w>=0?"#10b981":"#ef4444"};">${S(n-w)}</div>
            <div class="kpi-sub">Total Revenue − Total Expense</div>
          </div>
        </div>

        ${t.loading?'<div class="empty">Loading expense bill sheets…</div>':p.length===0?`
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
                ${p.map(o=>{const a=(o.rows||[]).filter(z=>z.vendorName||z.billNo||z.amount||z.particulars),l=a.map(z=>z.vendorName).filter(Boolean).slice(0,3).join(", ")||"Empty draft",x=Number(o.totalRevenue)||0,E=Number(o.totalAmount)||0,D=x-E;return`
                    <tr>
                      <td style="font-weight:800;color:var(--text-1);">${r(o.clientName||"— Unassigned —")}</td>
                      <td style="font-weight:800;color:#10b981;white-space:nowrap;">${S(x)}</td>
                      <td style="font-weight:800;color:var(--accent);white-space:nowrap;">${S(E)}</td>
                      <td style="font-weight:800;color:${D>=0?"#10b981":"#ef4444"};white-space:nowrap;">${S(D)}</td>
                      <td style="font-weight:600;white-space:nowrap;">${r(F(o.sheetDate)||"—")}</td>
                      <td>
                        <div style="font-weight:600;color:var(--text-1);">${r(l)}${a.length>3?` +${a.length-3} more`:""}</div>
                        <div style="font-size:11.5px;color:var(--text-3);">${a.length} item${a.length===1?"":"s"}</div>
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
    `;const s=i.querySelector("#ebSortBy");s&&(s.onchange=o=>{t.sortBy=o.target.value,y()});const u=i.querySelector("#ebMonthFilter");u&&(u.onchange=o=>{t.monthFilter=o.target.value,y()});const N=i.querySelector("#ebClientFilter");N&&(N.onchange=o=>{t.clientFilter=o.target.value,y()});const A=i.querySelector("#ebSearchInput");A&&(A.oninput=o=>{t.search=o.target.value;const a=o.target.selectionStart;y();const l=i.querySelector("#ebSearchInput");if(l){l.focus();try{l.setSelectionRange(a,a)}catch{}}});const C=i.querySelector("#ebNewBtn"),_=i.querySelector("#ebEmptyNewBtn");C&&(C.onclick=g),_&&(_.onclick=g),i.querySelectorAll(".eb-edit-btn").forEach(o=>{o.onclick=()=>{const a=t.bills.find(l=>String(l._id)===String(o.dataset.id));a&&v(a)}}),i.querySelectorAll(".eb-pdf-btn").forEach(o=>{o.onclick=()=>{const a=t.bills.find(l=>String(l._id)===String(o.dataset.id));a&&U(a,o)}}),i.querySelectorAll(".eb-print-btn").forEach(o=>{o.onclick=()=>{const a=t.bills.find(l=>String(l._id)===String(o.dataset.id));a&&H(a)}}),i.querySelectorAll(".eb-del-btn").forEach(o=>{o.onclick=async()=>{if(confirm("Are you sure you want to delete this Expense Against Revenue Bill sheet?"))try{await Y(`/expense-bills/${o.dataset.id}`),$("Expense bill sheet deleted"),await c()}catch(a){$("Delete failed: "+a.message,!0)}}})}function R(){const e=t.editingBill;if(!e)return e;const f=i.querySelector("#ebSheetDate"),d=i.querySelector("#ebClientName"),p=i.querySelector("#ebTotalRevenue"),k=i.querySelector("#ebDescription");if(f&&(e.sheetDate=f.value),d){e.clientName=d.value;const n=(t.clients||[]).find(s=>(s.name||"").trim().toLowerCase()===(e.clientName||"").trim().toLowerCase());e.clientId=n?n._id:null}p&&(e.totalRevenue=p.value),k&&(e.description=k.value);const w=i.querySelectorAll(".eb-editor-row");return e.rows=Array.from(w).map((n,s)=>({srNo:s+1,date:n.querySelector(".eb-r-date")?.value||"",vendorName:n.querySelector(".eb-r-vendor")?.value||"",billNo:n.querySelector(".eb-r-billno")?.value||"",amount:n.querySelector(".eb-r-amount")?.value??"",particulars:n.querySelector(".eb-r-part")?.value||"",originalBillReceived:n.querySelector(".eb-r-orig")?.value||"",remarks:n.querySelector(".eb-r-remarks")?.value||""})),e}function q(){if(!t.editingBill)return;const f=i.querySelectorAll(".eb-r-amount");let d=0;f.forEach(u=>{const N=Number(u.value);!isNaN(N)&&u.value!==""&&(d+=N)});const p=i.querySelector("#ebTotalRevenue"),w=(p&&p.value!==""&&!isNaN(Number(p.value))?Number(p.value):0)-d,n=i.querySelector("#ebLiveTotal");n&&(n.textContent=S(d));const s=i.querySelector("#ebLiveNetRevenue");s&&(s.textContent=S(w),s.style.color=w>=0?"#10b981":"#ef4444")}function B(){const e=t.editingBill;if(!e)return;const f=(e.rows||[]).reduce((n,s)=>n+(s.amount!==""&&s.amount!=null&&!isNaN(Number(s.amount))?Number(s.amount):0),0),p=(e.totalRevenue!==""&&e.totalRevenue!==null&&e.totalRevenue!==void 0&&!isNaN(Number(e.totalRevenue))?Number(e.totalRevenue):0)-f;i.innerHTML=`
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
                <img src="${V}" alt="CI 360°" style="width:42px;height:42px;object-fit:contain;margin-bottom:3px;" />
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
                  ${(t.clients||[]).map(n=>`<option value="${r(n.name)}"></option>`).join("")}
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
                ${e.rows.map((n,s)=>`
                  <tr class="eb-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${s+1}</td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="date" class="input eb-r-date" value="${r(n.date||"")}" style="padding:5px 6px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-vendor" placeholder="Vendor name..." value="${r(n.vendorName||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-billno" placeholder="Bill no..." value="${r(n.billNo||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="number" step="0.01" class="input eb-r-amount" placeholder="0" value="${n.amount!==""&&n.amount!=null?r(String(n.amount)):""}" style="padding:5px 7px;font-size:12px;text-align:right;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-part" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${n.particulars?"":"selected"}>— Select Activity —</option>
                        ${["SEO Optimization","Creators & Reels","Makeup","Collaboration"].map(u=>`
                          <option value="${r(u)}" ${n.particulars===u?"selected":""}>${r(u)}</option>
                        `).join("")}
                        ${n.particulars&&!["SEO Optimization","Creators & Reels","Makeup","Collaboration"].includes(n.particulars)?`
                          <option value="${r(n.particulars)}" selected>${r(n.particulars)}</option>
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
                      <input type="text" class="input eb-r-remarks" placeholder="Remarks..." value="${r(n.remarks||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small eb-remove-row-btn" data-idx="${s}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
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
                  Net Revenue: <span id="ebLiveNetRevenue" style="color:${p>=0?"#10b981":"#ef4444"};margin-left:6px;">${S(p)}</span>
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
            ${X({id:"eb-attachments-uploader",label:"Attachment Vendor Bills (Optional Files / Scans)",subtitle:"Upload vendor bill images or PDF scans for reference"})}
          </div>
        </div>
      </div>
    `,Z("eb-attachments-uploader",{existing:Array.isArray(e.attachments)?e.attachments:[]}),i.querySelector("#ebBackBtn").onclick=()=>{t.view="list",t.editingBill=null,y()},i.querySelectorAll(".eb-r-amount").forEach(n=>{n.addEventListener("input",q)});const k=i.querySelector("#ebTotalRevenue");k&&k.addEventListener("input",q),i.querySelector("#ebAddRowBtn").onclick=()=>{R(),e.attachments=T("eb-attachments-uploader"),e.rows.push({srNo:e.rows.length+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}),y()},i.querySelectorAll(".eb-remove-row-btn").forEach(n=>{n.onclick=s=>{s.preventDefault(),s.stopPropagation(),R(),e.attachments=T("eb-attachments-uploader");const u=parseInt(n.dataset.idx,10);e.rows.length<=1?e.rows=I(1):!isNaN(u)&&u>=0&&u<e.rows.length&&e.rows.splice(u,1),y()}});const w=async()=>{R(),e.attachments=T("eb-attachments-uploader");const n=i.querySelector("#ebSaveBtn"),s=n.textContent;n.disabled=!0,n.textContent="Saving…";try{const u={sheetDate:e.sheetDate,clientId:e.clientId,clientName:e.clientName,totalRevenue:e.totalRevenue,rows:e.rows,description:e.description,attachments:e.attachments};let N;return e._id?(N=await K(`/expense-bills/${e._id}`,u),$("Expense bill sheet updated! ✓")):(N=await J("/expense-bills",u),e._id=N._id,$("Expense bill sheet saved! ✓")),P("/expense-bills").then(A=>{Array.isArray(A)&&(t.bills=A)}).catch(()=>{}),N}catch(u){return $("Failed to save: "+u.message,!0),null}finally{n.disabled=!1,n.textContent=s}};i.querySelector("#ebSaveBtn").onclick=w,i.querySelector("#ebPdfEditorBtn").onclick=async n=>{R(),await U(e,n.currentTarget)},i.querySelector("#ebPrintEditorBtn").onclick=async()=>{R(),await H(e)}}function y(){t.view==="editor"?B():b()}await c()}export{te as i};
