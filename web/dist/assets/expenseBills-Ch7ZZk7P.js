import{x as Ze,c as se,k as N,e as r,g as V,p as pe,j as oe,l as Le,m as _e,y as Je,z as et,A as ve}from"./api-BXF1aaAg.js";import{P as Ve}from"./proposalLogo-CEzMQcIk.js";const Se={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js",xlsx:"https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"};function ke(o,l){return l&&window[l]?Promise.resolve(window[l]):new Promise((i,e)=>{const p=document.querySelector(`script[src="${o}"]`);if(p){if(l&&window[l])return i(window[l]);p.addEventListener("load",()=>i(l?window[l]:!0)),p.addEventListener("error",()=>e(new Error("Failed to load "+o)));return}const m=document.createElement("script");m.src=o,m.async=!0,m.onload=()=>i(l?window[l]:!0),m.onerror=()=>e(new Error("Failed to load "+o)),document.head.appendChild(m)})}async function Ge(){return Ve}function we(o=7){return Array.from({length:o},(l,i)=>({srNo:i+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}))}function G(o){if(!o)return"";const l=String(o).trim(),i=l.match(/^(\d{4})-(\d{2})-(\d{2})$/);return i?`${i[3]}-${i[2]}-${i[1]}`:l}function de(o){return o===""||o===null||o===void 0||isNaN(Number(o))?"":"₹ "+Number(o).toLocaleString("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2})}function ce(o){const i=(o.sheetDate||(o.createdAt?new Date(o.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return i?i[1]:""}function ue(o){if(!o)return"Unspecified";const[l,i]=o.split("-"),e=new Date(Number(l),Number(i)-1,1);return isNaN(e.getTime())?o:e.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function he(o){return String(o||"").trim().replace(/[^a-zA-Z0-9_-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,48)||"Sheet"}function tt(o,l="Sheet"){return String(o||"").replace(/[\[\]:*?/\\]/g," ").replace(/\s+/g," ").trim().slice(0,31)||l}function ot(o){const l=[];return o.forEach((i,e)=>{Array.isArray(i)&&i.forEach((p,m)=>{if(e===0&&m===0&&i.length===1)return;const f=p==null?0:String(p).length;l[m]=Math.max(l[m]||10,Math.min(42,f+3))})}),l.map(i=>({wch:i}))}function nt(o,l){const e=`<!doctype html><html><head><meta charset="UTF-8"></head><body>${o.map(c=>{const y=c.aoa.map((k,$)=>`<tr>${(k||[]).map(q=>{const C=$===0?"th":"td";return`<${C} style="border:1px solid #cbd5e1;padding:5px 8px;">${r(q==null?"":String(q))}</${C}>`}).join("")}</tr>`).join("");return`<h3>${r(c.name)}</h3><table border="1" style="border-collapse:collapse;margin-bottom:20px;">${y}</table>`}).join("")}</body></html>`,p=new Blob(["\uFEFF"+e],{type:"application/vnd.ms-excel;charset=utf-8;"}),m=URL.createObjectURL(p),f=document.createElement("a");f.href=m,f.download=`${l}.xls`,document.body.appendChild(f),f.click(),f.remove(),setTimeout(()=>URL.revokeObjectURL(m),1e3)}async function Xe(o,l){try{const i=await ke(Se.xlsx,"XLSX");if(i&&i.utils&&typeof i.writeFile=="function"){const e=i.utils.book_new(),p=new Set;return o.forEach((m,f)=>{let c=tt(m.name,`Sheet${f+1}`),y=2;for(;p.has(c.toLowerCase());){const $=`_${y++}`;c=c.slice(0,31-$.length)+$}p.add(c.toLowerCase());const k=i.utils.aoa_to_sheet(m.aoa);k["!cols"]=ot(m.aoa),i.utils.book_append_sheet(e,k,c)}),i.writeFile(e,`${l}.xlsx`),".xlsx"}}catch(i){console.warn("SheetJS CDN unavailable, falling back to .xls export:",i)}return nt(o,l),".xls"}async function Pe(o,l){const i=l?l.textContent:"";l&&(l.disabled=!0,l.textContent="Exporting…");try{const e=Array.isArray(o.rows)?o.rows:[],p=e.filter(t=>t&&(t.date||t.vendorName||t.billNo||t.amount!==""&&t.amount!=null||t.particulars||t.originalBillReceived||t.remarks)),m=p.length>0?p:e,f=e.reduce((t,g)=>t+(g&&g.amount!==""&&g.amount!=null&&!isNaN(Number(g.amount))?Number(g.amount):0),0),c=Number(o.totalRevenue)||0,y=c-f,k=ue(ce(o)),$=[["EXPENSES AGAINST REVENUE BILL"],["Client Name",o.clientName||"Unassigned","","Sheet Date",G(o.sheetDate||""),"","Month",k],["Total Revenue (₹)",c,"","Total Expense (₹)",f,"","Net Revenue (₹)",y],[],["Sr. No.","Date","Vendor Name","Bill No.","Amount (₹)","Activity / Particulars","Original Bill Received (Yes / No)","Remarks"]];m.length===0?$.push([1,"","Empty draft","",0,"","",""]):m.forEach((t,g)=>{const s=t.amount!==""&&t.amount!==null&&t.amount!==void 0&&!isNaN(Number(t.amount))?Number(t.amount):"";$.push([g+1,G(t.date||""),t.vendorName||"",t.billNo||"",s,t.particulars||"",t.originalBillReceived||"",t.remarks||""])}),$.push([]),$.push(["","","","Total Expense (₹)",f,"Total Revenue (₹): "+c,"Net Revenue (₹)",y]),o.description&&$.push(["Description",o.description]);const _=he(o.clientName||"Unassigned"),q=he(o.sheetDate||new Date().toISOString().slice(0,10)),C=await Xe([{name:o.clientName||"Expense Bill",aoa:$}],`Expenses_Against_Revenue_${_}_${q}`);N(`Excel sheet downloaded (${C}) 📊`)}catch(e){console.error("Expense Bill Excel Error:",e),N("Failed to export Excel: "+e.message,!0)}finally{l&&(l.disabled=!1,l.textContent=i)}}function lt(o){if(!o)return"Unspecified";const[l,i]=o.split("-"),e=new Date(Number(l),Number(i)-1,1);return isNaN(e.getTime())?o:e.toLocaleDateString("en-US",{month:"long"})}function le(o,l){let i,e;if(o&&/^\d{4}-\d{2}$/.test(o))[i,e]=o.split("-").map(Number);else{const c=new Date;i=c.getFullYear(),e=c.getMonth()+1}const p=new Date(i,e-1+Number(l||0),1),m=p.getFullYear(),f=String(p.getMonth()+1).padStart(2,"0");return`${m}-${f}`}function it(o,l,i="same-day",e=1){if(!l||!/^\d{4}-\d{2}$/.test(l))return o||"";const[p,m]=l.split("-").map(Number),f=new Date(p,m,0).getDate();let c=1;if(i==="first")c=1;else if(i==="custom"){const y=parseInt(e,10);c=Math.min(f,Math.max(1,isNaN(y)?1:y))}else{const y=String(o||"").trim().match(/^\d{4}-\d{2}-(\d{2})$/),k=y?parseInt(y[1],10):1;c=Math.min(f,Math.max(1,isNaN(k)?1:k))}return`${p}-${String(m).padStart(2,"0")}-${String(c).padStart(2,"0")}`}function at(o,l){const i=String(o||"").trim(),e=i.match(/^\d{4}-\d{2}-(\d{2})$/);if(!e||!l||!/^\d{4}-\d{2}$/.test(l))return i;const[p,m]=l.split("-").map(Number),f=new Date(p,m,0).getDate(),c=Math.min(f,Math.max(1,parseInt(e[1],10)));return`${p}-${String(m).padStart(2,"0")}-${String(c).padStart(2,"0")}`}function je(o,l,{includeMonthCol:i=!1,clientLabel:e="All Clients",exportedOn:p=""}={}){const m=[[o],["Client Filter",e,"Exported On",p,"Total Sheets",l.length],[],i?["Sr. No.","Month","Sheet Date","Client Name","Total Revenue (₹)","Item Date","Vendor Name","Bill No.","Expense Amount (₹)","Activity / Particulars","Original Bill Received","Remarks","Net Revenue (₹)","Description"]:["Sr. No.","Sheet Date","Client Name","Total Revenue (₹)","Item Date","Vendor Name","Bill No.","Expense Amount (₹)","Activity / Particulars","Original Bill Received","Remarks","Net Revenue (₹)","Description"]];let f=1,c=0,y=0;return l.forEach(k=>{const $=ue(ce(k)),_=Number(k.totalRevenue)||0,q=Array.isArray(k.rows)?k.rows:[],C=q.filter(s=>s&&(s.vendorName||s.billNo||s.amount!==""&&s.amount!=null||s.particulars||s.remarks)),t=k.totalAmount!==void 0&&k.totalAmount!==null&&!isNaN(Number(k.totalAmount))?Number(k.totalAmount):q.reduce((s,b)=>s+(b&&b.amount!==""&&b.amount!=null&&!isNaN(Number(b.amount))?Number(b.amount):0),0),g=_-t;if(c+=_,y+=t,C.length===0){const s=[f++,...i?[$]:[],G(k.sheetDate||""),k.clientName||"Unassigned",_,"","Empty draft","",0,"","","",g,k.description||""];m.push(s)}else C.forEach((s,b)=>{const F=s.amount!==""&&s.amount!==null&&s.amount!==void 0&&!isNaN(Number(s.amount))?Number(s.amount):0,I=[f++,...i?[$]:[],G(k.sheetDate||""),k.clientName||"Unassigned",b===0?_:"",G(s.date||""),s.vendorName||"",s.billNo||"",F,s.particulars||"",s.originalBillReceived||"",s.remarks||"",b===0?g:"",b===0&&k.description||""];m.push(I)})}),m.push([]),i?m.push(["","","","GRAND TOTAL",c,"","","",y,"","","",c-y,""]):m.push(["","","TOTAL",c,"","","",y,"","","",c-y,""]),m}async function Ue(o,l={},i){if(!Array.isArray(o)||o.length===0){N("No expense bill records to export",!0);return}const e=i?i.textContent:"";i&&(i.disabled=!0,i.textContent="Exporting Excel…");try{const p=!l.monthFilter||l.monthFilter==="all",m=p?"All Months":ue(l.monthFilter),f=l.clientFilter&&l.clientFilter!=="all"?l.clientFilter==="__unassigned__"?"Unassigned Client":l.clientFilter:"All Clients",c=G(new Date().toISOString().slice(0,10)),y=new Map;o.forEach(t=>{const g=ce(t)||"0000-00";y.has(g)||y.set(g,{key:g,shortName:lt(ce(t)),fullLabel:ue(ce(t)),bills:[]}),y.get(g).bills.push(t)});const k=Array.from(y.values()).sort((t,g)=>g.key.localeCompare(t.key)),$=new Map;k.forEach(t=>{$.set(t.shortName,($.get(t.shortName)||0)+1)});const _=[];if(k.forEach(t=>{const g=($.get(t.shortName)||0)>1?t.fullLabel:t.shortName,s=je(`${t.fullLabel.toUpperCase()} — EXPENSES AGAINST REVENUE BILL`,t.bills,{includeMonthCol:!1,clientLabel:f,exportedOn:c});_.push({name:g,aoa:s})}),p){const t=je("ALL MONTHS ENTRIES — EXPENSES AGAINST REVENUE BILL",o,{includeMonthCol:!0,clientLabel:f,exportedOn:c});_.push({name:"All Months Entries",aoa:t})}const q=["Expenses_Against_Revenue",he(m)];l.clientFilter&&l.clientFilter!=="all"&&q.push(he(f)),q.push(new Date().toISOString().slice(0,10));const C=await Xe(_,q.join("_"));N(`Exported ${o.length} sheet(s) for ${m} to Excel (${C}) 📊`)}catch(p){console.error("Multi Expense Bills Excel Error:",p),N("Failed to export Excel: "+p.message,!0)}finally{i&&(i.disabled=!1,i.textContent=e)}}function We(o,l){const i=Array.isArray(o.rows)?o.rows:[],e=Math.max(1,i.length),p=[];for(let f=0;f<e;f++){const c=i[f]||{};p.push({srNo:f+1,date:G(c.date||""),vendorName:c.vendorName||"",billNo:c.billNo||"",amount:de(c.amount),particulars:c.particulars||"",originalBillReceived:c.originalBillReceived||"",remarks:c.remarks||""})}const m=i.reduce((f,c)=>f+(c.amount!==""&&c.amount!=null&&!isNaN(Number(c.amount))?Number(c.amount):0),0);return`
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
            <img src="${l}" alt="CI 360" style="width:44px;height:44px;object-fit:contain;display:block;margin:0 auto 3px;" />
            <div style="font-size:11px;font-weight:800;color:#0369a1;letter-spacing:0.3px;">CI <span style="color:#06b6d4;">360°</span></div>
          </td>
          <td colspan="4" style="border:1.2px solid #1f2937;padding:10px 10px;text-align:center;vertical-align:middle;background:#ffffff !important;">
            <div style="font-size:18px;font-weight:800;letter-spacing:0.8px;color:#111827;text-transform:uppercase;">
              EXPENSES AGAINST REVENUE BILL
            </div>
            ${o.clientName?`<div style="font-size:12.5px;font-weight:700;color:#1f2937;margin-top:4px;">Client: ${r(o.clientName)}</div>`:""}
          </td>
          <td colspan="3" style="border:1.2px solid #1f2937;padding:8px 12px;text-align:left;vertical-align:middle;background:#ffffff !important;font-size:12px;font-weight:700;color:#111827;line-height:1.55;">
            <div>Date: <span style="font-weight:600;margin-left:6px;">${r(G(o.sheetDate||""))}</span></div>
            ${o.totalRevenue?`<div>Total Revenue: <span style="font-weight:700;margin-left:4px;">${r(de(o.totalRevenue))}</span></div>`:""}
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
        ${p.map(f=>`
          <tr style="height:34px;background:#ffffff;">
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${f.srNo}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${r(f.date)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${r(f.vendorName)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;word-break:break-word;">${r(f.billNo)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:right;color:#111827;background:#ffffff !important;font-weight:600;">${r(f.amount)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${r(f.particulars)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;font-weight:600;">${r(f.originalBillReceived)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${r(f.remarks)}</td>
          </tr>
        `).join("")}

        <!-- Light Grey Divider / Total Bar -->
        <tr class="eb-pdf-total-row" style="background:#d1d5db;height:24px;">
          <td colspan="4" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${m>0?"Total Expense :":""}
          </td>
          <td style="border:1px solid #1f2937;padding:4px 8px;font-size:12px;font-weight:800;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${m>0?r(de(m)):""}
          </td>
          <td colspan="3" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${o.totalRevenue!==""&&o.totalRevenue!==null&&o.totalRevenue!==void 0&&Number(o.totalRevenue)>0?`Total Revenue: ${r(de(o.totalRevenue))} &nbsp;|&nbsp; Net Revenue: ${r(de(Number(o.totalRevenue)-m))}`:""}
          </td>
        </tr>
      </table>

      ${o.description?`
        <div style="margin-top:10px;font-size:12px;color:#111827;white-space:pre-wrap;">
          <strong>Description:</strong> ${r(o.description)}
        </div>
      `:""}
      <div style="margin-top:8px;font-size:13px;font-weight:600;color:#111827;">
        Attachment Vendor Bill
      </div>
    </div>
  `}async function Oe(o,l){const i=l?l.textContent:"";l&&(l.disabled=!0,l.textContent="Generating PDF…");const e=document.createElement("div");e.style.cssText="position:fixed;top:-99999px;left:-99999px;width:1050px;background:#ffffff;z-index:-1;",document.body.appendChild(e);try{const[p,m,f]=await Promise.all([ke(Se.html2canvas,"html2canvas"),ke(Se.jspdf,"jspdf"),Ge()]),{jsPDF:c}=m||window.jspdf;e.innerHTML=We(o,f);const y=e.querySelector(".eb-pdf-sheet"),k=y.querySelectorAll("img");await Promise.all(Array.from(k).map(M=>M.complete?Promise.resolve():new Promise(U=>{M.onload=U,M.onerror=U})));const $=await p(y,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),_=$.toDataURL("image/png"),q=new c({unit:"mm",format:"a4",orientation:"landscape"}),C=q.internal.pageSize.getWidth(),t=q.internal.pageSize.getHeight(),g=8,s=C-g*2,b=t-g*2;let F=s,I=$.height*F/$.width;I>b&&(I=b,F=$.width*I/$.height);const B=(C-F)/2,x=(t-I)/2;q.addImage(_,"PNG",B,x,F,I);const R=(o.sheetDate||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");q.save(`Expenses_Against_Revenue_Bill_${R}.pdf`),N("PDF downloaded successfully! 📄")}catch(p){console.error("Expense Bill PDF Error:",p),N("Failed to generate PDF: "+p.message,!0)}finally{e.remove(),l&&(l.disabled=!1,l.textContent=i)}}async function He(o){const l=await Ge(),i=We(o,l),e=window.open("","_blank","width=1150,height=780");if(!e){N("Popup blocked. Please allow popups to print.",!0);return}e.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Expenses Against Revenue Bill - ${r(G(o.sheetDate||""))}</title>
        <style>
          @page { size: A4 landscape; margin: 10mm; }
          body { margin: 0; padding: 0; background: #fff; display: flex; justify-content: center; }
          .eb-pdf-sheet { width: 100% !important; max-width: 1050px !important; }
        </style>
      </head>
      <body>
        ${i}
        <script>
          window.onload = function() {
            setTimeout(function() { window.focus(); window.print(); }, 300);
          };
        <\/script>
      </body>
    </html>
  `),e.document.close()}async function dt(o){if(!o)return;const l=Ze(),i=!!(l&&l.role==="superadmin"),e={bills:[],clients:[],loading:!0,view:"list",editingBill:null,search:"",clientFilter:"all",monthFilter:"all",selectedIds:new Set,deletedCount:0};async function p(){e.loading=!0,C();try{const[t,g,s]=await Promise.all([se("/expense-bills"),se("/clients").catch(()=>[]),i?se("/expense-bills/deleted").catch(()=>null):Promise.resolve(null)]);e.bills=Array.isArray(t)?t:[],e.clients=Array.isArray(g)?g:[],i&&s&&typeof s.total=="number"&&(e.deletedCount=s.total);const b=new Set(e.bills.map(F=>String(F._id)));e.selectedIds.forEach(F=>{b.has(F)||e.selectedIds.delete(F)})}catch(t){N("Failed to load expense bills: "+t.message,!0),e.bills=[]}finally{e.loading=!1,C()}}function m(){const t=new Date().toISOString().slice(0,10),g=e.monthFilter!=="all"&&/^\d{4}-\d{2}$/.test(e.monthFilter)&&!t.startsWith(e.monthFilter)?`${e.monthFilter}-01`:t;e.editingBill={_id:null,sheetDate:g,clientId:null,clientName:"",totalRevenue:"",rows:we(7),description:"",attachments:[]},e.view="editor",C()}function f(t){const g=Array.isArray(t.rows)&&t.rows.length>0?t.rows.map((s,b)=>({srNo:b+1,date:s.date||"",vendorName:s.vendorName||"",billNo:s.billNo||"",amount:s.amount!==null&&s.amount!==void 0?s.amount:"",particulars:s.particulars||"",originalBillReceived:s.originalBillReceived||"",remarks:s.remarks||""})):we(7);e.editingBill={_id:t._id,sheetDate:t.sheetDate||"",clientId:t.clientId||null,clientName:t.clientName||"",totalRevenue:t.totalRevenue!==null&&t.totalRevenue!==void 0&&t.totalRevenue!==0?t.totalRevenue:(t.totalRevenue===0,""),rows:g,description:t.description||"",attachments:Array.isArray(t.attachments)?[...t.attachments]:[]},e.view="editor",C()}function c(t){const s=(t.sheetDate||(t.createdAt?new Date(t.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return s?s[1]:""}function y(t){if(!t)return"";const[g,s]=t.split("-"),b=new Date(Number(g),Number(s)-1,1);return isNaN(b.getTime())?t:b.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function k(){const t=e.search.toLowerCase().trim(),g=Array.from(new Set(e.bills.map(n=>(n.clientName||"").trim()).filter(Boolean))).sort((n,a)=>n.localeCompare(a)),s=Array.from(new Set(e.bills.map(c).filter(Boolean))).sort((n,a)=>a.localeCompare(n)),b=e.bills.filter(n=>{if(e.clientFilter!=="all"){const u=(n.clientName||"").trim();if(e.clientFilter==="__unassigned__"){if(u)return!1}else if(u.toLowerCase()!==e.clientFilter.toLowerCase())return!1}return e.monthFilter!=="all"&&c(n)!==e.monthFilter?!1:t?[n.clientName,n.sheetDate,n.totalRevenue,...Array.isArray(n.rows)?n.rows.flatMap(u=>[u.vendorName,u.billNo,u.particulars,u.remarks]):[]].filter(Boolean).join(" ").toLowerCase().includes(t):!0}).sort((n,a)=>{const u=(n.clientName||"zzzz").trim().toLowerCase(),D=(a.clientName||"zzzz").trim().toLowerCase();if(u!==D)return u.localeCompare(D);const L=n.sheetDate||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):"");return(a.sheetDate||(a.createdAt?new Date(a.createdAt).toISOString().slice(0,10):"")).localeCompare(L)}),F=b.length,I=b.reduce((n,a)=>n+(Number(a.totalAmount)||0),0),B=b.reduce((n,a)=>n+(Number(a.totalRevenue)||0),0);b.reduce((n,a)=>{const u=(a.rows||[]).filter(D=>D.vendorName||D.billNo||D.amount||D.particulars).length;return n+u},0);const x=b.filter(n=>e.selectedIds.has(String(n._id))),R=e.selectedIds.size,M=b.length>0&&x.length===b.length,U=e.monthFilter!=="all"?e.bills.filter(n=>c(n)===e.monthFilter):[];o.innerHTML=`
      <div class="eb-wrap" style="max-width:1280px;margin:0 auto;">
        <div class="section-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;">
          <div>
            <h2 style="margin:0;font-size:20px;font-weight:800;color:var(--text-1);display:flex;align-items:center;gap:8px;">
              <span>🧾</span> Expenses Against Revenue Bill
            </h2>
            <div style="font-size:12.5px;color:var(--text-3);margin-top:2px;">
              Client-wise expense voucher sheets — fill, edit, duplicate month-wise to future months & export Excel or PDF
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <select id="ebMonthFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${e.monthFilter==="all"?"selected":""}>All Months</option>
              ${s.map(n=>`<option value="${r(n)}" ${e.monthFilter===n?"selected":""}>${r(y(n))}</option>`).join("")}
            </select>
            <select id="ebClientFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${e.clientFilter==="all"?"selected":""}>All Clients</option>
              ${g.map(n=>`<option value="${r(n)}" ${e.clientFilter===n?"selected":""}>${r(n)}</option>`).join("")}
              ${e.bills.some(n=>!(n.clientName||"").trim())?`<option value="__unassigned__" ${e.clientFilter==="__unassigned__"?"selected":""}>Unassigned Client</option>`:""}
            </select>
            <input type="text" id="ebSearchInput" class="input" placeholder="🔍 Search client, vendor, bill no..." value="${r(e.search)}" style="width:210px;font-size:12.5px;">
            ${e.monthFilter!=="all"&&U.length>0?`<button type="button" id="ebDeleteMonthBtn" class="btn danger" title="Delete all ${U.length} sheet(s) in ${r(y(e.monthFilter))} (restorable by Super Admin for 7 days)">🗑️ Delete ${r(y(e.monthFilter))}</button>`:""}
            ${e.bills.length>0?'<button type="button" id="ebCopyToMonthBtn" class="btn ghost" style="border-color:var(--accent);color:var(--accent);font-weight:700;" title="Duplicate full month or selected sheets into next / future month(s)">📅 Duplicate to Month</button>':""}
            ${b.length>0?`<button type="button" id="ebExportExcelBtn" class="btn ghost" style="border-color:#10b981;color:#10b981;font-weight:700;" title="Export ${e.monthFilter==="all"?"All Months":r(y(e.monthFilter))} data to Excel (.xlsx)">📊 Export Excel${e.monthFilter==="all"?" (All Months)":""}</button>`:""}
            ${i?`<button type="button" id="ebRestoreTrashBtn" class="btn ghost" style="border-color:#f59e0b;color:#f59e0b;font-weight:700;" title="Super Admin Only: Restore deleted sheets within 7 days">♻️ Restore Deleted${e.deletedCount>0?` (${e.deletedCount})`:""}</button>`:""}
            <button type="button" id="ebNewBtn" class="btn primary">+ New Expense Bill Sheet</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Saved Sheets</div>
            <div class="kpi-value">${F}</div>
            <div class="kpi-sub">Sorted client-wise</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-value" style="color:#10b981;">${V(B)}</div>
            <div class="kpi-sub">Across displayed client bills</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Billed Expenses</div>
            <div class="kpi-value">${V(I)}</div>
            <div class="kpi-sub">Across displayed sheets</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Revenue</div>
            <div class="kpi-value" style="color:${B-I>=0?"#10b981":"#ef4444"};">${V(B-I)}</div>
            <div class="kpi-sub">Total Revenue − Total Expense</div>
          </div>
        </div>

        ${R>0?`
          <div class="card" style="padding:10px 14px;margin-bottom:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border:1px solid var(--accent);background:rgba(59,130,246,0.08);">
            <div style="font-size:13px;font-weight:700;color:var(--text-1);display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:var(--accent);color:#fff;font-size:11.5px;font-weight:800;">${R}</span>
              <span>sheet${R===1?"":"s"} selected</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button type="button" id="ebBulkCopyMonthBtn" class="btn small primary">📅 Duplicate Selected to Month</button>
              <button type="button" id="ebBulkExportExcelBtn" class="btn small ghost" style="border-color:#10b981;color:#10b981;font-weight:700;">📊 Export Selected Excel</button>
              <button type="button" id="ebBulkDeleteBtn" class="btn small danger">🗑️ Delete Selected (${R})</button>
              <button type="button" id="ebClearSelBtn" class="btn small ghost">Clear Selection</button>
            </div>
          </div>
        `:""}

        ${e.loading?'<div class="empty">Loading expense bill sheets…</div>':b.length===0?`
          <div class="card" style="padding:42px 24px;text-align:center;">
            <div style="font-size:36px;margin-bottom:10px;">🧾</div>
            <h3 style="margin:0 0 6px;color:var(--text-1);">No Expense Against Revenue Bills Yet</h3>
            <p style="margin:0 0 16px;color:var(--text-3);font-size:13px;">Create your first sheet to log client revenue, vendor bills, and export Excel or landscape PDF.</p>
            <button type="button" id="ebEmptyNewBtn" class="btn primary">+ Create First Sheet</button>
          </div>
        `:`
          <div class="card" style="overflow-x:auto;">
            <table class="table" style="width:100%;min-width:880px;">
              <thead>
                <tr>
                  <th style="width:36px;text-align:center;">
                    <input type="checkbox" id="ebSelectAllChk" ${M?"checked":""} title="Select / Deselect all displayed sheets" style="width:15px;height:15px;cursor:pointer;accent-color:var(--accent);">
                  </th>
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
                ${b.map(n=>{const a=(n.rows||[]).filter(A=>A.vendorName||A.billNo||A.amount||A.particulars),u=a.map(A=>A.vendorName).filter(Boolean).slice(0,3).join(", ")||"Empty draft",D=Number(n.totalRevenue)||0,L=Number(n.totalAmount)||0,d=D-L,w=e.selectedIds.has(String(n._id));return`
                    <tr style="${w?"background:rgba(59,130,246,0.08);":""}">
                      <td style="text-align:center;">
                        <input type="checkbox" class="eb-row-chk" data-id="${n._id}" ${w?"checked":""} title="Select this sheet" style="width:15px;height:15px;cursor:pointer;accent-color:var(--accent);">
                      </td>
                      <td style="font-weight:800;color:var(--text-1);">${r(n.clientName||"— Unassigned —")}</td>
                      <td style="font-weight:800;color:#10b981;white-space:nowrap;">${V(D)}</td>
                      <td style="font-weight:800;color:var(--accent);white-space:nowrap;">${V(L)}</td>
                      <td style="font-weight:800;color:${d>=0?"#10b981":"#ef4444"};white-space:nowrap;">${V(d)}</td>
                      <td style="font-weight:600;white-space:nowrap;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span>${r(G(n.sheetDate)||"—")}</span>
                          <button type="button" class="btn small ghost eb-edit-date-btn" data-id="${n._id}" title="Edit Sheet Date" style="padding:2px 6px;font-size:11px;">📅</button>
                        </div>
                      </td>
                      <td>
                        <div style="font-weight:600;color:var(--text-1);">${r(u)}${a.length>3?` +${a.length-3} more`:""}</div>
                        <div style="font-size:11.5px;color:var(--text-3);">${a.length} item${a.length===1?"":"s"}</div>
                      </td>
                      <td style="font-size:11.5px;color:var(--text-3);white-space:nowrap;">${n.updatedAt?new Date(n.updatedAt).toLocaleDateString("en-IN"):"—"}</td>
                      <td style="text-align:right;white-space:nowrap;">
                        <div style="display:inline-flex;gap:6px;">
                          <button type="button" class="btn small ghost eb-edit-btn" data-id="${n._id}">✏️ Edit</button>
                          <button type="button" class="btn small ghost eb-excel-btn" data-id="${n._id}" style="color:#10b981;" title="Export this sheet to Excel (.xlsx)">📊 Excel</button>
                          <button type="button" class="btn small primary eb-pdf-btn" data-id="${n._id}">📄 PDF</button>
                          <button type="button" class="btn small ghost eb-print-btn" data-id="${n._id}" title="Print">🖨️</button>
                          <button type="button" class="btn small danger eb-del-btn" data-id="${n._id}" title="Delete">🗑️</button>
                        </div>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;const ie=o.querySelector("#ebMonthFilter");ie&&(ie.onchange=n=>{e.monthFilter=n.target.value,C()});const $e=o.querySelector("#ebClientFilter");$e&&($e.onchange=n=>{e.clientFilter=n.target.value,C()});const Ne=o.querySelector("#ebSearchInput");Ne&&(Ne.oninput=n=>{e.search=n.target.value;const a=n.target.selectionStart;C();const u=o.querySelector("#ebSearchInput");if(u){u.focus();try{u.setSelectionRange(a,a)}catch{}}});function Ye({title:n,subtitle:a,initialDate:u,confirmLabel:D,onConfirm:L}){const d=pe(`
        <div style="padding:6px 4px;max-width:400px;">
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--text-1);">${r(n)}</h3>
          ${a?`<p style="margin:0 0 14px;font-size:12.5px;color:var(--text-3);">${r(a)}</p>`:""}
          <div style="margin-bottom:16px;">
            <label for="ebModalSheetDate" style="display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px;">Sheet Date</label>
            <input type="date" id="ebModalSheetDate" class="input" value="${r(u||"")}" style="width:100%;">
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" id="ebDateCancelBtn" class="btn ghost">Cancel</button>
            <button type="button" id="ebDateConfirmBtn" class="btn primary">${r(D)}</button>
          </div>
        </div>
      `),w=d.querySelector("#ebDateCancelBtn"),A=d.querySelector("#ebDateConfirmBtn"),X=d.querySelector("#ebModalSheetDate");w&&(w.onclick=()=>d.remove()),A&&(A.onclick=async()=>{A.disabled=!0;try{await L(X?X.value:""),d.remove()}catch(Z){N(Z.message||"Action failed",!0),A.disabled=!1}})}function Ee(n=null){const a=e.bills.filter(v=>e.selectedIds.has(String(v._id))),u=a.length>0,D=e.monthFilter!=="all"&&s.includes(e.monthFilter)?e.monthFilter:s[0]||new Date().toISOString().slice(0,7),L=new Map;e.bills.forEach(v=>{const P=c(v);P&&L.set(P,(L.get(P)||0)+1)});const d={sourceMode:n||(u?"selected":s.length>0?"month":"displayed"),sourceMonth:D,targetMonths:new Set([le(D,1)]),dateMode:"same-day",customDay:1,copyMode:"full",skipExisting:!0},w=pe(`
        <div id="ebCopyMonthModal" style="padding:6px 4px;max-width:580px;width:92vw;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px;">
            <div>
              <h3 style="margin:0 0 4px;font-size:17px;font-weight:800;color:var(--text-1);">📅 Duplicate Expense Bills to Future Month</h3>
              <p style="margin:0;font-size:12.5px;color:var(--text-3);">Copy a full month or multi-selected sheets into next month or multiple future months at once.</p>
            </div>
            <button type="button" id="ebCopyCloseX" class="btn ghost small" style="padding:4px 8px;">✕</button>
          </div>

          <!-- Step 1: Source -->
          <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);margin-bottom:12px;">
            <div style="font-size:12px;font-weight:800;color:var(--text-2);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">1. Select Source Data</div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:${u?"var(--text-1)":"var(--text-3)"};cursor:${u?"pointer":"not-allowed"};">
                <input type="radio" name="ebCopySourceMode" value="selected" ${d.sourceMode==="selected"?"checked":""} ${u?"":"disabled"}>
                <span>Selected Sheets (${a.length})</span>
              </label>
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:var(--text-1);cursor:pointer;">
                <input type="radio" name="ebCopySourceMode" value="month" ${d.sourceMode==="month"?"checked":""} ${s.length===0?"disabled":""}>
                <span>Full Month Data</span>
              </label>
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:var(--text-1);cursor:pointer;">
                <input type="radio" name="ebCopySourceMode" value="displayed" ${d.sourceMode==="displayed"?"checked":""}>
                <span>Currently Displayed (${b.length})</span>
              </label>
            </div>
            <div id="ebCopySourceMonthWrap" style="margin-top:10px;display:${d.sourceMode==="month"?"flex":"none"};align-items:center;gap:8px;flex-wrap:wrap;">
              <label for="ebCopySourceMonth" style="font-size:12px;font-weight:700;color:var(--text-2);">Source Month:</label>
              <select id="ebCopySourceMonth" class="input" style="max-width:240px;font-size:12.5px;">
                ${s.map(v=>`<option value="${r(v)}" ${v===d.sourceMonth?"selected":""}>${r(y(v))} (${L.get(v)||0} sheets)</option>`).join("")}
              </select>
            </div>
          </div>

          <!-- Step 2: Target Future Month(s) -->
          <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);margin-bottom:12px;">
            <div style="font-size:12px;font-weight:800;color:var(--text-2);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">2. Select Target Future Month(s)</div>
            <div id="ebQuickMonthChips" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;"></div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="month" id="ebCopyCustomMonth" class="input" style="max-width:190px;font-size:12.5px;" value="${r(le(D,2))}">
              <button type="button" id="ebAddCustomMonthBtn" class="btn small ghost" style="border-color:var(--accent);color:var(--accent);font-weight:700;">+ Add Future Month</button>
            </div>
            <div id="ebSelectedTargetTags" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px;"></div>
          </div>

          <!-- Step 3: Options -->
          <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);margin-bottom:12px;">
            <div style="font-size:12px;font-weight:800;color:var(--text-2);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">3. Sheet Date & Content Options</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
              <div>
                <label for="ebCopyDateMode" style="display:block;font-size:11.5px;font-weight:700;color:var(--text-2);margin-bottom:4px;">Sheet Date in Target Month</label>
                <select id="ebCopyDateMode" class="input" style="width:100%;font-size:12px;">
                  <option value="same-day" selected>Keep original day of month</option>
                  <option value="first">1st of target month</option>
                  <option value="custom">Custom day of month</option>
                </select>
              </div>
              <div id="ebCopyCustomDayWrap" style="display:none;">
                <label for="ebCopyCustomDay" style="display:block;font-size:11.5px;font-weight:700;color:var(--text-2);margin-bottom:4px;">Day (1–31)</label>
                <input type="number" id="ebCopyCustomDay" class="input" min="1" max="31" value="1" style="width:100%;font-size:12px;">
              </div>
              <div>
                <label for="ebCopyContentMode" style="display:block;font-size:11.5px;font-weight:700;color:var(--text-2);margin-bottom:4px;">What to Copy</label>
                <select id="ebCopyContentMode" class="input" style="width:100%;font-size:12px;">
                  <option value="full" selected>Full sheet (Revenue + vendor rows)</option>
                  <option value="template">Client & Revenue only (blank vendor rows)</option>
                </select>
              </div>
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--text-1);cursor:pointer;">
              <input type="checkbox" id="ebCopySkipExisting" checked style="width:15px;height:15px;accent-color:var(--accent);">
              <span>Skip clients that already have a sheet in the target month (prevents duplicates)</span>
            </label>
          </div>

          <!-- Live Preview -->
          <div id="ebCopyPreviewBox" style="padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;"></div>

          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" id="ebCopyCancelBtn" class="btn ghost">Cancel</button>
            <button type="button" id="ebCopyConfirmBtn" class="btn primary">📅 Duplicate to Month</button>
          </div>
        </div>
      `);function A(){return d.sourceMode==="selected"?a:d.sourceMode==="month"?e.bills.filter(v=>c(v)===d.sourceMonth):b}function X(){return d.sourceMode==="month"&&d.sourceMonth?d.sourceMonth:A().map(c).filter(Boolean).sort((j,E)=>E.localeCompare(j))[0]||D}function Z(){const v=A(),P=Array.from(d.targetMonths).filter(Boolean).sort(),j=[];let E=0;return P.forEach(K=>{const J=new Set;d.skipExisting&&e.bills.forEach(Y=>{if(c(Y)===K){const T=(Y.clientName||"").trim().toLowerCase();T&&J.add(T)}}),v.forEach(Y=>{const T=(Y.clientName||"").trim().toLowerCase();if(d.skipExisting){if(c(Y)===K){E++;return}if(T&&J.has(T)){E++;return}T&&J.add(T)}j.push({bill:Y,targetYm:K})})}),{srcBills:v,sortedTargets:P,tasks:j,skipped:E}}function z(){const v=X(),P=w.querySelector("#ebQuickMonthChips"),j=w.querySelector("#ebSelectedTargetTags"),E=w.querySelector("#ebCopyPreviewBox"),K=w.querySelector("#ebCopyConfirmBtn"),J=w.querySelector("#ebCopySourceMonthWrap"),Y=w.querySelector("#ebCopyCustomDayWrap");if(J&&(J.style.display=d.sourceMode==="month"?"flex":"none"),Y&&(Y.style.display=d.dateMode==="custom"?"block":"none"),P){const Q=[1,2,3,4,5,6];P.innerHTML=Q.map(re=>{const ee=le(v,re),Ie=d.targetMonths.has(ee),Qe=re===1?`${y(ee)} (Next)`:y(ee);return`<button type="button" class="btn small ${Ie?"primary":"ghost"} eb-quick-ym" data-ym="${r(ee)}" style="font-size:11.5px;padding:4px 10px;">${Ie?"✓ ":"+ "}${r(Qe)}</button>`}).join(""),P.querySelectorAll(".eb-quick-ym").forEach(re=>{re.onclick=()=>{const ee=re.dataset.ym;d.targetMonths.has(ee)?d.targetMonths.delete(ee):d.targetMonths.add(ee),z()}})}const T=Array.from(d.targetMonths).filter(Boolean).sort();j&&(T.length===0?j.innerHTML='<span style="font-size:12px;color:#f59e0b;">Select at least one target month above.</span>':(j.innerHTML=T.map(Q=>`
              <span style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:rgba(59,130,246,0.16);border:1px solid var(--accent);color:var(--text-1);font-size:12px;font-weight:700;">
                <span>${r(y(Q))}</span>
                <button type="button" class="eb-remove-ym" data-ym="${r(Q)}" style="border:none;background:none;color:var(--text-2);cursor:pointer;font-weight:800;padding:0;line-height:1;">×</button>
              </span>
            `).join(""),j.querySelectorAll(".eb-remove-ym").forEach(Q=>{Q.onclick=()=>{d.targetMonths.delete(Q.dataset.ym),z()}})));const H=Z();if(E)if(H.srcBills.length===0)E.style.cssText="padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.4);color:#f59e0b;",E.textContent="No source sheets available for the selected option.";else if(H.sortedTargets.length===0)E.style.cssText="padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.4);color:#f59e0b;",E.textContent="Please select at least one target future month.";else if(H.tasks.length===0)E.style.cssText="padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.4);color:#f59e0b;",E.textContent=`All ${H.skipped} sheet(s) already exist in the selected target month(s). Uncheck "Skip clients..." only if you intentionally want extra copies.`;else{E.style.cssText="padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.4);color:#10b981;";const Q=H.sortedTargets.map(y).join(", ");E.textContent=`Ready to create ${H.tasks.length} sheet(s) across ${H.sortedTargets.length} month(s): ${Q}${H.skipped>0?` (${H.skipped} duplicate/existing skipped)`:""}.`}K&&(K.disabled=H.tasks.length===0,K.textContent=H.tasks.length>0?`📅 Duplicate ${H.tasks.length} Sheet${H.tasks.length===1?"":"s"}`:"📅 Duplicate to Month")}w.querySelectorAll('input[name="ebCopySourceMode"]').forEach(v=>{v.onchange=()=>{d.sourceMode=v.value,z()}});const h=w.querySelector("#ebCopySourceMonth");h&&(h.onchange=()=>{d.sourceMonth=h.value,d.targetMonths=new Set([le(d.sourceMonth,1)]);const v=w.querySelector("#ebCopyCustomMonth");v&&(v.value=le(d.sourceMonth,2)),z()});const S=w.querySelector("#ebAddCustomMonthBtn"),O=w.querySelector("#ebCopyCustomMonth");S&&O&&(S.onclick=()=>{const v=(O.value||"").trim();if(!/^\d{4}-\d{2}$/.test(v)){N("Please choose a valid month (YYYY-MM)",!0);return}d.targetMonths.add(v),O.value=le(v,1),z()});const W=w.querySelector("#ebCopyDateMode");W&&(W.onchange=()=>{d.dateMode=W.value,z()});const te=w.querySelector("#ebCopyCustomDay");te&&(te.oninput=()=>{d.customDay=parseInt(te.value,10)||1});const ge=w.querySelector("#ebCopyContentMode");ge&&(ge.onchange=()=>{d.copyMode=ge.value});const ye=w.querySelector("#ebCopySkipExisting");ye&&(ye.onchange=()=>{d.skipExisting=!!ye.checked,z()});const Fe=()=>w.remove(),qe=w.querySelector("#ebCopyCloseX"),ne=w.querySelector("#ebCopyCancelBtn");qe&&(qe.onclick=Fe),ne&&(ne.onclick=Fe);const ae=w.querySelector("#ebCopyConfirmBtn");ae&&(ae.onclick=async()=>{const v=Z();if(v.tasks.length===0)return;ae.disabled=!0,ne&&(ne.disabled=!0);let P=0;try{for(let j=0;j<v.tasks.length;j++){const{bill:E,targetYm:K}=v.tasks[j];ae.textContent=`Duplicating ${j+1} / ${v.tasks.length}…`;const J=it(E.sheetDate,K,d.dateMode,d.customDay),Y=d.copyMode==="template"?[]:(Array.isArray(E.rows)?E.rows:[]).map((T,H)=>({srNo:H+1,date:at(T.date||"",K),vendorName:T.vendorName||"",billNo:T.billNo||"",amount:T.amount!==""&&T.amount!==null&&T.amount!==void 0&&!isNaN(Number(T.amount))?Number(T.amount):null,particulars:T.particulars||"",originalBillReceived:T.originalBillReceived||"",remarks:T.remarks||""}));await oe("/expense-bills",{sheetDate:J,clientId:E.clientId||null,clientName:E.clientName||"",totalRevenue:Number(E.totalRevenue)||0,rows:Y,description:E.description||"",attachmentNote:E.attachmentNote!==void 0?E.attachmentNote:"Attachment Vendor Bill",attachments:d.copyMode==="template"?[]:Array.isArray(E.attachments)?E.attachments:[]}),P++}e.selectedIds.clear(),v.sortedTargets.length===1&&(e.monthFilter=v.sortedTargets[0]),w.remove(),N(`Duplicated ${P} sheet(s) to ${v.sortedTargets.map(y).join(", ")}${v.skipped>0?` (${v.skipped} skipped)`:""}! 📅`),await p()}catch(j){N(`Duplicated ${P} of ${v.tasks.length} before error: ${j.message}`,!0),ae.disabled=!1,ne&&(ne.disabled=!1),z(),P>0&&await p()}}),z()}const me=o.querySelector("#ebSelectAllChk");me&&(me.onchange=()=>{me.checked?b.forEach(n=>e.selectedIds.add(String(n._id))):b.forEach(n=>e.selectedIds.delete(String(n._id))),C()}),o.querySelectorAll(".eb-row-chk").forEach(n=>{n.onchange=()=>{const a=String(n.dataset.id);n.checked?e.selectedIds.add(a):e.selectedIds.delete(a),C()}});const Ce=o.querySelector("#ebCopyToMonthBtn");Ce&&(Ce.onclick=()=>Ee());const De=o.querySelector("#ebBulkCopyMonthBtn");De&&(De.onclick=()=>Ee("selected"));const fe=o.querySelector("#ebBulkExportExcelBtn");fe&&(fe.onclick=()=>{const n=e.bills.filter(a=>e.selectedIds.has(String(a._id)));Ue(n,{monthFilter:"all",clientFilter:e.clientFilter},fe)});function xe({title:n,subtitle:a,billsToDelete:u=[],requireCheckbox:D=!1,checkboxLabel:L="",confirmLabel:d="🗑️ Confirm Delete",onConfirm:w}){const A=u.length,X=u.reduce((W,te)=>W+(Number(te.totalRevenue)||0),0),Z=u.reduce((W,te)=>W+(Number(te.totalAmount)||0),0),z=pe(`
        <div style="padding:6px 4px;max-width:460px;width:92vw;">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:10px;background:rgba(239,68,68,0.16);color:#ef4444;font-size:18px;">🗑️</span>
            <div>
              <h3 style="margin:0;font-size:16px;font-weight:800;color:var(--text-1);">${r(n)}</h3>
              ${a?`<div style="font-size:12px;color:var(--text-3);margin-top:2px;">${r(a)}</div>`:""}
            </div>
          </div>

          <div style="padding:10px 12px;border-radius:8px;background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.3);margin-bottom:12px;font-size:12.5px;color:var(--text-1);line-height:1.6;">
            <div><strong>Sheets to delete:</strong> ${A}</div>
            <div><strong>Total Revenue:</strong> ${V(X)} &nbsp;|&nbsp; <strong>Total Expense:</strong> ${V(Z)}</div>
          </div>

          <div style="padding:10px 12px;border-radius:8px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.35);margin-bottom:14px;font-size:12px;color:#f59e0b;line-height:1.5;">
            ♻️ <strong>7-Day Recovery:</strong> Deleted sheets are retained for <strong>7 days</strong> and can only be restored by a <strong>Super Admin</strong>. After 7 days, they are permanently deleted.
          </div>

          ${D?`
            <label style="display:flex;align-items:flex-start;gap:8px;font-size:12.5px;font-weight:600;color:var(--text-1);margin-bottom:14px;cursor:pointer;">
              <input type="checkbox" id="ebConfirmDeleteChk" style="width:16px;height:16px;margin-top:2px;accent-color:#ef4444;cursor:pointer;">
              <span>${r(L||`Yes, I confirm I want to delete these ${A} sheet(s).`)}</span>
            </label>
          `:""}

          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" id="ebDelCancelBtn" class="btn ghost">Cancel</button>
            <button type="button" id="ebDelConfirmBtn" class="btn danger" ${D?"disabled":""}>${r(d)}</button>
          </div>
        </div>
      `),h=z.querySelector("#ebDelCancelBtn"),S=z.querySelector("#ebDelConfirmBtn"),O=z.querySelector("#ebConfirmDeleteChk");h&&(h.onclick=()=>z.remove()),O&&S&&(O.onchange=()=>{S.disabled=!O.checked}),S&&(S.onclick=async()=>{S.disabled=!0,h&&(h.disabled=!0),S.textContent="Deleting…";try{await w(),z.remove()}catch(W){N("Delete failed: "+(W.message||"Unknown error"),!0),S.disabled=D&&O?!O.checked:!1,h&&(h.disabled=!1),S.textContent=d}})}async function Ke(){if(!i){N("Only Super Admin can restore deleted expense bill data.",!0);return}const n=pe(`
        <div id="ebRestoreModal" style="padding:6px 4px;max-width:780px;width:94vw;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:12px;">
            <div>
              <h3 style="margin:0 0 4px;font-size:17px;font-weight:800;color:var(--text-1);">♻️ Deleted Expense Bills — 7-Day Super Admin Recovery</h3>
              <p style="margin:0;font-size:12.5px;color:var(--text-3);">Deleted sheets remain recoverable here for 7 days. After 7 days, they are automatically permanently removed.</p>
            </div>
            <button type="button" id="ebRestoreCloseX" class="btn ghost small" style="padding:4px 8px;">✕</button>
          </div>
          <div id="ebRestoreBody"><div class="empty" style="padding:28px;">Loading deleted sheets…</div></div>
          <div style="display:flex;justify-content:flex-end;margin-top:14px;">
            <button type="button" id="ebRestoreDoneBtn" class="btn ghost">Close</button>
          </div>
        </div>
      `),a=()=>n.remove(),u=n.querySelector("#ebRestoreCloseX"),D=n.querySelector("#ebRestoreDoneBtn");u&&(u.onclick=a),D&&(D.onclick=a);async function L(){const d=n.querySelector("#ebRestoreBody");if(d)try{const w=await se("/expense-bills/deleted"),A=Array.isArray(w?.items)?w.items:[];if(e.deletedCount=A.length,A.length===0){d.innerHTML=`
              <div style="padding:36px 20px;text-align:center;border:1px dashed var(--border-md);border-radius:8px;color:var(--text-3);">
                <div style="font-size:30px;margin-bottom:6px;">✨</div>
                <div style="font-weight:700;color:var(--text-1);margin-bottom:4px;">No Recently Deleted Expense Bills</div>
                <div style="font-size:12.5px;">Any sheets deleted within the last 7 days will appear here for Super Admin recovery.</div>
              </div>
            `;return}const X=new Map;A.forEach(h=>{const S=c(h);S&&(X.has(S)||X.set(S,{ym:S,label:y(S),count:0}),X.get(S).count+=1)});const Z=Array.from(X.values()).sort((h,S)=>S.ym.localeCompare(h.ym));d.innerHTML=`
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;border-radius:8px;background:var(--bg-elevated);border:1px solid var(--border-sm);margin-bottom:12px;">
              <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                <span style="font-size:11.5px;font-weight:700;color:var(--text-3);margin-right:4px;">Restore Full Month:</span>
                ${Z.map(h=>`
                  <button type="button" class="btn small ghost eb-restore-month-btn" data-ym="${r(h.ym)}" style="border-color:#10b981;color:#10b981;font-weight:700;font-size:11.5px;">
                    ♻️ ${r(h.label)} (${h.count})
                  </button>
                `).join("")}
              </div>
              <button type="button" id="ebRestoreAllBtn" class="btn small primary" style="background:#10b981;border-color:#10b981;">♻️ Restore All (${A.length})</button>
            </div>

            <div style="max-height:380px;overflow:auto;border:1px solid var(--border-sm);border-radius:8px;">
              <table class="table" style="width:100%;min-width:640px;">
                <thead>
                  <tr>
                    <th>Client Name</th>
                    <th>Sheet Date</th>
                    <th>Revenue / Expense</th>
                    <th>Deleted By</th>
                    <th>Expires In</th>
                    <th style="text-align:right;">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  ${A.map(h=>{const S=Number(h.daysRemaining)||1,O=S<=2?"#ef4444":"#f59e0b",W=h.deletedAt?new Date(h.deletedAt).toLocaleDateString("en-IN"):"—";return`
                      <tr>
                        <td style="font-weight:700;color:var(--text-1);">${r(h.clientName||"Unassigned")}</td>
                        <td style="white-space:nowrap;">
                          <div style="font-weight:600;">${r(G(h.sheetDate)||"—")}</div>
                          <div style="font-size:11px;color:var(--text-3);">${r(y(c(h))||"")}</div>
                        </td>
                        <td style="white-space:nowrap;font-size:12px;">
                          <div style="color:#10b981;font-weight:700;">Rev: ${V(Number(h.totalRevenue)||0)}</div>
                          <div style="color:var(--text-3);">Exp: ${V(Number(h.totalAmount)||0)}</div>
                        </td>
                        <td style="font-size:12px;">
                          <div style="font-weight:600;color:var(--text-1);">${r(h.deletedByName||"Admin")}</div>
                          <div style="font-size:11px;color:var(--text-3);">${r(W)}</div>
                        </td>
                        <td style="white-space:nowrap;">
                          <span style="display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:700;background:${S<=2?"rgba(239,68,68,0.14)":"rgba(245,158,11,0.14)"};color:${O};">
                            ${S} day${S===1?"":"s"} left
                          </span>
                        </td>
                        <td style="text-align:right;white-space:nowrap;">
                          <div style="display:inline-flex;gap:6px;">
                            <button type="button" class="btn small ghost eb-restore-one-btn" data-id="${h._id}" style="border-color:#10b981;color:#10b981;font-weight:700;">♻️ Restore</button>
                            <button type="button" class="btn small danger eb-perm-del-btn" data-id="${h._id}" title="Permanently Delete">🗑️</button>
                          </div>
                        </td>
                      </tr>
                    `}).join("")}
                </tbody>
              </table>
            </div>
          `;const z=d.querySelector("#ebRestoreAllBtn");z&&(z.onclick=async()=>{z.disabled=!0,z.textContent="Restoring…";try{const h=await oe("/expense-bills/restore-bulk",{all:!0});N(`Restored ${h.restoredCount||A.length} sheet(s)! ♻️`),await Promise.all([L(),p()])}catch(h){N("Restore failed: "+h.message,!0),z.disabled=!1,z.textContent=`♻️ Restore All (${A.length})`}}),d.querySelectorAll(".eb-restore-month-btn").forEach(h=>{h.onclick=async()=>{const S=h.dataset.ym;h.disabled=!0;try{const O=await oe("/expense-bills/restore-bulk",{month:S});N(`Restored ${O.restoredCount||0} sheet(s) for ${y(S)}! ♻️`),await Promise.all([L(),p()])}catch(O){N("Restore failed: "+O.message,!0),h.disabled=!1}}}),d.querySelectorAll(".eb-restore-one-btn").forEach(h=>{h.onclick=async()=>{h.disabled=!0;try{await oe(`/expense-bills/restore/${h.dataset.id}`,{}),N("Expense bill sheet restored! ♻️"),await Promise.all([L(),p()])}catch(S){N("Restore failed: "+S.message,!0),h.disabled=!1}}}),d.querySelectorAll(".eb-perm-del-btn").forEach(h=>{h.onclick=async()=>{if(confirm("Permanently delete this sheet forever? This cannot be undone.")){h.disabled=!0;try{await Le(`/expense-bills/permanent/${h.dataset.id}`),N("Sheet permanently deleted."),await Promise.all([L(),p()])}catch(S){N("Permanent delete failed: "+S.message,!0),h.disabled=!1}}}})}catch(w){d.innerHTML=`<div style="padding:20px;color:#ef4444;font-weight:600;">Failed to load deleted sheets: ${r(w.message)}</div>`}}await L()}const Ae=o.querySelector("#ebDeleteMonthBtn");Ae&&(Ae.onclick=()=>{if(e.monthFilter==="all"||U.length===0)return;const n=y(e.monthFilter),a=e.monthFilter;xe({title:`Delete All Data for ${n}?`,subtitle:`This will remove all ${U.length} Expense Against Revenue Bill sheet(s) in ${n}.`,billsToDelete:U,requireCheckbox:!0,checkboxLabel:`Yes, I confirm I want to delete all ${U.length} sheet(s) for ${n}.`,confirmLabel:`🗑️ Delete ${n}`,onConfirm:async()=>{const u=await oe("/expense-bills/bulk-delete",{month:a});e.selectedIds.clear(),e.monthFilter="all",N(`Deleted ${u.deletedCount||U.length} sheet(s) from ${n}. Super Admin can restore within 7 days.`),await p()}})});const Be=o.querySelector("#ebBulkDeleteBtn");Be&&(Be.onclick=()=>{const n=e.bills.filter(a=>e.selectedIds.has(String(a._id)));n.length!==0&&xe({title:`Delete ${n.length} Selected Sheet${n.length===1?"":"s"}?`,subtitle:"The selected Expense Against Revenue Bill sheets will be moved to 7-day Super Admin recovery.",billsToDelete:n,requireCheckbox:n.length>1,checkboxLabel:`Yes, I confirm I want to delete ${n.length} selected sheet(s).`,confirmLabel:`🗑️ Delete Selected (${n.length})`,onConfirm:async()=>{const a=await oe("/expense-bills/bulk-delete",{ids:n.map(u=>u._id)});e.selectedIds.clear(),N(`Deleted ${a.deletedCount||n.length} selected sheet(s). Super Admin can restore within 7 days.`),await p()}})});const Re=o.querySelector("#ebRestoreTrashBtn");Re&&(Re.onclick=()=>Ke());const Me=o.querySelector("#ebClearSelBtn");Me&&(Me.onclick=()=>{e.selectedIds.clear(),C()});const be=o.querySelector("#ebExportExcelBtn");be&&(be.onclick=()=>{Ue(b,{monthFilter:e.monthFilter,clientFilter:e.clientFilter},be)});const ze=o.querySelector("#ebNewBtn"),Te=o.querySelector("#ebEmptyNewBtn");ze&&(ze.onclick=m),Te&&(Te.onclick=m),o.querySelectorAll(".eb-edit-date-btn").forEach(n=>{n.onclick=()=>{const a=e.bills.find(u=>String(u._id)===String(n.dataset.id));a&&Ye({title:"Edit Sheet Date",subtitle:`Client: ${a.clientName||"Unassigned"}`,initialDate:a.sheetDate||"",confirmLabel:"💾 Save Date",onConfirm:async u=>{await _e(`/expense-bills/${a._id}`,{sheetDate:u}),N("Sheet date updated"),await p()}})}}),o.querySelectorAll(".eb-edit-btn").forEach(n=>{n.onclick=()=>{const a=e.bills.find(u=>String(u._id)===String(n.dataset.id));a&&f(a)}}),o.querySelectorAll(".eb-excel-btn").forEach(n=>{n.onclick=()=>{const a=e.bills.find(u=>String(u._id)===String(n.dataset.id));a&&Pe(a,n)}}),o.querySelectorAll(".eb-pdf-btn").forEach(n=>{n.onclick=()=>{const a=e.bills.find(u=>String(u._id)===String(n.dataset.id));a&&Oe(a,n)}}),o.querySelectorAll(".eb-print-btn").forEach(n=>{n.onclick=()=>{const a=e.bills.find(u=>String(u._id)===String(n.dataset.id));a&&He(a)}}),o.querySelectorAll(".eb-del-btn").forEach(n=>{n.onclick=()=>{const a=e.bills.find(u=>String(u._id)===String(n.dataset.id));a&&xe({title:"Delete Expense Bill Sheet?",subtitle:`${a.clientName||"Unassigned"} — ${G(a.sheetDate)||"No date"}`,billsToDelete:[a],requireCheckbox:!1,confirmLabel:"🗑️ Confirm Delete",onConfirm:async()=>{await Le(`/expense-bills/${a._id}`),e.selectedIds.delete(String(a._id)),N("Expense bill sheet deleted. Super Admin can restore within 7 days."),await p()}})}})}function $(){const t=e.editingBill;if(!t)return t;const g=o.querySelector("#ebSheetDate"),s=o.querySelector("#ebClientName"),b=o.querySelector("#ebTotalRevenue"),F=o.querySelector("#ebDescription");if(g&&(t.sheetDate=g.value),s){t.clientName=s.value;const B=(e.clients||[]).find(x=>(x.name||"").trim().toLowerCase()===(t.clientName||"").trim().toLowerCase());t.clientId=B?B._id:null}b&&(t.totalRevenue=b.value),F&&(t.description=F.value);const I=o.querySelectorAll(".eb-editor-row");return t.rows=Array.from(I).map((B,x)=>({srNo:x+1,date:B.querySelector(".eb-r-date")?.value||"",vendorName:B.querySelector(".eb-r-vendor")?.value||"",billNo:B.querySelector(".eb-r-billno")?.value||"",amount:B.querySelector(".eb-r-amount")?.value??"",particulars:B.querySelector(".eb-r-part")?.value||"",originalBillReceived:B.querySelector(".eb-r-orig")?.value||"",remarks:B.querySelector(".eb-r-remarks")?.value||""})),t}function _(){if(!e.editingBill)return;const g=o.querySelectorAll(".eb-r-amount");let s=0;g.forEach(R=>{const M=Number(R.value);!isNaN(M)&&R.value!==""&&(s+=M)});const b=o.querySelector("#ebTotalRevenue"),I=(b&&b.value!==""&&!isNaN(Number(b.value))?Number(b.value):0)-s,B=o.querySelector("#ebLiveTotal");B&&(B.textContent=V(s));const x=o.querySelector("#ebLiveNetRevenue");x&&(x.textContent=V(I),x.style.color=I>=0?"#10b981":"#ef4444")}function q(){const t=e.editingBill;if(!t)return;const g=(t.rows||[]).reduce((x,R)=>x+(R.amount!==""&&R.amount!=null&&!isNaN(Number(R.amount))?Number(R.amount):0),0),b=(t.totalRevenue!==""&&t.totalRevenue!==null&&t.totalRevenue!==void 0&&!isNaN(Number(t.totalRevenue))?Number(t.totalRevenue):0)-g;o.innerHTML=`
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
            <button type="button" id="ebExcelEditorBtn" class="btn ghost small" style="border-color:#10b981;color:#10b981;">📊 Export Excel</button>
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
                <img src="${Ve}" alt="CI 360°" style="width:42px;height:42px;object-fit:contain;margin-bottom:3px;" />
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
                  ${(e.clients||[]).map(x=>`<option value="${r(x.name)}"></option>`).join("")}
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
                ${t.rows.map((x,R)=>`
                  <tr class="eb-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${R+1}</td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="date" class="input eb-r-date" value="${r(x.date||"")}" style="padding:5px 6px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-vendor" placeholder="Vendor name..." value="${r(x.vendorName||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-billno" placeholder="Bill no..." value="${r(x.billNo||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="number" step="0.01" class="input eb-r-amount" placeholder="0" value="${x.amount!==""&&x.amount!=null?r(String(x.amount)):""}" style="padding:5px 7px;font-size:12px;text-align:right;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-part" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${x.particulars?"":"selected"}>— Select Activity —</option>
                        ${["SEO Optimization","Creators & Reels","Makeup","Collaboration"].map(M=>`
                          <option value="${r(M)}" ${x.particulars===M?"selected":""}>${r(M)}</option>
                        `).join("")}
                        ${x.particulars&&!["SEO Optimization","Creators & Reels","Makeup","Collaboration"].includes(x.particulars)?`
                          <option value="${r(x.particulars)}" selected>${r(x.particulars)}</option>
                        `:""}
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-orig" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${x.originalBillReceived?"":"selected"}>— Select —</option>
                        <option value="Yes" ${x.originalBillReceived==="Yes"?"selected":""}>Yes</option>
                        <option value="No" ${x.originalBillReceived==="No"?"selected":""}>No</option>
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-remarks" placeholder="Remarks..." value="${r(x.remarks||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small eb-remove-row-btn" data-idx="${R}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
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
                  Total Expense: <span id="ebLiveTotal" style="color:var(--accent);margin-left:6px;">${V(g)}</span>
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--text-1);">
                  Net Revenue: <span id="ebLiveNetRevenue" style="color:${b>=0?"#10b981":"#ef4444"};margin-left:6px;">${V(b)}</span>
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
            ${Je({id:"eb-attachments-uploader",label:"Attachment Vendor Bills (Optional Files / Scans)",subtitle:"Upload vendor bill images or PDF scans for reference"})}
          </div>
        </div>
      </div>
    `,et("eb-attachments-uploader",{existing:Array.isArray(t.attachments)?t.attachments:[]}),o.querySelector("#ebBackBtn").onclick=()=>{e.view="list",e.editingBill=null,C()},o.querySelectorAll(".eb-r-amount").forEach(x=>{x.addEventListener("input",_)});const F=o.querySelector("#ebTotalRevenue");F&&F.addEventListener("input",_),o.querySelector("#ebAddRowBtn").onclick=()=>{$(),t.attachments=ve("eb-attachments-uploader"),t.rows.push({srNo:t.rows.length+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}),C()},o.querySelectorAll(".eb-remove-row-btn").forEach(x=>{x.onclick=R=>{R.preventDefault(),R.stopPropagation(),$(),t.attachments=ve("eb-attachments-uploader");const M=parseInt(x.dataset.idx,10);t.rows.length<=1?t.rows=we(1):!isNaN(M)&&M>=0&&M<t.rows.length&&t.rows.splice(M,1),C()}});const I=async()=>{$(),t.attachments=ve("eb-attachments-uploader");const x=o.querySelector("#ebSaveBtn"),R=x.textContent;x.disabled=!0,x.textContent="Saving…";try{const M={sheetDate:t.sheetDate,clientId:t.clientId,clientName:t.clientName,totalRevenue:t.totalRevenue,rows:t.rows,description:t.description,attachments:t.attachments};let U;return t._id?(U=await _e(`/expense-bills/${t._id}`,M),N("Expense bill sheet updated! ✓")):(U=await oe("/expense-bills",M),t._id=U._id,N("Expense bill sheet saved! ✓")),se("/expense-bills").then(ie=>{Array.isArray(ie)&&(e.bills=ie)}).catch(()=>{}),U}catch(M){return N("Failed to save: "+M.message,!0),null}finally{x.disabled=!1,x.textContent=R}};o.querySelector("#ebSaveBtn").onclick=I;const B=o.querySelector("#ebExcelEditorBtn");B&&(B.onclick=async x=>{$(),await Pe(t,x.currentTarget)}),o.querySelector("#ebPdfEditorBtn").onclick=async x=>{$(),await Oe(t,x.currentTarget)},o.querySelector("#ebPrintEditorBtn").onclick=async()=>{$(),await He(t)}}function C(){e.view==="editor"?q():k()}await p()}export{dt as i};
