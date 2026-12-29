import{c as he,k as M,e as p,g as P,l as Ue,p as Ae,j as Be,m as Me,x as He,y as Ve,z as fe}from"./api-Dmem12zc.js";import{P as Ie}from"./proposalLogo-CEzMQcIk.js";const ge={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js",xlsx:"https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"};function be(t,e){return e&&window[e]?Promise.resolve(window[e]):new Promise((a,u)=>{const f=document.querySelector(`script[src="${t}"]`);if(f){if(e&&window[e])return a(window[e]);f.addEventListener("load",()=>a(e?window[e]:!0)),f.addEventListener("error",()=>u(new Error("Failed to load "+t)));return}const c=document.createElement("script");c.src=t,c.async=!0,c.onload=()=>a(e?window[e]:!0),c.onerror=()=>u(new Error("Failed to load "+t)),document.head.appendChild(c)})}async function _e(){return Ie}function xe(t=7){return Array.from({length:t},(e,a)=>({srNo:a+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}))}function j(t){if(!t)return"";const e=String(t).trim(),a=e.match(/^(\d{4})-(\d{2})-(\d{2})$/);return a?`${a[3]}-${a[2]}-${a[1]}`:e}function J(t){return t===""||t===null||t===void 0||isNaN(Number(t))?"":"₹ "+Number(t).toLocaleString("en-IN",{minimumFractionDigits:0,maximumFractionDigits:2})}function ee(t){const a=(t.sheetDate||(t.createdAt?new Date(t.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return a?a[1]:""}function ne(t){if(!t)return"Unspecified";const[e,a]=t.split("-"),u=new Date(Number(e),Number(a)-1,1);return isNaN(u.getTime())?t:u.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function ie(t){return String(t||"").trim().replace(/[^a-zA-Z0-9_-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,48)||"Sheet"}function Ge(t,e="Sheet"){return String(t||"").replace(/[\[\]:*?/\\]/g," ").replace(/\s+/g," ").trim().slice(0,31)||e}function We(t){const e=[];return t.forEach((a,u)=>{Array.isArray(a)&&a.forEach((f,c)=>{if(u===0&&c===0&&a.length===1)return;const s=f==null?0:String(f).length;e[c]=Math.max(e[c]||10,Math.min(42,s+3))})}),e.map(a=>({wch:a}))}function Xe(t,e){const u=`<!doctype html><html><head><meta charset="UTF-8"></head><body>${t.map(m=>{const y=m.aoa.map((v,E)=>`<tr>${(v||[]).map(o=>{const w=E===0?"th":"td";return`<${w} style="border:1px solid #cbd5e1;padding:5px 8px;">${p(o==null?"":String(o))}</${w}>`}).join("")}</tr>`).join("");return`<h3>${p(m.name)}</h3><table border="1" style="border-collapse:collapse;margin-bottom:20px;">${y}</table>`}).join("")}</body></html>`,f=new Blob(["\uFEFF"+u],{type:"application/vnd.ms-excel;charset=utf-8;"}),c=URL.createObjectURL(f),s=document.createElement("a");s.href=c,s.download=`${e}.xls`,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(c),1e3)}async function Le(t,e){try{const a=await be(ge.xlsx,"XLSX");if(a&&a.utils&&typeof a.writeFile=="function"){const u=a.utils.book_new(),f=new Set;return t.forEach((c,s)=>{let m=Ge(c.name,`Sheet${s+1}`),y=2;for(;f.has(m.toLowerCase());){const E=`_${y++}`;m=m.slice(0,31-E.length)+E}f.add(m.toLowerCase());const v=a.utils.aoa_to_sheet(c.aoa);v["!cols"]=We(c.aoa),a.utils.book_append_sheet(u,v,m)}),a.writeFile(u,`${e}.xlsx`),".xlsx"}}catch(a){console.warn("SheetJS CDN unavailable, falling back to .xls export:",a)}return Xe(t,e),".xls"}async function Re(t,e){const a=e?e.textContent:"";e&&(e.disabled=!0,e.textContent="Exporting…");try{const u=Array.isArray(t.rows)?t.rows:[],f=u.filter(i=>i&&(i.date||i.vendorName||i.billNo||i.amount!==""&&i.amount!=null||i.particulars||i.originalBillReceived||i.remarks)),c=f.length>0?f:u,s=u.reduce((i,l)=>i+(l&&l.amount!==""&&l.amount!=null&&!isNaN(Number(l.amount))?Number(l.amount):0),0),m=Number(t.totalRevenue)||0,y=m-s,v=ne(ee(t)),E=[["EXPENSES AGAINST REVENUE BILL"],["Client Name",t.clientName||"Unassigned","","Sheet Date",j(t.sheetDate||""),"","Month",v],["Total Revenue (₹)",m,"","Total Expense (₹)",s,"","Net Revenue (₹)",y],[],["Sr. No.","Date","Vendor Name","Bill No.","Amount (₹)","Activity / Particulars","Original Bill Received (Yes / No)","Remarks"]];c.length===0?E.push([1,"","Empty draft","",0,"","",""]):c.forEach((i,l)=>{const x=i.amount!==""&&i.amount!==null&&i.amount!==void 0&&!isNaN(Number(i.amount))?Number(i.amount):"";E.push([l+1,j(i.date||""),i.vendorName||"",i.billNo||"",x,i.particulars||"",i.originalBillReceived||"",i.remarks||""])}),E.push([]),E.push(["","","","Total Expense (₹)",s,"Total Revenue (₹): "+m,"Net Revenue (₹)",y]),t.description&&E.push(["Description",t.description]);const S=ie(t.clientName||"Unassigned"),o=ie(t.sheetDate||new Date().toISOString().slice(0,10)),w=await Le([{name:t.clientName||"Expense Bill",aoa:E}],`Expenses_Against_Revenue_${S}_${o}`);M(`Excel sheet downloaded (${w}) 📊`)}catch(u){console.error("Expense Bill Excel Error:",u),M("Failed to export Excel: "+u.message,!0)}finally{e&&(e.disabled=!1,e.textContent=a)}}function Ye(t){if(!t)return"Unspecified";const[e,a]=t.split("-"),u=new Date(Number(e),Number(a)-1,1);return isNaN(u.getTime())?t:u.toLocaleDateString("en-US",{month:"long"})}function Y(t,e){let a,u;if(t&&/^\d{4}-\d{2}$/.test(t))[a,u]=t.split("-").map(Number);else{const m=new Date;a=m.getFullYear(),u=m.getMonth()+1}const f=new Date(a,u-1+Number(e||0),1),c=f.getFullYear(),s=String(f.getMonth()+1).padStart(2,"0");return`${c}-${s}`}function Ke(t,e,a="same-day",u=1){if(!e||!/^\d{4}-\d{2}$/.test(e))return t||"";const[f,c]=e.split("-").map(Number),s=new Date(f,c,0).getDate();let m=1;if(a==="first")m=1;else if(a==="custom"){const y=parseInt(u,10);m=Math.min(s,Math.max(1,isNaN(y)?1:y))}else{const y=String(t||"").trim().match(/^\d{4}-\d{2}-(\d{2})$/),v=y?parseInt(y[1],10):1;m=Math.min(s,Math.max(1,isNaN(v)?1:v))}return`${f}-${String(c).padStart(2,"0")}-${String(m).padStart(2,"0")}`}function Qe(t,e){const a=String(t||"").trim(),u=a.match(/^\d{4}-\d{2}-(\d{2})$/);if(!u||!e||!/^\d{4}-\d{2}$/.test(e))return a;const[f,c]=e.split("-").map(Number),s=new Date(f,c,0).getDate(),m=Math.min(s,Math.max(1,parseInt(u[1],10)));return`${f}-${String(c).padStart(2,"0")}-${String(m).padStart(2,"0")}`}function ze(t,e,{includeMonthCol:a=!1,clientLabel:u="All Clients",exportedOn:f=""}={}){const c=[[t],["Client Filter",u,"Exported On",f,"Total Sheets",e.length],[],a?["Sr. No.","Month","Sheet Date","Client Name","Total Revenue (₹)","Item Date","Vendor Name","Bill No.","Expense Amount (₹)","Activity / Particulars","Original Bill Received","Remarks","Net Revenue (₹)","Description"]:["Sr. No.","Sheet Date","Client Name","Total Revenue (₹)","Item Date","Vendor Name","Bill No.","Expense Amount (₹)","Activity / Particulars","Original Bill Received","Remarks","Net Revenue (₹)","Description"]];let s=1,m=0,y=0;return e.forEach(v=>{const E=ne(ee(v)),S=Number(v.totalRevenue)||0,o=Array.isArray(v.rows)?v.rows:[],w=o.filter(x=>x&&(x.vendorName||x.billNo||x.amount!==""&&x.amount!=null||x.particulars||x.remarks)),i=v.totalAmount!==void 0&&v.totalAmount!==null&&!isNaN(Number(v.totalAmount))?Number(v.totalAmount):o.reduce((x,C)=>x+(C&&C.amount!==""&&C.amount!=null&&!isNaN(Number(C.amount))?Number(C.amount):0),0),l=S-i;if(m+=S,y+=i,w.length===0){const x=[s++,...a?[E]:[],j(v.sheetDate||""),v.clientName||"Unassigned",S,"","Empty draft","",0,"","","",l,v.description||""];c.push(x)}else w.forEach((x,C)=>{const N=x.amount!==""&&x.amount!==null&&x.amount!==void 0&&!isNaN(Number(x.amount))?Number(x.amount):0,d=[s++,...a?[E]:[],j(v.sheetDate||""),v.clientName||"Unassigned",C===0?S:"",j(x.date||""),x.vendorName||"",x.billNo||"",N,x.particulars||"",x.originalBillReceived||"",x.remarks||"",C===0?l:"",C===0&&v.description||""];c.push(d)})}),c.push([]),a?c.push(["","","","GRAND TOTAL",m,"","","",y,"","","",m-y,""]):c.push(["","","TOTAL",m,"","","",y,"","","",m-y,""]),c}async function Te(t,e={},a){if(!Array.isArray(t)||t.length===0){M("No expense bill records to export",!0);return}const u=a?a.textContent:"";a&&(a.disabled=!0,a.textContent="Exporting Excel…");try{const f=!e.monthFilter||e.monthFilter==="all",c=f?"All Months":ne(e.monthFilter),s=e.clientFilter&&e.clientFilter!=="all"?e.clientFilter==="__unassigned__"?"Unassigned Client":e.clientFilter:"All Clients",m=j(new Date().toISOString().slice(0,10)),y=new Map;t.forEach(i=>{const l=ee(i)||"0000-00";y.has(l)||y.set(l,{key:l,shortName:Ye(ee(i)),fullLabel:ne(ee(i)),bills:[]}),y.get(l).bills.push(i)});const v=Array.from(y.values()).sort((i,l)=>l.key.localeCompare(i.key)),E=new Map;v.forEach(i=>{E.set(i.shortName,(E.get(i.shortName)||0)+1)});const S=[];if(v.forEach(i=>{const l=(E.get(i.shortName)||0)>1?i.fullLabel:i.shortName,x=ze(`${i.fullLabel.toUpperCase()} — EXPENSES AGAINST REVENUE BILL`,i.bills,{includeMonthCol:!1,clientLabel:s,exportedOn:m});S.push({name:l,aoa:x})}),f){const i=ze("ALL MONTHS ENTRIES — EXPENSES AGAINST REVENUE BILL",t,{includeMonthCol:!0,clientLabel:s,exportedOn:m});S.push({name:"All Months Entries",aoa:i})}const o=["Expenses_Against_Revenue",ie(c)];e.clientFilter&&e.clientFilter!=="all"&&o.push(ie(s)),o.push(new Date().toISOString().slice(0,10));const w=await Le(S,o.join("_"));M(`Exported ${t.length} sheet(s) for ${c} to Excel (${w}) 📊`)}catch(f){console.error("Multi Expense Bills Excel Error:",f),M("Failed to export Excel: "+f.message,!0)}finally{a&&(a.disabled=!1,a.textContent=u)}}function Pe(t,e){const a=Array.isArray(t.rows)?t.rows:[],u=Math.max(1,a.length),f=[];for(let s=0;s<u;s++){const m=a[s]||{};f.push({srNo:s+1,date:j(m.date||""),vendorName:m.vendorName||"",billNo:m.billNo||"",amount:J(m.amount),particulars:m.particulars||"",originalBillReceived:m.originalBillReceived||"",remarks:m.remarks||""})}const c=a.reduce((s,m)=>s+(m.amount!==""&&m.amount!=null&&!isNaN(Number(m.amount))?Number(m.amount):0),0);return`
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
            <img src="${e}" alt="CI 360" style="width:44px;height:44px;object-fit:contain;display:block;margin:0 auto 3px;" />
            <div style="font-size:11px;font-weight:800;color:#0369a1;letter-spacing:0.3px;">CI <span style="color:#06b6d4;">360°</span></div>
          </td>
          <td colspan="4" style="border:1.2px solid #1f2937;padding:10px 10px;text-align:center;vertical-align:middle;background:#ffffff !important;">
            <div style="font-size:18px;font-weight:800;letter-spacing:0.8px;color:#111827;text-transform:uppercase;">
              EXPENSES AGAINST REVENUE BILL
            </div>
            ${t.clientName?`<div style="font-size:12.5px;font-weight:700;color:#1f2937;margin-top:4px;">Client: ${p(t.clientName)}</div>`:""}
          </td>
          <td colspan="3" style="border:1.2px solid #1f2937;padding:8px 12px;text-align:left;vertical-align:middle;background:#ffffff !important;font-size:12px;font-weight:700;color:#111827;line-height:1.55;">
            <div>Date: <span style="font-weight:600;margin-left:6px;">${p(j(t.sheetDate||""))}</span></div>
            ${t.totalRevenue?`<div>Total Revenue: <span style="font-weight:700;margin-left:4px;">${p(J(t.totalRevenue))}</span></div>`:""}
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
        ${f.map(s=>`
          <tr style="height:34px;background:#ffffff;">
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${s.srNo}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;">${p(s.date)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${p(s.vendorName)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;word-break:break-word;">${p(s.billNo)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:right;color:#111827;background:#ffffff !important;font-weight:600;">${p(s.amount)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${p(s.particulars)}</td>
            <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12px;text-align:center;color:#111827;background:#ffffff !important;font-weight:600;">${p(s.originalBillReceived)}</td>
            <td style="border:1px solid #1f2937;padding:6px 8px;font-size:12px;text-align:left;color:#111827;background:#ffffff !important;word-break:break-word;">${p(s.remarks)}</td>
          </tr>
        `).join("")}

        <!-- Light Grey Divider / Total Bar -->
        <tr class="eb-pdf-total-row" style="background:#d1d5db;height:24px;">
          <td colspan="4" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${c>0?"Total Expense :":""}
          </td>
          <td style="border:1px solid #1f2937;padding:4px 8px;font-size:12px;font-weight:800;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${c>0?p(J(c)):""}
          </td>
          <td colspan="3" style="border:1px solid #1f2937;padding:4px 10px;font-size:11.5px;font-weight:700;color:#111827 !important;background:#d1d5db !important;text-align:right;">
            ${t.totalRevenue!==""&&t.totalRevenue!==null&&t.totalRevenue!==void 0&&Number(t.totalRevenue)>0?`Total Revenue: ${p(J(t.totalRevenue))} &nbsp;|&nbsp; Net Revenue: ${p(J(Number(t.totalRevenue)-c))}`:""}
          </td>
        </tr>
      </table>

      ${t.description?`
        <div style="margin-top:10px;font-size:12px;color:#111827;white-space:pre-wrap;">
          <strong>Description:</strong> ${p(t.description)}
        </div>
      `:""}
      <div style="margin-top:8px;font-size:13px;font-weight:600;color:#111827;">
        Attachment Vendor Bill
      </div>
    </div>
  `}async function Fe(t,e){const a=e?e.textContent:"";e&&(e.disabled=!0,e.textContent="Generating PDF…");const u=document.createElement("div");u.style.cssText="position:fixed;top:-99999px;left:-99999px;width:1050px;background:#ffffff;z-index:-1;",document.body.appendChild(u);try{const[f,c,s]=await Promise.all([be(ge.html2canvas,"html2canvas"),be(ge.jspdf,"jspdf"),_e()]),{jsPDF:m}=c||window.jspdf;u.innerHTML=Pe(t,s);const y=u.querySelector(".eb-pdf-sheet"),v=y.querySelectorAll("img");await Promise.all(Array.from(v).map(U=>U.complete?Promise.resolve():new Promise(K=>{U.onload=K,U.onerror=K})));const E=await f(y,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),S=E.toDataURL("image/png"),o=new m({unit:"mm",format:"a4",orientation:"landscape"}),w=o.internal.pageSize.getWidth(),i=o.internal.pageSize.getHeight(),l=8,x=w-l*2,C=i-l*2;let N=x,d=E.height*N/E.width;d>C&&(d=C,N=E.width*d/E.height);const A=(w-N)/2,B=(i-d)/2;o.addImage(S,"PNG",A,B,N,d);const O=(t.sheetDate||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");o.save(`Expenses_Against_Revenue_Bill_${O}.pdf`),M("PDF downloaded successfully! 📄")}catch(f){console.error("Expense Bill PDF Error:",f),M("Failed to generate PDF: "+f.message,!0)}finally{u.remove(),e&&(e.disabled=!1,e.textContent=a)}}async function qe(t){const e=await _e(),a=Pe(t,e),u=window.open("","_blank","width=1150,height=780");if(!u){M("Popup blocked. Please allow popups to print.",!0);return}u.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Expenses Against Revenue Bill - ${p(j(t.sheetDate||""))}</title>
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
  `),u.document.close()}async function et(t){if(!t)return;const e={bills:[],clients:[],loading:!0,view:"list",editingBill:null,search:"",clientFilter:"all",monthFilter:"all",selectedIds:new Set};async function a(){e.loading=!0,S();try{const[o,w]=await Promise.all([he("/expense-bills"),he("/clients").catch(()=>[])]);e.bills=Array.isArray(o)?o:[],e.clients=Array.isArray(w)?w:[];const i=new Set(e.bills.map(l=>String(l._id)));e.selectedIds.forEach(l=>{i.has(l)||e.selectedIds.delete(l)})}catch(o){M("Failed to load expense bills: "+o.message,!0),e.bills=[]}finally{e.loading=!1,S()}}function u(){const o=new Date().toISOString().slice(0,10),w=e.monthFilter!=="all"&&/^\d{4}-\d{2}$/.test(e.monthFilter)&&!o.startsWith(e.monthFilter)?`${e.monthFilter}-01`:o;e.editingBill={_id:null,sheetDate:w,clientId:null,clientName:"",totalRevenue:"",rows:xe(7),description:"",attachments:[]},e.view="editor",S()}function f(o){const w=Array.isArray(o.rows)&&o.rows.length>0?o.rows.map((i,l)=>({srNo:l+1,date:i.date||"",vendorName:i.vendorName||"",billNo:i.billNo||"",amount:i.amount!==null&&i.amount!==void 0?i.amount:"",particulars:i.particulars||"",originalBillReceived:i.originalBillReceived||"",remarks:i.remarks||""})):xe(7);e.editingBill={_id:o._id,sheetDate:o.sheetDate||"",clientId:o.clientId||null,clientName:o.clientName||"",totalRevenue:o.totalRevenue!==null&&o.totalRevenue!==void 0&&o.totalRevenue!==0?o.totalRevenue:(o.totalRevenue===0,""),rows:w,description:o.description||"",attachments:Array.isArray(o.attachments)?[...o.attachments]:[]},e.view="editor",S()}function c(o){const i=(o.sheetDate||(o.createdAt?new Date(o.createdAt).toISOString().slice(0,10):"")).trim().match(/^(\d{4}-\d{2})/);return i?i[1]:""}function s(o){if(!o)return"";const[w,i]=o.split("-"),l=new Date(Number(w),Number(i)-1,1);return isNaN(l.getTime())?o:l.toLocaleDateString("en-US",{month:"long",year:"numeric"})}function m(){const o=e.search.toLowerCase().trim(),w=Array.from(new Set(e.bills.map(n=>(n.clientName||"").trim()).filter(Boolean))).sort((n,r)=>n.localeCompare(r)),i=Array.from(new Set(e.bills.map(c).filter(Boolean))).sort((n,r)=>r.localeCompare(n)),l=e.bills.filter(n=>{if(e.clientFilter!=="all"){const g=(n.clientName||"").trim();if(e.clientFilter==="__unassigned__"){if(g)return!1}else if(g.toLowerCase()!==e.clientFilter.toLowerCase())return!1}return e.monthFilter!=="all"&&c(n)!==e.monthFilter?!1:o?[n.clientName,n.sheetDate,n.totalRevenue,...Array.isArray(n.rows)?n.rows.flatMap(g=>[g.vendorName,g.billNo,g.particulars,g.remarks]):[]].filter(Boolean).join(" ").toLowerCase().includes(o):!0}).sort((n,r)=>{const g=(n.clientName||"zzzz").trim().toLowerCase(),R=(r.clientName||"zzzz").trim().toLowerCase();if(g!==R)return g.localeCompare(R);const _=n.sheetDate||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):"");return(r.sheetDate||(r.createdAt?new Date(r.createdAt).toISOString().slice(0,10):"")).localeCompare(_)}),x=l.length,C=l.reduce((n,r)=>n+(Number(r.totalAmount)||0),0),N=l.reduce((n,r)=>n+(Number(r.totalRevenue)||0),0);l.reduce((n,r)=>{const g=(r.rows||[]).filter(R=>R.vendorName||R.billNo||R.amount||R.particulars).length;return n+g},0);const d=l.filter(n=>e.selectedIds.has(String(n._id))),A=e.selectedIds.size,B=l.length>0&&d.length===l.length;t.innerHTML=`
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
              ${i.map(n=>`<option value="${p(n)}" ${e.monthFilter===n?"selected":""}>${p(s(n))}</option>`).join("")}
            </select>
            <select id="ebClientFilter" class="input" style="width:170px;font-size:12.5px;">
              <option value="all" ${e.clientFilter==="all"?"selected":""}>All Clients</option>
              ${w.map(n=>`<option value="${p(n)}" ${e.clientFilter===n?"selected":""}>${p(n)}</option>`).join("")}
              ${e.bills.some(n=>!(n.clientName||"").trim())?`<option value="__unassigned__" ${e.clientFilter==="__unassigned__"?"selected":""}>Unassigned Client</option>`:""}
            </select>
            <input type="text" id="ebSearchInput" class="input" placeholder="🔍 Search client, vendor, bill no..." value="${p(e.search)}" style="width:220px;font-size:12.5px;">
            ${e.bills.length>0?'<button type="button" id="ebCopyToMonthBtn" class="btn ghost" style="border-color:var(--accent);color:var(--accent);font-weight:700;" title="Duplicate full month or selected sheets into next / future month(s)">📅 Duplicate to Month</button>':""}
            ${l.length>0?`<button type="button" id="ebExportExcelBtn" class="btn ghost" style="border-color:#10b981;color:#10b981;font-weight:700;" title="Export ${e.monthFilter==="all"?"All Months":p(s(e.monthFilter))} data to Excel (.xlsx)">📊 Export Excel${e.monthFilter==="all"?" (All Months)":""}</button>`:""}
            <button type="button" id="ebNewBtn" class="btn primary">+ New Expense Bill Sheet</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Saved Sheets</div>
            <div class="kpi-value">${x}</div>
            <div class="kpi-sub">Sorted client-wise</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Revenue</div>
            <div class="kpi-value" style="color:#10b981;">${P(N)}</div>
            <div class="kpi-sub">Across displayed client bills</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Total Billed Expenses</div>
            <div class="kpi-value">${P(C)}</div>
            <div class="kpi-sub">Across displayed sheets</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Net Revenue</div>
            <div class="kpi-value" style="color:${N-C>=0?"#10b981":"#ef4444"};">${P(N-C)}</div>
            <div class="kpi-sub">Total Revenue − Total Expense</div>
          </div>
        </div>

        ${A>0?`
          <div class="card" style="padding:10px 14px;margin-bottom:14px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border:1px solid var(--accent);background:rgba(59,130,246,0.08);">
            <div style="font-size:13px;font-weight:700;color:var(--text-1);display:flex;align-items:center;gap:8px;">
              <span style="display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:var(--accent);color:#fff;font-size:11.5px;font-weight:800;">${A}</span>
              <span>sheet${A===1?"":"s"} selected</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
              <button type="button" id="ebBulkCopyMonthBtn" class="btn small primary">📅 Duplicate Selected to Month</button>
              <button type="button" id="ebBulkExportExcelBtn" class="btn small ghost" style="border-color:#10b981;color:#10b981;font-weight:700;">📊 Export Selected Excel</button>
              <button type="button" id="ebClearSelBtn" class="btn small ghost">Clear Selection</button>
            </div>
          </div>
        `:""}

        ${e.loading?'<div class="empty">Loading expense bill sheets…</div>':l.length===0?`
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
                    <input type="checkbox" id="ebSelectAllChk" ${B?"checked":""} title="Select / Deselect all displayed sheets" style="width:15px;height:15px;cursor:pointer;accent-color:var(--accent);">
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
                ${l.map(n=>{const r=(n.rows||[]).filter(q=>q.vendorName||q.billNo||q.amount||q.particulars),g=r.map(q=>q.vendorName).filter(Boolean).slice(0,3).join(", ")||"Empty draft",R=Number(n.totalRevenue)||0,_=Number(n.totalAmount)||0,h=R-_,$=e.selectedIds.has(String(n._id));return`
                    <tr style="${$?"background:rgba(59,130,246,0.08);":""}">
                      <td style="text-align:center;">
                        <input type="checkbox" class="eb-row-chk" data-id="${n._id}" ${$?"checked":""} title="Select this sheet" style="width:15px;height:15px;cursor:pointer;accent-color:var(--accent);">
                      </td>
                      <td style="font-weight:800;color:var(--text-1);">${p(n.clientName||"— Unassigned —")}</td>
                      <td style="font-weight:800;color:#10b981;white-space:nowrap;">${P(R)}</td>
                      <td style="font-weight:800;color:var(--accent);white-space:nowrap;">${P(_)}</td>
                      <td style="font-weight:800;color:${h>=0?"#10b981":"#ef4444"};white-space:nowrap;">${P(h)}</td>
                      <td style="font-weight:600;white-space:nowrap;">
                        <div style="display:inline-flex;align-items:center;gap:6px;">
                          <span>${p(j(n.sheetDate)||"—")}</span>
                          <button type="button" class="btn small ghost eb-edit-date-btn" data-id="${n._id}" title="Edit Sheet Date" style="padding:2px 6px;font-size:11px;">📅</button>
                        </div>
                      </td>
                      <td>
                        <div style="font-weight:600;color:var(--text-1);">${p(g)}${r.length>3?` +${r.length-3} more`:""}</div>
                        <div style="font-size:11.5px;color:var(--text-3);">${r.length} item${r.length===1?"":"s"}</div>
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
    `;const O=t.querySelector("#ebMonthFilter");O&&(O.onchange=n=>{e.monthFilter=n.target.value,S()});const U=t.querySelector("#ebClientFilter");U&&(U.onchange=n=>{e.clientFilter=n.target.value,S()});const K=t.querySelector("#ebSearchInput");K&&(K.oninput=n=>{e.search=n.target.value;const r=n.target.selectionStart;S();const g=t.querySelector("#ebSearchInput");if(g){g.focus();try{g.setSelectionRange(r,r)}catch{}}});function je({title:n,subtitle:r,initialDate:g,confirmLabel:R,onConfirm:_}){const h=Ae(`
        <div style="padding:6px 4px;max-width:400px;">
          <h3 style="margin:0 0 6px;font-size:16px;font-weight:800;color:var(--text-1);">${p(n)}</h3>
          ${r?`<p style="margin:0 0 14px;font-size:12.5px;color:var(--text-3);">${p(r)}</p>`:""}
          <div style="margin-bottom:16px;">
            <label for="ebModalSheetDate" style="display:block;font-size:12px;font-weight:700;color:var(--text-2);margin-bottom:6px;">Sheet Date</label>
            <input type="date" id="ebModalSheetDate" class="input" value="${p(g||"")}" style="width:100%;">
          </div>
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" id="ebDateCancelBtn" class="btn ghost">Cancel</button>
            <button type="button" id="ebDateConfirmBtn" class="btn primary">${p(R)}</button>
          </div>
        </div>
      `),$=h.querySelector("#ebDateCancelBtn"),q=h.querySelector("#ebDateConfirmBtn"),te=h.querySelector("#ebModalSheetDate");$&&($.onclick=()=>h.remove()),q&&(q.onclick=async()=>{q.disabled=!0;try{await _(te?te.value:""),h.remove()}catch(oe){M(oe.message||"Action failed",!0),q.disabled=!1}})}function ye(n=null){const r=e.bills.filter(b=>e.selectedIds.has(String(b._id))),g=r.length>0,R=e.monthFilter!=="all"&&i.includes(e.monthFilter)?e.monthFilter:i[0]||new Date().toISOString().slice(0,7),_=new Map;e.bills.forEach(b=>{const z=c(b);z&&_.set(z,(_.get(z)||0)+1)});const h={sourceMode:n||(g?"selected":i.length>0?"month":"displayed"),sourceMonth:R,targetMonths:new Set([Y(R,1)]),dateMode:"same-day",customDay:1,copyMode:"full",skipExisting:!0},$=Ae(`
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
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:${g?"var(--text-1)":"var(--text-3)"};cursor:${g?"pointer":"not-allowed"};">
                <input type="radio" name="ebCopySourceMode" value="selected" ${h.sourceMode==="selected"?"checked":""} ${g?"":"disabled"}>
                <span>Selected Sheets (${r.length})</span>
              </label>
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:var(--text-1);cursor:pointer;">
                <input type="radio" name="ebCopySourceMode" value="month" ${h.sourceMode==="month"?"checked":""} ${i.length===0?"disabled":""}>
                <span>Full Month Data</span>
              </label>
              <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:600;color:var(--text-1);cursor:pointer;">
                <input type="radio" name="ebCopySourceMode" value="displayed" ${h.sourceMode==="displayed"?"checked":""}>
                <span>Currently Displayed (${l.length})</span>
              </label>
            </div>
            <div id="ebCopySourceMonthWrap" style="margin-top:10px;display:${h.sourceMode==="month"?"flex":"none"};align-items:center;gap:8px;flex-wrap:wrap;">
              <label for="ebCopySourceMonth" style="font-size:12px;font-weight:700;color:var(--text-2);">Source Month:</label>
              <select id="ebCopySourceMonth" class="input" style="max-width:240px;font-size:12.5px;">
                ${i.map(b=>`<option value="${p(b)}" ${b===h.sourceMonth?"selected":""}>${p(s(b))} (${_.get(b)||0} sheets)</option>`).join("")}
              </select>
            </div>
          </div>

          <!-- Step 2: Target Future Month(s) -->
          <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);margin-bottom:12px;">
            <div style="font-size:12px;font-weight:800;color:var(--text-2);text-transform:uppercase;letter-spacing:0.4px;margin-bottom:8px;">2. Select Target Future Month(s)</div>
            <div id="ebQuickMonthChips" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;"></div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <input type="month" id="ebCopyCustomMonth" class="input" style="max-width:190px;font-size:12.5px;" value="${p(Y(R,2))}">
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
      `);function q(){return h.sourceMode==="selected"?r:h.sourceMode==="month"?e.bills.filter(b=>c(b)===h.sourceMonth):l}function te(){return h.sourceMode==="month"&&h.sourceMonth?h.sourceMonth:q().map(c).filter(Boolean).sort((T,k)=>k.localeCompare(T))[0]||R}function oe(){const b=q(),z=Array.from(h.targetMonths).filter(Boolean).sort(),T=[];let k=0;return z.forEach(L=>{const G=new Set;h.skipExisting&&e.bills.forEach(I=>{if(c(I)===L){const D=(I.clientName||"").trim().toLowerCase();D&&G.add(D)}}),b.forEach(I=>{const D=(I.clientName||"").trim().toLowerCase();if(h.skipExisting){if(c(I)===L){k++;return}if(D&&G.has(D)){k++;return}D&&G.add(D)}T.push({bill:I,targetYm:L})})}),{srcBills:b,sortedTargets:z,tasks:T,skipped:k}}function H(){const b=te(),z=$.querySelector("#ebQuickMonthChips"),T=$.querySelector("#ebSelectedTargetTags"),k=$.querySelector("#ebCopyPreviewBox"),L=$.querySelector("#ebCopyConfirmBtn"),G=$.querySelector("#ebCopySourceMonthWrap"),I=$.querySelector("#ebCopyCustomDayWrap");if(G&&(G.style.display=h.sourceMode==="month"?"flex":"none"),I&&(I.style.display=h.dateMode==="custom"?"block":"none"),z){const V=[1,2,3,4,5,6];z.innerHTML=V.map(Z=>{const W=Y(b,Z),De=h.targetMonths.has(W),Oe=Z===1?`${s(W)} (Next)`:s(W);return`<button type="button" class="btn small ${De?"primary":"ghost"} eb-quick-ym" data-ym="${p(W)}" style="font-size:11.5px;padding:4px 10px;">${De?"✓ ":"+ "}${p(Oe)}</button>`}).join(""),z.querySelectorAll(".eb-quick-ym").forEach(Z=>{Z.onclick=()=>{const W=Z.dataset.ym;h.targetMonths.has(W)?h.targetMonths.delete(W):h.targetMonths.add(W),H()}})}const D=Array.from(h.targetMonths).filter(Boolean).sort();T&&(D.length===0?T.innerHTML='<span style="font-size:12px;color:#f59e0b;">Select at least one target month above.</span>':(T.innerHTML=D.map(V=>`
              <span style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:rgba(59,130,246,0.16);border:1px solid var(--accent);color:var(--text-1);font-size:12px;font-weight:700;">
                <span>${p(s(V))}</span>
                <button type="button" class="eb-remove-ym" data-ym="${p(V)}" style="border:none;background:none;color:var(--text-2);cursor:pointer;font-weight:800;padding:0;line-height:1;">×</button>
              </span>
            `).join(""),T.querySelectorAll(".eb-remove-ym").forEach(V=>{V.onclick=()=>{h.targetMonths.delete(V.dataset.ym),H()}})));const F=oe();if(k)if(F.srcBills.length===0)k.style.cssText="padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.4);color:#f59e0b;",k.textContent="No source sheets available for the selected option.";else if(F.sortedTargets.length===0)k.style.cssText="padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.4);color:#f59e0b;",k.textContent="Please select at least one target future month.";else if(F.tasks.length===0)k.style.cssText="padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(245,158,11,0.12);border:1px solid rgba(245,158,11,0.4);color:#f59e0b;",k.textContent=`All ${F.skipped} sheet(s) already exist in the selected target month(s). Uncheck "Skip clients..." only if you intentionally want extra copies.`;else{k.style.cssText="padding:10px 12px;border-radius:8px;font-size:12.5px;font-weight:600;margin-bottom:14px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.4);color:#10b981;";const V=F.sortedTargets.map(s).join(", ");k.textContent=`Ready to create ${F.tasks.length} sheet(s) across ${F.sortedTargets.length} month(s): ${V}${F.skipped>0?` (${F.skipped} duplicate/existing skipped)`:""}.`}L&&(L.disabled=F.tasks.length===0,L.textContent=F.tasks.length>0?`📅 Duplicate ${F.tasks.length} Sheet${F.tasks.length===1?"":"s"}`:"📅 Duplicate to Month")}$.querySelectorAll('input[name="ebCopySourceMode"]').forEach(b=>{b.onchange=()=>{h.sourceMode=b.value,H()}});const se=$.querySelector("#ebCopySourceMonth");se&&(se.onchange=()=>{h.sourceMonth=se.value,h.targetMonths=new Set([Y(h.sourceMonth,1)]);const b=$.querySelector("#ebCopyCustomMonth");b&&(b.value=Y(h.sourceMonth,2)),H()});const Ee=$.querySelector("#ebAddCustomMonthBtn"),de=$.querySelector("#ebCopyCustomMonth");Ee&&de&&(Ee.onclick=()=>{const b=(de.value||"").trim();if(!/^\d{4}-\d{2}$/.test(b)){M("Please choose a valid month (YYYY-MM)",!0);return}h.targetMonths.add(b),de.value=Y(b,1),H()});const ce=$.querySelector("#ebCopyDateMode");ce&&(ce.onchange=()=>{h.dateMode=ce.value,H()});const pe=$.querySelector("#ebCopyCustomDay");pe&&(pe.oninput=()=>{h.customDay=parseInt(pe.value,10)||1});const ue=$.querySelector("#ebCopyContentMode");ue&&(ue.onchange=()=>{h.copyMode=ue.value});const me=$.querySelector("#ebCopySkipExisting");me&&(me.onchange=()=>{h.skipExisting=!!me.checked,H()});const $e=()=>$.remove(),Ce=$.querySelector("#ebCopyCloseX"),X=$.querySelector("#ebCopyCancelBtn");Ce&&(Ce.onclick=$e),X&&(X.onclick=$e);const Q=$.querySelector("#ebCopyConfirmBtn");Q&&(Q.onclick=async()=>{const b=oe();if(b.tasks.length===0)return;Q.disabled=!0,X&&(X.disabled=!0);let z=0;try{for(let T=0;T<b.tasks.length;T++){const{bill:k,targetYm:L}=b.tasks[T];Q.textContent=`Duplicating ${T+1} / ${b.tasks.length}…`;const G=Ke(k.sheetDate,L,h.dateMode,h.customDay),I=h.copyMode==="template"?[]:(Array.isArray(k.rows)?k.rows:[]).map((D,F)=>({srNo:F+1,date:Qe(D.date||"",L),vendorName:D.vendorName||"",billNo:D.billNo||"",amount:D.amount!==""&&D.amount!==null&&D.amount!==void 0&&!isNaN(Number(D.amount))?Number(D.amount):null,particulars:D.particulars||"",originalBillReceived:D.originalBillReceived||"",remarks:D.remarks||""}));await Be("/expense-bills",{sheetDate:G,clientId:k.clientId||null,clientName:k.clientName||"",totalRevenue:Number(k.totalRevenue)||0,rows:I,description:k.description||"",attachmentNote:k.attachmentNote!==void 0?k.attachmentNote:"Attachment Vendor Bill",attachments:h.copyMode==="template"?[]:Array.isArray(k.attachments)?k.attachments:[]}),z++}e.selectedIds.clear(),b.sortedTargets.length===1&&(e.monthFilter=b.sortedTargets[0]),$.remove(),M(`Duplicated ${z} sheet(s) to ${b.sortedTargets.map(s).join(", ")}${b.skipped>0?` (${b.skipped} skipped)`:""}! 📅`),await a()}catch(T){M(`Duplicated ${z} of ${b.tasks.length} before error: ${T.message}`,!0),Q.disabled=!1,X&&(X.disabled=!1),H(),z>0&&await a()}}),H()}const ae=t.querySelector("#ebSelectAllChk");ae&&(ae.onchange=()=>{ae.checked?l.forEach(n=>e.selectedIds.add(String(n._id))):l.forEach(n=>e.selectedIds.delete(String(n._id))),S()}),t.querySelectorAll(".eb-row-chk").forEach(n=>{n.onchange=()=>{const r=String(n.dataset.id);n.checked?e.selectedIds.add(r):e.selectedIds.delete(r),S()}});const ve=t.querySelector("#ebCopyToMonthBtn");ve&&(ve.onclick=()=>ye());const we=t.querySelector("#ebBulkCopyMonthBtn");we&&(we.onclick=()=>ye("selected"));const le=t.querySelector("#ebBulkExportExcelBtn");le&&(le.onclick=()=>{const n=e.bills.filter(r=>e.selectedIds.has(String(r._id)));Te(n,{monthFilter:"all",clientFilter:e.clientFilter},le)});const Se=t.querySelector("#ebClearSelBtn");Se&&(Se.onclick=()=>{e.selectedIds.clear(),S()});const re=t.querySelector("#ebExportExcelBtn");re&&(re.onclick=()=>{Te(l,{monthFilter:e.monthFilter,clientFilter:e.clientFilter},re)});const Ne=t.querySelector("#ebNewBtn"),ke=t.querySelector("#ebEmptyNewBtn");Ne&&(Ne.onclick=u),ke&&(ke.onclick=u),t.querySelectorAll(".eb-edit-date-btn").forEach(n=>{n.onclick=()=>{const r=e.bills.find(g=>String(g._id)===String(n.dataset.id));r&&je({title:"Edit Sheet Date",subtitle:`Client: ${r.clientName||"Unassigned"}`,initialDate:r.sheetDate||"",confirmLabel:"💾 Save Date",onConfirm:async g=>{await Me(`/expense-bills/${r._id}`,{sheetDate:g}),M("Sheet date updated"),await a()}})}}),t.querySelectorAll(".eb-edit-btn").forEach(n=>{n.onclick=()=>{const r=e.bills.find(g=>String(g._id)===String(n.dataset.id));r&&f(r)}}),t.querySelectorAll(".eb-excel-btn").forEach(n=>{n.onclick=()=>{const r=e.bills.find(g=>String(g._id)===String(n.dataset.id));r&&Re(r,n)}}),t.querySelectorAll(".eb-pdf-btn").forEach(n=>{n.onclick=()=>{const r=e.bills.find(g=>String(g._id)===String(n.dataset.id));r&&Fe(r,n)}}),t.querySelectorAll(".eb-print-btn").forEach(n=>{n.onclick=()=>{const r=e.bills.find(g=>String(g._id)===String(n.dataset.id));r&&qe(r)}}),t.querySelectorAll(".eb-del-btn").forEach(n=>{n.onclick=async()=>{if(confirm("Are you sure you want to delete this Expense Against Revenue Bill sheet?"))try{await Ue(`/expense-bills/${n.dataset.id}`),M("Expense bill sheet deleted"),await a()}catch(r){M("Delete failed: "+r.message,!0)}}})}function y(){const o=e.editingBill;if(!o)return o;const w=t.querySelector("#ebSheetDate"),i=t.querySelector("#ebClientName"),l=t.querySelector("#ebTotalRevenue"),x=t.querySelector("#ebDescription");if(w&&(o.sheetDate=w.value),i){o.clientName=i.value;const N=(e.clients||[]).find(d=>(d.name||"").trim().toLowerCase()===(o.clientName||"").trim().toLowerCase());o.clientId=N?N._id:null}l&&(o.totalRevenue=l.value),x&&(o.description=x.value);const C=t.querySelectorAll(".eb-editor-row");return o.rows=Array.from(C).map((N,d)=>({srNo:d+1,date:N.querySelector(".eb-r-date")?.value||"",vendorName:N.querySelector(".eb-r-vendor")?.value||"",billNo:N.querySelector(".eb-r-billno")?.value||"",amount:N.querySelector(".eb-r-amount")?.value??"",particulars:N.querySelector(".eb-r-part")?.value||"",originalBillReceived:N.querySelector(".eb-r-orig")?.value||"",remarks:N.querySelector(".eb-r-remarks")?.value||""})),o}function v(){if(!e.editingBill)return;const w=t.querySelectorAll(".eb-r-amount");let i=0;w.forEach(A=>{const B=Number(A.value);!isNaN(B)&&A.value!==""&&(i+=B)});const l=t.querySelector("#ebTotalRevenue"),C=(l&&l.value!==""&&!isNaN(Number(l.value))?Number(l.value):0)-i,N=t.querySelector("#ebLiveTotal");N&&(N.textContent=P(i));const d=t.querySelector("#ebLiveNetRevenue");d&&(d.textContent=P(C),d.style.color=C>=0?"#10b981":"#ef4444")}function E(){const o=e.editingBill;if(!o)return;const w=(o.rows||[]).reduce((d,A)=>d+(A.amount!==""&&A.amount!=null&&!isNaN(Number(A.amount))?Number(A.amount):0),0),l=(o.totalRevenue!==""&&o.totalRevenue!==null&&o.totalRevenue!==void 0&&!isNaN(Number(o.totalRevenue))?Number(o.totalRevenue):0)-w;t.innerHTML=`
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
                <img src="${Ie}" alt="CI 360°" style="width:42px;height:42px;object-fit:contain;margin-bottom:3px;" />
                <span style="font-size:11.5px;font-weight:800;color:#0284c7;">CI <span style="color:#06b6d4;">360°</span></span>
              </div>
              <div style="padding:12px;display:flex;align-items:center;justify-content:center;border-right:1.5px solid var(--border-md);">
                <span style="font-size:17px;font-weight:800;letter-spacing:0.6px;color:var(--text-1);text-transform:uppercase;">
                  EXPENSES AGAINST REVENUE BILL
                </span>
              </div>
              <div style="padding:10px 14px;display:flex;align-items:center;gap:8px;">
                <label for="ebSheetDate" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Date:</label>
                <input type="date" id="ebSheetDate" class="input" value="${p(o.sheetDate||"")}" style="padding:5px 8px;font-size:12.5px;">
              </div>
            </div>

            <!-- Client Name & Total Revenue Bar -->
            <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:16px;padding:12px 16px;border-bottom:1.5px solid var(--border-md);background:var(--bg-card);">
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebClientName" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Client Name:</label>
                <input type="text" id="ebClientName" list="ebClientsDatalist" class="input" placeholder="Select or type client name..." value="${p(o.clientName||"")}" style="font-size:12.5px;font-weight:600;">
                <datalist id="ebClientsDatalist">
                  ${(e.clients||[]).map(d=>`<option value="${p(d.name)}"></option>`).join("")}
                </datalist>
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="ebTotalRevenue" style="font-size:12.5px;font-weight:700;color:var(--text-1);white-space:nowrap;margin:0;">Total Revenue (₹):</label>
                <input type="number" step="0.01" id="ebTotalRevenue" class="input" placeholder="0" value="${o.totalRevenue!==""&&o.totalRevenue!==null&&o.totalRevenue!==void 0?p(String(o.totalRevenue)):""}" style="font-size:12.5px;font-weight:700;text-align:right;">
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
                ${o.rows.map((d,A)=>`
                  <tr class="eb-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${A+1}</td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="date" class="input eb-r-date" value="${p(d.date||"")}" style="padding:5px 6px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-vendor" placeholder="Vendor name..." value="${p(d.vendorName||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-billno" placeholder="Bill no..." value="${p(d.billNo||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="number" step="0.01" class="input eb-r-amount" placeholder="0" value="${d.amount!==""&&d.amount!=null?p(String(d.amount)):""}" style="padding:5px 7px;font-size:12px;text-align:right;">
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-part" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${d.particulars?"":"selected"}>— Select Activity —</option>
                        ${["SEO Optimization","Creators & Reels","Makeup","Collaboration"].map(B=>`
                          <option value="${p(B)}" ${d.particulars===B?"selected":""}>${p(B)}</option>
                        `).join("")}
                        ${d.particulars&&!["SEO Optimization","Creators & Reels","Makeup","Collaboration"].includes(d.particulars)?`
                          <option value="${p(d.particulars)}" selected>${p(d.particulars)}</option>
                        `:""}
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <select class="input eb-r-orig" style="padding:5px 6px;font-size:12px;">
                        <option value="" ${d.originalBillReceived?"":"selected"}>— Select —</option>
                        <option value="Yes" ${d.originalBillReceived==="Yes"?"selected":""}>Yes</option>
                        <option value="No" ${d.originalBillReceived==="No"?"selected":""}>No</option>
                      </select>
                    </td>
                    <td style="padding:4px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input eb-r-remarks" placeholder="Remarks..." value="${p(d.remarks||"")}" style="padding:5px 7px;font-size:12px;">
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small eb-remove-row-btn" data-idx="${A}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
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
                  Total Expense: <span id="ebLiveTotal" style="color:var(--accent);margin-left:6px;">${P(w)}</span>
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--text-1);">
                  Net Revenue: <span id="ebLiveNetRevenue" style="color:${l>=0?"#10b981":"#ef4444"};margin-left:6px;">${P(l)}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Description & Attachment Vendor Bill Section -->
          <div style="margin-top:16px;padding:14px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
            <div style="margin-bottom:14px;">
              <label for="ebDescription" style="font-size:12.5px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Description:</label>
              <textarea id="ebDescription" class="input" rows="3" placeholder="Enter description or notes for this expense bill..." style="font-size:12.5px;resize:vertical;">${p(o.description||"")}</textarea>
            </div>
            ${He({id:"eb-attachments-uploader",label:"Attachment Vendor Bills (Optional Files / Scans)",subtitle:"Upload vendor bill images or PDF scans for reference"})}
          </div>
        </div>
      </div>
    `,Ve("eb-attachments-uploader",{existing:Array.isArray(o.attachments)?o.attachments:[]}),t.querySelector("#ebBackBtn").onclick=()=>{e.view="list",e.editingBill=null,S()},t.querySelectorAll(".eb-r-amount").forEach(d=>{d.addEventListener("input",v)});const x=t.querySelector("#ebTotalRevenue");x&&x.addEventListener("input",v),t.querySelector("#ebAddRowBtn").onclick=()=>{y(),o.attachments=fe("eb-attachments-uploader"),o.rows.push({srNo:o.rows.length+1,date:"",vendorName:"",billNo:"",amount:"",particulars:"",originalBillReceived:"",remarks:""}),S()},t.querySelectorAll(".eb-remove-row-btn").forEach(d=>{d.onclick=A=>{A.preventDefault(),A.stopPropagation(),y(),o.attachments=fe("eb-attachments-uploader");const B=parseInt(d.dataset.idx,10);o.rows.length<=1?o.rows=xe(1):!isNaN(B)&&B>=0&&B<o.rows.length&&o.rows.splice(B,1),S()}});const C=async()=>{y(),o.attachments=fe("eb-attachments-uploader");const d=t.querySelector("#ebSaveBtn"),A=d.textContent;d.disabled=!0,d.textContent="Saving…";try{const B={sheetDate:o.sheetDate,clientId:o.clientId,clientName:o.clientName,totalRevenue:o.totalRevenue,rows:o.rows,description:o.description,attachments:o.attachments};let O;return o._id?(O=await Me(`/expense-bills/${o._id}`,B),M("Expense bill sheet updated! ✓")):(O=await Be("/expense-bills",B),o._id=O._id,M("Expense bill sheet saved! ✓")),he("/expense-bills").then(U=>{Array.isArray(U)&&(e.bills=U)}).catch(()=>{}),O}catch(B){return M("Failed to save: "+B.message,!0),null}finally{d.disabled=!1,d.textContent=A}};t.querySelector("#ebSaveBtn").onclick=C;const N=t.querySelector("#ebExcelEditorBtn");N&&(N.onclick=async d=>{y(),await Re(o,d.currentTarget)}),t.querySelector("#ebPdfEditorBtn").onclick=async d=>{y(),await Fe(o,d.currentTarget)},t.querySelector("#ebPrintEditorBtn").onclick=async()=>{y(),await qe(o)}}function S(){e.view==="editor"?E():m()}await a()}export{et as i};
