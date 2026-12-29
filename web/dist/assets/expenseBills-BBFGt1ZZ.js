import{c as M,k as A,e as d,g as F,l as oe,p as ie,m as Y,x as ae,y as le,z as j,j as re}from"./api-Dmem12zc.js";import{P as J}from"./proposalLogo-CEzMQcIk.js";const O={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js",xlsx:"https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"};function V(e,t){return t&&window[t]?Promise.resolve(window[t]):new Promise((a,p)=>{const x=document.querySelector(`script[src="${e}"]`);if(x){if(t&&window[t])return a(window[t]);x.addEventListener("load",()=>a(t?window[t]:!0)),x.addEventListener("error",()=>p(new Error("Failed to load "+e)));return}const h=document.createElement("script");h.src=e,h.async=!0,h.onload=()=>a(t?window[t]:!0),h.onerror=()=>p(new Error("Failed to load "+e)),document.head.appendChild(h)})}async function Q(){return J}function U(e=7){return Array.from({length:e},(t,a)=>({srNo:a+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}))}function C(e){if(!e)return"";const t=String(e).trim(),a=t.match(/^(\d{4})-(\d{2})-(\d{2})$/);return a?`${a[3]}-${a[2]}-${a[1]}`:t}function I(e){return e===""||e===null||e===void 0||isNaN(Number(e))?"":"₹ "+Number(e).toLocaleString("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2})}function H(e){const a=(e.sheetDate||(e.createdAt?new Date(e.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return a?a[1]:""}function G(e){if(!e)return"Unspecified";const[t,a]=e.split("-"),p=new Date(Number(t),Number(a)-1,1);return isNaN(p.getTime())?e:p.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function q(e){return String(e||"").trim().replace(/[^a-zA-Z0-9_-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,48)||"Sheet"}function se(e,t="Sheet"){return String(e||"").replace(/[\[\]:*?/\\]/g," ").replace(/\s+/g," ").trim().slice(0,31)||t}function de(e){const t=[];for(const a of e)Array.isArray(a)&&a.forEach((p,x)=>{const h=p==null?0:String(p).length;t[x]=Math.max(t[x]||10,Math.min(44,h+3))});return t.map(a=>({wch:a}))}function ce(e,t){const p=`<!doctype html><html><head><meta charset="UTF-8"></head><body>${e.map(m=>{const N=m.aoa.map((B,w)=>`<tr>${(B||[]).map(n=>{const b=w===0?"th":"td";return`<${b} style="border:1px solid #cbd5e1;padding:5px 8px;">${d(n==null?"":String(n))}</${b}>`}).join("")}</tr>`).join("");return`<h3>${d(m.name)}</h3><table border="1" style="border-collapse:collapse;margin-bottom:20px;">${N}</table>`}).join("")}</body></html>`,x=new Blob(["\uFEFF"+p],{type:"application/vnd.ms-excel;charset=utf-8;"}),h=URL.createObjectURL(x),u=document.createElement("a");u.href=h,u.download=`${t}.xls`,document.body.appendChild(u),u.click(),u.remove(),setTimeout(()=>URL.revokeObjectURL(h),1e3)}async function ee(e,t){try{const a=await V(O.xlsx,"XLSX");if(a&&a.utils&&typeof a.writeFile=="function"){const p=a.utils.book_new(),x=new Set;return e.forEach((h,u)=>{let m=se(h.name,`Sheet${u+1}`),N=2;for(;x.has(m.toLowerCase());){const w=`_${N++}`;m=m.slice(0,31-w.length)+w}x.add(m.toLowerCase());const B=a.utils.aoa_to_sheet(h.aoa);B["!cols"]=de(h.aoa),a.utils.book_append_sheet(p,B,m)}),a.writeFile(p,`${t}.xlsx`),".xlsx"}}catch(a){console.warn("SheetJS CDN unavailable, falling back to .xls export:",a)}return ce(e,t),".xls"}async function W(e,t){const a=t?t.textContent:"";t&&(t.disabled=!0,t.textContent="Exporting…");try{const p=Array.isArray(e.rows)?e.rows:[],x=p.filter(r=>r&&(r.date||r.vendorName||r.billNo||r.amount!==""&&r.amount!=null||r.particulars||r.originalBillReceived||r.remarks)),h=x.length>0?x:p,u=p.reduce((r,c)=>r+(c&&c.amount!==""&&c.amount!=null&&!isNaN(Number(c.amount))?Number(c.amount):0),0),m=Number(e.totalRevenue)||0,N=m-u,B=G(H(e)),w=[["EXPENSES AGAINST REVENUE BILL"],["Client Name",e.clientName||"Unassigned","","Sheet Date",C(e.sheetDate||""),"","Month",B],["Total Revenue (₹)",m,"","Total Expense (₹)",u,"","Net Revenue (₹)",N],[],["Sr. No.","Date","Vendor Name","Bill No.","Amount (₹)","Activity / Particulars","Original Bill Received (Yes / No)","Remarks"]];h.length===0?w.push([1,"","Empty draft","",0,"","",""]):h.forEach((r,c)=>{const R=r.amount!==""&&r.amount!==null&&r.amount!==void 0&&!isNaN(Number(r.amount))?Number(r.amount):"";w.push([c+1,C(r.date||""),r.vendorName||"",r.billNo||"",R,r.particulars||"",r.originalBillReceived||"",r.remarks||""])}),w.push([]),w.push(["","","","Total Expense (₹)",u,"Total Revenue (₹): "+m,"Net Revenue (₹)",N]),e.description&&w.push(["Description",e.description]);const S=q(e.clientName||"Unassigned"),n=q(e.sheetDate||new Date().toISOString().slice(0,10)),b=await ee([{name:e.clientName||"Expense Bill",aoa:w}],`Expenses_Against_Revenue_${S}_${n}`);A(`Excel sheet downloaded (${b}) 📊`)}catch(p){console.error("Expense Bill Excel Error:",p),A("Failed to export Excel: "+p.message,!0)}finally{t&&(t.disabled=!1,t.textContent=a)}}async function pe(e,t={},a){if(!Array.isArray(e)||e.length===0){A("No expense bill records to export",!0);return}const p=a?a.textContent:"";a&&(a.disabled=!0,a.textContent="Exporting Excel…");try{const x=t.monthFilter&&t.monthFilter!=="all"?G(t.monthFilter):"All Months",h=t.clientFilter&&t.clientFilter!=="all"?t.clientFilter==="__unassigned__"?"Unassigned Client":t.clientFilter:"All Clients",u=[["EXPENSES AGAINST REVENUE BILL — SUMMARY"],["Month Filter",x,"Client Filter",h,"Exported On",C(new Date().toISOString().slice(0,10)),"Total Sheets",e.length],[],["Sr. No.","Month","Sheet Date","Client Name","Total Revenue (₹)","Total Expense (₹)","Net Revenue (₹)","Entries Count","Vendors","Description","Last Updated"]];let m=0,N=0,B=0;const w=new Map,S=[["EXPENSES AGAINST REVENUE BILL — ALL LINE ITEMS"],["Month Filter",x,"Client Filter",h,"Exported On",C(new Date().toISOString().slice(0,10))],[],["Sr. No.","Month","Sheet Date","Client Name","Sheet Total Revenue (₹)","Item Date","Vendor Name","Bill No.","Amount (₹)","Activity / Particulars","Original Bill Received","Remarks","Description"]];let n=1,b=0;e.forEach((l,i)=>{const y=H(l)||"0000-00",v=G(H(l)),D=Number(l.totalRevenue)||0,z=Array.isArray(l.rows)?l.rows:[],T=z.filter(g=>g&&(g.vendorName||g.billNo||g.amount!==""&&g.amount!=null||g.particulars||g.remarks)),_=l.totalAmount!==void 0&&l.totalAmount!==null&&!isNaN(Number(l.totalAmount))?Number(l.totalAmount):z.reduce((g,E)=>g+(E&&E.amount!==""&&E.amount!=null&&!isNaN(Number(E.amount))?Number(E.amount):0),0),o=D-_,s=T.map(g=>g.vendorName).filter(Boolean).join(", ")||"Empty draft",f=l.updatedAt?new Date(l.updatedAt).toLocaleDateString("en-IN"):"";m+=D,N+=_,B+=T.length,u.push([i+1,v,C(l.sheetDate||""),l.clientName||"Unassigned",D,_,o,T.length,s,l.description||"",f]),w.has(y)||w.set(y,{key:y,label:v,sheets:0,revenue:0,expense:0});const k=w.get(y);k.sheets+=1,k.revenue+=D,k.expense+=_,T.length===0?S.push([n++,v,C(l.sheetDate||""),l.clientName||"Unassigned",D,"","Empty draft","",0,"","","",l.description||""]):T.forEach(g=>{const E=g.amount!==""&&g.amount!==null&&g.amount!==void 0&&!isNaN(Number(g.amount))?Number(g.amount):0;b+=E,S.push([n++,v,C(l.sheetDate||""),l.clientName||"Unassigned",D,C(g.date||""),g.vendorName||"",g.billNo||"",E,g.particulars||"",g.originalBillReceived||"",g.remarks||"",l.description||""])})}),u.push([]),u.push(["","","","GRAND TOTAL",m,N,m-N,B,"","",""]),S.push([]),S.push(["","","","","","","","TOTAL EXPENSE",b,"","","",""]);const r=Array.from(w.values()).sort((l,i)=>i.key.localeCompare(l.key)),c=[["MONTH-WISE SUMMARY — EXPENSES AGAINST REVENUE BILL"],["Client Filter",h,"Exported On",C(new Date().toISOString().slice(0,10))],[],["Sr. No.","Month","Saved Sheets","Total Revenue (₹)","Total Expense (₹)","Net Revenue (₹)"]];r.forEach((l,i)=>{c.push([i+1,l.label,l.sheets,l.revenue,l.expense,l.revenue-l.expense])}),c.push([]),c.push(["","GRAND TOTAL",e.length,m,N,m-N]);const R=["Expenses_Against_Revenue",q(x)];t.clientFilter&&t.clientFilter!=="all"&&R.push(q(h)),R.push(new Date().toISOString().slice(0,10));const $=await ee([{name:"Summary",aoa:u},{name:"All Entries",aoa:S},{name:"Month-wise Summary",aoa:c}],R.join("_"));A(`Exported ${e.length} sheet(s) for ${x} to Excel (${$}) 📊`)}catch(x){console.error("Multi Expense Bills Excel Error:",x),A("Failed to export Excel: "+x.message,!0)}finally{a&&(a.disabled=!1,a.textContent=p)}}function te(e,t){const a=Array.isArray(e.rows)?e.rows:[],p=Math.max(1,a.length),x=[];for(let u=0;u<p;u++){const m=a[u]||{};x.push({srNo:u+1,date:C(m.date||""),vendorName:m.vendorName||"",billNo:m.billNo||"",amount:I(m.amount),particulars:m.particulars||"",originalBillReceived:m.originalBillReceived||"",remarks:m.remarks||""})}const h=a.reduce((u,m)=>u+(m.amount!==""&&m.amount!=null&&!isNaN(Number(m.amount))?Number(m.amount):0),0);return`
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
            ${e.clientName?`<div style="font-size:12.5px;font-weight:700;color:#1f2937;margin-top:4px;">Client: ${d(e.clientName)}</div>`:""}
          </td>
          <td colspan="3" style="border:1.2px solid #1f2937;padding:8px 12px;text-align:left;vertical-align:middle;background:#ffffff !important;font-size:12px;font-weight:700;color:#111827;line-height:1.55;">
            <div>Date: <span style="font-weight:600;margin-left:6px;">${d(C(e.sheetDate||""))}</span></div>
            ${e.totalRevenue?`<div>Total Revenue: <span style="font-weight:700;margin-left:4px;">${d(I(e.totalRevenue))}</span></div>`:""}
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
        ${x.map(u=>`
          <tr style="height:34px;background:#ffffff;">
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${u.srNo}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${d(u.date)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${d(u.vendorName)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;word-break:break-word;">${d(u.billNo)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:right;color:#111827;background:#ffffff !important;font-weight:600;">${d(u.amount)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${d(u.particulars)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;font-weight:600;">${d(u.originalBillReceived)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${d(u.remarks)}</td>
          </tr>
        `).join("")}

        <!-- Light Grey Divider / Total Bar -->
        <tr class="eb-pdf-total-row" style="background:#d1d5db;height:24px;">
          <td colspan="4" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${h>0?"Total Expense :":""}
          </td>
          <td style="border:1px solid #1f2937;padding:4px 8px;font-size:12px;font-weight:800;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${h>0?d(I(h)):""}
          </td>
          <td colspan="3" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${e.totalRevenue!==""&&e.totalRevenue!==null&&e.totalRevenue!==void 0&&Number(e.totalRevenue)>0?`Total Revenue: ${d(I(e.totalRevenue))} &nbsp;|&nbsp; Net Revenue: ${d(I(Number(e.totalRevenue)-h))}`:""}
          </td>
        </tr>
      </table>

      ${e.description?`
        <div style="margin-top:10px;font-size:12px;color:#111827;white-space:pre-wrap;">
          <strong>Description:</strong> ${d(e.description)}
        </div>
      `:""}
      <div style="margin-top:8px;font-size:13px;font-weight:600;color:#111827;">
        Attachment Vendor Bill
      </div>
    </div>
  `}async function K(e,t){const a=t?t.textContent:"";t&&(t.disabled=!0,t.textContent="Generating PDF…");const p=document.createElement("div");p.style.cssText="position:fixed;top:-99999px;left:-99999px;width:1050px;background:#ffffff;z-index:-1;",document.body.appendChild(p);try{const[x,h,u]=await Promise.all([V(O.html2canvas,"html2canvas"),V(O.jspdf,"jspdf"),Q()]),{jsPDF:m}=h||window.jspdf;p.innerHTML=te(e,u);const N=p.querySelector(".eb-pdf-sheet"),B=N.querySelectorAll("img");await Promise.all(Array.from(B).map(z=>z.complete?Promise.resolve():new Promise(T=>{z.onload=T,z.onerror=T})));const w=await x(N,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),S=w.toDataURL("image/png"),n=new m({unit:"mm",format:"a4",orientation:"landscape"}),b=n.internal.pageSize.getWidth(),r=n.internal.pageSize.getHeight(),c=8,R=b-c*2,$=r-c*2;let l=R,i=w.height*l/w.width;i>$&&(i=$,l=w.width*i/w.height);const y=(b-l)/2,v=(r-i)/2;n.addImage(S,"PNG",y,v,l,i);const D=(e.sheetDate||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");n.save(`Expenses_Against_Revenue_Bill_${D}.pdf`),A("PDF downloaded successfully! 📄")}catch(x){console.error("Expense Bill PDF Error:",x),A("Failed to generate PDF: "+x.message,!0)}finally{p.remove(),t&&(t.disabled=!1,t.textContent=a)}}async function Z(e){const t=await Q(),a=te(e,t),p=window.open("","_blank","width=1150,height=780");if(!p){A("Popup blocked. Please allow popups to print.",!0);return}p.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Expenses Against Revenue Bill - ${d(C(e.sheetDate||""))}</title>
        <style>
          @page { size: A4 landscape; margin: 10mm; }
          body { margin: 0; padding: 0; background: #fff; display: flex; justify-content: center; }
          .eb-pdf-sheet { width: 100% !important; max-width: 1050px !important; }
        </style>
      </head>
      <body>
        ${a}
        <script>
          window.onload = function() {
            setTimeout(function() { window.focus(); window.print(); }, 300);
          };
        <\/script>
      </body>
    </html>
  `),p.document.close()}async function fe(e){if(!e)return;const t={bills:[],clients:[],loading:!0,view:"list",editingBill:null,search:"",clientFilter:"all",monthFilter:"all"};async function a(){t.loading=!0,S();try{const[n,b]=await Promise.all([M("/expense-bills"),M("/clients").catch(()=>[])]);t.bills=Array.isArray(n)?n:[],t.clients=Array.isArray(b)?b:[]}catch(n){A("Failed to load expense bills: "+n.message,!0),t.bills=[]}finally{t.loading=!1,S()}}function p(){t.editingBill={_id:null,sheetDate:new Date().toISOString().slice(0,10),clientId:null,clientName:"",totalRevenue:"",rows:U(7),description:"",attachments:[]},t.view="editor",S()}function x(n){const b=Array.isArray(n.rows)&&n.rows.length>0?n.rows.map((r,c)=>({srNo:c+1,date:r.date||"",vendorName:r.vendorName||"",billNo:r.billNo||"",amount:r.amount!==null&&r.amount!==void 0?r.amount:"",particulars:r.particulars||"",originalBillReceived:r.originalBillReceived||"",remarks:r.remarks||""})):U(7);t.editingBill={_id:n._id,sheetDate:n.sheetDate||"",clientId:n.clientId||null,clientName:n.clientName||"",totalRevenue:n.totalRevenue!==null&&n.totalRevenue!==void 0&&n.totalRevenue!==0?n.totalRevenue:(n.totalRevenue===0,""),rows:b,description:n.description||"",attachments:Array.isArray(n.attachments)?[...n.attachments]:[]},t.view="editor",S()}function h(n){const r=(n.sheetDate||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return r?r[1]:""}function u(n){if(!n)return"";const[b,r]=n.split("-"),c=new Date(Number(b),Number(r)-1,1);return isNaN(c.getTime())?n:c.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function m(){const n=t.search.toLowerCase().trim(),b=Array.from(new Set(t.bills.map(o=>(o.clientName||"").trim()).filter(Boolean))).sort((o,s)=>o.localeCompare(s)),r=Array.from(new Set(t.bills.map(h).filter(Boolean))).sort((o,s)=>s.localeCompare(o)),c=t.bills.filter(o=>{if(t.clientFilter!=="all"){const f=(o.clientName||"").trim();if(t.clientFilter==="__unassigned__"){if(f)return!1}else if(f.toLowerCase()!==t.clientFilter.toLowerCase())return!1}return t.monthFilter!=="all"&&h(o)!==t.monthFilter?!1:n?[o.clientName,o.sheetDate,o.totalRevenue,...Array.isArray(o.rows)?o.rows.flatMap(f=>[f.vendorName,f.billNo,f.particulars,f.remarks]):[]].filter(Boolean).join(" ").toLowerCase().includes(n):!0}).sort((o,s)=>{const f=(o.clientName||"zzzz").trim().toLowerCase(),k=(s.clientName||"zzzz").trim().toLowerCase();if(f!==k)return f.localeCompare(k);const g=o.sheetDate||(o.createdAt?new Date(o.createdAt).toISOString().slice(0,10):"");return(s.sheetDate||(s.createdAt?new Date(s.createdAt).toISOString().slice(0,10):"")).localeCompare(g)}),R=c.length,$=c.reduce((o,s)=>o+(Number(s.totalAmount)||0),0),l=c.reduce((o,s)=>o+(Number(s.totalRevenue)||0),0);c.reduce((o,s)=>{const f=(s.rows||[]).filter(k=>k.vendorName||k.billNo||k.amount||k.particulars).length;return o+f},0),e.innerHTML=`
      <div class="eb-wrap" style="max-width:1280px;margin:0 auto;">
        <div class="section-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;">
          <div>
            <h2 style="margin:0;font-size:20px;font-weight:800;color:var(--text-1);display:flex;align-items:center;gap:8px;">
              <span>🧾</span> Expenses Against Revenue Bill
            </h2>
            <div style="font-size:12.5px;color:var(--text-3);margin-top:2px;">
              Client-wise expense voucher sheets — fill, edit, track Total Revenue & export Excel or landscape PDF with CI 360° logo
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <select id="ebMonthFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${t.monthFilter==="all"?"selected":""}>All Months</option>
              ${r.map(o=>`<option value="${d(o)}" ${t.monthFilter===o?"selected":""}>${d(u(o))}</option>`).join("")}
            </select>
            <select id="ebClientFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${t.clientFilter==="all"?"selected":""}>All Clients</option>
              ${b.map(o=>`<option value="${d(o)}" ${t.clientFilter===o?"selected":""}>${d(o)}</option>`).join("")}
              ${t.bills.some(o=>!(o.clientName||"").trim())?`<option value="__unassigned__" ${t.clientFilter==="__unassigned__"?"selected":""}>Unassigned Client</option>`:""}
            </select>
            <input type="text" id="ebSearchInput" class="input" placeholder="🔍 Search client, vendor, bill no..." value="${d(t.search)}" style="width:230px;font-size:12.5px;">
            ${c.length>0?`<button type="button" id="ebExportExcelBtn" class="btn ghost" style="border-color:#10b981;color:#10b981;font-weight:700;" title="Export ${t.monthFilter==="all"?"All Months":d(u(t.monthFilter))} data to Excel (.xlsx) without creating duplicates in the dashboard">📊 Export Excel${t.monthFilter==="all"?" (All Months)":""}</button>`:""}
            <button type="button" id="ebNewBtn" class="btn primary">+ New Expense Bill Sheet</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Saved Sheets</div>
            <div class="kpi-value">${R}</div>
            <div class="kpi-sub">Sorted client-wise</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-value" style="color:#10b981;">${F(l)}</div>
            <div class="kpi-sub">Across displayed client bills</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Billed Expenses</div>
            <div class="kpi-value">${F($)}</div>
            <div class="kpi-sub">Across displayed sheets</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Revenue</div>
            <div class="kpi-value" style="color:${l-$>=0?"#10b981":"#ef4444"};">${F(l-$)}</div>
            <div class="kpi-sub">Total Revenue − Total Expense</div>
          </div>
        </div>

        ${t.loading?'<div class="empty">Loading expense bill sheets…</div>':c.length===0?`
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
                ${c.map(o=>{const s=(o.rows||[]).filter(L=>L.vendorName||L.billNo||L.amount||L.particulars),f=s.map(L=>L.vendorName).filter(Boolean).slice(0,3).join(", ")||"Empty draft",k=Number(o.totalRevenue)||0,g=Number(o.totalAmount)||0,E=k-g;return`
                    <tr>
                      <td style="font-weight:800;color:var(--text-1);">${d(o.clientName||"— Unassigned —")}</td>
                      <td style="font-weight:800;color:#10b981;white-space:nowrap;">${F(k)}</td>
                      <td style="font-weight:800;color:var(--accent);white-space:nowrap;">${F(g)}</td>
                      <td style="font-weight:800;color:${E>=0?"#10b981":"#ef4444"};white-space:nowrap;">${F(E)}</td>
                      <td style="font-weight:600;white-space:nowrap;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span>${d(C(o.sheetDate)||"—")}</span>
                          <button type="button" class="btn small ghost eb-edit-date-btn" data-id="${o._id}" title="Edit Sheet Date" style="padding:2px 6px;font-size:11px;">📅</button>
                        </div>
                      </td>
                      <td>
                        <div style="font-weight:600;color:var(--text-1);">${d(f)}${s.length>3?` +${s.length-3} more`:""}</div>
                        <div style="font-size:11.5px;color:var(--text-3);">${s.length} item${s.length===1?"":"s"}</div>
                      </td>
                      <td style="font-size:11.5px;color:var(--text-3);white-space:nowrap;">${o.updatedAt?new Date(o.updatedAt).toLocaleDateString("en-IN"):"—"}</td>
                      <td style="text-align:right;white-space:nowrap;">
                        <div style="display:inline-flex;gap:6px;">
                          <button type="button" class="btn small ghost eb-edit-btn" data-id="${o._id}">✏️ Edit</button>
                          <button type="button" class="btn small ghost eb-excel-btn" data-id="${o._id}" style="color:#10b981;" title="Export this sheet to Excel (.xlsx)">📊 Excel</button>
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
    `;const i=e.querySelector("#ebMonthFilter");i&&(i.onchange=o=>{t.monthFilter=o.target.value,S()});const y=e.querySelector("#ebClientFilter");y&&(y.onchange=o=>{t.clientFilter=o.target.value,S()});const v=e.querySelector("#ebSearchInput");v&&(v.oninput=o=>{t.search=o.target.value;const s=o.target.selectionStart;S();const f=e.querySelector("#ebSearchInput");if(f){f.focus();try{f.setSelectionRange(s,s)}catch{}}});function D({title:o,subtitle:s,initialDate:f,confirmLabel:k,onConfirm:g}){const E=ie(`
        <div style="padding:6px 4px;max-width:400px;">
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--text-1);">${d(o)}</h3>
          ${s?`<p style="margin:0 0 14px;font-size:12.5px;color:var(--text-3);">${d(s)}</p>`:""}
          <div style="margin-bottom:16px;">
            <label for="ebModalSheetDate" style="display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px;">Sheet Date</label>
            <input type="date" id="ebModalSheetDate" class="input" value="${d(f||"")}" style="width:100%;">
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" id="ebDateCancelBtn" class="btn ghost">Cancel</button>
            <button type="button" id="ebDateConfirmBtn" class="btn primary">${d(k)}</button>
          </div>
        </div>
      `),L=E.querySelector("#ebDateCancelBtn"),P=E.querySelector("#ebDateConfirmBtn"),X=E.querySelector("#ebModalSheetDate");L&&(L.onclick=()=>E.remove()),P&&(P.onclick=async()=>{P.disabled=!0;try{await g(X?X.value:""),E.remove()}catch(ne){A(ne.message||"Action failed",!0),P.disabled=!1}})}const z=e.querySelector("#ebExportExcelBtn");z&&(z.onclick=()=>{pe(c,{monthFilter:t.monthFilter,clientFilter:t.clientFilter},z)});const T=e.querySelector("#ebNewBtn"),_=e.querySelector("#ebEmptyNewBtn");T&&(T.onclick=p),_&&(_.onclick=p),e.querySelectorAll(".eb-edit-date-btn").forEach(o=>{o.onclick=()=>{const s=t.bills.find(f=>String(f._id)===String(o.dataset.id));s&&D({title:"Edit Sheet Date",subtitle:`Client: ${s.clientName||"Unassigned"}`,initialDate:s.sheetDate||"",confirmLabel:"💾 Save Date",onConfirm:async f=>{await Y(`/expense-bills/${s._id}`,{sheetDate:f}),A("Sheet date updated"),await a()}})}}),e.querySelectorAll(".eb-edit-btn").forEach(o=>{o.onclick=()=>{const s=t.bills.find(f=>String(f._id)===String(o.dataset.id));s&&x(s)}}),e.querySelectorAll(".eb-excel-btn").forEach(o=>{o.onclick=()=>{const s=t.bills.find(f=>String(f._id)===String(o.dataset.id));s&&W(s,o)}}),e.querySelectorAll(".eb-pdf-btn").forEach(o=>{o.onclick=()=>{const s=t.bills.find(f=>String(f._id)===String(o.dataset.id));s&&K(s,o)}}),e.querySelectorAll(".eb-print-btn").forEach(o=>{o.onclick=()=>{const s=t.bills.find(f=>String(f._id)===String(o.dataset.id));s&&Z(s)}}),e.querySelectorAll(".eb-del-btn").forEach(o=>{o.onclick=async()=>{if(confirm("Are you sure you want to delete this Expense Against Revenue Bill sheet?"))try{await oe(`/expense-bills/${o.dataset.id}`),A("Expense bill sheet deleted"),await a()}catch(s){A("Delete failed: "+s.message,!0)}}})}function N(){const n=t.editingBill;if(!n)return n;const b=e.querySelector("#ebSheetDate"),r=e.querySelector("#ebClientName"),c=e.querySelector("#ebTotalRevenue"),R=e.querySelector("#ebDescription");if(b&&(n.sheetDate=b.value),r){n.clientName=r.value;const l=(t.clients||[]).find(i=>(i.name||"").trim().toLowerCase()===(n.clientName||"").trim().toLowerCase());n.clientId=l?l._id:null}c&&(n.totalRevenue=c.value),R&&(n.description=R.value);const $=e.querySelectorAll(".eb-editor-row");return n.rows=Array.from($).map((l,i)=>({srNo:i+1,date:l.querySelector(".eb-r-date")?.value||"",vendorName:l.querySelector(".eb-r-vendor")?.value||"",billNo:l.querySelector(".eb-r-billno")?.value||"",amount:l.querySelector(".eb-r-amount")?.value??"",particulars:l.querySelector(".eb-r-part")?.value||"",originalBillReceived:l.querySelector(".eb-r-orig")?.value||"",remarks:l.querySelector(".eb-r-remarks")?.value||""})),n}function B(){if(!t.editingBill)return;const b=e.querySelectorAll(".eb-r-amount");let r=0;b.forEach(y=>{const v=Number(y.value);!isNaN(v)&&y.value!==""&&(r+=v)});const c=e.querySelector("#ebTotalRevenue"),$=(c&&c.value!==""&&!isNaN(Number(c.value))?Number(c.value):0)-r,l=e.querySelector("#ebLiveTotal");l&&(l.textContent=F(r));const i=e.querySelector("#ebLiveNetRevenue");i&&(i.textContent=F($),i.style.color=$>=0?"#10b981":"#ef4444")}function w(){const n=t.editingBill;if(!n)return;const b=(n.rows||[]).reduce((i,y)=>i+(y.amount!==""&&y.amount!=null&&!isNaN(Number(y.amount))?Number(y.amount):0),0),c=(n.totalRevenue!==""&&n.totalRevenue!==null&&n.totalRevenue!==void 0&&!isNaN(Number(n.totalRevenue))?Number(n.totalRevenue):0)-b;e.innerHTML=`
      <div class="eb-editor-wrap" style="max-width:1320px;margin:0 auto;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" id="ebBackBtn" class="btn ghost small">← Back to List</button>
            <h2 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">
              ${n._id?"Edit Expense Against Revenue Bill":"New Expense Against Revenue Bill"}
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
                <img src="${J}" alt="CI 360°" style="width:42px;height:42px;object-fit:contain;margin-bottom:3px;" />
                <span style="font-size:11.5px;font-weight:800;color:#0284c7;">CI <span style="color:#06b6d4;">360°</span></span>
              </div>
              <div style="padding:12px;display:flex;align-items:center;justify-content:center;border-right:1.5px solid var(--border-md);">
                <span style="font-size:17px;font-weight:800;letter-spacing:0.6px;color:var(--text-1);text-transform:uppercase;">
                  EXPENSES AGAINST REVENUE BILL
                </span>
              </div>
              <div style="padding:10px 14px;display:flex;align-items:center;gap:8px;">
                <label for="ebSheetDate" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Date:</label>
                <input type="date" id="ebSheetDate" class="input" value="${d(n.sheetDate||"")}" style="padding:5px 8px;font-size:12.5px;">
              </div>
            </div>

            <!-- Client Name & Total Revenue Bar -->
            <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;padding:12px 16px;border-bottom:1.5px solid var(--border-md);background:var(--bg-card);">
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebClientName" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Client Name:</label>
                <input type="text" id="ebClientName" list="ebClientsDatalist" class="input" placeholder="Select or type client name..." value="${d(n.clientName||"")}" style="font-size:12.5px;font-weight:600;">
                <datalist id="ebClientsDatalist">
                  ${(t.clients||[]).map(i=>`<option value="${d(i.name)}"></option>`).join("")}
                </datalist>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebTotalRevenue" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Total Revenue (₹):</label>
                <input type="number" step="0.01" id="ebTotalRevenue" class="input" placeholder="0" value="${n.totalRevenue!==""&&n.totalRevenue!==null&&n.totalRevenue!==void 0?d(String(n.totalRevenue)):""}" style="font-size:12.5px;font-weight:700;text-align:right;">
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
                ${n.rows.map((i,y)=>`
                  <tr class="eb-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${y+1}</td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="date" class="input eb-r-date" value="${d(i.date||"")}" style="padding:5px 6px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-vendor" placeholder="Vendor name..." value="${d(i.vendorName||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-billno" placeholder="Bill no..." value="${d(i.billNo||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="number" step="0.01" class="input eb-r-amount" placeholder="0" value="${i.amount!==""&&i.amount!=null?d(String(i.amount)):""}" style="padding:5px 7px;font-size:12px;text-align:right;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-part" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${i.particulars?"":"selected"}>— Select Activity —</option>
                        ${["SEO Optimization","Creators & Reels","Makeup","Collaboration"].map(v=>`
                          <option value="${d(v)}" ${i.particulars===v?"selected":""}>${d(v)}</option>
                        `).join("")}
                        ${i.particulars&&!["SEO Optimization","Creators & Reels","Makeup","Collaboration"].includes(i.particulars)?`
                          <option value="${d(i.particulars)}" selected>${d(i.particulars)}</option>
                        `:""}
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-orig" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${i.originalBillReceived?"":"selected"}>— Select —</option>
                        <option value="Yes" ${i.originalBillReceived==="Yes"?"selected":""}>Yes</option>
                        <option value="No" ${i.originalBillReceived==="No"?"selected":""}>No</option>
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-remarks" placeholder="Remarks..." value="${d(i.remarks||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small eb-remove-row-btn" data-idx="${y}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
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
                  Total Expense: <span id="ebLiveTotal" style="color:var(--accent);margin-left:6px;">${F(b)}</span>
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--text-1);">
                  Net Revenue: <span id="ebLiveNetRevenue" style="color:${c>=0?"#10b981":"#ef4444"};margin-left:6px;">${F(c)}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Description & Attachment Vendor Bill Section -->
          <div style="margin-top:16px;padding:14px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
            <div style="margin-bottom:14px;">
              <label for="ebDescription" style="font-size:12.5px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Description:</label>
              <textarea id="ebDescription" class="input" rows="3" placeholder="Enter description or notes for this expense bill..." style="font-size:12.5px;resize:vertical;">${d(n.description||"")}</textarea>
            </div>
            ${ae({id:"eb-attachments-uploader",label:"Attachment Vendor Bills (Optional Files / Scans)",subtitle:"Upload vendor bill images or PDF scans for reference"})}
          </div>
        </div>
      </div>
    `,le("eb-attachments-uploader",{existing:Array.isArray(n.attachments)?n.attachments:[]}),e.querySelector("#ebBackBtn").onclick=()=>{t.view="list",t.editingBill=null,S()},e.querySelectorAll(".eb-r-amount").forEach(i=>{i.addEventListener("input",B)});const R=e.querySelector("#ebTotalRevenue");R&&R.addEventListener("input",B),e.querySelector("#ebAddRowBtn").onclick=()=>{N(),n.attachments=j("eb-attachments-uploader"),n.rows.push({srNo:n.rows.length+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}),S()},e.querySelectorAll(".eb-remove-row-btn").forEach(i=>{i.onclick=y=>{y.preventDefault(),y.stopPropagation(),N(),n.attachments=j("eb-attachments-uploader");const v=parseInt(i.dataset.idx,10);n.rows.length<=1?n.rows=U(1):!isNaN(v)&&v>=0&&v<n.rows.length&&n.rows.splice(v,1),S()}});const $=async()=>{N(),n.attachments=j("eb-attachments-uploader");const i=e.querySelector("#ebSaveBtn"),y=i.textContent;i.disabled=!0,i.textContent="Saving…";try{const v={sheetDate:n.sheetDate,clientId:n.clientId,clientName:n.clientName,totalRevenue:n.totalRevenue,rows:n.rows,description:n.description,attachments:n.attachments};let D;return n._id?(D=await Y(`/expense-bills/${n._id}`,v),A("Expense bill sheet updated! ✓")):(D=await re("/expense-bills",v),n._id=D._id,A("Expense bill sheet saved! ✓")),M("/expense-bills").then(z=>{Array.isArray(z)&&(t.bills=z)}).catch(()=>{}),D}catch(v){return A("Failed to save: "+v.message,!0),null}finally{i.disabled=!1,i.textContent=y}};e.querySelector("#ebSaveBtn").onclick=$;const l=e.querySelector("#ebExcelEditorBtn");l&&(l.onclick=async i=>{N(),await W(n,i.currentTarget)}),e.querySelector("#ebPdfEditorBtn").onclick=async i=>{N(),await K(n,i.currentTarget)},e.querySelector("#ebPrintEditorBtn").onclick=async()=>{N(),await Z(n)}}function S(){t.view==="editor"?w():m()}await a()}export{fe as i};
