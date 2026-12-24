(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const n of o)if(n.type==="childList")for(const a of n.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const n={};return o.integrity&&(n.integrity=o.integrity),o.referrerPolicy&&(n.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?n.credentials="include":o.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function s(o){if(o.ep)return;o.ep=!0;const n=t(o);fetch(o.href,n)}})();(function(){try{if(typeof window<"u"&&window.location.pathname.endsWith(".html")){let i=window.location.pathname.slice(0,-5);i==="/index"&&(i="/"),window.history.replaceState(null,"",(i||"/")+window.location.search+window.location.hash)}}catch{}})();const oe="/api";function q(){try{return localStorage.getItem("ci360_token")||sessionStorage.getItem("ci360_token")||null}catch{return null}}function P(){try{const e=localStorage.getItem("ci360_user")||sessionStorage.getItem("ci360_user");return e?JSON.parse(e):null}catch{return null}}function se(e,i){try{if(e&&(localStorage.setItem("ci360_token",e),sessionStorage.setItem("ci360_token",e)),i){const t=JSON.stringify(i);localStorage.setItem("ci360_user",t),sessionStorage.setItem("ci360_user",t)}}catch{}}function be(){try{localStorage.removeItem("ci360_token"),localStorage.removeItem("ci360_user"),sessionStorage.removeItem("ci360_token"),sessionStorage.removeItem("ci360_user")}catch{}}function Ge(e){const i=q(),t=P();if(!i||!t)return be(),typeof window<"u"&&window.location.pathname!=="/login"&&(window.location.href="/login"),null;const s=t.role==="superadmin"||t.role==="admin",o=t.name&&t.name.toLowerCase().includes("ekta")||t.email&&t.email.toLowerCase().includes("ekta");if(e&&t.role!==e&&!s){if((t.role==="accounts"||o)&&(e==="accounts"||e==="employee"))return t;const n=s?"/admin":t.role==="accounts"||o?"/accounts":t.role==="employee"?"/employee":t.role==="client"?"/client":null;if(!n)return typeof window<"u"&&window.location.pathname!=="/login"&&(window.location.href="/login"),null;if(typeof window<"u"&&!window.location.pathname.startsWith(n))return window.location.href=n,null}return t}async function j(e,i={}){const t=q(),s=Object.assign({"Content-Type":"application/json"},i.headers||{});t&&(s.Authorization="Bearer "+t);const o=await fetch(oe+e,Object.assign({},i,{headers:s}));let n=null;try{n=await o.json()}catch{}if(o.status===401){if(e==="/auth/login"||e.includes("/auth/login"))throw new Error(n&&n.error||"Invalid username/email or password.");if(e.includes("/notifications")||e.includes("/subscribe")||e.includes("/vapid"))throw new Error(n&&n.error||"Unauthorized");if(t&&!i._isRetry&&e!=="/auth/refresh")try{const a=await fetch(oe+"/auth/refresh",{headers:{Authorization:"Bearer "+t,"Content-Type":"application/json"}});if(a.ok){const r=await a.json();if(r&&r.token&&r.user){se(r.token,r.user);const c=Object.assign({},i.headers||{},{Authorization:"Bearer "+r.token}),d=Object.assign({},i,{headers:c,_isRetry:!0});return await j(e,d)}}}catch{}throw be(),typeof window<"u"&&!window.location.pathname.startsWith("/login")&&(window.location.href="/login?expired=1"),new Error(n&&n.error||"Session expired. Please sign in again.")}if(!o.ok)throw new Error(n&&n.error||"Server status "+o.status+" — Backend waking up, please retry in 10s.");return i.method&&i.method!=="GET"&&!e.includes("/notifications")&&typeof window<"u"&&typeof window.ci360FetchNotifications=="function"&&setTimeout(()=>{try{window.ci360FetchNotifications()}catch{}},350),n}const W=e=>j(e,{method:"GET"}),ve=(e,i)=>j(e,{method:"POST",body:JSON.stringify(i)}),F=(e,i)=>j(e,{method:"PUT",body:JSON.stringify(i)}),Ke=(e,i)=>j(e,{method:"PATCH",body:JSON.stringify(i)}),X=e=>j(e,{method:"DELETE"}),Ye=e=>W("/archive"+(e?`?type=${encodeURIComponent(e)}`:"")),Qe=(e,i)=>ve(`/archive/restore/${e}/${i}`,{}),Xe=(e,i)=>X(`/archive/purge/${e}/${i}`),Ze=e=>X(`/archive/purge-all/${e}`);function ke(e){return e=Number(e)||0,"₹"+e.toLocaleString("en-IN",{maximumFractionDigits:0})}function et(e){return(Number(e)||0).toLocaleString("en-IN",{maximumFractionDigits:1})+" hrs"}function B(e){return e==null?"":String(e).replace(/[&<>"']/g,i=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[i])}function ae(e){return e?new Date(e).toISOString().slice(0,10):"—"}function D(){return localStorage.getItem("ci360_theme")||"light"}function Y(e){localStorage.setItem("ci360_theme",e),document.documentElement.setAttribute("data-theme",e),document.querySelectorAll(".theme-btn").forEach(n=>{n.classList.toggle("active",n.dataset.theme===e)});const i=document.getElementById("tudThemeToggleBtn");if(i){const n=i.querySelector(".tud-icon"),a=i.querySelector(".tud-label");n&&(n.textContent=e==="dark"?"☀️":"🌙"),a&&(a.textContent=`Switch to ${e==="dark"?"Light":"Dark"} Mode`)}const t=document.getElementById("tudMobileThemeIcon"),s=document.getElementById("tudMobileThemeText");t&&(t.textContent=e==="dark"?"☀️":"🌙"),s&&(s.textContent=e==="dark"?"Light Mode":"Dark Mode");const o=document.getElementById("mmsToggleThemeBtn");if(o){const n=o.querySelector("span");n&&(n.textContent=e==="dark"?"☀️ Light Mode":"🌙 Dark Mode")}}function Ue(){if(typeof document<"u"&&(document.body?.classList.contains("login-page")||window.location.pathname.includes("login")||document.querySelector(".login-box"))){document.documentElement.setAttribute("data-theme","dark");return}const e=D();document.documentElement.setAttribute("data-theme",e),document.querySelectorAll(".theme-btn").forEach(n=>{n.classList.toggle("active",n.dataset.theme===e)});const i=document.getElementById("tudThemeToggleBtn");if(i){const n=i.querySelector(".tud-icon"),a=i.querySelector(".tud-label");n&&(n.textContent=e==="dark"?"☀️":"🌙"),a&&(a.textContent=`Switch to ${e==="dark"?"Light":"Dark"} Mode`)}const t=document.getElementById("tudMobileThemeIcon"),s=document.getElementById("tudMobileThemeText");t&&(t.textContent=e==="dark"?"☀️":"🌙"),s&&(s.textContent=e==="dark"?"Light Mode":"Dark Mode");const o=document.getElementById("mmsToggleThemeBtn");if(o){const n=o.querySelector("span");n&&(n.textContent=e==="dark"?"☀️ Light Mode":"🌙 Dark Mode")}}try{Ue()}catch{}function I(e,i){const t=document.createElement("div");t.className="toast",t.style.borderLeftColor=i?"var(--red-500)":"var(--green-500)",t.textContent=(i?"⚠️  ":"✓  ")+e,document.body.appendChild(t),setTimeout(()=>{t.style.opacity="0",t.style.transform="translateY(10px)",setTimeout(()=>t.remove(),200)},2800)}function re(e){const i=document.createElement("div");return i.className="modal-bg",i.innerHTML=`<div class="modal">${e}</div>`,i.onclick=t=>{t.target===i&&i.remove()},document.body.appendChild(i),i}function te(){be(),window.location.href="/login?loggedOut=1"}if(typeof window<"u"&&!window.location.pathname.startsWith("/login")){const e=()=>{q()&&W("/auth/refresh").then(i=>{i&&i.token&&i.user&&se(i.token,i.user)}).catch(()=>{})};setTimeout(e,1200),window.addEventListener("focus",()=>{e()}),setInterval(e,10800*1e3)}let ie=null;async function $e(){if("serviceWorker"in navigator)try{ie=await navigator.serviceWorker.register("/sw.js",{scope:"/"}),console.log("CI360 Service Worker active:",ie.scope),typeof Notification<"u"&&Notification.permission==="granted"&&q()&&ne(ie).catch(()=>{})}catch(e){console.warn("CI360 Service Worker registration notice:",e)}}try{$e()}catch{}let Me=0,Pe=0;const J=new Set,Le=new Set;let De=!1;function Oe(e){try{const i=typeof P=="function"?P():null,t=i&&i._id?String(i._id):"default";return`${e}_${t}`}catch{return`${e}_default`}}function pe(){try{const e=Oe("ci360_alerted_ids"),i=localStorage.getItem(e);if(i){const t=JSON.parse(i);Array.isArray(t)&&t.forEach(s=>J.add(String(s)))}}catch{}}function de(){try{const e=Oe("ci360_alerted_ids"),i=Array.from(J).slice(-2e3);localStorage.setItem(e,JSON.stringify(i))}catch{}}typeof window<"u"&&window.addEventListener("storage",e=>{e.key&&e.key.includes("ci360_alerted_ids")&&pe()});let ee=null;function tt(){if(typeof window>"u")return;const e=()=>{try{const i=window.AudioContext||window.webkitAudioContext;i&&(ee||(ee=new i),ee.state==="suspended"&&ee.resume())}catch{}window.removeEventListener("touchstart",e,!0),window.removeEventListener("pointerdown",e,!0),window.removeEventListener("click",e,!0)};window.addEventListener("touchstart",e,!0),window.addEventListener("pointerdown",e,!0),window.addEventListener("click",e,!0)}tt();function le(){try{const e=Date.now();if(e-Me<2500)return;Me=e;const i=window.AudioContext||window.webkitAudioContext;if(!i)return;const t=ee||new i;t.state==="suspended"&&t.resume();const s=t.currentTime,o=t.createOscillator(),n=t.createGain();o.type="sine",o.frequency.setValueAtTime(587.33,s),n.gain.setValueAtTime(0,s),n.gain.linearRampToValueAtTime(.25,s+.02),n.gain.exponentialRampToValueAtTime(.001,s+.38),o.connect(n),n.connect(t.destination),o.start(s),o.stop(s+.38);const a=t.createOscillator(),r=t.createGain();a.type="sine",a.frequency.setValueAtTime(880,s+.12),r.gain.setValueAtTime(0,s+.12),r.gain.linearRampToValueAtTime(.28,s+.14),r.gain.exponentialRampToValueAtTime(.001,s+.6),a.connect(r),r.connect(t.destination),a.start(s+.12),a.stop(s+.6)}catch{}}function ce(){try{const e=Date.now();if(e-Pe<2500)return;Pe=e,"vibrate"in navigator&&navigator.vibrate([200,100,200,100,200])}catch{}}function ue(){try{if(localStorage.getItem("ci360_notif_enabled")==="false")return!1;if(typeof Notification<"u"&&Notification.permission==="granted")return!0}catch{}return!1}function Ce(){try{if(ue()||localStorage.getItem("ci360_notif_banner_dismissed")==="true"||localStorage.getItem("ci360_global_notif_banner_dismissed")||typeof Notification<"u"&&Notification.permission==="granted")return!0}catch{}return!1}async function V(){if(!("Notification"in window))return I("Your device browser does not support Web Notifications.",!0),!1;try{let e;try{e=await Notification.requestPermission()}catch{e=await new Promise(o=>Notification.requestPermission(o))}const i=document.getElementById("notifPermissionBanner"),t=document.getElementById("ci360GlobalNotifBanner");return t&&t.remove(),e==="granted"?(localStorage.setItem("ci360_notif_enabled","true"),ne().catch(()=>{}),i&&(i.classList.add("hidden"),i.style.setProperty("display","none","important"),i.remove()),I("Desktop notifications successfully enabled! 🔔"),le(),ce(),await G({title:"CI360 Desktop Alerts Active 🔔",message:"Instant notifications are now live on your computer and browser!",id:"ci360-perm-welcome-"+Date.now(),bypassDedup:!0}),!0):e==="denied"?(i&&(i.classList.add("hidden"),i.style.setProperty("display","none","important")),I("Notifications are blocked. In your browser (Chrome/Brave/Edge), click the lock or shield icon in the address bar to Allow notifications.",!0),!1):(i&&(i.classList.add("hidden"),i.style.setProperty("display","none","important")),I("Notification permission was not granted.",!0),!1)}catch(e){console.error("Notification permission request error:",e)}return!1}function it(e){typeof window>"u"||(localStorage.setItem("ci360_notif_enabled",e?"true":"false"),e&&"Notification"in window&&Notification.permission==="default"&&V())}async function G({title:e,message:i,type:t,id:s,url:o,bypassDedup:n=!1}){if(typeof window>"u"||localStorage.getItem("ci360_notif_enabled")==="false")return;const a=s?String(s):null;if(pe(),!n&&a&&J.has(a)||(a&&(J.add(a),de()),le(),ce(),!("Notification"in window)))return;if(Notification.permission!=="granted"){ye();return}const r=typeof window<"u"&&window.location?new URL("/logo.png",window.location.origin).href:"/logo.png",c=he(e)||"CI360 Alert",f={body:(i||"You have a new update in CI360.").slice(0,220),icon:r,badge:r,tag:a?`ci360-notif-${a}`:"ci360-alert-"+Date.now(),renotify:!0,requireInteraction:!0,silent:!1,vibrate:[200,100,200,100,200],data:{url:o||(typeof window<"u"?window.location.href:"/"),type:t||"general"}};let l=!1;try{const p=new Notification(c,f);p.onclick=h=>{try{h.preventDefault(),window.focus(),f.data&&f.data.url&&(window.location.href=f.data.url),p.close()}catch{}},l=!0}catch(p){console.warn("Direct window Notification notice:",p)}if("serviceWorker"in navigator)try{const p=ie||await navigator.serviceWorker.getRegistration();p&&p.showNotification&&(!l||document.visibilityState==="hidden")&&(await p.showNotification(c,f),l=!0)}catch(p){console.warn("Service worker showNotification notice:",p)}try{navigator.serviceWorker&&navigator.serviceWorker.controller&&navigator.serviceWorker.controller.postMessage({type:"SHOW_NOTIFICATION",title:c,options:f})}catch{}}function ye(){if(typeof window>"u"||typeof document>"u"||!("Notification"in window))return;const e=document.getElementById("ci360GlobalNotifBanner");if(Notification.permission==="granted"){e&&e.remove();return}if(Ce()){e&&e.remove();return}if(e)return;const i=window.innerWidth<=768||/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent||""),t=document.createElement("div");t.id="ci360GlobalNotifBanner",t.className="ci360-notif-prompt-banner",Notification.permission==="denied"?(t.style.cssText="position:relative;z-index:20;background:linear-gradient(90deg, rgba(239,68,68,0.18), rgba(220,38,38,0.12));border:1px solid rgba(239,68,68,0.4);border-radius:12px;padding:12px 16px;margin:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 4px 16px rgba(0,0,0,0.15);flex-wrap:wrap;",t.innerHTML=`
      <div style="display:flex;align-items:center;gap:12px;flex:1;min-width:240px;">
        <span style="font-size:24px;line-height:1;">⚠️</span>
        <div style="font-size:12.5px;color:var(--text-1);line-height:1.4;">
          <strong style="color:#ef4444;font-size:13.5px;display:block;margin-bottom:2px;">Notifications are Blocked in Your Browser</strong>
          <span>${i?"To get real-time alerts on your phone for tasks, tickets, chat & jobs, tap the lock/tune icon next to the address bar, set Notifications to Allow, then tap Check Again.":'To get desktop alerts for tasks, tickets, chat & jobs, click the lock/tune icon <strong style="color:var(--text-1);">🔒</strong> next to the URL in your browser address bar, set <strong>Notifications</strong> to <strong>Allow</strong>, and click Check Again.'}</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <button type="button" id="ci360GlobalNotifCheckBtn" class="btn primary small" style="background:#ef4444;border-color:#ef4444;font-weight:700;white-space:nowrap;padding:7px 14px;border-radius:8px;">🔄 Check Again</button>
        <button type="button" id="ci360GlobalNotifDismissBtn" class="btn ghost small" style="color:var(--text-3);padding:4px 8px;font-size:14px;" title="Dismiss">✕</button>
      </div>
    `):(t.style.cssText="position:relative;z-index:20;background:linear-gradient(90deg, rgba(234,179,8,0.16), rgba(245,158,11,0.1));border:1px solid rgba(234,179,8,0.4);border-radius:12px;padding:12px 16px;margin:10px 14px;display:flex;align-items:center;justify-content:space-between;gap:12px;box-shadow:0 4px 16px rgba(0,0,0,0.12);flex-wrap:wrap;",t.innerHTML=`
      <div style="display:flex;align-items:center;gap:12px;flex:1;min-width:240px;">
        <span style="font-size:24px;line-height:1;">🔔</span>
        <div style="font-size:12.5px;color:var(--text-1);line-height:1.4;">
          <strong style="color:#d97706;font-size:13.5px;display:block;margin-bottom:2px;">${i?"Enable Instant Notifications":"Enable Desktop Notifications"}</strong>
          <span>${i?"Get real-time alerts on your phone for tasks, tickets, team chat & jobs across all dashboards.":"Get real-time desktop popups on your computer for tasks, tickets, team chat & jobs across all dashboards."}</span>
        </div>
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <button type="button" id="ci360GlobalNotifEnableBtn" class="btn primary small" style="background:#d97706;border-color:#d97706;font-weight:700;white-space:nowrap;padding:7px 16px;border-radius:8px;">${i?"🔔 Turn On Alerts":"🔔 Turn On Notifications"}</button>
        <button type="button" id="ci360GlobalNotifDismissBtn" class="btn ghost small" style="color:var(--text-3);padding:4px 8px;font-size:14px;" title="Dismiss">✕</button>
      </div>
    `);const s=document.querySelector(".app-main")||document.body,o=s.querySelector(".app-topbar");o&&o.nextSibling?s.insertBefore(t,o.nextSibling):s.firstChild?s.insertBefore(t,s.firstChild):s.appendChild(t);const n=t.querySelector("#ci360GlobalNotifEnableBtn"),a=t.querySelector("#ci360GlobalNotifCheckBtn"),r=t.querySelector("#ci360GlobalNotifDismissBtn");n&&(n.onclick=async c=>{c.stopPropagation(),t.remove(),localStorage.setItem("ci360_notif_enabled","true"),await V()&&I("Notifications enabled successfully! 🔔")}),a&&(a.onclick=c=>{c.stopPropagation(),t.remove(),Notification.permission==="granted"?(localStorage.setItem("ci360_notif_enabled","true"),I("Notifications are now allowed! 🔔"),G({title:"CI360 Alerts Active 🔔",message:"Notifications are working on this device!",id:"test-check-"+Date.now(),bypassDedup:!0})):(ye(),I("Still blocked. Please change permission to Allow in your browser URL bar.",!0))}),r&&(r.onclick=c=>{c.stopPropagation(),t.remove(),localStorage.setItem("ci360_notif_banner_dismissed","true"),localStorage.setItem("ci360_global_notif_banner_dismissed",String(Date.now()))})}function ot(e){const i="=".repeat((4-e.length%4)%4),t=(e+i).replace(/-/g,"+").replace(/_/g,"/"),s=window.atob(t),o=new Uint8Array(s.length);for(let n=0;n<s.length;++n)o[n]=s.charCodeAt(n);return o}async function ne(e=null){try{if(typeof window>"u"||!("serviceWorker"in navigator)||!("PushManager"in window)||typeof Notification>"u"||Notification.permission!=="granted"||!q())return null;const t="serviceWorker"in navigator?navigator.serviceWorker.ready:Promise.resolve(null),s=new Promise(a=>setTimeout(()=>a(null),1e4)),o=e||ie||await Promise.race([t,s]);if(!o||!o.pushManager)return null;let n=await o.pushManager.getSubscription();if(!n){const a=await W("/notifications/vapid-public-key").catch(()=>null),r=a&&a.publicKey?a.publicKey:"BLU6W-Tq2_DQaI2HiUJujMzdddeVd52DUTtgxHVeLTywkctQIggkk5R3ZclRlJrhPfEwjH7Sq9sas5d5GSmqS5Q";n=await o.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:ot(r)})}if(n){const a=/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);return await j("/notifications/subscribe",{method:"POST",body:JSON.stringify({subscription:n.toJSON?n.toJSON():n,deviceType:a?"mobile":"desktop"})}).catch(r=>{console.warn("Push subscription sync notice:",r.message)}),console.log("CI360 Web Push active for background & closed-site alerts."),n}}catch(i){console.warn("Push subscription registration notice:",i.message)}return null}if(typeof window<"u"&&(window.triggerSystemNotification=G,window.requestNotificationPermission=V,window.registerPushSubscription=ne,"Notification"in window)){const e=()=>{Notification.permission==="default"&&Notification.requestPermission().then(i=>{i==="granted"&&localStorage.setItem("ci360_notif_enabled","true")}).catch(()=>{}),window.removeEventListener("click",e,!0),window.removeEventListener("touchstart",e,!0)};window.addEventListener("click",e,!0),window.addEventListener("touchstart",e,!0)}function he(e){return e?String(e).replace(/^[\p{Extended_Pictographic}\u2000-\u3300\uD800-\uDFFF\uFE00-\uFE0F\s]+/u,"").trim()||e:""}function nt(){if(typeof document>"u")return null;let e=document.getElementById("ci360FloatingContainer");return e||(e=document.createElement("div"),e.id="ci360FloatingContainer",e.className="ci360-floating-container",document.body.appendChild(e)),e}function ze({id:e,title:i,message:t,type:s,time:o,actionText:n,onAction:a,persistent:r=!1,timeout:c=4500}){const d=nt();if(!d)return;const f=`ci360-pop-${e||Math.random().toString(36).slice(2,9)}`;for(;d.firstChild;)try{d.removeChild(d.firstChild)}catch{}let l="🔔",p="info",h="View",v="";const y=(s||"").toLowerCase(),m=(t||"").toLowerCase();y.includes("chat_message")||y.includes("chat")||y.includes("message")?(l="💬",p="info",h="Open Chat",v="teambonding"):y.includes("game_challenge")||y.includes("game")||y.includes("invitation")||y.includes("challenge")?(l="🎮",p="warning",h="View Game",v="teambonding"):y.includes("invoice_overdue")?(l="🚨",p="critical",h="View Invoice",v="billing"):y.includes("invoice_paid")||y.includes("payment")?(l="💳",p="success",h="View Billing",v="billing"):y.includes("invoice")?(l="🧾",p="info",h="View Invoice",v="billing"):y.includes("job")&&(m.includes("overdue")||y.includes("overdue"))?(l="⚠️",p="critical",h="View Job",v="jobs"):y.includes("job")&&m.includes("due today")?(l="⏳",p="warning",h="View Job",v="jobs"):y.includes("job_created")||y.includes("job")||y.includes("status")?(l="📋",p="info",h="View Job",v="jobs"):y.includes("task")&&(m.includes("overdue")||y.includes("overdue"))?(l="⚠️",p="critical",h="View Planner",v="dailytasks"):y.includes("task_completed")?(l="✅",p="success",h="View Planner",v="dailytasks"):y.includes("task")?(l="📅",p="info",h="Open Planner",v="dailytasks"):y.includes("ticket_under_review")||y.includes("ticket")&&m.includes("under review")?(l="🔍",p="warning",h="Review Ticket",v="tickets"):y.includes("ticket_resolved")||y.includes("ticket_completed")||y.includes("ticket")&&m.includes("completed")?(l="✅",p="success",h="View Ticket",v="tickets"):y.includes("ticket")?(l="🎫",p="info",h="View Ticket",v="tickets"):y.includes("target")&&(l="🎯",p="success",h="View Targets",v="targets");const x=n||h;let g=he(i||"Notification");l&&g.startsWith(l)&&(g=g.slice(l.length).trim());const u=document.createElement("div");u.id=f,u.className=`ci360-popup-card ci360-priority-${p}`,u.innerHTML=`
    <div class="ci360-popup-body">
      <div class="ci360-popup-header">
        <div class="ci360-popup-header-left">
          <span class="ci360-popup-icon">${l}</span>
          <span class="ci360-popup-title">${B(g||"Notification")}</span>
        </div>
        <div class="ci360-popup-header-right">
          ${x?`<button type="button" class="ci360-popup-action-btn">${x}</button>`:""}
          <button type="button" class="ci360-popup-close-btn" aria-label="Dismiss">✕</button>
        </div>
      </div>
      ${t?`<div class="ci360-popup-message">${B(t||"")}</div>`:""}
    </div>
  `,le(),ce();const C=async()=>{if(e){try{await X(`/notifications/${e}`)}catch{}typeof window.ci360RemoveNotifFromUI=="function"&&window.ci360RemoveNotifFromUI(e)}},E=()=>{u.style.opacity="0",u.style.transform="translateY(-6px) scale(0.97)",setTimeout(()=>{try{u.remove()}catch{}},180),C()},A=u.querySelector(".ci360-popup-close-btn");A&&(A.onclick=b=>{b.stopPropagation(),E()});const L=()=>{if(typeof a=="function")a();else if(v&&typeof window.ci360NavTab=="function"){const b=typeof P=="function"?P():null;let $=v;b&&b.role==="employee"&&($==="jobs"||$==="myjobs")&&($="myjobs"),window.ci360NavTab($)}C(),E()},k=u.querySelector(".ci360-popup-action-btn");for(k&&(k.onclick=b=>{b.stopPropagation(),L()}),u.style.cursor="pointer",u.onclick=b=>{b.target.closest(".ci360-popup-close-btn")||L()};d.children.length>=1;){const b=d.firstChild;b&&d.removeChild(b)}d.appendChild(u),r||setTimeout(()=>{document.body.contains(u)&&E()},c||4500)}function je(e=[]){if(!e||!e.length)return;const i=sessionStorage.getItem("ci360_client_overdue_dismissed");if(i&&Date.now()-Number(i)<2700*1e3)return;const t=e.reduce((r,c)=>r+(Number(c.pendingAmount||c.totalAmount)||0),0),s=`
    <div class="ci360-overdue-modal-card">
      <div class="ci360-overdue-header">
        <div class="ci360-overdue-alert-icon">⚠️</div>
        <div>
          <h2 style="margin:0;font-size:17px;font-weight:800;color:var(--red-600)">Action Required: Overdue Invoices</h2>
          <p style="margin:4px 0 0;font-size:12.5px;color:var(--text-3);line-height:1.4">
            You have outstanding balances past due date. Please process settlement to keep active deliverables on track.
          </p>
        </div>
      </div>

      <div class="ci360-overdue-amount-box">
        <div>
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.5px;color:var(--text-4);font-weight:700">Total Outstanding Overdue</div>
          <div style="font-size:24px;font-weight:900;color:var(--red-600);margin-top:2px">${ke(t)}</div>
        </div>
        <span class="badge red" style="font-size:11px;padding:5px 10px">${e.length} Overdue Invoice${e.length>1?"s":""}</span>
      </div>

      <div class="ci360-overdue-list">
        ${e.map(r=>{const c=r.dueDate?new Date(r.dueDate):new Date,d=Math.max(1,Math.floor((Date.now()-c.getTime())/(1e3*60*60*24)));return`
            <div class="ci360-overdue-item">
              <div>
                <strong style="font-size:13px;color:var(--text-1)">${B(r.invoiceNumber)}</strong>
                <div style="font-size:11.5px;color:var(--text-4);margin-top:2px">
                  Due: ${ae(r.dueDate)} <span style="color:var(--red-600);font-weight:700">(${d}d overdue)</span>
                </div>
              </div>
              <div style="text-align:right">
                <div style="font-size:14px;font-weight:800;color:var(--red-600)">${ke(r.pendingAmount||r.totalAmount||0)}</div>
                <span class="badge red" style="font-size:9.5px;margin-top:2px">OVERDUE</span>
              </div>
            </div>`}).join("")}
      </div>

      <div class="ci360-overdue-bank-box">
        <div style="font-weight:700;font-size:12px;color:var(--text-1);margin-bottom:4px">Settlement Bank & UPI Details:</div>
        <div style="font-size:12px;color:var(--text-3);line-height:1.5">
          Bank: <strong>HDFC Bank</strong> | A/C: <strong>50200088992211</strong><br>
          IFSC: <strong>HDFC0001234</strong> | UPI: <strong>cognitoinnovo@hdfcbank</strong>
        </div>
      </div>

      <div class="ci360-overdue-actions">
        <button id="ci360OverdueRemindBtn" type="button" class="btn ghost" style="padding:10px 16px;font-size:12.5px">
          Remind Me Later
        </button>
        <button id="ci360OverduePayBtn" type="button" class="btn gold" style="padding:10px 20px;font-size:13px;font-weight:700">
          💳 View & Settle Invoices
        </button>
      </div>
    </div>
  `,o=re(s),n=o.querySelector("#ci360OverduePayBtn"),a=o.querySelector("#ci360OverdueRemindBtn");n&&(n.onclick=()=>{sessionStorage.setItem("ci360_client_overdue_dismissed",String(Date.now())),o.remove(),typeof window.ci360NavTab=="function"&&window.ci360NavTab("billing")}),a&&(a.onclick=()=>{sessionStorage.setItem("ci360_client_overdue_dismissed",String(Date.now())),o.remove()})}function qe(){return`
    <div class="notif-wrapper">
      <button id="notifBellBtn" type="button" class="notif-bell-btn" title="Notifications" aria-label="Notifications">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
        <span id="notifBadge" class="notif-badge" style="display:none">0</span>
      </button>
      <div id="notifBackdrop" class="notif-backdrop" style="display:none"></div>
      <div id="notifDropdown" class="notif-dropdown" style="display:none">
        <div class="notif-dropdown-header">
          <div class="notif-header-title">
            <span class="notif-header-bell">🔔</span>
            <span class="notif-header-heading">Notifications</span>
            <span id="notifUnreadBadge" class="notif-header-count" style="display:none"></span>
          </div>
          <div class="notif-header-actions">
            <button id="notifTestAlertBtn" type="button" class="btn ghost small notif-action-btn" title="Send a test notification to your desktop">🔔 Test Alert</button>
            <button id="markAllReadBtn" type="button" class="btn ghost small notif-action-btn">Mark Read</button>
            <button id="clearNotifBtn" type="button" class="btn ghost small notif-action-btn">Clear</button>
            <button id="notifCloseBtn" type="button" class="notif-mobile-close" aria-label="Close notifications">✕</button>
          </div>
        </div>

        ${!Ce()&&(typeof Notification>"u"||Notification.permission==="default")?`
        <div id="notifPermissionBanner" class="notif-perm-banner">
          <div class="npb-content">
            <span class="npb-icon">🔔</span>
            <div class="npb-text">
              <strong>Enable Phone & Browser Alerts</strong>
              <span>Get notified on this device when jobs or tasks are updated.</span>
            </div>
          </div>
          <div class="npb-actions">
            <button type="button" class="btn primary small npb-btn" id="notifEnableBtn">Enable</button>
            <button type="button" class="npb-close" id="notifDismissBannerBtn" aria-label="Dismiss">✕</button>
          </div>
        </div>`:""}

        <div class="notif-filters">
          <button type="button" class="notif-filter-btn active" data-filter="all">All</button>
          <button type="button" class="notif-filter-btn" data-filter="task">✅ Tasks</button>
          <button type="button" class="notif-filter-btn" data-filter="target">🎯 Targets</button>
          <button type="button" class="notif-filter-btn" data-filter="job">📋 Jobs</button>
          <button type="button" class="notif-filter-btn" data-filter="ticket">🎫 Tickets</button>
          <button type="button" class="notif-filter-btn" data-filter="chat">💬 Chat</button>
        </div>
        <div class="notif-list" id="notifList">
          <div class="empty" style="padding:24px 16px;font-size:12.5px;">Loading notifications…</div>
        </div>
      </div>
    </div>`}function Ie(e){return e?e.startsWith("chat")||e.startsWith("message")?"💬":e.startsWith("game")||e.startsWith("invitation")||e.startsWith("challenge")?"🎮":e.startsWith("task_completed")?"🎉":e.startsWith("task_due")?"⚡":e.startsWith("task")?"✅":e.startsWith("target_completed")?"🎉":e.startsWith("target")?"🎯":e.startsWith("job_due")?"⏳":e.startsWith("job")?"📋":e.startsWith("ticket_under_review")?"🔍":e.startsWith("ticket_resolved")||e.startsWith("ticket_completed")?"✅":e.startsWith("ticket")?"🎫":e.startsWith("status")?"🔄":e.startsWith("test")?"🧪":"🔔":"🔔"}function fe(e){if(!e)return"";const i=new Date(e),s=Math.floor((new Date-i)/1e3);if(s<60)return"Just now";const o=Math.floor(s/60);if(o<60)return`${o}m ago`;const n=Math.floor(o/60);if(n<24)return`${n}h ago`;const a=Math.floor(n/24);return a===1?"Yesterday":a<7?`${a}d ago`:ae(e)}function Se(e){if(!e)return;const i=Ie(e.type),t=(e.type||"").toLowerCase(),s=e.title||"Notification",o=e.message||"",n=e.createdAt?ae(e.createdAt)+" at "+new Date(e.createdAt).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}):"Recently",a=fe(e.createdAt),r=typeof P=="function"?P():null,c=r&&r.role==="employee";let d="Update",f="blue",l="",p="";const h=e.jobId||e.taskId||e.ticketId||e.targetId||null;t.includes("job")?(d="Job Deliverable",f="blue",p=c?"myjobs":"jobs",l=c?"Open in My Jobs 📋":"View Job 📁"):t.includes("chat")||t.includes("bonding_message")||t.includes("message")?(d="Team Chat",f="blue",p="teambonding",l="Open Chat & Lounge 💬"):t.includes("game")||t.includes("challenge")||t.includes("invitation")?(d="Game Challenge",f="purple",p="teambonding",l="Enter Game Lounge 🎮"):t.includes("task")?(d="Daily Planner",f="green",p="dailytasks",l="Open Daily Planner 📅"):t.includes("ticket")?(d="Support Ticket",f="brand",p="tickets",l="Open Support Tickets 🎫"):t.includes("target")?(d="Target Goal",f="gold",p="targets",l="View My Targets 🎯"):(t.includes("invoice")||t.includes("billing"))&&(d="Billing & Invoice",f="purple",p="billing",l="Open Billing 💳");const v=Array.isArray(e.attachments)&&e.attachments.length>0,y=re(`
    <div class="notif-detail-modal" style="padding:4px 0">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:14px;margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid var(--border-xs)">
        <div style="display:flex;align-items:center;gap:12px">
          <div style="width:44px;height:44px;border-radius:12px;background:var(--bg-elevated);border:1px solid var(--border-sm);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;box-shadow:var(--shadow-xs)">
            ${i}
          </div>
          <div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:3px;flex-wrap:wrap">
              <span class="badge ${f}" style="font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px">${d}</span>
              <span style="font-size:11.5px;color:var(--text-4)">${a}</span>
            </div>
            <div style="font-size:11px;color:var(--text-4)">${n}</div>
          </div>
        </div>
        <button type="button" class="btn ghost small notif-modal-close-btn" aria-label="Close" style="padding:4px 8px;font-size:16px;line-height:1;border-radius:6px;color:var(--text-3)">✕</button>
      </div>

      <h3 style="font-size:16.5px;font-weight:800;color:var(--text-1);margin:0 0 12px 0;line-height:1.35;letter-spacing:-0.3px">
        ${B(he(s))}
      </h3>

      <div style="background:var(--bg-elevated);border:1px solid var(--border-xs);border-radius:var(--r-md);padding:14px 16px;margin-bottom:16px;font-size:13.5px;color:var(--text-2);line-height:1.6;white-space:pre-wrap;word-break:break-word">
        ${B(o)}
      </div>

      ${v?`
        <div style="margin-bottom:16px">
          <div style="font-size:11.5px;font-weight:700;color:var(--text-3);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px">Attachments (${e.attachments.length})</div>
          ${ge(e.attachments,{title:"Attachments"})}
        </div>
      `:""}

      <div class="modal-actions" style="margin-top:20px;padding-top:14px;border-top:1px solid var(--border-xs);display:flex;justify-content:flex-end;align-items:center;gap:10px;flex-wrap:wrap">
        <button type="button" class="btn secondary notif-modal-dismiss-btn" style="font-weight:600">Close</button>
        ${p?`
          <button type="button" class="btn primary notif-modal-go-btn" style="font-weight:700;display:inline-flex;align-items:center;gap:6px">
            <span>${l}</span>
          </button>
        `:""}
      </div>
    </div>
  `),m=()=>y.remove(),x=y.querySelector(".notif-modal-close-btn"),g=y.querySelector(".notif-modal-dismiss-btn"),u=y.querySelector(".notif-modal-go-btn");x&&(x.onclick=m),g&&(g.onclick=m),u&&(u.onclick=()=>{m(),typeof window.ci360NavTab=="function"&&window.ci360NavTab(p,h)})}function Re(){const e=document.getElementById("notifBellBtn"),i=document.getElementById("notifDropdown"),t=document.getElementById("notifBadge"),s=document.getElementById("notifList"),o=document.getElementById("clearNotifBtn"),n=document.getElementById("markAllReadBtn"),a=document.getElementById("notifTestAlertBtn"),r=document.getElementById("notifEnableBtn"),c=document.getElementById("notifDismissBannerBtn"),d=document.getElementById("notifPermissionBanner"),f=document.getElementById("notifUnreadBadge");if(!e||!i)return;$e().then(()=>{ue()&&ne().catch(()=>{})}).catch(()=>{});function l(){const k=document.getElementById("notifPermissionBanner");k&&(k.classList.add("hidden"),k.style.setProperty("display","none","important"),k.remove())}function p(){if(Ce()){l();return}"Notification"in window&&(Notification.permission==="granted"||Notification.permission==="denied"?l():Notification.permission==="default"&&d&&d.style.setProperty("display","flex","important"))}p(),a&&(a.onclick=async k=>{if(k.stopPropagation(),!("Notification"in window)){I("Your browser does not support desktop notifications.",!0);return}if(Notification.permission==="default"){if(!await V())return}else if(Notification.permission==="denied"){I("Notifications are blocked in your browser. Click the lock/shield icon in the address bar to Allow notifications.",!0);return}le(),ce(),await G({title:"🔔 CI360 Desktop Alert Test",message:"Desktop notifications are working perfectly on your computer!",id:"test-manual-"+Date.now(),bypassDedup:!0}),I("Desktop notification sent! 🔔 Check your screen.")}),c&&(c.onclick=k=>{k.stopPropagation(),localStorage.setItem("ci360_notif_banner_dismissed","true"),l()}),r&&(r.onclick=async k=>{k.stopPropagation(),localStorage.setItem("ci360_notif_enabled","true"),l(),await V(),l()}),ue()&&ne(),window.__ci360PollInterval&&(clearInterval(window.__ci360PollInterval),window.__ci360PollInterval=null),pe();let h=[],v="all";function y(){if(!s)return;let k=h;if(v==="task"?k=h.filter(b=>(b.type||"").includes("task")):v==="target"?k=h.filter(b=>(b.type||"").includes("target")):v==="job"?k=h.filter(b=>(b.type||"").includes("job")):v==="ticket"?k=h.filter(b=>(b.type||"").includes("ticket")):v==="chat"&&(k=h.filter(b=>(b.type||"").includes("chat")||(b.type||"").includes("game")||(b.type||"").includes("bonding"))),k.length===0){s.innerHTML=`<div class="empty" style="padding:28px 16px;font-size:12.5px;color:var(--text-4)">No ${v==="all"?"":v+" "}notifications</div>`;return}s.innerHTML=k.map(b=>{const $=Ie(b.type);return`
        <div class="notif-item ${b.read?"":"unread"}" data-id="${b._id}" data-type="${B(b.type||"")}">
          <div class="notif-icon">${$}</div>
          <div style="flex:1;min-width:0">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:2px">
              <span style="font-weight:700;font-size:12.5px;color:var(--text-1);line-height:1.3">${B(he(b.title))}</span>
              <span style="font-size:10.5px;color:var(--text-4);white-space:nowrap">${fe(b.createdAt)}</span>
            </div>
            <div style="font-size:12px;color:var(--text-3);line-height:1.4">${B(b.message)}</div>
          </div>
          <div style="color:var(--text-4);font-size:16px;line-height:1;margin-top:2px;flex-shrink:0">›</div>
        </div>`}).join(""),s.querySelectorAll(".notif-item").forEach(b=>{b.onclick=async()=>{const $=b.dataset.id,_=h.find(S=>String(S._id)===String($));if($&&b.classList.contains("unread")){b.classList.remove("unread");try{await j(`/notifications/${$}/read`,{method:"PATCH"})}catch{}const S=h.filter(N=>!N.read&&String(N._id)!==String($)).length;t&&(t.style.display=S>0?"flex":"none",t.textContent=S>99?"99+":S),f&&(f.textContent=S>0?`${S} new`:"",f.style.display=S>0?"inline-block":"none")}if(E(),_)Se(_);else{const S=b.dataset.type,N=typeof P=="function"?P():null,z=N&&N.role==="employee";S&&S.includes("task")&&typeof window.ci360NavTab=="function"?window.ci360NavTab("dailytasks"):S&&S.includes("job")&&typeof window.ci360NavTab=="function"?window.ci360NavTab(z?"myjobs":"jobs"):S&&S.includes("ticket")&&typeof window.ci360NavTab=="function"?window.ci360NavTab("tickets"):S&&S.includes("target")&&typeof window.ci360NavTab=="function"?window.ci360NavTab("targets"):S&&(S.includes("chat")||S.includes("game")||S.includes("bonding"))&&typeof window.ci360NavTab=="function"&&window.ci360NavTab("teambonding")}}})}let m={jobs:0,tasks:0,invoices:0,tickets:0},x=!1;async function g(k=!1){try{const b=await W("/notifications");h=b.notifications||[];const $=b.unreadCount||0;if(t&&(t.textContent=$>99?"99+":$,t.style.display=$>0?"flex":"none"),f&&(f.textContent=$>0?`${$} new`:"",f.style.display=$>0?"inline-block":"none"),pe(),b.overdue&&b.overdue.invoices&&b.overdue.invoices.length>0){const S=typeof P=="function"?P():null;S&&S.role==="client"&&je(b.overdue.invoices)}if(b.syncTimestamps){const S=b.syncTimestamps;if(!x)m={...S},x=!0;else{const N=[];S.jobs>(m.jobs||0)&&N.push("jobs"),S.tasks>(m.tasks||0)&&N.push("tasks"),S.invoices>(m.invoices||0)&&N.push("invoices"),S.tickets>(m.tickets||0)&&N.push("tickets"),N.length>0&&(m={...S},window.dispatchEvent(new CustomEvent("ci360:dataUpdated",{detail:{changedKeys:N,syncTimestamps:S,overdue:b.overdue}})),typeof window.ci360TriggerAutoUpdate=="function"&&window.ci360TriggerAutoUpdate({changedKeys:N,syncTimestamps:S}))}}if(!De){const S=Date.now()-6e5;h.forEach(N=>{const z=String(N._id),Z=N.createdAt?new Date(N.createdAt).getTime():0;(N.read||Z<S)&&(Le.add(z),J.add(z))}),de(),De=!0}const _=h.filter(S=>!S.read&&!J.has(String(S._id)));if(_.length>0){const N="ci360_daily_alert_job_"+new Date().toISOString().slice(0,10);let z=!!localStorage.getItem(N);_.forEach(M=>{const R=String(M._id);Le.add(R),J.add(R)}),de(),_.slice(0,4).forEach((M,R)=>{setTimeout(async()=>{const w=String(M._id);let T=!0;(M.type==="job_due"||M.title&&M.title.includes("Job Due"))&&(z?T=!1:(localStorage.setItem(N,"true"),z=!0)),T&&(R===0&&ze({id:w,title:M.title||"CI360 Alert",message:M.message||"",type:M.type}),await G({title:M.title||"CI360 Alert",message:M.message||"",type:M.type,id:w,bypassDedup:!0}))},R*250)}),de(),window.dispatchEvent(new CustomEvent("ci360:dataUpdated",{detail:{newNotifications:_}})),typeof window.ci360TriggerAutoUpdate=="function"&&window.ci360TriggerAutoUpdate({newNotifications:_})}y()}catch{s&&h.length===0&&(s.innerHTML='<div style="padding:16px;color:var(--s-red-text);font-size:12px">Could not load notifications</div>')}}typeof window<"u"&&(window.ci360FetchNotifications=g,window.showInAppPopupAlert=ze,window.showClientOverdueInvoiceModal=je,window.ci360RemoveNotifFromUI=k=>{if(!k)return;const b=String(k);h=h.filter(_=>String(_._id)!==b);const $=h.filter(_=>!_.read).length;t&&(t.textContent=$>99?"99+":$,t.style.display=$>0?"inline-flex":"none"),f&&(f.textContent=$>0?`${$} unread`:"",f.style.display=$>0?"inline":"none"),y()}),g(),window.__ci360PollInterval=setInterval(g,6e3),window.addEventListener("focus",()=>g(!0)),window.addEventListener("beforeunload",()=>{window.__ci360PollInterval&&(clearInterval(window.__ci360PollInterval),window.__ci360PollInterval=null)}),i.querySelectorAll(".notif-filter-btn").forEach(k=>{k.onclick=b=>{b.stopPropagation(),i.querySelectorAll(".notif-filter-btn").forEach($=>$.classList.remove("active")),k.classList.add("active"),v=k.dataset.filter,y()}});const u=document.getElementById("notifBackdrop");function C(){i.style.display="flex",i.classList.add("open"),u&&(u.style.display="block",u.classList.add("open")),e.setAttribute("aria-expanded","true"),p();const k=document.getElementById("topbarUserDropdown");k&&(k.style.display="none"),g()}function E(){i.style.display="none",i.classList.remove("open"),u&&(u.style.display="none",u.classList.remove("open")),e.setAttribute("aria-expanded","false")}function A(){i.classList.contains("open")||i.style.display==="flex"||i.style.display==="block"?E():C()}window.ci360CloseNotifications=E;const L=document.getElementById("notifCloseBtn");L&&(L.onclick=k=>{k.stopPropagation(),E()}),u&&(u.onclick=k=>{k.stopPropagation(),E()}),e.onclick=k=>{k.stopPropagation(),A()},n&&(n.onclick=async k=>{k.stopPropagation();try{await j("/notifications/read",{method:"PATCH"}),t.style.display="none",f&&(f.textContent="",f.style.display="none"),h.forEach(b=>b.read=!0),y(),I("All notifications marked as read")}catch(b){I(b.message,!0)}}),window.__ci360NotifDocClickHandler&&document.removeEventListener("click",window.__ci360NotifDocClickHandler),window.__ci360NotifDocClickHandler=k=>{!i.contains(k.target)&&!e.contains(k.target)&&E()},document.addEventListener("click",window.__ci360NotifDocClickHandler),o&&(o.onclick=async k=>{k.stopPropagation();try{await X("/notifications"),h=[],s.innerHTML='<div class="empty" style="padding:28px 16px;font-size:12.5px;color:var(--text-4)">No notifications yet</div>',t.style.display="none",f&&(f.textContent="",f.style.display="none"),I("Notifications cleared")}catch(b){I(b.message,!0)}});try{const b=new URLSearchParams(window.location.search).get("notifId");b&&W("/notifications").then($=>{const S=($.notifications||[]).find(N=>String(N._id)===String(b));if(S){Se(S);const N=window.location.pathname+window.location.hash;window.history.replaceState(null,"",N)}}).catch(()=>{})}catch{}}const we={admin:[{key:"dashboard",label:"Dashboard",icon:"📊",visible:!0,category:"Core"},{key:"dailytasks",label:"Daily Planner",icon:"📅",visible:!0,category:"Productivity"},{key:"tickets",label:"Support Tickets",icon:"🎫",visible:!0,category:"Support"},{key:"billing_dashboard",label:"Accounts & Billing",icon:"💳",href:"/accounts",visible:!0,category:"Finance"},{key:"expensebills",label:"Expenses vs Revenue",icon:"🧾",visible:!0,category:"Finance"},{key:"budgetapprovals",label:"Budget Approval",icon:"📑",visible:!0,category:"Finance"},{key:"proposals",label:"Proposal Studio",icon:"📜",visible:!0,category:"Sales"},{key:"teambonding",label:"Team Chat & Lounge",icon:"💬",visible:!0,category:"Collaboration"},{key:"logjob",label:"Log a Job",icon:"➕",visible:!0,category:"Operations"},{key:"jobs",label:"All Jobs",icon:"📁",visible:!0,category:"Operations"},{key:"byclient",label:"By Client",icon:"💼",visible:!0,category:"Analytics"},{key:"byperson",label:"By Person",icon:"👥",visible:!0,category:"Analytics"},{key:"accounts",label:"Client Roster",icon:"🏢",visible:!0,category:"Directory"},{key:"targets",label:"Targets",icon:"🎯",visible:!0,category:"Management"},{key:"salaries",label:"Salaries",icon:"💰",visible:!0,superadminOnly:!0,category:"Finance"},{key:"users",label:"Users",icon:"👤",visible:!0,superadminOnly:!0,category:"System"},{key:"manage",label:"Settings & Manage",icon:"⚙️",visible:!0,locked:!0,category:"System"}],employee:[{key:"dashboard",label:"Overview Dashboard",icon:"📊",visible:!0,category:"Core"},{key:"myjobs",label:"My Jobs",icon:"📋",visible:!0,category:"Operations"},{key:"logjob",label:"Log a Job",icon:"➕",visible:!0,category:"Operations"},{key:"jobs",label:"All Jobs",icon:"📁",visible:!0,category:"Operations"},{key:"dailytasks",label:"Daily Planner",icon:"📅",visible:!0,category:"Productivity"},{key:"tickets",label:"Support Tickets",icon:"🎫",visible:!0,category:"Support"},{key:"billing_dashboard",label:"Accounts & Billing",icon:"💳",href:"/accounts",visible:!0,category:"Finance"},{key:"budgetapprovals",label:"Budget Approval",icon:"📑",visible:!0,category:"Finance"},{key:"proposals",label:"Proposal Studio",icon:"📜",visible:!0,category:"Sales"},{key:"teambonding",label:"Team Chat & Lounge",icon:"💬",visible:!0,category:"Collaboration"},{key:"byclient",label:"By Client",icon:"💼",visible:!0,category:"Analytics"},{key:"byperson",label:"By Person",icon:"👥",visible:!0,category:"Analytics"},{key:"accounts",label:"Client Roster",icon:"🏢",visible:!0,category:"Directory"},{key:"targets",label:"Targets",icon:"🎯",visible:!0,category:"Productivity"},{key:"salaries",label:"Salaries",icon:"💰",visible:!0,superadminOnly:!0,category:"Finance"},{key:"users",label:"Users",icon:"👤",visible:!0,superadminOnly:!0,category:"System"},{key:"manage",label:"Settings & Manage",icon:"⚙️",visible:!0,category:"System"},{key:"settings",label:"Settings",icon:"⚙️",visible:!0,category:"System"}],accounts:[{key:"overview",label:"Overview",icon:"📊",visible:!0,category:"Core"},{key:"invoices",label:"Invoices",icon:"📄",visible:!0,category:"Billing"},{key:"payments",label:"Payments",icon:"💵",visible:!0,category:"Billing"},{key:"receivables",label:"Pending & Receivables",icon:"⏳",visible:!0,category:"Billing"},{key:"billing",label:"Billing Profiles",icon:"📑",visible:!0,category:"Billing"},{key:"expensebills",label:"Expenses vs Revenue",icon:"🧾",visible:!0,category:"Finance"},{key:"budgetapprovals",label:"Budget Approval",icon:"📑",visible:!0,category:"Finance"},{key:"tally",label:"TallyPrime Silver",icon:"🏛️",visible:!0,category:"Integration"},{key:"logjob",label:"Log a Job",icon:"➕",visible:!0,category:"Operations"},{key:"jobs",label:"All Jobs",icon:"📁",visible:!0,category:"Operations"},{key:"proposals",label:"Proposal Studio",icon:"📜",visible:!0,category:"Sales"},{key:"teambonding",label:"Team Chat & Lounge",icon:"💬",visible:!0,category:"Collaboration"},{key:"tickets",label:"Support Tickets",icon:"🎫",visible:!0,category:"Support"},{key:"settings",label:"Settings",icon:"⚙️",visible:!0,category:"System"}],client:[{key:"dashboard",label:"Overview Dashboard",icon:"📊",visible:!0,category:"Core"},{key:"jobs",label:"All Jobs Logged",icon:"📋",visible:!0,category:"Operations"},{key:"logjob",label:"Log a Job",icon:"➕",visible:!0,category:"Operations"},{key:"delivered",label:"Work Delivered",icon:"📦",visible:!0,category:"Deliverables"},{key:"proposals",label:"Proposals & Scope",icon:"📜",visible:!0,category:"Contracts"},{key:"billing",label:"Billing & Invoices",icon:"💳",visible:!0,category:"Finance"},{key:"tickets",label:"Support Tickets",icon:"🎫",visible:!0,category:"Support"},{key:"team",label:"Our Team",icon:"👥",visible:!0,category:"Personnel"},{key:"teambonding",label:"Team Lounge",icon:"💬",visible:!0,category:"Collaboration"},{key:"settings",label:"Settings",icon:"⚙️",visible:!0,category:"System"}]};function xe(){try{const e=localStorage.getItem("ci360_nav_config");if(e){const i=JSON.parse(e);if(i&&typeof i=="object")return i}}catch{}return we}async function st(){try{const e=await W("/settings/navigation");if(e&&e.config)return localStorage.setItem("ci360_nav_config",JSON.stringify(e.config)),e.config}catch{}return xe()}async function at(e){const i=await F("/settings/navigation",{config:e});return i&&i.config&&localStorage.setItem("ci360_nav_config",JSON.stringify(i.config)),i}async function rt(){const e=await ve("/settings/navigation/reset",{});return e&&e.config&&localStorage.setItem("ci360_nav_config",JSON.stringify(e.config)),e}async function lt(e,i){let t;try{t=await F(`/users/${e}/modules`,{customModules:i})}catch{t=await F(`/users/${e}`,{customModules:i})}const s=P();return s&&(s.id===e||s._id===e)&&(s.customModules=i,se(q(),s)),t}function He(e,i,t=!1,s=null){if(!Array.isArray(i))return[];const o=s||P(),a=xe()[e]||we[e]||[],r=new Set(a.filter(d=>d.visible===!1).map(d=>d.key)),c=o&&o.customModules&&typeof o.customModules=="object"?o.customModules:null;return i.filter(d=>{if(d.locked||e==="admin"&&d.key==="manage")return!0;if(c&&c[d.key]!==void 0)return!!c[d.key];if(!t&&(d.key==="salaries"||d.key==="users")){const f=a.find(l=>l.key===d.key);if(!f||f.visible===!1)return!1}return!r.has(d.key)})}function ct({user:e,currentRole:i,activeTab:t,tabs:s,title:o,subtitle:n}){const a=e&&e.name?e.name.charAt(0).toUpperCase():"U",r=e&&(e.role==="superadmin"||e.role==="admin")?"Admin":e&&e.role==="accounts"?"Accounts":e&&e.role==="employee"?"Employee":e&&e.role==="client"?"Client":e&&e.role?e.role.toUpperCase():"User",c=e&&e.name?e.name:"User",d=e&&e.email?e.email:e&&e.username?e.username:"",f=e&&e.role==="superadmin",l=i==="superadmin"||i==="admin"?"admin":i,p=He(l,s||[],f,e),h=p&&p.some(g=>g.key==="logjob"),v=p&&p.find(g=>g.key===t)||s&&s.find(g=>g.key===t),y=o||v&&v.label||"Dashboard";let m=[];if(i==="accounts"?m=[{key:"overview",label:"Overview",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>',active:t==="overview"},{key:"invoices",label:"Invoices",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',active:t==="invoices"},{key:"payments",label:"Payments",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>',active:t==="payments"},{key:"receivables",label:"Pending",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',active:t==="receivables"},{key:"__more__",label:"More",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/></svg>',active:!["overview","invoices","payments","receivables"].includes(t),isMore:!0}]:i==="superadmin"||i==="admin"?m=[{key:"dashboard",label:"Dashboard",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>',active:t==="dashboard"},{key:"dailytasks",label:"Planner",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',active:t==="dailytasks"},{key:"logjob",label:"Jobs",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',active:t==="logjob"},{key:"byclient",label:"Clients",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',active:t==="byclient"},{key:"__more__",label:"More",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/></svg>',active:!["dashboard","dailytasks","logjob","byclient"].includes(t),isMore:!0}]:i==="employee"?m=[{key:"myjobs",label:"Jobs",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>',active:t==="myjobs"},{key:"dailytasks",label:"Planner",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',active:t==="dailytasks"},{key:"proposals",label:"Proposals",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>',active:t==="proposals"},{key:"targets",label:"Targets",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',active:t==="targets"},{key:"__more__",label:"More",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/></svg>',active:!["myjobs","dailytasks","proposals","targets"].includes(t),isMore:!0}]:m=[{key:"logjob",label:"Log Job",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',active:t==="logjob"},{key:"jobs",label:"All Jobs",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',active:t==="jobs"},{key:"delivered",label:"Delivered",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',active:t==="delivered"},{key:"team",label:"Team",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',active:t==="team"},{key:"__more__",label:"More",iconSvg:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="12" r="1.5"/></svg>',active:!["logjob","jobs","delivered","team"].includes(t),isMore:!0}],m&&m.length){const u=xe()[l]||we[l]||[],C=new Set(u.filter(A=>A.visible===!1).map(A=>A.key)),E=e&&e.customModules&&typeof e.customModules=="object"?e.customModules:null;m=m.filter(A=>A.isMore?!0:E&&E[A.key]!==void 0?!!E[A.key]:!C.has(A.key))}return`
    <div class="app-shell ${typeof localStorage<"u"&&localStorage.getItem("ci360_sidebar_collapsed")==="true"?"sidebar-collapsed":""}">
      <div class="sidebar-overlay" id="sidebarOverlay"></div>
      <aside class="app-sidebar" id="appSidebar">
        <div class="sidebar-brand">
          <img src="/logo.png" alt="CI360 Logo" class="brand-logo-img">
          <div class="brand-info">
            <h1>CI360</h1>
            <div class="tag">Cognitio Innovo Private Limited</div>
          </div>
          <button type="button" class="sidebar-collapse-btn" id="sidebarCollapseBtn" title="Toggle Sidebar (Ctrl+B)" aria-label="Toggle sidebar">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="9" y1="3" x2="9" y2="21"></line>
            </svg>
          </button>
        </div>
        <nav class="sidebar-nav" role="navigation" aria-label="Main navigation">
          ${p.map(g=>g.href?`
            <a href="${g.href}" class="sidebar-item ${t===g.key?"active":""}" data-tab="${g.key}" aria-current="${t===g.key?"page":"false"}" style="text-decoration:none;">
              <span class="icon">${g.icon||"📌"}</span>
              <span>${g.label}</span>
            </a>`:`
            <button type="button" class="sidebar-item ${t===g.key?"active":""}" data-tab="${g.key}" aria-current="${t===g.key?"page":"false"}">
              <span class="icon">${g.icon||"📌"}</span>
              <span>${g.label}</span>
            </button>`).join("")}
        </nav>
        <div class="sidebar-user">
          <div class="user-avatar">${a}</div>
          <div class="user-details">
            <div class="name">${B(e?e.name:"User")}</div>
            <div class="role">${B(r)}</div>
          </div>
        </div>
      </aside>

      <main class="app-main" role="main">
        <header class="app-topbar">
          <!-- Left: Mobile Toggle & Mobile Brand & Breadcrumbs -->
          <div class="topbar-left">
            <button type="button" class="mobile-nav-toggle" id="mobileNavToggle" aria-label="Open navigation">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>

            <!-- Mobile Brand Title (Same Logo as Desktop) -->
            <div class="mobile-brand-title">
              <img src="/logo.png" alt="CI360 Logo" class="brand-logo-img mobile-brand-logo-img">
              <div class="mobile-brand-info">
                <span class="mobile-brand-text">CI360</span>
                <span class="mobile-brand-tag">Intelligence</span>
              </div>
            </div>

            <div class="topbar-breadcrumb-wrap">
              <h1 class="page-heading-title">${B(y)}</h1>
            </div>
          </div>

          <!-- Center: Command Palette Trigger -->
          <div class="topbar-center">
            <button type="button" class="cmd-trigger" id="topbarCmdTrigger" aria-label="Search and command palette">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <span class="cmd-trigger-text">Search commands, tabs…</span>
              <kbd class="cmd-kbd">⌘K</kbd>
            </button>
          </div>

          <!-- Right: Actions, Theme, Notifications & User Menu -->
          <div class="topbar-right">
            <!-- Mobile Calendar Button (Mockup Right Item 1) -->
            <button type="button" class="mobile-topbar-btn" id="mobileCalBtn" aria-label="Select Period" title="Select Period">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </button>

            <button type="button" class="cmd-trigger-mobile" id="topbarCmdTriggerMobile" title="Quick Search (⌘K)" aria-label="Quick Search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>

            ${h?`
            <button type="button" class="topbar-quick-btn" id="topbarQuickLogJobBtn" title="Log a new job">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              <span>Log Job</span>
            </button>`:""}

            <div class="theme-toggle-wrap">
              <button class="theme-btn ${D()==="light"?"active":""}" data-theme="light" onclick="window.__setTheme('light')" title="Light mode" type="button" aria-label="Light mode">☀️</button>
              <button class="theme-btn ${D()==="dark"?"active":""}" data-theme="dark" onclick="window.__setTheme('dark')" title="Dark mode" type="button" aria-label="Dark mode">🌙</button>
            </div>

            <!-- Notification Bell (Mockup Right Item 2 with badge 3) -->
            ${qe()}

            <!-- User Menu Avatar (Mockup Right Item 3: Orange 'P' + Chevron) -->
            <div class="topbar-user-menu-wrap">
              <button type="button" class="topbar-user-btn" id="topbarUserBtn" aria-expanded="false" aria-haspopup="true" title="Account & settings">
                <div class="topbar-user-avatar">
                  <span>${a}</span>
                  <span class="topbar-online-dot"></span>
                </div>
                <div class="topbar-user-meta">
                  <span class="topbar-user-name">${B(c)}</span>
                  <span class="topbar-user-role-badge">${B(r)}</span>
                </div>
                <svg class="topbar-chevron" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
              </button>

              <div class="topbar-user-dropdown" id="topbarUserDropdown" style="display:none" role="menu">
                <!-- Desktop Dropdown Items -->
                <div class="tud-desktop-only">
                  <div class="tud-header">
                    <div class="tud-avatar">${a}</div>
                    <div class="tud-meta">
                      <div class="tud-name">${B(c)}</div>
                      ${d?`<div class="tud-email">${B(d)}</div>`:""}
                      <span class="tud-role-chip">${B(r)}</span>
                    </div>
                  </div>
                  <div class="tud-divider"></div>
                  <div class="tud-items">
                    <button type="button" class="tud-item" id="tudProfileSettingsBtn" role="menuitem">
                      <span class="tud-icon">⚙️</span>
                      <span class="tud-label">Account Settings</span>
                    </button>
                    <button type="button" class="tud-item" id="tudCmdBtn" role="menuitem">
                      <span class="tud-icon">⚡</span>
                      <span class="tud-label">Command Palette</span>
                      <kbd class="tud-kbd">⌘K</kbd>
                    </button>
                    <button type="button" class="tud-item" id="tudThemeToggleBtn" role="menuitem">
                      <span class="tud-icon">${D()==="dark"?"☀️":"🌙"}</span>
                      <span class="tud-label">Switch to ${D()==="dark"?"Light":"Dark"} Mode</span>
                    </button>
                    <div class="tud-item-static">
                      <span class="tud-icon">🛡️</span>
                      <span class="tud-label">Session: Verified</span>
                    </div>
                    ${e&&e.role==="superadmin"?`
                    <button type="button" class="tud-item" id="tudSidebarConfigBtn" role="menuitem">
                      <span class="tud-icon">🧭</span>
                      <span class="tud-label">Customize Sidebars</span>
                    </button>`:""}
                  </div>
                  <div class="tud-divider"></div>
                  <div class="tud-items">
                    <button type="button" class="tud-item danger" id="logoutBtn" role="menuitem">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
                      <span class="tud-label">Sign out</span>
                    </button>
                  </div>
                </div>

                <!-- Mobile Dropdown Popover matching User Mockup -->
                <div class="tud-mobile-only">
                  <div class="tud-mobile-list">
                    <button type="button" class="tud-mobile-item" id="tudMobileThemeBtn" role="menuitem">
                      <div class="tmi-left">
                        <span style="font-size:16px" id="tudMobileThemeIcon">${D()==="dark"?"☀️":"🌙"}</span>
                        <span id="tudMobileThemeText">${D()==="dark"?"Light Mode":"Dark Mode"}</span>
                      </div>
                      <div class="tmi-right">
                        <svg class="tmi-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                      </div>
                    </button>

                    <button type="button" class="tud-mobile-item" id="tudMobileNotifsBtn" role="menuitem">
                      <div class="tmi-left">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                        <span>Notifications</span>
                      </div>
                      <div class="tmi-right">
                        <span class="tmi-badge" id="tudMobileNotifBadge">3</span>
                        <svg class="tmi-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                      </div>
                    </button>

                    <button type="button" class="tud-mobile-item" id="tudMobileSettingsBtn" role="menuitem">
                      <div class="tmi-left">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
                        <span>Settings</span>
                      </div>
                      <div class="tmi-right">
                        <svg class="tmi-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                      </div>
                    </button>

                    ${e&&e.role==="superadmin"?`
                    <button type="button" class="tud-mobile-item" id="tudMobileSidebarConfigBtn" role="menuitem">
                      <div class="tmi-left">
                        <span style="font-size:16px">🧭</span>
                        <span>Customize Sidebars</span>
                      </div>
                      <div class="tmi-right">
                        <svg class="tmi-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                      </div>
                    </button>`:""}

                    <button type="button" class="tud-mobile-item" id="tudMobileHelpBtn" role="menuitem">
                      <div class="tmi-left">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                        <span>Help & Support</span>
                      </div>
                      <div class="tmi-right">
                        <svg class="tmi-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                      </div>
                    </button>

                    <button type="button" class="tud-mobile-item danger" id="logoutBtnMobile" role="menuitem">
                      <div class="tmi-left">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                        <span>Logout</span>
                      </div>
                      <div class="tmi-right">
                        <svg class="tmi-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <!-- Global Command Palette Modal -->
        <div id="cmdPaletteBackdrop" class="cmd-backdrop" aria-hidden="true">
          <div class="cmd-dialog" role="dialog" aria-modal="true" aria-label="Command Palette">
            <div class="cmd-input-row">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" id="cmdSearchInput" placeholder="Type a command or jump to tab..." autocomplete="off" spellcheck="false">
              <kbd class="cmd-kbd" id="cmdCloseKbd">ESC</kbd>
            </div>
            <div class="cmd-results" id="cmdResultsList"></div>
            <div class="cmd-footer">
              <span class="cmd-footer-hint"><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
              <span class="cmd-footer-hint"><kbd>↵</kbd> select</span>
              <span class="cmd-footer-hint"><kbd>esc</kbd> close</span>
            </div>
          </div>
        </div>

        <!-- Main Content Area -->
        <div class="app-content">
          <div id="content"></div>
        </div>

        <!-- Mobile Bottom Navigation Dock (Matching Mockup 5 Tabs) -->
        <nav class="mobile-bottom-nav" id="mobileBottomNav" aria-label="Mobile Navigation">
          ${m.map(g=>`
            <button type="button" class="mbn-item ${g.active?"active":""}" data-tab="${g.key}" ${g.isMore?'id="mobileMoreBtn"':""}>
              <span class="mbn-icon">${g.iconSvg}</span>
              <span class="mbn-label">${B(g.label)}</span>
              ${g.active?'<span class="mbn-active-dot"></span>':""}
            </button>
          `).join("")}
        </nav>

        <!-- Mobile More Sheet Backdrop & Slide-up Drawer -->
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop" aria-hidden="true">
          <div class="mobile-more-sheet" id="mobileMoreSheet" role="dialog" aria-modal="true" aria-label="All Navigation Items">
            <div class="mms-handle-wrap"><div class="mms-drag-handle"></div></div>
            <div class="mms-header">
              <div class="mms-brand">
                <img src="/logo.png" alt="CI360 Logo" class="brand-logo-img mms-brand-logo-img">
                <div class="mms-brand-info">
                  <span class="mms-title">CI360</span>
                  <span class="mms-subtitle">Suite Navigation</span>
                </div>
              </div>
              <button type="button" class="mms-close-btn" id="mmsCloseBtn" aria-label="Close menu">✕</button>
            </div>
            <div class="mms-grid">
              ${s.map(g=>g.href?`
                <a href="${g.href}" class="mms-card ${t===g.key?"active":""}" data-tab="${g.key}" style="text-decoration:none;">
                  <span class="mms-card-icon">${g.icon||"📌"}</span>
                  <span class="mms-card-label">${B(g.label)}</span>
                </a>`:`
                <button type="button" class="mms-card ${t===g.key?"active":""}" data-tab="${g.key}">
                  <span class="mms-card-icon">${g.icon||"📌"}</span>
                  <span class="mms-card-label">${B(g.label)}</span>
                </button>`).join("")}
            </div>
            <div class="mms-quick-actions">
              <button type="button" class="btn ghost small mms-action-btn" id="mmsToggleThemeBtn">
                <span>${D()==="dark"?"☀️ Light Mode":"🌙 Dark Mode"}</span>
              </button>
              <button type="button" class="btn ghost small mms-action-btn" id="mmsNotifsBtn">
                <span>🔔 Notifications</span>
              </button>
              <button type="button" class="btn ghost small danger mms-action-btn" id="mmsLogoutBtn">
                <span>🚪 Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>`}function dt(e){const i=document.getElementById("mobileNavToggle"),t=document.getElementById("appSidebar"),s=document.getElementById("sidebarOverlay");function o(){t&&t.classList.add("open"),s&&s.classList.add("open")}function n(){t&&t.classList.remove("open"),s&&s.classList.remove("open")}i&&(i.onclick=o),s&&(s.onclick=n);const a=document.querySelector(".app-shell"),r=document.getElementById("sidebarCollapseBtn");function c(){if(!a)return;a.classList.toggle("sidebar-collapsed");const w=a.classList.contains("sidebar-collapsed");r&&(r.title=w?"Expand Sidebar (Ctrl+B)":"Collapse Sidebar (Ctrl+B)",r.setAttribute("aria-label",w?"Expand sidebar":"Collapse sidebar"));try{localStorage.setItem("ci360_sidebar_collapsed",w?"true":"false")}catch{}}r&&(a?.classList.contains("sidebar-collapsed")&&(r.title="Expand Sidebar (Ctrl+B)",r.setAttribute("aria-label","Expand sidebar")),r.onclick=T=>{T.stopPropagation(),c()});const d=document.querySelector(".sidebar-brand");d&&(d.onclick=w=>{document.querySelector(".app-shell.sidebar-collapsed")&&c()});const f=document.getElementById("desktopSidebarToggle");f&&(f.onclick=c),window.__ci360SidebarKeyBound||(window.__ci360SidebarKeyBound=!0,window.addEventListener("keydown",w=>{if((w.ctrlKey||w.metaKey)&&(w.key==="b"||w.key==="B")){const T=document.activeElement?document.activeElement.tagName.toLowerCase():"";if(T==="input"||T==="textarea"||document.activeElement&&document.activeElement.isContentEditable)return;w.preventDefault(),c()}}));const l=document.getElementById("mobileMoreBackdrop"),p=document.getElementById("mobileMoreSheet"),h=document.getElementById("mmsCloseBtn"),v=document.getElementById("mobileMoreBtn");function y(){l&&l.classList.add("active"),p&&p.classList.add("active")}function m(){l&&l.classList.remove("active"),p&&p.classList.remove("active")}v&&(v.onclick=w=>{w.stopPropagation(),y()}),h&&(h.onclick=m),l&&(l.onclick=w=>{w.target===l&&m()}),document.querySelectorAll(".mbn-item").forEach(w=>{w.dataset.tab&&w.dataset.tab!=="__more__"&&(w.onclick=()=>{m(),e&&e(w.dataset.tab)})}),document.querySelectorAll(".mms-card").forEach(w=>{w.onclick=()=>{m(),w.tagName!=="A"&&e&&e(w.dataset.tab)}});const x=document.getElementById("mmsToggleThemeBtn");x&&(x.onclick=()=>{Y(D()==="dark"?"light":"dark")});const g=document.getElementById("mmsNotifsBtn");g&&(g.onclick=()=>{m();const w=document.getElementById("notifBellBtn");w&&w.click()});const u=document.getElementById("mmsLogoutBtn");u&&(u.onclick=te);const C=document.getElementById("mobileCalBtn");C&&(C.onclick=()=>{const w=document.querySelector(".period-row");w&&(w.scrollIntoView({behavior:"smooth",block:"center"}),w.classList.add("pulse-highlight"),setTimeout(()=>w.classList.remove("pulse-highlight"),1200))});const E=document.getElementById("tudMobileThemeBtn");E&&(E.onclick=w=>{w.stopPropagation(),Y(D()==="dark"?"light":"dark")});const A=document.getElementById("tudMobileNotifsBtn");A&&(A.onclick=w=>{w.stopPropagation();const T=document.getElementById("topbarUserDropdown");T&&(T.style.display="none");const H=document.getElementById("notifBellBtn");H&&H.click()});const L=document.getElementById("tudMobileSettingsBtn");L&&(L.onclick=w=>{w.stopPropagation();const T=document.getElementById("topbarUserDropdown");T&&(T.style.display="none");const H=document.querySelector('[data-tab="settings"], [data-tab="manage"]');H&&e?e(H.dataset.tab):me()});const k=document.getElementById("tudProfileSettingsBtn");k&&(k.onclick=w=>{w.stopPropagation();const T=document.getElementById("topbarUserDropdown");T&&(T.style.display="none");const H=document.querySelector('[data-tab="settings"], [data-tab="manage"]');H&&e?e(H.dataset.tab):me()});const b=document.getElementById("tudSidebarConfigBtn");b&&(b.onclick=w=>{w.stopPropagation();const T=document.getElementById("topbarUserDropdown");T&&(T.style.display="none"),typeof window.ci360NavTab=="function"?window.ci360NavTab("manage",{section:"sidebar-customizer"}):window.location.href="/admin?tab=manage&section=sidebar-customizer"});const $=document.getElementById("tudMobileSidebarConfigBtn");$&&($.onclick=w=>{w.stopPropagation();const T=document.getElementById("topbarUserDropdown");T&&(T.style.display="none"),typeof window.ci360NavTab=="function"?window.ci360NavTab("manage",{section:"sidebar-customizer"}):window.location.href="/admin?tab=manage&section=sidebar-customizer"});const _=document.getElementById("tudMobileHelpBtn");_&&(_.onclick=w=>{w.stopPropagation();const T=document.getElementById("topbarUserDropdown");T&&(T.style.display="none"),re(`
        <div style="padding:24px;text-align:center;">
          <div style="font-size:36px;margin-bottom:12px;">💬</div>
          <h3 style="margin-bottom:8px;font-size:18px;color:var(--text-1)">CI360 Help & Support</h3>
          <p style="font-size:13px;color:var(--text-3);line-height:1.5;margin-bottom:20px;">
            For immediate technical assistance, client onboarding, or workspace inquiries, reach out to your system administrator or support team.
          </p>
          <button class="btn primary full" type="button" onclick="this.closest('.modal-bg').remove()">Close</button>
        </div>
      `)});const S=document.getElementById("logoutBtnMobile");S&&(S.onclick=te);const N=document.getElementById("topbarUserBtn"),z=document.getElementById("topbarUserDropdown");N&&z&&(N.onclick=w=>{w.stopPropagation();const T=z.style.display!=="none";z.style.display=T?"none":"block",N.setAttribute("aria-expanded",String(!T)),typeof window.ci360CloseNotifications=="function"&&window.ci360CloseNotifications()},document.addEventListener("click",w=>{!z.contains(w.target)&&!N.contains(w.target)&&(z.style.display="none",N.setAttribute("aria-expanded","false"))}));const Z=document.getElementById("tudThemeToggleBtn");Z&&(Z.onclick=()=>{Y(D()==="dark"?"light":"dark")});const M=document.getElementById("topbarQuickLogJobBtn");M&&(M.onclick=()=>{e&&e("logjob")});const R=document.getElementById("logoutBtn");R&&(R.onclick=te),Re(),ye(),document.querySelectorAll(".sidebar-item").forEach(w=>{w.onclick=()=>{n(),w.tagName!=="A"&&e&&e(w.dataset.tab)}}),pt(e)}function pt(e){const i=document.getElementById("cmdPaletteBackdrop"),t=document.getElementById("cmdSearchInput"),s=document.getElementById("cmdResultsList"),o=document.getElementById("topbarCmdTrigger"),n=document.getElementById("topbarCmdTriggerMobile"),a=document.getElementById("tudCmdBtn"),r=document.getElementById("cmdCloseKbd");if(!i||!t||!s)return;const c=Array.from(document.querySelectorAll(".sidebar-item")),d=c.map(u=>({type:"tab",id:u.dataset.tab,label:u.querySelector("span:last-child")?.textContent||u.dataset.tab,icon:u.querySelector(".icon")?.textContent||"📌",sub:"Navigate to section",action:()=>{e&&e(u.dataset.tab)}}));c.some(u=>u.dataset.tab==="logjob")&&d.unshift({type:"action",id:"quick-logjob",label:"Log a New Job",icon:"➕",sub:"Create & submit work delivery",action:()=>{e&&e("logjob")}}),d.push({type:"action",id:"toggle-theme",label:D()==="dark"?"Switch to Light Mode":"Switch to Dark Mode",icon:"🌓",sub:"Change interface appearance",action:()=>{Y(D()==="dark"?"light":"dark")}}),d.push({type:"action",id:"notifs",label:"View Notifications",icon:"🔔",sub:"Pending alerts and notices",action:()=>{const u=document.getElementById("notifBellBtn");u&&u.click()}}),d.push({type:"action",id:"account-settings",label:"Account Settings & Credentials",icon:"⚙️",sub:"Update username, email, and password",action:()=>{me()}}),d.push({type:"action",id:"logout",label:"Sign out of CI360",icon:"🚪",sub:"End current authenticated session",action:()=>te()});let l=0,p=[...d];function h(){if(!p.length){s.innerHTML='<div class="cmd-result" style="color:var(--text-4);cursor:default;justify-content:center;padding:24px 14px;">No matching tabs or commands found</div>';return}s.innerHTML=p.map((u,C)=>`
      <div class="cmd-result ${C===l?"selected":""}" data-idx="${C}">
        <div class="cmd-result-icon">${u.icon}</div>
        <div style="flex:1;min-width:0">
          <div style="font-weight:700;line-height:1.2">${B(u.label)}</div>
          <div style="font-size:11px;color:var(--text-4);font-weight:500">${B(u.sub)}</div>
        </div>
        <kbd class="cmd-kbd" style="font-size:9.5px">↵</kbd>
      </div>
    `).join(""),s.querySelectorAll(".cmd-result").forEach(u=>{u.onmouseenter=()=>{l=Number(u.dataset.idx),v()},u.onclick=()=>{y(Number(u.dataset.idx))}})}function v(){s.querySelectorAll(".cmd-result").forEach((u,C)=>{u.classList.toggle("selected",C===l)})}function y(u){const C=p[u];C&&C.action&&(x(),C.action())}function m(){const u=document.getElementById("topbarUserDropdown");u&&(u.style.display="none"),i.classList.add("open"),t.value="",p=[...d],l=0,h(),setTimeout(()=>t.focus(),50)}function x(){i.classList.remove("open"),t.blur()}o&&(o.onclick=m),n&&(n.onclick=m),a&&(a.onclick=()=>{const u=document.getElementById("topbarUserDropdown");u&&(u.style.display="none"),m()}),r&&(r.onclick=x),i.onclick=u=>{u.target===i&&x()},t.oninput=()=>{const u=t.value.trim().toLowerCase();u?p=d.filter(C=>C.label.toLowerCase().includes(u)||C.sub.toLowerCase().includes(u)):p=[...d],l=0,h()},t.onkeydown=u=>{if(u.key==="ArrowDown"){if(u.preventDefault(),p.length>0){l=(l+1)%p.length,v();const C=s.querySelector(".cmd-result.selected");C&&C.scrollIntoView({block:"nearest"})}}else if(u.key==="ArrowUp"){if(u.preventDefault(),p.length>0){l=(l-1+p.length)%p.length,v();const C=s.querySelector(".cmd-result.selected");C&&C.scrollIntoView({block:"nearest"})}}else u.key==="Enter"?(u.preventDefault(),y(l)):u.key==="Escape"&&(u.preventDefault(),x())};const g=u=>{(u.metaKey||u.ctrlKey)&&u.key.toLowerCase()==="k"?(u.preventDefault(),i.classList.contains("open")?x():m()):u.key==="Escape"&&i.classList.contains("open")&&x()};window.__ci360CmdKeyHandler&&window.removeEventListener("keydown",window.__ci360CmdKeyHandler),window.__ci360CmdKeyHandler=g,window.addEventListener("keydown",g)}function ut(e=4){return`
    <div class="grid grid-${Math.min(e,4)}" style="margin-bottom:24px">
      ${Array(e).fill(0).map(()=>`
        <div class="card kpi">
          <div class="skeleton-box" style="height:12px;width:55%;margin-bottom:14px;border-radius:4px"></div>
          <div class="skeleton-box" style="height:30px;width:40%;margin-bottom:10px;border-radius:6px"></div>
          <div class="skeleton-box" style="height:11px;width:75%;border-radius:4px"></div>
        </div>`).join("")}
    </div>`}function ft(e,i,t="📁",s=""){return`
    <div class="empty">
      <span class="empty-icon">${t}</span>
      <h3>${B(e)}</h3>
      <p>${B(i)}</p>
      ${s}
    </div>`}function gt(e,i,t="",s="📊",o=""){let n="";return o&&(n=`<span class="kpi-trend ${o.startsWith("+")||o.includes("↑")||o.toLowerCase().includes("up")?"up":"down"}">${B(o)}</span>`),`
    <div class="card kpi">
      <div class="kpi-header">
        <span class="kpi-label">${B(e)}</span>
        <div class="kpi-icon">${s}</div>
      </div>
      <div class="kpi-value">${B(i)}</div>
      <div class="kpi-sub">${n}<span>${B(t)}</span></div>
    </div>`}function mt(e,i="gray"){return`<span class="badge ${i}">${B(e)}</span>`}function bt(e,i="indigo"){const t=Math.min(100,Math.max(0,Number(e)||0));return`
    <div class="progress-bar-wrap" title="${t.toFixed(0)}%">
      <div class="progress-bar-fill ${i}" style="width:${t}%"></div>
    </div>`}function vt(e){return`<div class="period-row">${[["all","All Time"],["today","Today"],["week","This Week"],["month","This Month"],["quarter","This Quarter"]].map(([t,s])=>`<button class="pchip ${e===t?"active":""}" data-period="${t}">${s}</button>`).join("")}</div>`}function At(e,i="dashPeriodSelect"){return`
    <div class="period-dropdown-wrap" style="display:inline-flex;align-items:center;gap:8px;">
      <div style="position:relative;display:inline-block;">
        <select id="${i}" class="input period-select-dropdown" style="padding:7px 32px 7px 14px;font-size:13px;font-weight:700;border-radius:var(--r-md);min-width:150px;background:var(--bg-surface);color:var(--text-1);border:1px solid var(--border-sm);cursor:pointer;appearance:none;-webkit-appearance:none;box-shadow:var(--shadow-xs);">
          ${[["all","All Time"],["today","Today"],["week","Weekly"],["month","Monthly"],["quarter","Quarterly"]].map(([s,o])=>`<option value="${s}" ${e===s?"selected":""}>${o}</option>`).join("")}
        </select>
        <span style="position:absolute;right:12px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--text-3);font-size:10px;">▼</span>
      </div>
    </div>
  `}function Et(e){const i=new Date().getHours();let t="Good Evening";i>=5&&i<12?t="Good Morning":i>=12&&i<17&&(t="Good Afternoon");const s=(e||"").trim();return s?`${t}, ${s} 👋`:`${t} 👋`}function yt(e){if(!e)return"U";const i=e.trim().split(/\s+/);return i.length===1?i[0].slice(0,2).toUpperCase():(i[0][0]+i[i.length-1][0]).toUpperCase()}function O(e){if(e=Number(e)||0,e===0)return"0 B";const i=1024,t=["B","KB","MB","GB","TB"],s=Math.floor(Math.log(e)/Math.log(i));return parseFloat((e/Math.pow(i,s)).toFixed(1))+" "+(t[s]||"GB")}const ht=O;function Be(e){if(!e)return"";if(e.startsWith("/uploads/")&&(e="/api/upload/file/"+e.slice(9)),/^https?:\/\//i.test(e)||e.startsWith("data:")||e.startsWith("blob:"))return e;if(/^https?:\/\//i.test(oe))try{return new URL(oe).origin+(e.startsWith("/")?e:"/"+e)}catch{}return e}function Q(e="",i=""){const t=(e.split(".").pop()||"").toLowerCase();return["png","jpg","jpeg","gif","webp","svg","bmp","ico","tiff","tif","heic","heif"].includes(t)||i.startsWith("image/")?{icon:"🖼️",cls:"img",label:"Image"}:t==="pdf"||i==="application/pdf"?{icon:"📄",cls:"pdf",label:"PDF Document"}:["doc","docx","odt","txt","rtf"].includes(t)?{icon:"📝",cls:"doc",label:"Document"}:["xls","xlsx","csv","ods","tsv"].includes(t)?{icon:"📊",cls:"sheet",label:"Spreadsheet"}:["ppt","pptx","key"].includes(t)?{icon:"📑",cls:"pres",label:"Presentation"}:["zip","rar","7z","tar","gz","bz2"].includes(t)?{icon:"📦",cls:"zip",label:"Archive"}:["mp4","mov","avi","mkv","webm","m4v","3gp","wmv","flv"].includes(t)||i.startsWith("video/")?{icon:"🎬",cls:"video",label:"Video"}:["mp3","wav","ogg","m4a","flac","aac","wma"].includes(t)||i.startsWith("audio/")?{icon:"🎵",cls:"audio",label:"Audio"}:["psd","ai","eps","sketch","fig","xd","blend","obj","fbx","cdr"].includes(t)?{icon:"🎨",cls:"design",label:"Design & Creative"}:["js","ts","jsx","tsx","html","css","json","xml","py","sql","md","sh","php"].includes(t)?{icon:"💻",cls:"code",label:"Code File"}:{icon:"📎",cls:"other",label:"File"}}function wt(e){return e?Q(e.name||e.filename||"",e.type||"").cls==="img":!1}function Ne(e){if(!e||!e.url)return;const i=Q(e.name,e.type),t=i.cls==="img",s=i.cls==="pdf",o=B(e.name||"Attachment"),n=O(e.size);let a="";t?a=`<img src="${e.url}" alt="${o}" style="max-height:72vh;object-fit:contain;cursor:zoom-in" onclick="window.open('${e.url}','_blank')">`:s?a=`<iframe src="${e.url}" title="${o}"></iframe>`:i.cls==="video"?a=`
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;width:100%;max-width:880px;">
        <video controls autoplay preload="metadata" style="max-height:70vh;width:100%;border-radius:8px;background:#000;box-shadow:0 8px 24px rgba(0,0,0,0.5);">
          <source src="${e.url}" type="${e.type||"video/mp4"}">
          Your browser does not support HTML5 video streaming.
        </video>
        <div style="margin-top:10px;font-size:12px;color:var(--text-3);display:flex;align-items:center;gap:12px;">
          <span>🎬 ${o}</span>
          <span>•</span>
          <span>${n}</span>
        </div>
      </div>
    `:i.cls==="audio"?a=`
      <div style="text-align:center;padding:32px 20px;max-width:480px;margin:0 auto">
        <div style="font-size:44px;margin-bottom:12px">🎵</div>
        <div style="font-size:15px;font-weight:700;color:var(--text-1);margin-bottom:6px">${o}</div>
        <div style="font-size:12px;color:var(--text-3);margin-bottom:16px">${n}</div>
        <audio controls autoplay style="width:100%;margin-bottom:16px;">
          <source src="${e.url}" type="${e.type||"audio/mpeg"}">
          Your browser does not support audio playback.
        </audio>
        <div>
          <a href="${e.url}" download="${o}" target="_blank" class="btn gold small">Download Audio</a>
        </div>
      </div>
    `:a=`
      <div style="text-align:center;padding:40px 20px">
        <div style="font-size:48px;margin-bottom:12px">${i.icon}</div>
        <div style="font-size:15px;font-weight:700;color:var(--text-1);margin-bottom:6px">${o}</div>
        <div style="font-size:12.5px;color:var(--text-3);margin-bottom:18px">${i.label} · ${n}</div>
        <a href="${e.url}" download="${o}" target="_blank" class="btn gold">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Download Attachment
        </a>
      </div>
    `;const r=document.createElement("div");r.className="preview-modal-overlay",r.innerHTML=`
    <div class="preview-modal-card">
      <div class="preview-modal-header">
        <div class="preview-modal-title">
          <span>${i.icon}</span>
          <span>${o}</span>
          <span style="font-size:11px;font-weight:500;color:var(--text-4)">(${n})</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <a href="${e.url}" download="${o}" target="_blank" class="btn ghost small" style="font-size:12px;padding:4px 10px">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            Download
          </a>
          <button type="button" class="btn ghost small preview-modal-close" style="padding:4px 8px;font-size:14px">✕</button>
        </div>
      </div>
      <div class="preview-modal-body">
        ${a}
      </div>
    </div>
  `,r.onclick=c=>{(c.target===r||c.target.closest(".preview-modal-close"))&&r.remove()},document.body.appendChild(r)}function ge(e=[],i={}){if(!e||!e.length)return"";const t=!!i.canDelete,s=e.filter(o=>!o||!o.url||o.type==="url"||/^https?:\/\//i.test(o.url||"")?!1:Q(o.name,o.type).cls==="video"||o.name&&o.name.match(/\.(mp4|mov|webm|mkv|avi)$/i)||o.type&&o.type.startsWith("video/"));return`
    <div class="attachment-chips-wrap" data-attachments="${encodeURIComponent(JSON.stringify(e))}">
      ${i.title?`<div class="attachment-chips-header">📎 ${B(i.title)} <span style="font-weight:500;color:var(--text-4)">(${e.length})</span></div>`:""}
      <div class="attachment-chips-list">
        ${e.map((o,n)=>{const a=o.type==="url"||/^https?:\/\//i.test(o.url||""),r=a?{cls:"file-type-doc",icon:"🌐"}:Q(o.name,o.type),c=B(o.name||(a?"Live Deliverable URL":"File")),d=a?"Live Link":O(o.size),f=r.cls==="video"||o.name&&o.name.match(/\.(mp4|mov|webm|mkv|avi)$/i),l=Be(o.url);return`
            <div class="attachment-chip ${f?"is-video":""}" data-idx="${n}" title="${c} (${d})">
              <span class="file-type-icon ${r.cls}" style="width:22px;height:22px;font-size:12px">${r.icon}</span>
              ${a?`
                <a href="${o.url}" target="_blank" rel="noopener noreferrer" class="attachment-chip-name" style="text-decoration:none;color:inherit;cursor:pointer" title="Open live URL in new tab">
                  ${c} <span style="font-size:11px;opacity:0.75">↗</span>
                </a>
              `:`
                <span class="attachment-chip-name" onclick="window.__openPreview(${n}, this)">
                  ${c}
                  ${f?'<span class="badge blue" style="font-size:9.5px;padding:1px 4px;margin-left:5px">🎬 MP4 Video</span>':""}
                </span>
              `}
              <span class="attachment-chip-size">${d}</span>
              <div class="attachment-chip-actions">
                ${a?`
                  <a href="${o.url}" target="_blank" rel="noopener noreferrer" class="attachment-chip-btn" title="Open Live Link" onclick="event.stopPropagation()">🔗</a>
                `:`
                  <button type="button" class="attachment-chip-btn" title="${f?"Play Video":"View Preview"}" onclick="window.__openPreview(${n}, this)">${f?"▶️":"👁️"}</button>
                  <a href="${l}" download="${c}" target="_blank" class="attachment-chip-btn" title="Download File" onclick="event.stopPropagation()">⬇️</a>
                `}
                ${t?`<button type="button" class="attachment-chip-btn" title="Remove" style="color:var(--red-500)" onclick="window.__removeChip(${n}, this)">✕</button>`:""}
              </div>
            </div>
          `}).join("")}
      </div>

      ${s.length>0?`
        <div class="attachment-videos-container" style="display:flex;flex-direction:column;gap:12px;margin-top:10px">
          ${s.map(o=>{const n=B(o.name||"Deliverable Video"),a=O(o.size),r=Be(o.url);return`
              <div class="attachment-video-card" style="background:var(--bg-elevated);border:1px solid var(--border-sm);border-radius:8px;padding:12px;overflow:hidden">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;flex-wrap:wrap;gap:6px">
                  <span style="font-size:12.5px;font-weight:700;color:var(--text-1);display:flex;align-items:center;gap:6px">
                    <span style="font-size:16px">🎬</span>
                    <span>${n}</span>
                    <span class="badge blue" style="font-size:10px;padding:2px 6px">${a}</span>
                  </span>
                  <a href="${r}" download="${n}" target="_blank" class="btn ghost small" style="font-size:11.5px;padding:3px 10px" onclick="event.stopPropagation()">
                    ⬇️ Download Video (${a})
                  </a>
                </div>
                <video controls preload="metadata" style="width:100%;max-height:380px;background:#000;border-radius:6px;box-shadow:0 4px 14px rgba(0,0,0,0.4);" playsinline>
                  <source src="${r}" type="${o.type||"video/mp4"}">
                  Your browser does not support HTML5 video streaming.
                </video>
              </div>
            `}).join("")}
        </div>
      `:""}
    </div>
  `}const U={};function Te(e,i){return new Promise((t,s)=>{const o=new XMLHttpRequest,n=typeof q=="function"?q():localStorage.getItem("ci360_token")||"",a=encodeURIComponent(e.name||"file.bin"),r=e.type||"application/octet-stream",c=oe.replace(/\/+$/,""),d=n?`&token=${encodeURIComponent(n)}`:"",f=`${c}/upload/stream?name=${a}&type=${encodeURIComponent(r)}${d}`;o.open("POST",f,!0),n&&o.setRequestHeader("Authorization","Bearer "+n),o.setRequestHeader("Content-Type","application/octet-stream"),o.setRequestHeader("X-File-Name",a),o.setRequestHeader("X-File-Type",r),o.upload&&(o.upload.onprogress=l=>{if(l.lengthComputable&&typeof i=="function"){const p=Math.min(99,Math.round(l.loaded/l.total*100));i(p,l.loaded,l.total)}}),o.onload=()=>{if(o.status>=200&&o.status<300)try{const l=JSON.parse(o.responseText);typeof i=="function"&&i(100,e.size,e.size),t(l.file||l.files&&l.files[0])}catch{s(new Error("Failed to parse upload response"))}else try{const l=JSON.parse(o.responseText);s(new Error(l.error||`Upload failed with HTTP ${o.status}`))}catch{s(new Error(`Upload failed with HTTP ${o.status}`))}},o.onerror=()=>s(new Error("Network error during file upload. Please check connection.")),o.ontimeout=()=>s(new Error("Upload timed out. File may be too heavy or connection slow.")),o.timeout=36e5,o.send(e)})}async function Fe(e,i){const t=Array.from(e||[]);if(!t.length)return[];const s=new Array(t.length),o={};for(let d=0;d<t.length;d++)o[d]=0;let n=0;const a=3;async function r(){for(;n<t.length;){const d=n++,f=t[d];try{const l=await Te(f,(p,h,v)=>{if(o[d]=p,typeof i=="function"){const y=Object.values(o).reduce((x,g)=>x+g,0),m=Math.round(y/t.length);i(m,h,v,f,d,t.length)}});s[d]=l}catch(l){if(console.warn("Fast upload error for",f.name,l),f.size<10*1024*1024){const p=await new Promise(h=>{const v=new FileReader;v.onload=()=>h({name:f.name,url:v.result,size:f.size,type:f.type||"application/octet-stream",uploadedAt:new Date}),v.onerror=()=>h(null),v.readAsDataURL(f)});s[d]=p}else throw l}}}const c=[];for(let d=0;d<Math.min(a,t.length);d++)c.push(r());return await Promise.all(c),s.filter(Boolean)}async function xt(e,i){return Fe(e,i)}function Ae({id:e="uploader",label:i="Attachments & Files",subtitle:t="Upload any file: MP4 videos (up to 1GB), images, PDFs, spreadsheets, design assets, or archives",multiple:s=!0,accept:o="",maxFiles:n=30}={}){const a=o?`accept="${o}"`:"";return`
    <div class="uploader-container" id="container-${e}">
      <label style="font-size:12.5px;font-weight:700;color:var(--text-2);display:flex;align-items:center;justify-content:space-between">
        <span>📎 ${B(i)}</span>
        <span style="font-size:11px;font-weight:500;color:var(--text-4)" id="count-${e}">0 files attached</span>
      </label>
      <div class="uploader-zone" id="zone-${e}">
        <input type="file" id="input-${e}" ${s?"multiple":""} ${a} style="display:none">
        <div class="uploader-icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        </div>
        <div class="uploader-title">Click to upload or drag &amp; drop files here</div>
        <div class="uploader-subtitle">${B(t)}</div>
        <button type="button" class="uploader-browse-btn" onclick="document.getElementById('input-${e}').click()">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 5v14M5 12h14"/></svg>
          Browse Local Files
        </button>
      </div>
      <div class="uploader-file-list" id="list-${e}"></div>
    </div>
  `}function Ee(e,i={}){const t=document.getElementById("zone-"+e),s=document.getElementById("input-"+e),o=document.getElementById("list-"+e),n=document.getElementById("count-"+e);U[e]=i.existing?[...i.existing]:[];function a(){const c=U[e]||[];if(n&&(n.textContent=`${c.length} file${c.length===1?"":"s"} attached`),!!o){if(!c.length){o.innerHTML="";return}o.innerHTML=c.map((d,f)=>{const l=Q(d.name,d.type),p=B(d.name||"File"),h=O(d.size),v=l.cls==="video"||d.name&&d.name.match(/\.(mp4|mov|webm|mkv|avi)$/i)||d.type&&d.type.startsWith("video/"),y=Be(d.url);return`
        <div class="uploader-file-item ${v?"is-video":""}" style="display:flex;flex-direction:column;gap:6px;padding:8px 10px;background:var(--bg-elevated);border:1px solid var(--border-sm);border-radius:6px;margin-bottom:8px">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
            <div class="uploader-file-info" style="display:flex;align-items:center;gap:8px;min-width:0;flex:1">
              <span class="file-type-icon ${l.cls}" style="width:24px;height:24px;font-size:13px">${l.icon}</span>
              <div style="min-width:0;flex:1">
                <div class="uploader-file-name" title="${p}" style="font-size:12px;font-weight:700;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                  ${p}
                  ${v?'<span class="badge blue" style="font-size:9.5px;padding:1px 5px;margin-left:6px">🎬 Video Deliverable</span>':""}
                </div>
                <div class="uploader-file-size" style="font-size:11px;color:var(--text-3)">${l.label} · ${h}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <button type="button" class="btn ghost small" style="padding:3px 8px;font-size:11px" onclick="window.__previewUploaderFile('${e}', ${f})">Preview / Play</button>
              <button type="button" class="uploader-file-del" title="Remove file" onclick="window.__removeUploaderFile('${e}', ${f})">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          </div>
          ${v&&y?`
            <div style="margin-top:4px;border-radius:6px;overflow:hidden;background:#000;border:1px solid var(--border-sm)">
              <video controls preload="metadata" style="width:100%;max-height:240px;display:block;" playsinline>
                <source src="${y}" type="${d.type||"video/mp4"}">
                Your browser does not support HTML5 video streaming.
              </video>
            </div>
          `:""}
        </div>
      `}).join(""),i.onChange&&i.onChange(c)}}async function r(c){const d=Array.from(c||[]);if(d.length&&o){for(let f=0;f<d.length;f++){const l=d[f],p=`up-prog-${Date.now()}-${f}`,h=B(l.name||"video.mp4"),v=O(l.size),y=l.type?.startsWith("video/")||l.name?.match(/\.(mp4|mov|webm|mkv|avi)$/i),m=document.createElement("div");m.id=p,m.className="uploader-progress-card",m.style.cssText="padding:10px 12px;background:var(--bg-elevated);border:1px solid var(--brand-500,#3b82f6);border-radius:6px;margin-bottom:8px;",m.innerHTML=`
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
          <span style="font-size:12px;font-weight:700;color:var(--text-1);display:flex;align-items:center;gap:6px">
            <span>${y?"🎬":"📎"}</span>
            <span style="max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h}</span>
          </span>
          <span style="font-size:11.5px;font-weight:700;color:var(--brand-500,#3b82f6)" id="${p}-percent">0%</span>
        </div>
        <div style="background:rgba(255,255,255,0.12);height:7px;border-radius:4px;overflow:hidden;margin-bottom:6px">
          <div id="${p}-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #3b82f6, #06b6d4);transition:width 0.1s linear;"></div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--text-3)">
          <span id="${p}-status">Uploading ${v}… please wait</span>
          <span id="${p}-bytes">0 MB / ${v}</span>
        </div>
      `,o.appendChild(m);try{const x=await Te(l,(g,u,C)=>{const E=document.getElementById(`${p}-bar`),A=document.getElementById(`${p}-percent`),L=document.getElementById(`${p}-bytes`);E&&(E.style.width=`${g}%`),A&&(A.textContent=`${g}%`),L&&(L.textContent=`${O(u)} / ${O(C)}`)});m.remove(),x&&(U[e]=[...U[e]||[],x],a())}catch(x){console.error("File upload failed:",x);const g=document.getElementById(`${p}-status`);g&&(g.textContent="❌ Upload failed: "+(x.message||"Network error"),g.style.color="var(--red-500, #ef4444)"),I("Upload failed for "+l.name+": "+(x.message||"Network error"),!0)}}I("File attached successfully! ✓")}}window.__removeUploaderFile=(c,d)=>{if(U[c]){U[c].splice(d,1);const f=window[`__update_${c}`];f&&f()}},window.__previewUploaderFile=(c,d)=>{const f=(U[c]||[])[d];f&&Ne(f)},window[`__update_${e}`]=a,t&&s&&(t.onclick=c=>{c.target.tagName!=="BUTTON"&&!c.target.closest("button")&&s.click()},t.ondragover=c=>{c.preventDefault(),t.classList.add("dragover")},t.ondragleave=()=>t.classList.remove("dragover"),t.ondrop=async c=>{c.preventDefault(),t.classList.remove("dragover"),c.dataTransfer&&c.dataTransfer.files&&c.dataTransfer.files.length&&await r(c.dataTransfer.files)},s.onchange=async()=>{const c=Array.from(s.files||[]);s.value="",c.length>0&&await r(c)}),a()}function _e(e){return U[e]||[]}function We(e,i=[]){U[e]=[...i];const t=window[`__update_${e}`];t&&t()}window.__openPreview=(e,i)=>{const t=i.closest(".attachment-chips-wrap")||i.closest("[data-attachments]");if(!t)return;const s=i.closest(".attachment-chip"),o=s?Number(s.dataset.idx):e,n=t.dataset.attachments||t.parentElement?.dataset?.attachments;if(n)try{const a=JSON.parse(decodeURIComponent(n));a[o]&&Ne(a[o])}catch{}};function kt(e,i=!1){const t=e.replace(/[^a-z0-9]/gi,"");return`
    <div class="ticket-section" id="tksec-${t}">
      <div class="ticket-section-header">
        <div class="ticket-section-title">
          <span style="font-size:14px">🎫</span>
          <span>Support &amp; Feedback</span>
          <span class="ticket-count-pill" id="tkcnt-${t}">0</span>
        </div>
        <button type="button" class="btn ghost small ticket-toggle-btn" data-jobid="${e}" data-safeid="${t}">
          + Raise Ticket
        </button>
      </div>

      <div class="ticket-create-form" id="tkform-${t}">
        <div class="form-grid-2">
          <div class="field">
            <label>Subject / Issue *</label>
            <input type="text" id="tksub-${t}" placeholder="e.g. Revision required for Instagram Reel" />
          </div>
          <div class="field">
            <label>Priority</label>
            <select id="tkpri-${t}">
              <option value="Medium" selected>🟡 Medium</option>
              <option value="Low">🟢 Low</option>
              <option value="High">🟠 High</option>
              <option value="Urgent">🔴 Urgent</option>
            </select>
          </div>
        </div>
        <div class="field" style="margin-bottom:10px">
          <label>Detailed Description *</label>
          <textarea id="tkmsg-${t}" rows="3" placeholder="Provide full details, feedback, or blockers so the team can resolve it quickly…"></textarea>
        </div>
        ${Ae({id:"tkup-"+t,label:"Attach Screenshots or Reference Files",subtitle:"Upload screenshots, mockups, briefs, or error logs"})}
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px">
          <button type="button" class="btn ghost small tk-cancel-btn" data-safeid="${t}">Cancel</button>
          <button type="button" class="btn gold small tk-submit-btn" data-jobid="${e}" data-safeid="${t}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            Submit Ticket
          </button>
        </div>
      </div>

      <div class="ticket-list" id="tklist-${t}">
        <div style="font-size:12px;color:var(--text-4);padding:8px 0;display:flex;align-items:center;gap:6px">
          <span class="pulse-dot"></span> Loading tickets…
        </div>
      </div>
    </div>`}const St={Open:"red","In Review":"amber",Resolved:"green",Closed:"gray"},Bt={Low:"green",Medium:"gray",High:"amber",Urgent:"red"};function $t(e,i){const t=(e.status||"Open").toLowerCase().replace(" ","-"),s=e.status==="Open",o=(e._id||"").slice(-4).toUpperCase(),n=yt(e.userName),a=encodeURIComponent(JSON.stringify(e.attachments||[])),r=encodeURIComponent(JSON.stringify(e.adminAttachments||[]));return`
    <div class="ticket-card status-${t}" id="tkcard-${e._id}">
      <div class="ticket-card-header">
        <div>
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px">
            <span class="ticket-id-tag">#TK-${o}</span>
            <span class="ticket-subject">${B(e.subject)}</span>
          </div>
        </div>
        <div class="ticket-meta-badges">
          <span class="badge ${St[e.status]||"gray"}">
            ${s?'<span class="pulse-dot"></span>':""} ${B(e.status)}
          </span>
          <span class="badge ${Bt[e.priority]||"gray"}">${B(e.priority)}</span>
        </div>
      </div>

      <div class="ticket-author-row">
        <div class="ticket-avatar">${n}</div>
        <div class="ticket-author-meta">
          <div class="ticket-author-name">
            ${B(e.userName)}
            <span class="ticket-role-pill">${B(e.userRole)}</span>
          </div>
          <span class="ticket-time-ago">${fe(e.createdAt)} · ${ae(e.createdAt)}</span>
        </div>
      </div>

      <div class="ticket-message-box">${B(e.message)}</div>

      ${e.attachments&&e.attachments.length?`
        <div data-attachments="${a}">
          ${ge(e.attachments,{title:"Ticket Attachments"})}
        </div>
      `:""}

      ${e.adminReply?`
        <div class="ticket-thread-wrap">
          <div class="ticket-admin-reply-card">
            <div class="ticket-admin-reply-header">
              <span class="ticket-shield-badge">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                Support Team Response
              </span>
              ${e.repliedAt?`<span style="font-size:11px;color:var(--text-4)">${fe(e.repliedAt)}</span>`:""}
            </div>
            <div class="ticket-admin-reply-text">${B(e.adminReply)}</div>
            ${e.adminAttachments&&e.adminAttachments.length?`
              <div data-attachments="${r}">
                ${ge(e.adminAttachments,{title:"Support Attached Files"})}
              </div>
            `:""}
          </div>
        </div>`:""}

      ${i?`
        <div class="ticket-toolbar">
          <label style="font-size:11px;font-weight:700;color:var(--text-4);text-transform:uppercase">Status:</label>
          <select class="tk-status-sel" data-tkid="${e._id}" style="font-size:12px;padding:5px 8px;border:1px solid var(--border-sm);border-radius:var(--r-sm);background:var(--bg-surface);color:var(--text-1)">
            <option value="Open" ${e.status==="Open"?"selected":""}>🔴 Open</option>
            <option value="In Review" ${e.status==="In Review"?"selected":""}>🟡 In Review</option>
            <option value="Resolved" ${e.status==="Resolved"?"selected":""}>🟢 Resolved</option>
            <option value="Closed" ${e.status==="Closed"?"selected":""}>⚪ Closed</option>
          </select>

          <button class="btn ghost small tk-reply-toggle" data-tkid="${e._id}" type="button">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            ${e.adminReply?"Edit Reply":"💬 Reply"}
          </button>

          ${e.status!=="Resolved"?`
            <button class="btn ghost small tk-quick-resolve-btn" data-tkid="${e._id}" type="button" style="color:var(--green-600);border-color:var(--green-400)">
              ✓ Quick Resolve
            </button>`:""}

          <button class="btn danger small tk-del-btn" data-tkid="${e._id}" type="button" style="margin-left:auto;padding:3px 8px;font-size:11px">Delete</button>

          <div class="ticket-reply-form" id="tkreplyform-${e._id}">
            <div class="ticket-templates-bar">
              <span style="font-size:10px;font-weight:700;color:var(--text-4);text-transform:uppercase;align-self:center">Quick:</span>
              <button type="button" class="ticket-template-btn" data-tkid="${e._id}" data-tpl="We are actively investigating this and will update you shortly.">🔍 Investigating</button>
              <button type="button" class="ticket-template-btn" data-tkid="${e._id}" data-tpl="This issue has been resolved and the updates have been saved.">✅ Resolved</button>
              <button type="button" class="ticket-template-btn" data-tkid="${e._id}" data-tpl="Could you please provide more details so we can assist further?">ℹ️ Need Info</button>
            </div>
            <textarea id="tkreplytxt-${e._id}" rows="2" placeholder="Write response to ticket..." style="font-size:13px;padding:8px 10px;border:1px solid var(--border-sm);border-radius:var(--r-sm);background:var(--bg-surface);color:var(--text-1);resize:vertical;width:100%;box-sizing:border-box">${B(e.adminReply||"")}</textarea>
            ${Ae({id:"tkreplyup-"+e._id,label:"Attach Response Files / Deliverables",subtitle:"Upload updated files, receipts, or resolution proofs"})}
            <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:8px">
              <button class="btn ghost small tk-reply-cancel" data-tkid="${e._id}" type="button">Cancel</button>
              <button class="btn gold small tk-reply-save" data-tkid="${e._id}" type="button">Save Response</button>
            </div>
          </div>
        </div>`:""}
    </div>`}async function K(e,i,t){const s=document.getElementById("tklist-"+i),o=document.getElementById("tkcnt-"+i);if(s)try{const n=await W("/tickets/job/"+e);o&&(o.textContent=n.length),n.length?(s.innerHTML=n.map(a=>$t(a,t)).join(""),Ct(e,i,t,s,n)):s.innerHTML='<div style="font-size:12px;color:var(--text-4);padding:8px 0;font-style:italic">No tickets on this job yet.</div>'}catch{s.innerHTML='<div style="font-size:12px;color:var(--s-red-text)">Could not load tickets.</div>'}}function Ct(e,i,t,s,o){t&&(s.querySelectorAll(".tk-status-sel").forEach(n=>{n.onchange=async()=>{try{await F("/tickets/"+n.dataset.tkid,{status:n.value}),I("Status updated"),K(e,i,t)}catch(a){I(a.message,!0)}}}),s.querySelectorAll(".tk-quick-resolve-btn").forEach(n=>{n.onclick=async()=>{try{await F("/tickets/"+n.dataset.tkid,{status:"Resolved"}),I("Ticket marked as Resolved! 🎉"),K(e,i,t)}catch(a){I(a.message,!0)}}}),s.querySelectorAll(".ticket-template-btn").forEach(n=>{n.onclick=()=>{const a=document.getElementById("tkreplytxt-"+n.dataset.tkid);a&&(a.value=n.dataset.tpl,a.focus())}}),s.querySelectorAll(".tk-reply-toggle").forEach(n=>{n.onclick=()=>{const a=n.dataset.tkid,r=document.getElementById("tkreplyform-"+a);if(r){r.classList.toggle("show");const c=o.find(d=>d._id===a);Ee("tkreplyup-"+a,{existing:c?c.adminAttachments:[]})}}}),s.querySelectorAll(".tk-reply-cancel").forEach(n=>{n.onclick=()=>{const a=document.getElementById("tkreplyform-"+n.dataset.tkid);a&&a.classList.remove("show")}}),s.querySelectorAll(".tk-reply-save").forEach(n=>{n.onclick=async()=>{const a=n.dataset.tkid,r=document.getElementById("tkreplytxt-"+a);if(!r)return;const c=_e("tkreplyup-"+a);try{await F("/tickets/"+a,{adminReply:r.value.trim(),adminAttachments:c}),I("Response saved! 🛡️"),K(e,i,t)}catch(d){I(d.message,!0)}}}),s.querySelectorAll(".tk-del-btn").forEach(n=>{n.onclick=async()=>{if(confirm("Permanently delete this ticket?"))try{await X("/tickets/"+n.dataset.tkid),I("Ticket deleted"),K(e,i,t)}catch(a){I(a.message,!0)}}}))}function It(e,i=!1){const t=e.replace(/[^a-z0-9]/gi,"");K(e,t,i),Ee("tkup-"+t);const s=document.querySelector(`[data-jobid="${e}"].ticket-toggle-btn`);s&&(s.onclick=()=>{const a=document.getElementById("tkform-"+t);if(!a)return;const r=a.style.display==="block";a.style.display=r?"none":"block",s.textContent=r?"+ Raise Ticket":"✕ Cancel"});const o=document.querySelector(`.tk-cancel-btn[data-safeid="${t}"]`);o&&(o.onclick=()=>{const a=document.getElementById("tkform-"+t);a&&(a.style.display="none"),s&&(s.textContent="+ Raise Ticket")});const n=document.querySelector(`.tk-submit-btn[data-safeid="${t}"]`);n&&(n.onclick=async()=>{const a=(document.getElementById("tksub-"+t)||{}).value?.trim(),r=(document.getElementById("tkmsg-"+t)||{}).value?.trim(),c=(document.getElementById("tkpri-"+t)||{}).value,d=_e("tkup-"+t);if(!a){I("Please enter a subject",!0);return}if(!r){I("Please enter a message",!0);return}n.disabled=!0,n.textContent="Submitting…";try{await ve("/tickets",{jobId:e,subject:a,message:r,priority:c,attachments:d}),I("Ticket submitted! 🎫");const f=document.getElementById("tkform-"+t);f&&(f.style.display="none"),s&&(s.textContent="+ Raise Ticket");const l=document.getElementById("tksub-"+t),p=document.getElementById("tkmsg-"+t);l&&(l.value=""),p&&(p.value=""),We("tkup-"+t,[]),K(e,t,i)}catch(f){I(f.message,!0)}finally{n.disabled=!1,n.innerHTML='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Submit Ticket'}})}function Nt(){return""}function Tt(){}function Ve(e={}){const{title:i="Account Settings & Credentials",subtitle:t="Update your personal name, login email, and security password",showCardWrapper:s=!0,formId:o="accSettingsForm"}=e,n=P()||{},a=n.name?n.name.charAt(0).toUpperCase():"U",r=(n.role||"user").toUpperCase(),c=typeof window<"u"?localStorage.getItem("ci360_notif_enabled")!=="false"&&"Notification"in window&&Notification.permission==="granted":!0,d=typeof navigator<"u"&&(navigator.brave&&typeof navigator.brave.isBrave=="function"||/Brave/i.test(navigator.userAgent)),f=typeof window<"u"&&"Notification"in window?Notification.permission:"default",l=f==="granted"?"Status: 🟢 Active on this laptop & browser":f==="denied"?`Status: 🔴 Blocked by browser. Click the lock/shield icon next to URL in ${d?"Brave":"your browser"} bar to allow.`:"Status: ⚪ Ready to enable (Click toggle or Send Test Alert)";return`
    <div class="${s?"card":""}" style="max-width:100%;margin:0;width:100%;box-sizing:border-box;" id="${o}-wrap">
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid var(--border);">
        <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,var(--gold-500,#d4af37),#b8860b);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;font-size:20px;box-shadow:0 4px 12px rgba(212,175,55,0.25);flex-shrink:0;">
          ${B(a)}
        </div>
        <div style="min-width:0;flex:1;">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <h3 style="font-size:18px;font-weight:700;color:var(--text-1);margin:0;">${B(i)}</h3>
            <span class="badge gold" style="font-size:11px;padding:2px 8px;">${B(r)}</span>
          </div>
          <div style="font-size:13px;color:var(--text-3);margin-top:2px;">${B(t)}</div>
        </div>
      </div>

      <form id="${o}" onsubmit="return false;" style="display:flex;flex-direction:column;gap:20px;">
        <!-- Personal Identity -->
        <div>
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--gold-500,#d4af37);margin-bottom:12px;display:flex;align-items:center;gap:6px;">
            <span>👤</span> Profile Identity
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));gap:16px;">
            <div class="field" style="margin-bottom:0;">
              <label for="${o}-name" style="font-size:12px;font-weight:600;color:var(--text-2);margin-bottom:6px;display:block;">Username / Full Name *</label>
              <input type="text" id="${o}-name" class="input" value="${B(n.name||"")}" placeholder="Your display name" required autocomplete="name">
            </div>
            <div class="field" style="margin-bottom:0;">
              <label for="${o}-email" style="font-size:12px;font-weight:600;color:var(--text-2);margin-bottom:6px;display:block;">Email Address *</label>
              <input type="email" id="${o}-email" class="input" value="${B(n.email||"")}" placeholder="name@company.com" required autocomplete="email">
            </div>
          </div>
        </div>

        <!-- Security & Password -->
        <div style="padding-top:16px;border-top:1px dashed var(--border);">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--gold-500,#d4af37);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
            <span>🔐</span> Change Password
          </div>
          <div style="font-size:12px;color:var(--text-3);margin-bottom:14px;">
            Leave password fields blank if you only want to update your name or email.
          </div>

          <div class="field" style="margin-bottom:14px;">
            <label for="${o}-currentPass" style="font-size:12px;font-weight:600;color:var(--text-2);margin-bottom:6px;display:block;">Current Password</label>
            <div style="position:relative;">
              <input type="password" id="${o}-currentPass" class="input" placeholder="Enter current password" autocomplete="current-password" style="padding-right:42px;">
              <button type="button" class="pass-toggle-btn" data-target="${o}-currentPass" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);padding:4px 6px;border:none;background:transparent;color:var(--text-3);cursor:pointer;font-size:15px;line-height:1;" title="Toggle visibility" aria-label="Toggle password visibility">👁️</button>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(260px, 1fr));gap:16px;">
            <div class="field" style="margin-bottom:0;">
              <label for="${o}-newPass" style="font-size:12px;font-weight:600;color:var(--text-2);margin-bottom:6px;display:block;">New Password</label>
              <div style="position:relative;">
                <input type="password" id="${o}-newPass" class="input" placeholder="Min. 6 characters" autocomplete="new-password" style="padding-right:42px;">
                <button type="button" class="pass-toggle-btn" data-target="${o}-newPass" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);padding:4px 6px;border:none;background:transparent;color:var(--text-3);cursor:pointer;font-size:15px;line-height:1;" title="Toggle visibility" aria-label="Toggle password visibility">👁️</button>
              </div>
            </div>
            <div class="field" style="margin-bottom:0;">
              <label for="${o}-confirmPass" style="font-size:12px;font-weight:600;color:var(--text-2);margin-bottom:6px;display:block;">Confirm New Password</label>
              <div style="position:relative;">
                <input type="password" id="${o}-confirmPass" class="input" placeholder="Re-enter new password" autocomplete="new-password" style="padding-right:42px;">
                <button type="button" class="pass-toggle-btn" data-target="${o}-confirmPass" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);padding:4px 6px;border:none;background:transparent;color:var(--text-3);cursor:pointer;font-size:15px;line-height:1;" title="Toggle visibility" aria-label="Toggle password visibility">👁️</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Notifications & Alerts (Browser / Laptop / Web App) -->
        <div style="padding-top:16px;border-top:1px dashed var(--border);">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--gold-500,#d4af37);margin-bottom:6px;display:flex;align-items:center;gap:6px;">
            <span>🔔</span> Laptop & Browser Notifications
          </div>
          <div style="font-size:12px;color:var(--text-3);margin-bottom:14px;">
            Receive real-time desktop popups on your laptop and browser when tasks are assigned, dates change, or jobs update. Works seamlessly in browser tabs and installed web apps.
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;background:var(--bg-2,rgba(255,255,255,0.03));padding:12px 16px;border-radius:10px;border:1px solid var(--border);">
            <div style="display:flex;align-items:center;gap:12px;">
              <input type="checkbox" id="${o}-notifToggle" class="checkbox" ${c?"checked":""} style="width:18px;height:18px;cursor:pointer;">
              <div>
                <label for="${o}-notifToggle" style="font-size:13px;font-weight:600;color:var(--text-1);cursor:pointer;display:block;" id="${o}-notifStateText">
                  ${c?"Notifications Enabled":"Notifications Disabled"}
                </label>
                <div style="font-size:11.5px;color:var(--text-3);" id="${o}-notifSubtext">
                  ${l}
                </div>
              </div>
            </div>
            <button type="button" class="btn ghost small" id="${o}-testNotifBtn" style="padding:6px 12px;font-size:12px;display:inline-flex;align-items:center;gap:6px;">
              <span>🔔</span> Send Test Alert
            </button>
          </div>
          <div style="margin-top:10px;font-size:11.5px;color:var(--text-3);line-height:1.4;">
            💡 <strong>Brave, Chrome, Edge & Firefox on Laptops:</strong> Notifications pop up in the Windows Action Center (bottom-right of your screen) with audio chime. In Brave, ensure notifications are allowed under the site shield/lock icon in the URL bar.
          </div>
        </div>

        <!-- Alert Notice Box -->
        <div id="${o}-alert" style="display:none;padding:12px 14px;border-radius:8px;font-size:13px;line-height:1.4;"></div>

        <!-- Footer Actions -->
        <div style="display:flex;align-items:center;justify-content:flex-end;gap:12px;padding-top:8px;">
          <button type="button" class="btn gold" id="${o}-saveBtn" style="min-width:150px;display:flex;align-items:center;justify-content:center;gap:8px;">
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </div>
  `}function Je(e,i={}){const{formId:t="accSettingsForm",onSaved:s=null,modalBg:o=null}=i,n=e||document;n.querySelectorAll(".pass-toggle-btn").forEach(v=>{v.onclick=()=>{const y=v.dataset.target,m=n.querySelector("#"+y)||document.getElementById(y);if(m){const x=m.type==="password";m.type=x?"text":"password",v.textContent=x?"🙈":"👁️",v.style.opacity=x?"1":"0.65"}}});const a=n.querySelector("#"+t+"-notifToggle")||document.getElementById(t+"-notifToggle"),r=n.querySelector("#"+t+"-notifStateText")||document.getElementById(t+"-notifStateText"),c=n.querySelector("#"+t+"-notifSubtext")||document.getElementById(t+"-notifSubtext"),d=n.querySelector("#"+t+"-testNotifBtn")||document.getElementById(t+"-testNotifBtn");a&&(a.onchange=async()=>{if(a.checked){if("Notification"in window&&Notification.permission!=="granted"&&!await V()){a.checked=!1,r&&(r.textContent="Notifications Disabled"),c&&(c.textContent="Status: Permission not granted");return}localStorage.setItem("ci360_notif_enabled","true"),r&&(r.textContent="Notifications Enabled"),c&&(c.textContent="Status: Active on this device"),I("Notifications enabled on this laptop/device! 🔔")}else localStorage.setItem("ci360_notif_enabled","false"),r&&(r.textContent="Notifications Disabled"),c&&(c.textContent="Status: Disabled in settings"),I("Notifications disabled on this laptop/device.")}),d&&(d.onclick=async()=>{if("Notification"in window&&Notification.permission!=="granted"&&!await V()){Notification.permission==="denied"?alert(`Notifications are blocked by your browser.

In Brave or Chrome, click the lock or shield icon on the left of the address bar, set Notifications to "Allow", and reload.`):I("Please grant notification permission in your browser.",!0);return}localStorage.setItem("ci360_notif_enabled","true"),a&&(a.checked=!0),r&&(r.textContent="Notifications Enabled"),c&&(c.textContent="Status: 🟢 Active on this laptop & browser"),await G({title:"CI360 Laptop Alert 🔔",message:"Desktop & downloaded app notifications are active and working!",id:"ci360-test-"+Date.now()}),I("Test notification sent to your laptop/browser! 🔔")});const f=n.querySelector("#"+t+"-saveBtn")||document.getElementById(t+"-saveBtn"),l=n.querySelector("#"+t+"-alert")||document.getElementById(t+"-alert");function p(v,y=!0){l&&(l.style.display="block",l.style.background=y?"rgba(239,68,68,0.12)":"rgba(34,197,94,0.12)",l.style.border=y?"1px solid rgba(239,68,68,0.3)":"1px solid rgba(34,197,94,0.3)",l.style.color=y?"#ef4444":"#22c55e",l.innerHTML=(y?"⚠️ ":"✓ ")+B(v))}function h(){l&&(l.style.display="none")}f&&(f.onclick=async()=>{h();const v=n.querySelector("#"+t+"-name")||document.getElementById(t+"-name"),y=n.querySelector("#"+t+"-email")||document.getElementById(t+"-email"),m=n.querySelector("#"+t+"-currentPass")||document.getElementById(t+"-currentPass"),x=n.querySelector("#"+t+"-newPass")||document.getElementById(t+"-newPass"),g=n.querySelector("#"+t+"-confirmPass")||document.getElementById(t+"-confirmPass"),u=(v?.value||"").trim(),C=(y?.value||"").trim(),E=m?.value||"",A=x?.value||"",L=g?.value||"";if(!u){p("Please enter your full name or username.",!0),v?.focus();return}if(!C||!C.includes("@")){p("Please enter a valid email address.",!0),y?.focus();return}if(A||L){if(!E){p("Please enter your current password to set a new password.",!0),m?.focus();return}if(A.length<6){p("New password must be at least 6 characters long.",!0),x?.focus();return}if(A!==L){p("New passwords do not match. Please re-check.",!0),g?.focus();return}}const k={name:u,email:C};A&&(k.currentPassword=E,k.newPassword=A);const b=f.innerHTML;f.disabled=!0,f.innerHTML="<span>Saving Changes…</span>";try{const $=await F("/auth/profile",k);$&&$.token&&$.user&&se($.token,$.user),document.querySelectorAll(".topbar-user-name, .sidebar-user .name, .tud-name").forEach(S=>{S.textContent=$.user.name}),document.querySelectorAll(".tud-email").forEach(S=>{S.textContent=$.user.email});const _=$.user.name?$.user.name.charAt(0).toUpperCase():"U";document.querySelectorAll(".topbar-user-avatar span, .user-avatar, .tud-avatar").forEach(S=>{S.classList.contains("topbar-online-dot")||(S.textContent=_)}),m&&(m.value=""),x&&(x.value=""),g&&(g.value=""),p("Account credentials updated successfully!",!1),I("Account settings saved! ✓"),typeof s=="function"&&s($.user),o&&setTimeout(()=>{try{o.remove()}catch{}},900)}catch($){p($.message||"Failed to update credentials. Please try again.",!0),I($.message||"Update failed",!0)}finally{f.disabled=!1,f.innerHTML=b}})}function me(){const e=`
    <div style="position:relative;padding:12px 6px;">
      <button type="button" id="closeAccSettingsModalBtn" style="position:absolute;top:-4px;right:0;border:none;background:transparent;color:var(--text-3);font-size:20px;cursor:pointer;padding:6px 10px;" aria-label="Close modal">✕</button>
      ${Ve({title:"Account Settings",subtitle:"Manage your personal email, username, and password",showCardWrapper:!1,formId:"modalAccSettingsForm"})}
    </div>
  `,i=re(e),t=i.querySelector("#closeAccSettingsModalBtn");return t&&(t.onclick=()=>i.remove()),Je(i,{formId:"modalAccSettingsForm",modalBg:i}),i}window.__setTheme=function(e){Y(e)};Object.assign(window,{getToken:q,getUser:P,setSession:se,clearSession:be,requireAuth:Ge,initTheme:Ue,api:j,apiGet:W,apiPost:ve,apiPut:F,apiPatch:Ke,apiDelete:X,fmtINR:ke,fmtHours:et,escapeHtml:B,fmtDate:ae,flashToast:I,openModal:re,logout:te,getTheme:D,setTheme:Y,initServiceWorker:$e,playNotificationChime:le,triggerPhoneVibration:ce,requestNotificationPermission:V,triggerSystemNotification:G,checkAndShowGlobalNotifBanner:ye,isNotificationEnabled:ue,setNotificationEnabled:it,fmtFileSize:O,formatFileSize:ht,uploadSingleFileDirectly:Te,uploadMultipleFilesFast:Fe,getFileCategory:Q,isImageAttachment:wt,openFilePreviewModal:Ne,renderAttachmentChips:ge,uploadFilesToServer:xt,renderAttachmentUploader:Ae,bindAttachmentUploader:Ee,getUploaderAttachments:_e,setUploaderAttachments:We,renderRoleSwitcher:Nt,bindRoleSwitcher:Tt,renderNotificationBell:qe,initNotificationBell:Re,openNotificationModal:Se,getNotifIcon:Ie,renderAppShell:ct,bindAppShellEvents:dt,renderSkeletonCards:ut,renderEmptyState:ft,renderKpiCard:gt,renderBadge:mt,renderProgressBar:bt,renderPeriodPicker:vt,renderSupportTicketSection:kt,bindSupportTicketSection:It,renderAccountSettingsCard:Ve,bindAccountSettingsCard:Je,openAccountSettingsModal:me,getArchive:Ye,restoreArchiveItem:Qe,purgeArchiveItem:Xe,purgeAllArchive:Ze,DEFAULT_SIDEBAR_CONFIG:we,getCachedSidebarNavConfig:xe,fetchSidebarNavConfig:st,saveSidebarNavConfig:at,resetSidebarNavConfig:rt,filterTabsForDashboard:He,saveUserModulePermissions:lt});(function(){if(typeof window>"u"||window.__ci360SearchableSelectInit)return;window.__ci360SearchableSelectInit=!0;function i(){if(document.getElementById("ci360-searchable-select-styles"))return;const r=document.createElement("style");r.id="ci360-searchable-select-styles",r.textContent=`
      .ci360-ss-popover {
        position: fixed;
        background: var(--bg-card, #111827);
        border: 1px solid var(--border-md, rgba(255,255,255,0.16));
        border-radius: 10px;
        box-shadow: 0 16px 40px rgba(0,0,0,0.45);
        z-index: 2147483000;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        font-family: inherit;
      }
      .ci360-ss-search-wrap {
        padding: 8px;
        border-bottom: 1px solid var(--border-sm, rgba(255,255,255,0.08));
        position: relative;
        display: flex;
        align-items: center;
      }
      .ci360-ss-search-icon {
        position: absolute;
        left: 17px;
        font-size: 12px;
        opacity: 0.7;
        pointer-events: none;
      }
      .ci360-ss-search-input {
        width: 100%;
        box-sizing: border-box;
        padding: 7px 10px 7px 28px;
        border-radius: 7px;
        border: 1px solid var(--border-md, rgba(255,255,255,0.16));
        background: var(--bg-elevated, rgba(255,255,255,0.05));
        color: var(--text-1, #f8fafc);
        font-size: 12.5px;
        outline: none;
      }
      .ci360-ss-search-input:focus {
        border-color: var(--accent, #3b82f6);
      }
      .ci360-ss-list {
        max-height: 240px;
        overflow-y: auto;
        padding: 4px;
      }
      .ci360-ss-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        width: 100%;
        text-align: left;
        background: transparent;
        border: none;
        border-radius: 6px;
        padding: 7px 10px;
        font-size: 12.5px;
        color: var(--text-1, #f8fafc);
        cursor: pointer;
      }
      .ci360-ss-item:hover, .ci360-ss-item.is-highlighted {
        background: rgba(59,130,246,0.16);
      }
      .ci360-ss-item.is-selected {
        font-weight: 700;
        color: var(--accent, #60a5fa);
      }
      .ci360-ss-item.is-disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
      .ci360-ss-empty {
        padding: 14px 10px;
        text-align: center;
        font-size: 12px;
        color: var(--text-3, #94a3b8);
      }
    `,document.head.appendChild(r)}let t=null,s=null;function o(){t&&(t.remove(),t=null),s=null}function n(r){return!r||r.tagName!=="SELECT"||r.multiple||r.disabled||r.dataset.noSearch==="true"?!1:r.dataset.searchable==="true"||r.options.length>=5}function a(r){if(s===r&&t){o();return}o(),i(),s=r;const c=document.createElement("div");c.className="ci360-ss-popover",c.innerHTML=`
      <div class="ci360-ss-search-wrap">
        <span class="ci360-ss-search-icon">🔍</span>
        <input type="text" class="ci360-ss-search-input" placeholder="Search..." autocomplete="off" />
      </div>
      <div class="ci360-ss-list"></div>
    `,document.body.appendChild(c),t=c;const d=c.querySelector(".ci360-ss-search-input"),f=c.querySelector(".ci360-ss-list");let l=-1,p=[];function h(){const m=r.getBoundingClientRect(),x=Math.min(Math.max(m.width,230),window.innerWidth-16);let g=m.left;g+x>window.innerWidth-8&&(g=Math.max(8,window.innerWidth-x-8));const u=300;let C=m.bottom+4;C+u>window.innerHeight-8&&m.top>u&&(C=Math.max(8,m.top-Math.min(c.offsetHeight||u,u)-4)),c.style.width=x+"px",c.style.left=g+"px",c.style.top=C+"px"}function v(m){if(!m||m.disabled)return;const x=r.value!==m.value;r.value=m.value,o(),r.focus(),x&&(r.dispatchEvent(new Event("input",{bubbles:!0})),r.dispatchEvent(new Event("change",{bubbles:!0})))}function y(){const m=(d.value||"").trim().toLowerCase(),x=Array.from(r.options);if(p=m?x.filter(g=>(g.textContent||"").toLowerCase().includes(m)):x,!p.length){f.innerHTML='<div class="ci360-ss-empty">No matching results</div>',l=-1;return}l>=p.length&&(l=0),f.innerHTML=p.map((g,u)=>{const C=g.value===r.value;return`
          <button type="button" class="ci360-ss-item ${C?"is-selected":""} ${u===l?"is-highlighted":""} ${g.disabled?"is-disabled":""}" data-idx="${u}">
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${B(g.textContent||"")}</span>
            ${C?"<span>✓</span>":""}
          </button>
        `}).join(""),f.querySelectorAll(".ci360-ss-item").forEach(g=>{g.onmousedown=u=>{u.preventDefault(),u.stopPropagation();const C=Number(g.dataset.idx);v(p[C])}})}y(),h(),setTimeout(()=>{d&&d.focus(),h()},0),d.oninput=()=>{l=0,y()},d.onkeydown=m=>{if(m.key==="Escape")m.preventDefault(),o(),r.focus();else if(m.key==="ArrowDown"){if(m.preventDefault(),p.length){l=(l+1)%p.length,y();const x=f.querySelector(".is-highlighted");x&&x.scrollIntoView({block:"nearest"})}}else if(m.key==="ArrowUp"){if(m.preventDefault(),p.length){l=(l-1+p.length)%p.length,y();const x=f.querySelector(".is-highlighted");x&&x.scrollIntoView({block:"nearest"})}}else if(m.key==="Enter"){m.preventDefault();const x=p[l>=0?l:0];x&&v(x)}}}document.addEventListener("mousedown",r=>{if(t&&t.contains(r.target))return;const c=r.target&&r.target.closest?r.target.closest("select"):null;if(c&&n(c)){r.button===0&&(r.preventDefault(),a(c));return}t&&o()},!0),document.addEventListener("keydown",r=>{const c=document.activeElement;c&&n(c)&&(r.key===" "||r.key==="ArrowDown"||r.key==="Enter")&&(t||(r.preventDefault(),a(c)))},!0),window.addEventListener("resize",()=>{t&&o()})})();export{Ne as A,Ke as B,Te as C,we as D,We as E,O as F,fe as G,Fe as H,P as I,q as J,be as K,se as L,Ge as a,dt as b,W as c,st as d,B as e,He as f,ke as g,ae as h,Ue as i,ve as j,I as k,X as l,F as m,Ve as n,Je as o,re as p,Et as q,ct as r,At as s,xe as t,lt as u,at as v,rt as w,Ae as x,Ee as y,_e as z};
