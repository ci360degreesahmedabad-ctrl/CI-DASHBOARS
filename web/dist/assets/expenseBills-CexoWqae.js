import{c as M,k as R,e as d,g as D,l as ie,p as ae,m as Y,x as le,y as re,z as U,j as se}from"./api-Dmem12zc.js";import{P as Q}from"./proposalLogo-CEzMQcIk.js";const H={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js",xlsx:"https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"};function V(e,t){return t&&window[t]?Promise.resolve(window[t]):new Promise((a,c)=>{const x=document.querySelector(`script[src="${e}"]`);if(x){if(t&&window[t])return a(window[t]);x.addEventListener("load",()=>a(t?window[t]:!0)),x.addEventListener("error",()=>c(new Error("Failed to load "+e)));return}const u=document.createElement("script");u.src=e,u.async=!0,u.onload=()=>a(t?window[t]:!0),u.onerror=()=>c(new Error("Failed to load "+e)),document.head.appendChild(u)})}async function ee(){return Q}function O(e=7){return Array.from({length:e},(t,a)=>({srNo:a+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}))}function B(e){if(!e)return"";const t=String(e).trim(),a=t.match(/^(\d{4})-(\d{2})-(\d{2})$/);return a?`${a[3]}-${a[2]}-${a[1]}`:t}function T(e){return e===""||e===null||e===void 0||isNaN(Number(e))?"":"₹ "+Number(e).toLocaleString("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2})}function I(e){const a=(e.sheetDate||(e.createdAt?new Date(e.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return a?a[1]:""}function q(e){if(!e)return"Unspecified";const[t,a]=e.split("-"),c=new Date(Number(t),Number(a)-1,1);return isNaN(c.getTime())?e:c.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function j(e){return String(e||"").trim().replace(/[^a-zA-Z0-9_-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,48)||"Sheet"}function de(e,t="Sheet"){return String(e||"").replace(/[\[\]:*?/\\]/g," ").replace(/\s+/g," ").trim().slice(0,31)||t}function ce(e){const t=[];return e.forEach((a,c)=>{Array.isArray(a)&&a.forEach((x,u)=>{if(c===0&&u===0&&a.length===1)return;const p=x==null?0:String(x).length;t[u]=Math.max(t[u]||10,Math.min(42,p+3))})}),t.map(a=>({wch:a}))}function pe(e,t){const c=`<!doctype html><html><head><meta charset="UTF-8"></head><body>${e.map(m=>{const v=m.aoa.map((b,w)=>`<tr>${(b||[]).map(o=>{const g=w===0?"th":"td";return`<${g} style="border:1px solid #cbd5e1;padding:5px 8px;">${d(o==null?"":String(o))}</${g}>`}).join("")}</tr>`).join("");return`<h3>${d(m.name)}</h3><table border="1" style="border-collapse:collapse;margin-bottom:20px;">${v}</table>`}).join("")}</body></html>`,x=new Blob(["\uFEFF"+c],{type:"application/vnd.ms-excel;charset=utf-8;"}),u=URL.createObjectURL(x),p=document.createElement("a");p.href=u,p.download=`${t}.xls`,document.body.appendChild(p),p.click(),p.remove(),setTimeout(()=>URL.revokeObjectURL(u),1e3)}async function te(e,t){try{const a=await V(H.xlsx,"XLSX");if(a&&a.utils&&typeof a.writeFile=="function"){const c=a.utils.book_new(),x=new Set;return e.forEach((u,p)=>{let m=de(u.name,`Sheet${p+1}`),v=2;for(;x.has(m.toLowerCase());){const w=`_${v++}`;m=m.slice(0,31-w.length)+w}x.add(m.toLowerCase());const b=a.utils.aoa_to_sheet(u.aoa);b["!cols"]=ce(u.aoa),a.utils.book_append_sheet(c,b,m)}),a.writeFile(c,`${t}.xlsx`),".xlsx"}}catch(a){console.warn("SheetJS CDN unavailable, falling back to .xls export:",a)}return pe(e,t),".xls"}async function W(e,t){const a=t?t.textContent:"";t&&(t.disabled=!0,t.textContent="Exporting…");try{const c=Array.isArray(e.rows)?e.rows:[],x=c.filter(i=>i&&(i.date||i.vendorName||i.billNo||i.amount!==""&&i.amount!=null||i.particulars||i.originalBillReceived||i.remarks)),u=x.length>0?x:c,p=c.reduce((i,r)=>i+(r&&r.amount!==""&&r.amount!=null&&!isNaN(Number(r.amount))?Number(r.amount):0),0),m=Number(e.totalRevenue)||0,v=m-p,b=q(I(e)),w=[["EXPENSES AGAINST REVENUE BILL"],["Client Name",e.clientName||"Unassigned","","Sheet Date",B(e.sheetDate||""),"","Month",b],["Total Revenue (₹)",m,"","Total Expense (₹)",p,"","Net Revenue (₹)",v],[],["Sr. No.","Date","Vendor Name","Bill No.","Amount (₹)","Activity / Particulars","Original Bill Received (Yes / No)","Remarks"]];u.length===0?w.push([1,"","Empty draft","",0,"","",""]):u.forEach((i,r)=>{const f=i.amount!==""&&i.amount!==null&&i.amount!==void 0&&!isNaN(Number(i.amount))?Number(i.amount):"";w.push([r+1,B(i.date||""),i.vendorName||"",i.billNo||"",f,i.particulars||"",i.originalBillReceived||"",i.remarks||""])}),w.push([]),w.push(["","","","Total Expense (₹)",p,"Total Revenue (₹): "+m,"Net Revenue (₹)",v]),e.description&&w.push(["Description",e.description]);const N=j(e.clientName||"Unassigned"),o=j(e.sheetDate||new Date().toISOString().slice(0,10)),g=await te([{name:e.clientName||"Expense Bill",aoa:w}],`Expenses_Against_Revenue_${N}_${o}`);R(`Excel sheet downloaded (${g}) 📊`)}catch(c){console.error("Expense Bill Excel Error:",c),R("Failed to export Excel: "+c.message,!0)}finally{t&&(t.disabled=!1,t.textContent=a)}}function ue(e){if(!e)return"Unspecified";const[t,a]=e.split("-"),c=new Date(Number(t),Number(a)-1,1);return isNaN(c.getTime())?e:c.toLocaleDateString("en-US",{month:"long"})}function K(e,t,{includeMonthCol:a=!1,clientLabel:c="All Clients",exportedOn:x=""}={}){const u=[[e],["Client Filter",c,"Exported On",x,"Total Sheets",t.length],[],a?["Sr. No.","Month","Sheet Date","Client Name","Total Revenue (₹)","Item Date","Vendor Name","Bill No.","Expense Amount (₹)","Activity / Particulars","Original Bill Received","Remarks","Net Revenue (₹)","Description"]:["Sr. No.","Sheet Date","Client Name","Total Revenue (₹)","Item Date","Vendor Name","Bill No.","Expense Amount (₹)","Activity / Particulars","Original Bill Received","Remarks","Net Revenue (₹)","Description"]];let p=1,m=0,v=0;return t.forEach(b=>{const w=q(I(b)),N=Number(b.totalRevenue)||0,o=Array.isArray(b.rows)?b.rows:[],g=o.filter(f=>f&&(f.vendorName||f.billNo||f.amount!==""&&f.amount!=null||f.particulars||f.remarks)),i=b.totalAmount!==void 0&&b.totalAmount!==null&&!isNaN(Number(b.totalAmount))?Number(b.totalAmount):o.reduce((f,S)=>f+(S&&S.amount!==""&&S.amount!=null&&!isNaN(Number(S.amount))?Number(S.amount):0),0),r=N-i;if(m+=N,v+=i,g.length===0){const f=[p++,...a?[w]:[],B(b.sheetDate||""),b.clientName||"Unassigned",N,"","Empty draft","",0,"","","",r,b.description||""];u.push(f)}else g.forEach((f,S)=>{const y=f.amount!==""&&f.amount!==null&&f.amount!==void 0&&!isNaN(Number(f.amount))?Number(f.amount):0,l=[p++,...a?[w]:[],B(b.sheetDate||""),b.clientName||"Unassigned",S===0?N:"",B(f.date||""),f.vendorName||"",f.billNo||"",y,f.particulars||"",f.originalBillReceived||"",f.remarks||"",S===0?r:"",S===0&&b.description||""];u.push(l)})}),u.push([]),a?u.push(["","","","GRAND TOTAL",m,"","","",v,"","","",m-v,""]):u.push(["","","TOTAL",m,"","","",v,"","","",m-v,""]),u}async function me(e,t={},a){if(!Array.isArray(e)||e.length===0){R("No expense bill records to export",!0);return}const c=a?a.textContent:"";a&&(a.disabled=!0,a.textContent="Exporting Excel…");try{const x=!t.monthFilter||t.monthFilter==="all",u=x?"All Months":q(t.monthFilter),p=t.clientFilter&&t.clientFilter!=="all"?t.clientFilter==="__unassigned__"?"Unassigned Client":t.clientFilter:"All Clients",m=B(new Date().toISOString().slice(0,10)),v=new Map;e.forEach(i=>{const r=I(i)||"0000-00";v.has(r)||v.set(r,{key:r,shortName:ue(I(i)),fullLabel:q(I(i)),bills:[]}),v.get(r).bills.push(i)});const b=Array.from(v.values()).sort((i,r)=>r.key.localeCompare(i.key)),w=new Map;b.forEach(i=>{w.set(i.shortName,(w.get(i.shortName)||0)+1)});const N=[];if(b.forEach(i=>{const r=(w.get(i.shortName)||0)>1?i.fullLabel:i.shortName,f=K(`${i.fullLabel.toUpperCase()} — EXPENSES AGAINST REVENUE BILL`,i.bills,{includeMonthCol:!1,clientLabel:p,exportedOn:m});N.push({name:r,aoa:f})}),x){const i=K("ALL MONTHS ENTRIES — EXPENSES AGAINST REVENUE BILL",e,{includeMonthCol:!0,clientLabel:p,exportedOn:m});N.push({name:"All Months Entries",aoa:i})}const o=["Expenses_Against_Revenue",j(u)];t.clientFilter&&t.clientFilter!=="all"&&o.push(j(p)),o.push(new Date().toISOString().slice(0,10));const g=await te(N,o.join("_"));R(`Exported ${e.length} sheet(s) for ${u} to Excel (${g}) 📊`)}catch(x){console.error("Multi Expense Bills Excel Error:",x),R("Failed to export Excel: "+x.message,!0)}finally{a&&(a.disabled=!1,a.textContent=c)}}function oe(e,t){const a=Array.isArray(e.rows)?e.rows:[],c=Math.max(1,a.length),x=[];for(let p=0;p<c;p++){const m=a[p]||{};x.push({srNo:p+1,date:B(m.date||""),vendorName:m.vendorName||"",billNo:m.billNo||"",amount:T(m.amount),particulars:m.particulars||"",originalBillReceived:m.originalBillReceived||"",remarks:m.remarks||""})}const u=a.reduce((p,m)=>p+(m.amount!==""&&m.amount!=null&&!isNaN(Number(m.amount))?Number(m.amount):0),0);return`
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
            <div>Date: <span style="font-weight:600;margin-left:6px;">${d(B(e.sheetDate||""))}</span></div>
            ${e.totalRevenue?`<div>Total Revenue: <span style="font-weight:700;margin-left:4px;">${d(T(e.totalRevenue))}</span></div>`:""}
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
        ${x.map(p=>`
          <tr style="height:34px;background:#ffffff;">
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${p.srNo}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${d(p.date)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${d(p.vendorName)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;word-break:break-word;">${d(p.billNo)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:right;color:#111827;background:#ffffff !important;font-weight:600;">${d(p.amount)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${d(p.particulars)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;font-weight:600;">${d(p.originalBillReceived)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${d(p.remarks)}</td>
          </tr>
        `).join("")}

        <!-- Light Grey Divider / Total Bar -->
        <tr class="eb-pdf-total-row" style="background:#d1d5db;height:24px;">
          <td colspan="4" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${u>0?"Total Expense :":""}
          </td>
          <td style="border:1px solid #1f2937;padding:4px 8px;font-size:12px;font-weight:800;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${u>0?d(T(u)):""}
          </td>
          <td colspan="3" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${e.totalRevenue!==""&&e.totalRevenue!==null&&e.totalRevenue!==void 0&&Number(e.totalRevenue)>0?`Total Revenue: ${d(T(e.totalRevenue))} &nbsp;|&nbsp; Net Revenue: ${d(T(Number(e.totalRevenue)-u))}`:""}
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
  `}async function Z(e,t){const a=t?t.textContent:"";t&&(t.disabled=!0,t.textContent="Generating PDF…");const c=document.createElement("div");c.style.cssText="position:fixed;top:-99999px;left:-99999px;width:1050px;background:#ffffff;z-index:-1;",document.body.appendChild(c);try{const[x,u,p]=await Promise.all([V(H.html2canvas,"html2canvas"),V(H.jspdf,"jspdf"),ee()]),{jsPDF:m}=u||window.jspdf;c.innerHTML=oe(e,p);const v=c.querySelector(".eb-pdf-sheet"),b=v.querySelectorAll("img");await Promise.all(Array.from(b).map(A=>A.complete?Promise.resolve():new Promise(F=>{A.onload=F,A.onerror=F})));const w=await x(v,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),N=w.toDataURL("image/png"),o=new m({unit:"mm",format:"a4",orientation:"landscape"}),g=o.internal.pageSize.getWidth(),i=o.internal.pageSize.getHeight(),r=8,f=g-r*2,S=i-r*2;let y=f,l=w.height*y/w.width;l>S&&(l=S,y=w.width*l/w.height);const k=(g-y)/2,E=(i-l)/2;o.addImage(N,"PNG",k,E,y,l);const _=(e.sheetDate||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");o.save(`Expenses_Against_Revenue_Bill_${_}.pdf`),R("PDF downloaded successfully! 📄")}catch(x){console.error("Expense Bill PDF Error:",x),R("Failed to generate PDF: "+x.message,!0)}finally{c.remove(),t&&(t.disabled=!1,t.textContent=a)}}async function J(e){const t=await ee(),a=oe(e,t),c=window.open("","_blank","width=1150,height=780");if(!c){R("Popup blocked. Please allow popups to print.",!0);return}c.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Expenses Against Revenue Bill - ${d(B(e.sheetDate||""))}</title>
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
  `),c.document.close()}async function he(e){if(!e)return;const t={bills:[],clients:[],loading:!0,view:"list",editingBill:null,search:"",clientFilter:"all",monthFilter:"all"};async function a(){t.loading=!0,N();try{const[o,g]=await Promise.all([M("/expense-bills"),M("/clients").catch(()=>[])]);t.bills=Array.isArray(o)?o:[],t.clients=Array.isArray(g)?g:[]}catch(o){R("Failed to load expense bills: "+o.message,!0),t.bills=[]}finally{t.loading=!1,N()}}function c(){t.editingBill={_id:null,sheetDate:new Date().toISOString().slice(0,10),clientId:null,clientName:"",totalRevenue:"",rows:O(7),description:"",attachments:[]},t.view="editor",N()}function x(o){const g=Array.isArray(o.rows)&&o.rows.length>0?o.rows.map((i,r)=>({srNo:r+1,date:i.date||"",vendorName:i.vendorName||"",billNo:i.billNo||"",amount:i.amount!==null&&i.amount!==void 0?i.amount:"",particulars:i.particulars||"",originalBillReceived:i.originalBillReceived||"",remarks:i.remarks||""})):O(7);t.editingBill={_id:o._id,sheetDate:o.sheetDate||"",clientId:o.clientId||null,clientName:o.clientName||"",totalRevenue:o.totalRevenue!==null&&o.totalRevenue!==void 0&&o.totalRevenue!==0?o.totalRevenue:(o.totalRevenue===0,""),rows:g,description:o.description||"",attachments:Array.isArray(o.attachments)?[...o.attachments]:[]},t.view="editor",N()}function u(o){const i=(o.sheetDate||(o.createdAt?new Date(o.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return i?i[1]:""}function p(o){if(!o)return"";const[g,i]=o.split("-"),r=new Date(Number(g),Number(i)-1,1);return isNaN(r.getTime())?o:r.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function m(){const o=t.search.toLowerCase().trim(),g=Array.from(new Set(t.bills.map(n=>(n.clientName||"").trim()).filter(Boolean))).sort((n,s)=>n.localeCompare(s)),i=Array.from(new Set(t.bills.map(u).filter(Boolean))).sort((n,s)=>s.localeCompare(n)),r=t.bills.filter(n=>{if(t.clientFilter!=="all"){const h=(n.clientName||"").trim();if(t.clientFilter==="__unassigned__"){if(h)return!1}else if(h.toLowerCase()!==t.clientFilter.toLowerCase())return!1}return t.monthFilter!=="all"&&u(n)!==t.monthFilter?!1:o?[n.clientName,n.sheetDate,n.totalRevenue,...Array.isArray(n.rows)?n.rows.flatMap(h=>[h.vendorName,h.billNo,h.particulars,h.remarks]):[]].filter(Boolean).join(" ").toLowerCase().includes(o):!0}).sort((n,s)=>{const h=(n.clientName||"zzzz").trim().toLowerCase(),$=(s.clientName||"zzzz").trim().toLowerCase();if(h!==$)return h.localeCompare($);const L=n.sheetDate||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):"");return(s.sheetDate||(s.createdAt?new Date(s.createdAt).toISOString().slice(0,10):"")).localeCompare(L)}),f=r.length,S=r.reduce((n,s)=>n+(Number(s.totalAmount)||0),0),y=r.reduce((n,s)=>n+(Number(s.totalRevenue)||0),0);r.reduce((n,s)=>{const h=(s.rows||[]).filter($=>$.vendorName||$.billNo||$.amount||$.particulars).length;return n+h},0),e.innerHTML=`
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
              ${i.map(n=>`<option value="${d(n)}" ${t.monthFilter===n?"selected":""}>${d(p(n))}</option>`).join("")}
            </select>
            <select id="ebClientFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${t.clientFilter==="all"?"selected":""}>All Clients</option>
              ${g.map(n=>`<option value="${d(n)}" ${t.clientFilter===n?"selected":""}>${d(n)}</option>`).join("")}
              ${t.bills.some(n=>!(n.clientName||"").trim())?`<option value="__unassigned__" ${t.clientFilter==="__unassigned__"?"selected":""}>Unassigned Client</option>`:""}
            </select>
            <input type="text" id="ebSearchInput" class="input" placeholder="🔍 Search client, vendor, bill no..." value="${d(t.search)}" style="width:230px;font-size:12.5px;">
            ${r.length>0?`<button type="button" id="ebExportExcelBtn" class="btn ghost" style="border-color:#10b981;color:#10b981;font-weight:700;" title="Export ${t.monthFilter==="all"?"All Months":d(p(t.monthFilter))} data to Excel (.xlsx) without creating duplicates in the dashboard">📊 Export Excel${t.monthFilter==="all"?" (All Months)":""}</button>`:""}
            <button type="button" id="ebNewBtn" class="btn primary">+ New Expense Bill Sheet</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Saved Sheets</div>
            <div class="kpi-value">${f}</div>
            <div class="kpi-sub">Sorted client-wise</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-value" style="color:#10b981;">${D(y)}</div>
            <div class="kpi-sub">Across displayed client bills</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Billed Expenses</div>
            <div class="kpi-value">${D(S)}</div>
            <div class="kpi-sub">Across displayed sheets</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Revenue</div>
            <div class="kpi-value" style="color:${y-S>=0?"#10b981":"#ef4444"};">${D(y-S)}</div>
            <div class="kpi-sub">Total Revenue − Total Expense</div>
          </div>
        </div>

        ${t.loading?'<div class="empty">Loading expense bill sheets…</div>':r.length===0?`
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
                ${r.map(n=>{const s=(n.rows||[]).filter(C=>C.vendorName||C.billNo||C.amount||C.particulars),h=s.map(C=>C.vendorName).filter(Boolean).slice(0,3).join(", ")||"Empty draft",$=Number(n.totalRevenue)||0,L=Number(n.totalAmount)||0,z=$-L;return`
                    <tr>
                      <td style="font-weight:800;color:var(--text-1);">${d(n.clientName||"— Unassigned —")}</td>
                      <td style="font-weight:800;color:#10b981;white-space:nowrap;">${D($)}</td>
                      <td style="font-weight:800;color:var(--accent);white-space:nowrap;">${D(L)}</td>
                      <td style="font-weight:800;color:${z>=0?"#10b981":"#ef4444"};white-space:nowrap;">${D(z)}</td>
                      <td style="font-weight:600;white-space:nowrap;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span>${d(B(n.sheetDate)||"—")}</span>
                          <button type="button" class="btn small ghost eb-edit-date-btn" data-id="${n._id}" title="Edit Sheet Date" style="padding:2px 6px;font-size:11px;">📅</button>
                        </div>
                      </td>
                      <td>
                        <div style="font-weight:600;color:var(--text-1);">${d(h)}${s.length>3?` +${s.length-3} more`:""}</div>
                        <div style="font-size:11.5px;color:var(--text-3);">${s.length} item${s.length===1?"":"s"}</div>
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
    `;const l=e.querySelector("#ebMonthFilter");l&&(l.onchange=n=>{t.monthFilter=n.target.value,N()});const k=e.querySelector("#ebClientFilter");k&&(k.onchange=n=>{t.clientFilter=n.target.value,N()});const E=e.querySelector("#ebSearchInput");E&&(E.oninput=n=>{t.search=n.target.value;const s=n.target.selectionStart;N();const h=e.querySelector("#ebSearchInput");if(h){h.focus();try{h.setSelectionRange(s,s)}catch{}}});function _({title:n,subtitle:s,initialDate:h,confirmLabel:$,onConfirm:L}){const z=ae(`
        <div style="padding:6px 4px;max-width:400px;">
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--text-1);">${d(n)}</h3>
          ${s?`<p style="margin:0 0 14px;font-size:12.5px;color:var(--text-3);">${d(s)}</p>`:""}
          <div style="margin-bottom:16px;">
            <label for="ebModalSheetDate" style="display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px;">Sheet Date</label>
            <input type="date" id="ebModalSheetDate" class="input" value="${d(h||"")}" style="width:100%;">
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" id="ebDateCancelBtn" class="btn ghost">Cancel</button>
            <button type="button" id="ebDateConfirmBtn" class="btn primary">${d($)}</button>
          </div>
        </div>
      `),C=z.querySelector("#ebDateCancelBtn"),P=z.querySelector("#ebDateConfirmBtn"),X=z.querySelector("#ebModalSheetDate");C&&(C.onclick=()=>z.remove()),P&&(P.onclick=async()=>{P.disabled=!0;try{await L(X?X.value:""),z.remove()}catch(ne){R(ne.message||"Action failed",!0),P.disabled=!1}})}const A=e.querySelector("#ebExportExcelBtn");A&&(A.onclick=()=>{me(r,{monthFilter:t.monthFilter,clientFilter:t.clientFilter},A)});const F=e.querySelector("#ebNewBtn"),G=e.querySelector("#ebEmptyNewBtn");F&&(F.onclick=c),G&&(G.onclick=c),e.querySelectorAll(".eb-edit-date-btn").forEach(n=>{n.onclick=()=>{const s=t.bills.find(h=>String(h._id)===String(n.dataset.id));s&&_({title:"Edit Sheet Date",subtitle:`Client: ${s.clientName||"Unassigned"}`,initialDate:s.sheetDate||"",confirmLabel:"💾 Save Date",onConfirm:async h=>{await Y(`/expense-bills/${s._id}`,{sheetDate:h}),R("Sheet date updated"),await a()}})}}),e.querySelectorAll(".eb-edit-btn").forEach(n=>{n.onclick=()=>{const s=t.bills.find(h=>String(h._id)===String(n.dataset.id));s&&x(s)}}),e.querySelectorAll(".eb-excel-btn").forEach(n=>{n.onclick=()=>{const s=t.bills.find(h=>String(h._id)===String(n.dataset.id));s&&W(s,n)}}),e.querySelectorAll(".eb-pdf-btn").forEach(n=>{n.onclick=()=>{const s=t.bills.find(h=>String(h._id)===String(n.dataset.id));s&&Z(s,n)}}),e.querySelectorAll(".eb-print-btn").forEach(n=>{n.onclick=()=>{const s=t.bills.find(h=>String(h._id)===String(n.dataset.id));s&&J(s)}}),e.querySelectorAll(".eb-del-btn").forEach(n=>{n.onclick=async()=>{if(confirm("Are you sure you want to delete this Expense Against Revenue Bill sheet?"))try{await ie(`/expense-bills/${n.dataset.id}`),R("Expense bill sheet deleted"),await a()}catch(s){R("Delete failed: "+s.message,!0)}}})}function v(){const o=t.editingBill;if(!o)return o;const g=e.querySelector("#ebSheetDate"),i=e.querySelector("#ebClientName"),r=e.querySelector("#ebTotalRevenue"),f=e.querySelector("#ebDescription");if(g&&(o.sheetDate=g.value),i){o.clientName=i.value;const y=(t.clients||[]).find(l=>(l.name||"").trim().toLowerCase()===(o.clientName||"").trim().toLowerCase());o.clientId=y?y._id:null}r&&(o.totalRevenue=r.value),f&&(o.description=f.value);const S=e.querySelectorAll(".eb-editor-row");return o.rows=Array.from(S).map((y,l)=>({srNo:l+1,date:y.querySelector(".eb-r-date")?.value||"",vendorName:y.querySelector(".eb-r-vendor")?.value||"",billNo:y.querySelector(".eb-r-billno")?.value||"",amount:y.querySelector(".eb-r-amount")?.value??"",particulars:y.querySelector(".eb-r-part")?.value||"",originalBillReceived:y.querySelector(".eb-r-orig")?.value||"",remarks:y.querySelector(".eb-r-remarks")?.value||""})),o}function b(){if(!t.editingBill)return;const g=e.querySelectorAll(".eb-r-amount");let i=0;g.forEach(k=>{const E=Number(k.value);!isNaN(E)&&k.value!==""&&(i+=E)});const r=e.querySelector("#ebTotalRevenue"),S=(r&&r.value!==""&&!isNaN(Number(r.value))?Number(r.value):0)-i,y=e.querySelector("#ebLiveTotal");y&&(y.textContent=D(i));const l=e.querySelector("#ebLiveNetRevenue");l&&(l.textContent=D(S),l.style.color=S>=0?"#10b981":"#ef4444")}function w(){const o=t.editingBill;if(!o)return;const g=(o.rows||[]).reduce((l,k)=>l+(k.amount!==""&&k.amount!=null&&!isNaN(Number(k.amount))?Number(k.amount):0),0),r=(o.totalRevenue!==""&&o.totalRevenue!==null&&o.totalRevenue!==void 0&&!isNaN(Number(o.totalRevenue))?Number(o.totalRevenue):0)-g;e.innerHTML=`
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
                <img src="${Q}" alt="CI 360°" style="width:42px;height:42px;object-fit:contain;margin-bottom:3px;" />
                <span style="font-size:11.5px;font-weight:800;color:#0284c7;">CI <span style="color:#06b6d4;">360°</span></span>
              </div>
              <div style="padding:12px;display:flex;align-items:center;justify-content:center;border-right:1.5px solid var(--border-md);">
                <span style="font-size:17px;font-weight:800;letter-spacing:0.6px;color:var(--text-1);text-transform:uppercase;">
                  EXPENSES AGAINST REVENUE BILL
                </span>
              </div>
              <div style="padding:10px 14px;display:flex;align-items:center;gap:8px;">
                <label for="ebSheetDate" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Date:</label>
                <input type="date" id="ebSheetDate" class="input" value="${d(o.sheetDate||"")}" style="padding:5px 8px;font-size:12.5px;">
              </div>
            </div>

            <!-- Client Name & Total Revenue Bar -->
            <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;padding:12px 16px;border-bottom:1.5px solid var(--border-md);background:var(--bg-card);">
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebClientName" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Client Name:</label>
                <input type="text" id="ebClientName" list="ebClientsDatalist" class="input" placeholder="Select or type client name..." value="${d(o.clientName||"")}" style="font-size:12.5px;font-weight:600;">
                <datalist id="ebClientsDatalist">
                  ${(t.clients||[]).map(l=>`<option value="${d(l.name)}"></option>`).join("")}
                </datalist>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebTotalRevenue" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Total Revenue (₹):</label>
                <input type="number" step="0.01" id="ebTotalRevenue" class="input" placeholder="0" value="${o.totalRevenue!==""&&o.totalRevenue!==null&&o.totalRevenue!==void 0?d(String(o.totalRevenue)):""}" style="font-size:12.5px;font-weight:700;text-align:right;">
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
                ${o.rows.map((l,k)=>`
                  <tr class="eb-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${k+1}</td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="date" class="input eb-r-date" value="${d(l.date||"")}" style="padding:5px 6px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-vendor" placeholder="Vendor name..." value="${d(l.vendorName||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-billno" placeholder="Bill no..." value="${d(l.billNo||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="number" step="0.01" class="input eb-r-amount" placeholder="0" value="${l.amount!==""&&l.amount!=null?d(String(l.amount)):""}" style="padding:5px 7px;font-size:12px;text-align:right;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-part" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${l.particulars?"":"selected"}>— Select Activity —</option>
                        ${["SEO Optimization","Creators & Reels","Makeup","Collaboration"].map(E=>`
                          <option value="${d(E)}" ${l.particulars===E?"selected":""}>${d(E)}</option>
                        `).join("")}
                        ${l.particulars&&!["SEO Optimization","Creators & Reels","Makeup","Collaboration"].includes(l.particulars)?`
                          <option value="${d(l.particulars)}" selected>${d(l.particulars)}</option>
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
                      <input type="text" class="input eb-r-remarks" placeholder="Remarks..." value="${d(l.remarks||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small eb-remove-row-btn" data-idx="${k}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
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
                  Total Expense: <span id="ebLiveTotal" style="color:var(--accent);margin-left:6px;">${D(g)}</span>
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--text-1);">
                  Net Revenue: <span id="ebLiveNetRevenue" style="color:${r>=0?"#10b981":"#ef4444"};margin-left:6px;">${D(r)}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Description & Attachment Vendor Bill Section -->
          <div style="margin-top:16px;padding:14px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
            <div style="margin-bottom:14px;">
              <label for="ebDescription" style="font-size:12.5px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Description:</label>
              <textarea id="ebDescription" class="input" rows="3" placeholder="Enter description or notes for this expense bill..." style="font-size:12.5px;resize:vertical;">${d(o.description||"")}</textarea>
            </div>
            ${le({id:"eb-attachments-uploader",label:"Attachment Vendor Bills (Optional Files / Scans)",subtitle:"Upload vendor bill images or PDF scans for reference"})}
          </div>
        </div>
      </div>
    `,re("eb-attachments-uploader",{existing:Array.isArray(o.attachments)?o.attachments:[]}),e.querySelector("#ebBackBtn").onclick=()=>{t.view="list",t.editingBill=null,N()},e.querySelectorAll(".eb-r-amount").forEach(l=>{l.addEventListener("input",b)});const f=e.querySelector("#ebTotalRevenue");f&&f.addEventListener("input",b),e.querySelector("#ebAddRowBtn").onclick=()=>{v(),o.attachments=U("eb-attachments-uploader"),o.rows.push({srNo:o.rows.length+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}),N()},e.querySelectorAll(".eb-remove-row-btn").forEach(l=>{l.onclick=k=>{k.preventDefault(),k.stopPropagation(),v(),o.attachments=U("eb-attachments-uploader");const E=parseInt(l.dataset.idx,10);o.rows.length<=1?o.rows=O(1):!isNaN(E)&&E>=0&&E<o.rows.length&&o.rows.splice(E,1),N()}});const S=async()=>{v(),o.attachments=U("eb-attachments-uploader");const l=e.querySelector("#ebSaveBtn"),k=l.textContent;l.disabled=!0,l.textContent="Saving…";try{const E={sheetDate:o.sheetDate,clientId:o.clientId,clientName:o.clientName,totalRevenue:o.totalRevenue,rows:o.rows,description:o.description,attachments:o.attachments};let _;return o._id?(_=await Y(`/expense-bills/${o._id}`,E),R("Expense bill sheet updated! ✓")):(_=await se("/expense-bills",E),o._id=_._id,R("Expense bill sheet saved! ✓")),M("/expense-bills").then(A=>{Array.isArray(A)&&(t.bills=A)}).catch(()=>{}),_}catch(E){return R("Failed to save: "+E.message,!0),null}finally{l.disabled=!1,l.textContent=k}};e.querySelector("#ebSaveBtn").onclick=S;const y=e.querySelector("#ebExcelEditorBtn");y&&(y.onclick=async l=>{v(),await W(o,l.currentTarget)}),e.querySelector("#ebPdfEditorBtn").onclick=async l=>{v(),await Z(o,l.currentTarget)},e.querySelector("#ebPrintEditorBtn").onclick=async()=>{v(),await J(o)}}function N(){t.view==="editor"?w():m()}await a()}export{he as i};
