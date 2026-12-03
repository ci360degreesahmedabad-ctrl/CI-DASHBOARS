import{c as se,k as P,e as C,g as _,l as Re,q as De,s as ze,t as ae,m as qe,j as Be,f as _e,d as Pe,u as He,v as Me,n as Le,o as Ue,D as G,w as Se,x as oe,y as je,z as Fe}from"./api-E5FGZ_ku.js";import{initProposalStudio as Oe}from"./proposals-Sf_mK-9_.js";import{i as Je,a as Ge,b as Ve}from"./supporttickets-ZWd44RAY.js";import{P as $e}from"./proposalLogo-CEzMQcIk.js";import{i as We}from"./budgetApprovals-CshFyhSU.js";const pe={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"};function ue(t,i){return i&&window[i]?Promise.resolve(window[i]):new Promise((e,a)=>{const n=document.querySelector(`script[src="${t}"]`);if(n){if(i&&window[i])return e(window[i]);n.addEventListener("load",()=>e(i?window[i]:!0)),n.addEventListener("error",()=>a(new Error("Failed to load "+t)));return}const s=document.createElement("script");s.src=t,s.async=!0,s.onload=()=>e(i?window[i]:!0),s.onerror=()=>a(new Error("Failed to load "+t)),document.head.appendChild(s)})}async function ke(){return $e}function ne(t=7){return Array.from({length:t},(i,e)=>({srNo:e+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}))}function te(t){if(!t)return"";const i=String(t).trim(),e=i.match(/^(\d{4})-(\d{2})-(\d{2})$/);return e?`${e[3]}-${e[2]}-${e[1]}`:i}function V(t){return t===""||t===null||t===void 0||isNaN(Number(t))?"":"₹ "+Number(t).toLocaleString("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2})}function Ae(t,i){const e=Array.isArray(t.rows)?t.rows:[],a=Math.max(1,e.length),n=[];for(let r=0;r<a;r++){const m=e[r]||{};n.push({srNo:r+1,date:te(m.date||""),vendorName:m.vendorName||"",billNo:m.billNo||"",amount:V(m.amount),particulars:m.particulars||"",originalBillReceived:m.originalBillReceived||"",remarks:m.remarks||""})}const s=e.reduce((r,m)=>r+(m.amount!==""&&m.amount!=null&&!isNaN(Number(m.amount))?Number(m.amount):0),0);return`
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
            <img src="${i}" alt="CI 360" style="width:44px;height:44px;object-fit:contain;display:block;margin:0 auto 3px;" />
            <div style="font-size:11px;font-weight:800;color:#0369a1;letter-spacing:0.3px;">CI <span style="color:#06b6d4;">360°</span></div>
          </td>
          <td colspan="4" style="border:1.2px solid #1f2937;padding:10px 10px;text-align:center;vertical-align:middle;background:#ffffff !important;">
            <div style="font-size:18px;font-weight:800;letter-spacing:0.8px;color:#111827;text-transform:uppercase;">
              EXPENSES AGAINST REVENUE BILL
            </div>
            ${t.clientName?`<div style="font-size:12.5px;font-weight:700;color:#1f2937;margin-top:4px;">Client: ${C(t.clientName)}</div>`:""}
          </td>
          <td colspan="3" style="border:1.2px solid #1f2937;padding:8px 12px;text-align:left;vertical-align:middle;background:#ffffff !important;font-size:12px;font-weight:700;color:#111827;line-height:1.55;">
            <div>Date: <span style="font-weight:600;margin-left:6px;">${C(te(t.sheetDate||""))}</span></div>
            ${t.totalRevenue?`<div>Total Revenue: <span style="font-weight:700;margin-left:4px;">${C(V(t.totalRevenue))}</span></div>`:""}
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
        ${n.map(r=>`
          <tr style="height:34px;background:#ffffff;">
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${r.srNo}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${C(r.date)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${C(r.vendorName)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;word-break:break-word;">${C(r.billNo)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:right;color:#111827;background:#ffffff !important;font-weight:600;">${C(r.amount)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${C(r.particulars)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;font-weight:600;">${C(r.originalBillReceived)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${C(r.remarks)}</td>
          </tr>
        `).join("")}

        <!-- Light Grey Divider / Total Bar -->
        <tr class="eb-pdf-total-row" style="background:#d1d5db;height:24px;">
          <td colspan="4" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${s>0?"Total Expense :":""}
          </td>
          <td style="border:1px solid #1f2937;padding:4px 8px;font-size:12px;font-weight:800;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${s>0?C(V(s)):""}
          </td>
          <td colspan="3" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${t.totalRevenue!==""&&t.totalRevenue!==null&&t.totalRevenue!==void 0&&Number(t.totalRevenue)>0?`Total Revenue: ${C(V(t.totalRevenue))} &nbsp;|&nbsp; Net Revenue: ${C(V(Number(t.totalRevenue)-s))}`:""}
          </td>
        </tr>
      </table>

      ${t.description?`
        <div style="margin-top:10px;font-size:12px;color:#111827;white-space:pre-wrap;">
          <strong>Description:</strong> ${C(t.description)}
        </div>
      `:""}
      <div style="margin-top:8px;font-size:13px;font-weight:600;color:#111827;">
        Attachment Vendor Bill
      </div>
    </div>
  `}async function me(t,i){const e=i?i.textContent:"";i&&(i.disabled=!0,i.textContent="Generating PDF…");const a=document.createElement("div");a.style.cssText="position:fixed;top:-99999px;left:-99999px;width:1050px;background:#ffffff;z-index:-1;",document.body.appendChild(a);try{const[n,s,r]=await Promise.all([ue(pe.html2canvas,"html2canvas"),ue(pe.jspdf,"jspdf"),ke()]),{jsPDF:m}=s||window.jspdf;a.innerHTML=Ae(t,r);const b=a.querySelector(".eb-pdf-sheet"),u=b.querySelectorAll("img");await Promise.all(Array.from(u).map(R=>R.complete?Promise.resolve():new Promise(f=>{R.onload=f,R.onerror=f})));const o=await n(b,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),d=o.toDataURL("image/png"),v=new m({unit:"mm",format:"a4",orientation:"landscape"}),p=v.internal.pageSize.getWidth(),k=v.internal.pageSize.getHeight(),x=8,l=p-x*2,c=k-x*2;let h=l,A=o.height*h/o.width;A>c&&(A=c,h=o.width*A/o.height);const g=(p-h)/2,w=(k-A)/2;v.addImage(d,"PNG",g,w,h,A);const E=(t.sheetDate||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");v.save(`Expenses_Against_Revenue_Bill_${E}.pdf`),P("PDF downloaded successfully! 📄")}catch(n){console.error("Expense Bill PDF Error:",n),P("Failed to generate PDF: "+n.message,!0)}finally{a.remove(),i&&(i.disabled=!1,i.textContent=e)}}async function ve(t){const i=await ke(),e=Ae(t,i),a=window.open("","_blank","width=1150,height=780");if(!a){P("Popup blocked. Please allow popups to print.",!0);return}a.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Expenses Against Revenue Bill - ${C(te(t.sheetDate||""))}</title>
        <style>
          @page { size: A4 landscape; margin: 10mm; }
          body { margin: 0; padding: 0; background: #fff; display: flex; justify-content: center; }
          .eb-pdf-sheet { width: 100% !important; max-width: 1050px !important; }
        </style>
      </head>
      <body>
        ${e}
        <script>
          window.onload = function() {
            setTimeout(function() { window.focus(); window.print(); }, 300);
          };
        <\/script>
      </body>
    </html>
  `),a.document.close()}async function Ye(t){if(!t)return;const i={bills:[],clients:[],loading:!0,view:"list",editingBill:null,search:"",clientFilter:"all"};async function e(){i.loading=!0,u();try{const[o,d]=await Promise.all([se("/expense-bills"),se("/clients").catch(()=>[])]);i.bills=Array.isArray(o)?o:[],i.clients=Array.isArray(d)?d:[]}catch(o){P("Failed to load expense bills: "+o.message,!0),i.bills=[]}finally{i.loading=!1,u()}}function a(){i.editingBill={_id:null,sheetDate:new Date().toISOString().slice(0,10),clientId:null,clientName:"",totalRevenue:"",rows:ne(7),description:"",attachments:[]},i.view="editor",u()}function n(o){const d=Array.isArray(o.rows)&&o.rows.length>0?o.rows.map((v,p)=>({srNo:p+1,date:v.date||"",vendorName:v.vendorName||"",billNo:v.billNo||"",amount:v.amount!==null&&v.amount!==void 0?v.amount:"",particulars:v.particulars||"",originalBillReceived:v.originalBillReceived||"",remarks:v.remarks||""})):ne(7);i.editingBill={_id:o._id,sheetDate:o.sheetDate||"",clientId:o.clientId||null,clientName:o.clientName||"",totalRevenue:o.totalRevenue!==null&&o.totalRevenue!==void 0&&o.totalRevenue!==0?o.totalRevenue:(o.totalRevenue===0,""),rows:d,description:o.description||"",attachments:Array.isArray(o.attachments)?[...o.attachments]:[]},i.view="editor",u()}function s(){const o=i.search.toLowerCase().trim(),d=Array.from(new Set(i.bills.map(g=>(g.clientName||"").trim()).filter(Boolean))).sort((g,w)=>g.localeCompare(w)),v=i.bills.filter(g=>{if(i.clientFilter!=="all"){const E=(g.clientName||"").trim();if(i.clientFilter==="__unassigned__"){if(E)return!1}else if(E.toLowerCase()!==i.clientFilter.toLowerCase())return!1}return o?[g.clientName,g.sheetDate,g.totalRevenue,...Array.isArray(g.rows)?g.rows.flatMap(E=>[E.vendorName,E.billNo,E.particulars,E.remarks]):[]].filter(Boolean).join(" ").toLowerCase().includes(o):!0}).sort((g,w)=>{const E=(g.clientName||"zzzz").trim().toLowerCase(),R=(w.clientName||"zzzz").trim().toLowerCase();if(E!==R)return E.localeCompare(R);const f=g.sheetDate||"";return(w.sheetDate||"").localeCompare(f)}),p=v.length,k=v.reduce((g,w)=>g+(Number(w.totalAmount)||0),0),x=v.reduce((g,w)=>g+(Number(w.totalRevenue)||0),0);v.reduce((g,w)=>{const E=(w.rows||[]).filter(R=>R.vendorName||R.billNo||R.amount||R.particulars).length;return g+E},0),t.innerHTML=`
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
            <select id="ebClientFilter" class="input" style="width:190px;font-size:12.5px;">
              <option value="all" ${i.clientFilter==="all"?"selected":""}>All Clients</option>
              ${d.map(g=>`<option value="${C(g)}" ${i.clientFilter===g?"selected":""}>${C(g)}</option>`).join("")}
              ${i.bills.some(g=>!(g.clientName||"").trim())?`<option value="__unassigned__" ${i.clientFilter==="__unassigned__"?"selected":""}>Unassigned Client</option>`:""}
            </select>
            <input type="text" id="ebSearchInput" class="input" placeholder="🔍 Search client, vendor, bill no..." value="${C(i.search)}" style="width:230px;font-size:12.5px;">
            <button type="button" id="ebNewBtn" class="btn primary">+ New Expense Bill Sheet</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Saved Sheets</div>
            <div class="kpi-value">${p}</div>
            <div class="kpi-sub">Sorted client-wise</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-value" style="color:#10b981;">${_(x)}</div>
            <div class="kpi-sub">Across displayed client bills</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Billed Expenses</div>
            <div class="kpi-value">${_(k)}</div>
            <div class="kpi-sub">Across displayed sheets</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Revenue</div>
            <div class="kpi-value" style="color:${x-k>=0?"#10b981":"#ef4444"};">${_(x-k)}</div>
            <div class="kpi-sub">Total Revenue − Total Expense</div>
          </div>
        </div>

        ${i.loading?'<div class="empty">Loading expense bill sheets…</div>':v.length===0?`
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
                ${v.map(g=>{const w=(g.rows||[]).filter(I=>I.vendorName||I.billNo||I.amount||I.particulars),E=w.map(I=>I.vendorName).filter(Boolean).slice(0,3).join(", ")||"Empty draft",R=Number(g.totalRevenue)||0,f=Number(g.totalAmount)||0,N=R-f;return`
                    <tr>
                      <td style="font-weight:800;color:var(--text-1);">${C(g.clientName||"— Unassigned —")}</td>
                      <td style="font-weight:800;color:#10b981;white-space:nowrap;">${_(R)}</td>
                      <td style="font-weight:800;color:var(--accent);white-space:nowrap;">${_(f)}</td>
                      <td style="font-weight:800;color:${N>=0?"#10b981":"#ef4444"};white-space:nowrap;">${_(N)}</td>
                      <td style="font-weight:600;white-space:nowrap;">${C(te(g.sheetDate)||"—")}</td>
                      <td>
                        <div style="font-weight:600;color:var(--text-1);">${C(E)}${w.length>3?` +${w.length-3} more`:""}</div>
                        <div style="font-size:11.5px;color:var(--text-3);">${w.length} item${w.length===1?"":"s"}</div>
                      </td>
                      <td style="font-size:11.5px;color:var(--text-3);white-space:nowrap;">${g.updatedAt?new Date(g.updatedAt).toLocaleDateString("en-IN"):"—"}</td>
                      <td style="text-align:right;white-space:nowrap;">
                        <div style="display:inline-flex;gap:6px;">
                          <button type="button" class="btn small ghost eb-edit-btn" data-id="${g._id}">✏️ Edit</button>
                          <button type="button" class="btn small primary eb-pdf-btn" data-id="${g._id}">📄 PDF</button>
                          <button type="button" class="btn small ghost eb-print-btn" data-id="${g._id}" title="Print">🖨️</button>
                          <button type="button" class="btn small danger eb-del-btn" data-id="${g._id}" title="Delete">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;const l=t.querySelector("#ebClientFilter");l&&(l.onchange=g=>{i.clientFilter=g.target.value,u()});const c=t.querySelector("#ebSearchInput");c&&(c.oninput=g=>{i.search=g.target.value;const w=g.target.selectionStart;u();const E=t.querySelector("#ebSearchInput");if(E){E.focus();try{E.setSelectionRange(w,w)}catch{}}});const h=t.querySelector("#ebNewBtn"),A=t.querySelector("#ebEmptyNewBtn");h&&(h.onclick=a),A&&(A.onclick=a),t.querySelectorAll(".eb-edit-btn").forEach(g=>{g.onclick=()=>{const w=i.bills.find(E=>String(E._id)===String(g.dataset.id));w&&n(w)}}),t.querySelectorAll(".eb-pdf-btn").forEach(g=>{g.onclick=()=>{const w=i.bills.find(E=>String(E._id)===String(g.dataset.id));w&&me(w,g)}}),t.querySelectorAll(".eb-print-btn").forEach(g=>{g.onclick=()=>{const w=i.bills.find(E=>String(E._id)===String(g.dataset.id));w&&ve(w)}}),t.querySelectorAll(".eb-del-btn").forEach(g=>{g.onclick=async()=>{if(confirm("Are you sure you want to delete this Expense Against Revenue Bill sheet?"))try{await Re(`/expense-bills/${g.dataset.id}`),P("Expense bill sheet deleted"),await e()}catch(w){P("Delete failed: "+w.message,!0)}}})}function r(){const o=i.editingBill;if(!o)return o;const d=t.querySelector("#ebSheetDate"),v=t.querySelector("#ebClientName"),p=t.querySelector("#ebTotalRevenue"),k=t.querySelector("#ebDescription");if(d&&(o.sheetDate=d.value),v){o.clientName=v.value;const l=(i.clients||[]).find(c=>(c.name||"").trim().toLowerCase()===(o.clientName||"").trim().toLowerCase());o.clientId=l?l._id:null}p&&(o.totalRevenue=p.value),k&&(o.description=k.value);const x=t.querySelectorAll(".eb-editor-row");return o.rows=Array.from(x).map((l,c)=>({srNo:c+1,date:l.querySelector(".eb-r-date")?.value||"",vendorName:l.querySelector(".eb-r-vendor")?.value||"",billNo:l.querySelector(".eb-r-billno")?.value||"",amount:l.querySelector(".eb-r-amount")?.value??"",particulars:l.querySelector(".eb-r-part")?.value||"",originalBillReceived:l.querySelector(".eb-r-orig")?.value||"",remarks:l.querySelector(".eb-r-remarks")?.value||""})),o}function m(){if(!i.editingBill)return;const d=t.querySelectorAll(".eb-r-amount");let v=0;d.forEach(h=>{const A=Number(h.value);!isNaN(A)&&h.value!==""&&(v+=A)});const p=t.querySelector("#ebTotalRevenue"),x=(p&&p.value!==""&&!isNaN(Number(p.value))?Number(p.value):0)-v,l=t.querySelector("#ebLiveTotal");l&&(l.textContent=_(v));const c=t.querySelector("#ebLiveNetRevenue");c&&(c.textContent=_(x),c.style.color=x>=0?"#10b981":"#ef4444")}function b(){const o=i.editingBill;if(!o)return;const d=(o.rows||[]).reduce((l,c)=>l+(c.amount!==""&&c.amount!=null&&!isNaN(Number(c.amount))?Number(c.amount):0),0),p=(o.totalRevenue!==""&&o.totalRevenue!==null&&o.totalRevenue!==void 0&&!isNaN(Number(o.totalRevenue))?Number(o.totalRevenue):0)-d;t.innerHTML=`
      <div class="eb-editor-wrap" style="max-width:1320px;margin:0 auto;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" id="ebBackBtn" class="btn ghost small">← Back to List</button>
            <h2 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">
              ${o._id?"Edit Expense Against Revenue Bill":"New Expense Against Revenue Bill"}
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
                <img src="${$e}" alt="CI 360°" style="width:42px;height:42px;object-fit:contain;margin-bottom:3px;" />
                <span style="font-size:11.5px;font-weight:800;color:#0284c7;">CI <span style="color:#06b6d4;">360°</span></span>
              </div>
              <div style="padding:12px;display:flex;align-items:center;justify-content:center;border-right:1.5px solid var(--border-md);">
                <span style="font-size:17px;font-weight:800;letter-spacing:0.6px;color:var(--text-1);text-transform:uppercase;">
                  EXPENSES AGAINST REVENUE BILL
                </span>
              </div>
              <div style="padding:10px 14px;display:flex;align-items:center;gap:8px;">
                <label for="ebSheetDate" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Date:</label>
                <input type="date" id="ebSheetDate" class="input" value="${C(o.sheetDate||"")}" style="padding:5px 8px;font-size:12.5px;">
              </div>
            </div>

            <!-- Client Name & Total Revenue Bar -->
            <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;padding:12px 16px;border-bottom:1.5px solid var(--border-md);background:var(--bg-card);">
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebClientName" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Client Name:</label>
                <input type="text" id="ebClientName" list="ebClientsDatalist" class="input" placeholder="Select or type client name..." value="${C(o.clientName||"")}" style="font-size:12.5px;font-weight:600;">
                <datalist id="ebClientsDatalist">
                  ${(i.clients||[]).map(l=>`<option value="${C(l.name)}"></option>`).join("")}
                </datalist>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebTotalRevenue" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Total Revenue (₹):</label>
                <input type="number" step="0.01" id="ebTotalRevenue" class="input" placeholder="0" value="${o.totalRevenue!==""&&o.totalRevenue!==null&&o.totalRevenue!==void 0?C(String(o.totalRevenue)):""}" style="font-size:12.5px;font-weight:700;text-align:right;">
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
                ${o.rows.map((l,c)=>`
                  <tr class="eb-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${c+1}</td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="date" class="input eb-r-date" value="${C(l.date||"")}" style="padding:5px 6px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-vendor" placeholder="Vendor name..." value="${C(l.vendorName||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-billno" placeholder="Bill no..." value="${C(l.billNo||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="number" step="0.01" class="input eb-r-amount" placeholder="0" value="${l.amount!==""&&l.amount!=null?C(String(l.amount)):""}" style="padding:5px 7px;font-size:12px;text-align:right;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-part" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${l.particulars?"":"selected"}>— Select Activity —</option>
                        ${["SEO Optimization","Creators & Reels","Makeup","Collaboration"].map(h=>`
                          <option value="${C(h)}" ${l.particulars===h?"selected":""}>${C(h)}</option>
                        `).join("")}
                        ${l.particulars&&!["SEO Optimization","Creators & Reels","Makeup","Collaboration"].includes(l.particulars)?`
                          <option value="${C(l.particulars)}" selected>${C(l.particulars)}</option>
                        `:""}
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-orig" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${l.originalBillReceived?"":"selected"}>— Select —</option>
                        <option value="Yes" ${l.originalBillReceived==="Yes"?"selected":""}>Yes</option>
                        <option value="No" ${l.originalBillReceived==="No"?"selected":""}>No</option>
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-remarks" placeholder="Remarks..." value="${C(l.remarks||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small eb-remove-row-btn" data-idx="${c}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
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
                  Total Expense: <span id="ebLiveTotal" style="color:var(--accent);margin-left:6px;">${_(d)}</span>
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--text-1);">
                  Net Revenue: <span id="ebLiveNetRevenue" style="color:${p>=0?"#10b981":"#ef4444"};margin-left:6px;">${_(p)}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Description & Attachment Vendor Bill Section -->
          <div style="margin-top:16px;padding:14px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
            <div style="margin-bottom:14px;">
              <label for="ebDescription" style="font-size:12.5px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Description:</label>
              <textarea id="ebDescription" class="input" rows="3" placeholder="Enter description or notes for this expense bill..." style="font-size:12.5px;resize:vertical;">${C(o.description||"")}</textarea>
            </div>
            ${De({id:"eb-attachments-uploader",label:"Attachment Vendor Bills (Optional Files / Scans)",subtitle:"Upload vendor bill images or PDF scans for reference"})}
          </div>
        </div>
      </div>
    `,ze("eb-attachments-uploader",{existing:Array.isArray(o.attachments)?o.attachments:[]}),t.querySelector("#ebBackBtn").onclick=()=>{i.view="list",i.editingBill=null,u()},t.querySelectorAll(".eb-r-amount").forEach(l=>{l.addEventListener("input",m)});const k=t.querySelector("#ebTotalRevenue");k&&k.addEventListener("input",m),t.querySelector("#ebAddRowBtn").onclick=()=>{r(),o.attachments=ae("eb-attachments-uploader"),o.rows.push({srNo:o.rows.length+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}),u()},t.querySelectorAll(".eb-remove-row-btn").forEach(l=>{l.onclick=c=>{c.preventDefault(),c.stopPropagation(),r(),o.attachments=ae("eb-attachments-uploader");const h=parseInt(l.dataset.idx,10);o.rows.length<=1?o.rows=ne(1):!isNaN(h)&&h>=0&&h<o.rows.length&&o.rows.splice(h,1),u()}});const x=async()=>{r(),o.attachments=ae("eb-attachments-uploader");const l=t.querySelector("#ebSaveBtn"),c=l.textContent;l.disabled=!0,l.textContent="Saving…";try{const h={sheetDate:o.sheetDate,clientId:o.clientId,clientName:o.clientName,totalRevenue:o.totalRevenue,rows:o.rows,description:o.description,attachments:o.attachments};let A;return o._id?(A=await qe(`/expense-bills/${o._id}`,h),P("Expense bill sheet updated! ✓")):(A=await Be("/expense-bills",h),o._id=A._id,P("Expense bill sheet saved! ✓")),se("/expense-bills").then(g=>{Array.isArray(g)&&(i.bills=g)}).catch(()=>{}),A}catch(h){return P("Failed to save: "+h.message,!0),null}finally{l.disabled=!1,l.textContent=c}};t.querySelector("#ebSaveBtn").onclick=x,t.querySelector("#ebPdfEditorBtn").onclick=async l=>{r(),await me(o,l.currentTarget)},t.querySelector("#ebPrintEditorBtn").onclick=async()=>{r(),await ve(o)}}function u(){i.view==="editor"?b():s()}await e()}let z=null,y={personnel:[],clients:[],services:[],salaryGrades:[],salaryAssignments:[],users:[]},H=null,$={tab:"dashboard",period:"month",jobsFilter:"all"},S={title:"",clientId:"",serviceIds:[],date:new Date().toISOString().slice(0,10),completion:"",value:"",desc:"",assignments:[{personId:"",percent:100,hours:""},{personId:"",percent:0,hours:""}]},O="admin",J="",ee=null,D="__global__";async function Qe(){initTheme(),z=requireAuth("superadmin"),z&&(await Promise.all([B(),Pe().catch(()=>{})]),U())}async function B(){const[t,i,e,a]=await Promise.all([apiGet("/personnel").catch(()=>[]),apiGet("/clients").catch(()=>[]),apiGet("/services").catch(()=>[]),apiGet("/users").catch(()=>[])]);y.personnel=t||[],y.clients=i||[],y.services=e||[],y.users=a||[]}function ie(){const t=y.personnel.find(a=>/mansi/i.test(a.name)),i=y.personnel.find(a=>/urna/i.test(a.name)),e=[];return t&&e.push({personId:t._id,percent:"",hours:""}),i&&e.push({personId:i._id,percent:"",hours:""}),e.length===0&&e.push({personId:"",percent:"",hours:""}),e}function Ce(t){const i=y.personnel.find(e=>e._id===t);return i?i.name:"—"}function de(t){const i=y.clients.find(e=>e._id===t);return i?i.name:"—"}const Xe=[{key:"dashboard",label:"Dashboard",icon:"📊"},{key:"dailytasks",label:"Daily Planner",icon:"📅"},{key:"tickets",label:"Support Tickets",icon:"🎫"},{key:"billing_dashboard",label:"Accounts & Billing",icon:"💳",href:"/accounts"},{key:"expensebills",label:"Expenses vs Revenue",icon:"🧾"},{key:"budgetapprovals",label:"Budget Approval",icon:"📑"},{key:"proposals",label:"Proposal Studio",icon:"📜"},{key:"teambonding",label:"Team Chat & Lounge",icon:"💬"},{key:"logjob",label:"Log a Job",icon:"➕"},{key:"jobs",label:"All Jobs",icon:"📁"},{key:"byclient",label:"By Client",icon:"💼"},{key:"byperson",label:"By Person",icon:"👥"},{key:"accounts",label:"Client Roster",icon:"🏢"},{key:"targets",label:"Targets",icon:"🎯"},{key:"salaries",label:"Salaries",icon:"💰"},{key:"users",label:"Users",icon:"👤"},{key:"manage",label:"Settings & Manage",icon:"⚙️"}];function U(){const t=document.getElementById("app"),i=z?.role==="superadmin",e=_e("admin",Xe,i),a=e.find(n=>n.key===$.tab)||e[0];e.some(n=>n.key===$.tab)||($.tab=a?a.key:"dashboard"),t.innerHTML=renderAppShell({user:z,currentRole:i?"superadmin":"admin",activeTab:$.tab,tabs:e,title:a.label,subtitle:"Productivity & Revenue Intelligence"}),bindAppShellEvents(n=>{$.tab=n,U()}),T()}window.ci360NavTab=(t,i={})=>{$.tab=t,$.tabParams=i,U()};async function T(t=!1){const i=document.getElementById("content");if(!i)return;const e=z?.role==="superadmin";if(($.tab==="salaries"||$.tab==="users")&&!e){$.tab="dashboard",flashToast("Access restricted: Superadmin permission required",!0),U();return}!t&&!i.dataset.loaded&&(i.innerHTML=renderSkeletonCards(4)),i.dataset.loaded="true";try{if($.tab==="dashboard")await st(i);else if($.tab==="dailytasks")await ht(i);else if($.tab==="tickets"||$.tab==="supporttickets")await it(i);else if($.tab==="proposals")await Ze(i);else if($.tab==="expensebills")await Ke(i);else if($.tab==="budgetapprovals")await et(i);else if($.tab==="teambonding"||$.tab==="bonding")await tt(i);else if($.tab==="logjob")M(i);else if($.tab==="jobs")await rt(i);else if($.tab==="byclient")await ct(i);else if($.tab==="byperson")await le(i);else if($.tab==="accounts")await pt(i);else if($.tab==="billing_dashboard"){window.location.href="/accounts";return}else $.tab==="targets"?await mt(i):$.tab==="salaries"?await vt(i):$.tab==="settings"||$.tab==="manage"?ft(i):$.tab==="users"&&await Ie(i)}catch(a){i.innerHTML=`<div class="empty"><h3>Something went wrong</h3>${escapeHtml(a.message)}</div>`}}async function Ze(t){t.innerHTML='<div id="proposals-module-root"></div>';const i=t.querySelector("#proposals-module-root");Oe(i)}async function Ke(t){t.innerHTML='<div id="expensebills-module-root"></div>';const i=t.querySelector("#expensebills-module-root");await Ye(i)}async function et(t){t.innerHTML='<div id="budgetapprovals-module-root"></div>';const i=t.querySelector("#budgetapprovals-module-root");await We(i,{currentUser:z})}async function tt(t){t.innerHTML='<div id="teambonding-module-root"></div>';const i=t.querySelector("#teambonding-module-root");Ve(i,{userRole:z?.role||"admin",currentUser:z})}async function it(t){t.innerHTML='<div id="support-tickets-module-root"></div>';const i=t.querySelector("#support-tickets-module-root"),e=$.tabParams||{};Ge(i,{userRole:"superadmin",currentUser:z,initialJobId:e.jobId||null})}function Ee(){return renderPeriodPicker($.period)}function ce(){document.querySelectorAll("[data-period]").forEach(i=>{i.onclick=()=>{$.period=i.dataset.period,T()}});const t=document.getElementById("dashPeriodSelect");t&&(t.onchange=i=>{$.period=i.target.value,T()})}async function st(t){H=await apiGet("/dashboard/admin?period="+$.period);const i=H.overview;t.innerHTML=`
    <div class="dash-overview-header" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;margin-bottom:24px;">
      <div class="dash-overview-title-wrap">
        <h2 style="font-size:24px;font-weight:800;color:var(--text-1);margin:0 0 4px 0;letter-spacing:-0.4px;">${He(z?.name||"Admin")}</h2>
        <p style="font-size:13px;color:var(--text-3);margin:0;">Real-time workload, capacity, and deliverable performance</p>
      </div>
      <div class="dash-period-dropdown-wrap" style="display:inline-flex;align-items:center;gap:8px;">
        ${Me($.period,"dashPeriodSelect")}
      </div>
    </div>

    <section class="block block-kpi-grid">
      <div class="grid grid-4">
        <div class="card kpi kpi-work-val">
          <div class="kpi-mobile-header">
            <div class="kpi-mobile-badge kpi-purple-badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>
            </div>
            <div class="label">Work Value Tracked <span class="kpi-mini-icon">📊</span></div>
          </div>
          <div class="value">${fmtINR(i.totalValue)}</div>
          <div class="sub">across ${i.activeClients} of ${i.totalClients} active clients</div>
          <svg class="kpi-spark-wave purple-wave" viewBox="0 0 100 40" preserveAspectRatio="none">
            <path d="M0,35 Q25,38 45,26 T80,16 T100,10" fill="none" stroke="#8b5cf6" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </div>

        <div class="card kpi kpi-jobs-logged">
          <div class="kpi-mobile-header">
            <div class="kpi-mobile-badge kpi-green-badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
            </div>
            <div class="label">Jobs Logged <span class="kpi-mini-icon">📄</span></div>
          </div>
          <div class="value">${i.totalJobs}</div>
          <div class="sub">${fmtHours(i.totalHours)} of effort tracked</div>
          <svg class="kpi-spark-wave green-wave" viewBox="0 0 100 40" preserveAspectRatio="none">
            <path d="M0,35 Q30,35 60,30 T85,15 T100,10" fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </div>

        <div class="card kpi kpi-overworked">
          <div class="kpi-mobile-header">
            <div class="kpi-mobile-badge kpi-amber-badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            </div>
            <div class="label">Overworked <span class="kpi-mini-icon">⚠️</span></div>
          </div>
          <div class="value" style="color:var(--red)">${i.overworked}</div>
          <div class="sub">team members above 115% capacity</div>
          <svg class="kpi-spark-wave amber-wave" viewBox="0 0 100 40" preserveAspectRatio="none">
            <path d="M0,35 Q20,38 40,25 T70,30 T100,12" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </div>

        <div class="card kpi kpi-underused">
          <div class="kpi-mobile-header">
            <div class="kpi-mobile-badge kpi-rose-badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"></polyline><polyline points="17 18 23 18 23 12"></polyline></svg>
            </div>
            <div class="label">Underused Capacity <span class="kpi-mini-icon">📉</span></div>
          </div>
          <div class="value" style="color:var(--blue)">${i.underused}</div>
          <div class="sub">team members below 55% capacity</div>
          <svg class="kpi-spark-wave rose-wave" viewBox="0 0 100 40" preserveAspectRatio="none">
            <path d="M0,35 Q25,35 45,28 T70,32 T100,14" fill="none" stroke="#f43f5e" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </div>
      </div>
    </section>

    <div class="grid grid-2">
      <section class="block">
        <h2>Work Value by Client</h2>
        <div class="card">${ge(H.clients.slice(0,8).map(e=>[e.name,e.value]))}</div>
      </section>
      <section class="block">
        <h2>Work Value by Service</h2>
        <div class="card">${ge(H.services.slice(0,8).map(e=>[e.name,e.value]),!0)}</div>
      </section>
    </div>

    <section class="block">
      <h2>Team Load at a Glance</h2>
      <div class="card">${H.personnel.filter(e=>e.status!=="inactive").map(at).join("")||'<div class="empty">No personnel yet.</div>'}</div>
    </section>
  `,ce()}function ge(t,i){if(!t.length)return'<div class="empty">No data yet.</div>';const e=Math.max(1,...t.map(a=>a[1]));return t.map(([a,n])=>`
    <div class="bar-row">
      <div>${escapeHtml(a)}</div>
      <div class="bar-track"><div class="bar-fill ${i?"gold":""}" style="width:${(n/e*100).toFixed(1)}%"></div></div>
      <div class="num">${fmtINR(n)}</div>
    </div>`).join("")}function at(t){const i=Math.min(t.utilization,160);return`
    <div style="margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px;">
        <span><strong>${escapeHtml(t.name)}</strong> <span class="muted">${escapeHtml(t.duties||"")}</span></span>
        <span><span class="badge ${t.cls}">${t.label}</span> &nbsp; ${t.utilization.toFixed(0)}%</span>
      </div>
      <div class="gauge-track">
        <div class="gauge-zone" style="left:0;width:25%;background:var(--blue-bg);"></div>
        <div class="gauge-zone" style="left:25%;width:30%;background:var(--green-bg);"></div>
        <div class="gauge-zone" style="left:55%;width:35%;background:var(--amber-bg);"></div>
        <div class="gauge-zone" style="left:90%;width:10%;background:var(--red-bg);"></div>
        <div class="gauge-fill" style="left:${Math.min(i/1.6,99)}%;"></div>
      </div>
    </div>`}function M(t){(!S.assignments||S.assignments.every(e=>!e.personId))&&(S.assignments=ie());const i=S.assignments.reduce((e,a)=>e+(Number(a.percent)||0),0);t.innerHTML=`
    <section class="block">
      <header class="ci360-hero-banner">
        <div class="ci360-hero-left">
          <div class="ci360-hero-icon">➕</div>
          <div class="ci360-hero-title-group">
            <h1 class="ci360-hero-heading">Log New Job & Work Deliverable</h1>
            <p class="ci360-hero-subheading">Record client deliverables, services provided, financial value, and team hour attributions.</p>
          </div>
        </div>
      </header>

      <div class="card log-job-card">
        <div style="margin-bottom:24px;padding-bottom:16px;border-bottom:1px solid var(--border-sm);">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-1);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:16px;">1. Client & Timeline</h3>
          <div class="field" style="margin-bottom:16px;">
            <label>CLIENT *</label>
            <div class="select-with-btn">
              <select id="jClient">
                <option value="">Select client…</option>
                ${y.clients.map(e=>`<option value="${e._id}" ${e._id===S.clientId?"selected":""}>${escapeHtml(e.name)}</option>`).join("")}
              </select>
              <button class="btn ghost small" type="button" id="addNewClientBtn">+ New Client</button>
            </div>
          </div>

          <div class="log-job-row">
            <div class="field" style="margin-bottom:0;">
              <label>START DATE *</label>
              <input type="date" id="jDate" value="${S.date||new Date().toISOString().slice(0,10)}">
            </div>
            <div class="field" style="margin-bottom:0;">
              <label>COMPLETION DATE (OPTIONAL)</label>
              <input type="date" id="jCompletion" value="${S.completion||""}" placeholder="dd.mm.yyyy">
            </div>
          </div>
        </div>

        <div style="margin-bottom:24px;padding-bottom:16px;border-bottom:1px solid var(--border-sm);">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-1);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:16px;">2. Deliverable & Financials</h3>
          <div class="field" style="margin-bottom:16px;">
            <label>SERVICE(S) DELIVERED *</label>
            <div class="select-with-btn">
              <select id="jService">
                <option value="">Select service to add…</option>
                ${y.services.map(e=>`<option value="${e._id}">${escapeHtml(e.name)}</option>`).join("")}
              </select>
              <button class="btn ghost small" type="button" id="addNewServiceBtn">+ New Service</button>
            </div>
            ${S.serviceIds.length?`
              <div class="selected-services-tags" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">
                ${S.serviceIds.map(e=>{const a=y.services.find(n=>n._id===e);return a?`
                    <span class="badge blue" style="display:inline-flex;align-items:center;gap:6px;padding:6px 12px;font-size:12px;border-radius:20px;">
                      ${escapeHtml(a.name)}
                      <span class="remove-service-tag" data-id="${a._id}" style="cursor:pointer;font-weight:bold;margin-left:4px;" title="Remove service">✕</span>
                    </span>
                  `:""}).join("")}
              </div>
            `:""}
          </div>

          <div class="field" style="margin-bottom:16px;">
            <label>JOB VALUE (₹ ATTRIBUTABLE VALUE)</label>
            <input type="number" id="jValue" value="${S.value||""}" placeholder="e.g. 25000" min="0">
          </div>

          <div class="field" style="margin-bottom:0;">
            <label>DELIVERABLE DESCRIPTION & SPECIFICS</label>
            <textarea id="jDesc" placeholder="Describe the scope of work, completed artifacts, or client notes..." style="height:90px;resize:vertical;">${escapeHtml(S.desc||"")}</textarea>
          </div>
        </div>

        <div style="margin-bottom:24px;">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-1);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:16px;">3. Team Work Allocation & Hours</h3>
          <div class="people-assigned-box">
            <div class="people-assigned-headers">
              <div>TEAM MEMBER</div>
              <div>% OF WORK</div>
              <div>HOURS SPENT</div>
              <div></div>
            </div>
            <div id="assignRows">
              ${S.assignments.map((e,a)=>nt(e,a)).join("")}
            </div>
            <button class="btn ghost small" id="addAssignRow" type="button" style="margin-top:10px;">+ Add Team Member</button>
            <div style="margin-top:14px;">
              <div class="assign-total ${i!==100?"warn":""}">
                <span>${i===100?"✓":"⚠️"}</span>
                <span>${i}% of work allocated ${i!==100?"— should total 100%":"(100% Complete)"}</span>
              </div>
            </div>
          </div>
        </div>

        <div style="margin-bottom:24px;padding-bottom:16px;border-bottom:1px solid var(--border-sm);">
          <h3 style="font-size:14px;font-weight:800;color:var(--text-1);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:16px;">4. Briefs &amp; File Attachments</h3>
          ${renderAttachmentUploader({id:"jAttachments",label:"Briefs & Reference Assets",subtitle:"Upload briefs, design mockups, agreements, logos or source files"})}
        </div>

        <div class="form-actions">
          <button class="btn ghost" id="clearJobBtn" type="button">Reset Draft</button>
          <button class="btn gold" id="saveJobBtn" type="button" style="padding:10px 28px;font-size:14px;">Save Job & Dispatch Notifications</button>
        </div>
      </div>
    </section>
  `,ot()}function nt(t,i){return`
    <div class="person-assign-row" data-idx="${i}">
      <div class="field">
        <select class="a-person">
          <option value="">Select…</option>
          ${y.personnel.map(e=>`<option value="${e._id}" ${e._id===t.personId?"selected":""}>${escapeHtml(e.name)}${e.duties?` (${escapeHtml(e.duties)})`:""}</option>`).join("")}
        </select>
      </div>
      <div class="field">
        <input type="number" class="a-percent" value="${t.percent!=null?t.percent:""}" placeholder="100" min="0" max="100">
      </div>
      <div class="field">
        <input type="number" class="a-hours" value="${t.hours||""}" placeholder="e.g. 3.5" min="0" step="0.5">
      </div>
      <div style="display:flex;justify-content:center;">
        <button class="btn-remove-person a-remove" type="button" title="Remove person">✕</button>
      </div>
    </div>
  `}function ot(){const t=document.getElementById("jClient");t&&(t.onchange=d=>S.clientId=d.target.value);const i=document.getElementById("addNewClientBtn");i&&(i.onclick=()=>{const d=openModal(`
        <h3>Add New Client</h3>
        <div class="field">
          <label>Client Name *</label>
          <input type="text" id="newClientName" placeholder="e.g. Acme Corp">
        </div>
        <div class="field">
          <label>Notes (optional)</label>
          <input type="text" id="newClientNotes" placeholder="Notes...">
        </div>
        <div class="modal-actions">
          <button class="btn ghost" id="mCancel">Cancel</button>
          <button class="btn gold" id="mSave">Add Client</button>
        </div>
      `);d.querySelector("#mCancel").onclick=()=>d.remove(),d.querySelector("#mSave").onclick=async()=>{const v=d.querySelector("#newClientName").value.trim(),p=d.querySelector("#newClientNotes").value.trim();if(!v){flashToast("Client name is required",!0);return}try{const k=await apiPost("/clients",{name:v,notes:p});await B(),S.clientId=k._id,flashToast("Client added"),d.remove(),M(document.getElementById("content"))}catch(k){flashToast(k.message,!0)}}});const e=document.getElementById("jDate");e&&(e.onchange=d=>S.date=d.target.value);const a=document.getElementById("jCompletion");a&&(a.onchange=d=>S.completion=d.target.value);const n=document.getElementById("jService");n&&(n.onchange=d=>{const v=d.target.value;v&&(S.serviceIds.includes(v)||S.serviceIds.push(v),M(document.getElementById("content")))}),document.querySelectorAll(".remove-service-tag").forEach(d=>{d.onclick=v=>{v.stopPropagation();const p=d.dataset.id;S.serviceIds=S.serviceIds.filter(k=>k!==p),M(document.getElementById("content"))}});const s=document.getElementById("addNewServiceBtn");s&&(s.onclick=()=>{const d=openModal(`
        <h3>Add New Service</h3>
        <div class="field">
          <label>Service Name *</label>
          <input type="text" id="newServiceName" placeholder="e.g. AR / VR Development">
        </div>
        <div class="modal-actions">
          <button class="btn ghost" id="mCancel">Cancel</button>
          <button class="btn gold" id="mSave">Add Service</button>
        </div>
      `);d.querySelector("#mCancel").onclick=()=>d.remove(),d.querySelector("#mSave").onclick=async()=>{const v=d.querySelector("#newServiceName").value.trim();if(!v){flashToast("Service name is required",!0);return}try{const p=await apiPost("/services",{name:v});await B(),S.serviceIds.includes(p._id)||S.serviceIds.push(p._id),flashToast("Service added"),d.remove(),M(document.getElementById("content"))}catch(p){flashToast(p.message,!0)}}});const r=document.getElementById("jDesc");r&&(r.oninput=d=>S.desc=d.target.value);const m=document.getElementById("jValue");m&&(m.oninput=d=>S.value=d.target.value),document.querySelectorAll(".person-assign-row").forEach(d=>{const v=Number(d.dataset.idx),p=d.querySelector(".a-person");p&&(p.onchange=c=>S.assignments[v].personId=c.target.value);const k=d.querySelector(".a-percent");k&&(k.oninput=c=>{S.assignments[v].percent=c.target.value,lt()});const x=d.querySelector(".a-hours");x&&(x.oninput=c=>S.assignments[v].hours=c.target.value);const l=d.querySelector(".a-remove");l&&(l.onclick=()=>{S.assignments.length>1&&(S.assignments.splice(v,1),M(document.getElementById("content")))})});const b=document.getElementById("addAssignRow");b&&(b.onclick=()=>{S.assignments.push({personId:"",percent:0,hours:""}),M(document.getElementById("content"))}),bindAttachmentUploader("jAttachments",{existing:S.attachments||[]});const u=document.getElementById("clearJobBtn");u&&(u.onclick=()=>{S={title:"",assignments:ie(),serviceIds:[],clientId:"",date:new Date().toISOString().slice(0,10),completion:"",value:"",desc:"",attachments:[]},setUploaderAttachments("jAttachments",[]),M(document.getElementById("content"))});const o=document.getElementById("saveJobBtn");o&&(o.onclick=async()=>{try{if(typeof Notification<"u"&&Notification.permission==="default")try{await Notification.requestPermission()}catch{}if(!S.clientId){flashToast("Please select a client",!0);return}if(!S.serviceIds||!S.serviceIds.length){flashToast("Please select at least one service",!0);return}const d=S.assignments.filter(c=>c.personId);if(!d.length){flashToast("Please assign at least one person",!0);return}for(const c of d)if(c.hours===""||c.hours==null){flashToast("Enter hours spent for every assigned person",!0);return}const v=y.clients.find(c=>c._id===S.clientId),k=y.services.filter(c=>S.serviceIds.includes(c._id)).map(c=>c.name).join(", "),x=S.title||(v?`${v.name} — ${k||"Deliverable"}`:k||"Untitled Job"),l=getUploaderAttachments("jAttachments");await apiPost("/jobs",{title:x,clientId:S.clientId,serviceIds:S.serviceIds,date:S.date||new Date().toISOString().slice(0,10),completionDate:S.completion||null,value:Number(S.value)||0,description:S.desc||"",assignments:d,attachments:l}),flashToast("Job saved successfully! 📁"),typeof window.ci360FetchNotifications=="function"&&window.ci360FetchNotifications(),S={title:"",assignments:ie(),serviceIds:[],clientId:"",date:new Date().toISOString().slice(0,10),completion:"",value:"",desc:"",attachments:[]},$.tab="jobs",T()}catch(d){flashToast(d.message,!0)}})}function lt(){const t=S.assignments.reduce((e,a)=>e+(Number(a.percent)||0),0),i=document.querySelector(".assign-total");i&&(i.textContent=`${t}% of work allocated ${t!==100?"— should total 100%":"✓"}`,i.classList.toggle("warn",t!==100))}async function rt(t){let i=await apiGet("/jobs");i.sort((e,a)=>new Date(a.date)-new Date(e.date)),$.jobsFilter==="progress"&&(i=i.filter(e=>!e.completionDate)),$.jobsFilter==="done"&&(i=i.filter(e=>e.completionDate)),t.innerHTML=`
    <section class="block">
      <header class="ci360-hero-banner">
        <div class="ci360-hero-left">
          <div class="ci360-hero-icon">📁</div>
          <div class="ci360-hero-title-group">
            <h1 class="ci360-hero-heading">All Jobs & Projects</h1>
            <p class="ci360-hero-subheading">Comprehensive pipeline of all client deliverables, status, and assigned personnel</p>
          </div>
        </div>
        <div class="ci360-hero-actions">
          <button class="btn primary" onclick="ui.tab='logjob';render()" type="button" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
            <span>➕ Log New Job</span>
          </button>
        </div>
      </header>
      <div style="margin-bottom:14px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
        <button class="pchip ${$.jobsFilter==="all"?"active":""}" data-jf="all">All (${i.length})</button>
        <button class="pchip ${$.jobsFilter==="progress"?"active":""}" data-jf="progress">In Progress</button>
        <button class="pchip ${$.jobsFilter==="done"?"active":""}" data-jf="done">Completed</button>
      </div>
      ${i.length===0?'<div class="empty">No jobs logged yet.</div>':`
      <div class="card" style="overflow-x:auto;">
        <table>
          <thead><tr><th>Job Title</th><th>Files &amp; Artifacts</th><th>Start</th><th>Status &amp; Sign-Off</th><th>Client</th><th>Service(s)</th><th>Assigned Personnel</th><th class="num">Hours</th><th style="text-align:right;">Actions</th></tr></thead>
          <tbody>
          ${i.map(e=>{const a=e.status==="Completed",n=(e.assignments||[]).map(m=>`${escapeHtml(Ce(m.personId))} (${m.percent}%)`).join(", "),s=(e.attachments||[]).length,r=(e.deliverables||[]).length;return`<tr>
              <td><strong>${escapeHtml(e.title||"Untitled Job")}</strong></td>
              <td>
                <div style="display:flex;gap:4px;align-items:center;flex-wrap:wrap">
                  ${s?`<button type="button" class="btn ghost small view-job-files" data-id="${e._id}" title="View ${s} Brief Attachments" style="padding:2px 6px;font-size:11px"><span class="badge blue" style="font-size:10.5px">📎 ${s} Brief</span></button>`:""}
                  ${r?`<button type="button" class="btn ghost small view-job-files" data-id="${e._id}" title="View ${r} Finished Deliverables" style="padding:2px 6px;font-size:11px"><span class="badge green" style="font-size:10.5px">📦 ${r} Work</span></button>`:""}
                  ${!s&&!r?'<span class="muted" style="font-size:11px">—</span>':""}
                </div>
              </td>
              <td>${fmtDate(e.date)}</td>
              <td>
                <div style="display:flex;flex-direction:column;gap:3px;align-items:flex-start">
                  <button class="btn ${a?"ghost":"gold"} small toggle-status-btn" data-id="${e._id}" data-done="${a}" style="padding:2px 7px;font-size:11px;cursor:pointer;">
                    <span class="badge ${a?"green":e.status==="Needs Revision"||e.status==="Denied"?"red":"amber"}">${a?"Completed":e.status==="Needs Revision"?"Needs Revision":e.status==="Denied"?"Denied":"In Progress"}</span>
                  </button>
                  ${e.clientApproval&&e.clientApproval.status==="Approved"?`<span style="font-size:10px;font-weight:700;color:var(--green-500)">✓ Client Approved ${e.clientApproval.rating?`(${e.clientApproval.rating}★)`:""}</span>`:e.clientApproval&&e.clientApproval.status==="Revision Requested"?`<span style="font-size:10px;font-weight:700;color:var(--amber-500)">↺ Revision Req.</span>
                   <button type="button" class="btn gold small admin-resubmit-btn" data-id="${e._id}" data-title="${escapeHtml(e.title||"Job")}" data-reason="${escapeHtml(e.clientApproval?.feedback||"")}" data-type="revision" style="margin-top:3px;padding:2px 7px;font-size:10px;font-weight:700">🔁 Resubmit</button>`:e.clientApproval&&e.clientApproval.isRevised?'<span style="font-size:10px;font-weight:700;color:var(--brand-500)">📦 Revised — Awaiting Re-approval</span>':e.status==="Denied"||e.clientApproval?.status==="Denied"?`<span style="font-size:10px;font-weight:700;color:var(--red-500)" title="Reason: ${escapeHtml(e.clientApproval?.deniedReason||"")}">❌ Denied</span>
                   <button type="button" class="btn gold small admin-resubmit-btn" data-id="${e._id}" data-title="${escapeHtml(e.title||"Job")}" data-reason="${escapeHtml(e.clientApproval?.deniedReason||"")}" data-type="denial" style="margin-top:3px;padding:2px 7px;font-size:10px;font-weight:700">🔁 Resubmit</button>`:""}
                </div>
              </td>
              <td>${escapeHtml(de(e.clientId))}</td>
              <td>${(e.serviceNames||[]).map(m=>`<span class="badge gray">${escapeHtml(m)}</span>`).join(" ")}</td>
              <td class="assign-cell-click" data-id="${e._id}" style="cursor:pointer;" title="Click to assign or change personnel">
                ${n||'<span class="muted">Unassigned</span>'}
                <span style="font-size:11px;color:var(--gold-600);margin-left:4px;">✏️</span>
              </td>
              <td class="num">${fmtHours((e.assignments||[]).reduce((m,b)=>m+(Number(b.hours)||0),0))}</td>
              <td style="text-align:right;white-space:nowrap;">
                <button class="btn ghost small job-ticket-btn" data-id="${e._id}" title="Support Tickets linked to this Job" style="margin-right:4px;padding:3px 8px;font-size:11px;">🎫 Ticket</button>
                <button class="btn ghost small view-job-files" data-id="${e._id}" style="margin-right:4px;padding:3px 8px;font-size:11px;">📁 Files</button>
                <button class="btn ghost small edit-job" data-id="${e._id}" style="margin-right:4px;padding:3px 8px;font-size:11px;">Assign / Edit</button>
                <button class="btn danger small del-job" data-id="${e._id}" style="padding:3px 8px;font-size:11px;">Delete</button>
              </td>
            </tr>`}).join("")}
          </tbody>
        </table>
      </div>`}
    </section>
  `,document.querySelectorAll("[data-jf]").forEach(e=>e.onclick=()=>{$.jobsFilter=e.dataset.jf,T()}),document.querySelectorAll(".job-ticket-btn").forEach(e=>{e.onclick=()=>{window.ci360NavTab("tickets",{jobId:e.dataset.id})}}),document.querySelectorAll(".admin-resubmit-btn").forEach(e=>{e.onclick=()=>yt(e.dataset.id,e.dataset.title,e.dataset.reason,e.dataset.type)}),document.querySelectorAll(".view-job-files").forEach(e=>{e.onclick=()=>{const a=e.dataset.id,n=i.find(b=>b._id===a);if(!n)return;const s=encodeURIComponent(JSON.stringify(n.attachments||[])),r=encodeURIComponent(JSON.stringify(n.deliverables||[])),m=openModal(`
        <div style="margin-bottom:14px;border-bottom:1px solid var(--border-sm);padding-bottom:10px">
          <h3 style="margin-bottom:4px">📁 Job Files &amp; Artifacts</h3>
          <div style="font-size:12.5px;color:var(--text-3)">${escapeHtml(n.title||"Untitled Job")}</div>
        </div>

        ${n.clientApproval?.status==="Revision Requested"||n.status==="Needs Revision"?`
          <div style="background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.3);border-radius:var(--r-sm);padding:10px 14px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
            <div>
              <strong style="color:var(--amber-500);font-size:12.5px;display:flex;align-items:center;gap:6px">
                <span>⚠️</span> Client Requested Changes / Revision
              </strong>
              <div style="font-size:12px;color:var(--text-1);margin-top:3px">"${escapeHtml(n.clientApproval?.feedback||"Revision requested")}"</div>
            </div>
            <button type="button" class="btn gold small" onclick="openAdminResubmitModal('${n._id}', '${escapeHtml(n.title||"Job")}', '${escapeHtml(n.clientApproval?.feedback||"")}', 'revision')" style="font-weight:700">
              🔁 Resubmit Revised Work
            </button>
          </div>
        `:n.status==="Denied"||n.clientApproval?.status==="Denied"?`
          <div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:var(--r-sm);padding:10px 14px;margin-bottom:16px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px">
            <div>
              <strong style="color:var(--red-500);font-size:12.5px;display:flex;align-items:center;gap:6px">
                <span>❌</span> Job Denied by Client
              </strong>
              <div style="font-size:12px;color:var(--text-1);margin-top:3px">"${escapeHtml(n.clientApproval?.deniedReason||"Job denied")}"</div>
            </div>
            <button type="button" class="btn gold small" onclick="openAdminResubmitModal('${n._id}', '${escapeHtml(n.title||"Job")}', '${escapeHtml(n.clientApproval?.deniedReason||"")}', 'denial')" style="font-weight:700">
              🔁 Resubmit Corrected Work
            </button>
          </div>
        `:""}

        <div style="margin-bottom:16px">
          <h4 style="font-size:13px;font-weight:700;color:var(--text-1);margin-bottom:8px">📎 Briefs &amp; Initial Client Assets (${(n.attachments||[]).length})</h4>
          ${n.attachments&&n.attachments.length?`
            <div data-attachments="${s}">
              ${renderAttachmentChips(n.attachments)}
            </div>
          `:'<div style="font-size:12px;color:var(--text-4);font-style:italic">No brief attachments uploaded.</div>'}
        </div>

        <div style="margin-bottom:20px">
          <h4 style="font-size:13px;font-weight:700;color:var(--text-1);margin-bottom:8px">📦 Completed Deliverables &amp; Proofs (${(n.deliverables||[]).length})</h4>
          ${n.deliverables&&n.deliverables.length?`
            <div data-attachments="${r}">
              ${renderAttachmentChips(n.deliverables)}
            </div>
          `:'<div style="font-size:12px;color:var(--text-4);font-style:italic">No completed deliverables attached yet.</div>'}
        </div>

        <div style="background:var(--bg-elevated);border:1px solid var(--border-sm);border-radius:var(--r-md);padding:14px;margin-bottom:16px">
          <h4 style="font-size:13px;font-weight:700;color:var(--text-1);margin-bottom:6px">+ Upload Deliverables to Job</h4>
          <p style="font-size:11.5px;color:var(--text-3);margin-bottom:10px">Add completed artifacts, links, or finalized files for this job</p>
          <div class="field" style="margin-bottom:10px">
            <label>Deliverable Notes / Version description</label>
            <input type="text" id="mDelNote" placeholder="e.g. Final Website build, Video Cut v2 (color graded)" />
          </div>
          <div class="field" style="margin-bottom:10px">
            <label style="font-weight:700;color:var(--brand-500)">🌐 Live Deliverable URL / Website Link (Optional)</label>
            <input type="url" id="mDelUrl" placeholder="https://example.com, Figma link, staging site, Google Drive..." style="width:100%;box-sizing:border-box" />
            <span style="font-size:11px;color:var(--text-4)">For live websites, applications, Figma links or cloud files</span>
          </div>
          ${renderAttachmentUploader({id:"mDelUpload",label:"Upload Deliverable Files (Optional if URL provided)",subtitle:"Upload exported videos, PSDs, PDFs, spreadsheets, or images"})}
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-top:12px">
            <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;color:var(--text-2);cursor:pointer;font-weight:600">
              <input type="checkbox" id="mDelMarkComplete" checked style="cursor:pointer;width:14px;height:14px;accent-color:var(--brand-600)">
              <span>Mark Work Completed &amp; Send to Client for Approval</span>
            </label>
            <button type="button" class="btn gold small" id="mDelSaveBtn">Save Deliverables &amp; Send to Client</button>
          </div>
        </div>

        <div class="modal-actions">
          <button class="btn ghost" id="mCloseFiles">Close</button>
        </div>
      `);bindAttachmentUploader("mDelUpload"),m.querySelector("#mDelSaveBtn").onclick=async()=>{const b=getUploaderAttachments("mDelUpload"),u=m.querySelector("#mDelNote").value.trim(),o=(m.querySelector("#mDelUrl")||{}).value?.trim()||"",d=m.querySelector("#mDelMarkComplete")?.checked??!0,v=b.map(p=>({...p,notes:u}));if(o){let p=o;/^https?:\/\//i.test(p)||(p="https://"+p),v.unshift({name:u?`${u} (Live URL)`:"Live Deliverable URL / Website",url:p,type:"url",size:0,notes:u||"Live URL"})}if(!v.length){flashToast("Please enter a deliverable URL or select files",!0);return}try{await apiPost(`/jobs/${a}/deliverables`,{deliverables:v,markComplete:d}),flashToast(d?"Deliverables added & sent to Client for Approval! 📦🎉":"Deliverables added! 📦"),m.remove(),T()}catch(p){flashToast(p.message,!0)}},m.querySelector("#mCloseFiles").onclick=()=>m.remove()}}),document.querySelectorAll(".edit-job, .assign-cell-click").forEach(e=>{e.onclick=()=>{const a=e.dataset.id,n=i.find(s=>s._id===a);n&&dt(n,()=>T())}}),document.querySelectorAll(".toggle-status-btn").forEach(e=>e.onclick=async()=>{const a=e.dataset.id,n=e.dataset.done==="false",s=i.find(m=>m._id===a);let r=s?s.completionDate:null;n&&!r&&(r=new Date().toISOString().slice(0,10)),await apiPut("/jobs/"+a,{status:n?"Completed":"In Progress",completionDate:r}),flashToast(n?"Job marked as Completed!":"Job marked as In Progress"),T()}),document.querySelectorAll(".del-job").forEach(e=>e.onclick=async()=>{confirm("Delete this job?")&&(await apiDelete("/jobs/"+e.dataset.id),flashToast("Deleted"),T())})}function dt(t,i){let e={title:t.title||"",clientId:t.clientId?t.clientId._id||t.clientId:"",serviceIds:t.serviceIds?t.serviceIds.map(f=>f._id||f):[],date:t.date?new Date(t.date).toISOString().slice(0,10):new Date().toISOString().slice(0,10),completionDate:t.completionDate?new Date(t.completionDate).toISOString().slice(0,10):"",status:t.status||"In Progress",priority:t.priority||"Medium",value:t.value!=null?t.value:"",description:t.description||"",preferredPersonId:t.preferredPersonId?t.preferredPersonId._id||t.preferredPersonId:"",assignments:t.assignments&&t.assignments.length?t.assignments.map(f=>({personId:String(f.personId._id||f.personId),percent:f.percent!=null?f.percent:0,hours:f.hours!=null?f.hours:0})):ie()};function a(){return e.serviceIds.length?e.serviceIds.map(f=>{const N=y.services.find(I=>String(I._id)===String(f));return N?`
        <span class="badge blue" style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;font-size:12px;border-radius:20px;">
          ${escapeHtml(N.name)}
          <span class="m-remove-service" data-id="${N._id}" style="cursor:pointer;font-weight:bold;margin-left:4px;" title="Remove service">✕</span>
        </span>
      `:""}).join(""):'<span class="muted" style="font-size:12px;">No services selected</span>'}function n(){return e.assignments.map((f,N)=>`
      <div class="m-person-assign-row" data-idx="${N}" style="display:grid;grid-template-columns:2fr 1fr 1fr 32px;gap:8px;align-items:center;margin-bottom:8px;">
        <div class="field" style="margin-bottom:0;">
          <select class="m-a-person" style="padding:6px 8px;font-size:13px;width:100%;">
            <option value="">Select team member…</option>
            ${y.personnel.map(I=>`<option value="${I._id}" ${String(I._id)===String(f.personId)?"selected":""}>${escapeHtml(I.name)}${I.duties?` (${escapeHtml(I.duties)})`:""}</option>`).join("")}
          </select>
        </div>
        <div class="field" style="margin-bottom:0;">
          <input type="number" class="m-a-percent" value="${f.percent!=null?f.percent:""}" placeholder="100" min="0" max="100" style="padding:6px 8px;font-size:13px;width:100%;">
        </div>
        <div class="field" style="margin-bottom:0;">
          <input type="number" class="m-a-hours" value="${f.hours!=null?f.hours:""}" placeholder="0" min="0" step="0.5" style="padding:6px 8px;font-size:13px;width:100%;">
        </div>
        <div style="display:flex;justify-content:center;">
          <button class="btn-remove-person m-a-remove" type="button" title="Remove person" style="cursor:pointer;background:none;border:none;color:var(--red);font-weight:bold;font-size:16px;">✕</button>
        </div>
      </div>
    `).join("")}const s=openModal(`
    <div style="max-height:85vh;overflow-y:auto;padding-right:4px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;border-bottom:1px solid var(--border-sm);padding-bottom:12px;">
        <div>
          <h3 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">Assign Personnel & Edit Job</h3>
          <p style="margin:2px 0 0 0;font-size:12px;color:var(--text-3);">Assign or change assigned team members and update job details.</p>
        </div>
        <button type="button" class="btn ghost small" id="mCloseJobEdit" style="font-size:16px;line-height:1;padding:4px 8px;">✕</button>
      </div>

      <div class="field" style="margin-bottom:14px;">
        <label>JOB TITLE *</label>
        <input type="text" id="mEditTitle" value="${escapeHtml(e.title)}" placeholder="Job Title...">
      </div>

      <div class="grid grid-2" style="gap:12px;margin-bottom:14px;">
        <div class="field" style="margin-bottom:0;">
          <label>CLIENT *</label>
          <select id="mEditClient">
            <option value="">Select client…</option>
            ${y.clients.map(f=>`<option value="${f._id}" ${String(f._id)===String(e.clientId)?"selected":""}>${escapeHtml(f.name)}</option>`).join("")}
          </select>
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>STATUS</label>
          <select id="mEditStatus">
            <option value="In Progress" ${e.status==="In Progress"?"selected":""}>In Progress</option>
            <option value="Completed" ${e.status==="Completed"?"selected":""}>Completed</option>
          </select>
        </div>
      </div>

      <div class="grid grid-2" style="gap:12px;margin-bottom:14px;">
        <div class="field" style="margin-bottom:0;">
          <label>START DATE *</label>
          <input type="date" id="mEditDate" value="${e.date}">
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>COMPLETION DATE</label>
          <input type="date" id="mEditCompletionDate" value="${e.completionDate}">
        </div>
      </div>

      <div class="field" style="margin-bottom:14px;">
        <label>SERVICE(S) DELIVERED *</label>
        <select id="mEditServiceSelect">
          <option value="">Select service to add…</option>
          ${y.services.map(f=>`<option value="${f._id}">${escapeHtml(f.name)}</option>`).join("")}
        </select>
        <div id="mEditServicesTags" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;">
          ${a()}
        </div>
      </div>

      <div class="grid grid-2" style="gap:12px;margin-bottom:14px;">
        <div class="field" style="margin-bottom:0;">
          <label>PRIORITY</label>
          <select id="mEditPriority">
            <option value="Medium" ${e.priority==="Medium"?"selected":""}>Medium</option>
            <option value="High" ${e.priority==="High"?"selected":""}>High</option>
            <option value="Urgent" ${e.priority==="Urgent"?"selected":""}>Urgent</option>
          </select>
        </div>
        <div class="field" style="margin-bottom:0;">
          <label>JOB VALUE (₹)</label>
          <input type="number" id="mEditValue" value="${e.value}" placeholder="0" min="0">
        </div>
      </div>

      <div class="field" style="margin-bottom:16px;">
        <label>DESCRIPTION / SCOPE</label>
        <textarea id="mEditDesc" style="height:70px;resize:vertical;" placeholder="Deliverable details...">${escapeHtml(e.description)}</textarea>
      </div>

      <!-- FILE ATTACHMENTS & DELIVERABLES -->
      <div style="background:var(--bg-card);padding:14px;border-radius:8px;border:1px solid var(--border-sm);margin-bottom:16px;">
        <h4 style="margin:0 0 12px 0;font-size:14px;font-weight:700;color:var(--text-1);">📎 Job Briefs &amp; Initial Assets</h4>
        ${renderAttachmentUploader({id:"mEditAttachments",label:"Brief Attachments",subtitle:"Upload briefs, design mockups, agreements or logos"})}
      </div>

      <div style="background:var(--bg-card);padding:14px;border-radius:8px;border:1px solid var(--border-sm);margin-bottom:20px;">
        <h4 style="margin:0 0 12px 0;font-size:14px;font-weight:700;color:var(--text-1);">📦 Completed Deliverables &amp; Output Files</h4>
        ${renderAttachmentUploader({id:"mEditDeliverables",label:"Finished Deliverables",subtitle:"Upload completed exports, videos, PSDs, PDFs, or spreadsheets"})}
      </div>

      <!-- ASSIGN PERSONNEL SECTION -->
      <div style="background:var(--bg-elevated);padding:14px;border-radius:8px;border:1px solid var(--border-sm);margin-bottom:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h4 style="margin:0;font-size:14px;font-weight:700;color:var(--navy-900);">👥 Assigned Personnel (Multiple Allowed)</h4>
          <span style="font-size:11px;color:var(--text-3);">Add or change team members assigned to this job</span>
        </div>

        <div style="display:grid;grid-template-columns:2fr 1fr 1fr 32px;gap:8px;font-size:11px;font-weight:700;color:var(--text-3);margin-bottom:6px;text-transform:uppercase;">
          <div>Team Member</div>
          <div>% of Work</div>
          <div>Hours Spent</div>
          <div></div>
        </div>

        <div id="mEditAssignRows">
          ${n()}
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn ghost small" id="mAddAssignRow">+ Add Team Member</button>
          <div id="mAssignTotalInfo" class="assign-total" style="font-size:12px;font-weight:600;"></div>
        </div>
      </div>

      <div class="modal-actions" style="margin-top:16px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          ${z?.role==="superadmin"?`
            <button type="button" class="btn danger" id="mEditDeleteJob" style="padding:8px 16px;">🗑️ Delete Job</button>
          `:""}
        </div>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn ghost" id="mEditCancel">Cancel</button>
          <button type="button" class="btn gold" id="mEditSave" style="padding:8px 20px;">Save & Update Assignments</button>
        </div>
      </div>
    </div>
  `),r=s.querySelector(".modal");r&&(r.style.maxWidth="680px"),bindAttachmentUploader("mEditAttachments",{existing:t.attachments||[]}),bindAttachmentUploader("mEditDeliverables",{existing:t.deliverables||[]});const m=()=>{const f=e.assignments.reduce((I,j)=>I+(Number(j.percent)||0),0),N=s.querySelector("#mAssignTotalInfo");N&&(N.innerHTML=f===100?'<span style="color:var(--green, #10b981);">✓ 100% Allocated</span>':`<span style="color:var(--amber, #f59e0b);">⚠️ ${f}% Allocated (should be 100%)</span>`)},b=()=>{s.querySelectorAll(".m-remove-service").forEach(f=>{f.onclick=()=>{const N=f.dataset.id;e.serviceIds=e.serviceIds.filter(I=>String(I)!==String(N)),s.querySelector("#mEditServicesTags").innerHTML=a(),b()}})},u=()=>{s.querySelectorAll(".m-person-assign-row").forEach(f=>{const N=Number(f.dataset.idx),I=f.querySelector(".m-a-person");I&&(I.onchange=F=>e.assignments[N].personId=F.target.value);const j=f.querySelector(".m-a-percent");j&&(j.oninput=F=>{e.assignments[N].percent=F.target.value,m()});const X=f.querySelector(".m-a-hours");X&&(X.oninput=F=>e.assignments[N].hours=F.target.value);const Z=f.querySelector(".m-a-remove");Z&&(Z.onclick=()=>{e.assignments.length>1?(e.assignments.splice(N,1),s.querySelector("#mEditAssignRows").innerHTML=n(),u(),m()):flashToast("Job must have at least one team member row",!0)})})},o=s.querySelector("#mCloseJobEdit"),d=s.querySelector("#mEditCancel");o&&(o.onclick=()=>s.remove()),d&&(d.onclick=()=>s.remove());const v=s.querySelector("#mEditDeleteJob");v&&(v.onclick=async()=>{const f=t.title||"this job";if(confirm(`Are you sure you want to delete "${f}"?
(It will be safely retained in the database archive.)`))try{await apiDelete("/jobs/"+t._id),flashToast("Job deleted"),s.remove(),i&&i()}catch(N){flashToast(N.message,!0)}});const p=s.querySelector("#mEditTitle");p&&(p.oninput=f=>e.title=f.target.value);const k=s.querySelector("#mEditClient");k&&(k.onchange=f=>e.clientId=f.target.value);const x=s.querySelector("#mEditStatus");x&&(x.onchange=f=>e.status=f.target.value);const l=s.querySelector("#mEditDate");l&&(l.onchange=f=>e.date=f.target.value);const c=s.querySelector("#mEditCompletionDate");c&&(c.onchange=f=>e.completionDate=f.target.value);const h=s.querySelector("#mEditPriority");h&&(h.onchange=f=>e.priority=f.target.value);const A=s.querySelector("#mEditValue");A&&(A.oninput=f=>e.value=f.target.value);const g=s.querySelector("#mEditDesc");g&&(g.oninput=f=>e.description=f.target.value);const w=s.querySelector("#mEditServiceSelect");w&&(w.onchange=f=>{const N=f.target.value;N&&!e.serviceIds.map(String).includes(String(N))&&(e.serviceIds.push(N),s.querySelector("#mEditServicesTags").innerHTML=a(),b()),w.value=""}),b(),u(),m();const E=s.querySelector("#mAddAssignRow");E&&(E.onclick=()=>{e.assignments.push({personId:"",percent:0,hours:0}),s.querySelector("#mEditAssignRows").innerHTML=n(),u(),m()});const R=s.querySelector("#mEditSave");R&&(R.onclick=async()=>{try{if(!e.clientId){flashToast("Client is required",!0);return}if(!e.serviceIds||!e.serviceIds.length){flashToast("At least one service is required",!0);return}const f=e.assignments.filter(q=>q.personId&&String(q.personId).trim()!=="");if(!f.length){flashToast("Please select at least one assigned team member",!0);return}for(const q of f)if(q.hours===""||q.hours==null){flashToast("Enter hours spent for every assigned person",!0);return}const N=y.clients.find(q=>String(q._id)===String(e.clientId)),j=y.services.filter(q=>e.serviceIds.map(String).includes(String(q._id))).map(q=>q.name).join(", "),X=e.title||(N?`${N.name} — ${j||"Deliverable"}`:j||"Untitled Job"),Z=getUploaderAttachments("mEditAttachments"),F=getUploaderAttachments("mEditDeliverables");await apiPut("/jobs/"+t._id,{title:X,clientId:e.clientId,serviceIds:e.serviceIds,date:e.date,completionDate:e.completionDate||null,status:e.status,priority:e.priority,value:Number(e.value)||0,description:e.description||"",assignments:f,attachments:Z,deliverables:F});const xt=f.map(q=>Ce(q.personId)).join(", ");flashToast("Job updated & saved! 📁"),s.remove(),i&&i()}catch(f){flashToast(f.message,!0)}finally{R.disabled=!1,R.textContent="Save & Update Assignments"}})}async function ct(t){H=await apiGet("/dashboard/admin?period="+$.period),t.innerHTML=`
    <section class="block">
      <header class="ci360-hero-banner">
        <div class="ci360-hero-left">
          <div class="ci360-hero-icon">💼</div>
          <div class="ci360-hero-title-group">
            <h1 class="ci360-hero-heading">Client Breakdown & Analytics</h1>
            <p class="ci360-hero-subheading">Track portfolio value, deliverable volume, and effort invested by client</p>
          </div>
        </div>
        <div class="ci360-hero-actions">
          ${Ee()}
        </div>
      </header>
      <div class="grid grid-3">
        ${H.clients.map(i=>`
          <div class="card">
            <h3 style="font-size:17px;">${escapeHtml(i.name)}</h3>
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span class="muted">Work Value</span><strong>${fmtINR(i.value)}</strong></div>
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span class="muted">Jobs</span><strong>${i.jobCount}</strong></div>
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span class="muted">Effort</span><strong>${fmtHours(i.hours)}</strong></div>
            <div style="display:flex;justify-content:space-between;"><span class="muted">People Involved</span><strong>${i.peopleCount}</strong></div>
          </div>`).join("")||'<div class="empty">No clients yet.</div>'}
      </div>
    </section>`,ce()}async function le(t){H=await apiGet("/dashboard/admin?period="+$.period);const i=z?.role==="superadmin";t.innerHTML=`
    <section class="block">
      <header class="ci360-hero-banner">
        <div class="ci360-hero-left">
          <div class="ci360-hero-icon">👥</div>
          <div class="ci360-hero-title-group">
            <h1 class="ci360-hero-heading">Team Performance & Personnel</h1>
            <p class="ci360-hero-subheading">Track team workload, billable utilization, and work credit attribution</p>
          </div>
        </div>
        <div class="ci360-hero-actions">
          ${Ee()}
        </div>
      </header>
      <div class="card table-card" style="padding:0;overflow:hidden">
        <div class="table-wrapper">
          <table><thead><tr>
            <th style="padding-left:22px">Person</th>
            <th>Duties</th>
            <th>Status</th>
            <th class="num">Hours</th>
            <th class="num">Utilization</th>
            <th class="num">Jobs</th>
            <th class="num">Work Credit</th>
            ${i?'<th class="num" style="padding-right:22px;text-align:right">Actions</th>':""}
          </tr></thead>
          <tbody>${H.personnel.map(e=>{const a=(e.status||"active").toLowerCase(),n=e.personId||e._id;return`<tr>
              <td style="padding-left:22px"><strong>${escapeHtml(e.name)}</strong></td><td class="muted">${escapeHtml(e.duties||"")}</td>
              <td>
                <select class="person-status-sel" data-id="${n}" style="padding:4px 10px;font-size:12.5px;font-weight:700;border-radius:6px;border:1px solid var(--border-sm);background:var(--bg-input);color:var(--text-1);cursor:pointer;">
                  <option value="active" ${a==="active"?"selected":""}>🟢 Active</option>
                  <option value="work from home" ${a==="work from home"||a==="wfh"?"selected":""}>🏠 Work From Home</option>
                  <option value="on leave" ${a==="on leave"||a==="pn leave"?"selected":""}>🏖️ On Leave</option>
                </select>
              </td>
              <td class="num">${fmtHours(e.hours)}</td>
              <td class="num"><span class="badge ${e.cls}">${e.label}</span> ${e.utilization.toFixed(0)}%</td>
              <td class="num">${e.jobCount}</td>
              <td class="num">${fmtINR(e.revenue)}</td>
              ${i?`
                <td class="num" style="padding-right:22px;text-align:right;white-space:nowrap">
                  <div style="display:inline-flex;gap:6px;align-items:center;justify-content:flex-end">
                    <button class="btn ghost small edit-person-direct" data-id="${n}" style="padding:3px 8px;font-size:11.5px">Edit</button>
                    <button class="btn danger small del-person-direct" data-id="${n}" style="padding:3px 8px;font-size:11.5px">Remove</button>
                  </div>
                </td>
              `:""}
            </tr>`}).join("")}</tbody></table>
        </div>
      </div>
    </section>`,ce(),document.querySelectorAll(".person-status-sel").forEach(e=>{e.onchange=async a=>{const n=e.dataset.id,s=a.target.value;try{await apiPut("/personnel/"+n,{status:s}),await B(),flashToast("Status updated to "+s),le(t)}catch(r){flashToast(r.message,!0)}}}),document.querySelectorAll(".edit-person-direct").forEach(e=>{e.onclick=()=>{const a=y.personnel.find(n=>String(n._id)===String(e.dataset.id));a&&re(a)}}),document.querySelectorAll(".del-person-direct").forEach(e=>{e.onclick=async()=>{const a=y.personnel.find(s=>String(s._id)===String(e.dataset.id)),n=a?a.name:"this person";if(confirm(`Are you sure you want to remove ${n}?
(They will be safely retained in the database archive.)`))try{await apiDelete("/personnel/"+e.dataset.id),await B(),flashToast(`${n} removed`),le(t)}catch(s){flashToast(s.message,!0)}}})}const Y=[["strategy","Strategy"],["cs","CS"],["website","Website"],["design","Design"],["copy","Copy"],["edit","Edit"],["shoot","Shoot"],["seo","SEO"],["smo","SMO"],["qc","QC"]];async function pt(t){const i=await apiGet("/roster");t.innerHTML=`
    <section class="block">
      <header class="ci360-hero-banner">
        <div class="ci360-hero-left">
          <div class="ci360-hero-icon">🏢</div>
          <div class="ci360-hero-title-group">
            <h1 class="ci360-hero-heading">Client Roster & Account Ownership</h1>
            <p class="ci360-hero-subheading">Who owns which function on each client account — separate from the job log</p>
          </div>
        </div>
        <div class="ci360-hero-actions">
          <button class="btn primary" id="addAccountBtn" type="button" style="font-weight:700;">+ Add Account</button>
        </div>
      </header>
      <div class="card table-card" style="padding:0;overflow:hidden">
        <div class="table-wrapper">
          <table><thead><tr><th style="padding-left:22px">Client</th><th>Nature</th>${Y.map(e=>`<th>${e[1]}</th>`).join("")}<th class="num">Difficulty</th><th class="num" style="padding-right:22px"></th></tr></thead>
          <tbody>${i.map(e=>`<tr>
            <td style="padding-left:22px"><strong>${escapeHtml(de(e.clientId))}</strong></td>
            <td><span class="badge ${e.nature==="Existing"?"green":"blue"}">${e.nature}</span></td>
            ${Y.map(a=>`<td>${escapeHtml(e.roles[a[0]]||"—")}</td>`).join("")}
            <td class="num"><span class="badge ${e.difficulty>=9?"red":e.difficulty>=7?"amber":e.difficulty>=4?"blue":"green"}">${e.difficulty}</span></td>
            <td class="num" style="padding-right:22px"><button class="btn ghost small edit-roster" data-id="${e._id}">Edit</button></td>
          </tr>`).join("")||'<tr><td colspan="13"><div class="empty">No accounts yet.</div></td></tr>'}</tbody></table>
        </div>
      </div>
    </section>`,document.getElementById("addAccountBtn").onclick=()=>be(null),document.querySelectorAll(".edit-roster").forEach(e=>e.onclick=()=>be(i.find(a=>a._id===e.dataset.id)))}function be(t){const i=!t,e=t||{_id:null,clientId:"",nature:"Existing",roles:{},difficulty:5,comments:""};Y.forEach(n=>{e.roles[n[0]]==null&&(e.roles[n[0]]="")});const a=openModal(`
    <h3>${i?"Add Account":"Edit Account"}</h3>
    <div class="field-row">
      <div class="field"><label>Client</label>
        ${i?`<select id="rClient"><option value="">Select…</option>${y.clients.map(n=>`<option value="${n._id}">${escapeHtml(n.name)}</option>`).join("")}</select>`:`<input type="text" value="${escapeHtml(de(e.clientId))}" disabled>`}
      </div>
      <div class="field"><label>Nature</label><select id="rNature"><option value="Existing" ${e.nature==="Existing"?"selected":""}>Existing</option><option value="Prospect" ${e.nature==="Prospect"?"selected":""}>Prospect</option></select></div>
    </div>
    <div class="field-row">${Y.slice(0,5).map(n=>`<div class="field"><label>${n[1]}</label><input type="text" class="r-role" data-key="${n[0]}" value="${escapeHtml(e.roles[n[0]])}"></div>`).join("")}</div>
    <div class="field-row">${Y.slice(5,10).map(n=>`<div class="field"><label>${n[1]}</label><input type="text" class="r-role" data-key="${n[0]}" value="${escapeHtml(e.roles[n[0]])}"></div>`).join("")}</div>
    <div class="field-row">
      <div class="field"><label>Difficulty (1-10)</label><input id="rDifficulty" type="number" min="1" max="10" value="${e.difficulty}"></div>
    </div>
    <div class="field"><label>Comments</label><textarea id="rComments">${escapeHtml(e.comments||"")}</textarea></div>
    <div class="modal-actions">
      ${i?"":'<button class="btn danger" id="mDelete" style="margin-right:auto;">Remove</button>'}
      <button class="btn ghost" id="mCancel">Cancel</button>
      <button class="btn gold" id="mSave">Save</button>
    </div>`);a.querySelector("#mCancel").onclick=()=>a.remove(),i||(a.querySelector("#mDelete").onclick=async()=>{confirm("Remove this account?")&&(await apiDelete("/roster/"+e._id),a.remove(),T())}),a.querySelector("#mSave").onclick=async()=>{const n={};a.querySelectorAll(".r-role").forEach(r=>n[r.dataset.key]=r.value.trim());const s={nature:a.querySelector("#rNature").value,roles:n,difficulty:Number(a.querySelector("#rDifficulty").value)||1,comments:a.querySelector("#rComments").value.trim()};try{if(i){const r=a.querySelector("#rClient").value;if(!r){flashToast("Select a client",!0);return}await apiPost("/roster",Object.assign({clientId:r},s))}else await apiPut("/roster/"+e._id,s);a.remove(),T()}catch(r){flashToast(r.message,!0)}}}function ut(t){if(!t)return"Deliverables";const i={count:"Deliverables",hours:"Hours",reels:"Reels",stories:"Stories",posts:"Posts"};return i[t]?i[t]:t.charAt(0).toUpperCase()+t.slice(1)}async function mt(t){const i=await apiGet("/targets"),e={day:"Daily",week:"Weekly",month:"Monthly"};t.innerHTML=`
    <section class="block">
      <header class="ci360-hero-banner">
        <div class="ci360-hero-left">
          <div class="ci360-hero-icon">🎯</div>
          <div class="ci360-hero-title-group">
            <h1 class="ci360-hero-heading">Output & Productivity Targets</h1>
            <p class="ci360-hero-subheading">Assign and track quotas for team members across reels, stories, posts, deliverables, hours, or any custom unit.</p>
          </div>
        </div>
        <div class="ci360-hero-actions">
          <button class="btn primary" id="addAdminTargetBtn" type="button" style="font-weight:700;display:inline-flex;align-items:center;gap:6px;">
            <span>+ Add Target</span>
          </button>
        </div>
      </header>

      <div class="card table-card" style="padding:0;overflow:hidden">
        <div class="table-wrapper">
          <table style="width:100%;border-collapse:collapse;table-layout:fixed;min-width:780px">
            <thead>
              <tr>
                <th style="width:16%;padding-left:22px">Personnel</th>
                <th style="width:24%">Service</th>
                <th style="width:10%">Target</th>
                <th style="width:13%">Measured In</th>
                <th style="width:10%">Frequency</th>
                <th style="width:15%">Live Output</th>
                <th class="num" style="width:12%;padding-right:22px;text-align:right">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${i.map(a=>{const n=a.personId?.name||"—",s=a.serviceId?.name||"—",r=ut(a.unit),m=e[a.period]||(a.period?a.period.toUpperCase():"Daily"),b=a.actual||0,u=a.quantity>0?b/a.quantity:0,o=Math.round(u*100),d=u>=1?"green":u>=.6?"amber":"red",v=u>=1?"✓ Met":u>=.6?"Behind":"Off Pace",p=Math.min(o,100);return`
                <tr>
                  <td style="padding-left:22px"><strong>${escapeHtml(n)}</strong></td>
                  <td><span class="badge blue" style="white-space:normal;line-height:1.3;display:inline-block;padding:4px 8px;font-size:12px">${escapeHtml(s)}</span></td>
                  <td><span style="font-size:14px;font-weight:700;color:var(--text-1)">${a.quantity}</span></td>
                  <td><span class="badge gray">${escapeHtml(r)}</span></td>
                  <td><span class="badge gray" style="font-weight:600">${m}</span></td>
                  <td>
                    <div style="display:flex;flex-direction:column;gap:4px">
                      <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px">
                        <span style="font-weight:700;color:var(--text-1)">${b} / ${a.quantity} <span style="font-weight:500;color:var(--text-3)">(${o}%)</span></span>
                        <span class="badge ${d}" style="font-size:10px;padding:1px 5px">${v}</span>
                      </div>
                      <div style="height:5px;width:100%;background:var(--bg-surface);border-radius:10px;overflow:hidden;border:1px solid var(--border-xs)">
                        <div style="width:${p}%;height:100%;background:var(--${d==="green"?"green":"amber"}-500);border-radius:10px;transition:width 0.6s ease"></div>
                      </div>
                    </div>
                  </td>
                  <td class="num" style="padding-right:22px;white-space:nowrap;text-align:right">
                    <div style="display:inline-flex;gap:6px;align-items:center;justify-content:flex-end">
                      <button class="btn ghost small edit-target" data-id="${a._id}" style="padding:4px 8px;font-size:11.5px">Edit</button>
                      <button class="btn danger small del-target" data-id="${a._id}" style="padding:4px 8px;font-size:11.5px">Remove</button>
                    </div>
                  </td>
                </tr>`}).join("")||'<tr><td colspan="7"><div class="empty" style="padding:32px 20px">No targets defined yet. Click "+ Add Target" to assign output quotas.</div></td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `,document.getElementById("addAdminTargetBtn").onclick=()=>fe(null),document.querySelectorAll(".edit-target").forEach(a=>{a.onclick=()=>fe(i.find(n=>n._id===a.dataset.id))}),document.querySelectorAll(".del-target").forEach(a=>{a.onclick=async()=>{if(confirm("Remove this target?"))try{await apiDelete("/targets/"+a.dataset.id),flashToast("Target removed"),T()}catch(n){flashToast(n.message,!0)}}})}function fe(t){const i=!t;t=t||{personId:y.personnel[0]?._id,serviceId:y.services[0]?._id,quantity:5,unit:"reels",period:"day"};const e=t.personId?._id||t.personId||"",a=t.serviceId?._id||t.serviceId||"",s=["reels","stories","posts","count","hours"].includes(t.unit),r=openModal(`
    <h3>${i?"Assign New":"Edit"} Target</h3>
    <p style="font-size:12.5px;color:var(--text-3);margin-bottom:16px">Set output goals for reels, stories, posts, hours, or any custom deliverable.</p>

    <div class="field" style="margin-bottom:12px">
      <label>Personnel Member *</label>
      <select id="mTgtPerson">
        ${y.personnel.map(o=>`<option value="${o._id}" ${String(o._id)===String(e)?"selected":""}>${escapeHtml(o.name)}</option>`).join("")}
      </select>
    </div>

    <div class="field" style="margin-bottom:12px">
      <label>Service / Deliverable Type *</label>
      <select id="mTgtService">
        ${y.services.map(o=>`<option value="${o._id}" ${String(o._id)===String(a)?"selected":""}>${escapeHtml(o.name)}</option>`).join("")}
      </select>
    </div>

    <div class="log-job-row" style="margin-bottom:12px">
      <div class="field" style="margin-bottom:0">
        <label>Target Quantity *</label>
        <input type="number" id="mTgtQty" min="0.5" step="0.5" value="${t.quantity||1}">
      </div>
      <div class="field" style="margin-bottom:0">
        <label>Measured In *</label>
        <select id="mTgtUnit">
          <option value="reels" ${s&&t.unit==="reels"?"selected":""}>🎬 Reels</option>
          <option value="stories" ${s&&t.unit==="stories"?"selected":""}>📱 Stories</option>
          <option value="posts" ${s&&t.unit==="posts"?"selected":""}>🖼️ Posts</option>
          <option value="count" ${s&&t.unit==="count"?"selected":""}>📦 Deliverables / Jobs Count</option>
          <option value="hours" ${s&&t.unit==="hours"?"selected":""}>⏱️ Hours Spent</option>
          <option value="custom" ${s?"":"selected"}>✏️ Custom / Add Your Own…</option>
        </select>
      </div>
    </div>

    <div class="field" id="mTgtCustomUnitWrap" style="margin-bottom:12px;display:${s?"none":"flex"}">
      <label>Custom Unit Name (e.g. Shorts, Banners, Thumbnails, Articles, Calls) *</label>
      <input type="text" id="mTgtCustomUnit" placeholder="e.g. Shorts, Banners, Thumbnails, Articles…" value="${s?"":escapeHtml(t.unit||"")}">
    </div>

    <div class="field" style="margin-bottom:16px">
      <label>Target Frequency / Period *</label>
      <select id="mTgtPeriod">
        <option value="day" ${t.period==="day"?"selected":""}>Per Day</option>
        <option value="week" ${t.period==="week"?"selected":""}>Per Week</option>
        <option value="month" ${t.period==="month"?"selected":""}>Per Month</option>
      </select>
    </div>

    <div style="margin-bottom:16px">
      ${renderAttachmentUploader({id:"mTgtAttachments",label:"Reference Assets & Proofs",subtitle:"Upload reference materials, scripts, guidelines or proof examples"})}
    </div>

    <div class="modal-actions">
      <button class="btn ghost" id="mCancel">Cancel</button>
      <button class="btn gold" id="mSave">Save Target</button>
    </div>
  `);bindAttachmentUploader("mTgtAttachments",{existing:t.attachments||[]});const m=r.querySelector("#mTgtUnit"),b=r.querySelector("#mTgtCustomUnitWrap"),u=r.querySelector("#mTgtCustomUnit");m.onchange=()=>{m.value==="custom"?(b.style.display="flex",u.focus()):b.style.display="none"},r.querySelector("#mCancel").onclick=()=>r.remove(),r.querySelector("#mSave").onclick=async()=>{let o=m.value;o==="custom"&&(o=u.value.trim()||"Deliverables");const d=getUploaderAttachments("mTgtAttachments"),v={personId:r.querySelector("#mTgtPerson").value,serviceId:r.querySelector("#mTgtService").value,quantity:Number(r.querySelector("#mTgtQty").value)||1,unit:o,period:r.querySelector("#mTgtPeriod").value,attachments:d};if(!v.personId||!v.serviceId){flashToast("Person and Service are required",!0);return}try{i?await apiPost("/targets",v):await apiPut("/targets/"+t._id,v),flashToast("Target saved successfully! 🎯"),r.remove(),T()}catch(p){flashToast(p.message,!0)}}}async function vt(t){const[i,e]=await Promise.all([apiGet("/salary/grades"),apiGet("/salary/assignments")]);y.salaryGrades=i,y.salaryAssignments=e;const a={};e.forEach(n=>a[n.personId]=n.gradeId),t.innerHTML=`
    <section class="block">
      <header class="ci360-hero-banner">
        <div class="ci360-hero-left">
          <div class="ci360-hero-icon">💰</div>
          <div class="ci360-hero-title-group">
            <h1 class="ci360-hero-heading">Salary Grades & Compensation Bands</h1>
            <p class="ci360-hero-subheading">Configure role bands and assign personnel tiers without exposing individual salaries</p>
          </div>
        </div>
        <div class="ci360-hero-actions">
          <button class="btn primary" id="addGradeBtn" type="button" style="font-weight:700;">+ Add Grade</button>
        </div>
      </header>
      <div class="manage-list">${i.map(n=>`<div class="manage-item"><div><strong>${escapeHtml(n.label)}</strong><div class="muted">${fmtINR(n.min)} – ${fmtINR(n.max)} / month</div></div>
        <div><button class="btn ghost small edit-grade" data-id="${n._id}">Edit</button><button class="btn danger small del-grade" data-id="${n._id}">Remove</button></div></div>`).join("")||'<div style="padding:14px;">No grades yet.</div>'}</div>
      <div style="margin:10px 0 24px;"><button class="btn ghost small" id="addGradeBtn">+ Add Grade</button></div>
      <h3 style="font-size:15px;margin-bottom:8px;">Assign Grades</h3>
      <div class="card"><table><thead><tr><th>Person</th><th>Status</th><th class="num">Grade</th></tr></thead>
      <tbody>${y.personnel.map(n=>`<tr><td><strong>${escapeHtml(n.name)}</strong><div class="muted">${escapeHtml(n.duties||"")}</div></td>
        <td><span class="badge green">${n.status}</span></td>
        <td class="num"><select class="grade-select" data-id="${n._id}"><option value="">Not set</option>${i.map(s=>`<option value="${s._id}" ${a[n._id]===s._id?"selected":""}>${escapeHtml(s.label)}</option>`).join("")}</select></td>
      </tr>`).join("")}</tbody></table></div>
    </section>`,document.getElementById("addGradeBtn").onclick=()=>he(null),document.querySelectorAll(".edit-grade").forEach(n=>n.onclick=()=>he(i.find(s=>s._id===n.dataset.id))),document.querySelectorAll(".del-grade").forEach(n=>n.onclick=async()=>{confirm("Remove grade?")&&(await apiDelete("/salary/grades/"+n.dataset.id),T())}),document.querySelectorAll(".grade-select").forEach(n=>{n.onchange=async()=>{await apiPut("/salary/assignments/"+n.dataset.id,{gradeId:n.value||null}),flashToast("Saved")}})}function he(t){const i=!t;t=t||{label:"",min:0,max:0};const e=openModal(`<h3>${i?"Add":"Edit"} Grade</h3>
    <div class="field"><label>Label</label><input id="gLabel" type="text" value="${escapeHtml(t.label)}"></div>
    <div class="field-row"><div class="field"><label>Range Start (₹)</label><input id="gMin" type="number" value="${t.min}"></div><div class="field"><label>Range End (₹)</label><input id="gMax" type="number" value="${t.max}"></div></div>
    <div class="modal-actions"><button class="btn ghost" id="mCancel">Cancel</button><button class="btn gold" id="mSave">Save</button></div>`);e.querySelector("#mCancel").onclick=()=>e.remove(),e.querySelector("#mSave").onclick=async()=>{const a={label:e.querySelector("#gLabel").value.trim(),min:Number(e.querySelector("#gMin").value)||0,max:Number(e.querySelector("#gMax").value)||0};if(!a.label){flashToast("Label required",!0);return}try{i?await apiPost("/salary/grades",a):await apiPut("/salary/grades/"+t._id,a),e.remove(),T()}catch(n){flashToast(n.message,!0)}}}function Te(t){const i={active:"green","work from home":"blue",wfh:"blue","on leave":"amber",inactive:"gray"};t.innerHTML=`
    <section class="block">
      <header class="ci360-hero-banner">
        <div class="ci360-hero-left">
          <div class="ci360-hero-icon">⚙️</div>
          <div class="ci360-hero-title-group">
            <h1 class="ci360-hero-heading">Settings & Administration</h1>
            <p class="ci360-hero-subheading">Manage team members, roles, permissions, and sidebar navigation layout</p>
          </div>
        </div>
      </header>

      <!-- Admin Account Settings Card -->
      <div style="margin-bottom:24px;width:100%;max-width:100%;box-sizing:border-box;">
        ${Le({title:"My Administrator Credentials",subtitle:"Manage your personal login email, display name, and password"})}
      </div>

      <!-- Superadmin Sidebar Navigation Customizer Card -->
      ${z?.role==="superadmin"?gt():""}

      <!-- Personnel Section -->
      <div class="card" style="margin-bottom:24px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="font-size:16px;font-weight:800;color:var(--text-1);margin:0 0 2px 0">Team Personnel (${y.personnel.length})</h3>
            <div style="font-size:12px;color:var(--text-3)">Active team members, capacities, and working arrangements</div>
          </div>
          <button class="btn gold small" id="addPersonBtn" type="button">+ Add Person</button>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Personnel Name</th>
                <th>Duties & Responsibilities</th>
                <th class="num">Weekly Capacity</th>
                <th>Status</th>
                <th class="num">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${y.personnel.map(s=>`
                <tr>
                  <td><strong>${escapeHtml(s.name)}</strong></td>
                  <td>${escapeHtml(s.duties||"—")}</td>
                  <td class="num"><strong>${s.capacity||48} hrs</strong>/wk</td>
                  <td><span class="badge ${i[s.status]||"green"}">${escapeHtml(s.status||"active")}</span></td>
                  <td class="num">
                    <div style="display:inline-flex;gap:4px;align-items:center;justify-content:flex-end;">
                      ${z?.role==="superadmin"?`<button class="btn ghost small person-modules-btn" data-id="${s._id}" data-name="${escapeHtml(s.name)}" style="color:#0070F3;border-color:rgba(0,112,243,0.3);padding:4px 8px;font-size:11px;" title="Customize Sidebar Modules for this Person">🧭 Modules</button>`:""}
                      <button class="btn ghost small edit-person" data-id="${s._id}">Edit</button>
                      <button class="btn danger small del-person" data-id="${s._id}">Remove</button>
                    </div>
                  </td>
                </tr>
              `).join("")||'<tr><td colspan="5"><div class="empty">No personnel added yet.</div></td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Clients Section -->
      <div class="card" style="margin-bottom:24px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="font-size:16px;font-weight:800;color:var(--text-1);margin:0 0 2px 0">Client Accounts (${y.clients.length})</h3>
            <div style="font-size:12px;color:var(--text-3)">Corporate clients, account details, and brand specifications</div>
          </div>
          <button class="btn gold small" id="addClientBtn" type="button">+ Add Client</button>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Client Name</th>
                <th>Notes & Description</th>
                <th class="num">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${y.clients.map(s=>`
                <tr>
                  <td><strong>${escapeHtml(s.name)}</strong></td>
                  <td>${s.notes?escapeHtml(s.notes):'<span class="muted">—</span>'}</td>
                  <td class="num">
                    <button class="btn ghost small edit-client" data-id="${s._id}">Edit</button>
                    <button class="btn danger small del-client" data-id="${s._id}">Remove</button>
                  </td>
                </tr>
              `).join("")||'<tr><td colspan="3"><div class="empty">No clients added yet.</div></td></tr>'}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Services Section -->
      <div class="card">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:12px">
          <div>
            <h3 style="font-size:16px;font-weight:800;color:var(--text-1);margin:0 0 2px 0">Service Offerings (${y.services.length})</h3>
            <div style="font-size:12px;color:var(--text-3)">Standard deliverable offerings and reference effort hours</div>
          </div>
          <button class="btn gold small" id="addServiceBtn" type="button">+ Add Service</button>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Service Name</th>
                <th class="num">Reference Effort</th>
                <th class="num">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${y.services.map(s=>`
                <tr>
                  <td><strong>${escapeHtml(s.name)}</strong></td>
                  <td class="num"><strong>${s.hours||0} hrs</strong> baseline</td>
                  <td class="num">
                    <button class="btn ghost small edit-service" data-id="${s._id}">Edit</button>
                    <button class="btn danger small del-service" data-id="${s._id}">Remove</button>
                  </td>
                </tr>
              `).join("")||'<tr><td colspan="3"><div class="empty">No services added yet.</div></td></tr>'}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;const e=document.getElementById("addPersonBtn");e&&(e.onclick=()=>re(null)),document.querySelectorAll(".edit-person").forEach(s=>s.onclick=()=>re(y.personnel.find(r=>r._id===s.dataset.id))),document.querySelectorAll(".del-person").forEach(s=>s.onclick=async()=>{confirm("Remove this person?")&&(await apiDelete("/personnel/"+s.dataset.id),await B(),T())}),document.querySelectorAll(".person-modules-btn").forEach(s=>{s.onclick=()=>{const r=s.dataset.id,m=s.dataset.name||"",b=(y.users||[]).find(u=>String(u.personnelId?._id||u.personnelId)===String(r))||(y.users||[]).find(u=>u.name&&u.name.toLowerCase()===m.toLowerCase());b?Ne(b):flashToast(`No user login account found for ${m} yet. Create one in the Users tab to set modules!`,"info")}});const a=document.getElementById("addClientBtn");a&&(a.onclick=()=>ye(null)),document.querySelectorAll(".edit-client").forEach(s=>s.onclick=()=>ye(y.clients.find(r=>r._id===s.dataset.id))),document.querySelectorAll(".del-client").forEach(s=>s.onclick=async()=>{confirm("Remove this client?")&&(await apiDelete("/clients/"+s.dataset.id),await B(),T())});const n=document.getElementById("addServiceBtn");n&&(n.onclick=()=>xe(null)),document.querySelectorAll(".edit-service").forEach(s=>s.onclick=()=>xe(y.services.find(r=>r._id===s.dataset.id))),document.querySelectorAll(".del-service").forEach(s=>s.onclick=async()=>{confirm("Remove this service?")&&(await apiDelete("/services/"+s.dataset.id),await B(),T())}),Ue(t),z?.role==="superadmin"&&bt(),$.tabParams?.section==="sidebar-customizer"&&setTimeout(()=>{const s=document.getElementById("sidebarCustomizerCard");s&&(s.scrollIntoView({behavior:"smooth",block:"start"}),s.style.outline="2px solid #0070F3",setTimeout(()=>s.style.outline="",1500))},120)}function L(){return ee||(ee=JSON.parse(JSON.stringify(Se()))),ee}function gt(){const t=L(),i=D!=="__global__",e=i?(y.users||[]).find(s=>s._id===D):null,a=i&&e?e.role==="superadmin"?"admin":e.role:O||"admin",n=[{key:"admin",label:"🛡️ Admin Dashboard"},{key:"employee",label:"💼 Employee Workspace"},{key:"accounts",label:"💳 Accounts & Billing"},{key:"client",label:"🏢 Client Portal"}];return`
    <div class="nav-customizer-card" id="sidebarCustomizerCard">
      <div class="nav-customizer-header">
        <div>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px;flex-wrap:wrap;">
            <span style="font-size:22px;">🧭</span>
            <h3 style="font-size:18px;font-weight:800;color:var(--text-1);margin:0;">Dashboard Sidebar & Module Customizer</h3>
            <span class="badge purple" style="font-size:11px;padding:3px 8px;font-weight:700;">👑 Superadmin Control</span>
          </div>
          <p style="font-size:13px;color:var(--text-3);margin:0;">
            Customize which sidebar tabs and modules appear across all dashboards or for specific individual team members.
          </p>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          ${i?`
            <button type="button" class="btn ghost small" id="resetNavDefaultsBtn" title="Reset this person's module overrides to role defaults">
              ↺ Reset to Role Default
            </button>
            <button type="button" class="btn gold small" id="saveNavConfigBtn">
              💾 Save Permissions for ${escapeHtml(e?e.name:"User")}
            </button>
          `:`
            <button type="button" class="btn ghost small" id="resetNavDefaultsBtn" title="Reset all sidebars back to default visibility">
              ↺ Reset to Defaults
            </button>
            <button type="button" class="btn gold small" id="saveNavConfigBtn">
              💾 Save Navigation Settings
            </button>
          `}
        </div>
      </div>

      <!-- Scope Selector (Global Defaults vs Specific Person) -->
      <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 24px;border-bottom:1px solid var(--border-color);background:rgba(255,255,255,0.02);flex-wrap:wrap;gap:12px;">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <label for="customizerPersonSelect" style="font-size:13px;font-weight:700;color:var(--text-1);display:flex;align-items:center;gap:6px;">
            <span>Target Person / Scope:</span>
          </label>
          <select id="customizerPersonSelect" class="input small" style="min-width:290px;font-weight:600;">
            <option value="__global__" ${i?"":"selected"}>🌐 Global Role Defaults (All Users)</option>
            <optgroup label="── Customize Specific Person ──">
              ${(y.users||[]).map(s=>{const r=s.customModules&&Object.keys(s.customModules).length>0;return`
                  <option value="${s._id}" ${D===s._id?"selected":""}>
                    👤 ${escapeHtml(s.name)} (${s.role.toUpperCase()})${r?" ★ Custom":""}
                  </option>
                `}).join("")}
            </optgroup>
          </select>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          ${i?`
            <span class="badge blue" style="font-size:11px;padding:3px 8px;">👤 Customizing ${escapeHtml(e?e.name:"")}</span>
          `:`
            <span class="badge green" style="font-size:11px;padding:3px 8px;">🌐 Global Dashboard Mode</span>
          `}
        </div>
      </div>

      <!-- Dashboard Selector Pills (Shown when in Global Mode) -->
      ${i?`
      <div style="padding:10px 24px;border-bottom:1px solid var(--border-color);background:rgba(0,112,243,0.06);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
        <span style="font-size:12.5px;color:var(--text-1);font-weight:600;">
          Workspace: <strong>${escapeHtml(a.toUpperCase())} DASHBOARD</strong> · Target User: <strong>${escapeHtml(e?e.name:"")}</strong> (${escapeHtml(e?e.email:"")})
        </span>
        <span class="pill-counter" id="dashCount_user" style="background:#0070F3;color:#fff;padding:3px 9px;border-radius:10px;font-weight:700;font-size:11.5px;"></span>
      </div>`:`
      <div class="nav-customizer-dash-tabs" id="navDashTabs">
        ${n.map(s=>{const r=t[s.key]||[],m=r.filter(u=>u.visible!==!1).length,b=r.length;return`
            <button type="button" class="nav-dash-pill ${a===s.key?"active":""}" data-dash="${s.key}">
              <span>${s.label}</span>
              <span class="pill-counter" id="dashCount_${s.key}">${m} / ${b} visible</span>
            </button>
          `}).join("")}
      </div>`}

      <!-- Toolbar with Quick All-Module Show / Hide -->
      <div class="nav-customizer-toolbar">
        <div style="display:flex;align-items:center;gap:10px;flex:1;max-width:320px;">
          <input type="text" class="input small" id="navItemSearch" placeholder="Search sidebar tabs..." value="${escapeHtml(J)}" style="width:100%;">
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <button type="button" class="btn ghost small" id="navShowAllBtn" style="color:#10b981;border-color:rgba(16,185,129,0.3);font-weight:600;" title="Make all modules visible for this scope">
            👁️ Show All Modules
          </button>
          <button type="button" class="btn ghost small" id="navHideAllBtn" style="color:#f59e0b;border-color:rgba(245,158,11,0.3);font-weight:600;" title="Hide all optional modules for this scope">
            🙈 Hide All Modules
          </button>
        </div>
      </div>

      <!-- Nav Items Grid -->
      <div class="nav-items-grid" id="navItemsGrid">
        ${W(a,t,J)}
      </div>
    </div>
  `}function W(t,i,e=""){const a=D!=="__global__",n=a?(y.users||[]).find(b=>b._id===D):null,s=i[t]||G[t]||[],r=(e||"").toLowerCase().trim(),m=s.filter(b=>r?b.label&&b.label.toLowerCase().includes(r)||b.key&&b.key.toLowerCase().includes(r)||b.category&&b.category.toLowerCase().includes(r):!0);return m.length===0?`<div style="grid-column:1/-1;text-align:center;padding:32px;color:var(--text-3);font-size:13px;">No sidebar tabs found matching "${escapeHtml(e)}"</div>`:m.map(b=>{let u=b.visible!==!1;a&&n&&n.customModules&&n.customModules[b.key]!==void 0&&(u=!!n.customModules[b.key]);const o=!!b.locked;return`
      <div class="nav-item-card ${u?"":"is-hidden"}" data-dash="${t}" data-key="${b.key}">
        <div style="display:flex;align-items:center;gap:12px;overflow:hidden;">
          <div style="font-size:22px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border-radius:8px;flex-shrink:0;">
            ${b.icon||"📌"}
          </div>
          <div style="min-width:0;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
              <strong style="font-size:13px;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(b.label)}</strong>
              ${o?'<span class="badge blue" style="font-size:10px;padding:1px 5px;">🔒 System Required</span>':""}
              ${b.superadminOnly?'<span class="badge purple" style="font-size:10px;padding:1px 5px;">👑 Superadmin</span>':""}
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-top:2px;">
              <span style="font-size:11px;color:var(--text-3);font-family:monospace;">${b.key}</span>
              ${b.category?`<span style="font-size:11px;color:var(--text-3);">· ${b.category}</span>`:""}
              <span class="nav-status-indicator" style="font-size:11px;font-weight:600;color:${u?"#10b981":"#f59e0b"};">
                ${u?"● Visible":"○ Hidden"}
              </span>
            </div>
          </div>
        </div>
        <div style="margin-left:12px;flex-shrink:0;">
          <label class="ci-switch" title="${o?"Cannot hide settings to prevent lockout":u?"Click to hide from sidebar":"Click to show in sidebar"}">
            <input type="checkbox" class="nav-toggle-input" data-dash="${t}" data-key="${b.key}" ${u?"checked":""} ${o?"disabled":""}>
            <span class="ci-switch-slider"></span>
          </label>
        </div>
      </div>
    `}).join("")}function K(){const t=L(),i=D!=="__global__",e=i?(y.users||[]).find(a=>a._id===D):null;if(i&&e){const a=e.role==="superadmin"?"admin":e.role,n=t[a]||G[a]||[];let s=0;n.forEach(m=>{e.customModules&&e.customModules[m.key]!==void 0?e.customModules[m.key]&&s++:m.visible!==!1&&s++});const r=document.getElementById("dashCount_user");r&&(r.textContent=`${s} / ${n.length} modules visible`)}else["admin","employee","accounts","client"].forEach(a=>{const n=document.getElementById(`dashCount_${a}`);if(n){const s=t[a]||[],r=s.filter(m=>m.visible!==!1).length;n.textContent=`${r} / ${s.length} visible`}})}function bt(t){const i=document.getElementById("sidebarCustomizerCard");if(!i)return;const e=document.getElementById("customizerPersonSelect");e&&(e.onchange=u=>{if(D=u.target.value,D!=="__global__"){const d=(y.users||[]).find(v=>v._id===D);d&&(O=d.role==="superadmin"?"admin":d.role,d.customModules||(d.customModules={}))}const o=document.getElementById("content");o&&Te(o)}),i.querySelectorAll(".nav-dash-pill").forEach(u=>{u.onclick=()=>{O=u.dataset.dash,i.querySelectorAll(".nav-dash-pill").forEach(d=>d.classList.toggle("active",d===u));const o=document.getElementById("navItemsGrid");o&&(o.innerHTML=W(O,L(),J),r())}});const a=document.getElementById("navItemSearch");a&&(a.oninput=u=>{J=u.target.value;const o=document.getElementById("navItemsGrid");o&&(o.innerHTML=W(O,L(),J),r())});const n=document.getElementById("navShowAllBtn");n&&(n.onclick=()=>{const u=D!=="__global__",o=u?(y.users||[]).find(x=>x._id===D):null,d=L(),v=u&&o?o.role==="superadmin"?"admin":o.role:O,p=d[v]||G[v]||[];u&&o?(o.customModules||(o.customModules={}),p.forEach(x=>{o.customModules[x.key]=!0})):p.forEach(x=>{x.visible=!0});const k=document.getElementById("navItemsGrid");k&&(k.innerHTML=W(v,d,J),r()),K()});const s=document.getElementById("navHideAllBtn");s&&(s.onclick=()=>{const u=D!=="__global__",o=u?(y.users||[]).find(x=>x._id===D):null,d=L(),v=u&&o?o.role==="superadmin"?"admin":o.role:O,p=d[v]||G[v]||[];u&&o?(o.customModules||(o.customModules={}),p.forEach(x=>{o.customModules[x.key]=!!x.locked})):p.forEach(x=>{x.locked||(x.visible=!1)});const k=document.getElementById("navItemsGrid");k&&(k.innerHTML=W(v,d,J),r()),K()});function r(){i.querySelectorAll(".nav-toggle-input").forEach(u=>{u.onchange=()=>{const o=u.dataset.dash,d=u.dataset.key,v=D!=="__global__",p=v?(y.users||[]).find(l=>l._id===D):null,k=L();if(v&&p)p.customModules||(p.customModules={}),p.customModules[d]=u.checked;else{const l=(k[o]||[]).find(c=>c.key===d);l&&!l.locked&&(l.visible=u.checked)}const x=u.closest(".nav-item-card");if(x){x.classList.toggle("is-hidden",!u.checked);const l=x.querySelector(".nav-status-indicator");l&&(l.textContent=u.checked?"● Visible":"○ Hidden",l.style.color=u.checked?"#10b981":"#f59e0b")}K()}})}r(),K();const m=document.getElementById("saveNavConfigBtn");m&&(m.onclick=async()=>{m.disabled=!0,m.textContent="Saving…";try{const u=D!=="__global__",o=u?(y.users||[]).find(d=>d._id===D):null;if(u&&o)await oe(o._id,o.customModules||{}),flashToast(`✅ Module permissions saved for ${o.name}!`,"success");else{const d=L();await je(d),flashToast("✅ Dashboard sidebar settings saved! Updating navigation...","success")}setTimeout(()=>{U()},300)}catch(u){flashToast("❌ Failed to save navigation: "+u.message,"error"),m.disabled=!1,m.textContent="💾 Save Navigation Settings"}});const b=document.getElementById("resetNavDefaultsBtn");b&&(b.onclick=async()=>{const u=D!=="__global__",o=u?(y.users||[]).find(d=>d._id===D):null;if(u&&o){if(!confirm(`Reset ${o.name}'s module permissions back to role defaults?`))return;b.disabled=!0,b.textContent="Resetting…";try{o.customModules={},await oe(o._id,{}),flashToast(`↺ ${o.name}'s modules reset to role default!`,"success"),U()}catch(d){flashToast("❌ Failed to reset: "+d.message,"error"),b.disabled=!1,b.textContent="↺ Reset to Role Default"}}else{if(!confirm("Are you sure you want to reset sidebar navigation for all dashboards back to default visible tabs?"))return;b.disabled=!0,b.textContent="Resetting…";try{const d=await Fe();ee=JSON.parse(JSON.stringify(d.config||G)),flashToast("↺ Sidebar navigation reset to defaults!","success"),U()}catch(d){flashToast("❌ Failed to reset navigation: "+d.message,"error"),b.disabled=!1,b.textContent="↺ Reset to Defaults"}}})}function Ne(t){if(!t)return;const i=t.role==="superadmin"?"admin":t.role,e=G[i]||[],a=Se()[i]||e;let n={...t.customModules||{}};function s(o){if(n[o]!==void 0)return!!n[o];const d=a.find(v=>v.key===o);return d?d.visible!==!1:!0}function r(){return e.filter(o=>s(o.key)).length}function m(){return`
      <div style="padding:4px 0 16px 0;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-size:22px;">🧭</span>
              <h3 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">${escapeHtml(t.name)}</h3>
              <span class="badge ${t.role==="admin"?"blue":t.role==="employee"?"purple":"gold"}">${t.role.toUpperCase()}</span>
            </div>
            <div style="font-size:12px;color:var(--text-3);margin-top:2px;">
              Configure which sidebar navigation modules are visible for this specific user.
            </div>
          </div>
          <div class="pill-counter" id="modalVisCounter" style="background:#0070F3;color:#fff;padding:4px 10px;border-radius:12px;font-weight:700;font-size:12px;">
            ${r()} / ${e.length} modules visible
          </div>
        </div>

        <!-- Master Bulk Actions Bar -->
        <div style="display:flex;align-items:center;justify-content:space-between;background:rgba(255,255,255,0.03);border:1px solid var(--border-color);border-radius:10px;padding:10px 14px;margin-bottom:16px;flex-wrap:wrap;gap:8px;">
          <span style="font-size:12px;font-weight:600;color:var(--text-2);">Quick Controls:</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn ghost small" id="mShowAllBtn" style="color:#10b981;border-color:rgba(16,185,129,0.3);font-weight:600;">
              👁️ Show All Modules
            </button>
            <button type="button" class="btn ghost small" id="mHideAllBtn" style="color:#f59e0b;border-color:rgba(245,158,11,0.3);font-weight:600;">
              🙈 Hide All Modules
            </button>
            <button type="button" class="btn ghost small" id="mResetDefaultBtn" style="color:var(--text-3);">
              ↺ Role Default
            </button>
          </div>
        </div>

        <!-- Modules Grid -->
        <div style="display:grid;grid-template-columns:repeat(auto-fill, minmax(260px, 1fr));gap:10px;max-height:55vh;overflow-y:auto;padding-right:4px;" id="mModulesGrid">
          ${e.map(o=>{const d=s(o.key),v=!!o.locked;return`
              <div class="nav-item-card ${d?"":"is-hidden"}" data-key="${o.key}" style="padding:10px 12px;">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                  <span style="font-size:20px;flex-shrink:0;">${o.icon||"📌"}</span>
                  <div style="min-width:0;">
                    <div style="font-size:13px;font-weight:700;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(o.label)}</div>
                    <div style="font-size:11px;font-weight:600;color:${d?"#10b981":"#f59e0b"};" class="m-status-lbl">${d?"● Visible":"○ Hidden"}</div>
                  </div>
                </div>
                <label class="ci-switch">
                  <input type="checkbox" class="m-toggle-input" data-key="${o.key}" ${d?"checked":""} ${v?"disabled":""}>
                  <span class="ci-switch-slider"></span>
                </label>
              </div>
            `}).join("")}
        </div>

        <!-- Footer Actions -->
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-top:20px;padding-top:14px;border-top:1px solid var(--border-color);">
          <button type="button" class="btn ghost" id="mCancelBtn">Cancel</button>
          <button type="button" class="btn gold" id="mSaveBtn">💾 Save Permissions for ${escapeHtml(t.name)}</button>
        </div>
      </div>
    `}const b=openModal(m(),"medium");function u(){const o=b.querySelector("#modalVisCounter"),d=b.querySelector("#mShowAllBtn");d&&(d.onclick=()=>{e.forEach(h=>{n[h.key]=!0}),l()});const v=b.querySelector("#mHideAllBtn");v&&(v.onclick=()=>{e.forEach(h=>{n[h.key]=!!h.locked}),l()});const p=b.querySelector("#mResetDefaultBtn");p&&(p.onclick=()=>{n={},l()});const k=b.querySelector("#mCancelBtn");k&&(k.onclick=()=>b.remove());function x(){b.querySelectorAll(".m-toggle-input").forEach(h=>{h.onchange=()=>{const A=h.dataset.key;n[A]=h.checked;const g=h.closest(".nav-item-card");if(g){g.classList.toggle("is-hidden",!h.checked);const w=g.querySelector(".m-status-lbl");w&&(w.textContent=h.checked?"● Visible":"○ Hidden",w.style.color=h.checked?"#10b981":"#f59e0b")}o&&(o.textContent=`${r()} / ${e.length} modules visible`)}})}function l(){const h=b.querySelector("#mModulesGrid");h&&(h.innerHTML=e.map(A=>{const g=s(A.key),w=!!A.locked;return`
            <div class="nav-item-card ${g?"":"is-hidden"}" data-key="${A.key}" style="padding:10px 12px;">
              <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                <span style="font-size:20px;flex-shrink:0;">${A.icon||"📌"}</span>
                <div style="min-width:0;">
                  <div style="font-size:13px;font-weight:700;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(A.label)}</div>
                  <div style="font-size:11px;font-weight:600;color:${g?"#10b981":"#f59e0b"};" class="m-status-lbl">${g?"● Visible":"○ Hidden"}</div>
                </div>
              </div>
              <label class="ci-switch">
                <input type="checkbox" class="m-toggle-input" data-key="${A.key}" ${g?"checked":""} ${w?"disabled":""}>
                <span class="ci-switch-slider"></span>
              </label>
            </div>
          `}).join(""),x()),o&&(o.textContent=`${r()} / ${e.length} modules visible`)}x();const c=b.querySelector("#mSaveBtn");c&&(c.onclick=async()=>{c.disabled=!0,c.textContent="Saving…";try{await oe(t._id||t.id,n),t.customModules=n,flashToast(`✅ Module permissions updated for ${t.name}!`,"success"),b.remove(),setTimeout(()=>{U()},300)}catch(h){flashToast("❌ Failed to save: "+h.message,"error"),c.disabled=!1,c.textContent=`💾 Save Permissions for ${escapeHtml(t.name)}`}})}u()}const ft=Te;function re(t){const i=!t;t=t||{name:"",duties:"",capacity:48,status:"active",attachments:[]};const e=openModal(`
    <h3>${i?"Add New":"Edit"} Person</h3>
    <div class="field"><label>Full Name *</label><input id="mName" type="text" value="${escapeHtml(t.name)}" placeholder="e.g. Shatayu Verma"></div>
    <div class="field"><label>Duties / Role</label><input id="mDuties" type="text" value="${escapeHtml(t.duties)}" placeholder="e.g. Lead Designer / Frontend"></div>
    <div class="log-job-row" style="margin-bottom:16px;">
      <div class="field" style="margin-bottom:0;"><label>Weekly Capacity (hrs)</label><input id="mCapacity" type="number" value="${t.capacity||48}"></div>
      <div class="field" style="margin-bottom:0;"><label>Status</label><select id="mStatus">
        <option value="active" ${t.status==="active"?"selected":""}>Active</option>
        <option value="work from home" ${t.status==="work from home"||t.status==="wfh"?"selected":""}>Work From Home</option>
        <option value="on leave" ${t.status==="on leave"||t.status==="pn leave"?"selected":""}>On Leave</option>
        <option value="inactive" ${t.status==="inactive"?"selected":""}>Inactive</option>
      </select></div>
    </div>
    <div style="margin-bottom:16px;">
      ${renderAttachmentUploader({id:"mPersonFiles",label:"Documents & Contracts",subtitle:"Upload resumes, ID proofs, employment contracts or certificates"})}
    </div>
    <div class="modal-actions"><button class="btn ghost" id="mCancel">Cancel</button><button class="btn gold" id="mSave">Save Person</button></div>
  `);bindAttachmentUploader("mPersonFiles",{existing:t.attachments||[]}),e.querySelector("#mCancel").onclick=()=>e.remove(),e.querySelector("#mSave").onclick=async()=>{const a=getUploaderAttachments("mPersonFiles"),n={name:e.querySelector("#mName").value.trim(),duties:e.querySelector("#mDuties").value.trim(),capacity:Number(e.querySelector("#mCapacity").value)||48,status:e.querySelector("#mStatus").value,attachments:a};if(!n.name){flashToast("Name is required",!0);return}try{i?await apiPost("/personnel",n):await apiPut("/personnel/"+t._id,n),await B(),flashToast("Person saved! 📁"),e.remove(),T()}catch(s){flashToast(s.message,!0)}}}function ye(t){const i=!t;t=t||{name:"",notes:"",attachments:[]};const e=openModal(`
    <h3>${i?"Add New":"Edit"} Client</h3>
    <div class="field"><label>Client Name *</label><input id="mCName" type="text" value="${escapeHtml(t.name)}" placeholder="e.g. Network 18"></div>
    <div class="field"><label>Notes / Contract Details</label><textarea id="mCNotes" placeholder="Client specific notes, contact terms...">${escapeHtml(t.notes||"")}</textarea></div>
    <div style="margin-bottom:16px;">
      ${renderAttachmentUploader({id:"mClientFiles",label:"Brand Assets & Agreements",subtitle:"Upload brand guidelines, contracts, briefs or logos"})}
    </div>
    <div class="modal-actions"><button class="btn ghost" id="mCancel">Cancel</button><button class="btn gold" id="mSave">Save Client</button></div>
  `);bindAttachmentUploader("mClientFiles",{existing:t.attachments||[]}),e.querySelector("#mCancel").onclick=()=>e.remove(),e.querySelector("#mSave").onclick=async()=>{const a=getUploaderAttachments("mClientFiles"),n={name:e.querySelector("#mCName").value.trim(),notes:e.querySelector("#mCNotes").value.trim(),attachments:a};if(!n.name){flashToast("Name is required",!0);return}try{i?await apiPost("/clients",n):await apiPut("/clients/"+t._id,n),await B(),flashToast("Client saved! 📁"),e.remove(),T()}catch(s){flashToast(s.message,!0)}}}function xe(t){const i=!t;t=t||{name:"",hours:4};const e=openModal(`
    <h3>${i?"Add New":"Edit"} Service</h3>
    <div class="field"><label>Service Name *</label><input id="mSName" type="text" value="${escapeHtml(t.name)}" placeholder="e.g. UI/UX Design"></div>
    <div class="field"><label>Reference Effort (hrs)</label><input id="mSHours" type="number" value="${t.hours||4}" min="0"></div>
    <div class="modal-actions"><button class="btn ghost" id="mCancel">Cancel</button><button class="btn gold" id="mSave">Save Service</button></div>
  `);e.querySelector("#mCancel").onclick=()=>e.remove(),e.querySelector("#mSave").onclick=async()=>{const a={name:e.querySelector("#mSName").value.trim(),hours:Number(e.querySelector("#mSHours").value)||0};if(!a.name){flashToast("Name is required",!0);return}try{i?await apiPost("/services",a):await apiPut("/services/"+t._id,a),await B(),e.remove(),T()}catch(n){flashToast(n.message,!0)}}}async function Ie(t){const i=await apiGet("/users");let e="all",a="role",n="";function s(){let p=[...i];if(n){const l=n.toLowerCase();p=p.filter(c=>c.name&&c.name.toLowerCase().includes(l)||c.email&&c.email.toLowerCase().includes(l)||c.role&&c.role.toLowerCase().includes(l))}e==="admin"?p=p.filter(l=>l.role==="superadmin"||l.role==="admin"):e==="accounts"?p=p.filter(l=>l.role==="accounts"):e==="employee"?p=p.filter(l=>l.role==="employee"):e==="client"&&(p=p.filter(l=>l.role==="client"));const k={superadmin:1,admin:1,accounts:2,employee:3,client:4};a==="role"?p.sort((l,c)=>{const h=k[l.role]||9,A=k[c.role]||9;return h!==A?h-A:(l.name||"").localeCompare(c.name||"")}):a==="role-desc"?p.sort((l,c)=>{const h=k[l.role]||9,A=k[c.role]||9;return h!==A?A-h:(l.name||"").localeCompare(c.name||"")}):a==="name-asc"?p.sort((l,c)=>(l.name||"").localeCompare(c.name||"")):a==="name-desc"?p.sort((l,c)=>(c.name||"").localeCompare(l.name||"")):a==="status"&&p.sort((l,c)=>(c.active?1:0)-(l.active?1:0));const x=t.querySelector("#userTableBody");if(x){if(p.length===0){x.innerHTML='<tr><td colspan="6"><div class="empty" style="padding:32px 16px">No users found matching the selected filters.</div></td></tr>';return}x.innerHTML=p.map(l=>{const c=l.role==="superadmin",h=l.role==="admin",A=l.role==="accounts",g=l.role==="employee",w=c?'<span class="badge gold" style="font-weight:700">👑 Superadmin</span>':h?'<span class="badge gold" style="font-weight:700">🛡️ Admin</span>':A?'<span class="badge amber" style="font-weight:700">💳 Accounts</span>':g?'<span class="badge blue" style="font-weight:700">💼 Employee</span>':'<span class="badge green" style="font-weight:700">🤝 Client</span>',E=l.personnelId?escapeHtml(l.personnelId.name):l.clientId?escapeHtml(l.clientId.name):'<span class="muted">—</span>';return`
        <tr>
          <td style="padding-left:22px">
            <div style="font-weight:700;color:var(--text-1)">${escapeHtml(l.name)}</div>
          </td>
          <td><span style="color:var(--text-2);font-size:13px">${escapeHtml(l.email)}</span></td>
          <td>${w}</td>
          <td>${E}</td>
          <td><span class="badge ${l.active?"green":"gray"}">${l.active?"🟢 Active":"⚪ Disabled"}</span></td>
          <td class="num" style="padding-right:22px;text-align:right;white-space:nowrap">
            <div style="display:inline-flex;gap:6px;align-items:center;justify-content:flex-end">
              <button class="btn ghost small user-modules-btn" data-id="${l._id}" style="padding:4px 8px;font-size:11.5px;color:#0070F3;border-color:rgba(0,112,243,0.35);font-weight:600;" title="Customize Sidebar Modules for this Person">🧭 Modules</button>
              <button class="btn ghost small reset-pw-user" data-id="${l._id}" style="padding:4px 8px;font-size:11.5px" title="Change Password">🔑 Password</button>
              <button class="btn ghost small edit-user" data-id="${l._id}" style="padding:4px 8px;font-size:11.5px">Edit</button>
              <button class="btn danger small del-user" data-id="${l._id}" style="padding:4px 8px;font-size:11.5px">Remove</button>
            </div>
          </td>
        </tr>`}).join(""),x.querySelectorAll(".user-modules-btn").forEach(l=>{l.onclick=()=>{const c=i.find(h=>h._id===l.dataset.id);c&&Ne(c)}}),x.querySelectorAll(".reset-pw-user").forEach(l=>{l.onclick=async()=>{const c=i.find(A=>A._id===l.dataset.id);if(!c)return;const h=prompt(`Enter new password for ${c.name} (${c.email}):`);if(!(!h||!h.trim()))try{await apiPut("/users/"+c._id,{password:h.trim()}),flashToast(`Password successfully changed for ${c.name}! 🔑`)}catch(A){flashToast(A.message,!0)}}}),x.querySelectorAll(".edit-user").forEach(l=>l.onclick=()=>we(i.find(c=>c._id===l.dataset.id))),x.querySelectorAll(".del-user").forEach(l=>l.onclick=async()=>{const c=l.dataset.id,h=i.find(g=>g._id===c),A=h?h.name:"this user";if(confirm(`Permanently remove ${A} from CI360?`))try{await apiDelete("/users/"+c),flashToast(`User ${A} removed`);const g=i.findIndex(w=>w._id===c);g!==-1&&i.splice(g,1),s(),await Ie(t)}catch(g){flashToast(g.message,!0)}})}}const r=i.filter(p=>p.role==="superadmin"||p.role==="admin").length,m=i.filter(p=>p.role==="accounts").length,b=i.filter(p=>p.role==="employee").length,u=i.filter(p=>p.role==="client").length;t.innerHTML=`
    <section class="block">
      <header class="ci360-hero-banner">
        <div class="ci360-hero-left">
          <div class="ci360-hero-icon">👤</div>
          <div class="ci360-hero-title-group">
            <h1 class="ci360-hero-heading">User Accounts & Credentials</h1>
            <p class="ci360-hero-subheading">Manage login access, roles, and security credentials for all team and client users</p>
          </div>
        </div>
        <div class="ci360-hero-actions">
          <button class="btn primary" id="addUserBtn" type="button" style="font-weight:700;">+ Add User</button>
        </div>
      </header>

      <!-- Controls: Filter Chips, Search, Sort Dropdown -->
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:12px">
        <!-- Filter Tabs -->
        <div style="display:flex;gap:6px;flex-wrap:wrap">
          <button class="pchip active user-role-filter" data-role="all">All (${i.length})</button>
          <button class="pchip user-role-filter" data-role="admin">👑 Admins (${r})</button>
          <button class="pchip user-role-filter" data-role="accounts">💳 Accounts (${m})</button>
          <button class="pchip user-role-filter" data-role="employee">💼 Employees (${b})</button>
          <button class="pchip user-role-filter" data-role="client">🤝 Clients (${u})</button>
        </div>

        <!-- Search & Sort Controls -->
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
          <input type="text" id="userSearchInp" placeholder="🔍 Search users..." style="width:170px;padding:6px 10px;font-size:12.5px;border-radius:var(--r-sm)">
          
          <div style="display:flex;align-items:center;gap:6px">
            <span style="font-size:12px;font-weight:700;color:var(--text-3);white-space:nowrap">Sort:</span>
            <select id="userSortSel" style="padding:6px 10px;font-size:12.5px;border-radius:var(--r-sm);width:auto">
              <option value="role" selected>Role (Admin → Employee → Client)</option>
              <option value="role-desc">Role (Client → Employee → Admin)</option>
              <option value="name-asc">Name (A → Z)</option>
              <option value="name-desc">Name (Z → A)</option>
              <option value="status">Status (Active First)</option>
            </select>
          </div>
        </div>
      </div>

      <div class="card table-card" style="padding:0;overflow:hidden">
        <div class="table-wrapper">
          <table style="width:100%;border-collapse:collapse;min-width:700px">
            <thead>
              <tr>
                <th style="width:22%;padding-left:22px">Name</th>
                <th style="width:26%">Email / Login</th>
                <th style="width:16%">Role</th>
                <th style="width:18%">Linked Profile</th>
                <th style="width:10%">Status</th>
                <th class="num" style="width:8%;padding-right:22px;text-align:right">Actions</th>
              </tr>
            </thead>
            <tbody id="userTableBody"></tbody>
          </table>
        </div>
      </div>
    </section>`,s(),t.querySelectorAll(".user-role-filter").forEach(p=>{p.onclick=()=>{t.querySelectorAll(".user-role-filter").forEach(k=>k.classList.remove("active")),p.classList.add("active"),e=p.dataset.role,s()}});const o=t.querySelector("#userSortSel");o&&(o.onchange=()=>{a=o.value,s()});const d=t.querySelector("#userSearchInp");d&&(d.oninput=()=>{n=d.value.trim(),s()});const v=t.querySelector("#addUserBtn");v&&(v.onclick=()=>we(null))}function we(t){const i=!t;t=t||{name:"",email:"",role:"employee",personnelId:"",clientId:"",active:!0};const e=t.role,a=openModal(`<h3>${i?"Add":"Edit"} User</h3>
    <div class="field-row">
      <div class="field"><label>Name</label><input id="uName" type="text" value="${escapeHtml(t.name)}"></div>
      <div class="field"><label>Email</label><input id="uEmail" type="email" value="${escapeHtml(t.email)}"></div>
    </div>
    <div class="field-row">
      <div class="field"><label>Role</label><select id="uRole">
        <option value="superadmin" ${e==="superadmin"?"selected":""}>👑 Superadmin</option>
        <option value="admin" ${e==="admin"?"selected":""}>🛡️ Admin</option>
        <option value="accounts" ${e==="accounts"?"selected":""}>💳 Accounts & Finance</option>
        <option value="employee" ${e==="employee"?"selected":""}>💼 Employee</option>
        <option value="client" ${e==="client"?"selected":""}>🤝 Client</option></select></div>
      <div class="field"><label>Password ${i?"*":"(leave blank to keep current)"}</label><input id="uPassword" type="text" placeholder="${i?"Set initial password":"Enter new password to change"}" autocomplete="off"></div>
    </div>
    <div class="field" id="uLinkWrap"></div>
    <div class="field"><label><input type="checkbox" id="uActive" ${t.active?"checked":""}> Active</label></div>
    <div class="modal-actions"><button class="btn ghost" id="mCancel">Cancel</button><button class="btn gold" id="mSave">Save</button></div>`);function n(){const s=a.querySelector("#uRole").value,r=a.querySelector("#uLinkWrap");s==="employee"?r.innerHTML=`<label>Linked Personnel</label><select id="uPersonnel"><option value="">Select…</option>${y.personnel.map(m=>`<option value="${m._id}" ${t.personnelId&&(t.personnelId._id||t.personnelId)===m._id?"selected":""}>${escapeHtml(m.name)}</option>`).join("")}</select>`:s==="client"?r.innerHTML=`<label>Linked Client</label><select id="uClient"><option value="">Select…</option>${y.clients.map(m=>`<option value="${m._id}" ${t.clientId&&(t.clientId._id||t.clientId)===m._id?"selected":""}>${escapeHtml(m.name)}</option>`).join("")}</select>`:r.innerHTML=""}a.querySelector("#uRole").onchange=n,n(),a.querySelector("#mCancel").onclick=()=>a.remove(),a.querySelector("#mSave").onclick=async()=>{const s=a.querySelector("#uRole").value,r={name:a.querySelector("#uName").value.trim(),email:a.querySelector("#uEmail").value.trim(),role:s,active:a.querySelector("#uActive").checked,personnelId:s==="employee"&&a.querySelector("#uPersonnel")?.value||null,clientId:s==="client"&&a.querySelector("#uClient")?.value||null},m=a.querySelector("#uPassword").value;if(m&&(r.password=m),!r.name||!r.email){flashToast("Name and email required",!0);return}if(i&&!m){flashToast("Password required for a new user",!0);return}try{i?await apiPost("/users",r):await apiPut("/users/"+t._id,r),a.remove(),T()}catch(b){flashToast(b.message,!0)}}}let Q={date:new Date().toISOString().slice(0,10),personnelId:"all",filter:"all",search:""};async function ht(t){Je(t,{userRole:"superadmin",currentUser:z})}window.adminToggleTask=async function(t){try{await apiPatch("/tasks/"+t+"/toggle",{}),flashToast("Task status updated"),T()}catch(i){flashToast(i.message,!0)}};window.adminEditTask=async function(t){try{const e=(await apiGet("/tasks")).find(m=>m._id===t);if(!e)return;const a=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):""),n=prompt("Edit task title:",e.title);if(n===null)return;const s=prompt("Edit completion date (YYYY-MM-DD):",a),r={};n.trim()&&(r.title=n.trim()),s&&s.trim()&&(r.completionDateStr=s.trim(),r.completionDate=s.trim(),r.dateStr=s.trim()),await apiPut("/tasks/"+t,r),flashToast("Task updated"),T()}catch(i){flashToast(i.message,!0)}};window.adminQuickAddTaskForEmp=async function(t){const i=prompt("Enter task for this employee:");if(!(!i||!i.trim()))try{const e=new Date,a=`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`,n=Q.date==="all"?a:Q.date;await apiPost("/tasks",{title:i.trim(),personnelId:t,dueDate:n,priority:"Medium",status:"Todo"}),flashToast("Task assigned to employee! ✍️"),T()}catch(e){flashToast(e.message,!0)}};window.adminDeleteTask=async function(t){if(confirm("Delete this task?"))try{await apiDelete("/tasks/"+t),flashToast("Task deleted"),T()}catch(i){flashToast(i.message,!0)}};window.adminClearCompletedTasks=async function(t){if(confirm("Delete completed tasks?"))try{const i={date:Q.date};t&&t!=="all"?i.personnelId=t:Q.personnelId&&Q.personnelId;const e=await apiPost("/tasks/clear-completed",i);flashToast(`Completed tasks deleted (${e.deletedCount||0} removed) 🗑️`),T()}catch(i){flashToast(i.message,!0)}};window.addEventListener("ci360:dataUpdated",()=>{const t=document.activeElement,i=t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable),e=document.querySelector(".modal-bg, .modal-backdrop, #jobModal, .modal");!i&&!e&&$.tab!=="logjob"&&T(!0)});Qe();function yt(t,i,e,a="denial"){const n=a==="revision",s=openModal(`
    <div style="margin-bottom:14px">
      <div style="font-size:18px;font-weight:800;color:var(--text-1);margin-bottom:4px;display:flex;align-items:center;gap:8px">
        <span>🔁</span> Resubmit Work to Client for Approval
      </div>
      <div style="font-size:12.5px;color:var(--text-3)">${escapeHtml(i)}</div>
    </div>

    ${e?`
      <div style="margin-bottom:14px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.25);border-radius:var(--r-sm);padding:10px 14px">
        <strong style="color:var(--red-500);font-size:11.5px;text-transform:uppercase;letter-spacing:0.5px;display:block;margin-bottom:2px">${n?"Client's Revision Request / Notes:":"Client's Previous Denial Reason:"}</strong>
        <div style="font-size:12.5px;color:var(--text-1)">"${escapeHtml(e)}"</div>
      </div>
    `:""}

    <div class="field" style="margin-bottom:12px">
      <label for="mAdmResubNotes" style="font-weight:700">Resubmission / Correction Notes</label>
      <input type="text" id="mAdmResubNotes" placeholder="e.g. Corrected deliverables according to client notes, updated live website link..." style="width:100%;box-sizing:border-box;padding:8px 10px;font-size:13px" />
    </div>

    <div class="field" style="margin-bottom:12px">
      <label for="mAdmResubUrl" style="font-weight:700;color:var(--brand-500)">🌐 Live Deliverable URL / Website Link (Optional)</label>
      <input type="url" id="mAdmResubUrl" placeholder="https://example.com, Figma link, staging site, Google Drive..." style="width:100%;box-sizing:border-box;padding:8px 10px;font-size:13px" />
      <span style="font-size:11px;color:var(--text-4)">For live websites, applications, Figma links or cloud files</span>
    </div>

    <div style="margin-bottom:16px">
      ${renderAttachmentUploader({id:"mAdmResubUp",label:"Upload Corrected Files (Optional if URL provided)",subtitle:"Upload corrected exports, PDFs, images or archive files"})}
    </div>

    <div class="modal-actions">
      <button class="btn ghost" id="mAdmResubCancel">Cancel</button>
      <button class="btn gold" id="mAdmResubConfirm" style="font-weight:700">🔁 Resubmit to Client for Approval</button>
    </div>
  `);bindAttachmentUploader("mAdmResubUp"),s.querySelector("#mAdmResubCancel").onclick=()=>s.remove(),s.querySelector("#mAdmResubConfirm").onclick=async()=>{const r=s.querySelector("#mAdmResubNotes").value.trim(),m=s.querySelector("#mAdmResubUrl").value.trim(),b=getUploaderAttachments("mAdmResubUp"),u=s.querySelector("#mAdmResubConfirm");u.disabled=!0,u.textContent="Resubmitting…";try{await apiPost(`/jobs/${t}/resubmit`,{notes:r,url:m,deliverables:b}),flashToast("Job resubmitted to client for re-approval! 🔁🎉"),s.remove(),T()}catch(o){flashToast(o.message,!0),u.disabled=!1,u.textContent="🔁 Resubmit to Client for Approval"}}}
