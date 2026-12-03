import{I as ct,c as _,e as l,g as mt,k as M,j as B,l as ut,m as rt}from"./api-D6hmLVFE.js";import{a as At,P as kt}from"./proposalLogo-CEzMQcIk.js";const lt={docx:"https://cdn.jsdelivr.net/npm/docx@9.0.2/build/index.umd.js",html2canvas:"https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js",jspdf:"https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js",pdf:"https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js",mammoth:"https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js",pdfjs:"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",pdfworker:"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"};function $(s){const e=Number(s);return isFinite(e)?e:0}function q(s,e="INR"){return s=$(s),e==="USD"?"$"+Math.round(s).toLocaleString("en-US"):"₹"+Math.round(s).toLocaleString("en-IN")}function et(s){if(!s)return"—";const e=new Date(s+(String(s).length===10?"T00:00:00":""));return isNaN(e)?String(s):e.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}function W(s){if(!s)return"—";const e=new Date(s);return isNaN(e)?String(s):e.toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"})}function Ct(s){const e=new Date((s.date||new Date().toISOString().slice(0,10))+"T00:00:00");return e.setDate(e.getDate()+$(s.validity||30)),e.toISOString().slice(0,10)}function R(s=8){const e="abcdefghijkmnpqrstuvwxyz23456789";return[...crypto.getRandomValues(new Uint8Array(s))].map(t=>e[t%e.length]).join("")}function ht(s){return JSON.parse(JSON.stringify(s??null))}function pt(s,e){return window[e]?Promise.resolve(window[e]):new Promise((t,a)=>{const r=document.createElement("script");r.src=s,r.onload=()=>window[e]?t(window[e]):a(new Error("Failed to load "+e)),r.onerror=()=>a(new Error("Failed to load "+e)),document.head.append(r)})}function yt(s,e){let t=0;return(s||[]).forEach(a=>{e>=$(a[0])&&$(a[1])>t&&(t=$(a[1]))}),t}function bt(s){const e=Math.max(1,$(s.mult)||1);let t=0,a=0;const r=(s.lines||[]).map(c=>{const n=$(c.qty)*$(c.rate),m=yt(c.slabs,$(c.qty)*e),d=n*(1-m/100);return t+=n,a+=n-d,{...c,gross:n,slabPct:m,net:d}}),i=t-a,o=i*$(s.packDisc)/100,p=$(s.fixed)>0,u=p?$(s.fixed):(i-o)*e;return{lines:r,m:e,gross:t*e,slab:a*e,pack:p?0:o*e,net:u,fixed:p,alacarte:t*e}}const gt={"q-adv":3,"term-adv":5,100:3};function it(s){const e=(s.heads||[]).map(D=>({...D,c:bt(D)})),t=e.filter(D=>D.billing==="monthly"),a=e.filter(D=>D.billing!=="monthly"),r=D=>D.reduce((g,y)=>g+y.c.net,0),i=$(s.gst),o=$(s.discount),p=$(s.termDisc),u=r(t),c=u*p/100,n=(u-c)*o/100,m=u-c-n,d=r(a),f=d*o/100,h=d-f,v=Math.max(1,$(s.term)||1),w=t.length?$(gt[s.retainerPay]):0,A=a.length?$(gt[s.projectPay]):0;return{heads:e,term:v,mon:{has:t.length>0,sub:u,term:c,disc:n,net:m,tax:m*i/100,total:m*(1+i/100),pre:w},one:{has:a.length>0,sub:d,disc:f,net:h,tax:h*i/100,total:h*(1+i/100),pre:A},contract:m*v+h}}const ft={"m-adv":"Monthly fee invoiced in advance on the 1st of each month, payable within 7 days.","m-arr":"Monthly fee invoiced at the end of each month, payable within 15 days.","q-adv":"Invoiced quarterly in advance, payable within 7 days. A 3% prepayment discount applies to each quarterly invoice.","term-adv":"The full term is invoiced in advance on signing, with a 5% prepayment discount."},vt={100:{label:"100% advance (3% discount)",ms:[[100,"On signing"]]},5050:{label:"50% advance, 50% on delivery",ms:[[50,"Advance on signing"],[50,"On final delivery"]]},403030:{label:"40 / 30 / 30 milestones",ms:[[40,"Advance on signing"],[30,"On approval of concept / shoot completion"],[30,"On final delivery"]]},304030:{label:"30 / 40 / 30 milestones",ms:[[30,"Advance on signing"],[40,"Mid-project milestone"],[30,"On final delivery"]]},custom:{label:"Custom milestones",ms:null}};function xt(s){const e=[];let t=[],a=null,r=null;const i=()=>{t.length&&(e.push({t:"p",text:t.join(" ")}),t=[])},o=()=>{a&&(e.push({t:"ul",items:a}),a=null),r&&(e.push({t:"ol",items:r}),r=null)};return String(s||"").replace(/\r/g,"").split(`
`).forEach(p=>{const u=p.trim();if(!u){i(),o();return}let c;if(c=u.match(/^[-*\u2022]\s+(.*)$/)){i(),r&&o(),(a=a||[]).push(c[1]);return}if(c=u.match(/^\d+[.)]\s+(.*)$/)){i(),a&&o(),(r=r||[]).push(c[1]);return}if(c=u.match(/^#{1,4}\s+(.*)$/)){i(),o(),e.push({t:"h",text:c[1]});return}o(),t.push(u)}),i(),o(),e}function wt(s){return String(s).split(/(\*\*[^*]+\*\*)/).filter(Boolean).map(e=>e.startsWith("**")&&e.endsWith("**")?{bold:!0,text:e.slice(2,-2)}:{bold:!1,text:e})}function Ft(s,e){const t=s.billing==="monthly"?" a month":"",a=(s.lines||[]).filter(i=>$(i.qty)>0).map(i=>`- ${$(i.qty)} × ${i.service}${t}${i.desc?": "+i.desc:""}`),r=[];return s.desc&&r.push(s.desc),$(s.mult)>1&&r.push(`For each of ${$(s.mult)} ${s.multLabel||"brands"}:`),a.length&&r.push(a.join(`
`)),s.exc&&r.push("**Not included:** "+s.exc),r.join(`

`)}function G(s,e,t={}){const a=s.currency||"INR",r=it(s),i=[];let o=0;const p=g=>i.push({t:"h",n:++o,text:g}),u=a==="INR"?"GST":"Tax",c=[s.contact,s.contactRole].filter(Boolean).join(", "),n=[];r.mon.has&&n.push(["Term",`${r.term} month${r.term>1?"s":""} from the agreed start date.`]),r.mon.has&&n.push(["Monthly investment",`${q(r.mon.net,a)} per month, ${u} extra.${r.mon.term?` Includes a ${$(s.termDisc)}% commitment discount for the ${r.term}-month term.`:""}`]),r.one.has&&n.push([r.mon.has?"One-time investment":"Investment",`${q(r.one.net,a)}, ${u} extra.`]),r.mon.has&&r.one.has&&n.push(["Total contract value",`${q(r.contract,a)} over ${r.term} months, ${u} extra.`]),s.oneLine&&n.push(["In one line",s.oneLine]),n.length&&i.push({t:"kv",rows:n}),(s.sections||[]).forEach(g=>{(g.title||g.body)&&(p(g.title),i.push({t:"md",text:g.body}))});const m=r.heads;if(m.length){p("What is included"),i.push({t:"table",cols:[{h:"Area",w:26},{h:"What you get",w:74}],rows:m.map(y=>({cells:[{b:y.title,s:y.billing==="monthly"?"Monthly":"One-time"},{md:Ft(y)}]}))});const g=m.filter(y=>y.billing==="monthly");if(g.length){const y={},T=[];g.forEach(S=>(S.lines||[]).forEach(F=>{const E=$(F.qty)*Math.max(1,$(S.mult)||1);if(!E)return;const I=F.service+"|"+(F.unit||"");y[I]||(y[I]={s:F.service,u:F.unit||"",q:0},T.push(I)),y[I].q+=E})),i.push({t:"md",text:"**Monthly retainer: included every month**"}),i.push({t:"table",cols:[{h:"Deliverable",w:70},{h:"Per month",w:30,align:"r"}],rows:T.map((S,F)=>({style:F%2?"alt":"",cells:[y[S].s,`${y[S].q} ${y[S].u}`.trim()]}))});const N=(s.retainerIncl||[]).filter(Boolean);N.length&&i.push({t:"md",text:`**Also included in the retainer at no extra cost**
`+N.map(S=>"- "+S).join(`
`)})}}const d=(s.team||[]).filter(g=>g.name),f=(s.escalation||[]).filter(g=>g.name);if((d.length||s.cadence||f.length||s.clientTeam)&&(p("Team and governance"),d.length&&i.push({t:"table",cols:[{h:"Role on this engagement",w:30},{h:"Name",w:24},{h:"Responsibility",w:46}],rows:d.map((g,y)=>({style:y%2?"alt":"",cells:[{b:g.role||""},g.name,g.resp||""]}))}),s.clientTeam&&i.push({t:"md",text:`**From ${s.clientShort||s.client||"the client"}:** ${s.clientTeam}`}),s.cadence&&i.push({t:"md",text:s.cadence}),f.length&&(i.push({t:"md",text:"**Escalation path**"}),i.push({t:"table",cols:[{h:"Level",w:10},{h:"Contact",w:36},{h:"Raise when",w:54}],rows:f.map((g,y)=>({style:y%2?"alt":"",cells:[String(y+1),{b:g.name,s:g.role||""},g.when||""]}))}))),m.length){p("Investment");const g=s.pricingView||"heads",y=(N,S,F)=>{const E=[],I=F?" per month":"";return(g!=="overall"||S.term||S.disc)&&E.push({style:"sum",cells:["Subtotal",q(S.sub,a)+I]}),S.term&&E.push({style:"sum",cells:[`Commitment discount (${$(s.termDisc)}%, ${r.term}-month term)`,"−"+q(S.term,a)]}),S.disc&&E.push({style:"sum",cells:[`Discount (${$(s.discount)}%)`,"−"+q(S.disc,a)]}),E.push({style:"sum",cells:[`${N} before ${u}`,q(S.net,a)+I]}),$(s.gst)&&E.push({style:"sum",cells:[`${u} (${$(s.gst)}%)`,q(S.tax,a)]}),E.push({style:"grand",cells:[`${N} including ${u}`,q(S.total,a)+I]}),E},T=N=>{const S=N?r.mon:r.one,F=m.filter(I=>I.billing==="monthly"===N);if(!F.length)return;const E=N?"Monthly investment":r.mon.has?"One-time investment":"Investment";if(g==="overall")i.push({t:"table",cols:[{h:E,w:70},{h:"Amount",w:30,align:"r"}],rows:[{style:"hl",cells:[{b:`Everything in “What is included”${N?" billed monthly":""}: ${F.map(I=>I.title).join(", ")}. ${u} extra.`},{b:q(S.net,a)+(N?" per month":"")}]},...S.term||S.disc?[{style:"sub",cells:[`Includes ${[S.term?`a ${$(s.termDisc)}% commitment discount`:"",S.disc?`a ${$(s.discount)}% discount`:""].filter(Boolean).join(" and ")}.`,""]}]:[]]});else if(g==="heads")i.push({t:"table",cols:[{h:E,w:70},{h:"Amount",w:30,align:"r"}],rows:[...F.map((I,k)=>({style:k%2?"alt":"",cells:[{b:I.title,s:$(I.mult)>1?`${$(I.mult)} ${I.multLabel||"brands"}`:""},q(I.c.net,a)+(N?" per month":"")]})),...y(E,S,N)]});else{const I=[];F.forEach(k=>{I.push({style:"group",cells:[{b:k.title+($(k.mult)>1?` (× ${$(k.mult)} ${k.multLabel||"brands"})`:"")},"","","",""]}),k.c.lines.forEach((z,U)=>I.push({style:U%2?"alt":"",cells:[{b:z.service,s:z.desc},String($(z.qty)*k.c.m),z.unit||"",q(z.rate,a),q(z.net*k.c.m,a)+(z.slabPct?`
(${z.slabPct}% volume)`:"")]})),k.c.pack&&I.push({style:"sum",cells:["Package saving"+($(k.packDisc)?` (${$(k.packDisc)}%)`:""),"","","","−"+q(k.c.pack,a)]}),k.c.fixed&&I.push({style:"sum",cells:["Package price","","","",q(k.c.net,a)]}),I.push({style:"sum",cells:[{b:k.title+" total"},"","","",{b:q(k.c.net,a)}]})}),y(E,S,N).forEach(k=>I.push({style:k.style,cells:[k.cells[0],"","","",k.cells[1]]})),i.push({t:"table",cols:[{h:E,w:44},{h:"Qty",w:9,align:"r"},{h:"Unit",w:13,align:"r"},{h:"Rate",w:15,align:"r"},{h:"Amount",w:19,align:"r"}],rows:I})}};T(!0),T(!1),r.mon.has&&r.one.has&&g!=="overall"&&i.push({t:"note",text:`Total contract value: ${q(r.contract,a)} (${r.term} months of retainer plus one-time work), ${u} extra.`})}const h=(s.onRequest||[]).filter(g=>g.item);if((h.length||s.exclusions)&&(p("Not included, available on request"),h.length&&i.push({t:"table",cols:[{h:"Item",w:30},{h:"How it works",w:45},{h:"Price",w:25,align:"r"}],rows:h.map((g,y)=>({style:y%2?"alt":"",cells:[{b:g.item},g.how||"",g.price||""]}))}),i.push({t:"note",text:"Add-ons start only with written go-ahead."+(s.exclusions?" Also outside this scope: "+s.exclusions:"")})),m.length){p("Payment terms");const g=[];if(r.mon.has&&(g.push("**Retainer.** "+(s.retainerPay==="custom"?s.retainerCustom||"":ft[s.retainerPay]||ft["m-adv"])),s.retainerPay==="q-adv"&&g.push(`Quarterly invoice: ${q(r.mon.net*3*.97,a)} plus ${u}.`),s.retainerPay==="term-adv"&&g.push(`Term invoice: ${q(r.mon.net*r.term*.95,a)} plus ${u}.`)),g.length&&i.push({t:"md",text:g.join(`

`)}),r.one.has){const T=((vt[s.projectPay]||vt[5050]).ms||(s.milestones||[]).map(S=>[$(S.pct),S.label])).filter(S=>S[0]),N=r.one.total*(1-r.one.pre/100);r.one.pre?i.push({t:"md",text:`**One-time work.** Paid 100% in advance with a ${r.one.pre}% prepayment discount.`}):i.push({t:"md",text:"**One-time work.** Invoiced against these milestones:"}),i.push({t:"table",cols:[{h:"Milestone",w:55},{h:"Share",w:15,align:"r"},{h:`Amount incl. ${u}`,w:30,align:"r"}],rows:T.map((S,F)=>({style:F%2?"alt":"",cells:[S[1],S[0]+"%",q(N*S[0]/100,a)]}))})}e.paymentNotes&&i.push({t:"md",text:e.paymentNotes})}const v=(s.terms||[]).filter(g=>g.on);v.length&&(p("Terms"),i.push({t:"md",text:v.map(g=>`- **${g.title}:** ${g.text}`).join(`
`)}));const w=(s.clientNeeds||[]).filter(Boolean);w.length&&(p(`What we need from ${s.clientShort||s.client||"you"} to start`),i.push({t:"md",text:w.map((g,y)=>`${y+1}. ${g}`).join(`
`)}));const A=(s.choices||[]).filter(g=>g.label);A.length&&(p("Choices to confirm on sign-off"),i.push({t:"choices",items:A.map(g=>({label:g.label,options:(g.options||[]).filter(Boolean),answer:t.answers?t.answers[g.id]:""}))})),p("Sign-off"),t.approval&&t.approval.name&&i.push({t:"stamp",text:`Approved online by client ${t.approval.name}${t.approval.role?", "+t.approval.role:""} on ${et(t.approval.at)}`,type:"client"}),i.push({t:"sig",left:{who:"For "+(s.client||"the client"),name:"",role:""},right:{who:`For ${e.name}${e.legal?" ("+e.legal+")":""}`,name:e.signatory,role:e.signRole}});const D=[e.address,e.gstin&&"GSTIN "+e.gstin,e.email,e.phone,e.website].filter(Boolean).join(" • ");return{cover:{brand:e.name||"CI360 Degrees",title:s.title||"Proposal",subtitle:s.subtitle,kicker:s.kicker||"Proposal for sign-off",meta:[["Prepared for",[s.client,c].filter(Boolean).join(`
`)],["Reference",s.ref],["Date",et(s.date)],["Valid until",et(Ct(s))]]},blocks:i,foot:D,title:s.title||"Proposal",client:s.client||"",clientShort:s.clientShort||s.client||"",ref:s.ref,brand:e.name||"CI360 Degrees",website:e.website||"www.ci360degrees.com",signatory:e.signatory,signRole:e.signRole,phone:e.phone,email:e.email}}function at(s){return wt(s).map(e=>e.bold?`<strong>${l(e.text)}</strong>`:l(e.text)).join("")}function St(s){return xt(s).map(e=>e.t==="p"?`<p>${at(e.text)}</p>`:e.t==="h"?`<h3>${at(e.text)}</h3>`:`<${e.t}>${e.items.map(t=>`<li>${at(t)}</li>`).join("")}</${e.t}>`).join("")}function J(s){return s&&typeof s=="object"&&"md"in s?St(s.md):s&&typeof s=="object"?`<strong>${at(s.b||"")}</strong>${s.s?`<div class="desc">${l(s.s)}</div>`:""}`:String(s??"").split(`
`).map((e,t)=>t?`<div class="desc">${l(e)}</div>`:l(e)).join("")}function dt(s){let e=0,t=0;for(const a of s.cells||[]){let r="";a&&typeof a=="object"?r=(a.b||"")+" "+(a.s||"")+" "+(a.md||""):r=String(a||""),r.length>e&&(e=r.length);const i=(r.match(/\n/g)||[]).length;i>t&&(t=i)}return e>240||t>=4?72:e>140||t>=2?56:e>60||t>=1?42:32}function K(s){if(s.t==="h")return 48;if(s.t==="note")return 36;if(s.t==="stamp")return 44;if(s.t==="sig")return 180;if(s.t==="choices")return 24+(s.items||[]).length*28;if(s.t==="kv")return 16+(s.rows||[]).length*28;if(s.t==="table"){let e=40;for(const t of s.rows||[])e+=dt(t);return e}if(s.t==="md"){const t=(s.text||"").split(`

`);let a=0;for(const r of t)if(r.startsWith("- ")||r.startsWith("* ")||r.includes(`
- `)||r.includes(`
* `)){const i=r.split(`
`).filter(Boolean);for(const o of i){const p=o.length;a+=(Math.ceil(p/95)||1)*20+4}}else{const i=r.length;a+=(Math.ceil(i/95)||1)*20+8}return Math.max(a,28)}return 36}function It(s,e){const t=s.text||"";if(t.includes(`
- `)||t.includes(`
* `)||t.startsWith("- ")||t.startsWith("* ")){const r=t.split(`
`);let i=0,o=0;for(let p=0;p<r.length;p++){const u=r[p];if(!u.trim())continue;const c=u.length,n=(Math.ceil(c/95)||1)*20+4;if(i+n<=e)i+=n,o=p+1;else break}if(o>=2&&o<r.length)return[{...s,text:r.slice(0,o).join(`
`)},{...s,text:r.slice(o).join(`
`)}]}const a=t.split(`

`);if(a.length>=2){let r=0,i=0;for(let o=0;o<a.length;o++){const u=a[o].length,c=(Math.ceil(u/95)||1)*20+8;if(r+c<=e)r+=c,i=o+1;else break}if(i>=1&&i<a.length)return[{...s,text:a.slice(0,i).join(`

`)},{...s,text:a.slice(i).join(`

`)}]}return null}function Dt(s){const e=[];let t=[],a=0;function r(){return e.length===0?780:940}function i(){t.length&&(e.push(t),t=[],a=0)}for(let o=0;o<s.length;o++){const p=s[o],u=K(p),c=r();if(p.t==="h"){a+u+75>c&&t.length>0&&i(),t.push(p),a+=u;continue}if(p.t==="sig"){a+u>c&&t.length>0&&i(),t.push(p),a+=u;continue}if(p.t==="table"&&p.rows&&p.rows.length>2){if(a+u<=c){t.push(p),a+=u;continue}const n=c-a,m=40;let d=0,f=0;for(let h=0;h<p.rows.length;h++){const v=dt(p.rows[h]);if(m+d+v<=n)d+=v,f=h+1;else break}if(p.rows.length-f<2&&(f=p.rows.length-2),f>=2&&f<=p.rows.length-2&&t.length>0){t.push({...p,rows:p.rows.slice(0,f)}),i();const h={...p,rows:p.rows.slice(f)},v=K(h);t.push(h),a+=v;continue}else{t.length>0&&i();const h=r();if(u<=h)t.push(p),a+=u;else{let v=0,w=0;for(let A=0;A<p.rows.length;A++){const D=dt(p.rows[A]);if(m+v+D<=h)v+=D,w=A+1;else break}if(w>=2&&w<=p.rows.length-2){t.push({...p,rows:p.rows.slice(0,w)}),i();const A={...p,rows:p.rows.slice(w)};t.push(A),a+=K(A)}else t.push(p),a+=u}continue}}if(p.t==="md"){if(a+u<=c){t.push(p),a+=u;continue}const n=c-a;if(n>=80&&t.length>0){const m=It(p,n);if(m){t.push(m[0]),i(),t.push(m[1]),a=K(m[1]);continue}}t.length>0&&i(),t.push(p),a+=u;continue}a+u<=c?(t.push(p),a+=u):(t.length>0&&i(),t.push(p),a+=u)}return i(),e}function nt(s,e=!1){const t=s.cover,a=String(s.clientShort||s.client||"").trim().toUpperCase(),i=String(s.title||"").trim().toUpperCase().replace(/\s*PROPOSAL\s*/gi," ").trim(),o=String(s.brand||"CI360 DEGREES").trim().toUpperCase();let p="";a?p=`${o}  |  PROPOSAL FOR ${a}${i?` - ${i}`:""}`:p=`${o}  |  ${i?`PROPOSAL - ${i}`:"PROPOSAL"}`;const c=(s.website||"www.ci360degrees.com").replace(/^https?:\/\//i,"");function n(d){if(d.t==="h")return`<h2><span class="n">${d.n}.</span>${l(d.text)}</h2>`;if(d.t==="md")return St(d.text);if(d.t==="note")return`<p class="pnote">${l(d.text)}</p>`;if(d.t==="stamp")return d.type==="admin"?"":`<div class="approved-stamp">${l(d.text)}</div>`;if(d.t==="kv")return`<table class="kv"><tbody>${d.rows.map(([f,h])=>`<tr><th>${l(f)}</th><td>${J(h)}</td></tr>`).join("")}</tbody></table>`;if(d.t==="table"){const f=d.cols.length;return`<table class="pt"><thead><tr>${d.cols.map(h=>`<th class="${h.align==="r"?"r":""}" style="width:${h.w}%">${l(h.h)}</th>`).join("")}</tr></thead><tbody>${d.rows.map(h=>["sum","grand","sub","group"].includes(h.style)?`<tr class="${h.style}"><td colspan="${f-1}" class="${h.style==="group"||h.style==="sub"?"":"r"}">${J(h.cells[0])}</td><td class="r">${J(h.cells[h.cells.length-1])}</td></tr>`:`<tr class="${h.style||""}">${h.cells.map((v,w)=>`<td class="${d.cols[w].align==="r"?"r":""}">${J(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`}if(d.t==="choices")return`<div class="choices">${d.items.map(f=>`<p><strong>${l(f.label)}:</strong> ${f.options.length?f.options.map(h=>`<span class="box">${f.answer===h?"☑":"☐"} ${l(h)}</span>`).join(" "):`<span class="blank">${f.answer?l(f.answer):""}</span>`}</p>`).join("")}</div>`;if(d.t==="sig"){const f=d.right?.name||s.signatory||"",h=d.right?.role||s.signRole||"",v=s.phone||"",w=s.email||"";return`
        <div class="proposal-sig-wrap">
          ${d.left?.who||d.right?.who?`
            <div class="sig">${[d.left,d.right].map(A=>`<div><div class="who">${l(A.who)}</div>${[["Name",A.name],["Designation",A.role],["Signature",""],["Date",""]].map(([D,g])=>`<div class="ln"><span>${D}:</span> ${l(g||"")}</div>`).join("")}</div>`).join("")}</div>
          `:""}
          ${f?`
            <div class="proposal-contact-card">
              <div class="pc-name">${l(f)}</div>
              ${h?`<div class="pc-role">${l(h)}</div>`:""}
              ${v?`<div class="pc-line">Ph. ${l(v)}</div>`:""}
              ${w?`<div class="pc-line">Email: ${l(w)}</div>`:""}
            </div>
          `:""}
        </div>
      `}return""}const m=Dt(s.blocks);return Math.max(1,m.length),`<article class="paper${e?" print":""}">
    ${m.map((d,f)=>{const h=f+1,v=h===1;return`
      <section class="proposal-page content-page${v?" page-first":""}" data-page="${h}">
        
        <header class="page-header">
          <div class="ph-right-only">
            ${l(p)}
          </div>
        </header>

        ${v?`
        <div class="proposal-doc-banner">
          <div class="p-brand-logo"><img src="${kt}" alt="CI360 Logo"></div>
          <div class="p-brand-name">${l(t.brand||"CI360 DEGREES")}</div>
          <div class="p-brand-tagline">Integrated Marketing &amp; Digital Transformation Partner</div>
          <div class="p-doc-title">${l(t.title||"Proposal")}${s.client?` — ${l(s.client)}`:""}</div>
          ${t.subtitle?`<div class="p-doc-subtitle">${l(t.subtitle)}</div>`:""}
          <div class="p-cyan-rule"></div>
        </div>
        `:""}

        <div class="page-content">
          ${d.map(n).join("")}
        </div>

        <footer class="page-footer">
          <div class="pf-left">${l(c)}</div>
          <div class="pf-right">Page ${h}</div>
        </footer>
      </section>
      `}).join("")}
  </article>`}async function Z(s,e,t,a={}){const r=t.textContent;t.disabled=!0,t.textContent="Generating Word (.docx)…";try{const i=await pt(lt.docx,"docx"),o=G(s,e,a),p="0F2A4A",u="B8893A",c="1C2430",n="5A6577",m="D5DCE5",d="F1F4F8",f="EFE3CC",h=9026,v={style:i.BorderStyle.NONE,size:0,color:"FFFFFF"},w={top:v,bottom:v,left:v,right:v},A={style:i.BorderStyle.SINGLE,size:4,color:m},D={top:A,bottom:A,left:A,right:A},g=(b,x={})=>new i.TextRun({text:String(b??""),font:x.font||"Arial",size:x.size||20,bold:!!x.bold,italics:!!x.italics,color:x.color||c}),y=(b,x={})=>new i.Paragraph({children:b,alignment:x.align,keepNext:x.keepNext,numbering:x.numbering,border:x.border,heading:x.heading,spacing:{after:x.after??110,before:x.before??0,line:x.line??290,lineRule:"auto"}}),T=(b,x={})=>wt(b).map(C=>g(C.text,{...x,bold:C.bold||x.bold})),N={n:0},S=(b,x={})=>{const C=[];return xt(b).forEach(P=>{if(P.t==="p")C.push(y(T(P.text,x),{after:x.after??110}));else if(P.t==="h")C.push(y([g(P.text,{font:"Georgia",bold:!0,size:(x.size||20)+2,color:p})],{before:100,after:60,keepNext:!0}));else{const L=P.t==="ol"?"num"+Math.min(40,++N.n):"bul";P.items.forEach(j=>C.push(y(T(j,x),{numbering:{reference:L,level:0},after:50})))}}),C.length?C:[y([])]},F=(b,x={})=>{const C=x.size||18,P=x.color||c,L=x.align;if(b&&typeof b=="object"&&"md"in b)return S(b.md,{size:C,after:70});if(b&&typeof b=="object"){const j=[y(T(b.b||"",{bold:!0,size:C,color:P}),{after:b.s?30:0,align:L,line:260})];return b.s&&j.push(y([g(b.s,{size:C-2,color:x.sub||n})],{after:0,align:L,line:250})),j}return String(b??"").split(`
`).map((j,O)=>y([g(j,{size:O?C-2:C,color:O?x.sub||n:P,bold:x.bold})],{after:0,align:L,line:260}))},E=(b,x,C={})=>new i.TableCell({children:b,width:{size:x,type:i.WidthType.DXA},borders:C.borders||D,columnSpan:C.span&&C.span>1?C.span:void 0,shading:C.fill?{type:i.ShadingType.CLEAR,color:"auto",fill:C.fill}:void 0,margins:{top:90,bottom:90,left:120,right:120},verticalAlign:C.v||i.VerticalAlign.TOP}),I=(b,x)=>y([g(b+".  ",{font:"Georgia",size:28,bold:!0,color:u}),g(x,{font:"Georgia",size:28,bold:!0,color:p})],{heading:i.HeadingLevel.HEADING_1,keepNext:!0,before:340,after:140,border:{bottom:{style:i.BorderStyle.SINGLE,size:8,color:u,space:6}}}),k=[],z=o.cover,U=z.meta.filter(b=>b[1]).map(([b,x])=>y([g(b+":   ",{color:"C9A35E",size:19,bold:!0}),...String(x).split(`
`).flatMap((C,P)=>P?[new i.TextRun({break:1,text:C,font:"Arial",size:21,color:"FFFFFF"})]:[g(C,{color:"FFFFFF",size:21})])],{after:70}));k.push(new i.Table({width:{size:h,type:i.WidthType.DXA},columnWidths:[h],rows:[new i.TableRow({height:{value:11e3,rule:i.HeightRule.ATLEAST},children:[new i.TableCell({width:{size:h,type:i.WidthType.DXA},borders:w,shading:{type:i.ShadingType.CLEAR,color:"auto",fill:p},margins:{top:900,bottom:900,left:700,right:700},children:[...(()=>{try{return[new i.Paragraph({children:[new i.ImageRun({data:Uint8Array.from(atob(At),b=>b.charCodeAt(0)),transformation:{width:68,height:64},type:"png"})],spacing:{after:180}})]}catch{return[]}})(),y([g(z.brand,{font:"Georgia",size:24,bold:!0,color:"D4A657"})],{after:2e3}),y([g(z.kicker,{size:19,color:"AEBBCD",bold:!0})],{after:120}),y([g(z.title,{font:"Georgia",size:52,bold:!0,color:"FFFFFF"})],{after:200,line:260}),y(z.subtitle?[g(z.subtitle,{font:"Georgia",size:24,italics:!0,color:"D9E1EC"})]:[],{after:1400}),new i.Paragraph({border:{top:{style:i.BorderStyle.SINGLE,size:12,color:u,space:12}},spacing:{after:180},children:[]}),...U]})]})]})),k.push(new i.Paragraph({children:[new i.PageBreak]})),o.blocks.forEach(b=>{if(b.t==="h")k.push(I(b.n,b.text));else if(b.t==="md")k.push(...S(b.text));else if(b.t==="note")k.push(y([g(b.text,{italics:!0,size:18,color:n})],{before:80}));else if(b.t==="stamp")k.push(new i.Table({width:{size:h,type:i.WidthType.DXA},columnWidths:[h],rows:[new i.TableRow({cantSplit:!0,children:[new i.TableCell({width:{size:h,type:i.WidthType.DXA},borders:{top:A,bottom:A,left:{style:i.BorderStyle.SINGLE,size:18,color:b.type==="admin"?p:"2F6B45"},right:A},shading:{type:i.ShadingType.CLEAR,color:"auto",fill:b.type==="admin"?"F1F4F8":"ECFDF5"},margins:{top:120,bottom:120,left:160,right:160},children:[y([g(b.text,{bold:!0,size:19,color:b.type==="admin"?p:"2F6B45"})],{after:0})]})]})]})),k.push(y([],{after:120}));else if(b.t==="kv"){const x=[2500,h-2500];k.push(new i.Table({width:{size:h,type:i.WidthType.DXA},columnWidths:x,rows:b.rows.map(([C,P],L)=>new i.TableRow({cantSplit:!0,children:[E(F({b:C},{size:19}),x[0],{fill:d}),E(F(P,{size:19}),x[1],{fill:L%2?d:void 0})]}))}))}else if(b.t==="table"){const x=b.cols.map(P=>Math.round(h*P.w/100));x[x.length-1]+=h-x.reduce((P,L)=>P+L,0);const C=[new i.TableRow({tableHeader:!0,children:b.cols.map((P,L)=>E(F(P.h,{size:17,color:"FFFFFF",bold:!0,align:P.align==="r"?i.AlignmentType.RIGHT:void 0}),x[L],{fill:p,v:i.VerticalAlign.CENTER}))})];b.rows.forEach(P=>{const L=P.style==="alt"?d:P.style==="grand"?p:P.style==="hl"?f:P.style==="group"?"E4E9F0":void 0,j=P.style==="grand"?"FFFFFF":c,O=P.style==="grand"?"D9E1EC":n;if(P.style==="sum"||P.style==="grand"||P.style==="sub"||P.style==="group"){const ot=P.cells[P.cells.length-1],V=x.slice(0,-1).reduce(($t,Pt)=>$t+Pt,0);C.push(new i.TableRow({cantSplit:!0,children:[E(F(P.cells[0],{size:P.style==="grand"?20:18,color:j,sub:O,bold:P.style==="grand",align:P.style==="group"||P.style==="sub"?void 0:i.AlignmentType.RIGHT}),V,{span:x.length-1,fill:L}),E(F(ot,{size:P.style==="grand"?20:18,color:j,sub:O,bold:P.style!=="sub",align:i.AlignmentType.RIGHT}),x[x.length-1],{fill:L})]}))}else C.push(new i.TableRow({cantSplit:!0,children:P.cells.map((ot,V)=>E(F(ot,{size:18,color:j,sub:O,align:b.cols[V]&&b.cols[V].align==="r"?i.AlignmentType.RIGHT:void 0}),x[V]||Math.round(h/Math.max(1,P.cells.length)),{fill:L}))}))}),k.push(new i.Table({width:{size:h,type:i.WidthType.DXA},columnWidths:x,rows:C})),k.push(y([],{after:60}))}else if(b.t==="choices")b.items.forEach(x=>{const C=x.answer,P=[g(x.label+":   ",{bold:!0})];x.options.length?x.options.forEach(L=>P.push(g((C===L?"☑ ":"☐ ")+L+"    "))):P.push(g(C||"______________________________")),k.push(y(P,{after:140}))});else if(b.t==="sig"){const x=h/2,C=P=>[y([g(P.who,{font:"Georgia",bold:!0,color:p,size:21})],{after:200}),...[["Name",P.name],["Designation",P.role],["Signature",""],["Date",""]].map(([L,j])=>y([g(L+":  ",{size:19,color:n}),g(j||"",{size:20})],{after:200,border:{bottom:{style:i.BorderStyle.SINGLE,size:4,color:m,space:2}}}))];k.push(new i.Table({width:{size:h,type:i.WidthType.DXA},columnWidths:[x,x],rows:[new i.TableRow({cantSplit:!0,children:[E(C(b.left),x,{borders:w}),E(C(b.right),x,{borders:w})]})]})),o.foot&&k.push(y([g(o.foot,{size:16,color:n})],{before:360}))}});const X=[{reference:"bul",levels:[{level:0,format:i.LevelFormat.BULLET,text:"•",alignment:i.AlignmentType.LEFT,style:{paragraph:{indent:{left:480,hanging:280}},run:{color:u}}}]}];for(let b=1;b<=40;b++)X.push({reference:"num"+b,levels:[{level:0,format:i.LevelFormat.DECIMAL,text:"%1.",alignment:i.AlignmentType.LEFT,style:{paragraph:{indent:{left:480,hanging:320}},run:{color:p,bold:!0}}}]});const Y=new i.Document({creator:o.brand,title:o.title,styles:{default:{document:{run:{font:"Arial",size:20,color:c}}},paragraphStyles:[{id:"Heading1",name:"Heading 1",basedOn:"Normal",next:"Normal",quickFormat:!0,run:{font:"Georgia",size:28,bold:!0,color:p},paragraph:{outlineLevel:0}}]},numbering:{config:X},sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1300,bottom:1200,left:1440,right:1440}},titlePage:!0},headers:{first:new i.Header({children:[y([])]}),default:new i.Header({children:[y([g(o.brand,{font:"Georgia",size:16,bold:!0,color:u}),g("   "+o.title,{size:16,color:n})],{after:0})]})},footers:{first:new i.Footer({children:[y([])]}),default:new i.Footer({children:[new i.Paragraph({alignment:i.AlignmentType.RIGHT,children:[g((o.ref||"")+"   Page ",{size:15,color:n}),new i.TextRun({children:[i.PageNumber.CURRENT],size:15,color:n,font:"Arial"})]})]})},children:k}]}),Q=await i.Packer.toBlob(Y),st=`${s.clientShort||s.client||"Client"} - ${s.title||"Proposal"}.docx`.replace(/[\\/:*?"<>|]+/g,"_"),H=document.createElement("a");H.href=URL.createObjectURL(Q),H.download=st,document.body.append(H),H.click(),setTimeout(()=>{URL.revokeObjectURL(H.href),H.remove()},600)}catch(i){alert("Word document export error: "+i.message)}finally{t.disabled=!1,t.textContent=r}}async function tt(s,e,t,a={}){const r=t.textContent;t.disabled=!0,t.textContent="Generating PDF…";const i=document.createElement("div");i.id="ci360-pdf-export-overlay",i.style.cssText="position:fixed;inset:0;background:rgba(15,23,42,0.92);backdrop-filter:blur(6px);z-index:9999999;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;",i.innerHTML=`
    <div style="background:#0F2A4A;border:1px solid #B8893A;border-radius:12px;padding:24px 36px;color:#fff;text-align:center;box-shadow:0 12px 48px rgba(0,0,0,0.6);max-width:480px;">
      <div style="font-size:32px;margin-bottom:8px;">📄</div>
      <div style="font-size:17px;font-weight:700;color:#D4A657;">Rendering High-Resolution Proposal PDF…</div>
      <div class="pdf-progress-text" style="font-size:13px;color:#AEBBCD;margin-top:6px;line-height:1.5;">Preparing exact page-by-page layout…</div>
    </div>
  `,document.body.appendChild(i);const o=document.createElement("div");o.id="ci360-pdf-render-stage",o.setAttribute("data-theme","light"),o.style.cssText="position:fixed;top:0;left:0;width:794px;margin:0;padding:0;background:#ffffff;box-sizing:border-box;z-index:-1000;pointer-events:none;";try{const[p,u]=await Promise.all([pt(lt.html2canvas,"html2canvas"),pt(lt.jspdf,"jspdf")]),{jsPDF:c}=u||window.jspdf,n=G(s,e,a),m=nt(n,!0);o.innerHTML=`
      <style>
        * { box-sizing: border-box !important; }
        #ci360-pdf-render-stage, .paper, .paper.print {
          background: transparent !important;
          color: #1C2430 !important;
          font-family: Arial, Helvetica, sans-serif !important;
          width: 794px !important;
          min-width: 794px !important;
          max-width: 794px !important;
          margin: 0 !important;
          padding: 0 !important;
          box-shadow: none !important;
        }
        .proposal-page {
          width: 794px !important;
          min-width: 794px !important;
          max-width: 794px !important;
          height: 1122px !important;
          min-height: 1122px !important;
          max-height: 1122px !important;
          box-sizing: border-box !important;
          margin: 0 !important;
          padding: 30px 44px 28px !important;
          box-shadow: none !important;
          border-radius: 0 !important;
          overflow: hidden !important;
          page-break-after: always !important;
          break-after: page !important;
          position: relative !important;
          display: flex !important;
          flex-direction: column !important;
          justify-content: space-between !important;
        }
        .proposal-page:last-child {
          page-break-after: auto !important;
          break-after: auto !important;
        }
        .proposal-page.cover-page {
          background: #0F2A4A !important;
          color: #FFFFFF !important;
          padding: 56px 48px !important;
          justify-content: flex-start !important;
        }
        .proposal-page.cover-page .cv-foot {
          margin-top: auto !important;
          padding-top: 18px !important;
          border-top: 1px solid rgba(255, 255, 255, 0.15) !important;
          font-size: 11px !important;
          color: #AEBBCD !important;
          text-align: center !important;
        }
        .proposal-page.content-page {
          background: #FFFFFF !important;
          color: #1C2430 !important;
        }
        .page-sheet-badge {
          display: none !important;
        }
        .page-header {
          display: flex !important;
          justify-content: flex-end !important;
          align-items: center !important;
          padding-bottom: 4px !important;
          border-bottom: none !important;
          margin-bottom: 8px !important;
          flex-shrink: 0 !important;
        }
        .page-header .ph-right-only {
          font-family: Arial, Helvetica, sans-serif !important;
          font-size: 10px !important;
          font-weight: 700 !important;
          color: #0066CC !important;
          text-transform: uppercase !important;
          letter-spacing: 0.5px !important;
          white-space: nowrap !important;
          line-height: 1.2 !important;
        }
        .page-content {
          flex: 1 !important;
          display: flex !important;
          flex-direction: column !important;
          overflow: hidden !important;
        }
        .page-footer {
          display: flex !important;
          justify-content: space-between !important;
          align-items: center !important;
          padding-top: 8px !important;
          border-top: 1px solid #CBD5E1 !important;
          margin-top: auto !important;
          font-size: 10px !important;
          color: #64748B !important;
          flex-shrink: 0 !important;
          line-height: 1.2 !important;
        }
        .page-footer .pf-left {
          color: #64748B !important;
          font-size: 10px !important;
          font-weight: 500 !important;
          letter-spacing: 0.3px !important;
          white-space: nowrap !important;
        }
        .page-footer .pf-right {
          color: #64748B !important;
          font-size: 10px !important;
          font-weight: 600 !important;
          letter-spacing: 0.3px !important;
          white-space: nowrap !important;
        }
        .paper .cv-logo {
          margin-bottom: 16px !important;
          line-height: 0 !important;
        }
        .paper .cv-logo img {
          width: 68px !important;
          height: auto !important;
          max-height: 68px !important;
          display: block !important;
          object-fit: contain !important;
        }
        .paper .cv-brand { color: #D4A657 !important; font-family: Georgia, serif !important; font-weight: 700 !important; font-size: 20px !important; }
        .paper .cv-kicker { color: #AEBBCD !important; font-size: 13px !important; margin-top: 4px !important; text-transform: uppercase !important; letter-spacing: 0.5px !important; }
        .paper .cover h1 { color: #FFFFFF !important; font-family: Georgia, serif !important; font-size: 34px !important; margin: 16px 0 12px !important; line-height: 1.25 !important; max-width: 100% !important; }
        .paper .cv-sub { color: #D9E1EC !important; font-family: Georgia, serif !important; font-style: italic !important; font-size: 16px !important; margin: 0 0 20px !important; max-width: 100% !important; }
        .paper .cv-rule { background: #B8893A !important; height: 2px !important; margin-bottom: 24px !important; }
        .paper .cv-meta dt { color: #C9A35E !important; font-weight: 700 !important; font-size: 13.5px !important; }
        .paper .cv-meta dd { color: #FFFFFF !important; font-size: 13.5px !important; }
        .paper .html2pdf__page-break, .paper .pb { break-before: page !important; page-break-before: always !important; height: 1px !important; line-height: 1px !important; display: block !important; margin: 0 !important; padding: 0 !important; }
        .paper .body {
          background: #FFFFFF !important;
          color: #1C2430 !important;
          width: 794px !important;
          min-width: 794px !important;
          max-width: 794px !important;
          box-sizing: border-box !important;
          padding: 40px 44px 44px !important;
        }
        .paper .pdf-section {
          break-inside: auto !important;
          page-break-inside: auto !important;
          margin-bottom: 18px !important;
          display: block !important;
        }
        .paper .pdf-table-wrap {
          break-inside: auto !important;
          page-break-inside: auto !important;
          margin: 6px 0 12px !important;
          display: block !important;
        }
        .paper h2 { color: #002D72 !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 16.5px !important; line-height: 1.35 !important; display: block !important; border-bottom: 2px solid #00A3E0 !important; margin: 18px 0 10px !important; padding-bottom: 4px !important; }
        .paper h2 .n { display: none !important; }
        .paper .choices p { margin-bottom: 12px !important; color: #1F2937 !important; font-size: 12.5px !important; line-height: 1.55 !important; }
        .paper .blank { display: inline-block !important; min-width: 280px !important; border-bottom: 1.5px solid #64748B !important; color: #1F2937 !important; margin-left: 8px !important; vertical-align: baseline !important; height: 14px !important; }
        .paper h3 { color: #002D72 !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 13.5px !important; margin: 12px 0 6px !important; font-weight: 700 !important; break-after: avoid !important; page-break-after: avoid !important; }
        .paper p { color: #1F2937 !important; font-size: 12.5px !important; line-height: 1.55 !important; margin: 0 0 8px !important; max-width: 100% !important; }
        .paper ul, .paper ol { color: #1F2937 !important; margin: 0 0 10px !important; padding-left: 20px !important; }
        .paper li { color: #1F2937 !important; font-size: 12.5px !important; line-height: 1.55 !important; margin-bottom: 4px !important; }
        .paper li::marker { color: #00A3E0 !important; }
        .paper ol li::marker { color: #0052CC !important; font-weight: 700 !important; }
        .paper strong, .paper b { color: #0F172A !important; font-weight: 700 !important; }
        .paper table {
          width: 100% !important;
          min-width: 100% !important;
          max-width: 100% !important;
          table-layout: fixed !important;
          border-collapse: collapse !important;
          font-size: 12px !important;
          margin: 6px 0 12px !important;
          background: #FFFFFF !important;
          color: #1F2937 !important;
          break-inside: auto !important;
          page-break-inside: auto !important;
        }
        .paper thead {
          display: table-header-group !important;
          background: #FFFFFF !important;
          width: 100% !important;
        }
        .paper tbody { background: #FFFFFF !important; width: 100% !important; }
        .paper tbody tr {
          background: #FFFFFF !important;
          width: 100% !important;
          break-inside: avoid !important;
          page-break-inside: avoid !important;
        }
        .paper th, .paper td {
          border: 1px solid #E2E8F0 !important;
          padding: 8px 10px !important;
          color: #1F2937 !important;
          background: #FFFFFF !important;
          vertical-align: top !important;
          text-align: left !important;
          box-sizing: border-box !important;
          word-break: break-word !important;
        }
        .paper .r { text-align: right !important; white-space: nowrap !important; }
        .paper table.pt thead th { background: #001F60 !important; color: #FFFFFF !important; border: 1px solid #001F60 !important; font-weight: 700 !important; font-size: 12px !important; }
        .paper table.pt thead th * { color: #FFFFFF !important; }
        .paper table.kv th { background: #F1F5F9 !important; color: #002D72 !important; font-weight: 700 !important; border: 1px solid #E2E8F0 !important; width: 28% !important; }
        .paper table.kv td { background: #FFFFFF !important; color: #1F2937 !important; border: 1px solid #E2E8F0 !important; }
        .paper tr.alt td { background: #F8FAFC !important; color: #1F2937 !important; }
        .paper tr.sum td { background: #F8FAFC !important; color: #002D72 !important; font-weight: 700 !important; border-top: 1.5px solid #002D72 !important; }
        .paper tr.sum td * { color: #002D72 !important; font-weight: 700 !important; }
        .paper tr.hl td { background: #F0F9FF !important; color: #002D72 !important; font-size: 12.5px !important; }
        .paper tr.hl td * { color: #002D72 !important; }
        .paper tr.group td { background: #E2E8F0 !important; color: #002D72 !important; font-weight: 700 !important; }
        .paper tr.group td * { color: #002D72 !important; font-weight: 700 !important; }
        .paper tr.sub td { background: #FFFFFF !important; color: #64748B !important; font-style: italic !important; border-top: 0 !important; }
        .paper tr.sub td * { color: #64748B !important; }
        .paper tr.grand td { background: #001F60 !important; color: #FFFFFF !important; font-weight: 700 !important; font-size: 13px !important; border: 1px solid #001F60 !important; }
        .paper tr.grand td * { color: #FFFFFF !important; }
        .paper td p, .paper td ul, .paper td ol, .paper td li, .paper td div, .paper td span { background: transparent !important; }
        .paper td p { color: #1F2937 !important; margin: 0 0 3px !important; }
        .paper td ul, .paper td ol { color: #1F2937 !important; margin: 0 0 4px !important; padding-left: 16px !important; }
        .paper td li { color: #1F2937 !important; margin-bottom: 2px !important; }
        .paper td li::marker { color: #00A3E0 !important; }
        .paper tr.grand .desc { color: #E2E8F0 !important; }
        .paper .desc { color: #475569 !important; font-size: 11px !important; margin-top: 2px !important; }
        .paper .pnote { color: #475569 !important; font-style: italic !important; font-size: 12px !important; }
        .paper .approved-stamp { border: 1.5px solid #10B981 !important; background: #ECFDF5 !important; color: #065F46 !important; font-weight: 700 !important; padding: 8px 14px !important; border-radius: 6px !important; display: inline-flex !important; margin: 10px 0 !important; font-size: 12.5px !important; }
        .paper .approved-stamp.admin-stamp { display: none !important; }
        .proposal-contact-card { background: #F0F9FF !important; border: 1px solid #BAE6FD !important; border-radius: 4px !important; padding: 12px 16px !important; margin-top: 8px !important; margin-bottom: 10px !important; box-sizing: border-box !important; }
        .proposal-contact-card .pc-name { font-size: 14px !important; font-weight: 700 !important; color: #002D72 !important; margin-bottom: 2px !important; }
        .proposal-contact-card .pc-role { font-size: 12px !important; color: #475569 !important; font-style: italic !important; margin-bottom: 4px !important; }
        .proposal-contact-card .pc-line { font-size: 12px !important; color: #1F2937 !important; margin-bottom: 2px !important; }
        .proposal-web-link { text-align: center !important; margin: 14px 0 6px !important; font-size: 12px !important; font-weight: 600 !important; }
        .proposal-web-link a { color: #0066CC !important; text-decoration: none !important; }
        .paper .sig { display: grid !important; grid-template-columns: 1fr 1fr !important; gap: 32px !important; margin-top: 18px !important; width: 100% !important; }
        .paper .sig .who { color: #002D72 !important; font-family: Arial, Helvetica, sans-serif !important; font-weight: 700 !important; margin-bottom: 12px !important; font-size: 13.5px !important; }
        .paper .sig .ln { border-bottom: 1px solid #CBD5E1 !important; color: #1F2937 !important; padding: 8px 0 4px !important; font-size: 12px !important; }
        .paper .sig .ln span { color: #64748B !important; }
        .paper .foot { color: #64748B !important; font-size: 10px !important; margin-top: 20px !important; padding-top: 8px !important; border-top: 1px solid #E2E8F0 !important; text-align: center !important; }
      </style>
      ${m}
    `,document.body.appendChild(o),await new Promise(w=>setTimeout(w,400));const d=Array.from(o.querySelectorAll(".proposal-page")),f=d.length,h=`${s.clientShort||s.client||"Client"} - ${s.title||"Proposal"}.pdf`.replace(/[\\/:*?"<>|]+/g,"_"),v=new c({unit:"mm",format:"a4",orientation:"portrait"});for(let w=0;w<f;w++){w>0&&v.addPage("a4","portrait");const A=d[w],D=A.classList.contains("cover-page"),g=i.querySelector(".pdf-progress-text");g&&(g.textContent=`Rendering page ${w+1} of ${f}…`);const T=(await p(A,{scale:2,useCORS:!0,logging:!1,backgroundColor:"#FFFFFF",scrollY:0,scrollX:0,width:794,height:1122,windowWidth:794})).toDataURL("image/jpeg",.98);v.addImage(T,"JPEG",0,0,210,297,void 0,"FAST")}v.save(h),M(`PDF downloaded successfully (${f} pages)! 📄`)}catch(p){alert("PDF export error: "+p.message)}finally{o.remove(),i.remove(),t.disabled=!1,t.textContent=r}}function Tt(s,e,t={}){const a=G(s,e,t),r=nt(a,!0),i=window.open("","_blank","width=950,height=1050");if(!i){alert("Please allow popups to open the print dialog.");return}i.document.write(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${l(s.client||"Client")} - ${l(s.title||"Proposal")}</title>
      <link rel="stylesheet" href="/src/css/style.css">
      <style>
        @page { size: A4 portrait; margin: 0; }
        body { margin: 0; padding: 0; background: #FFFFFF; font-family: Arial, Helvetica, sans-serif; }
        .paper { width: 100% !important; max-width: none !important; margin: 0 !important; box-shadow: none !important; background: transparent !important; }
        .proposal-page { width: 100% !important; min-height: 100vh !important; height: 100vh !important; page-break-after: always !important; break-after: page !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; box-shadow: none !important; margin: 0 !important; }
        .page-sheet-badge { display: none !important; }
        @media print {
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
        }
      </style>
    </head>
    <body>
      ${r}
      <script>
        window.onload = function() {
          setTimeout(function() {
            window.focus();
            window.print();
          }, 350);
        };
      <\/script>
    </body>
    </html>
  `),i.document.close()}class Et{constructor(e,t={}){this.container=e,this.options=t,this.currentUser=t.currentUser||ct()||{},this.userRole=t.userRole||this.currentUser.role||"employee",this.isAdmin=this.userRole==="admin"||this.userRole==="superadmin"||this.currentUser.role==="admin"||this.currentUser.role==="superadmin",this.proposals=[],this.rateDoc=null,this.pinStatus={isConfigured:!1,defaultPinHint:null},this.personnel=[],this.clients=[],this.currentView="list",this.activeStep="brief",this.activeProposal=null,this.searchTerm="",this.statusFilter="all",this.briefTab="paste",this.saving=!1,this.saveTimeout=null}async loadClients(){try{this.clients=await _("/clients")||[]}catch{this.clients=this.clients||[]}return this.clients}async init(){this.container.innerHTML='<div class="card" style="padding:40px;text-align:center"><div class="loading">Loading Proposal Studio…</div></div>';try{const[e,t,a,r,i]=await Promise.all([_("/proposals"),_("/proposals/ratecard"),_("/proposals/pin/status"),_("/personnel").catch(()=>[]),_("/clients").catch(()=>[])]);this.proposals=e||[],this.rateDoc=t,this.pinStatus=a||{isConfigured:!1,defaultPinHint:null},this.personnel=r||[],this.clients=i||[],this.render()}catch(e){this.container.innerHTML=`
        <div class="empty">
          <h3>Failed to load Proposal Studio</h3>
          <p class="muted">${l(e.message)}</p>
          <button class="btn primary" id="retry-ps-btn">Retry</button>
        </div>`;const t=this.container.querySelector("#retry-ps-btn");t&&(t.onclick=()=>this.init())}}render(){this.container.innerHTML=`
      <div class="ps-wrapper">
        <!-- Top Sub-Navigation Header -->
        <div class="ps-header">
          <div style="display:flex;align-items:center;gap:16px;">
            <div class="ci360-hero-icon">📜</div>
            <div class="ps-title-block">
              <div style="display:flex;align-items:center;gap:10px;">
                <h2 style="margin:0;font-size:22px;font-weight:800;color:var(--text-1);">Proposal Studio</h2>
                <span class="ps-badge-gold">CI360 Studio</span>
                <span class="badge green" title="Admin Approval PIN is secured and active">🔐 PIN Protected</span>
              </div>
              <p class="muted small" style="margin:4px 0 0;">Branded proposal generation, comprehensive rate card pricing, and secure Admin PIN authorization audit trail.</p>
            </div>
          </div>

          <div class="ps-subnav">
            <button class="ps-nav-btn ${this.currentView==="list"?"active":""}" data-ps-view="list">📁 Proposals (${this.proposals.length})</button>
            <button class="ps-nav-btn ${this.currentView==="ratecard"?"active":""}" data-ps-view="ratecard">🏷️ Rate Card & Packages</button>
            ${this.isAdmin?`
              <button class="ps-nav-btn ${this.currentView==="audit"?"active":""}" data-ps-view="audit">🛡️ Admin PIN Audit Trail</button>
              <button class="ps-nav-btn ${this.currentView==="settings"?"active":""}" data-ps-view="settings">⚙️ Settings & PIN</button>
            `:""}
            <button class="btn gold" id="ps-btn-new-proposal">✨ New Proposal</button>
          </div>
        </div>

        <!-- Main View Area -->
        <div id="ps-view-content" class="ps-content-body"></div>
      </div>
    `,this.container.querySelectorAll("[data-ps-view]").forEach(a=>{a.onclick=()=>{this.currentView=a.dataset.psView,this.render()}});const e=this.container.querySelector("#ps-btn-new-proposal");e&&(e.onclick=()=>this.createNewProposal());const t=this.container.querySelector("#ps-view-content");this.currentView==="list"?this.renderProposalList(t):this.currentView==="editor"?this.renderProposalEditor(t):this.currentView==="ratecard"?this.renderRateCardView(t):this.currentView==="audit"?this.renderAuditTrailView(t):this.currentView==="settings"&&this.renderSettingsView(t)}renderProposalList(e){let t=[...this.proposals];if(!this.isAdmin){const n=(this.currentUser?.name||"").toLowerCase().trim(),m=String(this.currentUser?._id||this.currentUser?.id||"");t=t.filter(d=>{const f=Array.isArray(d.team)&&d.team.some(w=>w.name&&n&&w.name.toLowerCase().includes(n)||w.memberId&&m&&(w.memberId===m||w.memberId==="emp_"+m)),h=Array.isArray(d.escalation)&&d.escalation.some(w=>w.name&&n&&w.name.toLowerCase().includes(n)),v=d.createdBy&&(typeof d.createdBy=="object"&&String(d.createdBy._id||d.createdBy.id)===m||String(d.createdBy)===m||d.createdBy.email&&this.currentUser?.email&&d.createdBy.email.toLowerCase()===this.currentUser.email.toLowerCase());return f||h||v})}const a=t;if(this.statusFilter!=="all"&&(t=t.filter(n=>n.status===this.statusFilter)),this.searchTerm.trim()){const n=this.searchTerm.trim().toLowerCase();t=t.filter(m=>(m.client||"").toLowerCase().includes(n)||(m.title||"").toLowerCase().includes(n)||(m.ref||"").toLowerCase().includes(n))}const r=a.filter(n=>n.status==="pending").length,i=a.filter(n=>n.status==="approved"||n.status==="with_client"||n.status==="won").length,o=a.reduce((n,m)=>n+it(m).contract,0);e.innerHTML=`
      <!-- Stats Overview Banner -->
      <div class="grid grid-4" style="margin-bottom:20px;">
        <div class="card kpi">
          <div class="label">${this.isAdmin?"Total Proposals":"My Assigned Proposals"}</div>
          <div class="value">${a.length}</div>
          <div class="sub">${this.isAdmin?"Active scope documents":"Role of engagement or escalation"}</div>
        </div>
        <div class="card kpi">
          <div class="label">Awaiting Admin PIN</div>
          <div class="value" style="color:${r>0?"var(--amber-500)":"var(--text-1)"}">${r}</div>
          <div class="sub">Needs internal authorization</div>
        </div>
        <div class="card kpi">
          <div class="label">PIN Approved / Live</div>
          <div class="value" style="color:var(--green-500)">${i}</div>
          <div class="sub">Verified & signed off</div>
        </div>
        <div class="card kpi">
          <div class="label">Pipeline Value</div>
          <div class="value" style="color:var(--brand-600)">${mt(o)}</div>
          <div class="sub">Aggregate contract volume</div>
        </div>
      </div>

      <!-- Filters & Search Toolbar -->
      <div class="card" style="padding:14px 18px;margin-bottom:18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
        <div style="display:flex;align-items:center;gap:10px;flex:1;max-width:440px;">
          <input type="text" class="input" id="ps-search" placeholder="Search by client, title or reference..." value="${l(this.searchTerm)}">
        </div>

        <div style="display:flex;align-items:center;gap:10px;">
          <span class="muted small">Status:</span>
          <select class="input" id="ps-status-filter" style="width:190px;">
            <option value="all" ${this.statusFilter==="all"?"selected":""}>All Statuses</option>
            <option value="draft" ${this.statusFilter==="draft"?"selected":""}>Draft</option>
            <option value="pending" ${this.statusFilter==="pending"?"selected":""}>⏳ Awaiting Approval</option>
            <option value="approved" ${this.statusFilter==="approved"?"selected":""}>🔐 Approved with PIN</option>
            <option value="with_client" ${this.statusFilter==="with_client"?"selected":""}>📤 With Client</option>
            <option value="won" ${this.statusFilter==="won"?"selected":""}>🎉 Client Approved</option>
            <option value="changes" ${this.statusFilter==="changes"?"selected":""}>⚠️ Changes Requested</option>
            <option value="returned" ${this.statusFilter==="returned"?"selected":""}>↩️ Returned</option>
          </select>
        </div>
      </div>

      <!-- Proposals Table -->
      <div class="card" style="padding:0;overflow:hidden;">
        <div class="scroll">
          <table class="table" style="width:100%;margin:0;">
            <thead>
              <tr style="background:var(--bg-elevated);">
                <th style="padding:12px 16px;">Reference & Proposal</th>
                <th style="padding:12px 16px;">Client Organisation</th>
                <th style="padding:12px 16px;">Date & Term</th>
                <th style="padding:12px 16px;text-align:right;">Contract Value</th>
                <th style="padding:12px 16px;text-align:center;">Internal Approval Status</th>
                <th style="padding:12px 16px;text-align:right;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${t.length===0?`
                <tr>
                  <td colspan="6" style="padding:48px;text-align:center;">
                    <div class="empty">
                      <div style="font-size:36px;margin-bottom:10px;">📜</div>
                      <h3 style="margin:0 0 6px 0;">No proposals found</h3>
                      <p class="muted small">Create your first client proposal or clear your search filters.</p>
                      <button class="btn gold" id="ps-empty-new-btn" style="margin-top:12px;">Create Proposal</button>
                    </div>
                  </td>
                </tr>
              `:t.map(n=>{const m=it(n),d=this.renderStatusBadge(n),f=n.approval&&n.approval.decision==="approved"&&n.approval.pinVerified;return`
                  <tr style="cursor:pointer;" class="ps-row-hover" data-open-proposal="${l(n._id)}">
                    <td style="padding:14px 16px;">
                      <div style="font-weight:700;color:var(--text-1);font-size:14.5px;">${l(n.title||"Untitled Proposal")}</div>
                      <div class="muted small" style="font-family:var(--font-mono);">${l(n.ref)}${n.createdBy&&n.createdBy.name?` · <span style="color:var(--text-3);">By ${l(n.createdBy.name)}</span>`:""}</div>
                    </td>
                    <td style="padding:14px 16px;">
                      <div style="font-weight:600;color:var(--text-1);">${l(n.client)}</div>
                      <div class="muted small">${l(n.contact?n.contact+(n.contactRole?` (${n.contactRole})`:""):"—")}</div>
                    </td>
                    <td style="padding:14px 16px;">
                      <div>${et(n.date)}</div>
                      <div class="muted small">${n.term?`${n.term} months retainer`:"One-time project"}</div>
                    </td>
                    <td style="padding:14px 16px;text-align:right;font-variant-numeric:tabular-nums;font-weight:700;color:var(--text-1);">
                      ${q(m.contract,n.currency)}
                      ${m.mon.has?`<div class="muted small" style="font-weight:400;">${q(m.mon.net,n.currency)}/mo</div>`:""}
                    </td>
                    <td style="padding:14px 16px;text-align:center;">
                      ${d}
                      ${f?'<div class="small" style="color:var(--green-600);font-size:11px;margin-top:2px;">🔐 PIN Verified</div>':""}
                    </td>
                    <td style="padding:14px 16px;text-align:right;" onclick="event.stopPropagation();">
                      <div style="display:inline-flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end;">
                        <button class="btn small" data-edit-p="${l(n._id)}" title="Edit proposal">✏️ Edit</button>
                        <button class="btn small" data-list-pdf="${l(n._id)}" title="Download PDF document directly">📄 PDF</button>
                        <button class="btn small" data-list-word="${l(n._id)}" title="Download Word (.docx) document directly">📝 Word</button>
                        ${n.shareId?`
                          <button class="btn small ghost" data-list-share="${l(n.shareId)}" title="Copy direct client review link">🔗 Link</button>
                        `:""}
                        ${this.isAdmin?`
                          ${n.status==="pending"||!f?`
                            <button class="btn small gold" data-quick-pin="${l(n._id)}" title="Approve with Admin PIN">🔐 Approve</button>
                          `:""}
                        `:`
                          ${n.status==="draft"?`
                            <button class="btn small gold" data-quick-submit="${l(n._id)}" title="Submit for Admin Approval">📤 Submit</button>
                          `:""}
                        `}
                        ${(n.status==="approved"||f)&&n.status!=="won"?`
                          <button class="btn small primary" data-send-client="${l(n._id)}" title="Send authorized proposal to client">
                            📤 ${n.status==="with_client"?"Re-send":"Send to Client"}
                          </button>
                        `:""}
                        <button class="btn small ghost text-red" data-delete-p="${l(n._id)}" title="Delete proposal">🗑️</button>
                      </div>
                    </td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;const p=e.querySelector("#ps-search");p&&(p.oninput=n=>{this.searchTerm=n.target.value,this.renderProposalList(e)});const u=e.querySelector("#ps-status-filter");u&&(u.onchange=n=>{this.statusFilter=n.target.value,this.renderProposalList(e)});const c=e.querySelector("#ps-empty-new-btn");c&&(c.onclick=()=>this.createNewProposal()),e.querySelectorAll("[data-open-proposal]").forEach(n=>{n.onclick=()=>{const m=n.dataset.openProposal;this.openProposal(m)}}),e.querySelectorAll("[data-edit-p]").forEach(n=>{n.onclick=m=>{m.stopPropagation(),this.openProposal(n.dataset.editP)}}),e.querySelectorAll("[data-list-pdf]").forEach(n=>{n.onclick=async m=>{m.stopPropagation();const d=this.proposals.find(f=>f._id===n.dataset.listPdf);d&&await tt(d,this.rateDoc?.settings,n)}}),e.querySelectorAll("[data-list-word]").forEach(n=>{n.onclick=async m=>{m.stopPropagation();const d=this.proposals.find(f=>f._id===n.dataset.listWord);d&&await Z(d,this.rateDoc?.settings,n)}}),e.querySelectorAll("[data-list-share]").forEach(n=>{n.onclick=m=>{m.stopPropagation();const d=`${window.location.origin}/proposal?p=${n.dataset.listShare}`;navigator.clipboard.writeText(d).then(()=>{M("Direct client proposal link copied! 📋")}).catch(()=>{prompt("Copy client link:",d)})}}),e.querySelectorAll("[data-quick-pin]").forEach(n=>{n.onclick=m=>{m.stopPropagation();const d=this.proposals.find(f=>f._id===n.dataset.quickPin);d&&this.showAdminPinModal(d,"Approved with Admin PIN",()=>this.init())}}),e.querySelectorAll("[data-quick-submit]").forEach(n=>{n.onclick=async m=>{m.stopPropagation();const d=n.dataset.quickSubmit;try{n.disabled=!0,n.textContent="Submitting…",await B(`/proposals/${d}/request-approval`,{note:`Submitted by ${this.currentUser.name||"employee"}`}),M("Proposal submitted to Admin for approval! ⏳");const f=await _("/proposals");this.proposals=f||[],this.renderProposalList(e)}catch(f){alert(f.message),n.disabled=!1,n.textContent="📤 Submit"}}}),e.querySelectorAll("[data-delete-p]").forEach(n=>{n.onclick=async m=>{m.stopPropagation();const d=n.dataset.deleteP,f=this.proposals.find(v=>v._id===d),h=f?.title||f?.ref||"this proposal";if(confirm(`Are you sure you want to permanently delete proposal "${h}"?`))try{n.disabled=!0,n.textContent="…",await ut(`/proposals/${d}`),M("Proposal deleted successfully"),this.proposals=this.proposals.filter(v=>v._id!==d),this.renderProposalList(e)}catch(v){alert("Failed to delete proposal: "+v.message),n.disabled=!1,n.textContent="🗑️"}}}),e.querySelectorAll("[data-send-client]").forEach(n=>{n.onclick=async m=>{m.stopPropagation();const d=n.dataset.sendClient,f=this.proposals.find(h=>String(h._id)===String(d));f&&await this.showSendToClientModal(f,()=>{this.init()})}})}renderStatusBadge(e){const t=e.status||"draft";return t==="approved"?'<span class="badge green">🔐 Approved Internally</span>':t==="pending"?'<span class="badge amber">⏳ Awaiting Approval</span>':t==="with_client"?'<span class="badge blue">📤 With Client</span>':t==="won"?'<span class="badge green" style="font-weight:700;">🎉 Client Approved</span>':t==="changes"?'<span class="badge red">⚠️ Changes Requested</span>':t==="returned"?'<span class="badge red">↩️ Returned</span>':'<span class="badge gray">Draft</span>'}async createNewProposal(){const e=new Date,t=e.getFullYear(),a=Math.floor(100+Math.random()*900),r=this.rateDoc&&this.rateDoc.settings||{};this.activeProposal={ref:`CI360/PR/${t}/${a}`,title:"Digital Marketing & Content Strategy Proposal",subtitle:"Comprehensive Strategy, Creative Production & Growth Execution",kicker:"Proposal for sign-off",oneLine:"Integrated marketing, creative content production, and managed digital visibility.",client:"Client",clientShort:"Client",contact:"",contactRole:"",industry:"",location:"India",currency:"INR",date:e.toISOString().slice(0,10),validity:30,brief:"",briefForm:{},briefFiles:[],services:[],tone:"Confident and consultative",sections:[{id:R(),title:"1. Understanding of the Brief",body:"We understand that your primary growth focus is building consistent brand presence, driving quality lead engagement, and scaling commercial outreach across digital platforms with high-caliber creative execution."},{id:R(),title:"2. Strategic Approach",body:`- Insight First, Story Always: Every deliverable is anchored in data, competitive analysis, and audience intent.
- Integrated Workflow: Unified management across design, copywriting, video, SEO, and performance tracking.
- Clear Governance: Regular weekly status updates and comprehensive monthly review calls.`},{id:R(),title:"3. Onboarding & First 30 Days",body:`- Days 1–7: Handover, admin access setup, brand asset audit, and team introduction.
- Days 8–15: Finalization of content calendar, tone guidelines, and campaign messaging framework.
- Days 16–30: Full publishing cadence, live monitoring, and delivery of month-one performance report.`},{id:R(),title:"4. Why CI360 Degrees",body:"With over 25+ years of strategic leadership (founded in 2017) and 60+ global mandates, CI360 Degrees pairs senior-level marketing counsel with responsive, AI-enabled production agility."}],heads:[],onRequest:[{id:R(),item:"Video Shoot Day (Director + Crew)",how:"On-location production day with lighting and sound",price:"₹45,000 per day"},{id:R(),item:"Custom Corporate Website (12 pages)",how:"WordPress/Elementor responsive website with SEO setup",price:"₹1,00,000 one-time"}],exclusions:"Paid media ad spend, external celebrity talent fees, venue/travel expenses outside city, and government filing fees.",term:6,termDisc:5,discount:0,gst:18,pricingView:"heads",retainerPay:"m-adv",retainerCustom:"",projectPay:"5050",milestones:[{pct:50,label:"Advance on signing"},{pct:50,label:"On final delivery and launch"}],retainerIncl:["A dedicated account lead and named team","A monthly content calendar, shared for approval before the month begins","A monthly performance report by the 5th working day, with a review call","A quarterly strategy review and plan reset","Replies to comments and messages within 1 business day","Two revision rounds on every deliverable","Use of CI360’s design, scheduling and AI tool stack at no extra cost"],team:[...this.currentUser?.name&&!this.isAdmin?[{id:R(),memberId:this.currentUser._id?"emp_"+this.currentUser._id:"",name:this.currentUser.name,role:"Engagement Lead",resp:"Project lead and primary client engagement liaison"}]:[],...(r.team||[]).slice(0,4).filter(o=>!this.currentUser?.name||o.name.toLowerCase()!==this.currentUser.name.toLowerCase()).map(o=>({id:R(),memberId:o.id,name:o.name,role:o.engRole||o.role,resp:o.resp||""}))],clientTeam:"Point of Contact for Approvals: TBD on signing",cadence:`**How we work together**
- Weekly 30-minute status call with the client’s designated point of contact.
- Shared tracker for requests, deliverables, and revisions.
- Monthly performance report by the 5th working day followed by an executive review call.
- Quarterly strategy review to reset targets and priorities.`,escalation:[{name:"Mansi Bagdai",role:"Strategy & Growth Lead, Account Lead",when:"Day-to-day operational matters not resolved within 1 working day"},{name:"Urna Banerji",role:"COO",when:"Delivery, quality, or timeline concerns not resolved within 2 working days"},{name:"Pramit Ghosh",role:"Founder & CEO",when:"Commercial or strategic relationship matters, or anything unresolved at Level 2"}],terms:(r.termsLib||[]).map(o=>({...o,on:o.tag==="general"})),clientNeeds:["A signed copy of this proposal, and purchase order if required by client policies.","Official start date and a designated primary point of contact with approver details.","Billing information: Legal entity name, registered office address, and GSTIN."],choices:[{id:R(),label:"Proposed Start Date",options:[]},{id:R(),label:"Billing Entity Name & GSTIN",options:[]}],openItems:[],notes:"",status:"draft",approval:null,approvalHistory:[],shareId:null,sharedVersion:0};const i=this.rateDoc&&this.rateDoc.packages&&this.rateDoc.packages[0];i&&this.activeProposal.heads.push(this.createHeadFromPackage(i)),await this.saveActiveProposal(!0),this.activeStep="brief",this.currentView="editor",this.render()}createHeadFromPackage(e){const t=(e.components||[]).map(a=>{const r=this.rateDoc&&this.rateDoc.items&&this.rateDoc.items.find(i=>i.id===a.rateId);return r?{id:R(),rateId:r.id,service:r.service,desc:r.inc||"",unit:r.unit||"item",qty:$(a.qty)||1,rate:$(r.inr)||0,slabs:ht(r.slabs||[])}:null}).filter(Boolean);return{id:R(),packageId:e.id,title:e.service,billing:e.billing||"monthly",desc:e.desc||"",exc:e.exc||"",mult:$(e.mult)||1,multLabel:e.multLabel||"brands",packDisc:$(e.packDisc)||0,fixed:0,lines:t}}async openProposal(e){try{const t=await _(`/proposals/${e}`);this.activeProposal=t,this.activeStep="scope",this.currentView="editor",this.render()}catch(t){alert("Could not open proposal: "+t.message)}}async saveActiveProposal(e=!1){if(!this.activeProposal)return;this.saving=!0;const t=this.container.querySelector("#ps-save-state");t&&(t.textContent="Saving…");try{let a;this.activeProposal._id?a=await rt(`/proposals/${this.activeProposal._id}`,this.activeProposal):(a=await B("/proposals",this.activeProposal),this.activeProposal._id=a._id),this.activeProposal=a;const r=this.proposals.findIndex(i=>i._id===a._id);r>=0?this.proposals[r]=a:this.proposals.unshift(a),t&&(t.textContent="Saved ✓")}catch(a){t&&(t.textContent="Save failed: "+a.message)}finally{this.saving=!1}}scheduleAutoSave(){clearTimeout(this.saveTimeout);const e=this.container.querySelector("#ps-save-state");e&&(e.textContent="Unsaved changes"),this.saveTimeout=setTimeout(()=>this.saveActiveProposal(!0),1200)}renderProposalEditor(e){const t=this.activeProposal;if(!t)return this.render();const a=it(t),r=this.rateDoc&&this.rateDoc.settings||{},i=[["brief","1. Client & Brief"],["scope","2. Scope & Pricing"],["content","3. Content Narrative"],["team","4. Team & Governance"],["terms","5. Terms & Payment"],["approve","6. Approval & Release"]],o=t.approval&&t.approval.decision==="approved"&&t.approval.pinVerified;e.innerHTML=`
      <div class="ps-editor-container">
        <!-- Editor Navigation Header -->
        <div class="card ps-editor-topbar">
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <button class="btn small" id="ps-editor-back-btn">← Back to Proposals</button>
            <h3 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">
              ${l(t.client||"Untitled Client")} — ${l(t.title||"Proposal")}
            </h3>
            <span class="muted small" style="font-family:var(--font-mono);">(${l(t.ref)})</span>
            ${this.renderStatusBadge(t)}
          </div>

          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <div id="ps-save-state" class="muted small" style="font-weight:600;">Saved ✓</div>
            <div style="text-align:right;margin-right:4px;">
              <span class="muted small">Contract Value:</span>
              <strong style="color:var(--brand-600);font-size:16px;margin-left:4px;">${q(a.contract,t.currency)}</strong>
            </div>

            <!-- PROPER PREVIEW BUTTON -->
            <button class="btn gold" id="ps-open-preview-modal-btn" style="font-weight:700;display:inline-flex;align-items:center;gap:8px;">
              <span>👁️ Preview Proposal Document</span>
            </button>

            <button class="btn small" id="ps-preview-pdf-btn" ${o?"":'disabled title="Requires Admin PIN Approval"'}>
              📄 Download PDF
            </button>
            <button class="btn small" id="ps-preview-docx-btn" ${o?"":'disabled title="Requires Admin PIN Approval"'}>
              📝 Word
            </button>
            <button class="btn small primary" id="ps-manual-save-btn">Save Changes</button>
            ${(o||t.status==="approved"||t.status==="with_client")&&t.status!=="won"?`
              <button class="btn small primary" id="ps-editor-send-client-btn" style="background:#0F2A4A;color:#FFFFFF;border-color:#0F2A4A;" title="Send proposal to client">
                📤 ${t.status==="with_client"?"Re-send Link":"Send to Client"}
              </button>
            `:""}
            <button class="btn small ghost text-red" id="ps-editor-delete-btn" title="Delete this proposal">🗑️ Delete</button>
          </div>
        </div>

        <!-- 6-Step Tab Bar -->
        <div class="ps-steps-bar card" style="padding:6px;display:flex;gap:4px;overflow-x:auto;">
          ${i.map(([f,h])=>`
            <button class="ps-step-btn ${this.activeStep===f?"active":""}" data-step="${f}">
              ${h}
              ${f==="approve"&&o?" 🔐":""}
            </button>
          `).join("")}
        </div>

        <!-- Full Width Step Content (Spacious, Proper UI) -->
        <div class="ps-step-content-full" id="ps-step-pane"></div>
      </div>
    `,e.querySelector("#ps-editor-back-btn").onclick=()=>{this.currentView="list",this.render()},e.querySelector("#ps-manual-save-btn").onclick=()=>this.saveActiveProposal();const p=e.querySelector("#ps-editor-delete-btn");p&&(p.onclick=async()=>{if(!t._id){this.activeProposal=null,this.currentView="list",this.render();return}const f=t.title||t.ref||"this proposal";if(confirm(`Are you sure you want to permanently delete proposal "${f}"?`))try{p.disabled=!0,p.textContent="Deleting…",await ut(`/proposals/${t._id}`),M("Proposal deleted successfully"),this.proposals=this.proposals.filter(h=>h._id!==t._id),this.activeProposal=null,this.currentView="list",this.render()}catch(h){alert("Failed to delete proposal: "+h.message),p.disabled=!1,p.textContent="🗑️ Delete"}});const u=e.querySelector("#ps-editor-send-client-btn");u&&(u.onclick=async()=>{const f=this.activeProposal||t;f&&await this.showSendToClientModal(f,async h=>{h?this.activeProposal=h:f._id&&(this.activeProposal=await _(`/proposals/${f._id}`)),this.renderProposalEditor(e)})});const c=e.querySelector("#ps-open-preview-modal-btn");c&&(c.onclick=()=>this.showPreviewModal()),e.querySelectorAll("[data-step]").forEach(f=>{f.onclick=()=>{this.activeStep=f.dataset.step,this.renderProposalEditor(e)}});const n=e.querySelector("#ps-preview-docx-btn");n&&(n.onclick=()=>Z(t,r,n));const m=e.querySelector("#ps-preview-pdf-btn");m&&(m.onclick=()=>tt(t,r,m));const d=e.querySelector("#ps-step-pane");this.activeStep==="brief"?this.renderStepBrief(d):this.activeStep==="scope"?this.renderStepScope(d):this.activeStep==="content"?this.renderStepContent(d):this.activeStep==="team"?this.renderStepTeam(d):this.activeStep==="terms"?this.renderStepTerms(d):this.activeStep==="approve"&&this.renderStepApprove(d)}showPreviewModal(){const e=this.activeProposal;if(!e)return;const t=this.rateDoc&&this.rateDoc.settings||{},a=e.approval&&e.approval.decision==="approved"&&e.approval.pinVerified,r=document.querySelector(".ps-preview-modal-overlay");r&&r.remove();const i=document.createElement("div");i.className="modal-backdrop ps-preview-modal-overlay",i.style.cssText="position:fixed;inset:0;background:rgba(15,23,42,0.8);backdrop-filter:blur(6px);display:flex;flex-direction:column;z-index:99999;padding:0;animation:modalFade 0.2s ease;",i.innerHTML=`
      <!-- Modal Top Control Bar -->
      <div style="background:#0F2A4A;color:#FFFFFF;padding:12px 24px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,0.12);flex-shrink:0;flex-wrap:wrap;gap:12px;">
        <div style="display:flex;align-items:center;gap:12px;">
          <span style="font-size:22px;">📄</span>
          <div>
            <strong style="font-size:16px;color:#FFFFFF;">${l(e.client||"Client")} — ${l(e.title||"Proposal")}</strong>
            <span class="muted small" style="color:#AEBBCD;margin-left:8px;font-family:var(--font-mono);">(${l(e.ref)})</span>
          </div>
          ${a?'<span class="badge green" style="background:#059669;color:#fff;">🔐 PIN Approved</span>':'<span class="badge amber" style="background:#D97706;color:#fff;">Draft / Unapproved</span>'}
        </div>

        <div style="display:flex;align-items:center;gap:10px;">
          <button class="btn small" id="ps-modal-export-docx" ${a?"":'disabled title="Requires Admin PIN Approval"'} style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.25);">
            📝 Download Word (.docx)
          </button>
          <button class="btn small gold" id="ps-modal-export-pdf" ${a?"":'disabled title="Requires Admin PIN Approval"'} style="font-weight:700;">
            📄 Download PDF
          </button>
          <button class="btn small" id="ps-modal-print-btn" ${a?"":'disabled title="Requires Admin PIN Approval"'} style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.3);font-weight:600;">
            🖨️ Print / Vector PDF
          </button>
          <button class="btn small" id="ps-close-preview-modal" style="background:rgba(255,255,255,0.2);color:#fff;border-color:transparent;font-weight:700;margin-left:6px;">
            ✕ Close Preview
          </button>
        </div>
      </div>

      <!-- Scrollable Centered Document Container -->
      <div style="flex:1;overflow-y:auto;padding:36px 16px;background:#DCE1E8;">
        <div style="max-width:820px;margin:0 auto;padding-bottom:30px;background:transparent;" id="ps-modal-live-paper" data-theme="light">
          ${nt(G(e,t))}
        </div>
      </div>
    `,document.body.append(i),i.querySelector("#ps-close-preview-modal").onclick=()=>i.remove();const o=i.querySelector("#ps-modal-export-docx");o&&(o.onclick=()=>Z(e,t,o));const p=i.querySelector("#ps-modal-export-pdf");p&&(p.onclick=()=>tt(e,t,p));const u=i.querySelector("#ps-modal-print-btn");u&&(u.onclick=()=>Tt(e,t));const c=n=>{n.key==="Escape"&&(i.remove(),window.removeEventListener("keydown",c))};window.addEventListener("keydown",c)}refreshLivePaper(){const e=document.querySelector("#ps-modal-live-paper");if(e&&this.activeProposal){const t=this.rateDoc&&this.rateDoc.settings||{};e.innerHTML=nt(G(this.activeProposal,t))}}renderStepBrief(e){const t=this.activeProposal;e.innerHTML=`
      <div class="card" style="margin-bottom:16px;">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 12px 0;">Client Profile & Proposal Information</h3>
        <div class="grid grid-2">
          <div>
            <label class="label">Client Organisation <span style="color:var(--red-500)">*</span></label>
            <div style="margin-bottom:6px;">
              <select class="input" id="ps-f-client-select" style="font-weight:600;font-size:13px;background:var(--bg-elevated);cursor:pointer;border-color:var(--border-sm);">
                <option value="">-- Choose saved client from software --</option>
                ${(this.clients||[]).map(u=>{const c=t.clientId&&String(t.clientId)===String(u._id)||!t.clientId&&t.client&&u.name&&u.name.toLowerCase()===t.client.toLowerCase();return`<option value="${l(u._id)}" data-name="${l(u.name)}" ${c?"selected":""}>🏢 ${l(u.name)}</option>`}).join("")}
                <option value="__custom__" ${!t.clientId&&t.client&&t.client!=="Client"&&!(this.clients||[]).some(u=>u.name.toLowerCase()===t.client.toLowerCase())?"selected":""}>✏️ Custom client name...</option>
              </select>
            </div>
            <input type="text" class="input" id="ps-f-client" value="${l(t.client)}" placeholder="e.g. Times of India / Hilton">
          </div>
          <div>
            <label class="label">Short Name in Narrative</label>
            <input type="text" class="input" id="ps-f-clientShort" value="${l(t.clientShort)}" placeholder="e.g. TOI">
          </div>
          <div>
            <label class="label">Primary Contact Person</label>
            <input type="text" class="input" id="ps-f-contact" value="${l(t.contact)}" placeholder="e.g. Rajesh Sharma">
          </div>
          <div>
            <label class="label">Contact Designation / Title</label>
            <input type="text" class="input" id="ps-f-contactRole" value="${l(t.contactRole)}" placeholder="e.g. VP Marketing">
          </div>
          <div>
            <label class="label">Contact Email (Portal Login & Alerts)</label>
            <input type="email" class="input" id="ps-f-contactEmail" value="${l(t.contactEmail||"")}" placeholder="e.g. contact@client.com">
          </div>
          <div>
            <label class="label">Industry / Sector</label>
            <input type="text" class="input" id="ps-f-industry" value="${l(t.industry)}" placeholder="e.g. Hospitality / Fintech">
          </div>
          <div>
            <label class="label">Target Market / Geography</label>
            <input type="text" class="input" id="ps-f-location" value="${l(t.location)}" placeholder="e.g. India & GCC">
          </div>
          <div>
            <label class="label">Pricing Currency</label>
            <select class="input" id="ps-f-currency">
              <option value="INR" ${t.currency==="INR"?"selected":""}>INR (₹) — Indian Rupee</option>
              <option value="USD" ${t.currency==="USD"?"selected":""}>USD ($) — US Dollar</option>
            </select>
          </div>
          <div>
            <label class="label">Proposal Date</label>
            <input type="date" class="input" id="ps-f-date" value="${l(t.date)}">
          </div>
          <div>
            <label class="label">Proposal Validity (Days)</label>
            <input type="number" class="input" id="ps-f-validity" value="${l(t.validity)}" min="1">
          </div>
          <div>
            <label class="label">Proposal Reference ID</label>
            <input type="text" class="input" id="ps-f-ref" value="${l(t.ref)}">
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 4px 0;">Client Brief & Strategic Requirements</h3>
        <p class="muted small" style="margin:0 0 12px 0;">Paste discovery notes, client requirements, RFP extracts, or RFQ scope items below.</p>
        <textarea class="input" id="ps-f-brief" rows="7" placeholder="Paste discovery call transcripts, client goals, expected deliverables, competitor benchmarks, or timelines...">${l(t.brief)}</textarea>
      </div>

      <div class="card">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 12px 0;">Proposal Title & Narrative Cover</h3>
        <div class="grid grid-2">
          <div class="span2">
            <label class="label">Cover Title</label>
            <input type="text" class="input" id="ps-f-title" value="${l(t.title)}">
          </div>
          <div class="span2">
            <label class="label">Cover Subtitle</label>
            <input type="text" class="input" id="ps-f-subtitle" value="${l(t.subtitle)}">
          </div>
          <div class="span2">
            <label class="label">One-Line Executive Scope Summary</label>
            <textarea class="input" id="ps-f-oneLine" rows="2">${l(t.oneLine)}</textarea>
          </div>
        </div>
      </div>
    `;const a=(u,c,n=!1)=>{const m=e.querySelector(u);m&&(m.oninput=()=>{t[c]=n?$(m.value):m.value,this.scheduleAutoSave(),this.refreshLivePaper()})};a("#ps-f-client","client"),a("#ps-f-clientShort","clientShort"),a("#ps-f-contact","contact"),a("#ps-f-contactRole","contactRole"),a("#ps-f-contactEmail","contactEmail"),a("#ps-f-industry","industry"),a("#ps-f-location","location"),a("#ps-f-date","date"),a("#ps-f-validity","validity",!0),a("#ps-f-ref","ref"),a("#ps-f-brief","brief"),a("#ps-f-title","title"),a("#ps-f-subtitle","subtitle"),a("#ps-f-oneLine","oneLine");const r=e.querySelector("#ps-f-client-select"),i=e.querySelector("#ps-f-client"),o=e.querySelector("#ps-f-clientShort");r&&(r.onchange=()=>{const u=r.value;if(u)if(u==="__custom__")t.clientId=null,i&&(i.focus(),i.select());else{const c=(this.clients||[]).find(n=>String(n._id)===String(u));if(c){if(t.clientId=c._id,t.client=c.name,i&&(i.value=c.name),!t.clientShort||t.clientShort==="Client"){const n=c.name.trim().split(/\s+/);t.clientShort=n.length>1?n.map(m=>m[0]).join("").toUpperCase():n[0],o&&(o.value=t.clientShort)}this.scheduleAutoSave(),this.refreshLivePaper()}}});const p=e.querySelector("#ps-f-currency");p&&(p.onchange=()=>{t.currency=p.value,t.currency==="USD"&&t.gst===18&&(t.gst=0),t.currency==="INR"&&!t.gst&&(t.gst=18),this.repriceAllScopeLines(),this.scheduleAutoSave(),this.refreshLivePaper()})}repriceAllScopeLines(){const e=this.activeProposal;!e||!this.rateDoc||(e.heads||[]).forEach(t=>{(t.lines||[]).forEach(a=>{const r=this.rateDoc.items.find(i=>i.id===a.rateId);r&&(a.rate=$(e.currency==="USD"?r.usd:r.inr))})})}renderStepScope(e){const t=this.activeProposal,a=this.rateDoc&&this.rateDoc.items||[],r=this.rateDoc&&this.rateDoc.packages||[];e.innerHTML=`
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <h3 style="font-size:17px;font-weight:700;margin:0 0 2px 0;">Heads of Work & Deliverables</h3>
            <p class="muted small" style="margin:0;">Add packaged service suites or custom line items. Volume discounts apply automatically as quantities scale.</p>
          </div>
          <div style="display:flex;gap:8px;">
            <select class="input" id="ps-add-pkg-select" style="width:200px;">
              <option value="">+ Add Package...</option>
              ${r.map(m=>`<option value="${l(m.id)}">${l(m.service)} (${m.billing})</option>`).join("")}
            </select>
            <select class="input" id="ps-add-svc-select" style="width:200px;">
              <option value="">+ Add Single Item...</option>
              ${a.map(m=>`<option value="${l(m.id)}">${l(m.category)}: ${l(m.service)}</option>`).join("")}
            </select>
            <button class="btn small" id="ps-add-blank-head-btn">+ Blank Head</button>
          </div>
        </div>

        <div id="ps-heads-list">
          ${(t.heads||[]).map((m,d)=>this.renderHeadCardHTML(m,d)).join("")}
        </div>
      </div>

      <!-- Commercials & Discounts -->
      <div class="card" style="margin-bottom:16px;">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 12px 0;">Commercial Terms, Discounts & Taxes</h3>
        <div class="grid grid-4">
          <div>
            <label class="label">Retainer Term (Months)</label>
            <input type="number" class="input" id="ps-f-term" value="${l(t.term)}" min="1">
          </div>
          <div>
            <label class="label">Term Commitment Discount (%)</label>
            <input type="number" class="input" id="ps-f-termDisc" value="${l(t.termDisc)}" min="0" max="90" step="any">
          </div>
          <div>
            <label class="label">Additional Commercial Discount (%)</label>
            <input type="number" class="input" id="ps-f-discount" value="${l(t.discount)}" min="0" max="90" step="any">
          </div>
          <div>
            <label class="label">${t.currency==="INR"?"GST Tax Rate (%)":"Tax Rate (%)"}</label>
            <input type="number" class="input" id="ps-f-gst" value="${l(t.gst)}" min="0" step="any">
          </div>
          <div class="span4">
            <label class="label">Pricing Breakdown Displayed to Client</label>
            <div style="display:flex;gap:20px;margin-top:6px;">
              <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
                <input type="radio" name="ps-pricing-view" value="heads" ${t.pricingView==="heads"?"checked":""}>
                <span>Head-wise Subtotals (Recommended)</span>
              </label>
              <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
                <input type="radio" name="ps-pricing-view" value="overall" ${t.pricingView==="overall"?"checked":""}>
                <span>One Overall Lump Sum</span>
              </label>
              <label style="display:flex;align-items:center;gap:6px;cursor:pointer;">
                <input type="radio" name="ps-pricing-view" value="itemised" ${t.pricingView==="itemised"?"checked":""}>
                <span>Fully Itemised Line Details</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <!-- Out of Scope & Exclusions -->
      <div class="card">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 12px 0;">Available on Request & Scope Exclusions</h3>
        <label class="label">Scope Exclusions (Items Not Included)</label>
        <textarea class="input" id="ps-f-exclusions" rows="2" placeholder="e.g. Media ad spend, commercial talent fees, travel expenses...">${l(t.exclusions)}</textarea>
      </div>
    `;const i=e.querySelector("#ps-add-pkg-select");i&&(i.onchange=()=>{const m=i.value;if(!m)return;const d=r.find(f=>f.id===m);d&&(t.heads.push(this.createHeadFromPackage(d)),this.scheduleAutoSave(),this.renderStepScope(e),this.refreshLivePaper())});const o=e.querySelector("#ps-add-svc-select");o&&(o.onchange=()=>{const m=o.value;if(!m)return;const d=a.find(f=>f.id===m);if(d){const f=/month|handle set|platform/.test(d.unit)||/month/.test(d.note||"");t.heads.push({id:R(),packageId:null,title:d.service,billing:f?"monthly":"one-time",desc:"",exc:d.exc||"",mult:1,multLabel:"brands",packDisc:0,fixed:0,lines:[{id:R(),rateId:d.id,service:d.service,desc:d.inc||"",unit:d.unit||"item",qty:1,rate:$(t.currency==="USD"?d.usd:d.inr),slabs:ht(d.slabs||[])}]}),this.scheduleAutoSave(),this.renderStepScope(e),this.refreshLivePaper()}});const p=e.querySelector("#ps-add-blank-head-btn");p&&(p.onclick=()=>{t.heads.push({id:R(),packageId:null,title:"Custom Scope Area",billing:"monthly",desc:"",exc:"",mult:1,multLabel:"brands",packDisc:0,fixed:0,lines:[]}),this.scheduleAutoSave(),this.renderStepScope(e),this.refreshLivePaper()}),this.bindHeadEvents(e);const u=e.querySelector("#ps-f-term");u&&(u.oninput=()=>{t.term=Math.max(1,$(u.value)),t.term>=12?t.termDisc=10:t.term>=6?t.termDisc=5:t.termDisc=0;const m=e.querySelector("#ps-f-termDisc");m&&(m.value=t.termDisc),this.scheduleAutoSave(),this.refreshLivePaper()});const c=(m,d)=>{const f=e.querySelector(m);f&&(f.oninput=()=>{t[d]=$(f.value),this.scheduleAutoSave(),this.refreshLivePaper()})};c("#ps-f-termDisc","termDisc"),c("#ps-f-discount","discount"),c("#ps-f-gst","gst"),e.querySelectorAll('input[name="ps-pricing-view"]').forEach(m=>{m.onchange=()=>{t.pricingView=m.value,this.scheduleAutoSave(),this.refreshLivePaper()}});const n=e.querySelector("#ps-f-exclusions");n&&(n.oninput=()=>{t.exclusions=n.value,this.scheduleAutoSave(),this.refreshLivePaper()})}renderHeadCardHTML(e,t){const a=this.activeProposal,r=bt(e);return`
      <div class="headcard" data-head-id="${l(e.id)}" style="background:var(--bg-elevated);border:1px solid var(--border-sm);border-radius:var(--r-md);padding:16px;margin-bottom:14px;">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap;">
          <input type="text" class="input hc-title" data-head-field="title" value="${l(e.title)}" style="font-weight:700;flex:1;min-width:200px;">
          <select class="input" data-head-field="billing" style="width:130px;">
            <option value="monthly" ${e.billing==="monthly"?"selected":""}>Monthly</option>
            <option value="one-time" ${e.billing!=="monthly"?"selected":""}>One-time</option>
          </select>
          <div style="display:inline-flex;gap:4px;">
            <button class="btn small" data-head-action="up" ${t===0?"disabled":""} title="Move Up">↑</button>
            <button class="btn small" data-head-action="down" ${t===a.heads.length-1?"disabled":""} title="Move Down">↓</button>
            <button class="btn small danger" data-head-action="remove" title="Remove Head">✕</button>
          </div>
        </div>

        <div style="display:flex;gap:14px;flex-wrap:wrap;font-size:13px;margin-bottom:12px;align-items:center;">
          <label style="display:flex;align-items:center;gap:6px;">
            <span class="muted">Multiplier:</span>
            <input type="number" class="input" data-head-field="mult" value="${l(e.mult||1)}" min="1" style="width:65px;">
            <input type="text" class="input" data-head-field="multLabel" value="${l(e.multLabel||"brands")}" style="width:100px;">
          </label>
          <label style="display:flex;align-items:center;gap:6px;">
            <span class="muted">Package Disc (%):</span>
            <input type="number" class="input" data-head-field="packDisc" value="${l(e.packDisc||0)}" min="0" max="90" style="width:75px;">
          </label>
          <label style="display:flex;align-items:center;gap:6px;">
            <span class="muted">Fixed Override:</span>
            <input type="number" class="input" data-head-field="fixed" value="${l(e.fixed||"")}" placeholder="None" style="width:110px;">
          </label>
        </div>

        <!-- Lines Table -->
        <div class="scroll" style="margin-bottom:12px;overflow-x:auto;">
          <table class="table" style="width:100%;min-width:920px;margin:0;font-size:13px;">
            <thead>
              <tr style="background:var(--bg-elevated);">
                <th style="min-width:230px;">Service Deliverable</th>
                <th style="min-width:320px;">Inclusions / Description</th>
                <th style="width:85px;text-align:center;">Qty</th>
                <th style="width:100px;">Unit</th>
                <th style="width:125px;text-align:right;">Rate</th>
                <th style="width:130px;text-align:right;">Net Amount</th>
                <th style="width:44px;text-align:center;"></th>
              </tr>
            </thead>
            <tbody>
              ${(e.lines||[]).map(i=>{const o=$(i.qty)*$(i.rate),p=yt(i.slabs,$(i.qty)*($(e.mult)||1)),u=o*(1-p/100);return`
                  <tr data-line-id="${l(i.id)}">
                    <td><input type="text" class="input" data-line-field="service" value="${l(i.service)}" style="font-weight:600;width:100%;"></td>
                    <td><input type="text" class="input" data-line-field="desc" value="${l(i.desc)}" placeholder="What this line covers..." style="width:100%;"></td>
                    <td><input type="number" class="input" data-line-field="qty" value="${l(i.qty)}" min="0" style="text-align:center;width:100%;font-weight:700;font-variant-numeric:tabular-nums;"></td>
                    <td><input type="text" class="input" data-line-field="unit" value="${l(i.unit)}" style="width:100%;"></td>
                    <td><input type="number" class="input" data-line-field="rate" value="${l(i.rate)}" min="0" style="text-align:right;width:100%;font-weight:700;font-variant-numeric:tabular-nums;"></td>
                    <td style="text-align:right;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap;padding:12px 10px;">
                      ${q(u,a.currency)}
                      ${p?`<div style="color:var(--green-600);font-size:11px;font-weight:500;">(${p}% vol disc)</div>`:""}
                    </td>
                    <td style="text-align:center;"><button class="btn small danger" data-line-action="remove" style="padding:6px 10px;line-height:1;" title="Remove deliverable">✕</button></td>
                  </tr>
                `}).join("")}
            </tbody>
          </table>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <button class="btn small" data-head-action="add-line">+ Add Deliverable Line</button>
          <div style="font-size:13.5px;font-weight:700;color:var(--text-1);">
            Head Subtotal: <span style="color:var(--brand-600);">${q(r.net,a.currency)}</span>
            <span class="muted small" style="font-weight:400;">${e.billing==="monthly"?"/ month":" one-time"}</span>
          </div>
        </div>
      </div>
    `}bindHeadEvents(e){const t=this.activeProposal;e.querySelectorAll(".headcard").forEach((a,r)=>{const i=a.dataset.headId,o=t.heads.find(u=>u.id===i);if(!o)return;a.querySelectorAll("[data-head-field]").forEach(u=>{u.oninput=()=>{const c=u.dataset.headField;o[c]=u.type==="number"?$(u.value):u.value,this.scheduleAutoSave(),this.refreshLivePaper()}});const p=a.querySelector('select[data-head-field="billing"]');p&&(p.onchange=()=>{o.billing=p.value,this.scheduleAutoSave(),this.renderStepScope(e),this.refreshLivePaper()}),a.querySelectorAll("[data-head-action]").forEach(u=>{u.onclick=()=>{const c=u.dataset.headAction;c==="remove"?t.heads=t.heads.filter(n=>n.id!==i):c==="up"&&r>0?[t.heads[r-1],t.heads[r]]=[t.heads[r],t.heads[r-1]]:c==="down"&&r<t.heads.length-1?[t.heads[r+1],t.heads[r]]=[t.heads[r],t.heads[r+1]]:c==="add-line"&&o.lines.push({id:R(),rateId:"",service:"Custom Deliverable",desc:"",unit:"item",qty:1,rate:0,slabs:[]}),this.scheduleAutoSave(),this.renderStepScope(e),this.refreshLivePaper()}}),a.querySelectorAll("tr[data-line-id]").forEach(u=>{const c=u.dataset.lineId,n=o.lines.find(d=>d.id===c);if(!n)return;u.querySelectorAll("[data-line-field]").forEach(d=>{d.oninput=()=>{const f=d.dataset.lineField;n[f]=d.type==="number"?$(d.value):d.value,this.scheduleAutoSave(),this.refreshLivePaper()}});const m=u.querySelector('[data-line-action="remove"]');m&&(m.onclick=()=>{o.lines=o.lines.filter(d=>d.id!==c),this.scheduleAutoSave(),this.renderStepScope(e),this.refreshLivePaper()})})})}renderStepContent(e){const t=this.activeProposal;e.innerHTML=`
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <div>
            <h3 style="font-size:17px;font-weight:700;margin:0 0 2px 0;">Proposal Narrative Sections</h3>
            <p class="muted small" style="margin:0;">The core strategic story: Understanding, Strategic Approach, Implementation, and Credentials.</p>
          </div>
          <button class="btn small" id="ps-add-section-btn">+ Add Section</button>
        </div>

        <div id="ps-sections-list">
          ${(t.sections||[]).map((a,r)=>`
            <div class="card ps-sec-card" data-sec-id="${l(a.id)}" style="background:var(--bg-elevated);border:1px solid var(--border-sm);padding:14px;margin-bottom:12px;">
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                <input type="text" class="input" data-sec-field="title" value="${l(a.title)}" style="font-weight:700;flex:1;">
                <button class="btn small danger" data-sec-action="remove">✕</button>
              </div>
              <textarea class="input" data-sec-field="body" rows="4" placeholder="Section body text... Use '- ' for bullet points.">${l(a.body)}</textarea>
            </div>
          `).join("")}
        </div>
      </div>
    `,e.querySelector("#ps-add-section-btn").onclick=()=>{t.sections.push({id:R(),title:"New Narrative Section",body:""}),this.scheduleAutoSave(),this.renderStepContent(e),this.refreshLivePaper()},e.querySelectorAll(".ps-sec-card").forEach(a=>{const r=a.dataset.secId,i=t.sections.find(c=>c.id===r);if(!i)return;const o=a.querySelector('[data-sec-field="title"]');o&&(o.oninput=()=>{i.title=o.value,this.scheduleAutoSave(),this.refreshLivePaper()});const p=a.querySelector('[data-sec-field="body"]');p&&(p.oninput=()=>{i.body=p.value,this.scheduleAutoSave(),this.refreshLivePaper()});const u=a.querySelector('[data-sec-action="remove"]');u&&(u.onclick=()=>{t.sections=t.sections.filter(c=>c.id!==r),this.scheduleAutoSave(),this.renderStepContent(e),this.refreshLivePaper()})})}renderStepTeam(e){const t=this.activeProposal,a=this.rateDoc&&this.rateDoc.settings&&this.rateDoc.settings.team||[],r=(this.personnel||[]).filter(c=>c.status!=="inactive"),i=[];r.forEach(c=>{i.push({id:"emp_"+c._id,name:c.name,role:c.duties||c.role||"Team Member",resp:c.duties?`Execution lead for ${c.duties}`:"Mandate execution and client deliverables"})}),a.forEach(c=>{i.some(n=>n.name.toLowerCase()===c.name.toLowerCase())||i.push({id:c.id,name:c.name,role:c.engRole||c.role||"Specialist",resp:c.resp||""})}),(!Array.isArray(t.escalation)||!t.escalation.length)&&(t.escalation=[{name:"Mansi Bagdai",role:"Strategy & Growth Lead, Account Lead",when:"Day-to-day operational matters not resolved within 1 working day"},{name:"Urna Banerji",role:"COO",when:"Delivery, quality, or timeline concerns not resolved within 2 working days"},{name:"Pramit Ghosh",role:"Founder & CEO",when:"Commercial or strategic relationship matters, or anything unresolved at Level 2"}]),e.innerHTML=`
      <!-- Named Team -->
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <div>
            <h3 style="font-size:17px;font-weight:700;margin:0 0 2px 0;">Named CI360 Account Team</h3>
            <p class="muted small" style="margin:0;">Select from all employees in your team (${r.length} available) or enter custom role assignments for this engagement.</p>
          </div>
          <button class="btn small" id="ps-add-team-btn">+ Add Team Member</button>
        </div>

        <div class="scroll">
          <table class="table" style="width:100%;">
            <thead>
              <tr style="background:var(--bg-elevated);">
                <th style="width:230px;">Select Employee / Role</th>
                <th style="min-width:160px;">Name</th>
                <th style="min-width:180px;">Engagement Role</th>
                <th style="min-width:240px;">Responsibility</th>
                <th style="width:40px;"></th>
              </tr>
            </thead>
            <tbody>
              ${(t.team||[]).map(c=>`
                <tr data-team-id="${l(c.id)}">
                  <td>
                    <select class="input" data-t-select style="font-size:12.5px;">
                      <option value="">Select Employee...</option>
                      ${i.map(n=>`<option value="${l(n.id)}" ${c.memberId===n.id||c.name===n.name?"selected":""}>${l(n.name)} (${l(n.role)})</option>`).join("")}
                    </select>
                  </td>
                  <td><input type="text" class="input" data-t-field="name" value="${l(c.name)}" placeholder="Full Name"></td>
                  <td><input type="text" class="input" data-t-field="role" value="${l(c.role)}" placeholder="e.g. Account Lead"></td>
                  <td><input type="text" class="input" data-t-field="resp" value="${l(c.resp)}" placeholder="Specific ownership"></td>
                  <td><button class="btn small danger" data-t-action="remove" title="Remove member">✕</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Escalation Path Matrix -->
      <div class="card" style="margin-bottom:16px;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
          <div>
            <h3 style="font-size:17px;font-weight:700;margin:0 0 2px 0;">🚨 Escalation Path & SLA Matrix</h3>
            <p class="muted small" style="margin:0;">Define tiered contacts for client escalation with SLA conditions and resolution triggers.</p>
          </div>
          <button class="btn small" id="ps-add-escl-btn">+ Add Escalation Level</button>
        </div>

        <div class="scroll">
          <table class="table" style="width:100%;">
            <thead>
              <tr style="background:var(--bg-elevated);">
                <th style="width:90px;">Tier</th>
                <th style="width:230px;">Select Employee</th>
                <th style="min-width:160px;">Contact Name</th>
                <th style="min-width:180px;">Designation / Title</th>
                <th style="min-width:240px;">When to Escalate (Trigger Condition / SLA)</th>
                <th style="width:40px;"></th>
              </tr>
            </thead>
            <tbody>
              ${t.escalation.map((c,n)=>`
                <tr data-escl-idx="${n}">
                  <td><span class="badge blue">Level ${n+1}</span></td>
                  <td>
                    <select class="input" data-e-select style="font-size:12.5px;">
                      <option value="">Select Employee...</option>
                      ${i.map(m=>`<option value="${l(m.name)}" ${c.name===m.name?"selected":""}>${l(m.name)} (${l(m.role)})</option>`).join("")}
                    </select>
                  </td>
                  <td><input type="text" class="input" data-e-field="name" value="${l(c.name||"")}" placeholder="Contact Name"></td>
                  <td><input type="text" class="input" data-e-field="role" value="${l(c.role||"")}" placeholder="Designation / Role"></td>
                  <td><input type="text" class="input" data-e-field="when" value="${l(c.when||"")}" placeholder="Trigger SLA or condition"></td>
                  <td><button class="btn small danger" data-e-action="remove" title="Remove level">✕</button></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Client Side Contacts -->
      <div class="card" style="margin-bottom:16px;">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 6px 0;">Client-Side Contacts & Approvers</h3>
        <p class="muted small" style="margin:0 0 10px 0;">Named client contacts responsible for briefs, feedback approvals, and commercial sign-offs.</p>
        <textarea class="input" id="ps-f-clientTeam" rows="2" placeholder="e.g. Content approval: Sachin Nagi; Commercial sign-off: Pramit Ghosh">${l(t.clientTeam)}</textarea>
      </div>

      <!-- Meeting Cadence -->
      <div class="card">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 6px 0;">How We Work Together (Governance & Meeting Cadence)</h3>
        <p class="muted small" style="margin:0 0 10px 0;">Regular touchpoints, review calls, content calendar approval flow, and reporting rhythm.</p>
        <textarea class="input" id="ps-f-cadence" rows="4">${l(t.cadence)}</textarea>
      </div>
    `,e.querySelector("#ps-add-team-btn").onclick=()=>{t.team.push({id:R(),memberId:"",name:"",role:"",resp:""}),this.scheduleAutoSave(),this.renderStepTeam(e),this.refreshLivePaper()},e.querySelectorAll("tr[data-team-id]").forEach(c=>{const n=c.dataset.teamId,m=t.team.find(h=>h.id===n);if(!m)return;const d=c.querySelector("[data-t-select]");d&&(d.onchange=()=>{const h=i.find(v=>v.id===d.value);h?(m.memberId=h.id,m.name=h.name,m.role=h.role,m.resp=h.resp||""):m.memberId="",this.scheduleAutoSave(),this.renderStepTeam(e),this.refreshLivePaper()}),c.querySelectorAll("[data-t-field]").forEach(h=>{h.oninput=()=>{m[h.dataset.tField]=h.value,this.scheduleAutoSave(),this.refreshLivePaper()}});const f=c.querySelector('[data-t-action="remove"]');f&&(f.onclick=()=>{t.team=t.team.filter(h=>h.id!==n),this.scheduleAutoSave(),this.renderStepTeam(e),this.refreshLivePaper()})});const o=e.querySelector("#ps-add-escl-btn");o&&(o.onclick=()=>{t.escalation.push({name:"",role:"",when:""}),this.scheduleAutoSave(),this.renderStepTeam(e),this.refreshLivePaper()}),e.querySelectorAll("tr[data-escl-idx]").forEach(c=>{const n=Number(c.dataset.esclIdx),m=t.escalation[n];if(!m)return;const d=c.querySelector("[data-e-select]");d&&(d.onchange=()=>{const h=i.find(v=>v.name===d.value);h&&(m.name=h.name,m.role=h.role),this.scheduleAutoSave(),this.renderStepTeam(e),this.refreshLivePaper()}),c.querySelectorAll("[data-e-field]").forEach(h=>{h.oninput=()=>{m[h.dataset.eField]=h.value,this.scheduleAutoSave(),this.refreshLivePaper()}});const f=c.querySelector('[data-e-action="remove"]');f&&(f.onclick=()=>{t.escalation.splice(n,1),this.scheduleAutoSave(),this.renderStepTeam(e),this.refreshLivePaper()})});const p=e.querySelector("#ps-f-clientTeam");p&&(p.oninput=()=>{t.clientTeam=p.value,this.scheduleAutoSave(),this.refreshLivePaper()});const u=e.querySelector("#ps-f-cadence");u&&(u.oninput=()=>{t.cadence=u.value,this.scheduleAutoSave(),this.refreshLivePaper()})}renderStepTerms(e){const t=this.activeProposal;e.innerHTML=`
      <div class="card" style="margin-bottom:16px;">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 12px 0;">Payment Terms & Schedules</h3>
        <div class="grid grid-2">
          <div>
            <label class="label">Retainer Payment Schedule</label>
            <select class="input" id="ps-f-retainerPay">
              <option value="m-adv" ${t.retainerPay==="m-adv"?"selected":""}>Monthly in advance on the 1st</option>
              <option value="m-arr" ${t.retainerPay==="m-arr"?"selected":""}>Monthly in arrears, net 15 days</option>
              <option value="q-adv" ${t.retainerPay==="q-adv"?"selected":""}>Quarterly in advance (3% discount)</option>
              <option value="term-adv" ${t.retainerPay==="term-adv"?"selected":""}>Full term in advance (5% discount)</option>
            </select>
          </div>
          <div>
            <label class="label">One-time Work Milestone Schedule</label>
            <select class="input" id="ps-f-projectPay">
              <option value="5050" ${t.projectPay==="5050"?"selected":""}>50% advance, 50% on delivery</option>
              <option value="100" ${t.projectPay==="100"?"selected":""}>100% advance (3% discount)</option>
              <option value="403030" ${t.projectPay==="403030"?"selected":""}>40% / 30% / 30% milestones</option>
              <option value="304030" ${t.projectPay==="304030"?"selected":""}>30% / 40% / 30% milestones</option>
            </select>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 8px 0;">What We Need from Client to Start</h3>
        <textarea class="input" id="ps-f-clientNeeds" rows="4" placeholder="One requirement per line...">${l((t.clientNeeds||[]).join(`
`))}</textarea>
      </div>

      <div class="card">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 12px 0;">Legal Terms & Clauses Included</h3>
        <div style="display:grid;gap:8px;">
          ${(t.terms||[]).map(o=>`
            <label class="card" style="padding:10px 14px;display:flex;align-items:flex-start;gap:10px;cursor:pointer;background:var(--bg-elevated);border:1px solid var(--border-sm);margin:0;">
              <input type="checkbox" data-term-id="${l(o.id)}" ${o.on?"checked":""} style="margin-top:4px;">
              <div>
                <strong style="font-size:13.5px;color:var(--text-1);">${l(o.title)}</strong>
                <p class="muted small" style="margin:2px 0 0 0;">${l(o.text)}</p>
              </div>
            </label>
          `).join("")}
        </div>
      </div>
    `;const a=e.querySelector("#ps-f-retainerPay");a&&(a.onchange=()=>{t.retainerPay=a.value,this.scheduleAutoSave(),this.refreshLivePaper()});const r=e.querySelector("#ps-f-projectPay");r&&(r.onchange=()=>{t.projectPay=r.value,this.scheduleAutoSave(),this.refreshLivePaper()});const i=e.querySelector("#ps-f-clientNeeds");i&&(i.oninput=()=>{t.clientNeeds=i.value.split(`
`).map(o=>o.trim()).filter(Boolean),this.scheduleAutoSave(),this.refreshLivePaper()}),e.querySelectorAll("input[data-term-id]").forEach(o=>{o.onchange=()=>{const p=t.terms.find(u=>u.id===o.dataset.termId);p&&(p.on=o.checked,this.scheduleAutoSave(),this.refreshLivePaper())}})}renderStepApprove(e){const t=this.activeProposal,a=t.approval&&t.approval.decision==="approved"&&t.approval.pinVerified,r=t.status==="pending",i=t.shareId?`${window.location.origin}/proposal?p=${t.shareId}`:"";e.innerHTML=`
      <!-- Admin PIN Status Card -->
      <div class="card" style="margin-bottom:16px;border-left:4px solid ${a?"var(--green-500)":r?"var(--amber-500)":"var(--border-md)"}">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <div style="display:flex;align-items:center;gap:8px;">
              <h3 style="font-size:18px;font-weight:800;color:var(--text-1);margin:0;">
                Internal Admin Approval & Sign-off
              </h3>
              ${a?'<span class="badge green">🔐 VERIFIED WITH ADMIN PIN</span>':r?'<span class="badge amber">⏳ AWAITING ADMIN PIN</span>':'<span class="badge gray">DRAFT (UNAPPROVED)</span>'}
            </div>
            <p class="muted small" style="margin:4px 0 0;">
              Proposals must be signed off by an authorized admin using their secure PIN before Word/PDF downloads or client links can be released.
            </p>
          </div>

          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
            <button class="btn" id="ps-step6-preview-btn" style="font-weight:700;">
              👁️ Preview Proposal Document
            </button>
            ${this.isAdmin?`
              ${a?`
                <button class="btn" id="ps-btn-reauthorize-pin">
                  🔄 Re-authorize / Sign Again
                </button>
              `:`
                <button class="btn gold" id="ps-btn-approve-pin" style="font-weight:700;">
                  🔐 Authorize & Approve with Admin PIN
                </button>
              `}
            `:`
              ${a?`
                <span class="badge green" style="font-size:13px;padding:7px 14px;font-weight:700;">🔐 Admin Approved</span>
              `:`
                ${r?`
                  <button class="btn" disabled style="font-weight:700;color:var(--amber-500);background:var(--bg-elevated);">
                    ⏳ Submitted for Admin Sign-off
                  </button>
                `:`
                  <button class="btn gold" id="ps-btn-emp-submit" style="font-weight:700;">
                    📤 Submit for Admin Approval
                  </button>
                `}
              `}
            `}
          </div>
        </div>

        ${a?`
          <div style="margin-top:14px;padding:12px 16px;background:var(--green-50, rgba(16,185,129,0.08));border:1px solid rgba(16,185,129,0.25);border-radius:var(--r-md);">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="font-size:20px;">🛡️</span>
              <div>
                <strong style="color:var(--green-600);font-size:14px;">Officially Approved by Admin</strong>
                <div class="small" style="color:var(--text-2);">
                  Sign-off by <strong>${l(t.approval.approverName||"Admin")}</strong>
                  (${l(t.approval.approverEmail||"admin")}) on <strong>${W(t.approval.at)}</strong>
                </div>
                ${t.approval.note?`<div class="small muted" style="margin-top:4px;">“${l(t.approval.note)}”</div>`:""}
              </div>
            </div>
          </div>
        `:r?`
          <div style="margin-top:14px;padding:12px 16px;background:var(--amber-50, rgba(245,158,11,0.08));border:1px solid rgba(245,158,11,0.25);border-radius:var(--r-md);font-size:13.5px;color:var(--amber-600);">
            ⏳ This proposal has been submitted and is currently awaiting Admin PIN authorization. Once an Admin reviews and approves it, client release will be unlocked.
          </div>
        `:`
          <div style="margin-top:14px;padding:12px 16px;background:var(--bg-elevated);border:1px solid var(--border-sm);border-radius:var(--r-md);font-size:13.5px;color:var(--text-2);">
            📝 <strong>Employee Draft Mode:</strong> Any team member can design deliverables and commercial pricing. Click <strong>Submit for Admin Approval</strong> when ready. Only an authorized Admin can enter their secure PIN to approve and release the proposal.
          </div>
        `}
      </div>

      <!-- Release & Sharing Card -->
      <div class="card" style="margin-bottom:16px;">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 6px 0;">Client Release & Online Share Link</h3>
        <p class="muted small" style="margin:0 0 14px 0;">Proposals must be approved by an Admin with their secure PIN before being released to clients.</p>

        ${t.shareId?`
          <div style="margin-bottom:14px;">
            <label class="label">Live Client Link (Version ${t.sharedVersion})</label>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <input type="text" class="input" id="ps-share-link-input" readonly value="${l(i)}" style="flex:1;min-width:240px;">
              <button class="btn" id="ps-copy-link-btn">📋 Copy Link</button>
              <a href="/proposal?p=${l(t.shareId)}" target="_blank" class="btn">👁️ Open View</a>
            </div>
          </div>

          <!-- Non-Portal / Offline Client Direct Download Section -->
          <div style="margin-bottom:16px;padding:14px 16px;background:var(--bg-elevated);border-radius:var(--r-md);border:1px solid var(--border-sm);">
            <div style="font-weight:700;color:var(--text-1);margin-bottom:4px;display:flex;align-items:center;gap:6px;">
              <span>💾 Client Direct Download Options</span>
              <span class="badge blue" style="font-size:11px;">If client is not registered on portal</span>
            </div>
            <p class="muted small" style="margin:0 0 12px 0;">If the client does not have a CI360 portal account, download the file directly or copy the public download link to send via email/WhatsApp:</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn" id="ps-step6-dl-pdf">📄 Download PDF</button>
              <button class="btn" id="ps-step6-dl-word">📝 Download Word (.docx)</button>
              <button class="btn ghost" id="ps-step6-copy-pdf-link">🔗 Copy Direct PDF Link</button>
            </div>
          </div>
        `:""}

        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          ${a?`
            <button class="btn primary" id="ps-step6-send-client-btn" style="font-weight:700;">
              📤 ${t.shareId?"Re-send / Copy Client Review Link":"Send to Client"}
            </button>
            ${this.isAdmin?`
              <button class="btn" id="ps-btn-release-pin" title="Record updated release version with Admin PIN">
                🚀 Update Version with Admin PIN
              </button>
            `:""}
            <span class="muted small" style="color:var(--green-600);font-weight:600;">
              ✓ Proposal authorized by Admin. Ready for client delivery.
            </span>
          `:`
            <button class="btn" disabled style="opacity:0.6;cursor:not-allowed;">
              🔒 Send to Client (Requires Admin PIN Approval First)
            </button>
            <span class="muted small">
              ${r?"⏳ Awaiting Admin review and PIN sign-off.":"Draft must be submitted and approved by Admin."}
            </span>
          `}
        </div>

        ${t.clientResponse&&t.clientResponse.decision?`
          <div style="margin-top:16px;padding:14px;border-radius:var(--r-md);background:${t.clientResponse.decision==="approved"?"var(--green-50, rgba(16,185,129,0.1))":"var(--amber-50, rgba(245,158,11,0.1))"};border:1px solid ${t.clientResponse.decision==="approved"?"rgba(16,185,129,0.3)":"rgba(245,158,11,0.3)"}">
            <strong style="color:${t.clientResponse.decision==="approved"?"var(--green-600)":"var(--amber-600)"}">
              ${t.clientResponse.decision==="approved"?"🎉 Client Approved Online":"⚠️ Client Requested Changes"}
            </strong>
            <div class="small muted" style="margin-top:2px;">
              Responded by ${l(t.clientResponse.name)} (${l(t.clientResponse.role||"Client")}) on ${W(t.clientResponse.at)}
            </div>
            ${t.clientResponse.comment?`<p style="margin:8px 0 0 0;font-size:13.5px;">“${l(t.clientResponse.comment)}”</p>`:""}
          </div>
        `:""}
      </div>

      <!-- Immutable Audit Log Table for this Proposal -->
      <div class="card">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 4px 0;">🛡️ Proposal Action & Admin PIN Audit Trail</h3>
        <p class="muted small" style="margin:0 0 12px 0;">Complete tamper-evident log recording admin identity, date, time, and authorized actions.</p>

        <div class="scroll">
          <table class="table" style="width:100%;font-size:13px;margin:0;">
            <thead>
              <tr style="background:var(--bg-elevated);">
                <th>Action Performed</th>
                <th>Admin Identity</th>
                <th>Role</th>
                <th>Date & Time</th>
                <th>PIN Verified</th>
                <th>Content Hash</th>
                <th>Notes / Memo</th>
              </tr>
            </thead>
            <tbody>
              ${t.approvalHistory&&t.approvalHistory.length?t.approvalHistory.slice().reverse().map(v=>`
                <tr>
                  <td><strong style="color:var(--text-1);">${l(v.action)}</strong></td>
                  <td>${l(v.adminName)} <span class="muted small">(${l(v.adminEmail||"admin")})</span></td>
                  <td><span class="badge gray">${l(v.adminRole||"admin")}</span></td>
                  <td style="white-space:nowrap;">${W(v.timestamp)}</td>
                  <td>${v.pinVerified?'<span class="badge green">🔐 Verified</span>':'<span class="badge gray">—</span>'}</td>
                  <td><code style="font-size:11px;background:var(--bg-elevated);padding:2px 4px;border-radius:4px;">${l((v.hash||"").slice(0,8))}</code></td>
                  <td class="muted small">${l(v.note||"—")}</td>
                </tr>
              `).join(""):`
                <tr><td colspan="7" class="muted" style="text-align:center;padding:18px;">No audit events recorded yet.</td></tr>
              `}
            </tbody>
          </table>
        </div>
      </div>
    `;const o=e.querySelector("#ps-step6-preview-btn");o&&(o.onclick=()=>this.showPreviewModal());const p=e.querySelector("#ps-btn-emp-submit");p&&(p.onclick=async()=>{try{p.disabled=!0,p.textContent="Submitting…",await B(`/proposals/${t._id}/request-approval`,{note:`Submitted by ${this.currentUser.name||"team member"}`}),M("Submitted to Admin for review & PIN sign-off! ⏳");const v=await _(`/proposals/${t._id}`);this.activeProposal=v,this.renderProposalEditor(this.container.querySelector("#ps-view-content"))}catch(v){alert(v.message),p.disabled=!1,p.textContent="📤 Submit for Admin Approval"}});const u=e.querySelector("#ps-btn-approve-pin")||e.querySelector("#ps-btn-reauthorize-pin");u&&(u.onclick=async()=>{(!t._id||t._id==="undefined")&&await this.saveActiveProposal(!0),this.showAdminPinModal(this.activeProposal||t,"Approved with Admin PIN",()=>{this.renderProposalEditor(this.container.querySelector("#ps-view-content"))})});const c=e.querySelector("#ps-btn-release-pin");c&&(c.onclick=async()=>{(!t._id||t._id==="undefined")&&await this.saveActiveProposal(!0),this.showAdminPinModal(this.activeProposal||t,"Released to Client with Admin PIN",()=>{this.renderProposalEditor(this.container.querySelector("#ps-view-content"))},!0)});const n=e.querySelector("#ps-step6-send-client-btn");n&&(n.onclick=async()=>{const v=this.activeProposal||t;v&&await this.showSendToClientModal(v,async w=>{w?this.activeProposal=w:v._id&&(this.activeProposal=await _(`/proposals/${v._id}`)),this.renderProposalEditor(this.container.querySelector("#ps-view-content"))})});const m=e.querySelector("#ps-copy-link-btn");m&&(m.onclick=async()=>{const v=e.querySelector("#ps-share-link-input");if(v){v.select();try{await navigator.clipboard.writeText(v.value),m.textContent="Copied ✓",setTimeout(()=>m.textContent="📋 Copy Link",2e3)}catch{alert("Press Ctrl+C to copy: "+v.value)}}});const d=e.querySelector("#ps-step6-dl-pdf");d&&(d.onclick=async()=>{await tt(t,this.rateDoc?.settings,d)});const f=e.querySelector("#ps-step6-dl-word");f&&(f.onclick=async()=>{await Z(t,this.rateDoc?.settings,f)});const h=e.querySelector("#ps-step6-copy-pdf-link");h&&(h.onclick=async()=>{const v=`${window.location.origin}/proposal?p=${t.shareId}&dl=pdf`;try{await navigator.clipboard.writeText(v),h.textContent="Copied ✓",setTimeout(()=>h.textContent="🔗 Copy Direct PDF Link",2e3)}catch{prompt("Direct PDF Download Link:",v)}})}showAdminPinModal(e,t="Approved with Admin PIN",a,r=!1){const i=ct()||{name:"Admin",email:"admin@ci360.local"},o=document.createElement("div");o.className="modal-backdrop",o.style.cssText="position:fixed;inset:0;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px;",o.innerHTML=`
      <div class="card ps-pin-modal" style="width:100%;max-width:440px;padding:26px;box-shadow:var(--shadow-xl);border:1px solid var(--border-sm);animation:modalFade 0.2s ease;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
          <div style="width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg, #0F2A4A, #1E4A7E);color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">
            🔐
          </div>
          <div>
            <h3 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">Admin PIN Authorization</h3>
            <p class="muted small" style="margin:2px 0 0 0;">Internal Sign-off & Release Gate</p>
          </div>
        </div>

        <div style="background:var(--bg-elevated);border-radius:var(--r-md);padding:12px 14px;margin-bottom:16px;font-size:13px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span class="muted">Proposal:</span>
            <strong>${l(e.ref)}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span class="muted">Client:</span>
            <strong>${l(e.client||"Client")}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span class="muted">Approving Admin:</span>
            <span><strong>${l(i.name)}</strong> (${l(i.email||"admin")})</span>
          </div>
        </div>

        <form id="ps-pin-form">
          <div style="margin-bottom:14px;">
            <label class="label" style="font-weight:700;">Enter Secure Admin PIN / Passcode</label>
            <div style="position:relative;">
              <input type="password" id="ps-modal-pin-input" class="input" style="font-size:22px;letter-spacing:6px;text-align:center;padding:12px;font-family:var(--font-mono);" placeholder="••••" maxlength="8" autocomplete="off" autofocus required>
              <button type="button" id="ps-toggle-pin-visibility" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:0;cursor:pointer;font-size:16px;">👁️</button>
            </div>
          </div>

          <div style="margin-bottom:16px;">
            <label class="label">Approval Note / Audit Memo (Optional)</label>
            <input type="text" id="ps-modal-note-input" class="input" placeholder="e.g. Scope & commercials verified with management">
          </div>

          <div id="ps-modal-error" style="color:var(--red-500);font-size:13px;margin-bottom:12px;display:none;"></div>

          <div style="display:flex;gap:10px;justify-content:flex-end;">
            <button type="button" class="btn" id="ps-modal-cancel-btn">Cancel</button>
            <button type="submit" class="btn gold" id="ps-modal-submit-btn" style="font-weight:700;">
              Authorize & Sign
            </button>
          </div>
        </form>
      </div>
    `,document.body.append(o);const p=o.querySelector("#ps-modal-pin-input"),u=o.querySelector("#ps-modal-note-input"),c=o.querySelector("#ps-modal-error"),n=o.querySelector("#ps-toggle-pin-visibility"),m=o.querySelector("#ps-modal-cancel-btn"),d=o.querySelector("#ps-pin-form");p.focus(),n.onclick=()=>{p.type=p.type==="password"?"text":"password"},m.onclick=()=>o.remove(),d.onsubmit=async f=>{f.preventDefault();const h=p.value.trim(),v=u.value.trim();if(!h){c.textContent="Please enter your Admin PIN",c.style.display="block";return}const w=o.querySelector("#ps-modal-submit-btn");w.disabled=!0,w.textContent="Verifying PIN…",c.style.display="none";try{let A=e._id||this.activeProposal?._id;if((!A||A==="undefined")&&(w.textContent="Saving proposal…",this.activeProposal&&(!this.activeProposal.client||!this.activeProposal.client.trim())&&(this.activeProposal.client="Client"),await this.saveActiveProposal(!0),A=this.activeProposal?._id,A&&(e._id=A,Object.assign(e,this.activeProposal))),!A||A==="undefined")throw new Error("Please ensure proposal is saved before authorizing.");w.textContent="Verifying PIN…";const D=r?`/proposals/${A}/release`:`/proposals/${A}/approve`,g=await B(D,{pin:h,note:v,action:t});if(g.proposal){Object.assign(e,g.proposal),this.activeProposal&&Object.assign(this.activeProposal,g.proposal);const y=this.proposals.findIndex(T=>T._id===g.proposal._id);y>=0?this.proposals[y]=g.proposal:this.proposals.unshift(g.proposal)}o.remove(),alert(`✅ Action Authorized!
Proposal ${e.ref} has been officially recorded and approved with Admin PIN.`),typeof a=="function"&&a()}catch(A){c.textContent=A.message||"Incorrect Admin PIN / Passcode",c.style.display="block",p.select(),w.disabled=!1,w.textContent="Authorize & Sign"}}}async showSendToClientModal(e,t){(!this.clients||!this.clients.length)&&await this.loadClients();const a=this.clients||[],r=e.status==="approved"||e.status==="with_client"||e.approval&&e.approval.decision==="approved"&&e.approval.pinVerified;let i=null;e.clientId&&(i=a.find(g=>String(g._id)===String(e.clientId))),!i&&e.client&&e.client!=="Client"&&(i=a.find(g=>g.name&&g.name.trim().toLowerCase()===e.client.trim().toLowerCase()));const o=document.createElement("div");o.className="modal-backdrop",o.style.cssText="position:fixed;inset:0;background:rgba(15,23,42,0.65);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px;",o.innerHTML=`
      <div class="card ps-send-client-modal" style="width:100%;max-width:560px;padding:26px;box-shadow:var(--shadow-xl);border:1px solid var(--border-sm);animation:modalFade 0.2s ease;max-height:92vh;overflow-y:auto;">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
          <div style="width:44px;height:44px;border-radius:12px;background:linear-gradient(135deg, #0F2A4A, #1E4A7E);color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">
            📤
          </div>
          <div>
            <h3 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">Send Proposal to Client</h3>
            <p class="muted small" style="margin:2px 0 0 0;">Select a client saved in CI360 to deliver this proposal and enable portal access.</p>
          </div>
        </div>

        <div style="background:var(--bg-elevated);border-radius:var(--r-md);padding:12px 14px;margin-bottom:16px;font-size:13px;border-left:3px solid var(--gold-500);">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span class="muted">Proposal Reference:</span>
            <strong>${l(e.ref)}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span class="muted">Proposal Title:</span>
            <span style="font-weight:600;color:var(--text-1);">${l(e.title||"Untitled Proposal")}</span>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span class="muted">Current Status:</span>
            <span>${this.renderStatusBadge(e)}</span>
          </div>
        </div>

        <div id="ps-send-form-body">
          <div style="margin-bottom:14px;">
            <label class="label" style="font-weight:700;display:flex;align-items:center;justify-content:space-between;">
              <span>Select Client from Software <span style="color:var(--red-500)">*</span></span>
              <span class="muted small" style="font-weight:normal;">${a.length} clients in database</span>
            </label>
            <select id="ps-modal-client-select" class="input" style="font-size:14px;font-weight:600;padding:10px 12px;cursor:pointer;background:var(--bg-elevated);">
              <option value="">-- Choose a saved client --</option>
              ${a.map(g=>{const y=i&&String(i._id)===String(g._id);return`<option value="${l(g._id)}" data-name="${l(g.name)}" ${y?"selected":""}>🏢 ${l(g.name)}</option>`}).join("")}
              <option value="__custom__" ${!i&&e.client&&e.client!=="Client"?"selected":""}>✏️ Custom / Other Client Name...</option>
            </select>
          </div>

          <div id="ps-modal-client-custom-wrap" style="margin-bottom:14px; ${i&&!(!i&&e.client&&e.client!=="Client")?"display:none;":""}">
            <label class="label">Client Organisation Name <span style="color:var(--red-500)">*</span></label>
            <input type="text" id="ps-modal-client-name" class="input" value="${l(i?i.name:e.client||"")}" placeholder="e.g. Acme Corporation">
          </div>

          <div class="grid grid-2" style="margin-bottom:14px;">
            <div>
              <label class="label">Client Short Name (for Proposal text)</label>
              <input type="text" id="ps-modal-client-short" class="input" value="${l(e.clientShort||"")}" placeholder="e.g. Acme">
            </div>
            <div>
              <label class="label">Contact Designation / Title</label>
              <input type="text" id="ps-modal-contact-role" class="input" value="${l(e.contactRole||"")}" placeholder="e.g. VP Marketing">
            </div>
          </div>

          <div class="grid grid-2" style="margin-bottom:14px;">
            <div>
              <label class="label">Primary Contact Person</label>
              <input type="text" id="ps-modal-contact-name" class="input" value="${l(e.contact||"")}" placeholder="e.g. Rajesh Sharma">
            </div>
            <div>
              <label class="label">Contact Email (Portal Login & Alerts)</label>
              <input type="email" id="ps-modal-contact-email" class="input" value="${l(e.contactEmail||"")}" placeholder="contact@organisation.com">
            </div>
          </div>

          <div style="margin-bottom:14px;">
            <label class="label">Delivery Message / Audit Note</label>
            <textarea id="ps-modal-send-note" class="input" rows="2" placeholder="Message accompanying the proposal delivery...">Sent to client for online review and sign-off</textarea>
          </div>

          ${r?"":`
            <div style="margin-bottom:16px;padding:12px;background:rgba(217,119,6,0.1);border:1px solid rgba(217,119,6,0.3);border-radius:var(--r-md);">
              <label class="label" style="color:var(--amber-700);font-weight:700;margin-bottom:4px;">🔐 Admin PIN Authorization Required</label>
              <p class="muted small" style="margin:0 0 8px 0;">This proposal has not been internally approved yet. Enter your secure Admin PIN to authorize and release it to the client.</p>
              <input type="password" id="ps-modal-admin-pin" class="input" placeholder="Admin PIN" maxlength="8" style="font-family:var(--font-mono);max-width:200px;font-size:16px;letter-spacing:2px;">
            </div>
          `}

          <div id="ps-modal-send-error" style="color:var(--red-500);font-size:13px;margin-bottom:12px;display:none;"></div>

          <div style="display:flex;gap:10px;justify-content:flex-end;">
            <button type="button" class="btn" id="ps-modal-send-cancel">Cancel</button>
            <button type="button" class="btn primary" id="ps-modal-send-submit" style="background:#0F2A4A;color:#FFFFFF;border-color:#0F2A4A;font-weight:700;">
              📤 Confirm & Send to Client
            </button>
          </div>
        </div>

        <div id="ps-modal-send-success" style="display:none;text-align:center;padding:12px 0;">
          <div style="font-size:44px;margin-bottom:10px;">🎉</div>
          <h3 style="margin:0 0 6px 0;font-size:19px;font-weight:800;color:var(--text-1);">Proposal Successfully Sent!</h3>
          <p class="muted small" style="margin:0 0 16px 0;" id="ps-modal-success-desc">The proposal is now marked <strong>With Client</strong> and directly accessible in their CI360 portal.</p>

          <div style="background:var(--bg-elevated);border:1px solid var(--border-sm);border-radius:var(--r-md);padding:14px;margin-bottom:18px;text-align:left;">
            <label class="label" style="font-weight:700;">Client Online Review & Sign-off Link</label>
            <div style="display:flex;gap:8px;margin-top:6px;">
              <input type="text" id="ps-modal-success-link" class="input" readonly style="font-family:var(--font-mono);font-size:12px;background:var(--bg-surface);">
              <button class="btn gold small" id="ps-modal-copy-link-btn" style="white-space:nowrap;">📋 Copy Link</button>
            </div>
          </div>

          <div style="display:flex;gap:10px;justify-content:center;">
            <a href="#" target="_blank" id="ps-modal-open-link-btn" class="btn" style="text-decoration:none;">🔗 Open Review Page</a>
            <button class="btn primary" id="ps-modal-success-done-btn" style="font-weight:700;">Done</button>
          </div>
        </div>
      </div>
    `,document.body.append(o);const p=o.querySelector("#ps-modal-client-select"),u=o.querySelector("#ps-modal-client-custom-wrap"),c=o.querySelector("#ps-modal-client-name"),n=o.querySelector("#ps-modal-client-short"),m=o.querySelector("#ps-modal-contact-role"),d=o.querySelector("#ps-modal-contact-name"),f=o.querySelector("#ps-modal-contact-email"),h=o.querySelector("#ps-modal-send-note"),v=o.querySelector("#ps-modal-admin-pin"),w=o.querySelector("#ps-modal-send-error"),A=o.querySelector("#ps-modal-send-cancel"),D=o.querySelector("#ps-modal-send-submit");p.onchange=()=>{const g=p.value;if(!g){u.style.display="none";return}if(g==="__custom__")u.style.display="block",c.focus(),c.select();else{const y=a.find(T=>String(T._id)===String(g));if(y&&(u.style.display="none",c.value=y.name,!n.value||n.value==="Client")){const T=y.name.trim().split(/\s+/);n.value=T.length>1?T.map(N=>N[0]).join("").toUpperCase():T[0]}}},A.onclick=()=>o.remove(),D.onclick=async()=>{w.style.display="none";const g=p.value;let y=null,T="";if(!g){w.textContent="Please select a client from the dropdown menu.",w.style.display="block",p.focus();return}if(g==="__custom__"){if(T=c.value.trim(),!T){w.textContent="Please enter the client organisation name.",w.style.display="block",c.focus();return}}else{const S=a.find(F=>String(F._id)===String(g));y=S?S._id:g,T=S?S.name:c.value.trim()}const N=v?v.value.trim():"";if(!r&&!N){w.textContent="Please enter your Admin PIN to authorize and release this proposal.",w.style.display="block",v&&v.focus();return}D.disabled=!0,D.textContent="Sending to Client…";try{let S=e._id||this.activeProposal?._id;if((!S||S==="undefined")&&(this.activeProposal&&(this.activeProposal.client=T,this.activeProposal.clientId=y,this.activeProposal.clientShort=n.value.trim()||this.activeProposal.clientShort),await this.saveActiveProposal(!0),S=this.activeProposal?._id,S&&(e._id=S)),!S||S==="undefined")throw new Error("Please ensure proposal is saved before sending to client.");!r&&N&&(D.textContent="Authorizing with PIN…",await B(`/proposals/${S}/approve`,{pin:N,note:h.value.trim()||"Approved for release to client",action:"Approved & Released with Admin PIN"})),D.textContent="Delivering…";const F=await B(`/proposals/${S}/send-to-client`,{clientId:y,client:T,clientShort:n.value.trim(),contact:d.value.trim(),contactRole:m.value.trim(),contactEmail:f.value.trim(),note:h.value.trim()});if(F.proposal){Object.assign(e,F.proposal),this.activeProposal&&String(this.activeProposal._id)===String(F.proposal._id)&&Object.assign(this.activeProposal,F.proposal);const Q=this.proposals.findIndex(st=>String(st._id)===String(F.proposal._id));Q>=0?this.proposals[Q]=F.proposal:this.proposals.unshift(F.proposal)}M("Proposal sent to client! 📤"),o.querySelector("#ps-send-form-body").style.display="none";const E=o.querySelector("#ps-modal-send-success");E.style.display="block";const I=`${window.location.origin}/proposal?p=${F.shareId||F.proposal?.shareId}`,k=o.querySelector("#ps-modal-success-link"),z=o.querySelector("#ps-modal-copy-link-btn"),U=o.querySelector("#ps-modal-open-link-btn"),X=o.querySelector("#ps-modal-success-done-btn");k.value=I,U.href=I,navigator.clipboard.writeText(I).catch(()=>{}),z.onclick=()=>{navigator.clipboard.writeText(I).then(()=>{z.textContent="✅ Copied!",setTimeout(()=>{z.textContent="📋 Copy Link"},2e3)}).catch(()=>{k.select()})};const Y=o.querySelector("#ps-modal-success-desc");Y&&(Y.innerHTML=`Proposal sent to <strong>${l(T)}</strong>! It is now marked <strong>With Client</strong> and directly accessible in their CI360 portal.`),X.onclick=()=>{o.remove(),typeof t=="function"&&t(F.proposal||e)}}catch(S){w.textContent=S.message||"Failed to send proposal to client",w.style.display="block",D.disabled=!1,D.textContent="📤 Confirm & Send to Client"}}}renderRateCardView(e){if(!this.rateDoc)return;const t=this.rateDoc.items||[],a=this.rateDoc.packages||[];e.innerHTML=`
      <div class="card" style="margin-bottom:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">Rate Card Catalog & Pre-configured Packages</h3>
            <p class="muted small" style="margin:2px 0 0 0;">All proposal lines price from these standard deliverables and packages. Pricing in INR and USD.</p>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn small primary" id="ps-save-ratecard-btn">Save Rate Card Changes</button>
          </div>
        </div>
      </div>

      <!-- Packages Section -->
      <div class="card" style="margin-bottom:18px;">
        <h3 style="font-size:16px;font-weight:700;margin:0 0 12px 0;">Standard Service Packages (${a.length})</h3>
        <div class="grid grid-2">
          ${a.map(o=>`
            <div class="card" style="background:var(--bg-elevated);border:1px solid var(--border-sm);padding:14px;margin:0;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px;">
                <strong style="font-size:15px;color:var(--text-1);">${l(o.service)}</strong>
                <span class="badge ${o.billing==="monthly"?"blue":"green"}">${l(o.billing)}</span>
              </div>
              <p class="small muted" style="margin:0 0 8px 0;">${l(o.desc)}</p>
              <div style="font-size:12.5px;color:var(--text-2);">
                <span>Discount: <strong>${o.packDisc}%</strong></span> •
                <span>Components: <strong>${o.components.length} items</strong></span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- All Deliverable Services -->
      <div class="card" style="padding:0;overflow:hidden;">
        <div style="padding:14px 18px;background:var(--bg-elevated);display:flex;align-items:center;justify-content:space-between;">
          <strong style="font-size:15px;color:var(--text-1);">All Rate Card Services (${t.length} items)</strong>
          <input type="text" class="input" id="ps-rate-filter" placeholder="Filter items..." style="max-width:240px;height:32px;font-size:13px;">
        </div>
        <div class="scroll">
          <table class="table" style="width:100%;font-size:13px;margin:0;" id="ps-rate-table">
            <thead>
              <tr style="background:var(--bg-card);">
                <th>Category</th>
                <th>Service Name</th>
                <th>Unit</th>
                <th style="text-align:right;">INR (₹)</th>
                <th style="text-align:right;">USD ($)</th>
                <th>Inclusions</th>
                <th>Tag</th>
              </tr>
            </thead>
            <tbody>
              ${t.map(o=>`
                <tr data-rate-row="${l((o.service+" "+o.category).toLowerCase())}">
                  <td><span class="badge gray">${l(o.category)}</span></td>
                  <td><strong>${l(o.service)}</strong></td>
                  <td class="muted">${l(o.unit)}</td>
                  <td style="text-align:right;font-weight:700;font-variant-numeric:tabular-nums;">${mt(o.inr)}</td>
                  <td style="text-align:right;font-variant-numeric:tabular-nums;">$${o.usd||0}</td>
                  <td class="muted small" style="max-width:320px;">${l(o.inc)}</td>
                  <td>${o.tag?`<span class="badge blue">${l(o.tag)}</span>`:"—"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;const r=e.querySelector("#ps-rate-filter");r&&(r.oninput=()=>{const o=r.value.toLowerCase().trim();e.querySelectorAll("tr[data-rate-row]").forEach(p=>{p.style.display=!o||p.dataset.rateRow.includes(o)?"":"none"})});const i=e.querySelector("#ps-save-ratecard-btn");i&&(i.onclick=async()=>{i.disabled=!0,i.textContent="Saving…";try{await rt("/proposals/ratecard",this.rateDoc),alert("Rate card updated successfully!")}catch(o){alert("Error: "+o.message)}finally{i.disabled=!1,i.textContent="Save Rate Card Changes"}})}renderAuditTrailView(e){const t=[];this.proposals.forEach(a=>{(a.approvalHistory||[]).forEach(r=>{t.push({...r,proposalRef:a.ref,proposalClient:a.client,proposalId:a._id})})}),t.sort((a,r)=>new Date(r.timestamp)-new Date(a.timestamp)),e.innerHTML=`
      <div class="card" style="margin-bottom:18px;">
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
          <div>
            <h3 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">🔐 System-wide Admin PIN Authorization Audit Trail</h3>
            <p class="muted small" style="margin:2px 0 0 0;">Complete security register recording admin identity, date, time, and proposal actions.</p>
          </div>
          <button class="btn small" id="ps-refresh-audit-btn">🔄 Refresh Log</button>
        </div>
      </div>

      <div class="card" style="padding:0;overflow:hidden;">
        <div class="scroll">
          <table class="table" style="width:100%;font-size:13px;margin:0;">
            <thead>
              <tr style="background:var(--bg-elevated);">
                <th>Date & Time</th>
                <th>Admin Name & Identity</th>
                <th>Role</th>
                <th>Proposal & Client</th>
                <th>Action Taken</th>
                <th>PIN Gate Status</th>
                <th>Content Fingerprint</th>
                <th>Notes / Remarks</th>
              </tr>
            </thead>
            <tbody>
              ${t.length===0?`
                <tr><td colspan="8" class="muted" style="text-align:center;padding:36px;">No admin PIN actions logged yet. Authorize a proposal to create an audit record.</td></tr>
              `:t.map(a=>`
                <tr>
                  <td style="white-space:nowrap;font-weight:600;">${W(a.timestamp)}</td>
                  <td>
                    <strong>${l(a.adminName)}</strong>
                    <div class="muted small">${l(a.adminEmail||"admin")}</div>
                  </td>
                  <td><span class="badge gray">${l(a.adminRole||"superadmin")}</span></td>
                  <td>
                    <strong>${l(a.proposalClient)}</strong>
                    <div class="muted small">${l(a.proposalRef)}</div>
                  </td>
                  <td><span class="badge blue">${l(a.action)}</span></td>
                  <td>
                    ${a.pinVerified?'<span class="badge green">🔐 PIN Verified</span>':'<span class="badge gray">Standard</span>'}
                  </td>
                  <td>
                    <code style="font-size:11px;background:var(--bg-elevated);padding:2px 5px;border-radius:4px;">${l((a.hash||"").slice(0,8))}</code>
                  </td>
                  <td class="muted small">${l(a.note||"—")}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `,e.querySelector("#ps-refresh-audit-btn").onclick=()=>this.init()}renderSettingsView(e){const t=this.rateDoc&&this.rateDoc.settings||{};e.innerHTML=`
      <!-- Admin PIN Configuration Card -->
      <div class="card" style="margin-bottom:18px;border-top:3px solid var(--brand-600);">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
          <span style="font-size:26px;">🔐</span>
          <div>
            <h3 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">Admin Approval PIN / Passcode Configuration</h3>
            <p class="muted small" style="margin:2px 0 0 0;">Secure PIN entered by the administrator before any proposal can be approved, finalized, or released.</p>
          </div>
        </div>

        <div style="background:var(--bg-elevated);padding:14px 18px;border-radius:var(--r-md);margin-bottom:16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;">
            <div>
              <div style="font-weight:700;font-size:14px;color:var(--text-1);">
                Current Status: ${this.pinStatus.isConfigured?'<span style="color:var(--green-600);">Custom PIN Active ✓</span>':'<span style="color:var(--amber-600);">Default Initial PIN Active (3600)</span>'}
              </div>
              <div class="muted small" style="margin-top:2px;">
                ${this.pinStatus.lastUpdated?`Last updated: ${W(this.pinStatus.lastUpdated)} by ${l(this.pinStatus.updatedBy||"Admin")}`:"Using default startup PIN: 3600"}
              </div>
            </div>
            <button class="btn gold" id="ps-change-pin-toggle-btn">Set / Change Admin PIN</button>
          </div>
        </div>

        <div id="ps-change-pin-panel" style="display:none;padding:16px;border:1px solid var(--border-sm);border-radius:var(--r-md);background:var(--bg-card);margin-top:12px;">
          <h4 style="margin:0 0 12px 0;font-size:15px;color:var(--text-1);">Update Admin Approval PIN</h4>
          <form id="ps-update-pin-form" style="max-width:360px;">
            <div style="margin-bottom:12px;">
              <label class="label">Current PIN</label>
              <input type="password" class="input" id="ps-cur-pin" placeholder="${this.pinStatus.isConfigured?"Current PIN":"Enter 3600"}" required>
            </div>
            <div style="margin-bottom:12px;">
              <label class="label">New PIN (4–8 digits)</label>
              <input type="password" class="input" id="ps-new-pin" placeholder="New secure PIN" minlength="4" maxlength="8" required>
            </div>
            <div style="margin-bottom:14px;">
              <label class="label">Confirm New PIN</label>
              <input type="password" class="input" id="ps-confirm-pin" placeholder="Re-enter new PIN" minlength="4" maxlength="8" required>
            </div>
            <div id="ps-pin-update-err" style="color:var(--red-500);font-size:13px;margin-bottom:10px;display:none;"></div>
            <div style="display:flex;gap:8px;">
              <button type="submit" class="btn primary">Save New PIN</button>
              <button type="button" class="btn" id="ps-cancel-pin-btn">Cancel</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Company Agency Settings -->
      <div class="card">
        <h3 style="font-size:17px;font-weight:700;margin:0 0 14px 0;">Company Profile & Signatory Defaults</h3>
        <div class="grid grid-2">
          <div>
            <label class="label">Brand Name</label>
            <input type="text" class="input" id="ps-set-name" value="${l(t.name)}">
          </div>
          <div>
            <label class="label">Legal Entity Name</label>
            <input type="text" class="input" id="ps-set-legal" value="${l(t.legal)}">
          </div>
          <div>
            <label class="label">Signatory Name</label>
            <input type="text" class="input" id="ps-set-signatory" value="${l(t.signatory)}">
          </div>
          <div>
            <label class="label">Signatory Designation</label>
            <input type="text" class="input" id="ps-set-signRole" value="${l(t.signRole)}">
          </div>
          <div>
            <label class="label">Official Email</label>
            <input type="email" class="input" id="ps-set-email" value="${l(t.email)}">
          </div>
          <div>
            <label class="label">GSTIN</label>
            <input type="text" class="input" id="ps-set-gstin" value="${l(t.gstin)}">
          </div>
          <div class="span2">
            <label class="label">Registered Address</label>
            <input type="text" class="input" id="ps-set-address" value="${l(t.address)}">
          </div>
        </div>
        <div style="margin-top:16px;text-align:right;">
          <button class="btn primary" id="ps-save-settings-btn">Save Company Profile</button>
        </div>
      </div>
    `;const a=e.querySelector("#ps-change-pin-toggle-btn"),r=e.querySelector("#ps-change-pin-panel"),i=e.querySelector("#ps-cancel-pin-btn");a&&(a.onclick=()=>{r.style.display=r.style.display==="none"?"block":"none"}),i&&(i.onclick=()=>{r.style.display="none"});const o=e.querySelector("#ps-update-pin-form");o&&(o.onsubmit=async u=>{u.preventDefault();const c=e.querySelector("#ps-cur-pin").value.trim(),n=e.querySelector("#ps-new-pin").value.trim(),m=e.querySelector("#ps-confirm-pin").value.trim(),d=e.querySelector("#ps-pin-update-err");if(n!==m){d.textContent="New PIN and Confirmation PIN do not match",d.style.display="block";return}try{await B("/proposals/pin/update",{currentPin:c,newPin:n}),alert("Admin PIN updated successfully!"),this.init()}catch(f){d.textContent=f.message||"Failed to update PIN",d.style.display="block"}});const p=e.querySelector("#ps-save-settings-btn");p&&(p.onclick=async()=>{t.name=e.querySelector("#ps-set-name").value,t.legal=e.querySelector("#ps-set-legal").value,t.signatory=e.querySelector("#ps-set-signatory").value,t.signRole=e.querySelector("#ps-set-signRole").value,t.email=e.querySelector("#ps-set-email").value,t.gstin=e.querySelector("#ps-set-gstin").value,t.address=e.querySelector("#ps-set-address").value,p.disabled=!0,p.textContent="Saving…";try{await rt("/proposals/ratecard",{settings:t}),alert("Company profile saved successfully!")}catch(u){alert("Error: "+u.message)}finally{p.disabled=!1,p.textContent="Save Company Profile"}})}}function Lt(s,e={}){const t=new Et(s,e);return t.init(),t}export{Et as ProposalStudioController,G as docModel,tt as exportPdfDoc,Z as exportWordDocx,Lt as initProposalStudio,nt as paperHTML,Tt as printProposalDocument};
