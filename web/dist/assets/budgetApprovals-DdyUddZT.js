import{c as Le,k as S,e as u,A as Oa,B as st,l as rt,q as Fa,p as zt,s as Pa,t as Ot,m as Ut,j as $e,C as Ua,E as Ha,F as va,G as oa,H as ya}from"./api-MV6lwsqM.js";import{P as za}from"./proposals-Ceb802le.js";const ka={displayName:"Daily Planner",weekStartsOn:1,timezone:"Asia/Kolkata",defaultPriority:"Medium",density:"comfortable",soundEnabled:!0};function Ga(){try{const n=localStorage.getItem("ci360_planner_settings");if(n)return Object.assign({},ka,JSON.parse(n))}catch{}return Object.assign({},ka)}function Wa(n){try{localStorage.setItem("ci360_planner_settings",JSON.stringify(n))}catch{}}function Je(){const n=new Date,i=n.getFullYear(),e=String(n.getMonth()+1).padStart(2,"0"),p=String(n.getDate()).padStart(2,"0");return`${i}-${e}-${p}`}function Yt(n,i){const e=new Date(n+"T00:00:00");e.setDate(e.getDate()+i);const p=e.getFullYear(),b=String(e.getMonth()+1).padStart(2,"0"),m=String(e.getDate()).padStart(2,"0");return`${p}-${b}-${m}`}function _t(n){return n?new Date(n+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}):"—"}function Ue(n){return n?new Date(n+"T00:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}):"—"}function Va(n){return n?new Date(n+"T00:00:00").toLocaleDateString("en-US",{weekday:"short"}):""}function Mt(n,i=1){const e=new Date(n+"T00:00:00"),p=e.getDay(),b=(p<i?7:0)+p-i,m=new Date(e);m.setDate(e.getDate()-b);const c=[];for(let r=0;r<7;r++){const O=new Date(m);O.setDate(m.getDate()+r);const Y=O.getFullYear(),P=String(O.getMonth()+1).padStart(2,"0"),M=String(O.getDate()).padStart(2,"0");c.push(`${Y}-${P}-${M}`)}return c}function Ka(){try{const n=window.AudioContext||window.webkitAudioContext;if(!n)return;const i=new n,e=i.currentTime,p=i.createOscillator(),b=i.createGain();p.type="sine",p.frequency.setValueAtTime(523.25,e),p.frequency.exponentialRampToValueAtTime(783.99,e+.15),b.gain.setValueAtTime(.2,e),b.gain.exponentialRampToValueAtTime(.001,e+.35),p.connect(b),b.connect(i.destination),p.start(e),p.stop(e+.35)}catch{}}function wi(n,i={}){const{userRole:e="employee",currentUser:p=null,onNavigate:b=null}=i,m=e==="superadmin"||e==="admin";let c=Ga(),r={selectedDate:Je(),viewMode:"daily",filterStatus:"all",searchQuery:"",groupByEmployee:m,collapsedEmployees:{},selectedCategory:"all",selectedPersonnelId:"all",reportPersonnelId:"all",tasks:[],personnelList:[],clientList:[],loading:!1};Ya(),O();async function O(){r.loading=!0,Y();try{const t=[Le("/tasks"),Le("/personnel").catch(()=>[]),Le("/clients").catch(()=>[])],[o,x,w]=await Promise.all(t);r.tasks=Array.isArray(o)?o:[],x&&(r.personnelList=Array.isArray(x)?x:[]),w&&(r.clientList=Array.isArray(w)?w:[])}catch(t){S("Failed to load planner tasks: "+t.message,!0)}finally{r.loading=!1,f()}}function Y(){n.innerHTML=`
      <div class="ci360-planner-wrap">
        <div class="ci360-planner-skeleton" style="padding:24px;background:var(--bg-card);border-radius:var(--r-lg);border:1px solid var(--border-sm)">
          <div style="height:32px;width:240px;background:var(--border-xs);border-radius:6px;margin-bottom:12px;animation:pulse 1.5s infinite"></div>
          <div style="height:18px;width:340px;background:var(--border-xs);border-radius:4px;margin-bottom:28px"></div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(140px, 1fr));gap:12px;margin-bottom:24px">
            <div style="height:80px;background:var(--border-xs);border-radius:10px"></div>
            <div style="height:80px;background:var(--border-xs);border-radius:10px"></div>
            <div style="height:80px;background:var(--border-xs);border-radius:10px"></div>
            <div style="height:80px;background:var(--border-xs);border-radius:10px"></div>
          </div>
          <div style="height:200px;background:var(--border-xs);border-radius:12px"></div>
        </div>
      </div>
    `}function P(t){return r.tasks.filter(o=>{if(o.isDeleted===!0)return!1;if(m&&r.selectedPersonnelId!=="all"){const E=o.personnelId?._id||o.personnelId,L=String(E)===String(r.selectedPersonnelId),j=Array.isArray(o.coOwners)&&o.coOwners.some(I=>{const B=I.personnelId?._id||I.personnelId||I.userId?._id||I.userId;return String(B)===String(r.selectedPersonnelId)});if(!L&&!j)return!1}const x=o.completionDateStr||o.dateStr||(o.dueDate?new Date(o.dueDate).toISOString().slice(0,10):""),w=o.assignedDateStr||(o.assignedDate?new Date(o.assignedDate).toISOString().slice(0,10):"")||(o.createdAt?new Date(o.createdAt).toISOString().slice(0,10):"")||x;if(o.status==="In Progress"){const E=w&&x&&w<=x?w:x||w,L=w&&x&&w<=x?x:w||x;if(E&&L){if(t>=E&&t<=L)return!0}else{if(x&&x===t)return!0;if(w&&w===t)return!0}}return x&&x===t||o.status!=="Completed"&&w&&w===t?!0:!x&&!w?t===Je():!1})}function M(t,o){if(t.status==="Completed")return!1;const x=t.completionDateStr||t.dateStr||(t.dueDate?new Date(t.dueDate).toISOString().slice(0,10):"");return x?x<o:!1}function H(t,o){const x=t.length,w=t.filter(B=>B.status==="Completed").length,E=t.filter(B=>B.status==="In Progress").length,L=t.filter(B=>B.status==="Pending"||B.status==="Todo").length,j=t.filter(B=>M(B,o)).length,I=x>0?Math.round(w/x*100):0;return{total:x,completed:w,inProgress:E,pending:L,overdue:j,percent:I}}function f(){const t=Je(),o=r.selectedDate===t,x=P(r.selectedDate),w=H(x,t);n.innerHTML=`
      <div class="ci360-planner-wrap ${c.density==="compact"?"is-compact":""}">
        
        <!-- Planner Main Header (Hero Card) -->
        <header class="ci360-planner-header">
          <div class="ci360-planner-header-left">
            <div class="ci360-planner-hero-icon">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="3" ry="3"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
                <path d="m9 16 2 2 4-4"></path>
              </svg>
            </div>
            <div class="ci360-planner-title-group">
              <h1 class="ci360-planner-heading">${u(c.displayName||"Daily Planner")}</h1>
              <p class="ci360-planner-subheading">Plan your day. Track your progress.</p>
            </div>
          </div>

          <div class="ci360-planner-header-actions">
            <!-- View Mode Switcher -->
            <div class="ci360-view-switcher" role="tablist">
              <button type="button" class="ci360-switch-btn ${r.viewMode==="daily"?"active":""}" id="btnViewDaily" title="Daily View">
                <span>📅 Daily</span>
              </button>
              <button type="button" class="ci360-switch-btn ${r.viewMode==="weekly"?"active":""}" id="btnViewWeekly" title="Weekly View">
                <span>🗓️ Weekly</span>
              </button>
              <button type="button" class="ci360-switch-btn ${r.viewMode==="report"?"active":""}" id="btnViewReport" title="Weekly Analytics & Report">
                <span>📊 Report</span>
              </button>
            </div>

            <!-- Primary Add Task Button -->
            <button type="button" class="ci360-btn-primary ${r.selectedDate<t?"is-locked-past":""}" id="btnOpenAddTaskModal" title="${r.selectedDate<t?"Cannot add tasks on previous dates (switch to today or later)":"Add Task"}">
              ${r.selectedDate<t?`
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <span>Add Task (Past Date)</span>
              `:`
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                <span>Add Task</span>
              `}
            </button>

            <!-- Recent Tasks Button -->
            <button type="button" class="ci360-btn-secondary" id="btnOpenRecentModal" title="See latest added, completed, or changed tasks" style="display:inline-flex;align-items:center;gap:6px;font-weight:600;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>Recent</span>
            </button>

            <!-- Actions Dropdown Button -->
            <div class="ci360-dropdown-wrap">
              <button type="button" class="ci360-btn-secondary" id="btnPlannerActionsMenu" title="More Tools & Exports">
                <span>Tools & Export ▾</span>
              </button>
              <div class="ci360-dropdown-menu hidden" id="plannerActionsDropdown">
                <button type="button" class="ci360-menu-item" id="btnActionImport">
                  <span class="icon">📥</span>
                  <div class="meta">
                    <strong>Import Task List</strong>
                    <small>Paste lines or upload .txt file</small>
                  </div>
                </button>
                <button type="button" class="ci360-menu-item" id="btnActionExportPng">
                  <span class="icon">🖼️</span>
                  <div class="meta">
                    <strong>Download Daily Planner Image</strong>
                    <small>High-resolution PNG for today</small>
                  </div>
                </button>
                <button type="button" class="ci360-menu-item" id="btnActionExportPdf">
                  <span class="icon">📄</span>
                  <div class="meta">
                    <strong>Download Weekly Report (PDF)</strong>
                    <small>Summary report with job owner</small>
                  </div>
                </button>
                <button type="button" class="ci360-menu-item" id="btnActionAdminReport">
                  <span class="icon">📊</span>
                  <div class="meta">
                    <strong>Admin Detailed Report (PDF & CSV)</strong>
                    <small>With Client Name & Description</small>
                  </div>
                </button>
                <div class="ci360-dropdown-divider"></div>
                <button type="button" class="ci360-menu-item" id="btnActionBackup">
                  <span class="icon">💾</span>
                  <div class="meta">
                    <strong>Backup / Restore</strong>
                    <small>Export or import JSON backup</small>
                  </div>
                </button>
                <button type="button" class="ci360-menu-item" id="btnActionSettings">
                  <span class="icon">⚙️</span>
                  <div class="meta">
                    <strong>Planner Settings</strong>
                    <small>Timezone, layout & preferences</small>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </header>

        <!-- Date & Team Navigator Bar -->
        <div class="ci360-planner-nav-strip">
          <div class="ci360-date-nav-controls">
            <button type="button" class="ci360-nav-arrow" id="btnPrevDay" title="Previous Day">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="15 18 9 12 15 6"/></svg>
            </button>

            <div class="ci360-date-picker-badge" id="datePickerBadge">
              <span class="calendar-icon">📅</span>
              <span class="date-text" id="displayDateLabel">${_t(r.selectedDate)}</span>
              <input type="date" class="ci360-hidden-date-input" id="hiddenDateInput" value="${r.selectedDate}">
            </div>

            <button type="button" class="ci360-nav-arrow" id="btnNextDay" title="Next Day">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>
            </button>

            <button type="button" class="ci360-today-btn ${o?"is-current":""}" id="btnJumpToday">
              Today
            </button>
          </div>

          <!-- Superadmin Team Filter -->
          ${m?`
            <div class="ci360-team-filter-wrap">
              <label for="admTeamSelect" class="ci360-label-inline">Team:</label>
              <select id="admTeamSelect" class="ci360-select-inline">
                <option value="all" ${r.selectedPersonnelId==="all"?"selected":""}>All Team Members</option>
                ${r.personnelList.map(E=>`
                  <option value="${E._id}" ${r.selectedPersonnelId===String(E._id)?"selected":""}>
                    ${u(E.name)} (${u(E.department||E.role||"Team")})
                  </option>
                `).join("")}
              </select>
            </div>
          `:""}
        </div>

        <!-- Progress Summary Ribbon -->
        <section class="ci360-progress-summary-card">
          <div class="ci360-summary-main">
            <div class="ci360-ring-stat">
              <div class="ci360-circular-progress" style="--val: ${w.percent};">
                <svg viewBox="0 0 36 36" class="ci360-circular-svg">
                  <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path class="circle-fill" stroke-dasharray="${w.percent}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div class="ring-text">
                  <span class="ring-num">${w.percent}%</span>
                  <span class="ring-label">Done</span>
                </div>
              </div>
            </div>

            <div class="ci360-summary-kpis">
              <div class="kpi-box total">
                <div class="kpi-icon-wrap total">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${w.total}</span>
                  <span class="kpi-label">Total Tasks</span>
                </div>
              </div>
              <div class="kpi-box completed">
                <div class="kpi-icon-wrap completed">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${w.completed}</span>
                  <span class="kpi-label">Completed</span>
                </div>
              </div>
              <div class="kpi-box in-progress">
                <div class="kpi-icon-wrap in-prog">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${w.inProgress}</span>
                  <span class="kpi-label">In Progress</span>
                </div>
              </div>
              <div class="kpi-box pending">
                <div class="kpi-icon-wrap pending">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 22h14M5 2h14m-2 20v-5a5 5 0 0 0-2.83-4.5A5 5 0 0 0 17 7V2M7 22v-5a5 5 0 0 1 2.83-4.5A5 5 0 0 1 7 7V2"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${w.pending}</span>
                  <span class="kpi-label">Pending</span>
                </div>
              </div>
              ${w.overdue>0?`
                <div class="kpi-box overdue">
                  <div class="kpi-icon-wrap overdue">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  </div>
                  <div class="kpi-text-wrap">
                    <span class="kpi-num">${w.overdue}</span>
                    <span class="kpi-label">Overdue</span>
                  </div>
                </div>
              `:""}
            </div>
          </div>

          <!-- Progress Bar Ribbon -->
          <div class="ci360-linear-progress-wrap">
            <div class="ci360-linear-bar" style="width: ${w.percent}%"></div>
          </div>
        </section>

        <!-- View Content Area (Daily, Weekly, or Report) -->
        <main class="ci360-planner-content" id="plannerContentArea">
          ${te(x,w)}
        </main>

      </div>
    `,it(),ae()}function te(t,o){return r.viewMode==="weekly"?Be():r.viewMode==="report"?lt():re(t,o)}function re(t,o){const x=Je(),w=r.selectedDate<x;let E=t;if(r.filterStatus==="pending"?E=E.filter(I=>I.status==="Pending"||I.status==="Todo"):r.filterStatus==="in_progress"?E=E.filter(I=>I.status==="In Progress"):r.filterStatus==="completed"?E=E.filter(I=>I.status==="Completed"):r.filterStatus==="overdue"?E=E.filter(I=>M(I,x)):r.filterStatus==="recent"&&(E=[...t].sort((I,B)=>new Date(B.updatedAt||B.createdAt||0)-new Date(I.updatedAt||I.createdAt||0))),r.searchQuery){const I=r.searchQuery.toLowerCase().trim();E=E.filter(B=>{const q=(B.title||"").toLowerCase(),g=(B.description||"").toLowerCase(),R=(B.category||"").toLowerCase(),v=(B.clientName||"").toLowerCase(),z=(B.personnelId?.name||B.userId?.name||"").toLowerCase(),W=(B.createdByName||B.createdBy?.name||(B.createdBy?.email?B.createdBy.email.split("@")[0]:"")).toLowerCase(),T=Array.isArray(B.coOwners)?B.coOwners.map(s=>(s.name||"").toLowerCase()).join(" "):"",d=(B.clientId?.name||B.jobId?.clientId?.name||"").toLowerCase();return q.includes(I)||g.includes(I)||R.includes(I)||v.includes(I)||z.includes(I)||W.includes(I)||T.includes(I)||d.includes(I)})}r.filterStatus!=="recent"&&E.sort((I,B)=>{if(I.status==="Completed"&&B.status!=="Completed")return 1;if(I.status!=="Completed"&&B.status==="Completed")return-1;const q={Urgent:0,High:1,Medium:2,Low:3};return(q[I.priority]||2)-(q[B.priority]||2)});const L=new Map;E.forEach(I=>{let B="unassigned",q="Unassigned / Team",g="",R="";I.personnelId&&typeof I.personnelId=="object"&&I.personnelId._id?(B=String(I.personnelId._id),q=I.personnelId.name||"Team Member",R=I.personnelId.role||"Personnel",g=I.personnelId.department||""):I.userId&&typeof I.userId=="object"&&I.userId._id?(B=String(I.userId._id),q=I.userId.name||"User",R=I.userId.role||"Member"):(I.createdByName||I.createdBy&&I.createdBy.name)&&(q=I.createdByName||I.createdBy.name,B="creator_"+q.toLowerCase().replace(/[^a-z0-9]/g,"_"),R="Creator"),L.has(B)||L.set(B,{key:B,name:q,department:g,role:R,tasks:[]}),L.get(B).tasks.push(I)});const j=Array.from(L.values()).sort((I,B)=>I.key==="unassigned"?1:B.key==="unassigned"?-1:I.name.localeCompare(B.name));return`
      <div class="ci360-today-focus-section">
        
        <!-- Section Header with Search & Filter Chips -->
        <div class="ci360-focus-header">
          <div class="ci360-focus-title-wrap" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <h2 class="ci360-focus-title" style="margin:0;">
              <span class="accent-dot"></span>
              ${w?"Focus Archive":"Today's Focus"}
            </h2>
            <span class="ci360-task-count-badge">${E.length} ${E.length===1?"task":"tasks"}</span>
            ${w?"":`
              <button type="button" class="ci360-btn-primary" id="btnFocusAddTask" style="padding:6px 14px;font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:6px;border-radius:var(--r-md);margin-left:4px;cursor:pointer;box-shadow:0 2px 6px rgba(0,112,243,0.25);">
                <span style="font-size:15px;line-height:1;font-weight:800;">+</span> Add Task
              </button>
            `}
          </div>

          <div class="ci360-focus-controls">
            <!-- Filter Pills -->
            <div class="ci360-filter-pills">
              <button type="button" class="filter-pill ${r.filterStatus==="all"?"active":""}" data-f="all">All (${o.total})</button>
              <button type="button" class="filter-pill ${r.filterStatus==="pending"?"active":""}" data-f="pending">Pending (${o.pending})</button>
              <button type="button" class="filter-pill ${r.filterStatus==="in_progress"?"active":""}" data-f="in_progress">In Progress (${o.inProgress})</button>
              <button type="button" class="filter-pill ${r.filterStatus==="completed"?"active":""}" data-f="completed">Completed (${o.completed})</button>
              <button type="button" class="filter-pill ${r.filterStatus==="recent"?"active":""}" data-f="recent" title="Latest added, completed, or changed tasks">🕒 Recent</button>
              ${o.overdue>0?`
                <button type="button" class="filter-pill overdue ${r.filterStatus==="overdue"?"active":""}" data-f="overdue">Overdue (${o.overdue})</button>
              `:""}
            </div>

            <!-- Admin Employee Grouping Controls -->
            ${m?`
              <div class="ci360-admin-emp-controls" style="display:flex;align-items:center;gap:6px;">
                <button type="button" class="filter-pill ${r.groupByEmployee?"active":""}" id="btnToggleEmpGrouping" title="Group and collapse tasks by employee">
                  👥 ${r.groupByEmployee?"By Employee":"Flat List"}
                </button>
                ${r.groupByEmployee&&j.length>0?`
                  <button type="button" class="filter-pill" id="btnExpandAllEmp" title="Expand all employee tasks">⊞ Expand</button>
                  <button type="button" class="filter-pill" id="btnCollapseAllEmp" title="Collapse all employee tasks">⊟ Collapse</button>
                `:""}
              </div>
            `:""}

            <!-- Search Bar with employee search support -->
            <div class="ci360-search-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" id="plannerTaskSearchInp" placeholder="Search tasks, client name, employee or co-owner..." value="${u(r.searchQuery)}">
              ${r.searchQuery?'<button type="button" id="btnClearSearch" class="clear-search-btn">×</button>':""}
            </div>
          </div>
        </div>

        <!-- Past Date Banner (Only for Previous Dates) -->
        ${w?`
          <div class="ci360-past-date-banner">
            <div class="past-banner-icon">🔒</div>
            <div class="past-banner-body">
              <div class="past-banner-title">Previous Date (${Ue(r.selectedDate)})</div>
              <div class="past-banner-desc">
                Adding new tasks on previous dates is restricted. You can edit existing tasks, adjust completion dates, or mark tasks as completed.
              </div>
            </div>
          </div>
        `:""}

        <!-- Task List or Empty State -->
        <div class="ci360-tasks-container">
          ${E.length===0?me(w):m&&r.groupByEmployee?`
              <div class="ci360-emp-groups-container">
                ${j.map(I=>{const B=!!r.collapsedEmployees[I.key],q=I.tasks.filter(z=>z.status==="Completed").length,g=I.tasks.filter(z=>z.status==="In Progress").length,R=I.tasks.filter(z=>z.status==="Pending"||z.status==="Todo").length,v=I.tasks.length>0?Math.round(q/I.tasks.length*100):0;return`
                    <div class="ci360-emp-group-card ${B?"is-collapsed":""}" data-emp-key="${I.key}">
                      <div class="ci360-emp-group-header" data-action="toggle-emp-group" data-emp-key="${I.key}" role="button" tabindex="0">
                        <div class="emp-group-left">
                          <span class="emp-collapse-icon">${B?"▶":"▼"}</span>
                          <div class="emp-avatar">${u((I.name||"U").charAt(0).toUpperCase())}</div>
                          <div class="emp-info">
                            <span class="emp-name">${u(I.name)}</span>
                            ${I.department||I.role?`<span class="emp-subtitle">${u(I.department?I.department+" · "+I.role:I.role)}</span>`:""}
                          </div>
                        </div>

                        <div class="emp-group-right">
                          <span class="emp-stat-pill total">${I.tasks.length} ${I.tasks.length===1?"task":"tasks"}</span>
                          <span class="emp-stat-pill done">${q} done</span>
                          ${g>0?`<span class="emp-stat-pill in-prog">${g} in progress</span>`:""}
                          ${R>0?`<span class="emp-stat-pill pending">${R} pending</span>`:""}
                          <div class="emp-mini-bar-wrap" title="${v}% completed">
                            <div class="emp-mini-bar-fill" style="width:${v}%;"></div>
                          </div>
                        </div>
                      </div>

                      ${B?"":`
                        <div class="ci360-emp-group-body">
                          <div class="ci360-task-list">
                            ${I.tasks.map(z=>xe(z,x)).join("")}
                          </div>
                        </div>
                      `}
                    </div>
                  `}).join("")}
              </div>
            `:`
              <div class="ci360-task-list">
                ${E.map(I=>xe(I,x)).join("")}
              </div>
            `}
        </div>

      </div>
    `}function me(t=!1){return`
      <div class="ci360-empty-focus-state">
        <div class="empty-icon-wrap">${t?"📜":"✨"}</div>
        <h3>No tasks found for ${Ue(r.selectedDate)}</h3>
        <p>${t?"No scheduled tasks were recorded on this past date.":"Your schedule is clean and ready. Add your first priority task above or import your daily agenda."}</p>
        ${t?"":`
          <div style="display:flex;gap:10px;justify-content:center;margin-top:14px">
            <button type="button" class="ci360-btn-primary" id="btnEmptyStateAddTask">
              + Add Task
            </button>
            <button type="button" class="ci360-btn-secondary" id="btnEmptyStateImport">
              📥 Import List
            </button>
          </div>
        `}
      </div>
    `}function xe(t,o){const x=t.status==="Completed",w=M(t,o),E=t.completionDateStr||t.dateStr||(t.dueDate?new Date(t.dueDate).toISOString().slice(0,10):o),L=t.assignedDateStr||(t.assignedDate?new Date(t.assignedDate).toISOString().slice(0,10):"")||(t.createdAt?new Date(t.createdAt).toISOString().slice(0,10):""),j=t.status==="In Progress"&&L&&E&&L!==E,I=`pri-${(t.priority||"medium").toLowerCase()}`,B=`status-${(t.status||"pending").toLowerCase().replace(/\s+/g,"-")}`,q=t.createdByName||t.createdBy?.name||(t.createdBy?.email?t.createdBy.email.split("@")[0]:"")||t.personnelId?.name||t.userId?.name||"";return`
      <div class="ci360-task-card ${x?"is-completed":""} ${w?"is-overdue":""}" data-id="${t._id}">
        
        <!-- Completion Checkbox -->
        <button type="button" class="ci360-task-check ${x?"checked":""}" data-action="toggle" data-id="${t._id}" title="${x?"Reopen task":"Mark as done"}">
          <svg class="check-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </button>

        <!-- Main Task Info -->
        <div class="ci360-task-body">
          <div class="ci360-task-title-row">
            <span class="ci360-task-title">${u(t.title)}</span>
          </div>

          ${t.description?`
            <div class="ci360-task-desc">${u(t.description)}</div>
          `:""}

          <!-- Metadata Badges -->
          <div class="ci360-task-badges">
            <!-- Priority Badge -->
            <span class="ci360-badge ${I}">
              <span class="badge-dot"></span>
              ${u(t.priority||"Medium")}
            </span>

            <!-- Status Badge -->
            <span class="ci360-badge ${B}">
              ${u(t.status||"Pending")}
            </span>

            <!-- Completion Date / Date Span Badge (Always Visible & Prominent) -->
            ${j?`
              <span class="ci360-badge completion-badge" style="background:rgba(59,130,246,0.15);color:#3b82f6;border-color:rgba(59,130,246,0.3);" title="In Progress from ${Ue(L)} to ${Ue(E)}">
                📅 ${Ue(L)} ➔ Due: ${Ue(E)}
              </span>
            `:`
              <span class="ci360-badge completion-badge" title="Target Completion Date: ${E}">
                📅 Due: ${Ue(E)}
              </span>
            `}

            <!-- Date Changed / Rescheduled Badge (prominently shown when date is changed) -->
            ${t.rescheduledFrom&&t.rescheduledFrom!==E?`
              <span class="ci360-badge date-changed-badge" title="Rescheduled from ${Ue(t.rescheduledFrom)} to ${Ue(E)} (${t.dateChangeCount||1} change${(t.dateChangeCount||1)>1?"s":""})">
                🔄 Date Changed: ${Ue(t.rescheduledFrom)} ➔ ${Ue(E)}
              </span>
            `:""}

            <!-- Added By Badge (Shows Who Created the Task) -->
            ${q?`
              <span class="ci360-badge creator-badge" title="Created / Added by: ${u(q)}">
                ✍️ Added by: ${u(q)}
              </span>
            `:""}

            <!-- Category (Hide if empty or General) -->
            ${t.category&&t.category.trim()&&!["general","#general"].includes(t.category.trim().toLowerCase())?`
              <span class="ci360-badge category-badge">
                #${u(t.category.replace(/^#/,""))}
              </span>
            `:""}

            <!-- Overdue Warning -->
            ${w?`
              <span class="ci360-badge overdue-badge">
                ⚠️ Past Due
              </span>
            `:""}

            <!-- Superadmin assigned employee name (if different from addedByName) -->
            ${m&&(t.personnelId?.name||t.userId?.name)&&(t.personnelId?.name||t.userId?.name)!==q?`
              <span class="ci360-badge personnel-badge" title="Assigned Employee">
                👤 Assigned: ${u(t.personnelId?.name||t.userId?.name)}
              </span>
            `:""}

            <!-- Co-Owners Badge (Multiple People) -->
            ${Array.isArray(t.coOwners)&&t.coOwners.length>0?`
              <span class="ci360-badge coowner-badge" style="background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);" title="Co-Owners: ${t.coOwners.map(g=>g.name).filter(Boolean).join(", ")}">
                👥 Co-Owners: ${u(t.coOwners.map(g=>g.name).filter(Boolean).join(", "))}
              </span>
            `:""}

            <!-- Client Badge -->
            ${t.clientName||t.clientId?.name||t.jobId?.clientId?.name?`
              <span class="ci360-badge client-badge" style="background:rgba(16,185,129,0.1);color:#10b981;border:1px solid rgba(16,185,129,0.25);" title="Client: ${u(t.clientName||t.clientId?.name||t.jobId?.clientId?.name)}">
                🏢 ${u(t.clientName||t.clientId?.name||t.jobId?.clientId?.name)}
              </span>
            `:""}

            <!-- Attachments Badge -->
            ${Array.isArray(t.attachments)&&t.attachments.length>0?`
              <span class="ci360-badge attachments-badge btn-view-task-atts" data-id="${t._id}" style="background:rgba(59,130,246,0.12);color:#2563eb;border:1px solid rgba(59,130,246,0.25);cursor:pointer;" title="Click to view/edit ${t.attachments.length} attachment(s)">
                📎 ${t.attachments.length} file${t.attachments.length===1?"":"s"}
              </span>
            `:""}
          </div>

          <!-- Image Thumbnails Strip if any -->
          ${Array.isArray(t.attachments)&&t.attachments.some(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i))?`
            <div class="ci360-task-thumb-strip">
              ${t.attachments.filter(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).slice(0,6).map(g=>`
                <div class="ci360-att-thumb-box btn-preview-task-att" data-url="${u(g.url)}" data-name="${u(g.name)}" title="${u(g.name)}">
                  <img src="${u(g.url)}" alt="${u(g.name)}" loading="lazy" />
                </div>
              `).join("")}
              ${t.attachments.filter(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length>6?`
                <span class="att-more-count">+${t.attachments.filter(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length-6} more</span>
              `:""}
            </div>
          `:""}
        </div>

        <!-- Task Actions Menu: Previous tasks can be edited, deleted, changed by all -->
        <div class="ci360-task-actions">
          <button type="button" class="task-action-btn edit" data-action="edit" data-id="${t._id}" title="Edit task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button type="button" class="task-action-btn delete" data-action="delete" data-id="${t._id}" title="Delete task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>

      </div>
    `}function Be(){const t=Mt(r.selectedDate,c.weekStartsOn),o=Ue(t[0]),x=Ue(t[6]),w=Je(),E=t.flatMap(B=>P(B)),L=new Map;E.forEach(B=>{const q=B._id?String(B._id):JSON.stringify(B);L.set(q,B)});const j=Array.from(L.values()),I=H(j,w);return`
      <div class="ci360-weekly-planner-section">
        
        <!-- Week Navigator Banner -->
        <div class="ci360-week-banner">
          <div class="week-title-wrap">
            <h2 class="week-title">Weekly Schedule</h2>
            <span class="week-range-text">${o} – ${x}</span>
          </div>

          <div class="week-controls">
            <button type="button" class="ci360-btn-secondary" id="btnPrevWeek">‹ Prev Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnThisWeek">This Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnNextWeek">Next Week ›</button>
          </div>
        </div>

        <!-- 8-Card Modern Weekly Grid (7 Days + Week at a Glance) -->
        <div class="ci360-week-grid modern-grid">
          ${t.map(B=>{const q=B===w,g=B===r.selectedDate,R=P(B),v=H(R,w),z=new Date(B+"T00:00:00"),W=z.toLocaleDateString("en-US",{weekday:"short"}),T=z.toLocaleDateString("en-US",{weekday:"long"}),d=z.toLocaleDateString("en-US",{month:"short"}),s=z.getDate();return`
              <div class="ci360-weekly-day-card ${q?"is-today":""} ${g?"is-selected":""}" data-date="${B}">
                
                <!-- Day Card Header -->
                <div class="weekly-day-header ${q?"today-banner":""}">
                  <div class="day-badge-box">
                    <span class="day-badge-name">${W}</span>
                    <span class="day-badge-num">${s}</span>
                  </div>
                  <div class="day-header-meta">
                    <div class="day-full-name">${T}, ${d} ${s}</div>
                    <div class="day-header-stats-row">
                      <span class="day-done-label">${v.completed}/${v.total} Done</span>
                      <div class="day-progress-track">
                        <div class="day-progress-bar" style="width: ${v.percent}%"></div>
                      </div>
                    </div>
                  </div>
                  <button type="button" class="day-action-clipboard-btn" data-action="add-day" data-date="${B}" title="Add/Manage tasks for ${T}">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                    </svg>
                  </button>
                </div>

                <!-- Day Card Tasks List -->
                <div class="weekly-day-tasks">
                  ${R.length===0?`
                    <div class="weekly-empty-state">
                      <span>No tasks scheduled</span>
                    </div>
                  `:R.map(a=>{const y=a.status==="Completed",F=(a.priority||"medium").toLowerCase(),N=a.priority?a.priority.charAt(0).toUpperCase()+a.priority.slice(1).toLowerCase():"Medium";return`
                      <div class="weekly-task-item ${y?"done":""}" data-id="${a._id}">
                        <button type="button" class="weekly-check-btn ${y?"checked":""}" data-action="toggle" data-id="${a._id}" title="Mark ${y?"Incomplete":"Complete"}">
                          ${y?`
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          `:""}
                        </button>
                        <span class="weekly-task-title ${y?"strike":""}" data-action="edit" data-id="${a._id}" title="${u(a.title)}">
                          ${u(a.title)}
                        </span>
                        <span class="weekly-pri-badge pri-${F}">
                          ${N}
                        </span>
                      </div>
                    `}).join("")}
                </div>

              </div>
            `}).join("")}

          <!-- 8th Card: Week at a Glance -->
          <div class="ci360-weekly-day-card week-glance-card">
            <div class="glance-header">
              <span class="glance-icon">📊</span>
              <h3 class="glance-title">Week at a Glance</h3>
            </div>
            
            <div class="glance-metrics-grid">
              <div class="glance-metric-item">
                <span class="glance-m-icon total">📋</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${I.total}</div>
                  <div class="glance-m-lbl">Total Tasks</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon completed">✅</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${I.completed}</div>
                  <div class="glance-m-lbl">Completed</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon in-progress">🔄</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${I.inProgress}</div>
                  <div class="glance-m-lbl">In Progress</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon pending">⏳</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${I.pending}</div>
                  <div class="glance-m-lbl">Pending</div>
                </div>
              </div>
            </div>

            <div class="glance-footer">
              <div class="glance-progress-track">
                <div class="glance-progress-bar" style="width: ${I.percent}%"></div>
              </div>
              <div class="glance-progress-caption">
                ${I.completed} / ${I.total} Tasks (${I.percent}% Complete)
              </div>
            </div>
          </div>

        </div>

      </div>
    `}function lt(){const t=Mt(r.selectedDate,c.weekStartsOn),o=_t(t[0]),x=_t(t[6]),w=Je(),E=r.reportPersonnelId||"all",L=r.personnelList.find(z=>String(z._id)===String(E)),j=L?L.name:"",I=r.tasks.filter(z=>{if(z.isDeleted===!0)return!1;const W=z.completionDateStr||z.dateStr||(z.dueDate?new Date(z.dueDate).toISOString().slice(0,10):""),T=z.assignedDateStr||(z.assignedDate?new Date(z.assignedDate).toISOString().slice(0,10):"")||W;if(!(z.status==="In Progress"&&T&&W?t.some(s=>s>=T&&s<=W):t.includes(W)||t.includes(T)))return!1;if(E!=="all"){const s=String(z.personnelId?._id||z.personnelId||""),a=Array.isArray(z.coOwners)&&z.coOwners.some(y=>String(y.personnelId?._id||y.personnelId||y.userId?._id||y.userId||"")===String(E));return s===String(E)||a}return!0}),B=I.length,q=I.filter(z=>z.status==="Completed").length,g=I.filter(z=>z.status==="In Progress").length,R=B>0?Math.round(q/B*100):0,v={Urgent:0,High:0,Medium:0,Low:0};return I.forEach(z=>{const W=z.priority||"Medium";v[W]!==void 0&&v[W]++}),`
      <div class="ci360-report-section">
        
        <div class="ci360-report-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <h2 style="font-size:22px;margin:0 0 4px">Weekly Productivity Report</h2>
            <div style="font-size:13px;color:var(--text-3);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>Week Period: ${o} – ${x}</span>
              ${E!=="all"&&j?`
                <span class="badge blue" style="font-size:11.5px;padding:2px 8px;font-weight:700;">👤 Employee: ${u(j)}</span>
              `:`
                <span class="badge gray" style="font-size:11.5px;padding:2px 8px;font-weight:600;">👥 All Team Members</span>
              `}
            </div>
          </div>

          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            ${m?`
              <div style="display:inline-flex;align-items:center;gap:6px;">
                <label for="selectWeeklyReportEmployee" style="font-size:12px;font-weight:700;color:var(--text-2);white-space:nowrap;">Whose Report:</label>
                <select id="selectWeeklyReportEmployee" class="input" style="padding:6px 12px;font-size:12.5px;font-weight:600;min-width:180px;height:36px;border-radius:var(--r-md);background:var(--bg-surface);color:var(--text-1);border:1px solid var(--border-sm);">
                  <option value="all" ${E==="all"?"selected":""}>👥 All Team Members</option>
                  ${r.personnelList.map(z=>`
                    <option value="${z._id}" ${String(z._id)===String(E)?"selected":""}>
                      👤 ${u(z.name)} (${u(z.department||z.role||"Member")})
                    </option>
                  `).join("")}
                </select>
              </div>
            `:""}

            <button type="button" class="ci360-btn-primary" id="btnDownloadWeeklyPdf" title="Download weekly report PDF for the selected employee">
              📄 Download Weekly Report PDF
            </button>
            <button type="button" class="ci360-btn-secondary" id="btnOpenAdminReportModal" style="background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);font-weight:700;">
              📊 Specific Admin Report (with Description & Client)
            </button>
          </div>
        </div>

        <!-- KPI Grid -->
        <div class="ci360-report-kpis">
          <div class="card kpi">
            <span class="label">Total Weekly Tasks</span>
            <span class="value" style="font-size:28px">${B}</span>
          </div>
          <div class="card kpi">
            <span class="label">Completed Tasks</span>
            <span class="value" style="font-size:28px;color:var(--green-500)">${q}</span>
          </div>
          <div class="card kpi">
            <span class="label">In Progress</span>
            <span class="value" style="font-size:28px;color:var(--amber-500)">${g}</span>
          </div>
          <div class="card kpi">
            <span class="label">Weekly Completion</span>
            <span class="value" style="font-size:28px;color:var(--brand-600)">${R}%</span>
          </div>
        </div>

        <!-- Daily Breakdown Table -->
        <div class="card" style="margin-top:20px;padding:20px">
          <h3 style="margin:0 0 16px;font-size:16px">Daily Completion Performance</h3>
          <div style="overflow-x:auto">
            <table class="table" style="width:100%">
              <thead>
                <tr>
                  <th>Day</th>
                  <th>Date</th>
                  <th>Total Tasks</th>
                  <th>Completed</th>
                  <th>Pending / Active</th>
                  <th>Completion Rate</th>
                </tr>
              </thead>
              <tbody>
                ${t.map(z=>{const W=P(z),T=H(W,w);return`
                    <tr>
                      <td><strong>${Va(z)}</strong></td>
                      <td>${Ue(z)}</td>
                      <td>${T.total}</td>
                      <td style="color:var(--green-500);font-weight:600">${T.completed}</td>
                      <td>${T.pending+T.inProgress}</td>
                      <td>
                        <div style="display:flex;align-items:center;gap:8px">
                          <div style="flex:1;height:6px;background:var(--border-sm);border-radius:4px;overflow:hidden">
                            <div style="height:100%;background:var(--brand-600);width:${T.percent}%"></div>
                          </div>
                          <span style="font-size:12px;font-weight:600">${T.percent}%</span>
                        </div>
                      </td>
                    </tr>
                  `}).join("")}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Priority Breakdown -->
        <div class="card" style="margin-top:20px;padding:20px">
          <h3 style="margin:0 0 14px;font-size:16px">Priority Distribution</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(130px, 1fr));gap:12px">
            <div class="kpi-box pri-urgent" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--red-600)">Urgent</div>
              <div style="font-size:22px;font-weight:700">${v.Urgent}</div>
            </div>
            <div class="kpi-box pri-high" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--amber-600)">High</div>
              <div style="font-size:22px;font-weight:700">${v.High}</div>
            </div>
            <div class="kpi-box pri-medium" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--blue-600)">Medium</div>
              <div style="font-size:22px;font-weight:700">${v.Medium}</div>
            </div>
            <div class="kpi-box pri-low" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--green-600)">Low</div>
              <div style="font-size:22px;font-weight:700">${v.Low}</div>
            </div>
          </div>
        </div>

      </div>
    `}function it(){const t=document.getElementById("btnViewDaily"),o=document.getElementById("btnViewWeekly"),x=document.getElementById("btnViewReport");t&&(t.onclick=()=>{r.viewMode="daily",f()}),o&&(o.onclick=()=>{r.viewMode="weekly",f()}),x&&(x.onclick=()=>{r.viewMode="report",f()});const w=document.getElementById("btnPrevDay"),E=document.getElementById("btnNextDay"),L=document.getElementById("btnJumpToday"),j=document.getElementById("hiddenDateInput"),I=document.getElementById("datePickerBadge");w&&(w.onclick=()=>{r.selectedDate=Yt(r.selectedDate,-1),f()}),E&&(E.onclick=()=>{r.selectedDate=Yt(r.selectedDate,1),f()}),L&&(L.onclick=()=>{r.selectedDate=Je(),f()}),I&&j&&(I.onclick=()=>{try{typeof j.showPicker=="function"?j.showPicker():j.focus()}catch{j.focus()}},j.onchange=y=>{y.target.value&&(r.selectedDate=y.target.value,f())});const B=document.getElementById("admTeamSelect");B&&(B.onchange=y=>{r.selectedPersonnelId=y.target.value,f()});const q=document.getElementById("btnOpenAddTaskModal");q&&(q.onclick=()=>{if(r.selectedDate<Je()){S("Cannot add tasks on previous dates. Please select Today or a future date to schedule a new task.",!0);return}Pe()});const g=document.getElementById("btnOpenRecentModal");g&&(g.onclick=()=>{St()});const R=document.getElementById("btnPlannerActionsMenu"),v=document.getElementById("plannerActionsDropdown");R&&v&&(R.onclick=y=>{y.stopPropagation(),v.classList.toggle("hidden")},document.addEventListener("click",y=>{!v.contains(y.target)&&y.target!==R&&v.classList.add("hidden")}));const z=document.getElementById("btnActionImport");z&&(z.onclick=()=>{v?.classList.add("hidden"),Ge()});const W=document.getElementById("btnActionExportPng");W&&(W.onclick=()=>{v?.classList.add("hidden"),Xe()});const T=document.getElementById("btnActionExportPdf");T&&(T.onclick=()=>{v?.classList.add("hidden"),gt()});const d=document.getElementById("btnActionAdminReport");d&&(d.onclick=()=>{v?.classList.add("hidden"),Ce()});const s=document.getElementById("btnActionBackup");s&&(s.onclick=()=>{v?.classList.add("hidden"),ut()});const a=document.getElementById("btnActionSettings");a&&(a.onclick=()=>{v?.classList.add("hidden"),xt()})}function ae(t){if(r.viewMode==="daily"){document.querySelectorAll(".filter-pill").forEach(T=>{T.onclick=()=>{r.filterStatus=T.dataset.f,f()}});const o=document.getElementById("plannerTaskSearchInp");o&&(o.oninput=T=>{const d=T.target.value;r.searchQuery=d;const s=T.target.selectionStart;f();const a=document.getElementById("plannerTaskSearchInp");if(a&&(a.focus(),s!==null))try{a.setSelectionRange(s,s)}catch{}});const x=document.getElementById("btnClearSearch");x&&(x.onclick=()=>{r.searchQuery="",f()});const w=document.getElementById("btnFocusAddTask");w&&(w.onclick=()=>{Pe(null,r.selectedDate)});const E=document.getElementById("btnEmptyStateAddTask");E&&(E.onclick=()=>{Pe(null,r.selectedDate)});const L=document.getElementById("quickAddTitleInp"),j=document.getElementById("quickAddCompletionDate"),I=document.getElementById("quickAddPriority"),B=document.getElementById("quickAddCategory"),q=document.getElementById("btnQuickAddSubmit"),g=async()=>{const T=Je();if(r.selectedDate<T){S("Cannot add tasks on previous dates. You can only view, edit, or mark existing tasks complete.",!0);return}const d=(L?.value||"").trim();if(!d){S("Please enter a task title",!0),L?.focus();return}const s=(j?.value||"").trim()||r.selectedDate;if(s<T){S("Cannot set completion date on a previous date.",!0);return}try{const a={title:d,assignedDate:r.selectedDate,assignedDateStr:r.selectedDate,dateStr:s,completionDate:s,completionDateStr:s,dueDate:s,priority:I?.value||c.defaultPriority,category:B?.value&&!["general","#general"].includes(B.value.toLowerCase())?B.value:"",status:"Pending"};if(m){const F=document.getElementById("quickAddAssignee")?.value;F==="all"?(a.assignAll=!0,a.personnelId="all"):F==="me"||!F?a.personnelId=null:F?a.personnelId=F:r.selectedPersonnelId!=="all"&&(a.personnelId=r.selectedPersonnelId)}const y=await $e("/tasks",a);r.tasks.unshift(y),S("Task added to today's focus! ✨"),L&&(L.value="",L.focus()),f()}catch(a){S(a.message,!0)}};q&&(q.onclick=g),L&&(L.onkeydown=T=>{T.key==="Enter"&&g()}),document.querySelectorAll('[data-action="toggle-emp-group"]').forEach(T=>{T.onclick=()=>{const d=T.dataset.empKey;r.collapsedEmployees[d]=!r.collapsedEmployees[d],f()}});const R=document.getElementById("btnToggleEmpGrouping");R&&(R.onclick=()=>{r.groupByEmployee=!r.groupByEmployee,f()});const v=document.getElementById("btnExpandAllEmp");v&&(v.onclick=()=>{r.collapsedEmployees={},f()});const z=document.getElementById("btnCollapseAllEmp");z&&(z.onclick=()=>{document.querySelectorAll(".ci360-emp-group-card").forEach(T=>{const d=T.dataset.empKey;d&&(r.collapsedEmployees[d]=!0)}),f()});const W=document.getElementById("btnEmptyStateImport");W&&(W.onclick=()=>Ge())}if(r.viewMode==="weekly"){const o=document.getElementById("btnPrevWeek"),x=document.getElementById("btnNextWeek"),w=document.getElementById("btnThisWeek");o&&(o.onclick=()=>{r.selectedDate=Yt(r.selectedDate,-7),f()}),x&&(x.onclick=()=>{r.selectedDate=Yt(r.selectedDate,7),f()}),w&&(w.onclick=()=>{r.selectedDate=Je(),f()}),document.querySelectorAll(".day-col-header").forEach(E=>{E.onclick=()=>{r.selectedDate=E.dataset.date,r.viewMode="daily",f()}}),document.querySelectorAll('[data-action="add-day"]').forEach(E=>{E.onclick=()=>{Pe(null,E.dataset.date)}})}if(r.viewMode==="report"){const o=document.getElementById("selectWeeklyReportEmployee");o&&(o.onchange=E=>{r.reportPersonnelId=E.target.value,f()});const x=document.getElementById("btnDownloadWeeklyPdf");x&&(x.onclick=()=>gt({personnelId:r.reportPersonnelId||"all"}));const w=document.getElementById("btnOpenAdminReportModal");w&&(w.onclick=()=>Ce())}n.querySelectorAll('[data-action="toggle"]').forEach(o=>{o.onclick=async x=>{x.stopPropagation();const w=o.dataset.id;await De(w)}}),n.querySelectorAll('[data-action="edit"]').forEach(o=>{o.onclick=x=>{x.stopPropagation();const w=o.dataset.id,E=r.tasks.find(L=>L._id===w);E&&Pe(E)}}),n.querySelectorAll('[data-action="delete"]').forEach(o=>{o.onclick=async x=>{x.stopPropagation();const w=o.dataset.id;await qe(w)}}),n.querySelectorAll(".btn-preview-task-att").forEach(o=>{o.onclick=x=>{x.stopPropagation();const w=o.dataset.url,E=o.dataset.name;w&&Oa({url:w,name:E})}}),n.querySelectorAll(".btn-view-task-atts").forEach(o=>{o.onclick=x=>{x.stopPropagation();const w=o.dataset.id,E=r.tasks.find(L=>L._id===w);E&&Pe(E)}})}async function De(t){const o=r.tasks.find(w=>w._id===t);if(!o)return;const x=o.status!=="Completed";try{const w=await st(`/tasks/${t}/toggle`,{}),E=r.tasks.findIndex(L=>L._id===t);E!==-1&&(r.tasks[E]=w),x?(c.soundEnabled&&Ka(),S("Task marked as completed! 🎉")):S("Task reopened as pending."),f()}catch(w){S(w.message,!0)}}async function qe(t){const o=r.tasks.find(x=>x._id===t);if(o&&confirm(`Are you sure you want to remove "${o.title}" from your planner?
(It will be safely retained in the database archive.)`))try{await rt(`/tasks/${t}`),r.tasks=r.tasks.filter(x=>x._id!==t),S("Task removed from planner (safely stored in database archive)"),f()}catch(x){S(x.message,!0)}}function Pe(t=null,o=null){const x=!!t,w=Je(),E=t?t.assignedDateStr||(t.assignedDate?new Date(t.assignedDate).toISOString().slice(0,10):"")||t.dateStr||(t.createdAt?new Date(t.createdAt).toISOString().slice(0,10):r.selectedDate):o&&o>=w?o:r.selectedDate>=w?r.selectedDate:w;t?t.completionDateStr||t.dueDate&&new Date(t.dueDate).toISOString().slice(0,10):o&&o>=w||r.selectedDate>=w&&r.selectedDate;const L=`
      <div class="ci360-planner-modal">
        <div class="ci360-modal-header">
          <h3>${x?"Edit Task":"Add New Task"}</h3>
          <button type="button" class="ci360-modal-close" id="btnModalClose">×</button>
        </div>

        <form id="taskForm" class="ci360-modal-form">
          <!-- Title -->
          <div class="form-group">
            <label for="taskTitle" class="required">Task Title</label>
            <input type="text" id="taskTitle" class="input" placeholder="e.g. Prepare client deck for review" value="${u(t?.title||"")}" required autofocus>
          </div>

          <!-- Description -->
          <div class="form-group">
            <label for="taskDesc">Description / Notes</label>
            <textarea id="taskDesc" class="input" rows="3" placeholder="Key deliverables, context, or checklist details...">${u(t?.description||"")}</textarea>
          </div>

          <!-- Date Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskDate">Assigned Date</label>
              <input type="date" id="taskDate" class="input" value="${E}" ${x?"":`min="${w}"`}>
            </div>
            <div class="form-group flex-1">
              <label for="taskCompletionDate">Completion Date</label>
              <input type="date" id="taskCompletionDate" class="input" value="${t?.completionDateStr||(t?.dueDate?new Date(t.dueDate).toISOString().slice(0,10):"")}" ${x?"":`min="${w}"`} placeholder="Defaults to that day">
              <small style="color:var(--text-3);font-size:11px;">If left blank, will default to that day (${E})</small>
            </div>
          </div>

          <!-- Priority, Status, Category Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskPriority">Priority</label>
              <select id="taskPriority" class="input">
                <option value="Low" ${t?.priority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${!t&&c.defaultPriority==="Medium"||t?.priority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${!t&&c.defaultPriority==="High"||t?.priority==="High"?"selected":""}>High</option>
                <option value="Urgent" ${t?.priority==="Urgent"?"selected":""}>Urgent</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="taskStatus">Status</label>
              <select id="taskStatus" class="input">
                <option value="Pending" ${t?.status==="Pending"||t?.status==="Todo"||!t?"selected":""}>Pending</option>
                <option value="In Progress" ${t?.status==="In Progress"?"selected":""}>In Progress</option>
                <option value="Completed" ${t?.status==="Completed"?"selected":""}>Completed</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="taskClientName">Client Name</label>
              <input type="text" id="taskClientName" class="input" list="clientOptions" placeholder="Enter or select client name..." value="${u(t?.clientName||(t?.category&&t.category!=="General"?t.category:""))}">
              <datalist id="clientOptions">
                ${(r.clientList||[]).map(C=>`<option value="${u(C.name)}">`).join("")}
                <option value="Internal CI">
              </datalist>
            </div>
          </div>

          <!-- Superadmin Assign To -->
          ${m?`
            <div class="form-group">
              <label for="taskAssignee">Primary Assignee / Owner</label>
              <select id="taskAssignee" class="input">
                <option value="me" ${!t||!t?.personnelId&&!t?.assignAll?"selected":""}>Myself (Admin)</option>
                <option value="all" ${t?.assignAll?"selected":""}>Assign to All Active Team Members</option>
                ${r.personnelList.map(C=>{const D=t?.personnelId?._id===C._id||t?.personnelId===C._id;return`<option value="${C._id}" ${D?"selected":""}>👤 ${u(C.name)} (${u(C.department||C.role||"Member")})</option>`}).join("")}
              </select>
            </div>
          `:""}

          <!-- Co-Owners / Multiple Collaborators -->
          <div class="form-group" style="margin-top:10px;">
            <label style="display:flex;justify-content:space-between;align-items:center;">
              <span>Co-Owners / Additional People <span id="coOwnersCountBadge" style="display:none;font-size:11px;background:rgba(0,112,243,0.15);color:var(--accent);padding:1px 7px;border-radius:10px;font-weight:700;">0</span></span>
              <small style="color:var(--text-3);font-size:11px;">Search & add multiple collaborators</small>
            </label>
            <div id="coOwnersSelectedContainer" style="display:flex;flex-wrap:wrap;gap:6px;min-height:28px;margin:4px 0 8px;"></div>
            
            <div class="co-owner-search-box-wrap" style="position:relative;">
              <div style="position:relative;display:flex;align-items:center;">
                <span style="position:absolute;left:10px;font-size:13px;color:var(--text-4);pointer-events:none;">🔍</span>
                <input type="text" id="taskCoOwnerSearchInput" class="input" placeholder="Search team member by name or department..." autocomplete="off" style="padding-left:32px;padding-right:30px;font-size:12.5px;">
                <button type="button" id="taskCoOwnerClearBtn" style="position:absolute;right:8px;background:transparent;border:none;color:var(--text-4);font-size:16px;cursor:pointer;line-height:1;display:none;padding:2px 6px;" title="Clear">×</button>
              </div>
              <div id="taskCoOwnerDropdownResults" class="co-owner-dropdown-results" style="display:none;position:absolute;top:calc(100% + 4px);left:0;right:0;max-height:220px;overflow-y:auto;background:var(--bg-card);border:1px solid var(--border-md);border-radius:var(--r-md);box-shadow:var(--shadow-xl);z-index:99999;padding:4px 0;"></div>
            </div>

            <!-- Optional legacy selector fallback -->
            <select id="taskCoOwnerSelect" class="input" style="display:none;margin-top:6px;">
              <option value="">+ Add Co-Owner / Collaborator...</option>
              ${r.personnelList.map(C=>`
                <option value="${C._id}">+ 👤 ${u(C.name)} (${u(C.department||C.role||"Member")})</option>
              `).join("")}
            </select>
          </div>

          <!-- Attachments & Paste Screenshot Section -->
          <div class="form-group" style="margin-top:14px;">
            ${Fa({id:"task-attachments-uploader",label:"Attachments & Screenshots",subtitle:"Drag & drop files, browse local files, or paste screenshot anywhere with Ctrl+V"})}
            <div class="task-paste-notice">
              <span style="font-size:14px;">📋</span>
              <span><strong>Paste anywhere:</strong> Press <strong>Ctrl + V</strong> in this window to immediately attach a screenshot or image from your clipboard.</span>
            </div>
          </div>

          <div class="ci360-modal-footer" style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              ${x?`
                <button type="button" class="btn danger small" id="btnModalDeleteTask" style="padding:6px 12px;background:#ef4444;color:#fff;border-radius:var(--r-sm);border:none;cursor:pointer;font-weight:700;font-size:12px;">🗑️ Delete Task</button>
              `:""}
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="ci360-btn-secondary" id="btnCancelModal">Cancel</button>
              <button type="submit" class="ci360-btn-primary" id="btnSaveTask">
                ${x?"Save Changes":"Create Task"}
              </button>
            </div>
          </div>
        </form>
      </div>
    `,j=zt(L),I=j.querySelector("#taskForm"),B=j.querySelector("#btnModalClose"),q=j.querySelector("#btnCancelModal"),g=j.querySelector("#btnModalDeleteTask"),R=()=>j.remove();B&&(B.onclick=R),q&&(q.onclick=R),g&&t&&(g.onclick=async()=>{R(),await qe(t._id)});let v=[];t&&Array.isArray(t.coOwners)&&(v=t.coOwners.map(C=>({personnelId:C.personnelId?._id||C.personnelId||null,userId:C.userId?._id||C.userId||null,name:C.name||C.personnelId?.name||"",role:C.role||C.personnelId?.role||"",department:C.department||C.personnelId?.department||""})).filter(C=>C.personnelId||C.name));const z=j.querySelector("#coOwnersSelectedContainer"),W=j.querySelector("#taskCoOwnerSelect"),T=j.querySelector("#taskCoOwnerSearchInput"),d=j.querySelector("#taskCoOwnerClearBtn"),s=j.querySelector("#taskCoOwnerDropdownResults"),a=j.querySelector("#coOwnersCountBadge"),y=()=>{a&&(v.length>0?(a.textContent=String(v.length),a.style.display="inline-block"):a.style.display="none")},F=C=>{if(!C||!C._id)return;v.some(G=>String(G.personnelId)===String(C._id))||(v.push({personnelId:C._id,name:C.name,role:C.role||"",department:C.department||""}),N()),T&&(T.value="",d&&(d.style.display="none"),A(""),T.focus())},N=()=>{if(z){if(y(),v.length===0){z.innerHTML='<span style="font-size:11.5px;color:var(--text-4);font-style:italic;">No co-owners added yet</span>';return}z.innerHTML=v.map((C,D)=>`
        <span class="co-owner-chip" style="display:inline-flex;align-items:center;gap:6px;background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);border-radius:16px;padding:3px 10px;font-size:12px;font-weight:600;">
          👤 ${u(C.name)}
          <button type="button" class="btn-remove-co" data-idx="${D}" style="background:transparent;border:none;color:var(--accent);cursor:pointer;font-size:14px;line-height:1;padding:0;margin-left:2px;font-weight:bold;" title="Remove co-owner">×</button>
        </span>
      `).join(""),z.querySelectorAll(".btn-remove-co").forEach(C=>{C.onclick=()=>{const D=parseInt(C.dataset.idx,10);v.splice(D,1),N(),s&&s.style.display!=="none"&&A(T?T.value:"")}})}},A=(C="")=>{if(!s)return;const D=(C||"").toLowerCase().trim(),G=Array.isArray(r.personnelList)?r.personnelList:[],ne=G.filter(V=>{if(!D)return!0;const oe=(V.name||"").toLowerCase(),pe=(V.department||"").toLowerCase(),le=(V.role||"").toLowerCase(),he=(V.email||"").toLowerCase();return oe.includes(D)||pe.includes(D)||le.includes(D)||he.includes(D)});if(ne.length===0){s.innerHTML=`
          <div style="padding:14px 16px;font-size:12px;color:var(--text-3);text-align:center;">
            🔍 No team members found matching "<strong>${u(D)}</strong>"
          </div>
        `,s.style.display="block";return}s.innerHTML=ne.map(V=>{const oe=v.some(le=>String(le.personnelId)===String(V._id)),pe=(V.name||"U").charAt(0).toUpperCase();return`
          <div class="co-owner-result-item ${oe?"already-added":""}" data-id="${V._id}">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <span style="width:26px;height:26px;border-radius:50%;background:rgba(0,112,243,0.12);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;">
                ${pe}
              </span>
              <div style="min-width:0;flex:1;">
                <div style="font-weight:600;font-size:12.5px;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  ${u(V.name)}
                </div>
                <div style="font-size:11px;color:var(--text-3);">
                  ${u(V.department||V.role||"Member")}
                </div>
              </div>
            </div>
            <div style="flex-shrink:0;">
              ${oe?`
                <span style="font-size:11.5px;color:#10b981;font-weight:700;display:inline-flex;align-items:center;gap:3px;">
                  ✓ Added
                </span>
              `:`
                <span class="btn small primary" style="padding:3px 10px;font-size:11px;border-radius:6px;pointer-events:none;">
                  + Add
                </span>
              `}
            </div>
          </div>
        `}).join(""),s.querySelectorAll(".co-owner-result-item:not(.already-added)").forEach(V=>{V.onclick=oe=>{oe.stopPropagation();const pe=V.dataset.id,le=G.find(he=>String(he._id)===String(pe));le&&F(le)}}),s.style.display="block"};N(),T&&(T.onfocus=()=>{A(T.value)},T.oninput=C=>{const D=C.target.value;d&&(d.style.display=D?"block":"none"),A(D)},T.onkeydown=C=>{if(C.key==="Escape")s&&(s.style.display="none");else if(C.key==="Enter"){C.preventDefault();const D=Array.isArray(r.personnelList)?r.personnelList:[],G=(T.value||"").toLowerCase().trim(),ne=D.find(V=>v.some(pe=>String(pe.personnelId)===String(V._id))?!1:G?(V.name||"").toLowerCase().includes(G)||(V.department||"").toLowerCase().includes(G):!0);ne&&F(ne)}}),d&&(d.onclick=C=>{C.stopPropagation(),T&&(T.value="",T.focus()),d.style.display="none",A("")});const J=C=>{const D=j.querySelector(".co-owner-search-box-wrap");D&&!D.contains(C.target)&&s&&(s.style.display="none")};j.addEventListener("click",J),W&&(W.onchange=()=>{const C=W.value;if(!C)return;const D=r.personnelList.find(G=>String(G._id)===String(C));D&&F(D),W.value=""}),Pa("task-attachments-uploader",{existing:Array.isArray(t?.attachments)?t.attachments:[]});const X=async C=>{const D=C.clipboardData?.items;if(!D||!D.length)return;const G=[];for(let ne=0;ne<D.length;ne++)if(D[ne].type&&D[ne].type.startsWith("image/")){const V=D[ne].getAsFile();if(V){const oe=V.type.split("/")[1]||"png",le=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),he=new File([V],`screenshot-${le}.${oe}`,{type:V.type});G.push(he)}}if(G.length>0){C.preventDefault(),S(`Pasting ${G.length} screenshot(s)... 📸`);for(const ne of G)try{const V=await Ua(ne);if(V){const oe=Ot("task-attachments-uploader");Ha("task-attachments-uploader",[...oe,V]),S("Screenshot attached successfully! 📸")}}catch(V){S("Failed to paste screenshot: "+(V.message||"Error"),!0)}}};j.addEventListener("paste",X),I.onsubmit=async C=>{C.preventDefault();const D=j.querySelector("#taskTitle").value.trim(),G=j.querySelector("#taskDesc").value.trim(),ne=j.querySelector("#taskDate").value||E,oe=j.querySelector("#taskCompletionDate")?.value?.trim()||ne||r.selectedDate,pe=j.querySelector("#taskPriority").value,le=j.querySelector("#taskStatus").value,he=(j.querySelector("#taskClientName")?.value||j.querySelector("#taskCategory")?.value||"").trim(),Me=he||"",ee=Ot("task-attachments-uploader");if(!D){S("Task title is required",!0);return}if(!x&&(oe<w||ne<w)){S("Cannot add tasks on previous dates. New tasks can only be scheduled for today or future dates.",!0);return}const Ie={title:D,description:G,assignedDate:ne,assignedDateStr:ne,dateStr:oe,completionDate:oe,completionDateStr:oe,dueDate:oe,startTime:"",dueTime:"",priority:pe,status:le,category:Me,clientName:he,attachments:ee,coOwners:v};if(m){const se=j.querySelector("#taskAssignee")?.value;se==="all"?(Ie.assignAll=!0,Ie.personnelId="all"):!se||se==="me"||se==="myself"||se==="self"?Ie.personnelId=null:se&&(Ie.personnelId=se)}else Ie.personnelId=null;const _e=j.querySelector("#btnSaveTask");_e.disabled=!0,_e.textContent="Saving...";try{if(x){const se=await Ut(`/tasks/${t._id}`,Ie),ye=r.tasks.findIndex(Se=>Se._id===t._id);ye!==-1&&(r.tasks[ye]=se),S("Task updated successfully! ✍️")}else{const se=await $e("/tasks",Ie);Array.isArray(se.tasks)?se.tasks.forEach(ye=>r.tasks.unshift(ye)):r.tasks.unshift(se),S("Task created successfully! ✨")}R(),f()}catch(se){S(se.message,!0),_e.disabled=!1,_e.textContent=x?"Save Changes":"Create Task"}}}async function St(){let t=[],o="all",x="";const E=zt(`
      <div class="ci360-planner-modal recent-tasks-modal" style="max-width:860px;width:95vw;">
        <div class="ci360-modal-header" style="border-bottom:1px solid var(--border-sm);padding-bottom:12px;">
          <div>
            <h3 style="display:flex;align-items:center;gap:8px;margin:0;">
              <span>🕒</span>
              <span>Recent Task Activity</span>
            </h3>
            <p style="font-size:12px;color:var(--text-3);margin:4px 0 0">
              Live stream of latest added, completed, and rescheduled or edited tasks.
            </p>
          </div>
          <button type="button" class="ci360-modal-close" id="btnRecentModalClose">×</button>
        </div>

        <div style="padding:16px 20px;">
          <!-- Filter Tabs & Quick Search -->
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
            <div class="recent-modal-header-tabs" style="display:flex;gap:6px;flex-wrap:wrap;margin:0;padding:0;border:none;">
              <button type="button" class="recent-tab-btn active" data-tab="all">⚡ All Recent</button>
              <button type="button" class="recent-tab-btn" data-tab="added">➕ Newly Added</button>
              <button type="button" class="recent-tab-btn" data-tab="completed">✅ Completed</button>
              <button type="button" class="recent-tab-btn" data-tab="changed">🔄 Changed / Rescheduled</button>
            </div>
            <div style="position:relative;min-width:220px;flex:1;max-width:320px;">
              <input type="text" id="recentTaskSearch" class="input" placeholder="Search tasks, client, or assignee..." style="padding:7px 12px;font-size:12px;border-radius:20px;">
            </div>
          </div>

          <!-- Task List Body -->
          <div id="recentTasksListContainer" style="max-height:480px;overflow-y:auto;padding-right:4px;">
            <div style="text-align:center;padding:48px;color:var(--text-3);">
              <div style="font-size:24px;margin-bottom:8px;">⏳</div>
              <div>Loading recent activity...</div>
            </div>
          </div>
        </div>
      </div>
    `),L=E.querySelector("#btnRecentModalClose");L&&(L.onclick=()=>E.remove());const j=E.querySelector("#recentTasksListContainer"),I=E.querySelector("#recentTaskSearch");try{const q=await Le("/tasks/recent");t=Array.isArray(q)?q:r.tasks||[]}catch(q){console.warn("Fallback to local state tasks for recent:",q),t=[...r.tasks||[]].sort((g,R)=>new Date(R.updatedAt||R.createdAt||0)-new Date(g.updatedAt||g.createdAt||0))}const B=()=>{if(!j)return;let q=[...t];if(o==="completed"?(q=q.filter(g=>g.status==="Completed"||g.completedAt),q.sort((g,R)=>new Date(R.completedAt||R.updatedAt||0)-new Date(g.completedAt||g.updatedAt||0))):o==="changed"?(q=q.filter(g=>g.rescheduledFrom||g.dateChangeCount&&g.dateChangeCount>0||g.updatedAt&&g.createdAt&&new Date(g.updatedAt).getTime()-new Date(g.createdAt).getTime()>1e4),q.sort((g,R)=>new Date(R.updatedAt||0)-new Date(g.updatedAt||0))):o==="added"&&q.sort((g,R)=>new Date(R.createdAt||0)-new Date(g.createdAt||0)),x){const g=x.toLowerCase();q=q.filter(R=>R.title&&R.title.toLowerCase().includes(g)||R.description&&R.description.toLowerCase().includes(g)||R.clientName&&R.clientName.toLowerCase().includes(g)||R.personnelId?.name&&R.personnelId.name.toLowerCase().includes(g)||R.createdBy?.name&&R.createdBy.name.toLowerCase().includes(g))}if(!q.length){j.innerHTML=`
          <div style="text-align:center;padding:48px 20px;color:var(--text-4);">
            <div style="font-size:32px;margin-bottom:8px;">🔍</div>
            <div style="font-size:14px;font-weight:600;color:var(--text-2);">No matching recent tasks found</div>
            <div style="font-size:12px;margin-top:4px;">Try selecting another filter or adjusting your search term.</div>
          </div>
        `;return}j.innerHTML=q.map(g=>{const R=g.status==="Completed",v=Ue(g.assignedDateStr||g.assignedDate||(g.createdAt?new Date(g.createdAt).toISOString().slice(0,10):"")),z=Ue(g.completionDateStr||g.completionDate||g.dueDate||""),W=g.updatedAt?new Date(g.updatedAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";g.createdAt&&new Date(g.createdAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});const T=g.createdBy?.name||(typeof g.createdBy=="string"?g.createdBy:""),d=g.personnelId?.name||g.userId?.name||"",s=Array.isArray(g.attachments)&&g.attachments.length>0;return`
          <div class="recent-task-row">
            <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
              <span class="status-dot" style="width:10px;height:10px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${R?"#10b981":g.status==="In Progress"?"#3b82f6":"#f59e0b"};box-shadow:0 0 6px ${R?"rgba(16,185,129,0.5)":g.status==="In Progress"?"rgba(59,130,246,0.5)":"rgba(245,158,11,0.5)"};"></span>
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <span style="font-size:13.5px;font-weight:700;color:var(--text-1);${R?"text-decoration:line-through;color:var(--text-3);":""}">${u(g.title)}</span>
                  <span class="ci360-badge priority-${(g.priority||"medium").toLowerCase()}" style="font-size:10px;padding:2px 6px;">${u(g.priority||"Medium")}</span>
                  <span class="ci360-badge" style="font-size:10px;padding:2px 6px;background:${R?"rgba(16,185,129,0.1)":"rgba(59,130,246,0.1)"};color:${R?"#10b981":"#3b82f6"};">${R?"Completed":u(g.status)||"Pending"}</span>
                  ${g.clientName?`<span class="ci360-badge" style="background:rgba(16,185,129,0.1);color:#10b981;font-size:10px;padding:2px 6px;">🏢 ${u(g.clientName)}</span>`:""}
                  ${s?`<span class="ci360-badge" style="background:rgba(59,130,246,0.12);color:#2563eb;font-size:10px;padding:2px 6px;">📎 ${g.attachments.length} file(s)</span>`:""}
                </div>

                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--text-3);">
                  ${g.rescheduledFrom?`
                    <span style="color:#d97706;font-weight:600;">🔄 Rescheduled: ${Ue(g.rescheduledFrom)} ➔ ${z}</span>
                  `:`
                    <span>📅 Due: ${z||v}</span>
                  `}
                  ${T?`<span>✍️ By: <strong>${u(T)}</strong></span>`:""}
                  ${d?`<span>👤 Assigned: <strong>${u(d)}</strong></span>`:""}
                  ${W?`<span style="color:var(--text-4);">🕒 Updated ${W}</span>`:""}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <button type="button" class="btn secondary small btn-open-recent-task" data-id="${g._id}" style="padding:5px 12px;font-size:11.5px;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                <span>✏️ Edit</span>
              </button>
            </div>
          </div>
        `}).join(""),j.querySelectorAll(".btn-open-recent-task").forEach(g=>{g.onclick=()=>{const R=g.dataset.id,v=t.find(z=>String(z._id)===String(R))||r.tasks.find(z=>String(z._id)===String(R));v&&(E.remove(),Pe(v))}})};B(),E.querySelectorAll(".recent-tab-btn").forEach(q=>{q.onclick=()=>{E.querySelectorAll(".recent-tab-btn").forEach(g=>g.classList.remove("active")),q.classList.add("active"),o=q.dataset.tab,B()}}),I&&(I.oninput=q=>{x=q.target.value.trim(),B()})}function Ge(){let t=[];const o=`
      <div class="ci360-planner-modal import-modal" style="max-width:680px">
        <div class="ci360-modal-header">
          <div>
            <h3>Import Task List</h3>
            <p style="font-size:12px;color:var(--text-3);margin:2px 0 0">Paste tasks or upload a plain-text (.txt) file — one task per line.</p>
          </div>
          <button type="button" class="ci360-modal-close" id="btnImportClose">×</button>
        </div>

        <div class="ci360-modal-form">
          
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="importTargetDate" class="required">Target Date for Tasks</label>
              <input type="date" id="importTargetDate" class="input" value="${r.selectedDate<Je()?Je():r.selectedDate}" min="${Je()}">
            </div>

            <div class="form-group flex-1">
              <label for="importPriority">Default Priority</label>
              <select id="importPriority" class="input">
                <option value="Low">Low</option>
                <option value="Medium" selected>Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="importCategory">Default Category</label>
              <input type="text" id="importCategory" class="input" value="General">
            </div>
          </div>

          <!-- File Upload Zone -->
          <div class="ci360-dropzone" id="importDropzone">
            <input type="file" id="importFileInput" accept=".txt,text/plain" style="display:none">
            <div class="drop-icon">📄</div>
            <div class="drop-text">
              <strong>Click to upload .txt file</strong> or drag and drop here
            </div>
            <div class="drop-sub" id="importFileInfo">One task per line formatted in plain text</div>
          </div>

          <!-- Paste Textarea -->
          <div class="form-group" style="margin-top:12px">
            <label for="importTextarea">Or Paste Tasks Directly (one task per line):</label>
            <textarea id="importTextarea" class="input" rows="6" placeholder="Finalize onboarding wireframes&#10;Conduct team sync at 11am&#10;Review client contract terms&#10;Deploy frontend v1.6"></textarea>
          </div>

          <!-- Live Preview Box -->
          <div class="ci360-import-preview-wrap">
            <div class="preview-header">
              <strong id="previewCountLabel">Preview (0 tasks found)</strong>
              <span id="previewNotice" style="font-size:12px;color:var(--text-3)"></span>
            </div>
            <div class="preview-list" id="previewListArea">
              <div style="padding:16px;text-align:center;color:var(--text-4);font-size:12px">
                Paste lines or upload a file above to preview tasks before importing.
              </div>
            </div>
          </div>

          <div class="ci360-modal-footer">
            <button type="button" class="ci360-btn-secondary" id="btnCancelImport">Cancel</button>
            <button type="button" class="ci360-btn-primary" id="btnConfirmImport" disabled>
              Import 0 Tasks
            </button>
          </div>

        </div>
      </div>
    `,x=zt(o),w=()=>x.remove();x.querySelector("#btnImportClose").onclick=w,x.querySelector("#btnCancelImport").onclick=w;const E=x.querySelector("#importTextarea"),L=x.querySelector("#importFileInput"),j=x.querySelector("#importDropzone"),I=x.querySelector("#previewListArea"),B=x.querySelector("#previewCountLabel"),q=x.querySelector("#btnConfirmImport"),g=x.querySelector("#importFileInfo");function R(z){if(!z)return[];const W=z.split(/\r?\n/),T=[];for(let d of W)d=d.trim(),d&&(d=d.replace(/^-\s*\[\s*[xX ]?\s*\]\s*/,""),d=d.replace(/^[-*•]\s+/,""),d=d.replace(/^\d+[\.\)]\s+/,""),d=d.trim(),d&&T.push(d));return T}function v(){const z=E.value,W=R(z),T=x.querySelector("#importTargetDate").value,d=P(T),s=new Set(d.map(a=>(a.title||"").trim().toLowerCase()));t=[];for(const a of W){const y=s.has(a.toLowerCase());t.push({title:a,isDuplicate:y})}if(B.textContent=`Preview (${t.length} ${t.length===1?"task":"tasks"} found)`,q.disabled=t.length===0,q.textContent=`Import ${t.length} ${t.length===1?"Task":"Tasks"}`,t.length===0){I.innerHTML='<div style="padding:16px;text-align:center;color:var(--text-4);font-size:12px">No tasks found. Paste text above to preview.</div>';return}I.innerHTML=t.map((a,y)=>`
        <div class="preview-item ${a.isDuplicate?"is-duplicate":""}">
          <span class="preview-index">${y+1}.</span>
          <span class="preview-title">${u(a.title)}</span>
          ${a.isDuplicate?'<span class="badge overdue-badge" style="font-size:10px">Already on this date</span>':""}
        </div>
      `).join("")}E.oninput=v,j.onclick=()=>L.click(),L.onchange=z=>{const W=z.target.files[0];if(!W)return;g.textContent=`File selected: ${W.name} (${Math.round(W.size/1024)} KB)`;const T=new FileReader;T.onload=d=>{E.value=d.target.result,v()},T.readAsText(W)},j.ondragover=z=>{z.preventDefault(),j.classList.add("dragover")},j.ondragleave=()=>j.classList.remove("dragover"),j.ondrop=z=>{z.preventDefault(),j.classList.remove("dragover");const W=z.dataTransfer.files[0];if(W&&(W.type==="text/plain"||W.name.endsWith(".txt"))){g.textContent=`File dropped: ${W.name}`;const T=new FileReader;T.onload=d=>{E.value=d.target.result,v()},T.readAsText(W)}else S("Please drop a valid .txt plain-text file",!0)},q.onclick=async()=>{if(t.length===0)return;q.disabled=!0,q.textContent="Importing...";const z=x.querySelector("#importTargetDate").value;if(z<Je()){S("Cannot import tasks for previous dates. Target date must be today or later.",!0),q.disabled=!1,q.textContent=`Import ${t.length} ${t.length===1?"Task":"Tasks"}`;return}const W=x.querySelector("#importPriority").value,T=x.querySelector("#importCategory").value.trim()||"General",d={date:z,tasks:t.map(s=>({title:s.title,priority:W,category:T,status:"Pending"}))};m&&r.selectedPersonnelId!=="all"&&(d.personnelId=r.selectedPersonnelId);try{const s=await $e("/tasks/bulk-import",d);Array.isArray(s.tasks)&&s.tasks.forEach(a=>r.tasks.unshift(a)),S(`Imported ${s.importedCount} tasks successfully! (${s.skippedCount} skipped duplicates)`),w(),r.selectedDate=z,f()}catch(s){S(s.message,!0),q.disabled=!1,q.textContent="Retry Import"}}}async function Xe(){const t=P(r.selectedDate),o=H(t,Je()),x=_t(r.selectedDate),w=2,E=800,L=160,j=90,I=74,B=70,q=Math.max(120,t.length*I),g=L+j+q+B,R=document.createElement("canvas");R.width=E*w,R.height=g*w;const v=R.getContext("2d");v.scale(w,w);const z=document.documentElement.getAttribute("data-theme")==="dark",W=z?"#020713":"#F0F6FF",T=z?"#081226":"#FFFFFF",d=z?"rgba(56, 189, 248, 0.16)":"#E2E8F0",s=z?"#F8FAFC":"#0F172A",a=z?"#8EA4C8":"#475569",y="#0070F3",F="#10B981",N="#F59E0B";v.fillStyle=W,v.fillRect(0,0,E,g),v.fillStyle=T,be(v,24,20,E-48,L-30,16),v.fill(),v.strokeStyle=d,v.lineWidth=1,v.stroke(),v.fillStyle=y,v.font="bold 12px Inter, sans-serif",v.fillText("CI360 INTELLIGENCE SUITE · DAILY PLANNER",44,52),v.fillStyle=s,v.font='bold 22px "Plus Jakarta Sans", Inter, sans-serif',v.fillText(x,44,86),v.fillStyle=a,v.font="13px Inter, sans-serif",v.fillText(`Planned focus list · ${o.completed} of ${o.total} tasks completed (${o.percent}%)`,44,114);const A=L+6;v.fillStyle=T,be(v,24,A,E-48,j-16,12),v.fill(),v.stroke();const J=[{label:"TOTAL TASKS",val:String(o.total),color:s},{label:"COMPLETED",val:String(o.completed),color:F},{label:"IN PROGRESS",val:String(o.inProgress),color:N},{label:"PENDING",val:String(o.pending),color:a},{label:"PROGRESS",val:`${o.percent}%`,color:y}],X=(E-48)/J.length;J.forEach((G,ne)=>{const V=24+ne*X+20;v.fillStyle=G.color,v.font="bold 20px Inter, sans-serif",v.fillText(G.val,V,A+36),v.fillStyle=a,v.font="10px Inter, sans-serif",v.fillText(G.label,V,A+54)});const C=A+j;v.fillStyle=T,be(v,24,C,E-48,q+10,16),v.fill(),v.stroke(),t.length===0?(v.fillStyle=a,v.font="14px Inter, sans-serif",v.textAlign="center",v.fillText("No scheduled tasks recorded for this date.",E/2,C+60),v.textAlign="left"):t.forEach((G,ne)=>{const V=C+16+ne*I,oe=G.status==="Completed";v.beginPath(),v.arc(48,V+14,10,0,Math.PI*2),oe?(v.fillStyle=F,v.fill(),v.strokeStyle="#FFFFFF",v.lineWidth=2,v.beginPath(),v.moveTo(44,V+14),v.lineTo(47,V+17),v.lineTo(52,V+11),v.stroke()):(v.strokeStyle=d,v.lineWidth=2,v.stroke()),v.fillStyle=oe?a:s,v.font=`${oe?"normal":"500"} 14px Inter, sans-serif`;const pe=G.title.length>55?G.title.slice(0,52)+"...":G.title;if(v.fillText(pe,70,V+18),oe){const ye=v.measureText(pe);v.strokeStyle=a,v.lineWidth=1.2,v.beginPath(),v.moveTo(70,V+14),v.lineTo(70+ye.width,V+14),v.stroke()}const le=G.priority||"Medium";let he="#E2E8F0",Me="#334155";le==="Urgent"?(he="#FEE2E2",Me="#DC2626"):le==="High"?(he="#FEF3C7",Me="#D97706"):le==="Low"&&(he="#ECFDF5",Me="#059669"),v.fillStyle=he,be(v,E-150,V+4,60,20,10),v.fill(),v.fillStyle=Me,v.font="bold 10px Inter, sans-serif",v.fillText(le,E-138,V+18);const ee=G.createdByName||G.createdBy?.name||(G.createdBy?.email?G.createdBy.email.split("@")[0]:"")||G.personnelId?.name||G.userId?.name||"Member",Ie=G.completionDateStr||G.dateStr||"",_e=[];_e.push(`✍️ Added by: ${ee}`),Ie&&_e.push(`📅 Due: ${Ue(Ie)}`),G.dueTime&&_e.push(`🕒 ${G.dueTime}`),G.category&&G.category!=="General"&&_e.push(`#${G.category}`);const se=_e.join("   ·   ");v.fillStyle=a,v.font="11px Inter, sans-serif",v.fillText(se,70,V+36),ne<t.length-1&&(v.strokeStyle=d,v.lineWidth=.6,v.beginPath(),v.moveTo(40,V+54),v.lineTo(E-40,V+54),v.stroke())});const D=g-35;v.fillStyle=a,v.font="11px Inter, sans-serif",v.fillText(`Generated by CI360 Productivity Suite · Dayfolio Native Module · ${new Date().toLocaleDateString()}`,44,D);try{const G=R.toDataURL("image/png"),ne=document.createElement("a");ne.href=G,ne.download=`ci360-daily-planner-${r.selectedDate}.png`,document.body.appendChild(ne),ne.click(),ne.remove(),S("Daily Planner image exported! 🖼️")}catch(G){S("Failed to export image: "+G.message,!0)}}function be(t,o,x,w,E,L){t.beginPath(),t.moveTo(o+L,x),t.lineTo(o+w-L,x),t.quadraticCurveTo(o+w,x,o+w,x+L),t.lineTo(o+w,x+E-L),t.quadraticCurveTo(o+w,x+E,o+w-L,x+E),t.lineTo(o+L,x+E),t.quadraticCurveTo(o,x+E,o,x+E-L),t.lineTo(o,x+L),t.quadraticCurveTo(o,x,o+L,x),t.closePath()}function gt(t={}){const o=Mt(r.selectedDate,c.weekStartsOn),x=_t(o[0]),w=_t(o[6]),E=Je();let L=r.tasks.filter(T=>{if(T.isDeleted===!0)return!1;const d=T.completionDateStr||T.dateStr||(T.dueDate?new Date(T.dueDate).toISOString().slice(0,10):""),s=T.assignedDateStr||(T.assignedDate?new Date(T.assignedDate).toISOString().slice(0,10):"")||d;return t.scope==="today"?d===E||s===E:t.scope==="all"?!0:T.status==="In Progress"&&s&&d?o.some(a=>a>=s&&a<=d):o.includes(d)||o.includes(s)});t.personnelId&&t.personnelId!=="all"&&(L=L.filter(T=>{const d=String(T.personnelId?._id||T.personnelId||""),s=Array.isArray(T.coOwners)&&T.coOwners.some(a=>String(a.personnelId?._id||a.personnelId||a.userId?._id||a.userId||"")===String(t.personnelId));return d===String(t.personnelId)||s})),t.status&&t.status!=="all"&&(L=L.filter(T=>T.status===t.status));const j=L.length,I=L.filter(T=>T.status==="Completed").length,B=L.filter(T=>T.status==="In Progress").length,q=j>0?Math.round(I/j*100):0,g=window.open("","_blank");if(!g){S("Pop-up blocked. Please allow pop-ups to print the PDF report.",!0);return}const R=t.title||(t.isAdminReport?"CI360 Admin Detailed Executive Report":"Weekly Productivity Report"),v=t.scope==="today"?`Date: ${_t(E)}`:t.scope==="all"?"All Active & Historical Tasks":`${x} – ${w}`;let z="";if(t.personnelId&&t.personnelId!=="all"){const T=r.personnelList.find(d=>String(d._id)===String(t.personnelId));T&&(z=`👤 Employee: ${T.name} (${T.department||T.role||"Member"})`)}const W=`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${u(R)} — ${v}</title>
        <style>
          @page { size: A4 landscape; margin: 10mm; }
          * { box-sizing: border-box; }
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #0f172a; line-height: 1.4; padding: 12px; margin: 0; }
          .header { border-bottom: 2.5px solid #0070F3; padding-bottom: 12px; margin-bottom: 16px; display: flex; justify-content: space-between; align-items: flex-end; }
          .brand { font-size: 11px; font-weight: 800; color: #0070F3; letter-spacing: 0.6px; text-transform: uppercase; }
          h1 { margin: 4px 0 2px; font-size: 22px; color: #0f172a; }
          .period { font-size: 13px; color: #475569; font-weight: 500; }
          .filter-tag { display: inline-block; font-size: 11px; color: #0369A1; background: #E0F2FE; padding: 2px 8px; border-radius: 4px; font-weight: 600; margin-left: 8px; }
          
          .kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 18px; }
          .kpi { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 10px 14px; }
          .kpi-num { font-size: 22px; font-weight: 800; color: #0f172a; margin-top: 3px; }
          .kpi-label { font-size: 10.5px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.3px; }
          
          table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11.5px; }
          th { text-align: left; background: #f1f5f9; padding: 8px 10px; border: 1px solid #cbd5e1; font-weight: 700; color: #334155; font-size: 11px; text-transform: uppercase; letter-spacing: 0.3px; }
          td { padding: 8px 10px; border: 1px solid #e2e8f0; vertical-align: top; }
          tr:nth-child(even) td { background: #fbfcfe; }
          
          .client-tag { display: inline-block; background: #ecfdf5; color: #047857; font-weight: 700; padding: 2px 6px; border-radius: 4px; font-size: 10.5px; border: 1px solid #a7f3d0; }
          .owner-tag { font-weight: 700; color: #1e293b; }
          .co-owner-sub { font-size: 10px; color: #0284C7; font-weight: 600; display: block; margin-top: 2px; }
          .desc-text { font-size: 10.5px; color: #475569; white-space: pre-wrap; line-height: 1.35; max-width: 280px; word-break: break-word; }
          
          .badge { display: inline-block; padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 700; }
          .badge-urgent { background: #fee2e2; color: #b91c1c; }
          .badge-high { background: #fef3c7; color: #b45309; }
          .badge-med { background: #e0e7ff; color: #0369a1; }
          .badge-low { background: #ecfdf5; color: #047857; }
          
          .status-tag { display: inline-block; padding: 2px 7px; border-radius: 4px; font-size: 10.5px; font-weight: 700; }
          .status-completed { background: #dcfce7; color: #15803d; }
          .status-in-progress { background: #fef3c7; color: #b45309; }
          .status-pending { background: #f1f5f9; color: #475569; }
          
          .footer { margin-top: 24px; font-size: 10.5px; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 8px; display: flex; justify-content: space-between; }
          @media print {
            body { padding: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="brand">CI360 Intelligence Productivity Suite · Official Report</div>
            <h1>${u(R)}</h1>
            <div class="period">
              ${v}
              ${z?`<span class="filter-tag" style="background:#dbeafe;color:#1e40af;font-weight:700;">${u(z)}</span>`:""}
              ${t.filterSummary?`<span class="filter-tag">${u(t.filterSummary)}</span>`:""}
            </div>
          </div>
          <div style="text-align:right" class="no-print">
            <button onclick="window.print()" style="padding:8px 16px;background:#0070F3;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;font-size:13px;box-shadow:0 2px 4px rgba(0,112,243,0.3);">🖨️ Print / Save as PDF</button>
          </div>
        </div>

        <div class="kpis">
          <div class="kpi">
            <div class="kpi-label">Total Tasks</div>
            <div class="kpi-num">${j}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Completed</div>
            <div class="kpi-num" style="color:#10b981">${I}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">In Progress</div>
            <div class="kpi-num" style="color:#f59e0b">${B}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Completion Rate</div>
            <div class="kpi-num" style="color:#0070F3">${q}%</div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th style="width:11%">Date</th>
              <th style="width:13%">Client Name</th>
              <th style="width:15%">Job Owner / Assignee</th>
              <th style="width:18%">Task Title</th>
              <th style="width:23%">Description / Deliverables</th>
              <th style="width:8%">Priority</th>
              <th style="width:12%">Status</th>
            </tr>
          </thead>
          <tbody>
            ${L.length===0?`
              <tr><td colspan="7" style="text-align:center;padding:30px;color:#94a3b8;font-weight:600">No scheduled tasks match the selected criteria.</td></tr>
            `:L.map(T=>{const d=T.completionDateStr||T.dateStr||(T.dueDate?new Date(T.dueDate).toISOString().slice(0,10):"—"),s=T.assignedDateStr||(T.assignedDate?new Date(T.assignedDate).toISOString().slice(0,10):""),a=T.status==="In Progress"&&s&&d&&s!==d?`${Ue(s)} ➔ ${Ue(d)}`:Ue(d),y=T.jobId?.preferredPersonName||T.jobId?.assignments&&T.jobId.assignments[0]?.personId?.name||T.personnelId?.name||T.userId?.name||T.createdByName||"—",F=T.clientId?.name||T.jobId?.clientId?.name||T.clientId?.company||""||"—",N=T.description?u(T.description):'<span style="color:#cbd5e1">—</span>',A=Array.isArray(T.coOwners)&&T.coOwners.length>0?T.coOwners.map(D=>D.name).filter(Boolean).join(", "):"",J=(T.priority||"medium").toLowerCase(),X=J==="urgent"?"badge-urgent":J==="high"?"badge-high":J==="low"?"badge-low":"badge-med",C=(T.status||"pending").toLowerCase().replace(/\s+/g,"-");return`
                <tr>
                  <td><strong>${a}</strong></td>
                  <td><span class="client-tag">${u(F)}</span></td>
                  <td>
                    <span class="owner-tag">${u(y)}</span>
                    ${A?`<span class="co-owner-sub">👥 Co: ${u(A)}</span>`:""}
                  </td>
                  <td><strong>${u(T.title)}</strong></td>
                  <td><div class="desc-text">${N}</div></td>
                  <td><span class="badge ${X}">${u(T.priority||"Medium")}</span></td>
                  <td><span class="status-tag status-${C}">${u(T.status||"Pending")}</span></td>
                </tr>
              `}).join("")}
          </tbody>
        </table>

        <div class="footer">
          <span>Generated automatically by CI360 Daily Planner & Task Manager</span>
          <span>Printed on: ${new Date().toLocaleString()}</span>
        </div>

        <script>
          window.onload = function() {
            setTimeout(function() { window.print(); }, 500);
          };
        <\/script>
      </body>
      </html>
    `;g.document.write(W),g.document.close(),S("Report generated for printing & PDF download! 📄")}function Ce(){const t=Je(),o=Mt(r.selectedDate,c.weekStartsOn),x=Ue(o[0]),w=Ue(o[6]),E=`
      <div class="ci360-planner-modal" style="max-width:540px;">
        <div class="ci360-modal-header">
          <h3>📊 Download Specific Admin Report</h3>
          <button type="button" class="ci360-modal-close" id="btnAdminRepClose">×</button>
        </div>

        <div class="ci360-modal-form">
          <p style="font-size:12.5px;color:var(--text-3);margin:0 0 16px;">
            Export a comprehensive administrative report containing full <strong>Task Descriptions</strong>, <strong>Client Names</strong>, <strong>Job Owners</strong>, and <strong>Co-Owners</strong>.
          </p>

          <!-- Report Scope -->
          <div class="form-group">
            <label for="admRepScope">Date Range / Scope</label>
            <select id="admRepScope" class="input">
              <option value="week" selected>Current Week (${x} – ${w})</option>
              <option value="today">Today Only (${Ue(t)})</option>
              <option value="all">All Available Tasks</option>
            </select>
          </div>

          <!-- Employee Filter -->
          <div class="form-group">
            <label for="admRepPersonnel">Filter by Employee / Person</label>
            <select id="admRepPersonnel" class="input">
              <option value="all" ${!r.reportPersonnelId||r.reportPersonnelId==="all"?"selected":""}>👥 All Team Members</option>
              ${r.personnelList.map(v=>`
                <option value="${v._id}" ${String(v._id)===String(r.reportPersonnelId)?"selected":""}>👤 ${u(v.name)} (${u(v.department||v.role||"Member")})</option>
              `).join("")}
            </select>
          </div>

          <!-- Status Filter -->
          <div class="form-group">
            <label for="admRepStatus">Filter by Status</label>
            <select id="admRepStatus" class="input">
              <option value="all" selected>All Statuses</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          <!-- Feature Highlights Checklist -->
          <div style="background:var(--bg-hover);border:1px solid var(--border-sm);border-radius:var(--r-md);padding:10px 14px;margin-bottom:18px;font-size:12px;color:var(--text-2);">
            <div style="font-weight:700;margin-bottom:4px;color:var(--text-1);">Included in this export:</div>
            <div>✓ <strong>Job Owner Name</strong> & Primary Assignee</div>
            <div>✓ <strong>Client Name</strong> & Account association</div>
            <div>✓ Full <strong>Task Description / Notes</strong></div>
            <div>✓ Multiple <strong>Co-Owners & Collaborators</strong></div>
            <div>✓ Priority, Category, and Real-time Status</div>
          </div>

          <div class="ci360-modal-footer" style="display:flex;justify-content:space-between;align-items:center;">
            <button type="button" class="ci360-btn-secondary" id="btnAdminRepCancel">Cancel</button>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn small" id="btnAdminRepCsv" style="background:#059669;color:#fff;font-weight:700;border:none;border-radius:var(--r-sm);padding:8px 14px;cursor:pointer;">
                📊 Export CSV / Excel
              </button>
              <button type="button" class="ci360-btn-primary" id="btnAdminRepPdf" style="font-weight:700;padding:8px 16px;">
                📄 Download Admin PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    `,L=zt(E),j=L.querySelector("#btnAdminRepClose"),I=L.querySelector("#btnAdminRepCancel"),B=L.querySelector("#btnAdminRepPdf"),q=L.querySelector("#btnAdminRepCsv"),g=()=>L.remove();j&&(j.onclick=g),I&&(I.onclick=g);const R=()=>{const v=L.querySelector("#admRepScope")?.value||"week",z=L.querySelector("#admRepPersonnel")?.value||"all",W=L.querySelector("#admRepStatus")?.value||"all";let T="";if(z!=="all"){const d=r.personnelList.find(s=>String(s._id)===String(z));d&&(T+=`Person: ${d.name} · `)}return W!=="all"&&(T+=`Status: ${W}`),{scope:v,personnelId:z,status:W,filterSummary:T.replace(/\s*·\s*$/,"")}};B&&(B.onclick=()=>{const v=R();g(),gt({...v,isAdminReport:!0,title:"CI360 Admin Detailed Executive Task Report"})}),q&&(q.onclick=()=>{const v=R();g(),ht(v)})}function ht(t={}){const o=Mt(r.selectedDate,c.weekStartsOn),x=Je();let w=r.tasks.filter(g=>{if(g.isDeleted===!0)return!1;const R=g.completionDateStr||g.dateStr||(g.dueDate?new Date(g.dueDate).toISOString().slice(0,10):""),v=g.assignedDateStr||(g.assignedDate?new Date(g.assignedDate).toISOString().slice(0,10):"")||R;return t.scope==="today"?R===x||v===x:t.scope==="all"?!0:g.status==="In Progress"&&v&&R?o.some(z=>z>=v&&z<=R):o.includes(R)||o.includes(v)});t.personnelId&&t.personnelId!=="all"&&(w=w.filter(g=>{const R=String(g.personnelId?._id||g.personnelId||""),v=Array.isArray(g.coOwners)&&g.coOwners.some(z=>String(z.personnelId?._id||z.personnelId||"")===String(t.personnelId));return R===String(t.personnelId)||v})),t.status&&t.status!=="all"&&(w=w.filter(g=>g.status===t.status));const E=["Date","Client Name","Job Owner","Primary Assignee","Co-Owners","Task Title","Description","Priority","Category","Status","Created By"],L=w.map(g=>{const R=g.completionDateStr||g.dateStr||(g.dueDate?new Date(g.dueDate).toISOString().slice(0,10):""),v=g.jobId?.preferredPersonName||g.jobId?.assignments&&g.jobId.assignments[0]?.personId?.name||g.personnelId?.name||g.userId?.name||g.createdByName||"",z=g.clientId?.name||g.jobId?.clientId?.name||g.clientId?.company||"",W=g.personnelId?.name||g.userId?.name||"",T=Array.isArray(g.coOwners)?g.coOwners.map(J=>J.name).filter(Boolean).join("; "):"",d=g.title||"",s=g.description||"",a=g.priority||"Medium",y=g.category||"General",F=g.status||"Pending",N=g.createdByName||g.createdBy?.name||"",A=J=>`"${String(J||"").replace(/"/g,'""').replace(/\r?\n/g," ")}"`;return[A(R),A(z),A(v),A(W),A(T),A(d),A(s),A(a),A(y),A(F),A(N)].join(",")}),j="\uFEFF"+[E.join(","),...L].join(`\r
`),I=new Blob([j],{type:"text/csv;charset=utf-8;"}),B=URL.createObjectURL(I),q=document.createElement("a");q.href=B,q.download=`ci360-admin-report-${x}.csv`,document.body.appendChild(q),q.click(),document.body.removeChild(q),URL.revokeObjectURL(B),S("Admin CSV report downloaded! 📊")}function ut(){const o=zt(`
      <div class="ci360-planner-modal" style="max-width:560px">
        <div class="ci360-modal-header">
          <h3>Backup & Restore Planner</h3>
          <button type="button" class="ci360-modal-close" id="btnBackupClose">×</button>
        </div>

        <div class="ci360-modal-form">
          
          <!-- Export Section -->
          <div class="card" style="padding:16px;margin-bottom:16px;border:1px solid var(--border-sm)">
            <h4 style="margin:0 0 6px;font-size:14px;display:flex;align-items:center;gap:6px">
              <span>💾</span> Export Planner Backup
            </h4>
            <p style="font-size:12px;color:var(--text-3);margin:0 0 12px">
              Download all your planner tasks, timestamps, priorities, and descriptions as a standardized JSON backup file.
            </p>
            <button type="button" class="ci360-btn-primary" id="btnDownloadBackupJson">
              Download JSON Backup
            </button>
          </div>

          <!-- Restore Section -->
          <div class="card" style="padding:16px;border:1px solid var(--border-sm)">
            <h4 style="margin:0 0 6px;font-size:14px;display:flex;align-items:center;gap:6px">
              <span>🔄</span> Restore Planner Backup
            </h4>
            <p style="font-size:12px;color:var(--text-3);margin:0 0 12px">
              Upload a previously exported JSON backup file. Existing records will be preserved safely.
            </p>

            <input type="file" id="restoreFileInput" accept=".json,application/json" style="margin-bottom:12px">
            
            <div id="restorePreviewArea" style="display:none;background:var(--bg-elevated);padding:12px;border-radius:8px;margin-bottom:12px;font-size:12px">
              <strong id="restoreCountText">0 tasks detected in file</strong>
              <div style="margin-top:8px">
                <label style="display:flex;align-items:center;gap:6px;cursor:pointer">
                  <input type="radio" name="restoreMode" value="merge" checked> Merge (skip duplicates)
                </label>
                <label style="display:flex;align-items:center;gap:6px;cursor:pointer;margin-top:4px">
                  <input type="radio" name="restoreMode" value="overwrite"> Overwrite matching tasks
                </label>
              </div>
            </div>

            <button type="button" class="ci360-btn-secondary" id="btnExecuteRestore" disabled>
              Restore Tasks
            </button>
          </div>

        </div>
      </div>
    `),x=()=>o.remove();o.querySelector("#btnBackupClose").onclick=x;const w=o.querySelector("#btnDownloadBackupJson");w.onclick=async()=>{w.disabled=!0,w.textContent="Generating backup...";try{const q=await Le("/tasks/backup"),g=new Blob([JSON.stringify(q,null,2)],{type:"application/json"}),R=URL.createObjectURL(g),v=document.createElement("a");v.href=R,v.download=`ci360-planner-backup-${Je()}.json`,document.body.appendChild(v),v.click(),v.remove(),S("Planner backup downloaded successfully! 💾")}catch(q){S("Backup export failed: "+q.message,!0)}finally{w.disabled=!1,w.textContent="Download JSON Backup"}};const E=o.querySelector("#restoreFileInput"),L=o.querySelector("#restorePreviewArea"),j=o.querySelector("#restoreCountText"),I=o.querySelector("#btnExecuteRestore");let B=null;E.onchange=q=>{const g=q.target.files[0];if(!g)return;const R=new FileReader;R.onload=v=>{try{const z=JSON.parse(v.target.result),W=Array.isArray(z.tasks)?z.tasks:Array.isArray(z)?z:null;if(!W||W.length===0){S("Invalid backup file: No tasks found",!0);return}B=W,L.style.display="block",j.textContent=`Valid backup: ${W.length} tasks ready to restore.`,I.disabled=!1}catch(z){S("Error parsing JSON backup file: "+z.message,!0),L.style.display="none",I.disabled=!0}},R.readAsText(g)},I.onclick=async()=>{if(!B||B.length===0)return;I.disabled=!0,I.textContent="Restoring...";const q=o.querySelector('input[name="restoreMode"]:checked')?.value||"merge";try{const g=await $e("/tasks/restore",{tasks:B,mode:q});S(`Restored ${g.restoredCount} tasks! (${g.skippedCount} skipped) ✨`),x(),await O()}catch(g){S("Restore failed: "+g.message,!0),I.disabled=!1,I.textContent="Retry Restore"}}}function xt(){const t=`
      <div class="ci360-planner-modal" style="max-width:520px">
        <div class="ci360-modal-header">
          <h3>Planner Preferences</h3>
          <button type="button" class="ci360-modal-close" id="btnSettingsClose">×</button>
        </div>

        <form id="settingsForm" class="ci360-modal-form">
          <div class="form-group">
            <label for="setDisplayName">Planner Display Title</label>
            <input type="text" id="setDisplayName" class="input" value="${u(c.displayName||"Daily Planner")}">
          </div>

          <div class="form-row">
            <div class="form-group flex-1">
              <label for="setWeekStart">Week Starts On</label>
              <select id="setWeekStart" class="input">
                <option value="1" ${c.weekStartsOn===1?"selected":""}>Monday</option>
                <option value="0" ${c.weekStartsOn===0?"selected":""}>Sunday</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="setTimezone">Timezone</label>
              <input type="text" id="setTimezone" class="input" value="${u(c.timezone||"Asia/Kolkata")}" readonly>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group flex-1">
              <label for="setDefaultPriority">Default Task Priority</label>
              <select id="setDefaultPriority" class="input">
                <option value="Low" ${c.defaultPriority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${c.defaultPriority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${c.defaultPriority==="High"?"selected":""}>High</option>
                <option value="Urgent" ${c.defaultPriority==="Urgent"?"selected":""}>Urgent</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="setDensity">Card Density</label>
              <select id="setDensity" class="input">
                <option value="comfortable" ${c.density==="comfortable"?"selected":""}>Comfortable</option>
                <option value="compact" ${c.density==="compact"?"selected":""}>Compact</option>
              </select>
            </div>
          </div>

          <div class="form-group" style="margin-top:8px">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
              <input type="checkbox" id="setSound" ${c.soundEnabled?"checked":""}>
              <span>Play subtle audio chime when completing a task</span>
            </label>
          </div>

          <!-- Desktop & Laptop Notifications -->
          <div class="form-group" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border);">
            <div style="font-weight:600;font-size:13px;margin-bottom:4px;color:var(--text-1);">🔔 Desktop & Laptop Notifications (Brave & All Browsers)</div>
            <div style="font-size:12px;color:var(--text-3);margin-bottom:8px;">Receive real-time popups on your laptop and browser when tasks are assigned, dates change, and due alerts arrive.</div>
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
              <input type="checkbox" id="setNotifEnabled" ${typeof window<"u"&&localStorage.getItem("ci360_notif_enabled")!=="false"&&typeof Notification<"u"&&Notification.permission==="granted"?"checked":""}>
              <span>Enable Browser & Laptop Notifications</span>
            </label>
            <div style="margin-top:8px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn ghost small" id="btnPlannerTestNotif" style="padding:4px 10px;font-size:11.5px;">🔔 Send Test Notification</button>
              <span style="font-size:11px;color:var(--text-3);" id="plannerNotifStatusLabel">${typeof Notification<"u"&&Notification.permission==="granted"?"🟢 Active on this laptop":typeof Notification<"u"&&Notification.permission==="denied"?"🔴 Blocked in browser":"⚪ Ready to enable"}</span>
            </div>
            <div style="margin-top:6px;font-size:11px;color:var(--text-3);">
              💡 <strong>Brave, Chrome & Edge Tip:</strong> Notifications show in Windows Action Center. In Brave, ensure notifications are allowed under the site shield/lock icon in the URL bar.
            </div>
          </div>

          <div class="ci360-modal-footer">
            <button type="button" class="ci360-btn-secondary" id="btnCancelSettings">Cancel</button>
            <button type="submit" class="ci360-btn-primary">Save Preferences</button>
          </div>
        </form>
      </div>
    `,o=zt(t),x=()=>o.remove();o.querySelector("#btnSettingsClose").onclick=x,o.querySelector("#btnCancelSettings").onclick=x;const w=o.querySelector("#btnPlannerTestNotif");w&&(w.onclick=async()=>{if("Notification"in window&&Notification.permission!=="granted"&&!await requestNotificationPermission()){Notification.permission==="denied"?alert(`Notifications are blocked by your browser.

In Brave or Chrome, click the lock or shield icon on the left of the address bar, set Notifications to "Allow", and reload.`):S("Please grant notification permission in your browser.",!0);return}localStorage.setItem("ci360_notif_enabled","true");const E=o.querySelector("#setNotifEnabled");E&&(E.checked=!0);const L=o.querySelector("#plannerNotifStatusLabel");L&&(L.textContent="🟢 Active on this laptop"),await triggerSystemNotification({title:"CI360 Planner Alert 🔔",message:"Laptop & browser notifications are active and ready!",id:"ci360-planner-test-"+Date.now()}),S("Test notification sent to your laptop/browser! 🔔")}),o.querySelector("#settingsForm").onsubmit=E=>{E.preventDefault(),c.displayName=o.querySelector("#setDisplayName").value.trim()||"Daily Planner",c.weekStartsOn=Number(o.querySelector("#setWeekStart").value),c.defaultPriority=o.querySelector("#setDefaultPriority").value,c.density=o.querySelector("#setDensity").value,c.soundEnabled=o.querySelector("#setSound").checked;const L=o.querySelector("#setNotifEnabled")?.checked;localStorage.setItem("ci360_notif_enabled",L?"true":"false"),L&&"Notification"in window&&Notification.permission==="default"&&requestNotificationPermission(),Wa(c),S("Planner preferences saved! ⚙️"),x(),f()}}}function Ya(){if(document.getElementById("ci360-planner-styles"))return;const n=document.createElement("style");n.id="ci360-planner-styles",n.textContent=`
    /* CI360 Dayfolio Planner Module Styles */
    .ci360-planner-wrap,
    .ci360-planner-wrap * {
      box-sizing: border-box !important;
    }

    .ci360-planner-wrap {
      width: 100% !important;
      max-width: 100% !important;
      margin: 0 !important;
      padding: 0 0 60px !important;
      box-sizing: border-box !important;
      font-family: var(--font-sans);
      color: var(--text-1);
    }

    .ci360-planner-content,
    .ci360-today-focus-section,
    .ci360-tasks-container,
    .ci360-task-list,
    .ci360-quick-add-bar,
    .ci360-progress-summary-card,
    .ci360-planner-nav-strip,
    .ci360-planner-header {
      width: 100% !important;
      max-width: 100% !important;
      box-sizing: border-box !important;
    }

    /* Header (Hero Card) */
    .ci360-planner-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 20px;
      padding: 18px 24px;
      border-radius: 20px;
      background: linear-gradient(135deg, rgba(224, 242, 254, 0.75) 0%, rgba(240, 249, 255, 0.88) 45%, rgba(255, 255, 255, 0.95) 100%);
      border: 1px solid rgba(186, 230, 253, 0.7);
      box-shadow: 0 4px 20px rgba(186, 230, 253, 0.28);
      flex-wrap: wrap;
    }
    [data-theme="dark"] .ci360-planner-header {
      background: linear-gradient(135deg, rgba(6, 24, 60, 0.85) 0%, rgba(5, 15, 38, 0.95) 100%);
      border: 1px solid rgba(56, 189, 248, 0.25);
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(125, 211, 252, 0.18);
    }
    .ci360-planner-header-left {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .ci360-planner-hero-icon {
      width: 52px;
      height: 52px;
      border-radius: 14px;
      background: rgba(0, 112, 243, 0.12);
      border: 1px solid rgba(0, 112, 243, 0.2);
      color: #0070F3;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 4px 14px rgba(0, 112, 243, 0.15);
    }
    [data-theme="dark"] .ci360-planner-hero-icon {
      background: rgba(0, 112, 243, 0.2);
      border-color: rgba(56, 189, 248, 0.35);
      color: #38BDF8;
      box-shadow: 0 0 18px rgba(0, 112, 243, 0.35);
    }
    .ci360-planner-title-group {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .ci360-planner-heading {
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.5px;
      color: var(--text-1);
      margin: 0;
      font-family: var(--font-heading);
    }
    .ci360-planner-subheading {
      font-size: 13.5px;
      color: var(--text-3);
      margin: 0;
    }

    /* Header Actions */
    .ci360-planner-header-actions {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .ci360-view-switcher {
      display: flex;
      background: var(--bg-card);
      border: 1px solid var(--border-sm);
      border-radius: var(--r-md);
      padding: 3px;
      gap: 2px;
      box-shadow: var(--shadow-xs);
    }
    .ci360-switch-btn {
      background: transparent;
      border: none;
      padding: 7px 14px;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--text-3);
      cursor: pointer;
      transition: all var(--t-fast);
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .ci360-switch-btn:hover {
      color: var(--text-1);
      background: var(--bg-hover);
    }
    .ci360-switch-btn.active {
      background: #0070F3 !important;
      color: #FFFFFF !important;
      box-shadow: 0 2px 8px rgba(0, 112, 243, 0.35);
    }
    [data-theme="dark"] .ci360-switch-btn.active {
      background: #0070F3 !important;
      color: #FFFFFF !important;
      box-shadow: 0 0 16px rgba(0, 112, 243, 0.45);
    }

    .ci360-btn-primary {
      background: #0070F3;
      color: #FFFFFF;
      border: none;
      padding: 8px 18px;
      border-radius: var(--r-md);
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      box-shadow: 0 2px 8px rgba(0, 112, 243, 0.35);
      transition: all var(--t-fast);
    }
    .ci360-btn-primary:hover {
      filter: brightness(1.08);
      transform: translateY(-1px);
      box-shadow: 0 4px 14px rgba(0, 112, 243, 0.45);
    }
    [data-theme="dark"] .ci360-btn-primary {
      box-shadow: 0 0 16px rgba(0, 112, 243, 0.45);
    }
    .ci360-btn-secondary {
      background: var(--bg-card);
      color: var(--text-2);
      border: 1px solid var(--border-sm);
      padding: 8px 14px;
      border-radius: var(--r-md);
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all var(--t-fast);
    }
    .ci360-btn-secondary:hover {
      background: var(--bg-hover);
      color: var(--text-1);
      border-color: var(--border-md);
    }

    /* Dropdown */
    .ci360-dropdown-wrap {
      position: relative;
    }
    .ci360-dropdown-menu {
      position: absolute;
      right: 0;
      top: 100%;
      margin-top: 6px;
      background: var(--bg-card);
      border: 1px solid var(--border-sm);
      border-radius: var(--r-lg);
      box-shadow: var(--shadow-lg);
      min-width: 260px;
      z-index: 100;
      padding: 6px;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .ci360-dropdown-menu.hidden {
      display: none !important;
    }
    .ci360-menu-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      background: transparent;
      border: none;
      border-radius: var(--r-sm);
      text-align: left;
      cursor: pointer;
      color: var(--text-1);
      transition: background var(--t-fast);
      width: 100%;
    }
    .ci360-menu-item:hover {
      background: var(--bg-hover);
    }
    .ci360-menu-item .icon {
      font-size: 16px;
      width: 24px;
      text-align: center;
    }
    .ci360-menu-item .meta strong {
      display: block;
      font-size: 12.5px;
      font-weight: 600;
    }
    .ci360-menu-item .meta small {
      display: block;
      font-size: 11px;
      color: var(--text-3);
    }
    .ci360-dropdown-divider {
      height: 1px;
      background: var(--border-xs);
      margin: 4px 0;
    }

    /* Date Nav Strip */
    .ci360-planner-nav-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 20px;
      background: var(--bg-card);
      border: 1px solid var(--border-sm);
      border-radius: var(--r-lg);
      padding: 8px 16px;
      flex-wrap: wrap;
      box-shadow: var(--shadow-xs);
    }
    .ci360-date-nav-controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .ci360-nav-arrow {
      background: transparent;
      border: 1px solid var(--border-sm);
      width: 32px;
      height: 32px;
      border-radius: var(--r-md);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--text-2);
      transition: all var(--t-fast);
    }
    .ci360-nav-arrow:hover {
      background: var(--bg-hover);
      color: var(--text-1);
    }
    .ci360-date-picker-badge {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      border-radius: var(--r-md);
      background: var(--bg-hover);
      border: 1px solid var(--border-sm);
      cursor: pointer;
      position: relative;
      user-select: none;
    }
    .ci360-date-picker-badge:hover {
      border-color: var(--accent);
    }
    .ci360-date-picker-badge .date-text {
      font-size: 13.5px;
      font-weight: 700;
      color: var(--text-1);
    }
    .ci360-hidden-date-input {
      position: absolute;
      opacity: 0;
      pointer-events: none;
      width: 1px;
      height: 1px;
    }
    .ci360-today-btn {
      background: transparent;
      border: 1px solid var(--border-sm);
      padding: 5px 14px;
      border-radius: var(--r-full);
      font-size: 12.5px;
      font-weight: 600;
      color: var(--text-3);
      cursor: pointer;
      transition: all var(--t-fast);
    }
    .ci360-today-btn:hover {
      background: var(--bg-hover);
      color: var(--text-1);
    }
    .ci360-today-btn.is-current {
      background: #E0F2FE;
      color: #0070F3;
      border-color: #BAE6FD;
    }
    [data-theme="dark"] .ci360-today-btn.is-current {
      background: rgba(0, 112, 243, 0.2);
      color: #38BDF8;
      border-color: rgba(56, 189, 248, 0.35);
    }
    .ci360-team-filter-wrap {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .ci360-label-inline {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-3);
    }
    .ci360-select-inline {
      padding: 6px 12px;
      font-size: 12.5px;
      border-radius: var(--r-md);
      border: 1px solid var(--border-sm);
      background: var(--bg-app);
      color: var(--text-1);
      cursor: pointer;
    }

    /* Progress Summary Card */
    .ci360-progress-summary-card {
      background: var(--bg-card);
      border: 1px solid var(--border-sm);
      border-radius: var(--r-xl);
      padding: 16px 20px;
      margin-bottom: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
    }
    [data-theme="dark"] .ci360-progress-summary-card {
      background: rgba(8, 18, 38, 0.7);
      border-color: rgba(56, 189, 248, 0.16);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
    }
    .ci360-summary-main {
      display: flex;
      align-items: center;
      gap: 18px;
      flex-wrap: wrap;
    }
    .ci360-ring-stat {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 6px 14px;
      background: var(--bg-app);
      border: 1px solid var(--border-xs);
      border-radius: var(--r-lg);
    }
    [data-theme="dark"] .ci360-ring-stat {
      background: rgba(10, 22, 48, 0.6);
      border-color: rgba(56, 189, 248, 0.14);
    }
    .ci360-circular-progress {
      position: relative;
      width: 64px;
      height: 64px;
    }
    .ci360-circular-svg {
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
    }
    .ci360-circular-svg .circle-bg {
      fill: none;
      stroke: var(--border-sm);
      stroke-width: 3.5;
    }
    .ci360-circular-svg .circle-fill {
      fill: none;
      stroke: #0070F3;
      stroke-width: 3.5;
      stroke-linecap: round;
      transition: stroke-dasharray 0.4s ease;
    }
    [data-theme="dark"] .ci360-circular-svg .circle-fill {
      stroke: #38BDF8;
    }
    .ring-text {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .ring-num {
      font-size: 14px;
      font-weight: 800;
      color: var(--text-1);
      line-height: 1;
    }
    .ring-label {
      font-size: 9.5px;
      font-weight: 600;
      text-transform: uppercase;
      color: var(--text-3);
      margin-top: 2px;
    }

    .ci360-summary-kpis {
      display: flex;
      align-items: center;
      gap: 14px;
      flex: 1;
      flex-wrap: wrap;
    }
    .kpi-box {
      display: flex;
      align-items: center;
      gap: 14px;
      background: #FFFFFF;
      padding: 12px 18px;
      border-radius: var(--r-lg);
      flex: 1;
      min-width: 140px;
      border: 1px solid var(--border-sm);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.03);
      transition: all var(--t-fast);
    }
    [data-theme="dark"] .kpi-box {
      background: rgba(8, 18, 38, 0.85);
      border-color: rgba(56, 189, 248, 0.16);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.04);
    }
    .kpi-box:hover {
      transform: translateY(-1px);
    }
    .kpi-icon-wrap {
      width: 40px;
      height: 40px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .kpi-icon-wrap.total {
      background: rgba(0, 112, 243, 0.1);
      color: #0070F3;
    }
    .kpi-icon-wrap.completed {
      background: rgba(16, 185, 129, 0.1);
      color: #10B981;
    }
    .kpi-icon-wrap.in-prog {
      background: rgba(245, 158, 11, 0.1);
      color: #F59E0B;
    }
    .kpi-icon-wrap.pending {
      background: rgba(139, 92, 246, 0.1);
      color: #8B5CF6;
    }
    .kpi-icon-wrap.overdue {
      background: rgba(239, 68, 68, 0.1);
      color: #EF4444;
    }
    .kpi-text-wrap {
      display: flex;
      flex-direction: column;
    }
    .kpi-box .kpi-num {
      font-size: 22px;
      font-weight: 800;
      color: var(--text-1);
      line-height: 1.1;
    }
    .kpi-box .kpi-label {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-3);
      margin-top: 1px;
    }
    .kpi-box.completed .kpi-num { color: var(--green-500); }
    .kpi-box.in-progress .kpi-num { color: var(--amber-500); }
    .kpi-box.overdue {
      background: rgba(239, 68, 68, 0.08);
      border-color: rgba(239, 68, 68, 0.2);
    }
    .kpi-box.overdue .kpi-num { color: var(--red-500); }

    .ci360-linear-progress-wrap {
      width: 100%;
      height: 4px;
      background: var(--border-xs);
      border-radius: var(--r-full);
      overflow: hidden;
      margin-top: 10px;
    }
    .ci360-linear-bar {
      height: 100%;
      background: linear-gradient(90deg, #0070F3, #10B981);
      border-radius: var(--r-full);
      transition: width 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    /* Today Focus Section */
    .ci360-today-focus-section {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .ci360-focus-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .ci360-focus-title-wrap {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .ci360-focus-title {
      font-size: 19px;
      font-weight: 800;
      color: var(--text-1);
      margin: 0;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .ci360-focus-title::before {
      content: '';
      width: 3.5px;
      height: 18px;
      border-radius: 2px;
      background: #0070F3;
      display: inline-block;
    }
    .ci360-task-count-badge {
      font-size: 11px;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: var(--r-full);
      background: rgba(0, 112, 243, 0.1);
      color: #0070F3;
    }
    [data-theme="dark"] .ci360-task-count-badge {
      background: rgba(0, 112, 243, 0.2);
      color: #38BDF8;
    }

    .ci360-focus-controls {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }
    .ci360-filter-pills {
      display: inline-flex !important;
      align-items: center !important;
      gap: 6px !important;
      background: transparent !important;
      border: none !important;
      padding: 0 !important;
      box-shadow: none !important;
    }
    .filter-pill {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      padding: 6px 14px !important;
      border-radius: 999px !important;
      font-size: 13px !important;
      font-weight: 600 !important;
      color: var(--text-3, #64748B) !important;
      cursor: pointer !important;
      transition: all var(--t-fast) !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      line-height: 1.2 !important;
    }
    [data-theme="dark"] .filter-pill {
      background: transparent !important;
      border: none !important;
      color: #8EA4C8 !important;
    }
    .filter-pill:hover {
      color: var(--text-1, #0F172A) !important;
      background: rgba(0, 0, 0, 0.04) !important;
    }
    [data-theme="dark"] .filter-pill:hover {
      color: #F8FAFC !important;
      background: rgba(255, 255, 255, 0.06) !important;
    }
    .filter-pill.active {
      background: #0070F3 !important;
      color: #FFFFFF !important;
      font-weight: 700 !important;
      box-shadow: 0 2px 8px rgba(0, 112, 243, 0.35) !important;
    }
    [data-theme="dark"] .filter-pill.active {
      background: #0070F3 !important;
      color: #FFFFFF !important;
      box-shadow: 0 0 16px rgba(0, 112, 243, 0.45) !important;
    }
    .filter-pill.overdue.active {
      background: rgba(239, 68, 68, 0.15) !important;
      color: #EF4444 !important;
    }

    .ci360-search-box {
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--bg-card);
      border: 1px solid var(--border-sm);
      border-radius: var(--r-md);
      padding: 6px 12px;
      min-width: 180px;
      position: relative;
    }
    .ci360-search-box input {
      border: none;
      background: transparent;
      font-size: 12.5px;
      color: var(--text-1);
      outline: none;
      width: 100%;
    }
    .clear-search-btn {
      background: transparent;
      border: none;
      font-size: 14px;
      color: var(--text-4);
      cursor: pointer;
      line-height: 1;
    }

    /* Quick-Add Bar */
    .ci360-quick-add-bar {
      display: flex;
      align-items: center;
      gap: 10px;
      background: var(--bg-card);
      border: 1px solid var(--border-sm);
      border-radius: var(--r-lg);
      padding: 10px 16px;
      box-shadow: var(--shadow-xs);
      flex-wrap: wrap;
      transition: border-color var(--t-fast);
    }
    .ci360-quick-add-bar:focus-within {
      border-color: var(--accent);
      border-style: solid;
    }
    .ci360-quick-add-input-wrap {
      flex: 1;
      min-width: 240px;
    }
    .ci360-quick-input {
      width: 100%;
      border: none;
      background: transparent;
      font-size: 14px;
      color: var(--text-1);
      outline: none;
      font-family: inherit;
    }
    .ci360-quick-input::placeholder {
      color: var(--text-4);
    }
    .ci360-quick-add-meta {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .ci360-quick-select {
      background: var(--bg-app);
      border: 1px solid var(--border-sm);
      border-radius: var(--r-sm);
      padding: 6px 10px;
      font-size: 12px;
      font-weight: 500;
      color: var(--text-2);
      outline: none;
      cursor: pointer;
    }
    .ci360-quick-add-btn {
      background: #0070F3;
      color: #FFFFFF;
      border: none;
      border-radius: var(--r-md);
      padding: 7px 16px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      transition: all var(--t-fast);
      box-shadow: 0 2px 6px rgba(0, 112, 243, 0.3);
    }
    .ci360-quick-add-btn:hover {
      filter: brightness(1.08);
      transform: translateY(-1px);
    }

    /* Task List & Cards */
    .ci360-task-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .ci360-task-card {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      background: var(--bg-card);
      border: 1px solid var(--border-sm);
      border-left: 3.5px solid #0070F3;
      border-radius: 14px;
      padding: 14px 16px;
      box-shadow: var(--shadow-xs);
      transition: all var(--t-fast);
    }
    [data-theme="dark"] .ci360-task-card {
      background: rgba(8, 18, 38, 0.85);
      border-color: rgba(56, 189, 248, 0.16);
      border-left: 3.5px solid #0070F3;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.04);
    }
    .ci360-task-card:hover {
      box-shadow: var(--shadow-sm);
      border-color: var(--border-md);
      transform: translateY(-1px);
    }
    .ci360-task-card.is-completed {
      background: var(--bg-elevated);
      opacity: 0.75;
      border-left-color: var(--green-500);
    }
    .ci360-task-card.is-overdue {
      border-left: 3.5px solid var(--red-500) !important;
    }

    /* Checkbox */
    .ci360-task-check {
      background: transparent;
      border: 2px solid var(--border-md);
      width: 22px;
      height: 22px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      color: transparent;
      transition: all var(--t-fast);
      margin-top: 2px;
      flex-shrink: 0;
    }
    .ci360-task-check:hover {
      border-color: var(--accent);
    }
    .ci360-task-check.checked {
      background: var(--green-500);
      border-color: var(--green-500);
      color: #FFFFFF;
      transform: scale(1.05);
    }
    .ci360-task-check .check-svg {
      stroke: currentColor;
    }

    /* Task Body */
    .ci360-task-body {
      flex: 1;
      min-width: 0;
    }
    .ci360-task-title-row {
      margin-bottom: 4px;
    }
    .ci360-task-title {
      font-size: 14.5px;
      font-weight: 600;
      color: var(--text-1);
      line-height: 1.35;
      word-break: break-word;
    }
    .ci360-task-card.is-completed .ci360-task-title {
      text-decoration: line-through;
      color: var(--text-4);
    }
    .ci360-task-desc {
      font-size: 12.5px;
      color: var(--text-3);
      line-height: 1.4;
      margin-bottom: 8px;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .ci360-task-badges {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    /* Badges */
    .ci360-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 11px;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: var(--r-full);
      line-height: 1.4;
    }
    .ci360-badge .badge-dot {
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: currentColor;
    }
    /* Priority Badges */
    .ci360-badge.pri-urgent { background: rgba(239, 68, 68, 0.12); color: var(--red-600); }
    .ci360-badge.pri-high { background: rgba(245, 158, 11, 0.14); color: var(--amber-600); }
    .ci360-badge.pri-medium { background: rgba(59, 130, 246, 0.12); color: var(--blue-600); }
    .ci360-badge.pri-low { background: rgba(16, 185, 129, 0.12); color: var(--green-600); }

    /* Status Badges */
    .ci360-badge.status-completed { background: rgba(16, 185, 129, 0.12); color: var(--green-600); }
    .ci360-badge.status-in-progress { background: rgba(245, 158, 11, 0.14); color: var(--amber-600); }
    .ci360-badge.status-pending { background: var(--bg-hover); color: var(--text-3); }

    .ci360-badge.category-badge { background: var(--bg-hover); color: var(--text-2); font-weight: 500; }
    .ci360-badge.time-badge { background: var(--bg-hover); color: var(--text-2); font-weight: 500; }
    .ci360-badge.completion-badge {
      background: rgba(37, 99, 235, 0.12);
      color: #2563EB;
      font-weight: 700;
      border: 1px solid rgba(37, 99, 235, 0.25);
    }
    [data-theme="dark"] .ci360-badge.completion-badge {
      background: rgba(59, 130, 246, 0.2);
      color: #93C5FD;
      border-color: rgba(59, 130, 246, 0.35);
    }
    .ci360-badge.creator-badge {
      background: rgba(0, 112, 243, 0.1);
      color: #0070F3;
      font-weight: 600;
      border: 1px solid rgba(0, 112, 243, 0.2);
    }
    [data-theme="dark"] .ci360-badge.creator-badge {
      background: rgba(0, 112, 243, 0.2);
      color: #38BDF8;
      border-color: rgba(56, 189, 248, 0.35);
    }
    .ci360-badge.overdue-badge { background: rgba(239, 68, 68, 0.12); color: var(--red-600); }
    .ci360-badge.personnel-badge { background: #E0F2FE; color: #0070F3; }
    [data-theme="dark"] .ci360-badge.personnel-badge { background: rgba(0, 112, 243, 0.2); color: #38BDF8; }

    .ci360-badge.date-changed-badge {
      background: rgba(245, 158, 11, 0.14);
      color: #D97706;
      font-weight: 700;
      border: 1px solid rgba(245, 158, 11, 0.35);
    }
    [data-theme="dark"] .ci360-badge.date-changed-badge {
      background: rgba(245, 158, 11, 0.22);
      color: #FBBF24;
      border-color: rgba(245, 158, 11, 0.45);
    }

    /* Task Actions */
    .ci360-task-actions {
      display: flex;
      align-items: center;
      gap: 4px;
      opacity: 0.6;
      transition: opacity var(--t-fast);
    }
    .ci360-task-card:hover .ci360-task-actions {
      opacity: 1;
    }
    .task-action-btn {
      background: transparent;
      border: none;
      width: 28px;
      height: 28px;
      border-radius: var(--r-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--text-3);
      transition: all var(--t-fast);
    }
    .task-action-btn:hover {
      background: var(--bg-hover);
      color: var(--text-1);
    }
    .task-action-btn.delete:hover {
      color: var(--red-500);
      background: rgba(239, 68, 68, 0.1);
    }

    /* Empty State */
    .ci360-empty-focus-state {
      text-align: center;
      padding: 48px 24px;
      background: var(--bg-card);
      border: 1px dashed var(--border-sm);
      border-radius: var(--r-xl);
    }
    .ci360-empty-focus-state .empty-icon-wrap {
      font-size: 32px;
      margin-bottom: 12px;
    }
    .ci360-empty-focus-state h3 {
      font-size: 17px;
      font-weight: 700;
      color: var(--text-1);
      margin: 0 0 6px;
    }
    .ci360-empty-focus-state p {
      font-size: 13px;
      color: var(--text-3);
      max-width: 420px;
      margin: 0 auto;
    }

    /* Weekly Grid Layout */
    .ci360-weekly-planner-section {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .ci360-week-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }
    .ci360-week-banner .week-title {
      font-size: 19px;
      font-weight: 700;
      color: var(--text-1);
      margin: 0 0 2px;
    }
    .ci360-week-banner .week-range-text {
      font-size: 13px;
      color: var(--text-3);
    }
    .ci360-week-banner .week-controls {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .ci360-week-grid.modern-grid {
      display: grid !important;
      grid-template-columns: repeat(4, 1fr) !important;
      gap: 16px !important;
      align-items: stretch !important;
    }
    @media (max-width: 1200px) {
      .ci360-week-grid.modern-grid {
        grid-template-columns: repeat(2, 1fr) !important;
      }
    }
    @media (max-width: 640px) {
      .ci360-week-grid.modern-grid {
        grid-template-columns: 1fr !important;
      }
    }

    .ci360-weekly-day-card {
      background: var(--bg-card, #ffffff);
      border: 1px solid var(--border-sm, #e2e8f0);
      border-radius: 20px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      min-height: 270px;
      transition: all 0.2s ease;
    }
    [data-theme="dark"] .ci360-weekly-day-card {
      background: #111827;
      border-color: #1f2937;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
    }
    .ci360-weekly-day-card:hover {
      box-shadow: 0 8px 26px rgba(0, 0, 0, 0.06);
      border-color: var(--border-md, #cbd5e1);
    }

    /* Header */
    .weekly-day-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 16px 14px 16px;
      border-bottom: 1px solid rgba(0, 0, 0, 0.04);
      background: transparent;
    }
    [data-theme="dark"] .weekly-day-header {
      border-bottom-color: rgba(255, 255, 255, 0.05);
    }
    .weekly-day-header.today-banner {
      background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #9333ea 100%) !important;
      color: #ffffff !important;
      border-bottom: none !important;
    }

    /* Date Badge Box */
    .day-badge-box {
      width: 44px;
      height: 48px;
      border-radius: 12px;
      background: #eff2fe;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    [data-theme="dark"] .day-badge-box {
      background: #1e293b;
    }
    .weekly-day-header.today-banner .day-badge-box {
      background: rgba(0, 0, 0, 0.28) !important;
    }
    .day-badge-name {
      font-size: 11px;
      font-weight: 700;
      color: #4f46e5;
      line-height: 1;
      margin-bottom: 2px;
    }
    .weekly-day-header.today-banner .day-badge-name {
      color: rgba(255, 255, 255, 0.9) !important;
    }
    .day-badge-num {
      font-size: 17px;
      font-weight: 800;
      color: #1e293b;
      line-height: 1;
    }
    [data-theme="dark"] .day-badge-num {
      color: #f8fafc;
    }
    .weekly-day-header.today-banner .day-badge-num {
      color: #ffffff !important;
    }

    /* Day Title & Progress Row */
    .day-header-meta {
      flex: 1;
      min-width: 0;
    }
    .day-full-name {
      font-size: 13.5px;
      font-weight: 700;
      color: var(--text-1, #0f172a);
      margin-bottom: 4px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    [data-theme="dark"] .day-full-name {
      color: #f8fafc;
    }
    .weekly-day-header.today-banner .day-full-name {
      color: #ffffff !important;
    }
    .day-header-stats-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .day-done-label {
      font-size: 11.5px;
      color: var(--text-3, #64748b);
      font-weight: 500;
    }
    .weekly-day-header.today-banner .day-done-label {
      color: rgba(255, 255, 255, 0.85) !important;
    }
    .day-progress-track {
      height: 4px;
      background: #e2e8f0;
      border-radius: 999px;
      overflow: hidden;
      width: 90px;
      max-width: 100%;
    }
    [data-theme="dark"] .day-progress-track {
      background: #334155;
    }
    .weekly-day-header.today-banner .day-progress-track {
      background: rgba(255, 255, 255, 0.3) !important;
    }
    .day-progress-bar {
      height: 100%;
      background: #4f46e5;
      border-radius: 999px;
      transition: width 0.3s ease;
    }
    .weekly-day-header.today-banner .day-progress-bar {
      background: #ffffff !important;
      box-shadow: 0 0 8px rgba(255, 255, 255, 0.6);
    }

    /* Action Clipboard Button */
    .day-action-clipboard-btn {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      color: #4f46e5;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: all 0.15s ease;
    }
    [data-theme="dark"] .day-action-clipboard-btn {
      background: #1e293b;
      border-color: #334155;
      color: #818cf8;
    }
    .day-action-clipboard-btn:hover {
      background: #eff2fe;
      border-color: #c7d2fe;
      transform: scale(1.05);
    }
    .weekly-day-header.today-banner .day-action-clipboard-btn {
      background: rgba(255, 255, 255, 0.2) !important;
      border-color: rgba(255, 255, 255, 0.3) !important;
      color: #ffffff !important;
    }
    .weekly-day-header.today-banner .day-action-clipboard-btn:hover {
      background: rgba(255, 255, 255, 0.3) !important;
    }

    /* Day Tasks List */
    .weekly-day-tasks {
      padding: 12px 14px 14px 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
      flex: 1;
      overflow-y: auto;
      max-height: 360px;
    }
    .weekly-empty-state {
      padding: 24px 0;
      text-align: center;
      font-size: 12px;
      color: var(--text-4, #94a3b8);
    }
    .weekly-task-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 2px 0;
      font-size: 13px;
    }
    .weekly-check-btn {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 2px solid #cbd5e1;
      background: transparent;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      padding: 0;
      transition: all 0.15s ease;
    }
    [data-theme="dark"] .weekly-check-btn {
      border-color: #475569;
    }
    .weekly-check-btn.checked {
      background: #22c55e !important;
      border-color: #22c55e !important;
      color: #ffffff !important;
    }
    .weekly-check-btn:hover:not(.checked) {
      border-color: #4f46e5;
    }
    .weekly-task-title {
      flex: 1;
      min-width: 0;
      font-weight: 500;
      color: var(--text-1, #0f172a);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
    }
    [data-theme="dark"] .weekly-task-title {
      color: #e2e8f0;
    }
    .weekly-task-title.strike {
      text-decoration: line-through;
      color: var(--text-4, #94a3b8);
      opacity: 0.65;
    }
    .weekly-pri-badge {
      font-size: 10.5px;
      font-weight: 700;
      border-radius: 5px;
      padding: 1.5px 7px;
      flex-shrink: 0;
    }
    .weekly-pri-badge.pri-medium {
      background: #eff6ff;
      color: #2563eb;
      border: 1px solid #dbeafe;
    }
    .weekly-pri-badge.pri-urgent,
    .weekly-pri-badge.pri-high {
      background: #fef2f2;
      color: #ef4444;
      border: 1px solid #fee2e2;
    }
    .weekly-pri-badge.pri-low {
      background: #f0fdf4;
      color: #16a34a;
      border: 1px solid #dcfce7;
    }
    [data-theme="dark"] .weekly-pri-badge.pri-medium {
      background: rgba(37, 99, 235, 0.15);
      color: #60a5fa;
      border-color: rgba(37, 99, 235, 0.3);
    }
    [data-theme="dark"] .weekly-pri-badge.pri-urgent,
    [data-theme="dark"] .weekly-pri-badge.pri-high {
      background: rgba(239, 68, 68, 0.15);
      color: #f87171;
      border-color: rgba(239, 68, 68, 0.3);
    }
    [data-theme="dark"] .weekly-pri-badge.pri-low {
      background: rgba(22, 163, 74, 0.15);
      color: #4ade80;
      border-color: rgba(22, 163, 74, 0.3);
    }

    /* 8th Card: Week at a Glance */
    .week-glance-card {
      background: linear-gradient(180deg, rgba(238, 242, 255, 0.6) 0%, rgba(255, 255, 255, 1) 40%) !important;
      padding: 18px 16px !important;
    }
    [data-theme="dark"] .week-glance-card {
      background: linear-gradient(180deg, rgba(30, 27, 75, 0.3) 0%, #111827 40%) !important;
    }
    .glance-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 16px;
    }
    .glance-icon {
      font-size: 18px;
    }
    .glance-title {
      font-size: 14.5px;
      font-weight: 700;
      color: var(--text-1, #0f172a);
      margin: 0;
    }
    [data-theme="dark"] .glance-title {
      color: #f8fafc;
    }
    .glance-metrics-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
      margin-bottom: 18px;
    }
    .glance-metric-item {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    [data-theme="dark"] .glance-metric-item {
      background: #1e293b;
      border-color: #334155;
    }
    .glance-m-icon {
      font-size: 16px;
      width: 30px;
      height: 30px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #eff2fe;
      flex-shrink: 0;
    }
    .glance-m-data {
      display: flex;
      flex-direction: column;
    }
    .glance-m-val {
      font-size: 17px;
      font-weight: 800;
      color: var(--text-1, #0f172a);
      line-height: 1.1;
    }
    [data-theme="dark"] .glance-m-val {
      color: #f8fafc;
    }
    .glance-m-lbl {
      font-size: 11px;
      color: var(--text-3, #64748b);
      font-weight: 500;
    }
    .glance-footer {
      margin-top: auto;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .glance-progress-track {
      height: 6px;
      background: #e2e8f0;
      border-radius: 999px;
      overflow: hidden;
    }
    [data-theme="dark"] .glance-progress-track {
      background: #334155;
    }
    .glance-progress-bar {
      height: 100%;
      background: #4f46e5;
      border-radius: 999px;
      transition: width 0.3s ease;
    }
    .glance-progress-caption {
      font-size: 11.5px;
      color: var(--text-3, #64748b);
      font-weight: 600;
      text-align: center;
    }
    .mini-title {
      font-size: 11.5px;
      font-weight: 600;
      color: var(--text-1);
      line-height: 1.25;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .mini-meta {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 3px;
    }
    .mini-pri {
      font-size: 9.5px;
      font-weight: 700;
      padding: 1px 4px;
      border-radius: 3px;
    }
    .mini-pri.pri-urgent { background: rgba(239, 68, 68, 0.15); color: var(--red-600); }
    .mini-pri.pri-high { background: rgba(245, 158, 11, 0.18); color: var(--amber-600); }
    .mini-pri.pri-medium { background: rgba(59, 130, 246, 0.15); color: var(--blue-600); }
    .mini-pri.pri-low { background: rgba(16, 185, 129, 0.15); color: var(--green-600); }
    .mini-time {
      font-size: 9.5px;
      color: var(--text-3);
    }
    .day-col-add-btn {
      margin-top: 8px;
      background: transparent;
      border: 1px dashed var(--border-sm);
      border-radius: var(--r-sm);
      padding: 6px;
      font-size: 11px;
      font-weight: 600;
      color: var(--text-3);
      cursor: pointer;
      transition: all var(--t-fast);
      width: 100%;
    }
    .day-col-add-btn:hover {
      background: var(--bg-hover);
      color: var(--accent);
      border-color: var(--accent);
    }

    /* Report Section */
    .ci360-report-banner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }
    .ci360-report-kpis {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 14px;
    }

    /* Modal Styling */
    .ci360-planner-modal {
      width: 100%;
      max-width: 580px;
      background: var(--bg-card);
      border-radius: var(--r-xl);
      padding: 24px;
      box-shadow: var(--shadow-xl);
      color: var(--text-1);
    }
    .ci360-modal-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 18px;
    }
    .ci360-modal-header h3 {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-1);
      margin: 0;
    }
    .ci360-modal-close {
      background: transparent;
      border: none;
      font-size: 24px;
      color: var(--text-4);
      cursor: pointer;
      line-height: 1;
      padding: 0 4px;
    }
    .ci360-modal-close:hover {
      color: var(--text-1);
    }
    .ci360-modal-form {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .form-row {
      display: flex;
      gap: 12px;
    }
    @media (max-width: 600px) {
      .form-row { flex-direction: column; }
    }
    .flex-1 { flex: 1; }
    .form-group label {
      display: block;
      font-size: 12px;
      font-weight: 600;
      color: var(--text-2);
      margin-bottom: 4px;
    }
    .form-group label.required::after {
      content: ' *';
      color: var(--red-500);
    }
    .ci360-modal-footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 10px;
      padding-top: 14px;
      border-top: 1px solid var(--border-xs);
    }

    /* Dropzone & Import Preview */
    .ci360-dropzone {
      border: 2px dashed var(--border-md);
      border-radius: var(--r-lg);
      padding: 24px;
      text-align: center;
      cursor: pointer;
      background: var(--bg-app);
      transition: all var(--t-fast);
    }
    .ci360-dropzone:hover, .ci360-dropzone.dragover {
      border-color: var(--accent);
      background: var(--brand-50);
    }
    [data-theme="dark"] .ci360-dropzone:hover, [data-theme="dark"] .ci360-dropzone.dragover {
      background: rgba(0, 112, 243, 0.15);
    }
    .ci360-dropzone .drop-icon {
      font-size: 28px;
      margin-bottom: 6px;
    }
    .ci360-dropzone .drop-text {
      font-size: 13px;
      color: var(--text-2);
    }
    .ci360-dropzone .drop-sub {
      font-size: 11px;
      color: var(--text-4);
      margin-top: 2px;
    }

    .ci360-import-preview-wrap {
      border: 1px solid var(--border-sm);
      border-radius: var(--r-md);
      background: var(--bg-app);
      overflow: hidden;
    }
    .ci360-import-preview-wrap .preview-header {
      padding: 8px 12px;
      background: var(--bg-hover);
      border-bottom: 1px solid var(--border-xs);
      font-size: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .ci360-import-preview-wrap .preview-list {
      max-height: 180px;
      overflow-y: auto;
      padding: 6px 12px;
    }
    .preview-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 4px 0;
      font-size: 12px;
      border-bottom: 1px solid var(--border-xs);
    }
    .preview-item.is-duplicate {
      opacity: 0.6;
    }
    .preview-index {
      color: var(--text-4);
      font-size: 11px;
      width: 20px;
    }
    .preview-title {
      flex: 1;
      color: var(--text-1);
    }

    /* Compact Density */
    .ci360-planner-wrap.is-compact .ci360-task-card {
      padding: 8px 12px;
      gap: 10px;
    }
    .ci360-planner-wrap.is-compact .ci360-task-title {
      font-size: 13.5px;
    }
    .ci360-planner-wrap.is-compact .ci360-progress-summary-card {
      padding: 12px 18px;
    }
    .ci360-planner-wrap.is-compact .kpi-box {
      padding: 6px 12px;
      min-width: 80px;
    }

    /* Past Date Banner */
    .ci360-past-date-banner {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 14px 18px;
      border-radius: var(--r-lg);
      background: rgba(245, 158, 11, 0.08);
      border: 1px solid rgba(245, 158, 11, 0.25);
      margin-bottom: 8px;
    }
    .past-banner-icon {
      font-size: 22px;
      flex-shrink: 0;
    }
    .past-banner-body {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .past-banner-title {
      font-size: 13.5px;
      font-weight: 700;
      color: var(--text-1);
    }
    .past-banner-desc {
      font-size: 12.5px;
      color: var(--text-3);
      line-height: 1.4;
    }
    .day-col-locked-note {
      text-align: center;
      padding: 6px;
      font-size: 11px;
      font-weight: 600;
      color: var(--text-4);
      background: var(--bg-hover);
      border-radius: var(--r-sm);
      margin-top: 8px;
    }
    .ci360-btn-primary.is-locked-past {
      opacity: 0.75;
      background: var(--text-4);
      cursor: not-allowed;
    }

    /* Admin Employee Grouping & Collapsible Cards */
    .ci360-emp-groups-container {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .ci360-emp-group-card {
      background: var(--bg-card);
      border: 1px solid var(--border-sm);
      border-radius: var(--r-lg);
      overflow: hidden;
      box-shadow: var(--shadow-xs);
      transition: all var(--t-fast);
    }
    .ci360-emp-group-card:hover {
      border-color: var(--border-md);
    }
    .ci360-emp-group-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 12px 18px;
      background: var(--bg-elevated);
      cursor: pointer;
      user-select: none;
      transition: background var(--t-fast);
    }
    .ci360-emp-group-header:hover {
      background: var(--bg-hover);
    }
    .emp-group-left {
      display: flex;
      align-items: center;
      gap: 10px;
      flex: 1;
      min-width: 0;
    }
    .emp-collapse-icon {
      font-size: 11px;
      color: var(--text-3);
      width: 14px;
      text-align: center;
      transition: transform var(--t-fast);
    }
    .emp-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(0, 112, 243, 0.15);
      color: #0070F3;
      font-weight: 800;
      font-size: 13px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .emp-info {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .emp-name {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-1);
    }
    .emp-subtitle {
      font-size: 11.5px;
      color: var(--text-3);
    }
    .emp-group-right {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .emp-stat-pill {
      font-size: 11px;
      font-weight: 600;
      padding: 2px 8px;
      border-radius: var(--r-full);
      background: var(--bg-card);
      border: 1px solid var(--border-xs);
      color: var(--text-2);
    }
    .emp-stat-pill.done {
      color: var(--green-600);
      background: rgba(16, 185, 129, 0.1);
      border-color: rgba(16, 185, 129, 0.2);
    }
    .emp-stat-pill.in-prog {
      color: var(--amber-600);
      background: rgba(245, 158, 11, 0.1);
      border-color: rgba(245, 158, 11, 0.2);
    }
    .emp-stat-pill.pending {
      color: var(--text-3);
      background: var(--bg-hover);
    }
    .emp-mini-bar-wrap {
      width: 50px;
      height: 6px;
      border-radius: var(--r-full);
      background: var(--border-xs);
      overflow: hidden;
    }
    .emp-mini-bar-fill {
      height: 100%;
      background: var(--green-500);
      border-radius: var(--r-full);
      transition: width 0.3s ease;
    }
    .ci360-emp-group-body {
      padding: 12px 16px;
      border-top: 1px solid var(--border-xs);
    }

    /* ── COMPREHENSIVE LIGHT THEME ENHANCEMENTS FOR DAILY PLANNER ── */
    [data-theme="light"] .ci360-planner-wrap,
    html:not([data-theme="dark"]) .ci360-planner-wrap {
      color: #0F172A;
    }
    [data-theme="light"] .ci360-planner-heading,
    html:not([data-theme="dark"]) .ci360-planner-heading {
      color: #0F172A;
    }
    [data-theme="light"] .ci360-planner-subheading,
    html:not([data-theme="dark"]) .ci360-planner-subheading {
      color: #64748B;
    }
    [data-theme="light"] .ci360-view-switcher,
    html:not([data-theme="dark"]) .ci360-view-switcher {
      background: #FFFFFF;
      border-color: #E2E8F0;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }
    [data-theme="light"] .ci360-switch-btn,
    html:not([data-theme="dark"]) .ci360-switch-btn {
      color: #64748B;
    }
    [data-theme="light"] .ci360-switch-btn:hover,
    html:not([data-theme="dark"]) .ci360-switch-btn:hover {
      background: #F1F5F9;
      color: #0F172A;
    }
    [data-theme="light"] .ci360-switch-btn.active,
    html:not([data-theme="dark"]) .ci360-switch-btn.active {
      background: #0070F3;
      color: #FFFFFF;
    }
    [data-theme="light"] .ci360-btn-secondary,
    html:not([data-theme="dark"]) .ci360-btn-secondary {
      background: #FFFFFF;
      color: #334155;
      border-color: #CBD5E1;
      box-shadow: 0 1px 2px rgba(0,0,0,0.04);
    }
    [data-theme="light"] .ci360-btn-secondary:hover,
    html:not([data-theme="dark"]) .ci360-btn-secondary:hover {
      background: #F8FAFC;
      color: #0F172A;
      border-color: #94A3B8;
    }
    [data-theme="light"] .ci360-dropdown-menu,
    html:not([data-theme="dark"]) .ci360-dropdown-menu {
      background: #FFFFFF;
      border-color: #E2E8F0;
      box-shadow: 0 10px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1);
    }
    [data-theme="light"] .ci360-menu-item,
    html:not([data-theme="dark"]) .ci360-menu-item {
      color: #0F172A;
    }
    [data-theme="light"] .ci360-menu-item:hover,
    html:not([data-theme="dark"]) .ci360-menu-item:hover {
      background: #F1F5F9;
    }
    [data-theme="light"] .ci360-menu-item .meta small,
    html:not([data-theme="dark"]) .ci360-menu-item .meta small {
      color: #64748B;
    }
    [data-theme="light"] .ci360-planner-nav-strip,
    html:not([data-theme="dark"]) .ci360-planner-nav-strip {
      background: #FFFFFF;
      border-color: #E2E8F0;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }
    [data-theme="light"] .ci360-nav-arrow,
    html:not([data-theme="dark"]) .ci360-nav-arrow {
      background: #FFFFFF;
      border-color: #CBD5E1;
      color: #334155;
    }
    [data-theme="light"] .ci360-date-picker-badge,
    html:not([data-theme="dark"]) .ci360-date-picker-badge {
      background: #F8FAFC;
      border-color: #CBD5E1;
    }
    [data-theme="light"] .ci360-date-picker-badge .date-text,
    html:not([data-theme="dark"]) .ci360-date-picker-badge .date-text {
      color: #0F172A;
    }
    [data-theme="light"] .ci360-today-btn,
    html:not([data-theme="dark"]) .ci360-today-btn {
      background: #FFFFFF;
      border-color: #CBD5E1;
      color: #475569;
    }
    [data-theme="light"] .ci360-today-btn.is-current,
    html:not([data-theme="dark"]) .ci360-today-btn.is-current {
      background: #E0F2FE;
      color: #0070F3;
      border-color: #BAE6FD;
    }
    [data-theme="light"] .ci360-select-inline,
    html:not([data-theme="dark"]) .ci360-select-inline {
      background: #FFFFFF;
      border-color: #CBD5E1;
      color: #0F172A;
    }
    [data-theme="light"] .ci360-progress-summary-card,
    html:not([data-theme="dark"]) .ci360-progress-summary-card {
      background: #FFFFFF;
      border-color: #E2E8F0;
      box-shadow: 0 1px 4px rgba(0,0,0,0.05);
    }
    [data-theme="light"] .kpi-box,
    html:not([data-theme="dark"]) .kpi-box {
      background: #F8FAFC;
      border-color: #E2E8F0;
    }
    [data-theme="light"] .kpi-box .kpi-num,
    html:not([data-theme="dark"]) .kpi-box .kpi-num {
      color: #0F172A;
    }
    [data-theme="light"] .kpi-box .kpi-label,
    html:not([data-theme="dark"]) .kpi-box .kpi-label {
      color: #64748B;
    }
    [data-theme="light"] .ring-num,
    html:not([data-theme="dark"]) .ring-num {
      color: #0F172A;
    }
    [data-theme="light"] .ci360-circular-svg .circle-bg,
    html:not([data-theme="dark"]) .ci360-circular-svg .circle-bg {
      stroke: #E2E8F0;
    }
    [data-theme="light"] .ci360-focus-title,
    html:not([data-theme="dark"]) .ci360-focus-title {
      color: #0F172A;
    }
    [data-theme="light"] .ci360-filter-pills,
    html:not([data-theme="dark"]) .ci360-filter-pills {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
    }
    [data-theme="light"] .filter-pill,
    html:not([data-theme="dark"]) .filter-pill {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      color: #64748B !important;
    }
    [data-theme="light"] .filter-pill:hover,
    html:not([data-theme="dark"]) .filter-pill:hover {
      background: rgba(0, 0, 0, 0.04) !important;
      color: #0F172A !important;
    }
    [data-theme="light"] .filter-pill.active,
    html:not([data-theme="dark"]) .filter-pill.active {
      background: #0070F3 !important;
      color: #FFFFFF !important;
      box-shadow: 0 2px 8px rgba(0, 112, 243, 0.35) !important;
    }
    [data-theme="light"] .ci360-search-box,
    html:not([data-theme="dark"]) .ci360-search-box {
      background: #FFFFFF;
      border-color: #CBD5E1;
    }
    [data-theme="light"] .ci360-search-box input,
    html:not([data-theme="dark"]) .ci360-search-box input {
      color: #0F172A;
    }
    [data-theme="light"] .ci360-search-box input::placeholder,
    html:not([data-theme="dark"]) .ci360-search-box input::placeholder {
      color: #94A3B8;
    }
    [data-theme="light"] .ci360-quick-add-bar,
    html:not([data-theme="dark"]) .ci360-quick-add-bar {
      background: #FFFFFF;
      border: 1px solid #E2E8F0;
      box-shadow: 0 1px 3px rgba(0,0,0,0.03);
    }
    [data-theme="light"] .ci360-quick-input,
    html:not([data-theme="dark"]) .ci360-quick-input {
      color: #0F172A;
    }
    [data-theme="light"] .ci360-quick-input::placeholder,
    html:not([data-theme="dark"]) .ci360-quick-input::placeholder {
      color: #94A3B8;
    }
    [data-theme="light"] .ci360-quick-select,
    html:not([data-theme="dark"]) .ci360-quick-select {
      background: #F8FAFC;
      border-color: #CBD5E1;
      color: #334155;
    }
    [data-theme="light"] .ci360-task-card,
    html:not([data-theme="dark"]) .ci360-task-card {
      background: #FFFFFF;
      border-color: #E2E8F0;
      border-left: 3.5px solid #0070F3;
      box-shadow: 0 1px 3px rgba(0,0,0,0.04);
    }
    [data-theme="light"] .ci360-task-card:hover,
    html:not([data-theme="dark"]) .ci360-task-card:hover {
      border-color: #CBD5E1;
      box-shadow: 0 4px 12px rgba(0,0,0,0.06);
    }
    [data-theme="light"] .ci360-task-card.is-completed,
    html:not([data-theme="dark"]) .ci360-task-card.is-completed {
      background: #F8FAFC;
      border-color: #E2E8F0;
    }
    [data-theme="light"] .ci360-task-title,
    html:not([data-theme="dark"]) .ci360-task-title {
      color: #0F172A;
    }
    [data-theme="light"] .ci360-task-desc,
    html:not([data-theme="dark"]) .ci360-task-desc {
      color: #475569;
    }
    [data-theme="light"] .ci360-task-check,
    html:not([data-theme="dark"]) .ci360-task-check {
      border-color: #CBD5E1;
    }
    [data-theme="light"] .task-action-btn,
    html:not([data-theme="dark"]) .task-action-btn {
      color: #64748B;
    }
    [data-theme="light"] .task-action-btn:hover,
    html:not([data-theme="dark"]) .task-action-btn:hover {
      background: #F1F5F9;
      color: #0F172A;
    }
    [data-theme="light"] .ci360-past-date-banner,
    html:not([data-theme="dark"]) .ci360-past-date-banner {
      background: #FFFBEB;
      border-color: #FDE68A;
    }
    [data-theme="light"] .past-banner-title,
    html:not([data-theme="dark"]) .past-banner-title {
      color: #92400E;
    }
    [data-theme="light"] .past-banner-desc,
    html:not([data-theme="dark"]) .past-banner-desc {
      color: #B45309;
    }
    [data-theme="light"] .ci360-emp-group-card,
    html:not([data-theme="dark"]) .ci360-emp-group-card {
      background: #FFFFFF;
      border-color: #E2E8F0;
      box-shadow: 0 1px 3px rgba(0,0,0,0.04);
    }
    [data-theme="light"] .ci360-emp-group-header,
    html:not([data-theme="dark"]) .ci360-emp-group-header {
      background: #F8FAFC;
      border-color: #E2E8F0;
    }
    [data-theme="light"] .ci360-emp-group-header:hover,
    html:not([data-theme="dark"]) .ci360-emp-group-header:hover {
      background: #F1F5F9;
    }
    [data-theme="light"] .emp-avatar,
    html:not([data-theme="dark"]) .emp-avatar {
      background: #E0F2FE;
      color: #0070F3;
      border: 1px solid #BAE6FD;
    }
    [data-theme="light"] .emp-name,
    html:not([data-theme="dark"]) .emp-name {
      color: #0F172A;
    }
    [data-theme="light"] .emp-subtitle,
    html:not([data-theme="dark"]) .emp-subtitle {
      color: #64748B;
    }
    [data-theme="light"] .emp-stat-pill,
    html:not([data-theme="dark"]) .emp-stat-pill {
      background: #FFFFFF;
      border-color: #E2E8F0;
      color: #475569;
    }
    [data-theme="light"] .ci360-day-column,
    html:not([data-theme="dark"]) .ci360-day-column {
      background: #FFFFFF;
      border-color: #E2E8F0;
    }
    [data-theme="light"] .day-col-header .day-name,
    html:not([data-theme="dark"]) .day-col-header .day-name {
      color: #64748B;
    }
    [data-theme="light"] .day-col-header .day-number,
    html:not([data-theme="dark"]) .day-col-header .day-number {
      color: #0F172A;
    }
    [data-theme="light"] .ci360-mini-task-card,
    html:not([data-theme="dark"]) .ci360-mini-task-card {
      background: #F8FAFC;
      border-color: #E2E8F0;
    }
    [data-theme="light"] .ci360-mini-task-card:hover,
    html:not([data-theme="dark"]) .ci360-mini-task-card:hover {
      background: #FFFFFF;
      border-color: #CBD5E1;
    }
    [data-theme="light"] .mini-title,
    html:not([data-theme="dark"]) .mini-title {
      color: #0F172A;
    }
    [data-theme="light"] .day-col-add-btn,
    html:not([data-theme="dark"]) .day-col-add-btn {
      border: 1px dashed #CBD5E1;
      color: #64748B;
    }
    [data-theme="light"] .day-col-add-btn:hover,
    html:not([data-theme="dark"]) .day-col-add-btn:hover {
      border-color: #0070F3;
      color: #0070F3;
      background: #E0F2FE;
    }
    [data-theme="light"] .ci360-planner-modal,
    html:not([data-theme="dark"]) .ci360-planner-modal {
      background: #FFFFFF;
      color: #0F172A;
      border: 1px solid #E2E8F0;
      box-shadow: 0 20px 40px rgba(0,0,0,0.12);
    }
    [data-theme="light"] .ci360-modal-header h3,
    html:not([data-theme="dark"]) .ci360-modal-header h3 {
      color: #0F172A;
    }
    [data-theme="light"] .ci360-modal-form label,
    html:not([data-theme="dark"]) .ci360-modal-form label {
      color: #334155;
    }
    [data-theme="light"] .ci360-modal-form .input,
    html:not([data-theme="dark"]) .ci360-modal-form .input {
      background: #FFFFFF;
      color: #0F172A;
      border: 1px solid #CBD5E1;
    }
    [data-theme="light"] .ci360-badge.creator-badge,
    html:not([data-theme="dark"]) .ci360-badge.creator-badge {
      background: #F5F3FF;
      color: #6D28D9;
      border-color: #DDD6FE;
    }
    [data-theme="light"] .ci360-badge.completion-badge,
    html:not([data-theme="dark"]) .ci360-badge.completion-badge {
      background: #EFF6FF;
      color: #1D4ED8;
      border-color: #BFDBFE;
    }
    [data-theme="light"] .ci360-badge.date-changed-badge,
    html:not([data-theme="dark"]) .ci360-badge.date-changed-badge {
      background: #FFFBEB;
      color: #B45309;
      border-color: #FDE68A;
    }

    /* Task Thumbnails Strip */
    .ci360-task-thumb-strip {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
      align-items: center;
    }
    .ci360-att-thumb-box {
      width: 44px;
      height: 44px;
      border-radius: 6px;
      overflow: hidden;
      border: 1px solid var(--border-sm);
      background: var(--bg-hover);
      cursor: pointer;
      transition: transform 0.15s ease, border-color 0.15s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .ci360-att-thumb-box:hover {
      transform: scale(1.06);
      border-color: var(--accent);
    }
    .ci360-att-thumb-box img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .att-more-count {
      font-size: 11px;
      font-weight: 700;
      color: var(--text-3);
      padding: 4px 6px;
    }

    /* Recent Tasks Modal & Activity Rows */
    .recent-tasks-modal {
      max-width: 860px !important;
      width: 95vw;
    }
    .recent-modal-header-tabs {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }
    .recent-tab-btn {
      background: var(--bg-card);
      border: 1px solid var(--border-sm);
      color: var(--text-2);
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.15s ease;
      white-space: nowrap;
    }
    .recent-tab-btn:hover {
      background: var(--bg-hover);
      color: var(--text-1);
    }
    .recent-tab-btn.active {
      background: var(--accent);
      color: #fff;
      border-color: var(--accent);
    }
    .recent-task-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 14px;
      background: var(--bg-card);
      border: 1px solid var(--border-sm);
      border-radius: var(--r-md);
      margin-bottom: 8px;
      gap: 12px;
      transition: all 0.15s ease;
    }
    .recent-task-row:hover {
      border-color: var(--accent);
      transform: translateY(-1px);
    }
    .task-paste-notice {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      background: rgba(0, 112, 243, 0.08);
      border: 1px dashed rgba(0, 112, 243, 0.3);
      border-radius: 6px;
      font-size: 11.5px;
      color: var(--text-2);
      margin-top: 8px;
    }
    [data-theme="light"] .recent-task-row,
    html:not([data-theme="dark"]) .recent-task-row {
      background: #FFFFFF;
      border-color: #E2E8F0;
      box-shadow: 0 1px 3px rgba(0,0,0,0.05);
    }
    [data-theme="light"] .recent-tab-btn,
    html:not([data-theme="dark"]) .recent-tab-btn {
      background: #F8FAFC;
      border-color: #E2E8F0;
      color: #475569;
    }
    [data-theme="light"] .recent-tab-btn.active,
    html:not([data-theme="dark"]) .recent-tab-btn.active {
      background: #2563EB;
      color: #FFFFFF;
      border-color: #2563EB;
    }

    /* Mobile Responsive Optimizations for Planner */
    @media (max-width: 768px) {
      .ci360-planner-wrap {
        padding: 0 0 60px 0 !important;
        margin: 0 !important;
        width: 100% !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
      }
      .ci360-planner-header {
        flex-direction: column !important;
        align-items: stretch !important;
        padding: 14px !important;
        gap: 12px !important;
        border-radius: 14px !important;
        width: 100% !important;
        box-sizing: border-box !important;
      }
      .ci360-planner-header-left {
        width: 100% !important;
        gap: 10px !important;
      }
      .ci360-planner-hero-icon {
        width: 42px !important;
        height: 42px !important;
        font-size: 20px !important;
      }
      .ci360-planner-header-actions {
        width: 100% !important;
        flex-wrap: wrap !important;
        gap: 8px !important;
      }
      .ci360-view-switcher {
        width: 100% !important;
        display: flex !important;
      }
      .ci360-switch-btn {
        flex: 1 !important;
        justify-content: center !important;
        padding: 7px 8px !important;
        font-size: 12px !important;
      }
      .ci360-today-focus-section {
        padding: 0 !important;
        width: 100% !important;
        box-sizing: border-box !important;
      }
      .ci360-task-item {
        padding: 12px !important;
        gap: 10px !important;
        width: 100% !important;
        box-sizing: border-box !important;
      }
      .ci360-task-badges-row {
        gap: 4px !important;
      }
      .ci360-badge {
        font-size: 10.5px !important;
        padding: 2px 7px !important;
      }
      .recent-tasks-modal {
        width: 96vw !important;
        max-width: 96vw !important;
      }
      .recent-modal-header-tabs {
        width: 100% !important;
        overflow-x: auto !important;
        white-space: nowrap !important;
        scrollbar-width: none !important;
      }
      .recent-task-row {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 8px !important;
      }
    }
  `,document.head.appendChild(n)}function Ja(n){return n!==null?{comment:n,variations:[]}:{variations:[]}}function Qa(n,i,e,p,b){const m={move:n,variations:b};return i&&(m.suffix=i),e&&(m.nag=e),p!==null&&(m.comment=p),m}function Za(...n){const[i,...e]=n;let p=i;for(const b of e)b!==null&&(p.variations=[b,...b.variations],b.variations=[],p=b);return i}function Xa(n,i){if(i.marker&&i.marker.comment){let e=i.root;for(;;){const p=e.variations[0];if(!p){e.comment=i.marker.comment;break}e=p}}return{headers:n,root:i.root,result:(i.marker&&i.marker.result)??void 0}}function ei(n,i){function e(){this.constructor=n}e.prototype=i.prototype,n.prototype=new e}function Lt(n,i,e,p){var b=Error.call(this,n);return Object.setPrototypeOf&&Object.setPrototypeOf(b,Lt.prototype),b.expected=i,b.found=e,b.location=p,b.name="SyntaxError",b}ei(Lt,Error);function ra(n,i,e){return e=e||" ",n.length>i?n:(i-=n.length,e+=e.repeat(i),n+e.slice(0,i))}Lt.prototype.format=function(n){var i="Error: "+this.message;if(this.location){var e=null,p;for(p=0;p<n.length;p++)if(n[p].source===this.location.source){e=n[p].text.split(/\r\n|\n|\r/g);break}var b=this.location.start,m=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(b):b,c=this.location.source+":"+m.line+":"+m.column;if(e){var r=this.location.end,O=ra("",m.line.toString().length," "),Y=e[b.line-1],P=b.line===r.line?r.column:Y.length+1,M=P-b.column||1;i+=`
 --> `+c+`
`+O+` |
`+m.line+" | "+Y+`
`+O+" | "+ra("",b.column-1," ")+ra("",M,"^")}else i+=`
 at `+c}return i};Lt.buildMessage=function(n,i){var e={literal:function(Y){return'"'+b(Y.text)+'"'},class:function(Y){var P=Y.parts.map(function(M){return Array.isArray(M)?m(M[0])+"-"+m(M[1]):m(M)});return"["+(Y.inverted?"^":"")+P.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(Y){return Y.description}};function p(Y){return Y.charCodeAt(0).toString(16).toUpperCase()}function b(Y){return Y.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(P){return"\\x0"+p(P)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(P){return"\\x"+p(P)})}function m(Y){return Y.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(P){return"\\x0"+p(P)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(P){return"\\x"+p(P)})}function c(Y){return e[Y.type](Y)}function r(Y){var P=Y.map(c),M,H;if(P.sort(),P.length>0){for(M=1,H=1;M<P.length;M++)P[M-1]!==P[M]&&(P[H]=P[M],H++);P.length=H}switch(P.length){case 1:return P[0];case 2:return P[0]+" or "+P[1];default:return P.slice(0,-1).join(", ")+", or "+P[P.length-1]}}function O(Y){return Y?'"'+b(Y)+'"':"end of input"}return"Expected "+r(n)+" but "+O(i)+" found."};function ti(n,i){i=i!==void 0?i:{};var e={},p=i.grammarSource,b={pgn:ze},m=ze,c="[",r='"',O="]",Y=".",P="O-O-O",M="O-O",H="0-0-0",f="0-0",te="$",re="{",me="}",xe=";",Be="(",lt=")",it="1-0",ae="0-1",De="1/2-1/2",qe="*",Pe=/^[a-zA-Z]/,St=/^[^"]/,Ge=/^[0-9]/,Xe=/^[.]/,be=/^[a-zA-Z1-8\-=]/,gt=/^[+#]/,Ce=/^[!?]/,ht=/^[^}]/,ut=/^[^\r\n]/,xt=/^[ \t\r\n]/,t=Ee("tag pair"),o=ve("[",!1),x=ve('"',!1),w=ve("]",!1),E=Ee("tag name"),L=Ne([["a","z"],["A","Z"]],!1,!1),j=Ee("tag value"),I=Ne(['"'],!0,!1),B=Ee("move number"),q=Ne([["0","9"]],!1,!1),g=ve(".",!1),R=Ne(["."],!1,!1),v=Ee("standard algebraic notation"),z=ve("O-O-O",!1),W=ve("O-O",!1),T=ve("0-0-0",!1),d=ve("0-0",!1),s=Ne([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),a=Ne(["+","#"],!1,!1),y=Ee("suffix annotation"),F=Ne(["!","?"],!1,!1),N=Ee("NAG"),A=ve("$",!1),J=Ee("brace comment"),X=ve("{",!1),C=Ne(["}"],!0,!1),D=ve("}",!1),G=Ee("rest of line comment"),ne=ve(";",!1),V=Ne(["\r",`
`],!0,!1),oe=Ee("variation"),pe=ve("(",!1),le=ve(")",!1),he=Ee("game termination marker"),Me=ve("1-0",!1),ee=ve("0-1",!1),Ie=ve("1/2-1/2",!1),_e=ve("*",!1),se=Ee("whitespace"),ye=Ne([" ","	","\r",`
`],!1,!1),Se=function($,l){return Xa($,l)},Ve=function($){return Object.fromEntries($)},Ke=function($,l){return[$,l]},fe=function($,l){return{root:$,marker:l}},He=function($,l){return Za(Ja($),...l.flat())},We=function($,l,k,Q,ie){return Qa($,l,k,Q,ie)},je=function($){return $},Te=function($){return $.replace(/[\r\n]+/g," ")},Oe=function($){return $.trim()},_=function($){return $},U=function($,l){return{result:$,comment:l}},h=i.peg$currPos|0,ce=[{line:1,column:1}],de=h,Re=i.peg$maxFailExpected||[],K=i.peg$silentFails|0,we;if(i.startRule){if(!(i.startRule in b))throw new Error(`Can't start parsing from rule "`+i.startRule+'".');m=b[i.startRule]}function ve($,l){return{type:"literal",text:$,ignoreCase:l}}function Ne($,l,k){return{type:"class",parts:$,inverted:l,ignoreCase:k}}function bt(){return{type:"end"}}function Ee($){return{type:"other",description:$}}function Fe($){var l=ce[$],k;if(l)return l;if($>=ce.length)k=ce.length-1;else for(k=$;!ce[--k];);for(l=ce[k],l={line:l.line,column:l.column};k<$;)n.charCodeAt(k)===10?(l.line++,l.column=1):l.column++,k++;return ce[$]=l,l}function Ae($,l,k){var Q=Fe($),ie=Fe(l),ke={source:p,start:{offset:$,line:Q.line,column:Q.column},end:{offset:l,line:ie.line,column:ie.column}};return ke}function Z($){h<de||(h>de&&(de=h,Re=[]),Re.push($))}function Ye($,l,k){return new Lt(Lt.buildMessage($,l),$,l,k)}function ze(){var $,l,k;return $=h,l=tt(),k=ta(),$=Se(l,k),$}function tt(){var $,l,k;for($=h,l=[],k=vt();k!==e;)l.push(k),k=vt();return k=nt(),$=Ve(l),$}function vt(){var $,l,k,Q,ie,ke,ct;return K++,$=h,nt(),n.charCodeAt(h)===91?(l=c,h++):(l=e,K===0&&Z(o)),l!==e?(nt(),k=Gt(),k!==e?(nt(),n.charCodeAt(h)===34?(Q=r,h++):(Q=e,K===0&&Z(x)),Q!==e?(ie=Wt(),n.charCodeAt(h)===34?(ke=r,h++):(ke=e,K===0&&Z(x)),ke!==e?(nt(),n.charCodeAt(h)===93?(ct=O,h++):(ct=e,K===0&&Z(w)),ct!==e?$=Ke(k,ie):(h=$,$=e)):(h=$,$=e)):(h=$,$=e)):(h=$,$=e)):(h=$,$=e),K--,$===e&&K===0&&Z(t),$}function Gt(){var $,l,k;if(K++,$=h,l=[],k=n.charAt(h),Pe.test(k)?h++:(k=e,K===0&&Z(L)),k!==e)for(;k!==e;)l.push(k),k=n.charAt(h),Pe.test(k)?h++:(k=e,K===0&&Z(L));else l=e;return l!==e?$=n.substring($,h):$=l,K--,$===e&&(l=e,K===0&&Z(E)),$}function Wt(){var $,l,k;for(K++,$=h,l=[],k=n.charAt(h),St.test(k)?h++:(k=e,K===0&&Z(I));k!==e;)l.push(k),k=n.charAt(h),St.test(k)?h++:(k=e,K===0&&Z(I));return $=n.substring($,h),K--,l=e,K===0&&Z(j),$}function ta(){var $,l,k;return $=h,l=It(),nt(),k=Pt(),k===e&&(k=null),nt(),$=fe(l,k),$}function It(){var $,l,k,Q;for($=h,l=kt(),l===e&&(l=null),k=[],Q=Bt();Q!==e;)k.push(Q),Q=Bt();return $=He(l,k),$}function Bt(){var $,l,k,Q,ie,ke,ct,ft;if($=h,nt(),Vt(),nt(),l=aa(),l!==e){for(k=ia(),k===e&&(k=null),Q=[],ie=qt();ie!==e;)Q.push(ie),ie=qt();for(ie=nt(),ke=kt(),ke===e&&(ke=null),ct=[],ft=wt();ft!==e;)ct.push(ft),ft=wt();$=We(l,k,Q,ke,ct)}else h=$,$=e;return $}function Vt(){var $,l,k,Q,ie,ke;for(K++,$=h,l=[],k=n.charAt(h),Ge.test(k)?h++:(k=e,K===0&&Z(q));k!==e;)l.push(k),k=n.charAt(h),Ge.test(k)?h++:(k=e,K===0&&Z(q));if(n.charCodeAt(h)===46?(k=Y,h++):(k=e,K===0&&Z(g)),k!==e){for(Q=nt(),ie=[],ke=n.charAt(h),Xe.test(ke)?h++:(ke=e,K===0&&Z(R));ke!==e;)ie.push(ke),ke=n.charAt(h),Xe.test(ke)?h++:(ke=e,K===0&&Z(R));l=[l,k,Q,ie],$=l}else h=$,$=e;return K--,$===e&&(l=e,K===0&&Z(B)),$}function aa(){var $,l,k,Q,ie,ke;if(K++,$=h,l=h,n.substr(h,5)===P?(k=P,h+=5):(k=e,K===0&&Z(z)),k===e&&(n.substr(h,3)===M?(k=M,h+=3):(k=e,K===0&&Z(W)),k===e&&(n.substr(h,5)===H?(k=H,h+=5):(k=e,K===0&&Z(T)),k===e&&(n.substr(h,3)===f?(k=f,h+=3):(k=e,K===0&&Z(d)),k===e))))if(k=h,Q=n.charAt(h),Pe.test(Q)?h++:(Q=e,K===0&&Z(L)),Q!==e){if(ie=[],ke=n.charAt(h),be.test(ke)?h++:(ke=e,K===0&&Z(s)),ke!==e)for(;ke!==e;)ie.push(ke),ke=n.charAt(h),be.test(ke)?h++:(ke=e,K===0&&Z(s));else ie=e;ie!==e?(Q=[Q,ie],k=Q):(h=k,k=e)}else h=k,k=e;return k!==e?(Q=n.charAt(h),gt.test(Q)?h++:(Q=e,K===0&&Z(a)),Q===e&&(Q=null),k=[k,Q],l=k):(h=l,l=e),l!==e?$=n.substring($,h):$=l,K--,$===e&&(l=e,K===0&&Z(v)),$}function ia(){var $,l,k;for(K++,$=h,l=[],k=n.charAt(h),Ce.test(k)?h++:(k=e,K===0&&Z(F));k!==e;)l.push(k),l.length>=2?k=e:(k=n.charAt(h),Ce.test(k)?h++:(k=e,K===0&&Z(F)));return l.length<1?(h=$,$=e):$=l,K--,$===e&&(l=e,K===0&&Z(y)),$}function qt(){var $,l,k,Q,ie;if(K++,$=h,nt(),n.charCodeAt(h)===36?(l=te,h++):(l=e,K===0&&Z(A)),l!==e){if(k=h,Q=[],ie=n.charAt(h),Ge.test(ie)?h++:(ie=e,K===0&&Z(q)),ie!==e)for(;ie!==e;)Q.push(ie),ie=n.charAt(h),Ge.test(ie)?h++:(ie=e,K===0&&Z(q));else Q=e;Q!==e?k=n.substring(k,h):k=Q,k!==e?$=je(k):(h=$,$=e)}else h=$,$=e;return K--,$===e&&K===0&&Z(N),$}function kt(){var $;return $=na(),$===e&&($=mt()),$}function na(){var $,l,k,Q,ie;if(K++,$=h,n.charCodeAt(h)===123?(l=re,h++):(l=e,K===0&&Z(X)),l!==e){for(k=h,Q=[],ie=n.charAt(h),ht.test(ie)?h++:(ie=e,K===0&&Z(C));ie!==e;)Q.push(ie),ie=n.charAt(h),ht.test(ie)?h++:(ie=e,K===0&&Z(C));k=n.substring(k,h),n.charCodeAt(h)===125?(Q=me,h++):(Q=e,K===0&&Z(D)),Q!==e?$=Te(k):(h=$,$=e)}else h=$,$=e;return K--,$===e&&(l=e,K===0&&Z(J)),$}function mt(){var $,l,k,Q,ie;if(K++,$=h,n.charCodeAt(h)===59?(l=xe,h++):(l=e,K===0&&Z(ne)),l!==e){for(k=h,Q=[],ie=n.charAt(h),ut.test(ie)?h++:(ie=e,K===0&&Z(V));ie!==e;)Q.push(ie),ie=n.charAt(h),ut.test(ie)?h++:(ie=e,K===0&&Z(V));k=n.substring(k,h),$=Oe(k)}else h=$,$=e;return K--,$===e&&(l=e,K===0&&Z(G)),$}function wt(){var $,l,k,Q;return K++,$=h,nt(),n.charCodeAt(h)===40?(l=Be,h++):(l=e,K===0&&Z(pe)),l!==e?(k=It(),k!==e?(nt(),n.charCodeAt(h)===41?(Q=lt,h++):(Q=e,K===0&&Z(le)),Q!==e?$=_(k):(h=$,$=e)):(h=$,$=e)):(h=$,$=e),K--,$===e&&K===0&&Z(oe),$}function Pt(){var $,l,k;return K++,$=h,n.substr(h,3)===it?(l=it,h+=3):(l=e,K===0&&Z(Me)),l===e&&(n.substr(h,3)===ae?(l=ae,h+=3):(l=e,K===0&&Z(ee)),l===e&&(n.substr(h,7)===De?(l=De,h+=7):(l=e,K===0&&Z(Ie)),l===e&&(n.charCodeAt(h)===42?(l=qe,h++):(l=e,K===0&&Z(_e))))),l!==e?(nt(),k=kt(),k===e&&(k=null),$=U(l,k)):(h=$,$=e),K--,$===e&&(l=e,K===0&&Z(he)),$}function nt(){var $,l;for(K++,$=[],l=n.charAt(h),xt.test(l)?h++:(l=e,K===0&&Z(ye));l!==e;)$.push(l),l=n.charAt(h),xt.test(l)?h++:(l=e,K===0&&Z(ye));return K--,l=e,K===0&&Z(se),$}if(we=m(),i.peg$library)return{peg$result:we,peg$currPos:h,peg$FAILED:e,peg$maxFailExpected:Re,peg$maxFailPos:de};if(we!==e&&h===n.length)return we;throw we!==e&&h<n.length&&Z(bt()),Ye(Re,de<n.length?n.charAt(de):null,de<n.length?Ae(de,de+1):Ae(de,de))}/**
 * @license
 * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *
 * 1. Redistributions of source code must retain the above copyright notice,
 *    this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright notice,
 *    this list of conditions and the following disclaimer in the documentation
 *    and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
 * POSSIBILITY OF SUCH DAMAGE.
 */const Zt=0xffffffffffffffffn;function sa(n,i){return(n<<i|n>>64n-i)&0xffffffffffffffffn}function wa(n,i){return n*i&Zt}function ai(n){return function(){let i=BigInt(n&Zt),e=BigInt(n>>64n&Zt);const p=wa(sa(wa(i,5n),7n),9n);return e^=i,i=(sa(i,24n)^e^e<<16n)&Zt,e=sa(e,37n),n=e<<64n|i,p}}const ea=ai(0xa187eb39cdcaed8f31c4b365b102e01en),ii=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>ea()))),ni=Array.from({length:8},()=>ea()),oi=Array.from({length:16},()=>ea()),la=ea(),ot="w",pt="b",Qe="p",fa="n",Xt="b",Nt="r",At="q",Ze="k",da="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class Jt{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(i,e){const{color:p,piece:b,from:m,to:c,flags:r,captured:O,promotion:Y}=e,P=et(m),M=et(c);this.color=p,this.piece=b,this.from=P,this.to=M,this.san=i._moveToSan(e,i._moves({legal:!0})),this.lan=P+M,this.before=i.fen(),i._makeMove(e),this.after=i.fen(),i._undoMove(),this.flags="";for(const H in ue)ue[H]&r&&(this.flags+=Et[H]);O&&(this.captured=O),Y&&(this.promotion=Y,this.lan+=Y)}isCapture(){return this.flags.indexOf(Et.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Et.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Et.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Et.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Et.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Et.BIG_PAWN)>-1}}const at=-1,Et={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},ue={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ha={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},ri={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},si={...ha,...ri},ge={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},ca={b:[16,32,17,15],w:[-16,-32,-17,-15]},Sa={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},li=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],di=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],ci={p:1,n:2,b:4,r:8,q:16,k:32},pi="pnbrqkPNBRQK",$a=[fa,Xt,Nt,At],gi=7,ui=6,bi=1,mi=0,Qt={[Ze]:ue.KSIDE_CASTLE,[At]:ue.QSIDE_CASTLE},$t={w:[{square:ge.a1,flag:ue.QSIDE_CASTLE},{square:ge.h1,flag:ue.KSIDE_CASTLE}],b:[{square:ge.a8,flag:ue.QSIDE_CASTLE},{square:ge.h8,flag:ue.KSIDE_CASTLE}]},fi={b:bi,w:ui},pa="--";function Ft(n){return n>>4}function Ht(n){return n&15}function La(n){return"0123456789".indexOf(n)!==-1}function et(n){const i=Ht(n),e=Ft(n);return"abcdefgh".substring(i,i+1)+"87654321".substring(e,e+1)}function jt(n){return n===ot?pt:ot}function hi(n){const i=n.split(/\s+/);if(i.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const e=parseInt(i[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const p=parseInt(i[4],10);if(isNaN(p)||p<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(i[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(i[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(i[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const b=i[0].split("/");if(b.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let c=0;c<b.length;c++){let r=0,O=!1;for(let Y=0;Y<b[c].length;Y++)if(La(b[c][Y])){if(O)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};r+=parseInt(b[c][Y],10),O=!0}else{if(!/^[prnbqkPRNBQK]$/.test(b[c][Y]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};r+=1,O=!1}if(r!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(i[3][1]=="3"&&i[1]=="w"||i[3][1]=="6"&&i[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const m=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:c,regex:r}of m){if(!r.test(i[0]))return{ok:!1,error:`Invalid FEN: missing ${c} king`};if((i[0].match(r)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${c} kings`}}return Array.from(b[0]+b[7]).some(c=>c.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function xi(n,i){const e=n.from,p=n.to,b=n.piece;let m=0,c=0,r=0;for(let O=0,Y=i.length;O<Y;O++){const P=i[O].from,M=i[O].to,H=i[O].piece;b===H&&e!==P&&p===M&&(m++,Ft(e)===Ft(P)&&c++,Ht(e)===Ht(P)&&r++)}return m>0?c>0&&r>0?et(e):r>0?et(e).charAt(1):et(e).charAt(0):""}function Ct(n,i,e,p,b,m=void 0,c=ue.NORMAL){const r=Ft(p);if(b===Qe&&(r===gi||r===mi))for(let O=0;O<$a.length;O++){const Y=$a[O];n.push({color:i,from:e,to:p,piece:b,captured:m,promotion:Y,flags:c|ue.PROMOTION})}else n.push({color:i,from:e,to:p,piece:b,captured:m,flags:c})}function Ca(n){let i=n.charAt(0);return i>="a"&&i<="h"?n.match(/[a-h]\d.*[a-h]\d/)?void 0:Qe:(i=i.toLowerCase(),i==="o"?Ze:i)}function ga(n){return n.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class Aa{_board=new Array(128);_turn=ot;_header={};_kings={w:at,b:at};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(i=da,{skipValidation:e=!1}={}){this.load(i,{skipValidation:e})}clear({preserveHeaders:i=!1}={}){this._board=new Array(128),this._kings={w:at,b:at},this._turn=ot,this._castling={w:0,b:0},this._epSquare=at,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=i?this._header:{...si},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(i,{skipValidation:e=!1,preserveHeaders:p=!1}={}){let b=i.split(/\s+/);if(b.length>=2&&b.length<6){const r=["-","-","0","1"];i=b.concat(r.slice(-(6-b.length))).join(" ")}if(b=i.split(/\s+/),!e){const{ok:r,error:O}=hi(i);if(!r)throw new Error(O)}const m=b[0];let c=0;this.clear({preserveHeaders:p});for(let r=0;r<m.length;r++){const O=m.charAt(r);if(O==="/")c+=8;else if(La(O))c+=parseInt(O,10);else{const Y=O<"a"?ot:pt;this._put({type:O.toLowerCase(),color:Y},et(c)),c++}}this._turn=b[1],b[2].indexOf("K")>-1&&(this._castling.w|=ue.KSIDE_CASTLE),b[2].indexOf("Q")>-1&&(this._castling.w|=ue.QSIDE_CASTLE),b[2].indexOf("k")>-1&&(this._castling.b|=ue.KSIDE_CASTLE),b[2].indexOf("q")>-1&&(this._castling.b|=ue.QSIDE_CASTLE),this._epSquare=b[3]==="-"?at:ge[b[3]],this._halfMoves=parseInt(b[4],10),this._moveNumber=parseInt(b[5],10),this._hash=this._computeHash(),this._updateSetup(i),this._incPositionCount()}fen({forceEnpassantSquare:i=!1}={}){let e=0,p="";for(let c=ge.a8;c<=ge.h1;c++){if(this._board[c]){e>0&&(p+=e,e=0);const{color:r,type:O}=this._board[c];p+=r===ot?O.toUpperCase():O.toLowerCase()}else e++;c+1&136&&(e>0&&(p+=e),c!==ge.h1&&(p+="/"),e=0,c+=8)}let b="";this._castling[ot]&ue.KSIDE_CASTLE&&(b+="K"),this._castling[ot]&ue.QSIDE_CASTLE&&(b+="Q"),this._castling[pt]&ue.KSIDE_CASTLE&&(b+="k"),this._castling[pt]&ue.QSIDE_CASTLE&&(b+="q"),b=b||"-";let m="-";if(this._epSquare!==at)if(i)m=et(this._epSquare);else{const c=this._epSquare+(this._turn===ot?16:-16),r=[c+1,c-1];for(const O of r){if(O&136)continue;const Y=this._turn;if(this._board[O]?.color===Y&&this._board[O]?.type===Qe){this._makeMove({color:Y,from:O,to:this._epSquare,piece:Qe,captured:Qe,flags:ue.EP_CAPTURE});const P=!this._isKingAttacked(Y);if(this._undoMove(),P){m=et(this._epSquare);break}}}}return[p,this._turn,b,m,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(i){if(!this._board[i])return 0n;const{color:e,type:p}=this._board[i],b={w:0,b:1}[e],m={p:0,n:1,b:2,r:3,q:4,k:5}[p];return ii[b][m][i]}_epKey(){return this._epSquare===at?0n:ni[this._epSquare&7]}_castlingKey(){const i=this._castling.w>>5|this._castling.b>>3;return oi[i]}_computeHash(){let i=0n;for(let e=ge.a8;e<=ge.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(i^=this._pieceKey(e))}return i^=this._epKey(),i^=this._castlingKey(),this._turn==="b"&&(i^=la),i}_updateSetup(i){this._history.length>0||(i!==da?(this._header.SetUp="1",this._header.FEN=i):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(da)}get(i){return this._board[ge[i]]}findPiece(i){const e=[];for(let p=ge.a8;p<=ge.h1;p++){if(p&136){p+=7;continue}!this._board[p]||this._board[p]?.color!==i.color||this._board[p].color===i.color&&this._board[p].type===i.type&&e.push(et(p))}return e}put({type:i,color:e},p){return this._put({type:i,color:e},p)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(i,e){this._hash^=this._pieceKey(i),this._board[i]=e,this._hash^=this._pieceKey(i)}_put({type:i,color:e},p){if(pi.indexOf(i.toLowerCase())===-1||!(p in ge))return!1;const b=ge[p];if(i==Ze&&!(this._kings[e]==at||this._kings[e]==b))return!1;const m=this._board[b];return m&&m.type===Ze&&(this._kings[m.color]=at),this._set(b,{type:i,color:e}),i===Ze&&(this._kings[e]=b),!0}_clear(i){this._hash^=this._pieceKey(i),delete this._board[i]}remove(i){const e=this.get(i);return this._clear(ge[i]),e&&e.type===Ze&&(this._kings[e.color]=at),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();const i=this._board[ge.e1]?.type===Ze&&this._board[ge.e1]?.color===ot,e=this._board[ge.e8]?.type===Ze&&this._board[ge.e8]?.color===pt;(!i||this._board[ge.a1]?.type!==Nt||this._board[ge.a1]?.color!==ot)&&(this._castling.w&=-65),(!i||this._board[ge.h1]?.type!==Nt||this._board[ge.h1]?.color!==ot)&&(this._castling.w&=-33),(!e||this._board[ge.a8]?.type!==Nt||this._board[ge.a8]?.color!==pt)&&(this._castling.b&=-65),(!e||this._board[ge.h8]?.type!==Nt||this._board[ge.h8]?.color!==pt)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===at)return;const i=this._epSquare+(this._turn===ot?-16:16),e=this._epSquare+(this._turn===ot?16:-16),p=[e+1,e-1];if(this._board[i]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==jt(this._turn)||this._board[e]?.type!==Qe){this._hash^=this._epKey(),this._epSquare=at;return}const b=m=>!(m&136)&&this._board[m]?.color===this._turn&&this._board[m]?.type===Qe;p.some(b)||(this._hash^=this._epKey(),this._epSquare=at)}_attacked(i,e,p){const b=[];for(let m=ge.a8;m<=ge.h1;m++){if(m&136){m+=7;continue}if(this._board[m]===void 0||this._board[m].color!==i)continue;const c=this._board[m],r=m-e;if(r===0)continue;const O=r+119;if(li[O]&ci[c.type]){if(c.type===Qe){if(r>0&&c.color===ot||r<=0&&c.color===pt)if(p)b.push(et(m));else return!0;continue}if(c.type==="n"||c.type==="k")if(p){b.push(et(m));continue}else return!0;const Y=di[O];let P=m+Y,M=!1;for(;P!==e;){if(this._board[P]!=null){M=!0;break}P+=Y}if(!M)if(p){b.push(et(m));continue}else return!0}}return p?b:!1}attackers(i,e){return e?this._attacked(e,ge[i],!0):this._attacked(this._turn,ge[i],!0)}_isKingAttacked(i){const e=this._kings[i];return e===-1?!1:this._attacked(jt(i),e)}hash(){return this._hash.toString(16)}isAttacked(i,e){return this._attacked(e,ge[i])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const i={b:0,n:0,r:0,q:0,k:0,p:0},e=[];let p=0,b=0;for(let m=ge.a8;m<=ge.h1;m++){if(b=(b+1)%2,m&136){m+=7;continue}const c=this._board[m];c&&(i[c.type]=c.type in i?i[c.type]+1:1,c.type===Xt&&e.push(b),p++)}if(p===2)return!0;if(p===3&&(i[Xt]===1||i[fa]===1))return!0;if(p===i[Xt]+2){let m=0;const c=e.length;for(let r=0;r<c;r++)m+=e[r];if(m===0||m===c)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:i=!1,square:e=void 0,piece:p=void 0}={}){const b=this._moves({square:e,piece:p});return i?b.map(m=>new Jt(this,m)):b.map(m=>this._moveToSan(m,b))}_moves({legal:i=!0,piece:e=void 0,square:p=void 0}={}){const b=p?p.toLowerCase():void 0,m=e?.toLowerCase(),c=[],r=this._turn,O=jt(r);let Y=ge.a8,P=ge.h1,M=!1;if(b)if(b in ge)Y=P=ge[b],M=!0;else return[];for(let f=Y;f<=P;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===O)continue;const{type:te}=this._board[f];let re;if(te===Qe){if(m&&m!==te)continue;re=f+ca[r][0],this._board[re]||(Ct(c,r,f,re,Qe),re=f+ca[r][1],fi[r]===Ft(f)&&!this._board[re]&&Ct(c,r,f,re,Qe,void 0,ue.BIG_PAWN));for(let me=2;me<4;me++)re=f+ca[r][me],!(re&136)&&(this._board[re]?.color===O?Ct(c,r,f,re,Qe,this._board[re].type,ue.CAPTURE):re===this._epSquare&&Ct(c,r,f,re,Qe,Qe,ue.EP_CAPTURE))}else{if(m&&m!==te)continue;for(let me=0,xe=Sa[te].length;me<xe;me++){const Be=Sa[te][me];for(re=f;re+=Be,!(re&136);){if(!this._board[re])Ct(c,r,f,re,te);else{if(this._board[re].color===r)break;Ct(c,r,f,re,te,this._board[re].type,ue.CAPTURE);break}if(te===fa||te===Ze)break}}}}if((m===void 0||m===Ze)&&(!M||P===this._kings[r])){if(this._castling[r]&ue.KSIDE_CASTLE){const f=this._kings[r],te=f+2;!this._board[f+1]&&!this._board[te]&&!this._attacked(O,this._kings[r])&&!this._attacked(O,f+1)&&!this._attacked(O,te)&&Ct(c,r,this._kings[r],te,Ze,void 0,ue.KSIDE_CASTLE)}if(this._castling[r]&ue.QSIDE_CASTLE){const f=this._kings[r],te=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(O,this._kings[r])&&!this._attacked(O,f-1)&&!this._attacked(O,te)&&Ct(c,r,this._kings[r],te,Ze,void 0,ue.QSIDE_CASTLE)}}if(!i||this._kings[r]===-1)return c;const H=[];for(let f=0,te=c.length;f<te;f++)this._makeMove(c[f]),this._isKingAttacked(r)||H.push(c[f]),this._undoMove();return H}move(i,{strict:e=!1}={}){let p=null;if(typeof i=="string")p=this._moveFromSan(i,e);else if(i===null)p=this._moveFromSan(pa,e);else if(typeof i=="object"){const m=this._moves();for(let c=0,r=m.length;c<r;c++)if(i.from===et(m[c].from)&&i.to===et(m[c].to)&&(!("promotion"in m[c])||i.promotion===m[c].promotion)){p=m[c];break}}if(!p)throw typeof i=="string"?new Error(`Invalid move: ${i}`):new Error(`Invalid move: ${JSON.stringify(i)}`);if(this.isCheck()&&p.flags&ue.NULL_MOVE)throw new Error("Null move not allowed when in check");const b=new Jt(this,p);return this._makeMove(p),this._incPositionCount(),b}_push(i){this._history.push({move:i,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(i,e){this._hash^=this._pieceKey(i),this._board[e]=this._board[i],delete this._board[i],this._hash^=this._pieceKey(e)}_makeMove(i){const e=this._turn,p=jt(e);if(this._push(i),i.flags&ue.NULL_MOVE){e===pt&&this._moveNumber++,this._halfMoves++,this._turn=p,this._epSquare=at;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),i.captured&&(this._hash^=this._pieceKey(i.to)),this._movePiece(i.from,i.to),i.flags&ue.EP_CAPTURE&&(this._turn===pt?this._clear(i.to-16):this._clear(i.to+16)),i.promotion&&(this._clear(i.to),this._set(i.to,{type:i.promotion,color:e})),this._board[i.to].type===Ze){if(this._kings[e]=i.to,i.flags&ue.KSIDE_CASTLE){const b=i.to-1,m=i.to+1;this._movePiece(m,b)}else if(i.flags&ue.QSIDE_CASTLE){const b=i.to+1,m=i.to-2;this._movePiece(m,b)}this._castling[e]=0}if(this._castling[e]){for(let b=0,m=$t[e].length;b<m;b++)if(i.from===$t[e][b].square&&this._castling[e]&$t[e][b].flag){this._castling[e]^=$t[e][b].flag;break}}if(this._castling[p]){for(let b=0,m=$t[p].length;b<m;b++)if(i.to===$t[p][b].square&&this._castling[p]&$t[p][b].flag){this._castling[p]^=$t[p][b].flag;break}}if(this._hash^=this._castlingKey(),i.flags&ue.BIG_PAWN){let b;e===pt?b=i.to-16:b=i.to+16,!(i.to-1&136)&&this._board[i.to-1]?.type===Qe&&this._board[i.to-1]?.color===p||!(i.to+1&136)&&this._board[i.to+1]?.type===Qe&&this._board[i.to+1]?.color===p?(this._epSquare=b,this._hash^=this._epKey()):this._epSquare=at}else this._epSquare=at;i.piece===Qe?this._halfMoves=0:i.flags&(ue.CAPTURE|ue.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===pt&&this._moveNumber++,this._turn=p,this._hash^=la}undo(){const i=this._hash,e=this._undoMove();if(e){const p=new Jt(this,e);return this._decPositionCount(i),p}return null}_undoMove(){const i=this._history.pop();if(i===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const e=i.move;this._kings=i.kings,this._turn=i.turn,this._castling=i.castling,this._epSquare=i.epSquare,this._halfMoves=i.halfMoves,this._moveNumber=i.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=la;const p=this._turn,b=jt(p);if(e.flags&ue.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:p})),e.captured)if(e.flags&ue.EP_CAPTURE){let m;p===pt?m=e.to-16:m=e.to+16,this._set(m,{type:Qe,color:b})}else this._set(e.to,{type:e.captured,color:b});if(e.flags&(ue.KSIDE_CASTLE|ue.QSIDE_CASTLE)){let m,c;e.flags&ue.KSIDE_CASTLE?(m=e.to+1,c=e.to-1):(m=e.to-2,c=e.to+1),this._movePiece(c,m)}return e}pgn({newline:i=`
`,maxWidth:e=0}={}){const p=[];let b=!1;for(const H in this._header)this._header[H]&&p.push(`[${H} "${this._header[H]}"]`+i),b=!0;b&&this._history.length&&p.push(i);const m=H=>{const f=this._comments[this.fen()];if(typeof f<"u"){const te=H.length>0?" ":"";H=`${H}${te}{${f}}`}return H},c=[];for(;this._history.length>0;)c.push(this._undoMove());const r=[];let O="";for(c.length===0&&r.push(m(""));c.length>0;){O=m(O);const H=c.pop();if(!H)break;if(!this._history.length&&H.color==="b"){const f=`${this._moveNumber}. ...`;O=O?`${O} ${f}`:f}else H.color==="w"&&(O.length&&r.push(O),O=this._moveNumber+".");O=O+" "+this._moveToSan(H,this._moves({legal:!0})),this._makeMove(H)}if(O.length&&r.push(m(O)),r.push(this._header.Result||"*"),e===0)return p.join("")+r.join(" ");const Y=function(){return p.length>0&&p[p.length-1]===" "?(p.pop(),!0):!1},P=function(H,f){for(const te of f.split(" "))if(te){if(H+te.length>e){for(;Y();)H--;p.push(i),H=0}p.push(te),H+=te.length,p.push(" "),H++}return Y()&&H--,H};let M=0;for(let H=0;H<r.length;H++){if(M+r[H].length>e&&r[H].includes("{")){M=P(M,r[H]);continue}M+r[H].length>e&&H!==0?(p[p.length-1]===" "&&p.pop(),p.push(i),M=0):H!==0&&(p.push(" "),M++),p.push(r[H]),M+=r[H].length}return p.join("")}header(...i){for(let e=0;e<i.length;e+=2)typeof i[e]=="string"&&typeof i[e+1]=="string"&&(this._header[i[e]]=i[e+1]);return this._header}setHeader(i,e){return this._header[i]=e??ha[i]??null,this.getHeaders()}removeHeader(i){return i in this._header?(this._header[i]=ha[i]||null,!0):!1}getHeaders(){const i={};for(const[e,p]of Object.entries(this._header))p!==null&&(i[e]=p);return i}loadPgn(i,{strict:e=!1,newlineChar:p=`\r?
`}={}){p!==`\r?
`&&(i=i.replace(new RegExp(p,"g"),`
`));const b=ti(i);this.reset();const m=b.headers;let c="";for(const Y in m)Y.toLowerCase()==="fen"&&(c=m[Y]),this.header(Y,m[Y]);if(!e)c&&this.load(c,{preserveHeaders:!0});else if(m.SetUp==="1"){if(!("FEN"in m))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(m.FEN,{preserveHeaders:!0})}let r=b.root;for(;r;){if(r.move){const Y=this._moveFromSan(r.move,e);if(Y==null)throw new Error(`Invalid move in PGN: ${r.move}`);this._makeMove(Y),this._incPositionCount()}r.comment!==void 0&&(this._comments[this.fen()]=r.comment),r=r.variations[0]}const O=b.result;O&&Object.keys(this._header).length&&this._header.Result!==O&&this.setHeader("Result",O)}_moveToSan(i,e){let p="";if(i.flags&ue.KSIDE_CASTLE)p="O-O";else if(i.flags&ue.QSIDE_CASTLE)p="O-O-O";else{if(i.flags&ue.NULL_MOVE)return pa;if(i.piece!==Qe){const b=xi(i,e);p+=i.piece.toUpperCase()+b}i.flags&(ue.CAPTURE|ue.EP_CAPTURE)&&(i.piece===Qe&&(p+=et(i.from)[0]),p+="x"),p+=et(i.to),i.promotion&&(p+="="+i.promotion.toUpperCase())}return this._makeMove(i),this.isCheck()&&(this.isCheckmate()?p+="#":p+="+"),this._undoMove(),p}_moveFromSan(i,e=!1){let p=ga(i);if(e||(p==="0-0"?p="O-O":p==="0-0-0"&&(p="O-O-O")),p==pa)return{color:this._turn,from:0,to:0,piece:"k",flags:ue.NULL_MOVE};let b=Ca(p),m=this._moves({legal:!0,piece:b});for(let H=0,f=m.length;H<f;H++)if(p===ga(this._moveToSan(m[H],m)))return m[H];if(e)return null;let c,r,O,Y,P,M=!1;if(r=p.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),r?(c=r[1],O=r[2],Y=r[3],P=r[4],O.length==1&&(M=!0)):(r=p.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),r&&(c=r[1],O=r[2],Y=r[3],P=r[4],O.length==1&&(M=!0))),b=Ca(p),m=this._moves({legal:!0,piece:c||b}),!Y)return null;for(let H=0,f=m.length;H<f;H++)if(O){if((!c||c.toLowerCase()==m[H].piece)&&ge[O]==m[H].from&&ge[Y]==m[H].to&&(!P||P.toLowerCase()==m[H].promotion))return m[H];if(M){const te=et(m[H].from);if((!c||c.toLowerCase()==m[H].piece)&&ge[Y]==m[H].to&&(O==te[0]||O==te[1])&&(!P||P.toLowerCase()==m[H].promotion))return m[H]}}else if(p===ga(this._moveToSan(m[H],m)).replace("x",""))return m[H];return null}ascii(){let i=`   +------------------------+
`;for(let e=ge.a8;e<=ge.h1;e++){if(Ht(e)===0&&(i+=" "+"87654321"[Ft(e)]+" |"),this._board[e]){const p=this._board[e].type,m=this._board[e].color===ot?p.toUpperCase():p.toLowerCase();i+=" "+m+" "}else i+=" . ";e+1&136&&(i+=`|
`,e+=8)}return i+=`   +------------------------+
`,i+="     a  b  c  d  e  f  g  h",i}perft(i){const e=this._moves({legal:!1});let p=0;const b=this._turn;for(let m=0,c=e.length;m<c;m++)this._makeMove(e[m]),this._isKingAttacked(b)||(i-1>0?p+=this.perft(i-1):p++),this._undoMove();return p}setTurn(i){return this._turn==i?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const i=[];let e=[];for(let p=ge.a8;p<=ge.h1;p++)this._board[p]==null?e.push(null):e.push({square:et(p),type:this._board[p].type,color:this._board[p].color}),p+1&136&&(i.push(e),e=[],p+=8);return i}squareColor(i){if(i in ge){const e=ge[i];return(Ft(e)+Ht(e))%2===0?"light":"dark"}return null}history({verbose:i=!1}={}){const e=[],p=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){const b=e.pop();if(!b)break;i?p.push(new Jt(this,b)):p.push(this._moveToSan(b,this._moves())),this._makeMove(b)}return p}_getPositionCount(i){return this._positionCount.get(i)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(i){const e=this._positionCount.get(i)??0;e===1?this._positionCount.delete(i):this._positionCount.set(i,e-1)}_pruneComments(){const i=[],e={},p=b=>{b in this._comments&&(e[b]=this._comments[b])};for(;this._history.length>0;)i.push(this._undoMove());for(p(this.fen());;){const b=i.pop();if(!b)break;this._makeMove(b),p(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(i){this._comments[this.fen()]=i.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const i=this._comments[this.fen()];return delete this._comments[this.fen()],i}getComments(){return this._pruneComments(),Object.keys(this._comments).map(i=>({fen:i,comment:this._comments[i]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(i=>{const e=this._comments[i];return delete this._comments[i],{fen:i,comment:e}})}setCastlingRights(i,e){for(const b of[Ze,At])e[b]!==void 0&&(e[b]?this._castling[i]|=Qt[b]:this._castling[i]&=~Qt[b]);this._updateCastlingRights();const p=this.getCastlingRights(i);return(e[Ze]===void 0||e[Ze]===p[Ze])&&(e[At]===void 0||e[At]===p[At])}getCastlingRights(i){return{[Ze]:(this._castling[i]&Qt[Ze])!==0,[At]:(this._castling[i]&Qt[At])!==0}}moveNumber(){return this._moveNumber}}async function Si(n,i={}){const e=i.currentUser||{},p=i.userRole||e?.role||"employee";let b="chat",m=[],c=null,r=[],O=[],Y=null,P=null,M=!1,H=null,f=null;n.innerHTML=`
    <div class="bonding-wrap" id="bonding-app-root">
      <!-- Top Navigation & Header Bar -->
      <div class="bonding-nav-bar">
        <div class="bonding-nav-left">
          <div class="bonding-logo-badge">💬</div>
          <div>
            <h2 class="bonding-title">Team Chat & Lounge</h2>
            <p class="bonding-subtitle">Direct Messages · Group Lounges · Multiplayer Games</p>
          </div>
        </div>

        <!-- View Switcher Tabs -->
        <div class="bonding-view-tabs">
          <button class="bonding-view-tab active" id="tab-nav-chat">
            <span>💬</span> <span>Team Chat</span>
          </button>
          <button class="bonding-view-tab" id="tab-nav-lounge">
            <span>🎮</span> <span>Lounge & Games</span>
          </button>
        </div>

        <div class="bonding-nav-right">
          <button class="bonding-top-action-btn primary" id="btn-top-challenge" title="Challenge an Employee">
            <span>⚔️</span> <span>Challenge</span>
          </button>
          <button class="bonding-top-action-btn" id="btn-top-new-chat" title="Start a Personal Chat">
            <span>👤</span> <span>New Chat</span>
          </button>
          <button class="bonding-top-action-btn" id="btn-top-new-group" title="Create a Group Lounge">
            <span>👥</span> <span>+ Group</span>
          </button>
        </div>
      </div>

      <!-- Main Chat Layout (Shown when currentView === 'chat') -->
      <div class="bonding-chat-layout mobile-view-chat" id="bonding-chat-main-wrap">
        <!-- Sidebar: Direct Chats & Group Lounges -->
        <aside class="bonding-sidebar">
          <div class="bonding-search-box">
            <input type="text" id="bonding-search-input" placeholder="Search conversations or teammates..." />
          </div>

          <!-- Group Lounges Section -->
          <div class="bonding-section-header">
            <span class="bonding-section-title">GROUP LOUNGES</span>
            <button class="bonding-mini-btn" id="btn-create-group" title="Create New Group">
              <span>+</span> New Group
            </button>
          </div>
          <div class="bonding-channel-list" id="bonding-group-list">
            <div class="bonding-loading-text">Loading groups...</div>
          </div>

          <!-- Direct 1-on-1 Messages Section -->
          <div class="bonding-section-header" style="margin-top: 18px;">
            <span class="bonding-section-title">DIRECT MESSAGES</span>
            <button class="bonding-mini-btn" id="btn-new-direct-chat" title="New Direct Message">
              <span>+</span> New Chat
            </button>
          </div>
          <div class="bonding-channel-list" id="bonding-direct-list">
            <div class="bonding-loading-text">Loading direct chats...</div>
          </div>
        </aside>

        <!-- Main Chat Area -->
        <main class="bonding-chat-main" id="bonding-chat-panel">
          <div class="bonding-chat-loading">Loading conversation...</div>
        </main>
      </div>

      <!-- Lounge & Multiplayer Games Arena Layout (Shown when currentView === 'lounge_games') -->
      <div class="bonding-lounge-layout" id="bonding-lounge-main-wrap" style="display: none;">
        <div class="bonding-loading-text" style="padding: 40px; text-align: center;">Loading Lounge & Games Arena...</div>
      </div>
    </div>

    <!-- Modals container -->
    <div id="bonding-modals-root"></div>
  `,vi(),await it(),Ge();const te=n.querySelector("#tab-nav-chat"),re=n.querySelector("#tab-nav-lounge"),me=n.querySelector("#bonding-chat-main-wrap"),xe=n.querySelector("#bonding-lounge-main-wrap");te?.addEventListener("click",async()=>{b="chat",te.classList.add("active"),re.classList.remove("active"),me.style.display="grid",xe.style.display="none",Ge(),c&&await ae(c._id)}),re?.addEventListener("click",async()=>{b="lounge_games",re.classList.add("active"),te.classList.remove("active"),me.style.display="none",xe.style.display="block",await w()}),n.querySelector("#btn-top-new-chat")?.addEventListener("click",R),n.querySelector("#btn-top-new-group")?.addEventListener("click",v),n.querySelector("#btn-top-challenge")?.addEventListener("click",()=>L());const Be=n.querySelector("#bonding-search-input");Be&&Be.addEventListener("input",d=>{const s=d.target.value.toLowerCase().trim();n.querySelectorAll(".bonding-channel-item").forEach(y=>{const F=y.textContent.toLowerCase();y.style.display=F.includes(s)?"flex":"none"})}),qe(),new MutationObserver((d,s)=>{document.body.contains(n)||(P&&clearInterval(P),f&&clearInterval(f),s.disconnect())}).observe(document.body,{childList:!0,subtree:!0});async function it(){try{const[d,s]=await Promise.all([Le("/bonding/channels").catch(()=>[]),Le("/bonding/colleagues").catch(()=>[])]);if(m=d,r=s,m.length>0){const a=localStorage.getItem("ci360_bonding_active_channel");a&&m.some(y=>y._id===a)?c=m.find(y=>y._id===a):c||(c=m.find(y=>y.name.includes("Lounge"))||m[0])}Pe(),c&&await ae(c._id)}catch(d){console.error("Failed to load bonding data",d)}}async function ae(d,s=!1){if(d)try{localStorage.setItem("ci360_bonding_active_channel",d),O=await Le(`/bonding/channels/${d}/messages`),s?o():x()}catch(a){console.error("Failed to load messages",a)}}let De=0;function qe(){P&&clearInterval(P),P=setInterval(async()=>{try{if(!document.body.contains(n)){clearInterval(P);return}if(De++,De%2===0){const d=await Le("/bonding/channels").catch(()=>null);d&&JSON.stringify(d.map(s=>s._id+s.lastMessage?.sentAt))!==JSON.stringify(m.map(s=>s._id+s.lastMessage?.sentAt))&&(m=d,Pe())}b==="chat"&&c?await ae(c._id,!0):b==="lounge_games"&&await w(!0)}catch{}},3e3)}function Pe(){const d=n.querySelector("#bonding-group-list"),s=n.querySelector("#bonding-direct-list");if(!d||!s)return;const a=m.filter(F=>F.type==="group"),y=m.filter(F=>F.type==="direct");if(a.length===0)d.innerHTML='<div class="bonding-empty-text">No group lounges yet. Click + New Group to start one!</div>';else{const F=e?._id||e?.id,N=p==="superadmin"||e?.role==="superadmin";d.innerHTML=a.map(A=>{const J=c&&c._id===A._id,C=A.createdBy&&A.createdBy.userId&&String(A.createdBy.userId)===String(F)||N;return`
          <div class="bonding-channel-item ${J?"active":""}" data-channel-id="${A._id}">
            <div class="bonding-channel-icon">${A.avatar||"👥"}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${u(A.name)}</div>
              <div class="bonding-channel-preview">${u(A.lastMessage?.content||"No messages yet")}</div>
            </div>
            
            ${C?`
              <button class="bonding-channel-del-btn" data-channel-id="${A._id}" title="Delete Group (Creator only)">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            `:`
              <button class="bonding-channel-leave-btn" data-channel-id="${A._id}" title="Leave Group">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
              </button>
            `}
          </div>
        `}).join("")}y.length===0?s.innerHTML='<div class="bonding-empty-text">No direct messages yet. Click + New Chat to start a conversation!</div>':s.innerHTML=y.map(F=>{const N=c&&c._id===F._id,A=F.displayName||F.name||"Colleague",J=A.slice(0,1).toUpperCase();return`
          <div class="bonding-channel-item ${N?"active":""}" data-channel-id="${F._id}">
            <div class="bonding-channel-avatar">${J}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${u(A)}</div>
              <div class="bonding-channel-preview">${u(F.lastMessage?.content||"Say hello...")}</div>
            </div>
            <button class="bonding-channel-del-btn" data-channel-id="${F._id}" title="Delete 1-on-1 Chat">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        `}).join(""),St()}function St(){const d=n.querySelectorAll(".bonding-channel-item");d.forEach(s=>{s.onclick=async a=>{if(a.target.closest(".bonding-channel-del-btn")||a.target.closest(".bonding-channel-leave-btn"))return;const y=s.dataset.channelId,F=m.find(N=>N._id===y);if(F){c=F,d.forEach(A=>A.classList.remove("active")),s.classList.add("active");const N=n.querySelector("#bonding-chat-main-wrap");N&&(N.classList.remove("mobile-view-sidebar"),N.classList.add("mobile-view-chat")),Ge(),await ae(F._id)}}}),n.querySelectorAll(".bonding-channel-leave-btn").forEach(s=>{s.onclick=async a=>{a.stopPropagation();const y=s.dataset.channelId,N=m.find(A=>A._id===y)?.name||"this group";if(confirm(`Are you sure you want to leave the group "${N}"?`))try{s.disabled=!0,await $e(`/bonding/channels/${y}/leave`,{}),S(`You left "${N}"`,"info"),m=m.filter(A=>A._id!==y),c&&c._id===y&&(c=m.find(A=>A.type==="group")||m[0]||null,Ge(),c&&await ae(c._id)),Pe()}catch(A){S(A.message||"Failed to leave group","error"),s.disabled=!1}}}),n.querySelectorAll(".bonding-channel-del-btn").forEach(s=>{s.onclick=async a=>{a.stopPropagation();const y=s.dataset.channelId,F=m.find(J=>J._id===y),N=F&&F.type==="direct",A=N?"this 1-on-1 chat":`the group "${F?.name||""}"`;if(confirm(`Are you sure you want to delete ${A}? All messages will be permanently removed.`))try{s.disabled=!0,await rt(`/bonding/channels/${y}`),S(N?"1-on-1 chat deleted":"Group deleted","success"),m=m.filter(J=>J._id!==y),c&&c._id===y&&(c=m[0]||null,Ge(),c&&await ae(c._id)),Pe()}catch(J){S(J.message||"Failed to delete conversation","error"),s.disabled=!1}}}),n.querySelector("#btn-create-group")?.addEventListener("click",v),n.querySelector("#btn-new-direct-chat")?.addEventListener("click",R)}function Ge(){const d=n.querySelector("#bonding-chat-panel");if(!d)return;if(!c){d.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">💬</div>
          <h4>Select a Conversation</h4>
          <p>Choose a group lounge or direct message on the left to start chatting with your colleagues.</p>
        </div>
      `;return}const s=u(c.displayName||c.name),a=(c.members||[]).length,y=c.type==="group",F=e?._id||e?.id,N=y?null:(c.members||[]).find(C=>C.userId?.toString()!==F?.toString()),A=c.createdBy&&c.createdBy.userId&&String(c.createdBy.userId)===String(F),J=p==="superadmin"||e?.role==="superadmin",X=A||J;d.innerHTML=`
      <div class="bonding-chat-header">
        <div class="bonding-chat-header-info">
          <button type="button" class="bonding-header-btn mobile-back-channels-btn" id="btn-mobile-back-channels" title="Back to All Chats">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span>Chats</span>
          </button>
          <div class="bonding-chat-header-avatar">${y?c.avatar||"👥":"👤"}</div>
          <div class="bonding-chat-header-titles">
            <div class="bonding-chat-title">${s}</div>
            <div class="bonding-chat-sub">
              ${y?`<span>${a} members</span> · <span>${u(c.description||"Public Lounge")}</span>`:'<span>Direct Chat</span> · <span class="status-online">🟢 Active</span>'}
            </div>
          </div>
        </div>

        <div class="bonding-chat-header-actions">
          <!-- Quick Challenge Button -->
          <button class="bonding-header-btn challenge-highlight" id="btn-chat-challenge" title="Challenge to Multiplayer Game">
            <span>⚔️</span> <span>Challenge Game</span>
          </button>

          <!-- Clear messages button -->
          <button class="bonding-header-btn" id="btn-clear-chat" title="Clear All Messages in this Chat">
            <span>🧹</span> <span>Clear Chat</span>
          </button>

          ${y?`
            <button class="bonding-header-btn" id="btn-manage-members">
              <span>👥</span> <span>Members (${a})</span>
            </button>
            ${X?`
              <button class="bonding-header-btn danger" id="btn-delete-group" title="Delete this group (Creator only)">
                <span>🗑️</span> <span>Delete Group</span>
              </button>
            `:`
              <button class="bonding-header-btn danger" id="btn-leave-group" title="Leave this group">
                <span>🚪</span> <span>Leave Group</span>
              </button>
            `}
          `:`
            <button class="bonding-header-btn danger" id="btn-delete-direct" title="Delete 1-on-1 Chat">
              <span>🗑️</span> <span>Delete Chat</span>
            </button>
          `}
        </div>
      </div>

      <div class="bonding-messages-container" id="bonding-messages-feed">
        ${Xe()}
      </div>

      <div class="bonding-chat-input-bar">
        <button class="bonding-input-action-btn" id="btn-quick-emoji" title="Insert Emoji">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
            <line x1="9" y1="9" x2="9.01" y2="9"></line>
            <line x1="15" y1="9" x2="15.01" y2="9"></line>
          </svg>
        </button>
        <button class="bonding-input-action-btn" id="btn-input-challenge" title="Send Multiplayer Challenge">
          <span>🎮</span>
        </button>
        <input
          type="text"
          id="bonding-message-input"
          class="bonding-input-field"
          placeholder="Type a message or challenge to a game... (Press Enter to send)"
          autocomplete="off"
        />
        <button class="bonding-send-btn" id="btn-send-message">
          <span>Send</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <line x1="22" y1="2" x2="11" y2="13"></line>
            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
          </svg>
        </button>
      </div>
    `,gt(N),Ce(N),ht(),t()}function Xe(){if(!O||O.length===0)return`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">👋</div>
          <h4>No messages yet</h4>
          <p>Be the first to say hello or challenge a colleague to a multiplayer game!</p>
        </div>
      `;const d=e?._id||e?.id;return O.map(s=>{const a=s.sender&&s.sender.userId&&d&&s.sender.userId.toString()===d.toString();if(s.type==="system")return`
          <div class="bonding-msg-system" data-msg-id="${s._id}">
            <span>ℹ️</span> <span>${u(s.content)}</span>
            <button class="bonding-msg-del-btn mini" data-msg-id="${s._id}" title="Delete Message">&times;</button>
          </div>
        `;if(s.type==="challenge"&&s.challengeData){const A=s.challengeData,J=A.gameTitle||"Game Challenge",X=A.gameType||"dotsboxes",C=X==="dotsboxes"?"🎮":X==="ludo"?"🎲":X==="chess"?"♟️":"❌",D=A.gameState?.invitationId,G=A.targetUserId?.toString(),ne=s.sender?.userId?.toString(),V=d&&G===d.toString(),oe=d&&ne===d.toString();return`
          <div class="bonding-msg-row ${a?"self":"other"}" data-msg-id="${s._id}">
            <div class="bonding-msg-avatar" title="${u(s.sender?.name||"Teammate")}">
              ${(s.sender?.name||"U").slice(0,1).toUpperCase()}
            </div>
            <div class="bonding-msg-bubble-wrap">
              <div class="bonding-msg-meta">
                <span class="bonding-msg-time">${T(s.createdAt)}</span>
                <button class="bonding-msg-del-btn" data-msg-id="${s._id}" title="Delete Challenge Message">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>

              <!-- Interactive Game Card -->
              <div class="bonding-game-card-bubble">
                <div class="game-bubble-top">
                  <div class="game-bubble-icon">${C}</div>
                  <div class="game-bubble-details">
                    <h4 class="game-bubble-title">${u(J)}</h4>
                    <p class="game-bubble-desc">${u(s.content)}</p>
                  </div>
                </div>

                <div class="game-bubble-status">
                  ${A.status==="pending"?'<span class="badge amber">⏳ Awaiting Response</span>':A.status==="active"||A.status==="accepted"?'<span class="badge green">🟢 Match Active</span>':A.status==="declined"?'<span class="badge red">❌ Challenge Declined</span>':A.status==="cancelled"?'<span class="badge gray">🚫 Challenge Cancelled</span>':`<span class="badge gray">${u(A.status?.toUpperCase()||"COMPLETED")}</span>`}
                </div>

                <div class="game-bubble-actions">
                  ${A.status==="pending"&&V?`
                      <button class="game-btn-accept btn-respond-invite" data-invite-id="${D}" data-action="accept">
                        ⚔️ Accept Challenge
                      </button>
                      <button class="game-btn-decline btn-respond-invite" data-invite-id="${D}" data-action="decline">
                        Decline
                      </button>
                    `:A.status==="pending"&&oe?`
                        <div class="game-pending-text">Waiting for opponent to accept...</div>
                        <button class="game-btn-cancel btn-respond-invite" data-invite-id="${D}" data-action="cancel">
                          Cancel
                        </button>
                      `:A.status==="declined"||A.status==="cancelled"?`
                        <div class="game-pending-text" style="font-size:11.5px;color:var(--text-3);font-style:italic;">
                          ${A.status==="declined"?"Challenge was declined":"Challenge was cancelled"}
                        </div>
                      `:`
                        <button class="game-btn-play btn-launch-match-from-card" data-match-id="${A.gameState?.matchId||""}" data-invite-id="${D||""}">
                          🎮 Enter Match Arena
                        </button>
                      `}
                </div>
              </div>

              ${be(s)}
            </div>
          </div>
        `}const y=u(s.sender?.name||"Teammate"),F=T(s.createdAt),N=be(s);return`
        <div class="bonding-msg-row ${a?"self":"other"}" data-msg-id="${s._id}">
          <div class="bonding-msg-avatar" title="${y}">${y.slice(0,1).toUpperCase()}</div>
          <div class="bonding-msg-bubble-wrap">
            <div class="bonding-msg-meta">
              <span class="bonding-msg-time">${F}</span>
              <button class="bonding-msg-del-btn" data-msg-id="${s._id}" title="Delete Message">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
            <div class="bonding-msg-bubble">
              ${u(s.content).replace(/\n/g,"<br/>")}
            </div>
            ${N}
          </div>
        </div>
      `}).join("")}function be(d){const s=d.reactions||[];return!s||s.length===0?"":`
      <div class="bonding-reactions-row">
        ${s.map(y=>{const F=e?._id||e?.id;return`
        <button class="bonding-rxn-tag ${(y.users||[]).some(A=>A.toString()===F?.toString())?"active":""}" data-msg-id="${d._id}" data-emoji="${y.emoji}">
          <span>${y.emoji}</span> <span>${y.users?y.users.length:1}</span>
        </button>
      `}).join("")}
      </div>
    `}function gt(d){const s=n.querySelector("#btn-mobile-back-channels");s&&(s.onclick=X=>{X.stopPropagation();const C=n.querySelector("#bonding-chat-main-wrap");C&&(C.classList.remove("mobile-view-chat"),C.classList.add("mobile-view-sidebar"))});const a=n.querySelector("#btn-chat-challenge");a&&(a.onclick=()=>{d?L(null,d.userId||d._id):L()});const y=n.querySelector("#btn-manage-members");y&&(y.onclick=B);const F=n.querySelector("#btn-delete-group");F&&(F.onclick=g);const N=n.querySelector("#btn-leave-group");N&&(N.onclick=q);const A=n.querySelector("#btn-delete-direct");A&&(A.onclick=async()=>{if(c&&confirm("Are you sure you want to delete this 1-on-1 chat? All messages will be permanently removed."))try{A.disabled=!0,await rt(`/bonding/channels/${c._id}`),S("1-on-1 chat deleted successfully","success");const X=c._id;m=m.filter(C=>C._id!==X),c=m[0]||null,Pe(),Ge(),c&&await ae(c._id)}catch(X){S(X.message||"Could not delete 1-on-1 chat","error"),A.disabled=!1}});const J=n.querySelector("#btn-clear-chat");J&&(J.onclick=async()=>{if(c&&confirm("Are you sure you want to clear all messages in this conversation?"))try{J.disabled=!0,await rt(`/bonding/channels/${c._id}/messages`),S("Chat messages cleared","success"),O=[],x()}catch(X){S(X.message||"Could not clear chat messages","error")}finally{J.disabled=!1}})}function Ce(d){const s=n.querySelector("#bonding-message-input"),a=n.querySelector("#btn-send-message"),y=n.querySelector("#btn-quick-emoji"),F=n.querySelector("#btn-input-challenge");s&&s.addEventListener("keydown",N=>{N.key==="Enter"&&!N.shiftKey&&(N.preventDefault(),ut())}),a&&(a.onclick=ut),F&&(F.onclick=()=>{d?L(null,d.userId||d._id):L()}),y&&(y.onclick=N=>{N.stopPropagation(),s&&z(y,A=>{const J=s.selectionStart??s.value.length,X=s.selectionEnd??s.value.length,C=s.value;s.value=C.substring(0,J)+A+C.substring(X),s.focus();const D=J+A.length;try{s.setSelectionRange(D,D)}catch{}})})}function ht(){n.querySelectorAll(".btn-respond-invite").forEach(y=>{y.onclick=async()=>{const F=y.dataset.inviteId,N=y.dataset.action;await j(F,N)}}),n.querySelectorAll(".btn-launch-match-from-card").forEach(y=>{y.onclick=async()=>{const F=y.dataset.matchId,N=y.dataset.inviteId;if(F){I(F);return}try{y.disabled=!0;const A=await Le("/bonding/invitations"),X=(A.incoming||[]).concat(A.sent||[]).find(G=>G._id===N||G.matchId&&G.matchId.toString()===N);if(X&&X.matchId){I(X.matchId);return}const D=(await Le("/bonding/matches").catch(()=>[])||[]).find(G=>G.invitationId===N||G._id===N);if(D){I(D._id);return}S("Match has not started yet or has finished","warning")}catch(A){S(A.message||"Could not load match","error")}finally{y.disabled=!1}}}),n.querySelectorAll(".bonding-msg-del-btn").forEach(y=>{y.onclick=async F=>{F.stopPropagation();const N=y.dataset.msgId;if(confirm("Are you sure you want to delete this message?"))try{y.disabled=!0,await rt(`/bonding/messages/${N}`),O=O.filter(A=>A._id!==N),o(),S("Message deleted","success")}catch(A){S(A.message||"Failed to delete message","error"),y.disabled=!1}}}),n.querySelectorAll(".bonding-rxn-tag").forEach(y=>{y.onclick=async()=>{const F=y.dataset.msgId,N=y.dataset.emoji;await xt(F,N)}}),n.querySelectorAll(".bonding-add-rxn-btn").forEach(y=>{y.onclick=F=>{const N=y.dataset.msgId;W(F.currentTarget,async A=>{await xt(N,A)})}})}async function ut(){const d=n.querySelector("#bonding-message-input");if(!d||!c||M)return;const s=d.value.trim();if(s)try{M=!0,d.value="";const a=await $e(`/bonding/channels/${c._id}/messages`,{content:s,type:"text"});O.push(a),x(),t()}catch(a){S(a.message||"Failed to send message","error")}finally{M=!1,d.focus()}}async function xt(d,s){try{const a=await $e(`/bonding/messages/${d}/react`,{emoji:s}),y=O.find(F=>F._id===d);y&&(y.reactions=a,o())}catch(a){S(a.message||"Failed to react","error")}}function t(){const d=n.querySelector("#bonding-messages-feed");d&&(d.scrollTop=d.scrollHeight)}function o(){const d=n.querySelector("#bonding-messages-feed");if(!d)return;const s=d.scrollHeight-d.scrollTop<=d.clientHeight+80;d.innerHTML=Xe(),ht(),s&&t()}function x(){const d=n.querySelector("#bonding-messages-feed");d&&(d.innerHTML=Xe(),ht())}async function w(d=!1){const s=n.querySelector("#bonding-lounge-main-wrap");if(s){d||(s.innerHTML='<div class="bonding-loading-text" style="padding:40px;text-align:center">Loading Games Arena & Live Matches...</div>');try{const a=await Le("/bonding/games/overview");Y=a;const y=a.myStats||{},F=a.availableGames||[],N=a.incomingChallenges||[],A=a.sentChallenges||[],J=a.activeMatches||[],X=a.recentMatches||[],C=e?._id||e?.id;s.innerHTML=`
        <div class="lounge-container">
          <!-- Top Stats Ribbon -->
          <div class="lounge-stats-ribbon">
            <div class="lounge-stat-card">
              <span class="stat-num">${y.gamesPlayed||0}</span>
              <span class="stat-lbl">Matches Played</span>
            </div>
            <div class="lounge-stat-card highlight">
              <span class="stat-num">${y.wins||0}</span>
              <span class="stat-lbl">Victories 🏆</span>
            </div>
            <div class="lounge-stat-card">
              <span class="stat-num">${y.losses||0}</span>
              <span class="stat-lbl">Losses</span>
            </div>
            <div class="lounge-stat-card">
              <span class="stat-num">${y.draws||0}</span>
              <span class="stat-lbl">Draws</span>
            </div>
            <div class="lounge-stat-card">
              <span class="stat-num">${y.gamesPlayed>0?Math.round((y.wins||0)/y.gamesPlayed*100):0}%</span>
              <span class="stat-lbl">Win Rate</span>
            </div>
          </div>

          <!-- Section 1: Available Games Cards -->
          <div class="lounge-section">
            <div class="lounge-section-head">
              <h3>🎮 Available Multiplayer Games</h3>
              <p>Voluntary casual competition with colleagues during breaks. Pick a game and challenge any employee!</p>
            </div>

            <div class="lounge-games-grid">
              ${F.map(D=>`
                <div class="lounge-game-card" data-game-id="${D.id}">
                  <div class="game-card-icon">${D.icon}</div>
                  <div class="game-card-content">
                    <h4 class="game-card-title">${u(D.name)}</h4>
                    <p class="game-card-desc">${u(D.desc)}</p>
                    <div class="game-card-meta">
                      <span class="meta-pill">⏱️ ${D.duration}</span>
                      ${D.id==="ludo"||D.id==="dotsboxes"?`<span class="meta-pill">👥 Up to 4 Players</span><span class="meta-pill">${D.id==="dotsboxes"?"🎮 16 Boxes Grid":"🎯 4 Pawns / Base"}</span>`:'<span class="meta-pill">👥 2 Players</span>'}
                    </div>
                  </div>
                  <button class="lounge-card-challenge-btn btn-challenge-game" data-game-id="${D.id}" data-game-title="${u(D.name)}">
                    ${D.id==="dotsboxes"?"⚔️ Play Dots & Boxes (2P–4P)":D.id==="ludo"?"⚔️ Play Ludo (2P–4P)":"⚔️ Challenge Employee"}
                  </button>
                </div>
              `).join("")}
            </div>
          </div>

          <!-- Section 2: Active Matches & Pending Challenges (2-col grid) -->
          <div class="lounge-two-col">
            <!-- Left: Incoming & Sent Challenges -->
            <div class="lounge-card-box">
              <div class="lounge-box-title">
                <span>📬 Game Invitations</span>
                <span class="badge blue">${N.length+A.length} Total</span>
              </div>

              <!-- Incoming -->
              <h5 class="sub-box-title">Incoming Challenges (${N.length})</h5>
              ${N.length===0?'<div class="box-empty-text">No incoming challenges waiting. Start one with a teammate!</div>':`
                  <div class="lounge-invites-list">
                    ${N.map(D=>`
                      <div class="lounge-invite-item incoming">
                        <div class="invite-left">
                          <div class="invite-avatar">${(D.sender.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${u(D.gameTitle)}</span>
                            <span class="invite-sender">from <strong>${u(D.sender.name)}</strong> (${u(D.sender.role)})</span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <button class="btn-invite-accept btn-respond-invite" data-invite-id="${D._id}" data-action="accept">
                            Accept ⚔️
                          </button>
                          <button class="btn-invite-decline btn-respond-invite" data-invite-id="${D._id}" data-action="decline">
                            Decline
                          </button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `}

              <!-- Sent -->
              <h5 class="sub-box-title" style="margin-top: 18px;">Sent Challenges (${A.length})</h5>
              ${A.length===0?'<div class="box-empty-text">No pending outgoing invitations.</div>':`
                  <div class="lounge-invites-list">
                    ${A.map(D=>`
                      <div class="lounge-invite-item outgoing">
                        <div class="invite-left">
                          <div class="invite-avatar">${(D.recipient.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${u(D.gameTitle)}</span>
                            <span class="invite-sender">sent to <strong>${u(D.recipient.name)}</strong></span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <span class="badge amber">Pending</span>
                          <button class="btn-invite-cancel btn-respond-invite" data-invite-id="${D._id}" data-action="cancel">
                            Cancel
                          </button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `}
            </div>

            <!-- Right: Active Matches -->
            <div class="lounge-card-box">
              <div class="lounge-box-title">
                <span>⚡ Active Multiplayer Matches</span>
                <span class="badge green">${J.length} Live</span>
              </div>

              ${J.length===0?'<div class="box-empty-text" style="padding: 24px 0">No active matches in progress right now. Accept an invitation or challenge a teammate to begin!</div>':`
                  <div class="lounge-active-matches-list">
                    ${J.map(D=>{const ne=(D.players||D.gameState?.players||[D.player1,D.player2].filter(Boolean)).filter(le=>le.userId&&le.userId.toString()!==C?.toString()),V=D.player1?.userId?.toString()===C?.toString()?D.player2:D.player1,oe=ne.length>0?ne.map(le=>u(le.name)).join(", "):V?.name?u(V.name):"Colleagues",pe=C&&D.currentTurnUserId&&D.currentTurnUserId.toString()===C.toString();return`
                        <div class="lounge-active-match-card ${pe?"turn-active":""}">
                          <div class="active-match-left">
                            <span class="match-game-icon">${D.gameType==="dotsboxes"?"🎮":D.gameType==="ludo"?"🎲":D.gameType==="chess"?"♟️":"❌"}</span>
                            <div>
                              <div class="match-game-title">${u(D.gameTitle)}</div>
                              <div class="match-opp-text">Opponent(s): <strong>${oe}</strong></div>
                            </div>
                          </div>

                          <div class="active-match-right">
                            <span class="match-turn-tag ${pe?"my-turn":"wait"}">
                              ${pe?"⚡ Your Turn!":"⏳ Opponent Turn"}
                            </span>
                            <button class="btn-resume-match" data-match-id="${D._id}">
                              Resume Match 🎮
                            </button>
                            <button class="btn-delete-match" data-match-id="${D._id}" title="Delete Match">
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                              </svg>
                            </button>
                          </div>
                        </div>
                      `}).join("")}
                  </div>
                `}
            </div>
          </div>

          <!-- Section 3: Recent Completed Matches -->
          <div class="lounge-section" style="margin-top: 24px;">
            <div class="lounge-section-head" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
              <div>
                <h3>📜 Recent Completed Matches</h3>
                <p>Audit results, rematch recent opponents, or review match outcomes.</p>
              </div>
              ${X.length>0?`
                <button class="btn-clear-matches" id="btn-clear-matches" title="Clear all completed matches">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  <span>Clear History</span>
                </button>
              `:""}
            </div>

            ${X.length===0?'<div class="box-empty-text">No recently completed matches found.</div>':`
                <div class="lounge-recent-matches-grid">
                  ${X.map(D=>{const ne=C&&D.player1.userId.toString()===C.toString()?D.player2:D.player1,V=C&&D.winnerId&&D.winnerId.toString()===C.toString(),oe=D.status==="draw";return`
                      <div class="recent-match-card">
                        <div class="recent-card-head">
                          <span class="recent-game-title">${u(D.gameTitle)}</span>
                          <span class="recent-date">${T(D.completedAt||D.updatedAt)}</span>
                          <button class="btn-delete-match mini" data-match-id="${D._id}" title="Delete Match Record">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                        <div class="recent-card-body">
                          <div>Opponent: <strong>${u(ne.name)}</strong></div>
                          <div class="recent-outcome ${V?"win":oe?"draw":"loss"}">
                            ${V?"🏆 VICTORY":oe?"🤝 DRAW":"DEFEAT"}
                            <span style="font-size:11px;font-weight:normal;color:var(--text-3)">(${u(D.winningReason||D.status)})</span>
                          </div>
                        </div>
                        <div style="display:flex;gap:8px;margin-top:4px;">
                          <button class="btn-recent-rematch" data-match-id="${D._id}" style="flex:1;">
                            🔄 Rematch
                          </button>
                          <button class="btn-delete-match text-btn" data-match-id="${D._id}" title="Delete Match Record">
                            Delete
                          </button>
                        </div>
                      </div>
                    `}).join("")}
                </div>
              `}
          </div>
        </div>
      `,E()}catch(a){s.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">⚠️</div>
          <h4>Failed to load Games Arena</h4>
          <p>${u(a.message)}</p>
        </div>
      `}}}function E(){n.querySelectorAll(".btn-challenge-game").forEach(s=>{s.onclick=()=>{const a=s.dataset.gameId;L(a)}}),n.querySelectorAll(".btn-respond-invite").forEach(s=>{s.onclick=async()=>{const a=s.dataset.inviteId,y=s.dataset.action;await j(a,y),await w()}}),n.querySelectorAll(".btn-resume-match").forEach(s=>{s.onclick=()=>{const a=s.dataset.matchId;I(a)}}),n.querySelectorAll(".btn-recent-rematch").forEach(s=>{s.onclick=async()=>{const a=s.dataset.matchId;try{s.disabled=!0;const y=await $e(`/bonding/matches/${a}/action`,{action:"rematch"});y.match&&(S("Rematch created! Opening arena ⚔️","success"),I(y.match._id))}catch(y){S(y.message||"Could not start rematch","error")}finally{s.disabled=!1}}}),n.querySelectorAll(".btn-delete-match").forEach(s=>{s.onclick=async a=>{a.stopPropagation();const y=s.dataset.matchId;if(confirm("Are you sure you want to delete this match record?"))try{s.disabled=!0,await rt(`/bonding/matches/${y}`),S("Match deleted successfully","success"),await w()}catch(F){S(F.message||"Failed to delete match","error")}finally{s.disabled=!1}}});const d=n.querySelector("#btn-clear-matches");d&&(d.onclick=async()=>{if(confirm("Are you sure you want to delete all completed matches in history?"))try{d.disabled=!0,await rt("/bonding/matches?filter=completed"),S("Completed matches history cleared","success"),await w()}catch(s){S(s.message||"Failed to clear matches","error")}finally{d.disabled=!1}})}function L(d=null,s=null){const a=n.querySelector("#bonding-modals-root"),y=e?._id||e?.id,F=new Set(["employee","admin","superadmin"]),N=r.filter(V=>!V.isSelf&&V._id.toString()!==y?.toString()&&F.has(V.role));let A=d||"dotsboxes",J=s?s.toString():null,X=2,C=J?[J]:[],D="none";function G(){const V=N.find(he=>he._id.toString()===J),oe=A==="dotsboxes"||A==="ludo",pe=X-1,le=C.length===pe;a.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card challenge-flow-modal">
            <div class="bonding-modal-header">
              <h3>⚔️ ${A==="dotsboxes"?"Play Dots & Boxes (2P, 3P, 4P)":A==="ludo"?"Play Ludo (2P, 3P, 4P)":"Multiplayer Game Challenge"}</h3>
              <button class="bonding-modal-close">&times;</button>
            </div>

            <div class="bonding-modal-body">
              <!-- Step 1: Select Game -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">Step 1 — Choose Game</div>
                <div class="game-select-pills">
                  <button class="game-pill-btn ${A==="dotsboxes"?"active":""}" data-game="dotsboxes">
                    <span>🎮</span> <span>Dots & Boxes</span>
                  </button>
                  <button class="game-pill-btn ${A==="ludo"?"active":""}" data-game="ludo">
                    <span>🎲</span> <span>Ludo Royale</span>
                  </button>
                  <button class="game-pill-btn ${A==="tictactoe"?"active":""}" data-game="tictactoe">
                    <span>❌</span> <span>Tic-Tac-Toe</span>
                  </button>
                </div>
              </div>

              <!-- MULTIPLAYER: Step 2 Player Count Selector (2P, 3P, 4P) -->
              ${oe?`
                <div class="flow-step-box">
                  <div class="flow-step-lbl">Step 2 — Select Player Mode</div>
                  <div class="ludo-mode-pills">
                    <button class="ludo-mode-btn ${X===2?"active":""}" data-count="2">
                      👥 2P Duel (1v1)
                    </button>
                    <button class="ludo-mode-btn ${X===3?"active":""}" data-count="3">
                      ⚔️ 3P Battle (3 Players)
                    </button>
                    <button class="ludo-mode-btn ${X===4?"active":""}" data-count="4">
                      👑 4P Royale (4 Players)
                    </button>
                  </div>
                </div>
              `:""}

              <!-- Step: Opponent Selection -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">
                  ${oe?`Step ${oe?3:2} — Select Colleagues to Play With (${C.length}/${pe} Selected) *`:"Step 2 — Select Employee to Challenge *"}
                </div>
                <div class="emp-search-wrap">
                  <input type="text" id="flow-emp-search" placeholder="🔍 Search employee by name or role..." class="bonding-input" />
                </div>

                <div class="eligible-emp-list" id="eligible-emp-list-wrap">
                  ${N.map(he=>{const Me=oe?C.includes(he._id.toString()):J===he._id.toString();return`
                      <div class="eligible-emp-item ${Me?"selected":""}" data-user-id="${he._id}">
                        <div class="emp-item-avatar">${he.name.slice(0,1).toUpperCase()}</div>
                        <div class="emp-item-info">
                          <span class="emp-item-name">${u(he.name)}</span>
                          <span class="emp-item-role">${u(he.role==="superadmin"?"Superadmin":he.role==="admin"?"Admin":"Employee")} · ${u(he.email||"")}</span>
                        </div>
                        <button class="btn-select-opponent ${Me?"active":""}">
                          ${Me?"Selected ✓":"Select"}
                        </button>
                      </div>
                    `}).join("")}
                </div>
              </div>

              <!-- Confirmation Card -->
              <div class="flow-confirmation-card">
                <div class="confirm-head">Match Summary:</div>
                <div class="confirm-body">
                  <div><strong>Game:</strong> ${A==="dotsboxes"?`🎮 Dots & Boxes (${X} Players)`:A==="ludo"?`🎲 Ludo (${X} Players · 4 Pawns)`:"❌ Tic-Tac-Toe Challenge"}</div>
                  ${oe?`
                    <div><strong>Opponents:</strong> ${C.length>0?C.map(he=>{const Me=N.find(ee=>ee._id.toString()===he);return Me?`<strong>${u(Me.name)}</strong>`:"Colleague"}).join(", "):'<span style="color:#ef4444">⚠️ Please select '+pe+" colleague(s)</span>"}</div>
                  `:`
                    <div><strong>Opponent:</strong> ${V?`<strong>${u(V.name)}</strong> (${u(V.role)})`:'<span style="color:#ef4444">⚠️ No employee selected yet</span>'}</div>
                  `}
                </div>
              </div>
            </div>

            <div class="bonding-modal-footer">
              <button class="bonding-btn-secondary" id="btn-cancel-challenge-flow">Cancel</button>
              <button class="bonding-btn-primary" id="btn-submit-challenge-flow" ${(oe?!le:!J)?"disabled":""}>
                ${A==="dotsboxes"?`Start ${X}P Dots & Boxes 🎮`:A==="ludo"?`Start ${X}P Ludo Match 🎲`:"Send Challenge 🚀"}
              </button>
            </div>
          </div>
        </div>
      `,ne()}function ne(){a.querySelector(".bonding-modal-close").onclick=()=>{a.innerHTML=""},a.querySelector("#btn-cancel-challenge-flow").onclick=()=>{a.innerHTML=""},a.querySelectorAll(".game-pill-btn").forEach(pe=>{pe.onclick=()=>{A=pe.dataset.game,G()}}),a.querySelectorAll(".ludo-mode-btn").forEach(pe=>{pe.onclick=()=>{X=Number(pe.dataset.count),C=C.slice(0,X-1),G()}});const V=a.querySelector("#flow-emp-search");V&&(V.oninput=pe=>{const le=pe.target.value.toLowerCase().trim();a.querySelectorAll(".eligible-emp-item").forEach(he=>{const Me=he.textContent.toLowerCase();he.style.display=Me.includes(le)?"flex":"none"})}),a.querySelectorAll(".eligible-emp-item").forEach(pe=>{pe.onclick=()=>{const le=pe.dataset.userId;if(A==="dotsboxes"||A==="ludo"){const Me=X-1;C.includes(le)?C=C.filter(ee=>ee!==le):C.length<Me?C.push(le):C[Me-1]=le}else J=le;G()}});const oe=a.querySelector("#btn-submit-challenge-flow");oe&&(oe.onclick=async()=>{if(A==="dotsboxes"){const pe=X-1;if(C.length<pe){S(`Please select ${pe} colleague(s) to play with`,"warning");return}try{oe.disabled=!0,oe.textContent="Launching Dots & Boxes...";const le=await $e("/bonding/matches/instant-dotsboxes",{playerCount:X,targetUserIds:C});a.innerHTML="",S(`Dots & Boxes match started (${X} Players)! 🎮`,"success"),le&&le._id&&I(le._id)}catch(le){S(le.message||"Failed to start Dots & Boxes match","error"),oe.disabled=!1,oe.textContent=`Start ${X}P Dots & Boxes 🎮`}return}if(A==="ludo"){const pe=X-1;if(C.length<pe){S(`Please select ${pe} colleague(s) to play with`,"warning");return}try{oe.disabled=!0,oe.textContent="Launching Match...";const le=await $e("/bonding/matches/instant-ludo",{playerCount:X,targetUserIds:C});a.innerHTML="",S(`Ludo match started (${X} Players)! 🎲`,"success"),le&&le._id&&I(le._id)}catch(le){S(le.message||"Failed to start Ludo match","error"),oe.disabled=!1,oe.textContent=`Start ${X}P Ludo Match 🎲`}return}if(!J){S("Please select an employee to challenge","warning");return}try{oe.disabled=!0,oe.textContent="Sending Challenge...",await $e("/bonding/invitations",{gameType:A,targetUserId:J,matchSettings:{timerMode:D},channelId:null}),S("Game challenge delivered to personal chat! Awaiting acceptance ⚔️","success"),a.innerHTML="",await loadChannels();const pe=m.find(le=>le.type==="direct"&&le.members?.some(he=>(he.userId||he._id)?.toString()===J));pe?selectChannel(pe):c&&await ae(c._id),b==="lounge_games"&&await w()}catch(pe){S(pe.message||"Could not send challenge","error"),oe.disabled=!1,oe.textContent="Send Challenge 🚀"}})}G()}async function j(d,s){if(!(!d||!s))try{const a=await Ut(`/bonding/invitations/${d}/respond`,{action:s});s==="accept"?(S("Challenge accepted! Entering match arena ⚔️","success"),a.match&&I(a.match._id)):s==="decline"?(S("Challenge declined","info"),n.querySelectorAll(`[data-invite-id="${d}"]`).forEach(y=>{const F=y.closest(".lounge-invite-item")||y.closest(".bonding-msg-row");F&&F.remove()})):s==="cancel"&&(S("Challenge cancelled","info"),n.querySelectorAll(`[data-invite-id="${d}"]`).forEach(y=>{const F=y.closest(".lounge-invite-item")||y.closest(".bonding-msg-row");F&&F.remove()})),c&&await ae(c._id),b==="lounge_games"&&await w()}catch(a){S(a.message||"Action failed","error")}}async function I(d){if(!d)return;H=d,f&&clearInterval(f);const s=n.querySelector("#bonding-modals-root");let a=null,y=null,F=[],N="",A=null,J=!1,X=!1,C=0;function D(ee){return ee?JSON.stringify({status:ee.status,turn:ee.currentTurnUserId?.toString(),turnColor:ee.turn,movesCount:ee.moves?.length,dice:ee.gameState?.dice,rolled:ee.gameState?.rolled,lastRoll:ee.gameState?.lastRoll,lastRollColor:ee.gameState?.lastRollColor,lastRollBy:ee.gameState?.lastRollBy,lastActionText:ee.gameState?.lastActionText,tokens:ee.gameState?.tokens,board:ee.gameState?.board,grid:ee.gameState?.grid,fen:ee.gameState?.fen,hLines:ee.gameState?.hLines,vLines:ee.gameState?.vLines,boxes:ee.gameState?.boxes,scores:ee.gameState?.scores,draw:ee.drawOfferedBy?.toString(),rematchOfferedBy:ee.rematchOfferedBy?.toString(),rematchDeclined:!!ee.rematchDeclined}):""}async function G(){try{return a=await Le(`/bonding/matches/${d}`),a}catch(ee){return S(ee.message||"Could not load match","error"),ne(),null}}if(a=await G(),!a)return;N=D(a);function ne(){f&&clearInterval(f),A&&clearTimeout(A),J=!1,H=null,s.innerHTML="",b==="lounge_games"&&w(!0),c&&ae(c._id,!0)}f=setInterval(async()=>{if(!H||H!==d){clearInterval(f);return}if(!(X&&Date.now()-C<2500))try{const ee=await Le(`/bonding/matches/${d}`);if(!ee)return;const Ie=D(ee);if(Ie!==N){if(N=Ie,a=ee,ee.rematchDeclined){S("Rematch was declined","info"),ne();return}V()}}catch{}},800);function V(){if(!a)return;const ee=e?._id||e?.id,Ie=ee&&a.player1?.userId?.toString()===ee.toString(),_e=Ie?a.player1:a.player2||a.player1,se=Ie&&a.player2||a.player1,ye=ee&&a.currentTurnUserId&&a.currentTurnUserId.toString()===ee.toString(),Se=a.status!=="active";let Ve=[];a.gameState?.players&&Array.isArray(a.gameState.players)&&a.gameState.players.length>0?Ve=a.gameState.players:Ve=[a.player1,a.player2].filter(Boolean);const Ke=[{emoji:"🐻",name:"Gentle Bear"},{emoji:"🦌",name:"Clever Deer"},{emoji:"🦊",name:"Swift Fox"},{emoji:"🦁",name:"Mighty Lion"}];s.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card game-arena-modal arena-split-layout">
            <!-- Dedicated Top-Right Close Button -->
            <button class="arena-close-btn" id="btn-close-arena" title="Exit Match">&times;</button>

            <!-- Left Sidebar Panel with Players & Controls -->
            <aside class="arena-sidebar-panel">
              <div class="arena-sidebar-players">
                ${Ve.map((fe,He)=>{const We=Ke[He]||{emoji:"🎮",name:"Challenger"},je=fe.userId&&ee&&fe.userId.toString()===ee.toString();let Te=!1,Oe="✕";if(a.gameType==="tictactoe"){const ce=fe.assignedRole||(He===0?"X":"O");Te=(a.turn===ce||a.currentTurnUserId&&fe.userId&&a.currentTurnUserId.toString()===fe.userId.toString())&&!Se,Oe=ce==="O"?"◯":"✕"}else if(a.gameType==="dotsboxes"){const ce=a.turn||a.gameState?.turnColor;Te=(fe.color&&fe.color===ce||a.gameState?.turnIndex!==void 0&&a.gameState.turnIndex===He||a.currentTurnUserId&&fe.userId&&a.currentTurnUserId.toString()===fe.userId.toString())&&!Se,Oe="⏹"}else if(a.gameType==="ludo"){const ce=a.turn||a.gameState?.turnColor;Te=(fe.color&&fe.color===ce||a.currentTurnUserId&&fe.userId&&a.currentTurnUserId.toString()===fe.userId.toString())&&!Se,Oe="🎲"}else{const ce=fe.assignedRole||(He===0?"white":"black");Te=(a.turn===ce||a.currentTurnUserId&&fe.userId&&a.currentTurnUserId.toString()===fe.userId.toString())&&!Se,Oe="♟"}let _="";a.gameType==="dotsboxes"&&a.gameState?.scores?_=` · ${a.gameState.scores[fe.color]||0} pts`:a.gameType==="ludo"&&a.gameState?.tokens&&(_=` · ${(a.gameState.tokens[fe.color]||[]).filter(Re=>Re.step>=57).length}/4 Home`);const U=fe.name?fe.name:We.name,h=je?"You":"Opponent";return`
                    <div class="game-sidebar-player-row ${Te?"active-turn":""}">
                      <div class="turn-indicator-slot">
                        ${Te?`
                          <div class="turn-pointer-pill">
                            <span class="pill-sym">${Oe}</span>
                            <span class="pill-txt">Turn</span>
                          </div>
                        `:""}
                      </div>
                      <div class="game-player-avatar-circle p-color-${He}">
                        <span class="avatar-emoji">${We.emoji}</span>
                      </div>
                      <div class="game-player-meta">
                        <div class="game-player-name" title="${u(U)}">${u(U)}</div>
                        <div class="game-player-role">${h}${_}</div>
                      </div>
                    </div>
                  `}).join("")}
              </div>

              <!-- Sidebar Bottom Footer -->
              <div class="arena-sidebar-footer">
                <div class="game-code-display">Game code: <strong>${(a._id||"7370").slice(-4).toUpperCase()}</strong></div>
                <div class="arena-sidebar-divider"></div>
                <div class="arena-sidebar-actions">
                  ${Se?`
                    <button class="sidebar-action-item danger" id="btn-arena-delete-match" type="button" title="Delete Match">
                      <span class="action-icon">🗑️</span>
                      <span>Delete Match</span>
                    </button>
                  `:`
                    <button class="sidebar-action-item" id="btn-arena-draw" type="button" title="Offer Draw to Opponent">
                      <span class="action-icon">🤝</span>
                      <span>Offer Draw</span>
                    </button>
                    <button class="sidebar-action-item" id="btn-arena-resign" type="button" title="Surrender Match">
                      <span class="action-icon">🏳️</span>
                      <span>Surrender</span>
                    </button>
                  `}
                  <button class="sidebar-action-item" id="btn-sidebar-leave" type="button" title="Exit Match">
                    <span class="action-icon">🚪</span>
                    <span>Leave Game</span>
                  </button>
                </div>
              </div>
            </aside>

            <!-- Right Main Arena Canvas -->
            <main class="arena-main-content">
              <!-- Draw Offer Notification -->
              ${a.drawOfferedBy&&a.drawOfferedBy.toString()!==ee?.toString()&&!Se?`
                <div class="arena-draw-offer-banner">
                  <span>🤝 ${u(se?.name||"Opponent")} has offered a draw. Accept?</span>
                  <div style="display:flex;gap:8px;">
                    <button class="btn-accept-draw" id="btn-confirm-accept-draw">Accept Draw</button>
                    <button class="btn-decline-draw" id="btn-confirm-decline-draw">Decline</button>
                  </div>
                </div>
              `:""}

              <!-- Main Playing Board -->
              <div class="arena-board-wrap">
                ${a.gameType==="dotsboxes"?oe(Ie):""}
                ${a.gameType==="chess"?pe(Ie):""}
                ${a.gameType==="tictactoe"?le():""}
                ${a.gameType==="ludo"?he(Ie):""}
              </div>

              <!-- Match Result Banner (When finished) -->
              ${Se?`
                <div class="arena-game-over-banner">
                  <div class="game-over-icon">${a.winnerId&&a.winnerId.toString()===ee?.toString()?"🏆":a.status==="draw"?"🤝":"🎖️"}</div>
                  <div class="game-over-text">
                    <h4>${a.winnerId&&a.winnerId.toString()===ee?.toString()?"VICTORY!":a.status==="draw"?"STALEMATE / DRAW":`${u(a.winnerName)} Wins!`}</h4>
                    <p>Reason: ${u(a.winningReason||"Match concluded")}</p>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    ${a.rematchOfferedBy&&a.rematchOfferedBy.toString()===ee?.toString()?`
                      <div class="game-pending-text" style="font-size:12px;color:var(--text-2);padding:6px 12px;background:rgba(255,255,255,0.06);border-radius:var(--r-md);border:1px solid rgba(255,255,255,0.1);">
                        ⏳ Rematch requested. Waiting for opponent...
                      </div>
                    `:a.rematchOfferedBy?`
                      <button class="btn-arena-rematch" id="btn-arena-accept-rematch" style="background:#10b981;border-color:#10b981;">
                        ✅ Accept Rematch
                      </button>
                      <button class="btn-arena-action" id="btn-arena-decline-rematch" style="border:1px solid rgba(255,255,255,0.15);">
                        ❌ Decline
                      </button>
                    `:`
                      <button class="btn-arena-rematch" id="btn-arena-rematch-action">
                        🔄 Request Rematch
                      </button>
                    `}
                    <button class="btn-arena-action danger" id="btn-arena-delete-match-ended">
                      🗑️ Delete Match
                    </button>
                  </div>
                </div>
              `:""}
            </main>
          </div>
        </div>
      `,Me(ye,Ie,_e)}function oe(ee,Ie,_e){const se=a.gameState||{},ye=se.rows||4,Se=se.cols||4,Ve=se.players||[{...a.player1,color:"red",assignedRole:"red"},{...a.player2,color:"blue",assignedRole:"blue"}],Ke=se.activeColors||["red","blue"],fe=a.turn||se.turnColor||"red",He=e?._id||e?.id,je=(Ve.find(we=>we.userId&&we.userId.toString()===He?.toString())||Ve[0])?.color||(ee?"red":"blue"),Te=je===fe&&a.status==="active",Oe=se.scores||{red:0,blue:0,green:0,amber:0},_=se.hLines||Array(ye+1).fill(null).map(()=>Array(Se).fill(null)),U=se.vLines||Array(ye).fill(null).map(()=>Array(Se+1).fill(null)),h=se.boxes||Array(ye).fill(null).map(()=>Array(Se).fill(null)),ce={red:{name:"Red",hex:"#ef4444",light:"rgba(239,68,68,0.18)",border:"#f87171"},blue:{name:"Blue",hex:"#3b82f6",light:"rgba(59,130,246,0.18)",border:"#60a5fa"},green:{name:"Green",hex:"#10b981",light:"rgba(16,185,129,0.18)",border:"#34d399"},amber:{name:"Amber",hex:"#f59e0b",light:"rgba(245,158,11,0.18)",border:"#fbbf24"}},de=Ve.find(we=>we.color===fe),Re=de?u(de.name):fe.toUpperCase();let K=[];for(let we=0;we<=ye*2;we++)for(let ve=0;ve<=Se*2;ve++){const Ne=we%2===0,bt=ve%2===0;if(Ne&&bt)K.push(`
              <div class="dots-cell dot-intersection" data-r="${we/2}" data-c="${ve/2}">
                <span class="dots-dot"></span>
              </div>
            `);else if(Ne&&!bt){const Ee=we/2,Fe=Math.floor(ve/2),Ae=_[Ee]&&_[Ee][Fe],Z=!!Ae,Ye=Ae?.color||"",ze=Te&&!Z&&a.status==="active";K.push(`
              <div 
                class="dots-cell dots-line h-line ${Z?"drawn color-"+Ye:""} ${ze?"clickable my-color-"+je:""}"
                data-type="h" 
                data-r="${Ee}" 
                data-c="${Fe}"
                role="button"
                tabindex="${ze?"0":"-1"}"
                title="${Z?`Drawn by ${u(Ae.player||Ye)}`:ze?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else if(!Ne&&bt){const Ee=Math.floor(we/2),Fe=ve/2,Ae=U[Ee]&&U[Ee][Fe],Z=!!Ae,Ye=Ae?.color||"",ze=Te&&!Z&&a.status==="active";K.push(`
              <div 
                class="dots-cell dots-line v-line ${Z?"drawn color-"+Ye:""} ${ze?"clickable my-color-"+je:""}"
                data-type="v" 
                data-r="${Ee}" 
                data-c="${Fe}"
                role="button"
                tabindex="${ze?"0":"-1"}"
                title="${Z?`Drawn by ${u(Ae.player||Ye)}`:ze?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else{const Ee=Math.floor(we/2),Fe=Math.floor(ve/2),Ae=h[Ee]&&h[Ee][Fe],Z=!!Ae,Ye=Ae?.owner||"",ze=Ae?.ownerName?Ae.ownerName.charAt(0).toUpperCase():Ye.charAt(0).toUpperCase();K.push(`
              <div class="dots-cell dots-box ${Z?"claimed color-"+Ye:""}" data-br="${Ee}" data-bc="${Fe}">
                ${Z?`
                  <div class="dots-box-claim-badge">
                    <span class="box-owner-initial">${ze}</span>
                    <span class="box-score-tag">+1</span>
                  </div>
                `:""}
              </div>
            `)}}return`
        <div class="dotsboxes-arena-layout">
          <!-- Scoreboard Header for up to 4 Players -->
          <div class="dotsboxes-scoreboard">
            ${Ke.map(we=>{const ve=Ve.find(Fe=>Fe.color===we)||{name:ce[we].name},Ne=fe===we&&a.status==="active",bt=ve.userId&&ve.userId.toString()===He?.toString(),Ee=Oe[we]||0;return`
                <div class="dots-player-card ${we} ${Ne?"is-turn-active":""}">
                  <div class="dots-player-header">
                    <span class="dots-player-dot" style="background:${ce[we].hex}"></span>
                    <span class="dots-player-name">${u(ve.name)} ${bt?"(You)":""}</span>
                    ${Ne?'<span class="dots-turn-pill">TURN</span>':""}
                  </div>
                  <div class="dots-player-score">
                    <span class="score-val" style="color:${ce[we].hex}">${Ee}</span>
                    <span class="score-lbl">boxes</span>
                  </div>
                </div>
              `}).join("")}
          </div>

          <!-- Board Grid Container (9x9) -->
          <div class="dotsboxes-board-wrapper">
            <div class="dotsboxes-grid">
              ${K.join("")}
            </div>
          </div>

          <!-- Console & Status Bar -->
          <div class="dotsboxes-console-bar">
            <div class="dots-guidance ${Te?"highlight":""}">
              ${Te?`👉 It is your turn (<strong>${ce[je].name}</strong>)! Click any open line between two dots to draw.`:`⏳ Waiting for <strong>${Re}</strong> (<strong>${ce[fe]?.name||fe}</strong>) to draw a line...`}
            </div>
            <div class="dots-caption">
              ${u(se.lastActionText||"Connect 4 sides to claim a box and earn a bonus turn!")}
            </div>
          </div>
        </div>
      `}function pe(ee){const Ie=a.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",_e=new Aa(Ie),se=ee?a.player1.assignedRole==="white":a.player2.assignedRole==="white",ye={p:"♟",r:"♜",n:"♞",b:"♝",q:"♛",k:"♚",P:"♙",R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔"},Se=se?["a","b","c","d","e","f","g","h"]:["h","g","f","e","d","c","b","a"],Ve=se?[8,7,6,5,4,3,2,1]:[1,2,3,4,5,6,7,8];let Ke='<div class="chess-board-grid">';for(const We of Ve)for(const je of Se){const Te=`${je}${We}`,Oe=_e.get(Te),_=(je.charCodeAt(0)-97+We)%2!==0,U=y===Te,h=F.includes(Te),ce=Oe?Oe.color==="w"?ye[Oe.type.toUpperCase()]:ye[Oe.type]:"";Ke+=`
            <div class="chess-sq ${_?"light":"dark"} ${U?"selected":""} ${h?"legal-dot":""}" data-square="${Te}">
              ${ce?`<span class="chess-piece ${Oe.color==="w"?"white-piece":"black-piece"}">${ce}</span>`:""}
            </div>
          `}Ke+="</div>";const He=(a.moves||[]).map(We=>`
        <span class="chess-move-token">${We.moveNum}. ${We.moveData?.san||""}</span>
      `).join(" ");return`
        <div class="chess-arena-layout">
          ${Ke}
          <div class="chess-sidebar-notation">
            <div class="notation-head">Move Notation</div>
            <div class="notation-feed">${He||'<span class="muted">No moves yet</span>'}</div>
          </div>
        </div>
      `}function le(){const ee=a.gameState?.board||Array(9).fill(null),Ie=a.winningCells||[];return`
        <div class="ttt-modern-court">
          <div class="ttt-modern-grid">
            ${ee.map((_e,se)=>{const ye=Ie.includes(se);let Se="";return _e==="X"?Se=`
                  <svg class="ttt-svg-symbol x" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <line x1="15" y1="15" x2="43" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                    <line x1="43" y1="15" x2="15" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                  </svg>
                `:_e==="O"&&(Se=`
                  <svg class="ttt-svg-symbol o" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <circle cx="29" cy="29" r="16" stroke="#FF2A5F" stroke-width="8" fill="none"/>
                  </svg>
                `),`
                <div class="ttt-cell ttt-modern-tile ${_e?"filled":"empty"} ${ye?"win-cell":""}" data-cell-idx="${se}">
                  ${Se}
                </div>
              `}).join("")}
          </div>
        </div>
      `}function he(ee,Ie,_e){const se=a.gameState||{},ye=se.activeColors||["red","green"],Se=se.players||[{...a.player1,color:"red",assignedRole:"red",isBot:!1},{...a.player2,color:"green",assignedRole:"green",isBot:!1}],Ve=se.tokens||{},Ke=l=>{const k=Ve[l]||(l==="red"?se.p1Tokens:l==="green"?se.p2Tokens:[])||[];return Array.from({length:4},(Q,ie)=>k[ie]||{id:ie,step:-1})},fe=Ke("red"),He=Ke("green"),We=Ke("yellow"),je=Ke("blue"),Te=e?._id||e?.id,_=(Se.find(l=>l.userId&&l.userId.toString()===Te?.toString())||Se[0])?.color||(ee?"red":"green"),U=se.turnColor||a.turn||"red",h=_===U&&a.status==="active",ce=!!se.rolled,de=se.dice,Re=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]],K=[[7,1],[7,2],[7,3],[7,4],[7,5]],we=[[1,7],[2,7],[3,7],[4,7],[5,7]],ve=[[7,13],[7,12],[7,11],[7,10],[7,9]],Ne=[[13,7],[12,7],[11,7],[10,7],[9,7]],bt=[0,8,13,21,26,34,39,47];function Ee(l,k){return k<0?null:k>=56?l==="red"?[7,6]:l==="green"?[6,7]:l==="yellow"?[7,8]:[8,7]:l==="red"?k<=50?Re[k]:K[k-51]:l==="green"?k<=50?Re[(13+k)%52]:we[k-51]:l==="yellow"?k<=50?Re[(26+k)%52]:ve[k-51]:k<=50?Re[(39+k)%52]:Ne[k-51]}function Fe(l,k){return l!==_||!h||!ce||!de||a.status!=="active"?!1:k.step===-1?de===6:k.step>=0&&k.step+de<=56}const Ae={},Z=(l,k)=>{k.forEach(Q=>{if(Q.step>=0&&Q.step<56){const ie=Ee(l,Q.step);if(ie){const ke=ie[0]+","+ie[1];(Ae[ke]=Ae[ke]||[]).push({color:l,id:Q.id,step:Q.step,movable:Fe(l,Q)})}}})};ye.includes("red")&&Z("red",fe),ye.includes("green")&&Z("green",He),ye.includes("yellow")&&Z("yellow",We),ye.includes("blue")&&Z("blue",je);const Ye={};Re.forEach(([l,k],Q)=>{Ye[l+","+k]=Q});const ze={};K.forEach(([l,k],Q)=>{ze[l+","+k]=Q+1});const tt={};we.forEach(([l,k],Q)=>{tt[l+","+k]=Q+1});const vt={};ve.forEach(([l,k],Q)=>{vt[l+","+k]=Q+1});const Gt={};Ne.forEach(([l,k],Q)=>{Gt[l+","+k]=Q+1});const Wt=[];for(let l=0;l<15;l++)for(let k=0;k<15;k++){if(l<6&&k<6||l<6&&k>8||l>8&&k<6||l>8&&k>8||l>=6&&l<=8&&k>=6&&k<=8)continue;const Q=l+","+k,ie=Ye[Q],ke=ie!==void 0&&bt.includes(ie),ct=l===6&&k===1,ft=l===1&&k===8,dt=l===8&&k===13,Kt=l===13&&k===6,qa=ze[Q],Ma=tt[Q],ja=vt[Q],Ra=Gt[Q];let yt="ludo-cell";ct?yt+=" cell-red-start":ft?yt+=" cell-green-start":dt?yt+=" cell-yellow-start":Kt?yt+=" cell-blue-start":qa?yt+=" cell-red-stretch":Ma?yt+=" cell-green-stretch":ja?yt+=" cell-yellow-stretch":Ra?yt+=" cell-blue-stretch":ke&&(yt+=" cell-safe-star");const Na=Ae[Q]||[];Wt.push(`
            <div class="${yt}" style="grid-row:${l+1};grid-column:${k+1}" data-pos="${Q}">
              ${ke?'<span class="cell-star-glyph">⭐</span>':""}
              ${ct||ft||dt||Kt?'<span class="cell-arrow-glyph">➔</span>':""}
              ${Na.map(Dt=>`
                <div class="ludo-token token-${Dt.color} ${Dt.movable?"movable":""}" data-token-id="${Dt.id}" data-color="${Dt.color}" title="${Dt.color.toUpperCase()} Pawn ${Dt.id+1}">
                  <span>${Dt.id+1}</span>
                </div>
              `).join("")}
            </div>
          `)}function ta(l,k=!1){if(k||!l)return`
            <div class="ludo-direct-number-box num-prompt" role="img" aria-label="Dice ready">
              <span class="ludo-direct-num prompt-icon" style="font-size:30px;line-height:1;">🎲</span>
            </div>
          `;const Q=Math.max(1,Math.min(6,Number(l)||1));return`
          <div class="ludo-direct-number-box num-${Q}" role="img" aria-label="Number ${Q}">
            <span class="ludo-direct-num">${Q}</span>
          </div>
        `}function It(l,k,Q,ie,ke){const ct=`${l}-yard`;if(!Q)return`
            <div class="ludo-yard ${ct}">
              <div class="yard-box decorative">
                <div class="yard-title">${k} (Inactive)</div>
              </div>
            </div>
          `;const ft=ke.filter(dt=>dt.step===56).length;return`
          <div class="ludo-yard ${ct} ${U===l?"yard-active-turn":""}">
            <div class="yard-box">
              <div class="yard-title">
                <span>${k}</span>
                ${ft>0?`<span class="yard-home-badge" title="${ft} of 4 pawns reached Home!">👑 ${ft}/4 Home</span>`:""}
                ${ie?`<small class="yard-player-lbl">${u(ie.name)}${ie.isBot?" 🤖":""}</small>`:""}
              </div>
              <div class="yard-slots">
                ${ke.map((dt,Kt)=>`
                  <div class="yard-token-slot ${dt.step===56?"slot-home":""}">
                    ${dt.step===-1?`
                      <div class="ludo-token token-${l} ${Fe(l,dt)?"movable":""}" data-token-id="${dt.id}" data-color="${l}" title="${l.toUpperCase()} Pawn ${dt.id+1}">
                        <span>${dt.id+1}</span>
                      </div>
                    `:dt.step===56?`
                      <div class="ludo-token token-reached-home token-${l}" title="${l.toUpperCase()} Pawn ${dt.id+1} Reached Home! 👑">
                        <span class="home-crown-mini">👑</span>
                        <span>${dt.id+1}</span>
                      </div>
                    `:`<span class="slot-empty">${Kt+1}</span>`}
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `}const Bt=Se.find(l=>l.color==="red"),Vt=Se.find(l=>l.color==="green"),aa=Se.find(l=>l.color==="yellow"),ia=Se.find(l=>l.color==="blue"),qt=Se.find(l=>l.color===U)||(U==="red"?Bt:Vt),kt=qt?u(qt.name):U.toUpperCase(),na={red:"🔴",green:"🟢",yellow:"🟡",blue:"🔵"}[U]||"🔴",mt=!!(ce&&(de||se.lastRoll&&se.lastRollColor===U)),wt=de||(mt?se.lastRoll:null),Pt=h&&!mt&&a.status==="active",$=Ke(_).filter(l=>Fe(_,l));return`
        <div class="ludo-arena-layout">
          <div class="ludo-board-grid">
            <!-- 1. Red Base Yard (Top-Left 6x6) -->
            ${It("red","🔴 Red Base",ye.includes("red"),Bt,fe)}

            <!-- 2. Green Base Yard (Top-Right 6x6) -->
            ${It("green","🟢 Green Base",ye.includes("green"),Vt,He)}

            <!-- 3. Blue Base Yard (Bottom-Left 6x6) -->
            ${It("blue","🔵 Blue Base",ye.includes("blue"),ia,je)}

            <!-- 4. Yellow Base Yard (Bottom-Right 6x6) -->
            ${It("yellow","🟡 Yellow Base",ye.includes("yellow"),aa,We)}

            <!-- 5. Center Home Victory Zone (3x3) with celebratory crowned pawns -->
            <div class="ludo-center-home">
              <div class="home-triangle red-tri">
                ${fe.filter(l=>l.step===56).map(l=>`<div class="home-tri-pawn red" title="Red Pawn ${l.id+1} Home! 👑">👑${l.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle green-tri">
                ${He.filter(l=>l.step===56).map(l=>`<div class="home-tri-pawn green" title="Green Pawn ${l.id+1} Home! 👑">👑${l.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle yellow-tri">
                ${We.filter(l=>l.step===56).map(l=>`<div class="home-tri-pawn yellow" title="Yellow Pawn ${l.id+1} Home! 👑">👑${l.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle blue-tri">
                ${je.filter(l=>l.step===56).map(l=>`<div class="home-tri-pawn blue" title="Blue Pawn ${l.id+1} Home! 👑">👑${l.id+1}</div>`).join("")}
              </div>
              <div class="home-center-core">
                <span class="home-crown">🏆</span>
                <div class="home-finished-tokens">
                  ${[...fe.filter(l=>l.step===56).map(l=>({col:"red",id:l.id})),...He.filter(l=>l.step===56).map(l=>({col:"green",id:l.id})),...We.filter(l=>l.step===56).map(l=>({col:"yellow",id:l.id})),...je.filter(l=>l.step===56).map(l=>({col:"blue",id:l.id}))].map(l=>`
                    <div class="tok-home-champion ${l.col}" title="${l.col.toUpperCase()} Pawn ${l.id+1} Reached Home! 👑">
                      <span class="champ-crown">👑</span>
                      <span class="champ-num">${l.id+1}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            </div>

            <!-- 6. All Track Cells -->
            ${Wt.join("")}
          </div>

          <!-- Ludo Action & Interactive Dice Console -->
          <div class="ludo-interactive-console">
            <div class="ludo-dice-interactive-box">
              <div 
                class="ludo-3d-dice ${Pt?"clickable":""} ${mt?"just-rolled":""} border-${U}"
                id="btn-interactive-ludo-dice"
                role="button"
                tabindex="${Pt?"0":"-1"}"
                title="${Pt?"Tap dice to roll!":h?"Choose a pawn to move":mt?`${kt} rolled ${wt}`:`Waiting for ${kt} to roll`}"
                style="${Pt?"cursor:pointer;touch-action:manipulation;":""}"
              >
                ${ta(wt,!mt)}
              </div>
            </div>

            <div class="ludo-console-status-pane">
              <div class="ludo-turn-indicator-bar">
                <span class="ludo-turn-dot ${U}"></span>
                <span class="ludo-turn-player-tag">
                  <strong>${kt}</strong> (${U.toUpperCase()})
                </span>
                ${h?'<span class="badge green" style="font-size:10px;padding:2px 6px;">YOUR TURN</span>':`<span class="badge blue" style="font-size:10px;padding:2px 6px;">OPPONENT'S TURN</span>`}
              </div>

              <div class="ludo-guidance-message ${h&&mt?"highlight":""}">
                ${h&&!mt&&a.status==="active"?"👉 It is your turn! <strong>Click the dice</strong> to roll!":h&&mt&&a.status==="active"?$.length>0?$.length===1?`🎲 Rolled <strong>${wt}</strong>! Auto-advancing single pawn...`:`🎲 Rolled <strong>${wt}</strong>! Tap your <strong>glowing pawn</strong> to move!`:`🎲 Rolled <strong>${wt}</strong>. No legal moves possible — turn passing...`:a.status==="active"?mt?`🎲 ${na} <strong>${kt}</strong> rolled <strong>${wt}</strong>!`:`⏳ Waiting for <strong>${kt}</strong> to roll the dice...`:"🏁 Match Concluded"}
              </div>

              <div class="ludo-last-action-caption">
                ${u(se.lastActionText||"Match live!")}
              </div>
            </div>
          </div>
        </div>
      `}function Me(ee,Ie,_e){const se=s.querySelector("#btn-close-arena");se&&(se.onclick=ne);const ye=s.querySelector("#btn-sidebar-leave");ye&&(ye.onclick=ne);const Se=s.querySelector("#btn-arena-settings");Se&&(Se.onclick=()=>{S(`🎮 ${a.gameTitle} • Code ${(a._id||"7370").slice(-4).toUpperCase()} • Audio & Visual cues enabled`,"info")});const Ve=s.querySelector("#btn-arena-resign");Ve&&(Ve.onclick=async()=>{if(confirm("Are you sure you want to resign this match?"))try{Ve.disabled=!0,await $e(`/bonding/matches/${d}/action`,{action:"resign"}),await G(),V()}catch(_){S(_.message||"Resign failed","error"),Ve.disabled=!1}});const Ke=s.querySelector("#btn-arena-draw");Ke&&(Ke.onclick=async()=>{try{await $e(`/bonding/matches/${d}/action`,{action:"offer_draw"}),S("Draw offer sent to opponent","info"),await G(),V()}catch(_){S(_.message||"Draw offer failed","error")}});const fe=s.querySelector("#btn-confirm-accept-draw");fe&&(fe.onclick=async()=>{try{await $e(`/bonding/matches/${d}/action`,{action:"accept_draw"}),S("Draw agreed!","info"),await G(),V()}catch(_){S(_.message,"error")}});const He=s.querySelector("#btn-confirm-decline-draw");He&&(He.onclick=async()=>{try{await $e(`/bonding/matches/${d}/action`,{action:"decline_draw"}),await G(),V()}catch(_){S(_.message,"error")}}),[s.querySelector("#btn-arena-delete-match"),s.querySelector("#btn-arena-delete-match-ended")].filter(Boolean).forEach(_=>{_.onclick=async()=>{if(confirm("Are you sure you want to permanently delete this match?"))try{_.disabled=!0,await rt(`/bonding/matches/${d}`),S("Match deleted","success"),ne(),b==="lounge_games"&&await w()}catch(U){S(U.message||"Failed to delete match","error"),_.disabled=!1}}});const je=s.querySelector("#btn-arena-rematch-action");je&&(je.onclick=async()=>{try{je.disabled=!0,je.textContent="Requesting...";const _=await $e(`/bonding/matches/${d}/action`,{action:"rematch_request"});_.match&&(a=_.match,N=D(_.match),V(),S("Rematch request sent! Waiting for opponent ⚔️","info"))}catch(_){S(_.message||"Rematch request failed","error"),je.disabled=!1,je.textContent="🔄 Request Rematch"}});const Te=s.querySelector("#btn-arena-accept-rematch");Te&&(Te.onclick=async()=>{try{Te.disabled=!0,Te.textContent="Starting...";const _=await $e(`/bonding/matches/${d}/action`,{action:"rematch_accept"});_.match&&(a=_.match,N=D(_.match),S("Rematch started! Same game is live ⚔️","success"),V())}catch(_){S(_.message||"Could not accept rematch","error"),Te.disabled=!1}});const Oe=s.querySelector("#btn-arena-decline-rematch");if(Oe&&(Oe.onclick=async()=>{try{await $e(`/bonding/matches/${d}/action`,{action:"rematch_decline"}),S("Rematch declined","info"),ne()}catch{ne()}}),a.gameType==="dotsboxes"&&ee&&a.status==="active"&&s.querySelectorAll(".dots-line.clickable").forEach(_=>{_.onclick=async()=>{const U=_.dataset.type,h=_.dataset.r,ce=_.dataset.c;try{_.style.opacity="0.5";const de=await $e(`/bonding/matches/${d}/move`,{type:U,r:h,c:ce});a=de,N=D(de),V()}catch(de){_.style.opacity="1",S(de.message||"Failed to draw line","error")}}}),a.gameType==="chess"&&ee&&a.status==="active"){const _=a.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",U=new Aa(_),h=_e.assignedRole==="white"?"w":"b";s.querySelectorAll(".chess-sq").forEach(ce=>{ce.onclick=async()=>{const de=ce.dataset.square;if(y){if(y===de){y=null,F=[],V();return}if(F.includes(de)){const K=U.get(y);let we;K&&K.type==="p"&&(de.endsWith("8")||de.endsWith("1"))&&(we=prompt("Pawn Promotion! Choose: q (Queen), r (Rook), b (Bishop), n (Knight)","q")||"q");try{const ve={from:y,to:de,promotion:we?we.toLowerCase():void 0};y=null,F=[],a=await $e(`/bonding/matches/${d}/move`,{move:ve}),V()}catch(ve){S(ve.message||"Illegal chess move","error"),y=null,F=[],V()}return}}const Re=U.get(de);Re&&Re.color===h?(y=de,F=U.moves({square:de,verbose:!0}).map(we=>we.to),V()):(y=null,F=[],V())}})}if(a.gameType==="tictactoe"&&ee&&a.status==="active"&&s.querySelectorAll(".ttt-cell.empty").forEach(_=>{_.onclick=async()=>{const U=_.dataset.cellIdx;try{_.style.opacity="0.5",a=await $e(`/bonding/matches/${d}/move`,{cellIndex:Number(U)}),V()}catch(h){S(h.message||"Invalid move","error")}}}),a.gameType==="ludo"&&a.status==="active"){const _=a.gameState||{},U=!!_.rolled,h=_.turnColor||a.turn||"red",ce=!!(U&&(_.dice||_.lastRoll&&_.lastRollColor===h)),de=e?._id||e?.id,Re=_.players||[{...a.player1,color:"red",assignedRole:"red",isBot:!1},{...a.player2,color:"green",assignedRole:"green",isBot:!1}],K=de&&a.player1.userId.toString()===de.toString(),ve=(Re.find(Ae=>Ae.userId&&Ae.userId.toString()===de?.toString())||(K?Re[0]:Re[1]))?.color||(K?"red":"green"),Ne=ve===h&&a.status==="active",bt=Re.find(Ae=>Ae.color===h)||(h==="red"?a.player1:a.player2),Ee=u(bt?.name||(h==="red"?"Player 1":"Player 2")),Fe=s.querySelector("#btn-interactive-ludo-dice");if(Fe){const Ae=async Z=>{if(Z&&(Z.preventDefault(),Z.stopPropagation()),!Ne){S(`${Ee}'s turn right now`,"info");return}if(ce){S("Dice already rolled! Tap your glowing pawn to move.","info");return}if(a.status!=="active"){S("Match has ended","info");return}if(X||Fe.dataset.rolling==="true")return;X=!0,C=Date.now(),Fe.dataset.rolling="true",Fe.classList.add("rolling");let Ye=0;const ze=setInterval(()=>{Ye++;const tt=Math.floor(Math.random()*6)+1;Fe.innerHTML=renderNumberDisplay(tt),Ye>=4&&clearInterval(ze)},50);try{const tt=await $e(`/bonding/matches/${d}/move`,{action:"roll"});clearInterval(ze),a=tt,N=D(tt),V()}catch(tt){clearInterval(ze),S(tt.message||"Failed to roll dice","error"),Fe&&(delete Fe.dataset.rolling,Fe.classList.remove("rolling"))}finally{X=!1}};Fe.onclick=Ae,Fe.onkeydown=Z=>{(Z.key==="Enter"||Z.key===" ")&&(Z.preventDefault(),Ae(Z))}}if(Ne&&ce){const Z=(_.tokens||{})[ve]||[],Ye=_.dice||_.lastRoll||0,ze=Z.filter(tt=>tt.step===-1&&Ye===6||tt.step>=0&&tt.step+Ye<=56);if(ze.length===1&&!J){J=!0;const tt=ze[0];A&&clearTimeout(A),A=setTimeout(async()=>{try{const vt=await $e(`/bonding/matches/${d}/move`,{action:"move",tokenId:Number(tt.id)});a=vt,N=D(vt),J=!1,V()}catch(vt){J=!1,S(vt.message||"Auto-move failed","error")}},400)}}Ne&&U&&s.querySelectorAll(".ludo-token.movable").forEach(Ae=>{Ae.onclick=async Z=>{Z.stopPropagation();const Ye=Ae.dataset.tokenId;try{Ae.style.opacity="0.5";const ze=await $e(`/bonding/matches/${d}/move`,{action:"move",tokenId:Number(Ye)});a=ze,N=D(ze),V()}catch(ze){S(ze.message||"Invalid token move","error"),Ae.style.opacity="1"}}})}}V()}function B(){if(!c||c.type==="direct")return;const d=n.querySelector("#bonding-modals-root"),s=C=>C==="employee"||C==="admin"||C==="superadmin",a=c.members||[],y=new Set(a.map(C=>C.userId?.toString())),F=r.filter(C=>s(C.role)&&!y.has(C._id.toString()));d.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>👥 Group Members · ${u(c.name)}</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>

          <div class="bonding-modal-body">
            <!-- Add New Member Section -->
            <div class="bonding-form-section">
              <label class="bonding-form-label">Add Colleague to this Group (Employees & Admins only):</label>
              <div class="bonding-add-member-row">
                <select id="sel-add-colleague" class="bonding-select">
                  <option value="">Select an employee or admin to add...</option>
                  ${F.map(C=>`
                    <option value="${C._id}">${u(C.name)} (${u(C.role==="superadmin"?"Superadmin":C.role==="admin"?"Admin":"Employee")})</option>
                  `).join("")}
                </select>
                <button class="bonding-btn-primary" id="btn-submit-add-member" ${F.length===0?"disabled":""}>
                  Add to Group
                </button>
              </div>
              ${F.length===0?'<div class="bonding-hint-text">All active employees and administrators are already members of this group!</div>':""}
            </div>

            <!-- Current Members List -->
            <div class="bonding-form-section" style="margin-top: 20px;">
              <label class="bonding-form-label">Current Members (${a.length}):</label>
              <div class="bonding-members-list">
                ${a.map(C=>{const D=e?._id||e?.id,G=D&&C.userId&&C.userId.toString()===D.toString(),ne=c.createdBy&&c.createdBy.userId&&String(c.createdBy.userId)===String(D),V=p==="superadmin"||e?.role==="superadmin",oe=ne||V;return`
                    <div class="bonding-member-item">
                      <div class="bonding-member-left">
                        <div class="bonding-member-avatar">${(C.name||"U").slice(0,1).toUpperCase()}</div>
                        <div class="bonding-member-info">
                          <span class="bonding-member-name">${u(C.name)} ${G?'<span class="you-badge">(You)</span>':""}</span>
                          <span class="bonding-member-role">${u(C.role||"Member")}</span>
                        </div>
                      </div>
                      <div class="bonding-member-actions">
                        ${G?`
                          <button class="bonding-btn-danger btn-leave-group-action" data-user-id="${C.userId}">
                            🚪 Leave Group
                          </button>
                        `:oe?`
                          <button class="bonding-btn-danger btn-remove-member" data-user-id="${C.userId}" data-name="${u(C.name)}">
                            Remove
                          </button>
                        `:""}
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>

            ${(()=>{const C=e?._id||e?.id,D=c.createdBy&&c.createdBy.userId&&String(c.createdBy.userId)===String(C),G=p==="superadmin"||e?.role==="superadmin";return D||G?`
                <!-- Delete Group Option in Modal (Creator only) -->
                <div class="bonding-danger-zone">
                  <div class="danger-zone-text">
                    <strong>Delete Group</strong>
                    <span>Permanently delete this group lounge and remove all its messages.</span>
                  </div>
                  <button class="bonding-btn-danger" id="btn-modal-delete-group">
                    Delete Group
                  </button>
                </div>
              `:`
                <!-- Leave Group Option in Modal (Members) -->
                <div class="bonding-danger-zone">
                  <div class="danger-zone-text">
                    <strong>Leave Group</strong>
                    <span>Exit this group lounge. You can rejoin if invited again.</span>
                  </div>
                  <button class="bonding-btn-danger" id="btn-modal-leave-group">
                    🚪 Leave Group
                  </button>
                </div>
              `})()}
          </div>
        </div>
      </div>
    `,d.querySelector(".bonding-modal-close").onclick=()=>{d.innerHTML=""};const N=d.querySelector("#btn-modal-delete-group");N&&(N.onclick=()=>{d.innerHTML="",g()});const A=d.querySelector("#btn-modal-leave-group");A&&(A.onclick=()=>{d.innerHTML="",q()}),d.querySelectorAll(".btn-leave-group-action").forEach(C=>{C.onclick=()=>{d.innerHTML="",q()}});const J=d.querySelector("#btn-submit-add-member");J&&(J.onclick=async()=>{const D=d.querySelector("#sel-add-colleague").value;if(!D){S("Please select a colleague to add","warning");return}try{J.disabled=!0,J.textContent="Adding...";const G=await Ut(`/bonding/channels/${c._id}/members`,{action:"add",userIds:[D]});S("Colleague added to group! 🎉","success"),c=G.channel,d.innerHTML="",await ae(c._id),Ge()}catch(G){S(G.message||"Failed to add member","error"),J.disabled=!1,J.textContent="Add to Group"}}),d.querySelectorAll(".btn-remove-member").forEach(C=>{C.onclick=async()=>{const D=C.dataset.userId,G=C.dataset.name;if(confirm(`Are you sure you want to remove ${G} from this group?`))try{C.disabled=!0;const ne=await Ut(`/bonding/channels/${c._id}/members`,{action:"remove",userId:D});S(`${G} removed from group`,"info"),c=ne.channel,d.innerHTML="",await ae(c._id),Ge()}catch(ne){S(ne.message||"Failed to remove member","error"),C.disabled=!1}}})}async function q(){if(!c||c.type==="direct")return;const d=c.name;if(confirm(`Are you sure you want to leave the group "${d}"?`))try{await $e(`/bonding/channels/${c._id}/leave`,{}),S(`You left "${d}"`,"info"),m=await Le("/bonding/channels").catch(()=>[]),c=m.find(a=>a.type==="group")||m[0]||null,Pe(),Ge(),c&&await ae(c._id)}catch(a){S(a.message||"Failed to leave group","error")}}async function g(){if(!c||c.type==="direct")return;const d=c.name;if(confirm(`Are you sure you want to delete the group "${d}"?

All messages in this lounge will be deleted.`))try{await rt(`/bonding/channels/${c._id}`),S(`Group "${d}" deleted successfully`,"success"),m=await Le("/bonding/channels").catch(()=>[]),c=m.find(a=>a.type==="group")||m[0]||null,Pe(),Ge(),c&&await ae(c._id)}catch(a){S(a.message||"Failed to delete group","error")}}function R(){const d=n.querySelector("#bonding-modals-root"),s=F=>F==="employee"||F==="admin"||F==="superadmin",a=r.filter(F=>!F.isSelf&&s(F.role));d.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>💬 Start a Personal Direct Chat</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>
          <div class="bonding-modal-body">
            <p class="bonding-hint-text">Choose any employee or administrator to start a 1-on-1 private conversation.</p>
            <div class="bonding-user-pick-list">
              ${a.map(F=>`
                <div class="bonding-user-pick-item" data-user-id="${F._id}" data-name="${u(F.name)}">
                  <div class="bonding-member-avatar">${F.name.slice(0,1).toUpperCase()}</div>
                  <div class="bonding-user-pick-info">
                    <span class="user-pick-name">${u(F.name)}</span>
                    <span class="user-pick-role">${u(F.role==="superadmin"?"Superadmin":F.role==="admin"?"Admin":"Employee")} · ${u(F.email||"")}</span>
                  </div>
                  <button class="bonding-btn-primary">Chat Now</button>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `,d.querySelector(".bonding-modal-close").onclick=()=>{d.innerHTML=""},d.querySelectorAll(".bonding-user-pick-item").forEach(F=>{F.onclick=async()=>{const N=F.dataset.userId;try{const A=await $e("/bonding/channels",{type:"direct",targetUserId:N});d.innerHTML="",m=await Le("/bonding/channels"),c=m.find(J=>J._id===A._id)||A,Pe(),Ge(),await ae(c._id)}catch(A){S(A.message||"Failed to open personal chat","error")}}})}function v(){const d=n.querySelector("#bonding-modals-root"),s=A=>A==="employee"||A==="admin"||A==="superadmin",a=r.filter(A=>!A.isSelf&&s(A.role));d.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>👥 Create a New Group Lounge</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>
          <div class="bonding-modal-body">
            <div class="bonding-form-section">
              <label class="bonding-form-label">Group Name *</label>
              <input type="text" id="new-group-name" class="bonding-input" placeholder="e.g. Design Sync, Dev Team, Marketing Lounge..." />
            </div>

            <div class="bonding-form-section">
              <label class="bonding-form-label">Description (Optional)</label>
              <input type="text" id="new-group-desc" class="bonding-input" placeholder="What is this group about?" />
            </div>

            <div class="bonding-form-section">
              <label class="bonding-form-label">Select Group Icon</label>
              <div class="bonding-avatar-picker" id="new-group-avatar-pick">
                <span class="avatar-opt active">👥</span>
                <span class="avatar-opt">☕</span>
                <span class="avatar-opt">💡</span>
                <span class="avatar-opt">🚀</span>
                <span class="avatar-opt">💬</span>
                <span class="avatar-opt">🍕</span>
                <span class="avatar-opt">🎯</span>
                <span class="avatar-opt">⭐</span>
              </div>
            </div>

            <div class="bonding-form-section">
              <label class="bonding-form-label">Add Initial Members (Employees & Admins only)</label>
              <div class="bonding-member-checkboxes">
                ${a.map(A=>`
                  <label class="bonding-check-label">
                    <input type="checkbox" class="new-group-member-chk" value="${A._id}" />
                    <span>${u(A.name)} (${u(A.role==="superadmin"?"Superadmin":A.role==="admin"?"Admin":"Employee")})</span>
                  </label>
                `).join("")}
              </div>
            </div>

            <div class="bonding-modal-footer">
              <button class="bonding-btn-secondary" id="btn-cancel-create-grp">Cancel</button>
              <button class="bonding-btn-primary" id="btn-confirm-create-grp">Create Group 🎉</button>
            </div>
          </div>
        </div>
      </div>
    `,d.querySelector(".bonding-modal-close").onclick=()=>{d.innerHTML=""},d.querySelector("#btn-cancel-create-grp").onclick=()=>{d.innerHTML=""};let y="👥";const F=d.querySelectorAll(".avatar-opt");F.forEach(A=>{A.onclick=()=>{F.forEach(J=>J.classList.remove("active")),A.classList.add("active"),y=A.textContent.trim()}});const N=d.querySelector("#btn-confirm-create-grp");N.onclick=async()=>{const A=d.querySelector("#new-group-name"),J=d.querySelector("#new-group-desc"),X=A.value.trim();if(!X){S("Please enter a group name","warning"),A.focus();return}const C=d.querySelectorAll(".new-group-member-chk:checked"),D=Array.from(C).map(G=>G.value);try{N.disabled=!0,N.textContent="Creating...";const G=await $e("/bonding/channels",{type:"group",name:X,description:J.value.trim(),avatar:y,memberIds:D});S(`Group "${X}" created! 🎉`,"success"),d.innerHTML="",m=await Le("/bonding/channels"),c=m.find(ne=>ne._id===G._id)||G,Pe(),Ge(),await ae(c._id)}catch(G){S(G.message||"Failed to create group","error"),N.disabled=!1,N.textContent="Create Group 🎉"}}}function z(d,s){const a=document.querySelector(".bonding-chat-emoji-palette");if(a){a.remove();return}const y=[{name:"Smileys & Faces",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","😊","😇","🙂","😉","😍","🥰","😘","😋","😎","🤔","🤨","😐","😴","🤯","🥳","🥺"]},{name:"Hands & People",icon:"👍",emojis:["👍","👎","👏","🙌","👐","🤝","✌️","🤞","🤟","🤘","🤙","👈","👉","👆","👇","💪","🫡","🙏","🙋","🙆"]},{name:"Celebration & Work",icon:"🎉",emojis:["🎉","🎊","🔥","✨","💯","🚀","🎯","🏆","🥇","⭐","🌟","💡","📌","💼","📊","📈","⏱️","⏳","✅","❌","⚡"]},{name:"Break & Fun",icon:"☕",emojis:["☕","🍵","🍕","🍔","🍟","🎂","🍰","🍩","🍿","🍺","🍻","🎮","🎲","🎯","🧩","🎵","🏖️","⚽","❤️","💖","💙"]}];let F=0;const N=document.createElement("div");N.className="bonding-chat-emoji-palette";function A(){const C=y[F];N.innerHTML=`
        <div class="emoji-palette-tabs">
          ${y.map((D,G)=>`
            <button class="emoji-tab-btn ${G===F?"active":""}" data-cat-idx="${G}" title="${D.name}">
              ${D.icon}
            </button>
          `).join("")}
        </div>
        <div class="emoji-palette-header">
          <span>${C.name}</span>
          <button class="emoji-palette-close" type="button">&times;</button>
        </div>
        <div class="emoji-palette-grid">
          ${C.emojis.map(D=>`
            <button class="chat-emoji-cell" data-e="${D}" type="button">${D}</button>
          `).join("")}
        </div>
      `,N.querySelectorAll(".emoji-tab-btn").forEach(D=>{D.onclick=G=>{G.stopPropagation(),F=Number(D.dataset.catIdx),A()}}),N.querySelector(".emoji-palette-close").onclick=D=>{D.stopPropagation(),N.remove()},N.querySelectorAll(".chat-emoji-cell").forEach(D=>{D.onclick=G=>{G.stopPropagation(),s(D.dataset.e),N.remove()}})}A();const J=d.getBoundingClientRect();N.style.position="fixed",N.style.bottom=`${window.innerHeight-J.top+8}px`,N.style.left=`${Math.max(12,Math.min(window.innerWidth-300,J.left-40))}px`,document.body.appendChild(N);const X=C=>{!N.contains(C.target)&&C.target!==d&&!d.contains(C.target)&&(N.remove(),document.removeEventListener("click",X))};setTimeout(()=>document.addEventListener("click",X),10)}function W(d,s){const a=document.querySelector(".bonding-emoji-popup");a&&a.remove();const y=["👍","❤️","🔥","😂","🎉","👏","🎯","✨","🙌","💯","🚀","💡"],F=document.createElement("div");F.className="bonding-emoji-popup",F.innerHTML=y.map(J=>`<button class="emoji-opt-btn" data-e="${J}">${J}</button>`).join("");const N=d.getBoundingClientRect();F.style.top=`${N.bottom+window.scrollY+6}px`,F.style.left=`${N.left+window.scrollX}px`,document.body.appendChild(F),F.querySelectorAll(".emoji-opt-btn").forEach(J=>{J.onclick=X=>{X.stopPropagation(),s(J.dataset.e),F.remove()}});const A=J=>{F.contains(J.target)||(F.remove(),document.removeEventListener("click",A))};setTimeout(()=>document.addEventListener("click",A),10)}function T(d){if(!d)return"";try{return new Date(d).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch{return""}}}function vi(){const n=document.getElementById("ci360-bonding-styles");n&&n.remove();const i=document.createElement("style");i.id="ci360-bonding-styles",i.textContent=`
    /* Root Wrap */
    .bonding-wrap {
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 0 2px;
      font-family: inherit;
      color: var(--text-1, #0f172a);
    }

    /* Top Navigation / Header Bar */
    .bonding-nav-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
      border-radius: 20px;
      background: linear-gradient(135deg, rgba(224, 242, 254, 0.75) 0%, rgba(240, 249, 255, 0.88) 45%, rgba(255, 255, 255, 0.95) 100%);
      border: 1px solid rgba(186, 230, 253, 0.7);
      padding: 16px 24px;
      box-shadow: 0 4px 20px rgba(186, 230, 253, 0.28);
      transition: all 0.2s ease;
    }

    [data-theme="dark"] .bonding-nav-bar {
      background: linear-gradient(135deg, rgba(6, 24, 60, 0.85) 0%, rgba(5, 15, 38, 0.95) 100%) !important;
      border: 1px solid rgba(56, 189, 248, 0.25) !important;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(125, 211, 252, 0.18) !important;
    }

    .bonding-nav-left {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .bonding-logo-badge {
      font-size: 24px;
      width: 44px;
      height: 44px;
      border-radius: 12px;
      background: linear-gradient(135deg, #0284C7 0%, #0070F3 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 14px rgba(0, 112, 243, 0.35);
      color: #ffffff;
      flex-shrink: 0;
    }

    .bonding-title {
      font-size: 18px;
      font-weight: 700;
      color: var(--text-1, #0f172a);
      margin: 0 0 2px 0;
    }

    [data-theme="dark"] .bonding-title {
      color: #f9fafb !important;
    }

    .bonding-subtitle {
      font-size: 12.5px;
      color: var(--text-3, #64748b);
      margin: 0;
    }

    [data-theme="dark"] .bonding-subtitle {
      color: #9ca3af !important;
    }

    /* View Switcher Tabs */
    .bonding-view-tabs {
      display: flex;
      gap: 6px;
      background: var(--bg-muted, #f1f5f9);
      padding: 4px;
      border-radius: 12px;
    }

    [data-theme="dark"] .bonding-view-tabs {
      background: #1e293b;
    }

    .bonding-view-tab {
      padding: 8px 16px;
      border-radius: 9px;
      border: none;
      background: transparent;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-2, #475569);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.15s ease;
    }

    [data-theme="dark"] .bonding-view-tab {
      color: #94a3b8;
    }

    .bonding-view-tab.active {
      background: var(--bg-card, #ffffff);
      color: #0070F3;
      box-shadow: 0 2px 6px rgba(0,0,0,0.06);
    }

    [data-theme="dark"] .bonding-view-tab.active {
      background: #0f172a;
      color: #38BDF8;
      box-shadow: 0 2px 8px rgba(0,0,0,0.4);
    }

    .bonding-nav-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .bonding-top-action-btn {
      padding: 8px 14px;
      border-radius: 10px;
      border: 1px solid var(--border-sm, #cbd5e1);
      background: var(--bg-card, #ffffff);
      color: var(--text-1, #1e293b);
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.15s ease;
    }

    [data-theme="dark"] .bonding-top-action-btn {
      background: #1e293b;
      border-color: #334155;
      color: #f1f5f9;
    }

    .bonding-top-action-btn:hover {
      background: var(--bg-hover, #f8fafc);
      border-color: #94a3b8;
    }

    [data-theme="dark"] .bonding-top-action-btn:hover {
      background: #283548;
      border-color: #475569;
    }

    .bonding-top-action-btn.primary {
      background: linear-gradient(135deg, #0070F3 0%, #0284C7 100%);
      color: #ffffff;
      border: none;
      box-shadow: 0 3px 8px rgba(0, 112, 243, 0.3);
    }

    .bonding-top-action-btn.primary:hover {
      opacity: 0.93;
      transform: translateY(-1px);
    }

    /* Main Chat Layout */
    .bonding-chat-layout {
      display: grid;
      grid-template-columns: 310px 1fr;
      gap: 0;
      height: calc(100vh - 210px);
      min-height: 580px;
      background: var(--bg-card, #ffffff);
      border: 1px solid var(--border-sm, #e2e8f0);
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 2px 10px rgba(0,0,0,0.02);
    }

    [data-theme="dark"] .bonding-chat-layout {
      background: var(--bg-surface, #111827);
      border-color: var(--border-subtle, #1f2937);
    }

    .mobile-back-channels-btn {
      display: none;
    }

    @media (max-width: 1024px) {
      .bonding-chat-layout {
        grid-template-columns: 280px 1fr;
      }
    }

    @media (max-width: 768px) {
      .bonding-wrap {
        width: 100% !important;
        max-width: 100% !important;
        padding: 0 !important;
        margin: 0 !important;
        box-sizing: border-box !important;
      }

      .bonding-nav-bar {
        padding: 12px 14px !important;
        border-radius: 14px !important;
        flex-direction: column !important;
        align-items: stretch !important;
        gap: 12px !important;
        width: 100% !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
      }

      .bonding-nav-left {
        width: 100% !important;
        gap: 10px !important;
      }

      .bonding-title {
        font-size: 16px !important;
      }

      .bonding-subtitle {
        font-size: 11.5px !important;
      }

      .bonding-view-tabs {
        width: 100% !important;
        display: flex !important;
        padding: 3px !important;
        gap: 4px !important;
        box-sizing: border-box !important;
      }

      .bonding-view-tab {
        flex: 1 !important;
        justify-content: center !important;
        padding: 8px 10px !important;
        font-size: 12.5px !important;
      }

      .bonding-nav-right {
        width: 100% !important;
        display: flex !important;
        gap: 6px !important;
        justify-content: space-between !important;
        box-sizing: border-box !important;
      }

      .bonding-top-action-btn {
        flex: 1 !important;
        justify-content: center !important;
        padding: 7px 6px !important;
        font-size: 11px !important;
      }

      .bonding-chat-layout {
        display: flex !important;
        flex-direction: column !important;
        height: calc(100dvh - 210px) !important;
        min-height: 480px !important;
        width: 100% !important;
        max-width: 100% !important;
        border-radius: 14px !important;
        overflow: hidden !important;
        box-sizing: border-box !important;
      }

      .bonding-chat-layout.mobile-view-sidebar .bonding-sidebar {
        display: flex !important;
        width: 100% !important;
        height: 100% !important;
        border-right: none !important;
        border-bottom: none !important;
        padding: 12px !important;
      }

      .bonding-chat-layout.mobile-view-sidebar .bonding-chat-main {
        display: none !important;
      }

      .bonding-chat-layout.mobile-view-chat .bonding-sidebar {
        display: none !important;
      }

      .bonding-chat-layout.mobile-view-chat .bonding-chat-main {
        display: flex !important;
        width: 100% !important;
        height: 100% !important;
        min-width: 0 !important;
      }

      .mobile-back-channels-btn {
        display: inline-flex !important;
        align-items: center !important;
        gap: 4px !important;
        padding: 5px 9px !important;
        background: rgba(0, 112, 243, 0.1) !important;
        color: #0070F3 !important;
        border: 1px solid rgba(0, 112, 243, 0.25) !important;
        border-radius: 8px !important;
        font-size: 12px !important;
        font-weight: 700 !important;
        cursor: pointer !important;
        flex-shrink: 0 !important;
      }

      [data-theme="dark"] .mobile-back-channels-btn {
        background: rgba(56, 189, 248, 0.15) !important;
        color: #38BDF8 !important;
        border-color: rgba(56, 189, 248, 0.3) !important;
      }

      .bonding-chat-header {
        padding: 10px 12px !important;
        gap: 8px !important;
        flex-direction: column !important;
        align-items: stretch !important;
        width: 100% !important;
        box-sizing: border-box !important;
      }

      .bonding-chat-header-info {
        display: flex !important;
        align-items: center !important;
        gap: 8px !important;
        width: 100% !important;
        min-width: 0 !important;
      }

      .bonding-chat-header-titles {
        flex: 1 !important;
        min-width: 0 !important;
      }

      .bonding-chat-title {
        font-size: 14px !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }

      .bonding-chat-sub {
        font-size: 11px !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }

      .bonding-chat-header-actions {
        display: flex !important;
        gap: 6px !important;
        width: 100% !important;
        overflow-x: auto !important;
        white-space: nowrap !important;
        scrollbar-width: none !important;
        padding-bottom: 2px !important;
      }

      .bonding-header-btn {
        padding: 5px 9px !important;
        font-size: 11px !important;
        flex-shrink: 0 !important;
      }

      .bonding-chat-input-bar {
        padding: 8px 10px !important;
        gap: 6px !important;
        width: 100% !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
      }

      .bonding-input-field {
        height: 38px !important;
        min-height: 38px !important;
        padding: 0 10px !important;
        font-size: 13px !important;
      }

      .bonding-send-btn {
        height: 38px !important;
        padding: 0 12px !important;
        font-size: 12px !important;
      }

      .bonding-messages-container {
        padding: 12px 10px !important;
        gap: 8px !important;
        width: 100% !important;
        max-width: 100% !important;
        box-sizing: border-box !important;
      }

      .bonding-msg-row {
        max-width: 92% !important;
      }

      .bonding-game-card-bubble {
        max-width: 100% !important;
        width: 100% !important;
        box-sizing: border-box !important;
      }

      .lounge-container {
        width: 100% !important;
        max-width: 100% !important;
        gap: 14px !important;
      }

      .lounge-stats-ribbon {
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 10px !important;
      }

      .lounge-two-col {
        grid-template-columns: 1fr !important;
        gap: 14px !important;
      }

      .lounge-card-box {
        padding: 14px !important;
      }
    }

    /* Sidebar */
    .bonding-sidebar {
      background: transparent;
      border: none;
      border-right: 1px solid var(--border-sm, #e2e8f0);
      border-radius: 0;
      padding: 16px;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      box-shadow: none;
    }

    [data-theme="dark"] .bonding-sidebar {
      background: transparent;
      border-color: transparent;
      border-right: 1px solid var(--border-subtle, #1f2937);
    }

    .bonding-search-box input {
      width: 100%;
      box-sizing: border-box;
      padding: 9px 12px;
      border-radius: 10px;
      border: 1px solid var(--border-sm, #cbd5e1);
      background: var(--bg-muted, #f8fafc);
      color: inherit;
      font-size: 13px;
      outline: none;
      transition: border-color 0.15s ease;
    }

    [data-theme="dark"] .bonding-search-box input {
      background: #1e293b;
      border-color: #334155;
    }

    .bonding-section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin: 16px 0 8px 0;
    }

    .bonding-section-title {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.8px;
      color: var(--text-3, #94a3b8);
    }

    .bonding-mini-btn {
      font-size: 11.5px;
      font-weight: 600;
      color: #0070F3;
      background: transparent;
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 2px 6px;
      border-radius: 6px;
    }

    .bonding-mini-btn:hover {
      background: rgba(0, 112, 243, 0.1);
    }

    .bonding-channel-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .bonding-channel-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 9px 12px;
      border-radius: 10px;
      cursor: pointer;
      transition: background 0.15s ease;
      position: relative;
    }

    .bonding-channel-item:hover {
      background: var(--bg-hover, #f1f5f9);
    }

    [data-theme="dark"] .bonding-channel-item:hover {
      background: #1e293b;
    }

    .bonding-channel-item.active {
      background: rgba(0, 112, 243, 0.12);
      border-left: 3px solid #0070F3;
    }

    [data-theme="dark"] .bonding-channel-item.active {
      background: rgba(0, 112, 243, 0.22);
      border-left-color: #38BDF8;
    }

    .bonding-channel-avatar, .bonding-channel-icon {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
      color: #4338ca;
      font-size: 15px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    [data-theme="dark"] .bonding-channel-avatar, [data-theme="dark"] .bonding-channel-icon {
      background: #2e3b52;
      color: #c7d2fe;
    }

    .bonding-channel-info {
      flex: 1;
      min-width: 0;
    }

    .bonding-channel-name {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-1, #0f172a);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    [data-theme="dark"] .bonding-channel-name {
      color: #f1f5f9;
    }

    .bonding-channel-preview {
      font-size: 11.5px;
      color: var(--text-3, #64748b);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .bonding-channel-del-btn {
      opacity: 0;
      background: transparent;
      border: none;
      color: var(--text-3, #94a3b8);
      cursor: pointer;
      padding: 5px;
      border-radius: 6px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.15s ease;
      flex-shrink: 0;
      margin-left: auto;
    }

    .bonding-channel-item:hover .bonding-channel-del-btn {
      opacity: 0.75;
    }

    .bonding-channel-del-btn:hover {
      opacity: 1 !important;
      color: #ef4444;
      background: rgba(239, 68, 68, 0.12);
    }

    /* Main Chat Panel */
    .bonding-chat-main {
      background: transparent;
      border: none;
      border-radius: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: none;
    }

    [data-theme="dark"] .bonding-chat-main {
      background: transparent;
      border-color: transparent;
    }

    .bonding-chat-header {
      padding: 12px 18px;
      border-bottom: 1px solid var(--border-sm, #e2e8f0);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    [data-theme="dark"] .bonding-chat-header {
      border-color: #1f2937;
    }

    .bonding-chat-header-info {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .bonding-chat-header-avatar {
      font-size: 20px;
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: rgba(0, 112, 243, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .bonding-chat-title {
      font-size: 15px;
      font-weight: 700;
      color: var(--text-1, #0f172a);
    }

    [data-theme="dark"] .bonding-chat-title {
      color: #f9fafb;
    }

    .bonding-chat-sub {
      font-size: 12px;
      color: var(--text-3, #64748b);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .status-online {
      color: #10b981;
      font-weight: 600;
    }

    .bonding-chat-header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .bonding-header-btn {
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px solid var(--border-sm, #cbd5e1);
      background: transparent;
      color: var(--text-2, #334155);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: all 0.15s ease;
    }

    [data-theme="dark"] .bonding-header-btn {
      border-color: #334155;
      color: #cbd5e1;
    }

    .bonding-header-btn:hover {
      background: var(--bg-hover, #f1f5f9);
    }

    [data-theme="dark"] .bonding-header-btn:hover {
      background: #1e293b;
    }

    .bonding-header-btn.challenge-highlight {
      background: rgba(0, 112, 243, 0.12);
      border-color: #38BDF8;
      color: #0070F3;
    }

    [data-theme="dark"] .bonding-header-btn.challenge-highlight {
      background: rgba(0, 112, 243, 0.25);
      color: #a5b4fc;
    }

    .bonding-header-btn.danger {
      color: #ef4444;
      border-color: rgba(239, 68, 68, 0.3);
    }

    .bonding-header-btn.danger:hover {
      background: rgba(239, 68, 68, 0.1);
    }

    /* Messages container */
    .bonding-messages-container {
      flex: 1;
      overflow-y: auto;
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .bonding-empty-feed {
      margin: auto;
      text-align: center;
      color: var(--text-3, #94a3b8);
      padding: 40px 20px;
    }

    .bonding-empty-icon {
      font-size: 40px;
      margin-bottom: 8px;
    }

    .bonding-msg-row {
      display: flex;
      gap: 10px;
      max-width: 78%;
    }

    .bonding-msg-row.self {
      align-self: flex-end;
      flex-direction: row-reverse;
    }

    .bonding-msg-row.other {
      align-self: flex-start;
    }

    .bonding-msg-avatar {
      width: 32px;
      height: 32px;
      border-radius: 9px;
      background: #e2e8f0;
      color: #475569;
      font-size: 13px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    [data-theme="dark"] .bonding-msg-avatar {
      background: #334155;
      color: #f1f5f9;
    }

    .bonding-msg-bubble-wrap {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .bonding-msg-row.self .bonding-msg-bubble-wrap {
      align-items: flex-end;
    }

    .bonding-msg-meta {
      font-size: 11.5px;
      color: var(--text-3, #94a3b8);
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .bonding-msg-del-btn {
      opacity: 0;
      background: transparent;
      border: none;
      color: var(--text-3, #94a3b8);
      cursor: pointer;
      padding: 2px 4px;
      border-radius: 4px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.15s ease;
      font-size: 11px;
    }

    .bonding-msg-row:hover .bonding-msg-del-btn,
    .bonding-msg-system:hover .bonding-msg-del-btn {
      opacity: 0.75;
    }

    .bonding-msg-del-btn:hover {
      opacity: 1 !important;
      color: #ef4444;
      background: rgba(239, 68, 68, 0.12);
    }

    .bonding-msg-del-btn.mini {
      margin-left: 8px;
      font-size: 14px;
      line-height: 1;
    }

    .bonding-msg-sender {
      font-weight: 600;
      color: var(--text-2, #475569);
    }

    [data-theme="dark"] .bonding-msg-sender {
      color: #cbd5e1;
    }

    .bonding-msg-bubble {
      padding: 10px 14px;
      border-radius: 14px;
      font-size: 13.5px;
      line-height: 1.45;
      word-break: break-word;
      background: var(--bg-muted, #f1f5f9);
      color: var(--text-1, #0f172a);
    }

    [data-theme="dark"] .bonding-msg-bubble {
      background: #1e293b;
      color: #f8fafc;
    }

    .bonding-msg-row.self .bonding-msg-bubble {
      background: linear-gradient(135deg, #0070F3 0%, #0284C7 100%);
      color: #ffffff;
    }

    .bonding-msg-system {
      align-self: center;
      background: rgba(0, 112, 243, 0.08);
      color: #0284C7;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 12px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin: 4px 0;
    }

    [data-theme="dark"] .bonding-msg-system {
      background: rgba(0, 112, 243, 0.2);
      color: #a5b4fc;
    }

    /* Game Card inside Chat Stream */
    .bonding-game-card-bubble {
      background: var(--bg-surface, #ffffff);
      border: 1px solid var(--border-sm, #cbd5e1);
      border-radius: 14px;
      padding: 14px;
      width: 290px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.05);
    }

    [data-theme="dark"] .bonding-game-card-bubble {
      background: #1a2333;
      border-color: #334155;
      box-shadow: 0 4px 16px rgba(0,0,0,0.4);
    }

    .game-bubble-top {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 8px;
    }

    .game-bubble-icon {
      font-size: 26px;
      width: 44px;
      height: 44px;
      border-radius: 10px;
      background: rgba(0, 112, 243, 0.12);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .game-bubble-title {
      font-size: 14.5px;
      font-weight: 700;
      margin: 0 0 2px 0;
      color: var(--text-1, #0f172a);
    }

    [data-theme="dark"] .game-bubble-title {
      color: #f9fafb;
    }

    .game-bubble-desc {
      font-size: 12px;
      color: var(--text-3, #64748b);
      margin: 0;
    }

    .game-bubble-status {
      margin: 8px 0;
    }

    .game-bubble-actions {
      display: flex;
      gap: 8px;
      align-items: center;
      margin-top: 10px;
    }

    .game-btn-accept {
      flex: 1;
      padding: 7px 12px;
      background: #10b981;
      color: #ffffff;
      border: none;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }

    .game-btn-decline {
      padding: 7px 10px;
      background: transparent;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 12px;
      cursor: pointer;
      color: var(--text-2, #64748b);
    }

    .game-btn-cancel {
      padding: 5px 10px;
      background: transparent;
      border: 1px solid #ef4444;
      color: #ef4444;
      border-radius: 6px;
      font-size: 11.5px;
      cursor: pointer;
    }

    .game-btn-play {
      flex: 1;
      padding: 8px 12px;
      background: linear-gradient(135deg, #0070F3 0%, #0284C7 100%);
      color: #ffffff;
      border: none;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 2px 8px rgba(0, 112, 243, 0.3);
    }

    /* Reactions row */
    .bonding-reactions-row {
      display: flex;
      gap: 4px;
      align-items: center;
      flex-wrap: wrap;
      margin-top: 2px;
    }

    .bonding-rxn-tag {
      padding: 2px 7px;
      border-radius: 12px;
      border: 1px solid var(--border-sm, #e2e8f0);
      background: var(--bg-card, #ffffff);
      font-size: 12px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    [data-theme="dark"] .bonding-rxn-tag {
      background: #1e293b;
      border-color: #334155;
    }

    .bonding-rxn-tag.active {
      border-color: #0070F3;
      background: rgba(0, 112, 243, 0.12);
    }

    .bonding-add-rxn-btn {
      padding: 2px 6px;
      border-radius: 12px;
      border: 1px dashed var(--border-sm, #cbd5e1);
      background: transparent;
      font-size: 11.5px;
      color: var(--text-3, #94a3b8);
      cursor: pointer;
    }

    /* Input bar - Kept strictly in 1 single clean line */
    .bonding-chat-input-bar {
      padding: 10px 18px;
      border-top: 1px solid var(--border-sm, #e2e8f0);
      display: flex;
      flex-direction: row !important;
      align-items: center !important;
      gap: 10px;
      background: var(--bg-card, #ffffff);
      flex-wrap: nowrap !important;
      white-space: nowrap !important;
      box-sizing: border-box !important;
    }

    [data-theme="dark"] .bonding-chat-input-bar {
      background: var(--bg-surface, #111827);
      border-color: #1f2937;
    }

    .bonding-input-action-btn {
      font-size: 18px;
      padding: 6px;
      background: transparent;
      border: none;
      cursor: pointer;
      border-radius: 8px;
      transition: background 0.15s ease;
      flex-shrink: 0 !important;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .bonding-input-action-btn:hover {
      background: var(--bg-hover, #f1f5f9);
    }

    [data-theme="dark"] .bonding-input-action-btn:hover {
      background: #1e293b;
    }

    .bonding-input-field {
      flex: 1 1 auto !important;
      height: 42px !important;
      min-height: 42px !important;
      max-height: 42px !important;
      line-height: normal !important;
      border: 1px solid var(--border-sm, #cbd5e1);
      background: var(--bg-muted, #f8fafc);
      padding: 0 14px !important;
      border-radius: 10px;
      font-size: 13.5px;
      color: inherit;
      outline: none;
      font-family: inherit;
      box-sizing: border-box !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis;
    }

    [data-theme="dark"] .bonding-input-field {
      background: #1e293b;
      border-color: #334155;
    }

    .bonding-send-btn {
      flex-shrink: 0 !important;
      height: 42px !important;
      padding: 0 18px !important;
      background: linear-gradient(135deg, #0070F3 0%, #0284C7 100%);
      color: #ffffff;
      border: none;
      border-radius: 10px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      box-sizing: border-box !important;
      white-space: nowrap !important;
    }

    /* =========================================================================
       LOUNGE & GAMES ARENA VIEW STYLES
       ========================================================================= */
    .lounge-container {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .lounge-stats-ribbon {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 12px;
    }

    .lounge-stat-card {
      background: var(--bg-card, #ffffff);
      border: 1px solid var(--border-sm, #e2e8f0);
      border-radius: 14px;
      padding: 14px 18px;
      display: flex;
      flex-direction: column;
      box-shadow: 0 2px 6px rgba(0,0,0,0.02);
    }

    [data-theme="dark"] .lounge-stat-card {
      background: var(--bg-surface, #111827);
      border-color: var(--border-subtle, #1f2937);
    }

    .lounge-stat-card .stat-num {
      font-size: 24px;
      font-weight: 800;
      color: var(--text-1, #0f172a);
    }

    [data-theme="dark"] .lounge-stat-card .stat-num {
      color: #f9fafb;
    }

    .lounge-stat-card .stat-lbl {
      font-size: 12px;
      color: var(--text-3, #64748b);
      margin-top: 3px;
    }

    .lounge-stat-card.highlight .stat-num {
      color: #10b981;
    }

    .lounge-section {
      background: var(--bg-card, #ffffff);
      border: 1px solid var(--border-sm, #e2e8f0);
      border-radius: 16px;
      padding: 20px 22px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.02);
    }

    [data-theme="dark"] .lounge-section {
      background: var(--bg-surface, #111827);
      border-color: var(--border-subtle, #1f2937);
    }

    .lounge-section-head h3 {
      font-size: 17px;
      font-weight: 800;
      margin: 0 0 4px 0;
      color: var(--text-1, #0f172a);
    }

    [data-theme="dark"] .lounge-section-head h3 {
      color: #f9fafb;
    }

    .lounge-section-head p {
      font-size: 13px;
      color: var(--text-3, #64748b);
      margin: 0 0 16px 0;
    }

    .lounge-games-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px;
    }

    .lounge-game-card {
      background: var(--bg-muted, #f8fafc);
      border: 1px solid var(--border-sm, #e2e8f0);
      border-radius: 14px;
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: all 0.2s ease;
    }

    [data-theme="dark"] .lounge-game-card {
      background: #182234;
      border-color: #2b3952;
    }

    .lounge-game-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 18px rgba(0,0,0,0.06);
      border-color: #0070F3;
    }

    .game-card-icon {
      font-size: 34px;
      width: 54px;
      height: 54px;
      border-radius: 14px;
      background: rgba(0, 112, 243, 0.12);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .game-card-title {
      font-size: 16px;
      font-weight: 700;
      margin: 0 0 4px 0;
      color: var(--text-1, #0f172a);
    }

    [data-theme="dark"] .game-card-title {
      color: #f9fafb;
    }

    .game-card-desc {
      font-size: 12.5px;
      color: var(--text-3, #64748b);
      margin: 0 0 10px 0;
      line-height: 1.4;
    }

    .game-card-meta {
      display: flex;
      gap: 6px;
    }

    .meta-pill {
      font-size: 11.5px;
      background: var(--bg-card, #ffffff);
      border: 1px solid var(--border-sm, #cbd5e1);
      padding: 3px 8px;
      border-radius: 8px;
      color: var(--text-2, #475569);
    }

    [data-theme="dark"] .meta-pill {
      background: #25334c;
      border-color: #3b4d6e;
      color: #cbd5e1;
    }

    .lounge-card-challenge-btn {
      width: 100%;
      padding: 10px;
      border-radius: 10px;
      background: linear-gradient(135deg, #0070F3 0%, #0284C7 100%);
      color: #ffffff;
      border: none;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      margin-top: auto;
      transition: opacity 0.15s ease;
    }

    .lounge-card-challenge-btn:hover {
      opacity: 0.93;
    }

    .lounge-two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    @media (max-width: 900px) {
      .lounge-two-col {
        grid-template-columns: 1fr;
      }
    }

    .lounge-card-box {
      background: var(--bg-card, #ffffff);
      border: 1px solid var(--border-sm, #e2e8f0);
      border-radius: 16px;
      padding: 20px;
    }

    [data-theme="dark"] .lounge-card-box {
      background: var(--bg-surface, #111827);
      border-color: var(--border-subtle, #1f2937);
    }

    .lounge-box-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 15px;
      font-weight: 700;
      margin-bottom: 14px;
    }

    .sub-box-title {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-3, #94a3b8);
      margin: 0 0 8px 0;
      text-transform: uppercase;
      letter-spacing: 0.6px;
    }

    .box-empty-text {
      font-size: 12.5px;
      color: var(--text-3, #94a3b8);
      font-style: italic;
      padding: 8px 0;
    }

    .lounge-invites-list, .lounge-active-matches-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .lounge-invite-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      background: var(--bg-muted, #f8fafc);
      border: 1px solid var(--border-sm, #e2e8f0);
      border-radius: 10px;
      gap: 10px;
    }

    [data-theme="dark"] .lounge-invite-item {
      background: #182234;
      border-color: #2b3952;
    }

    .invite-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .invite-avatar {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: #e0e7ff;
      color: #4338ca;
      font-size: 13px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .invite-info {
      display: flex;
      flex-direction: column;
    }

    .invite-title {
      font-size: 13px;
      font-weight: 700;
    }

    .invite-sender {
      font-size: 11.5px;
      color: var(--text-3, #64748b);
    }

    .btn-invite-accept {
      padding: 6px 12px;
      background: #10b981;
      color: #ffffff;
      border: none;
      border-radius: 7px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }

    .btn-invite-decline {
      padding: 6px 10px;
      background: transparent;
      border: 1px solid #cbd5e1;
      color: var(--text-2, #475569);
      border-radius: 7px;
      font-size: 11.5px;
      cursor: pointer;
    }

    .btn-invite-cancel {
      padding: 5px 9px;
      background: transparent;
      border: 1px solid #ef4444;
      color: #ef4444;
      border-radius: 6px;
      font-size: 11.5px;
      cursor: pointer;
    }

    .lounge-active-match-card {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 14px;
      border-radius: 12px;
      border: 1px solid var(--border-sm, #cbd5e1);
      background: var(--bg-muted, #f8fafc);
      gap: 10px;
      flex-wrap: wrap;
    }

    [data-theme="dark"] .lounge-active-match-card {
      background: #182234;
      border-color: #2b3952;
    }

    .lounge-active-match-card.turn-active {
      border-color: #10b981;
      box-shadow: 0 0 10px rgba(16, 185, 129, 0.2);
    }

    .active-match-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .match-game-icon {
      font-size: 26px;
    }

    .match-game-title {
      font-size: 14px;
      font-weight: 700;
    }

    .match-opp-text {
      font-size: 12px;
      color: var(--text-3, #64748b);
    }

    .active-match-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .match-turn-tag {
      font-size: 11.5px;
      font-weight: 700;
      padding: 4px 8px;
      border-radius: 6px;
    }

    .match-turn-tag.my-turn {
      background: rgba(16, 185, 129, 0.15);
      color: #059669;
    }

    .match-turn-tag.wait {
      background: rgba(148, 163, 184, 0.15);
      color: #64748b;
    }

    .btn-resume-match {
      padding: 7px 14px;
      background: linear-gradient(135deg, #0070F3 0%, #0284C7 100%);
      color: #ffffff;
      border: none;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
    }

    .lounge-recent-matches-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 12px;
    }

    .recent-match-card {
      padding: 12px;
      border-radius: 10px;
      border: 1px solid var(--border-sm, #e2e8f0);
      background: var(--bg-muted, #f8fafc);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    [data-theme="dark"] .recent-match-card {
      background: #182234;
      border-color: #2b3952;
    }

    .recent-card-head {
      display: flex;
      justify-content: space-between;
      font-size: 12.5px;
      font-weight: 700;
    }

    .recent-date {
      font-size: 11px;
      color: var(--text-3, #94a3b8);
    }

    .recent-outcome.win { color: #10b981; font-weight: 700; }
    .recent-outcome.loss { color: #ef4444; font-weight: 700; }
    .recent-outcome.draw { color: #f59e0b; font-weight: 700; }

    .btn-recent-rematch {
      padding: 6px 10px;
      border: 1px solid #0070F3;
      background: transparent;
      color: #0070F3;
      border-radius: 6px;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      margin-top: 4px;
    }

    .btn-delete-match {
      padding: 6px 10px;
      background: transparent;
      border: 1px solid var(--border-sm, #e2e8f0);
      color: var(--text-3, #94a3b8);
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      transition: all 0.15s ease;
    }

    .btn-delete-match:hover {
      color: #ef4444;
      border-color: #ef4444;
      background: rgba(239, 68, 68, 0.08);
    }

    .btn-delete-match.mini {
      padding: 3px 6px;
      border: none;
    }

    .btn-delete-match.text-btn {
      border: 1px solid rgba(239, 68, 68, 0.35);
      color: #ef4444;
      background: rgba(239, 68, 68, 0.04);
      margin-top: 4px;
    }

    .btn-delete-match.text-btn:hover {
      background: rgba(239, 68, 68, 0.12);
    }

    .btn-clear-matches {
      padding: 6px 12px;
      background: transparent;
      border: 1px solid var(--border-sm, #e2e8f0);
      color: var(--text-2, #64748b);
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: all 0.15s ease;
    }

    [data-theme="dark"] .btn-clear-matches {
      border-color: #334155;
      color: #94a3b8;
    }

    .btn-clear-matches:hover {
      color: #ef4444;
      border-color: #ef4444;
      background: rgba(239, 68, 68, 0.08);
    }

    /* Leaderboard Table */
    .lounge-lb-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }

    .lounge-lb-table th {
      text-align: left;
      padding: 10px 12px;
      font-size: 11.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      color: var(--text-3, #94a3b8);
      border-bottom: 2px solid var(--border-sm, #e2e8f0);
    }

    [data-theme="dark"] .lounge-lb-table th {
      border-color: #334155;
    }

    .lounge-lb-table td {
      padding: 12px;
      border-bottom: 1px solid var(--border-sm, #e2e8f0);
    }

    [data-theme="dark"] .lounge-lb-table td {
      border-color: #1e293b;
    }

    .lb-player-cell {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .lb-avatar {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
      color: #4338ca;
      font-size: 13px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* =========================================================================
       CHALLENGE FLOW MODAL STYLES (MANDATORY EMPLOYEE SELECTION)
       ========================================================================= */
    .challenge-flow-modal {
      width: 520px;
      max-width: 95vw;
    }

    .flow-step-box {
      margin-bottom: 16px;
    }

    .flow-step-lbl {
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.7px;
      color: var(--text-3, #94a3b8);
      margin-bottom: 8px;
    }

    .game-select-pills {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }

    .game-pill-btn {
      padding: 10px 8px;
      border-radius: 10px;
      border: 1px solid var(--border-sm, #cbd5e1);
      background: var(--bg-muted, #f8fafc);
      color: var(--text-1, #0f172a);
      font-size: 12.5px;
      font-weight: 700;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      transition: all 0.15s ease;
    }

    [data-theme="dark"] .game-pill-btn {
      background: #1e293b;
      border-color: #334155;
      color: #f1f5f9;
    }

    .game-pill-btn.active {
      border-color: #0070F3;
      background: rgba(0, 112, 243, 0.12);
      color: #0070F3;
    }

    .emp-search-wrap {
      margin-bottom: 8px;
    }

    .eligible-emp-list {
      max-height: 180px;
      overflow-y: auto;
      border: 1px solid var(--border-sm, #cbd5e1);
      border-radius: 10px;
      padding: 4px;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    [data-theme="dark"] .eligible-emp-list {
      border-color: #334155;
    }

    .eligible-emp-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 7px 10px;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.15s ease;
    }

    .eligible-emp-item:hover {
      background: var(--bg-hover, #f1f5f9);
    }

    [data-theme="dark"] .eligible-emp-item:hover {
      background: #25334c;
    }

    .eligible-emp-item.selected {
      background: rgba(0, 112, 243, 0.12);
      border-left: 3px solid #0070F3;
    }

    .emp-item-avatar {
      width: 28px;
      height: 28px;
      border-radius: 7px;
      background: #e2e8f0;
      color: #334155;
      font-size: 12px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .emp-item-info {
      flex: 1;
      margin-left: 8px;
    }

    .emp-item-name {
      font-size: 13px;
      font-weight: 700;
      display: block;
    }

    .emp-item-role {
      font-size: 11px;
      color: var(--text-3, #94a3b8);
    }

    .btn-select-opponent {
      padding: 4px 10px;
      border-radius: 6px;
      border: 1px solid #cbd5e1;
      background: transparent;
      font-size: 11.5px;
      font-weight: 600;
      cursor: pointer;
    }

    .btn-select-opponent.active {
      background: #0070F3;
      color: #ffffff;
      border-color: #0070F3;
    }

    .timer-opts-row {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .timer-radio-lbl {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12.5px;
      cursor: pointer;
      padding: 6px 10px;
      border-radius: 8px;
      background: var(--bg-muted, #f8fafc);
    }

    [data-theme="dark"] .timer-radio-lbl {
      background: #1e293b;
    }

    .flow-confirmation-card {
      background: rgba(0, 112, 243, 0.08);
      border: 1px solid rgba(0, 112, 243, 0.2);
      border-radius: 10px;
      padding: 12px;
      font-size: 12.5px;
    }

    .confirm-head {
      font-weight: 700;
      margin-bottom: 6px;
      color: #0070F3;
    }

    .confirm-body {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    /* =========================================================================
       LIVE GAME ARENA MODAL & SPLIT LAYOUT (DARK THEME WITH LEFT SIDEBAR)
       ========================================================================= */
    .game-arena-modal.arena-split-layout {
      width: 740px !important;
      max-width: 95vw !important;
      min-height: 480px !important;
      max-height: 90vh !important;
      padding: 0 !important;
      background: #13151b !important;
      border: 1px solid rgba(255, 255, 255, 0.08) !important;
      border-radius: 22px !important;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.8) !important;
      display: flex !important;
      flex-direction: row !important;
      overflow: hidden !important;
      position: relative !important;
    }

    [data-theme="dark"] .game-arena-modal.arena-split-layout {
      background: #111319 !important;
      border-color: rgba(255, 255, 255, 0.08) !important;
    }

    /* Left Sidebar Panel */
    .arena-sidebar-panel {
      width: 250px !important;
      flex-shrink: 0 !important;
      background: #161922 !important;
      border-right: 1px solid rgba(255, 255, 255, 0.06) !important;
      padding: 24px 18px !important;
      display: flex !important;
      flex-direction: column !important;
      box-sizing: border-box !important;
      position: relative !important;
    }

    .arena-sidebar-players {
      display: flex !important;
      flex-direction: column !important;
      gap: 16px !important;
    }

    .game-sidebar-player-row {
      display: flex !important;
      align-items: center !important;
      gap: 10px !important;
      position: relative !important;
    }

    .turn-indicator-slot {
      width: 70px !important;
      display: flex !important;
      justify-content: flex-end !important;
      align-items: center !important;
      flex-shrink: 0 !important;
    }

    .turn-pointer-pill {
      position: relative !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 4px !important;
      background: #0070F3 !important;
      color: #ffffff !important;
      font-size: 11px !important;
      font-weight: 800 !important;
      padding: 4px 8px !important;
      border-radius: 6px !important;
      letter-spacing: 0.2px !important;
      box-shadow: 0 2px 8px rgba(0, 112, 243, 0.4) !important;
    }

    .turn-pointer-pill::after {
      content: '' !important;
      position: absolute !important;
      right: -5px !important;
      top: 50% !important;
      transform: translateY(-50%) !important;
      width: 0 !important;
      height: 0 !important;
      border-top: 5px solid transparent !important;
      border-bottom: 5px solid transparent !important;
      border-left: 5px solid #0070F3 !important;
    }

    .turn-pointer-pill .pill-sym {
      font-size: 11px !important;
      line-height: 1 !important;
    }

    .turn-pointer-pill .pill-txt {
      font-size: 11px !important;
      line-height: 1 !important;
      text-transform: capitalize !important;
    }

    .game-player-avatar-circle {
      width: 42px !important;
      height: 42px !important;
      border-radius: 50% !important;
      background: #202531 !important;
      border: 2px solid rgba(255, 255, 255, 0.12) !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      font-size: 20px !important;
      flex-shrink: 0 !important;
      transition: all 0.2s ease !important;
    }

    .game-sidebar-player-row.active-turn .game-player-avatar-circle {
      border-color: #0070F3 !important;
      box-shadow: 0 0 14px rgba(0, 112, 243, 0.45) !important;
    }

    .game-player-meta {
      display: flex !important;
      flex-direction: column !important;
      min-width: 0 !important;
    }

    .game-player-name {
      font-size: 13.5px !important;
      font-weight: 700 !important;
      color: #f1f5f9 !important;
      white-space: nowrap !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }

    .game-player-role {
      font-size: 11.5px !important;
      color: #94a3b8 !important;
      font-weight: 500 !important;
    }

    /* Sidebar Footer */
    .arena-sidebar-footer {
      margin-top: auto !important;
      padding-top: 24px !important;
    }

    .game-code-display {
      font-size: 12.5px !important;
      color: #94a3b8 !important;
      margin-bottom: 12px !important;
      font-weight: 500 !important;
    }

    .game-code-display strong {
      color: #f1f5f9 !important;
      letter-spacing: 0.5px !important;
    }

    .arena-sidebar-divider {
      height: 1px !important;
      background: rgba(255, 255, 255, 0.08) !important;
      margin-bottom: 12px !important;
    }

    .arena-sidebar-actions {
      display: flex !important;
      flex-direction: column !important;
      gap: 4px !important;
    }

    .sidebar-action-item {
      display: flex !important;
      align-items: center !important;
      gap: 10px !important;
      padding: 8px 10px !important;
      border-radius: 8px !important;
      background: transparent !important;
      border: none !important;
      color: #cbd5e1 !important;
      font-size: 13px !important;
      font-weight: 500 !important;
      cursor: pointer !important;
      text-align: left !important;
      transition: all 0.15s ease !important;
      width: 100% !important;
    }

    .sidebar-action-item:hover {
      background: rgba(255, 255, 255, 0.06) !important;
      color: #ffffff !important;
    }

    .sidebar-action-item.danger:hover {
      background: rgba(239, 68, 68, 0.15) !important;
      color: #ef4444 !important;
    }

    .sidebar-action-item .action-icon {
      font-size: 15px !important;
      opacity: 0.85 !important;
    }

    /* Right Main Content Area */
    .arena-main-content {
      flex: 1 !important;
      background: #13151b !important;
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      justify-content: center !important;
      padding: 24px !important;
      box-sizing: border-box !important;
      position: relative !important;
      overflow-y: auto !important;
    }

    /* Modern Tic-Tac-Toe Court & Tiles matching screenshot */
    .ttt-modern-court {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      user-select: none !important;
    }

    .ttt-modern-grid {
      display: grid !important;
      grid-template-columns: repeat(3, 104px) !important;
      grid-template-rows: repeat(3, 104px) !important;
      gap: 14px !important;
      padding: 12px !important;
      box-sizing: border-box !important;
    }

    .ttt-modern-tile {
      width: 104px !important;
      height: 104px !important;
      border-radius: 18px !important;
      background: #1c202a !important;
      border: 1px solid rgba(255, 255, 255, 0.04) !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25) !important;
      transition: all 0.18s cubic-bezier(0.4, 0, 0.2, 1) !important;
      cursor: default !important;
    }

    .ttt-modern-tile.empty {
      cursor: pointer !important;
    }

    .ttt-modern-tile.empty:hover {
      background: #242938 !important;
      border-color: #2563EB !important;
      transform: scale(1.03) !important;
      box-shadow: 0 0 20px rgba(37, 99, 235, 0.35) !important;
    }

    .ttt-modern-tile.win-cell {
      background: rgba(37, 99, 235, 0.2) !important;
      border-color: #38BDF8 !important;
      box-shadow: 0 0 25px rgba(56, 189, 248, 0.6) !important;
      animation: tttWinGlow 1s infinite alternate !important;
    }

    .ttt-svg-symbol {
      display: block !important;
      filter: drop-shadow(0 2px 8px rgba(0,0,0,0.4)) !important;
    }

    @media (max-width: 680px) {
      .game-arena-modal.arena-split-layout {
        flex-direction: column !important;
        height: auto !important;
        max-height: 92vh !important;
      }
      .arena-sidebar-panel {
        width: 100% !important;
        border-right: none !important;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06) !important;
        padding: 16px !important;
      }
      .ttt-modern-grid {
        grid-template-columns: repeat(3, 84px) !important;
        grid-template-rows: repeat(3, 84px) !important;
        gap: 8px !important;
      }
      .ttt-modern-tile {
        width: 84px !important;
        height: 84px !important;
      }
    }

    /* Dedicated Top-Right Close Button */
    .arena-close-btn {
      position: absolute;
      top: 18px;
      right: 18px;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: rgba(255,255,255,0.08);
      border: none;
      color: #94a3b8;
      font-size: 22px;
      line-height: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.15s ease;
      z-index: 10;
    }

    .arena-close-btn:hover {
      background: rgba(239, 68, 68, 0.15);
      color: #ef4444;
      transform: scale(1.08);
    }

    /* Arena Header */
    .arena-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding-bottom: 14px;
      padding-right: 36px;
      border-bottom: 1px solid var(--border-sm, #e2e8f0);
    }

    [data-theme="dark"] .arena-header {
      border-color: #1e293b;
    }

    .arena-title-wrap {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .arena-icon {
      font-size: 32px;
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: rgba(0, 112, 243, 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .arena-title {
      font-size: 18px;
      font-weight: 800;
      margin: 0 0 4px 0;
      color: var(--text-1, #0f172a);
    }

    [data-theme="dark"] .arena-title {
      color: #f8fafc;
    }

    .arena-players-vs {
      font-size: 12.5px;
      color: var(--text-3, #64748b);
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .player-tag {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .player-tag strong {
      color: var(--text-1, #0f172a);
    }

    [data-theme="dark"] .player-tag strong {
      color: #f1f5f9;
    }

    .vs-pill {
      font-weight: 800;
      font-size: 10px;
      padding: 1px 5px;
      border-radius: 4px;
      background: rgba(0, 112, 243, 0.12);
      color: #0070F3;
    }

    /* Turn Banner */
    .arena-turn-banner {
      padding: 7px 14px;
      border-radius: 10px;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.3px;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .arena-turn-banner.my-turn {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: #ffffff;
      box-shadow: 0 0 16px rgba(16, 185, 129, 0.5);
      animation: pulseGlow 1.8s infinite;
    }

    .arena-turn-banner.opp-turn {
      background: var(--bg-muted, #f1f5f9);
      color: var(--text-2, #64748b);
      border: 1px solid var(--border-sm, #cbd5e1);
    }

    [data-theme="dark"] .arena-turn-banner.opp-turn {
      background: #1e293b;
      color: #94a3b8;
      border-color: #334155;
    }

    .arena-turn-banner.ended {
      background: rgba(0, 112, 243, 0.12);
      color: #0070F3;
      border: 1px solid #38BDF8;
    }

    /* Sub Toolbar */
    .arena-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 0;
      border-bottom: 1px solid var(--border-sm, #f1f5f9);
    }

    [data-theme="dark"] .arena-toolbar {
      border-color: #1e293b;
    }

    .arena-tip-text {
      font-size: 12px;
      color: var(--text-3, #64748b);
      font-weight: 500;
    }

    .arena-action-btns {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-arena-action {
      padding: 5px 12px;
      border-radius: 8px;
      border: 1px solid var(--border-sm, #cbd5e1);
      background: var(--bg-card, #ffffff);
      color: var(--text-2, #475569);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      transition: all 0.15s ease;
    }

    .btn-arena-action:hover {
      background: var(--bg-muted, #f8fafc);
      border-color: #94a3b8;
    }

    [data-theme="dark"] .btn-arena-action {
      background: #1e293b;
      border-color: #334155;
      color: #cbd5e1;
    }

    [data-theme="dark"] .btn-arena-action:hover {
      background: #25334c;
      border-color: #475569;
    }

    .btn-arena-action.danger {
      color: #ef4444;
      border-color: rgba(239, 68, 68, 0.4);
    }

    .btn-arena-action.danger:hover {
      background: rgba(239, 68, 68, 0.1);
      border-color: #ef4444;
    }

    /* Draw Offer Notification */
    .arena-draw-offer-banner {
      background: rgba(245, 158, 11, 0.15);
      border: 1px solid #f59e0b;
      padding: 10px 14px;
      border-radius: 10px;
      margin: 12px 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: 13px;
    }

    .btn-accept-draw {
      background: #10b981;
      color: #fff;
      border: none;
      padding: 5px 12px;
      border-radius: 6px;
      cursor: pointer;
      font-weight: 700;
    }

    .btn-decline-draw {
      background: transparent;
      border: 1px solid #cbd5e1;
      padding: 5px 10px;
      border-radius: 6px;
      cursor: pointer;
    }

    /* Main Playing Board Arena Wrapper */
    .arena-board-wrap {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 16px 0;
      width: 100%;
      min-height: 380px;
      box-sizing: border-box;
    }

    /* =========================================================================
       TIC-TAC-TOE BOARD (AUTHENTIC SQUARE 3x3 COURT)
       ========================================================================= */
    .ttt-court {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 6px;
      user-select: none;
    }

    .ttt-board-grid {
      display: grid !important;
      grid-template-columns: repeat(3, 98px) !important;
      grid-template-rows: repeat(3, 98px) !important;
      gap: 10px !important;
      width: 324px !important;
      height: 324px !important;
      min-width: 324px !important;
      min-height: 324px !important;
      max-width: 324px !important;
      max-height: 324px !important;
      place-items: center !important;
      align-content: center !important;
      justify-content: center !important;
      background: var(--bg-muted, #f1f5f9);
      padding: 10px;
      border-radius: 24px;
      border: 1px solid var(--border-sm, #cbd5e1);
      box-shadow: inset 0 2px 8px rgba(0,0,0,0.04);
      box-sizing: border-box !important;
    }

    [data-theme="dark"] .ttt-board-grid {
      background: #090e1a;
      border-color: #1e293b;
      box-shadow: inset 0 2px 14px rgba(0,0,0,0.6);
    }

    .ttt-cell {
      width: 94px !important;
      height: 94px !important;
      min-width: 94px !important;
      min-height: 94px !important;
      max-width: 94px !important;
      max-height: 94px !important;
      aspect-ratio: 1 / 1 !important;
      box-sizing: border-box !important;
      flex-shrink: 0 !important;
      border-radius: 16px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      font-size: 52px;
      font-weight: 900;
      line-height: 1;
      cursor: pointer;
      user-select: none;
      transition: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      background: var(--bg-card, #ffffff);
      border: 2px solid var(--border-sm, #e2e8f0);
      box-shadow: 0 4px 10px rgba(0,0,0,0.04);
    }

    [data-theme="dark"] .ttt-cell {
      background: #151d2e;
      border-color: #243247;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    }

    .ttt-cell.empty:hover {
      background: #e0e7ff;
      border-color: #0070F3;
      transform: scale(1.04);
      box-shadow: 0 6px 18px rgba(0, 112, 243, 0.25);
    }

    [data-theme="dark"] .ttt-cell.empty:hover {
      background: #1e2a42;
      border-color: #38BDF8;
      box-shadow: 0 0 16px rgba(129, 140, 248, 0.35);
    }

    .ttt-cell.win-cell {
      background: #d1fae5 !important;
      border-color: #10b981 !important;
      box-shadow: 0 0 20px rgba(16, 185, 129, 0.5) !important;
      animation: tttWinGlow 1s infinite alternate;
    }

    [data-theme="dark"] .ttt-cell.win-cell {
      background: rgba(16, 185, 129, 0.25) !important;
      border-color: #34d399 !important;
      box-shadow: 0 0 25px rgba(52, 211, 153, 0.6) !important;
    }

    @keyframes tttWinGlow {
      from { transform: scale(1); }
      to { transform: scale(1.05); }
    }

    .ttt-x {
      color: #0284C7;
      filter: drop-shadow(0 2px 4px rgba(0, 112, 243, 0.3));
    }

    [data-theme="dark"] .ttt-x {
      color: #38BDF8;
      text-shadow: 0 0 16px rgba(129, 140, 248, 0.85);
    }

    .ttt-o {
      color: #ea580c;
      filter: drop-shadow(0 2px 4px rgba(234, 88, 12, 0.3));
    }

    [data-theme="dark"] .ttt-o {
      color: #fbbf24;
      text-shadow: 0 0 16px rgba(251, 191, 36, 0.85);
    }

    /* =========================================================================
       CONNECT FOUR BOARD (AUTHENTIC TABLETOP DISK RACK)
       ========================================================================= */
    .c4-board-rack {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: fit-content;
      margin: 0 auto;
      user-select: none;
    }

    /* Top Drop Arrow Column Buttons */
    .c4-drop-arrows-row {
      display: grid !important;
      grid-template-columns: repeat(7, 48px) !important;
      gap: 8px !important;
      width: fit-content !important;
      margin-bottom: 8px !important;
      justify-content: center !important;
      align-items: center !important;
    }

    .c4-drop-col-btn {
      width: 48px !important;
      height: 36px !important;
      min-width: 48px !important;
      min-height: 36px !important;
      border-radius: 10px;
      border: 1px solid #c7d2fe;
      background: #e0e7ff;
      color: #4338ca;
      font-size: 18px;
      font-weight: 800;
      cursor: pointer;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      transition: all 0.15s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 2px 5px rgba(0,0,0,0.06);
    }

    .c4-drop-col-btn:hover {
      background: #0284C7;
      color: #ffffff;
      transform: translateY(3px);
      box-shadow: 0 4px 12px rgba(0, 112, 243, 0.4);
    }

    [data-theme="dark"] .c4-drop-col-btn {
      background: #1e293b;
      border-color: #3b82f6;
      color: #60a5fa;
    }

    [data-theme="dark"] .c4-drop-col-btn:hover {
      background: #2563eb;
      color: #ffffff;
      box-shadow: 0 0 15px rgba(59, 130, 246, 0.6);
    }

    /* The Main Blue Game Rack */
    .c4-grid-slots {
      display: grid !important;
      grid-template-columns: repeat(7, 48px) !important;
      grid-template-rows: repeat(6, 48px) !important;
      gap: 8px !important;
      width: fit-content !important;
      height: fit-content !important;
      min-width: 400px !important;
      min-height: 344px !important;
      max-width: 400px !important;
      max-height: 344px !important;
      place-items: center !important;
      align-content: center !important;
      justify-content: center !important;
      padding: 14px !important;
      border-radius: 22px !important;
      box-sizing: border-box !important;
      background: linear-gradient(180deg, #2563eb 0%, #1d4ed8 60%, #1e40af 100%) !important;
      border: 3px solid #1e40af !important;
      box-shadow: 0 16px 36px rgba(37, 99, 235, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.3) !important;
      position: relative;
      z-index: 2;
    }

    [data-theme="dark"] .c4-grid-slots {
      background: linear-gradient(180deg, #1d4ed8 0%, #1e3a8a 60%, #172554 100%) !important;
      border: 3px solid #3b82f6 !important;
      box-shadow: 0 18px 45px rgba(0, 0, 0, 0.7), 0 0 25px rgba(37, 99, 235, 0.3), inset 0 2px 4px rgba(255, 255, 255, 0.2) !important;
    }

    /* Tabletop Stand Feet */
    .c4-rack-stand {
      display: flex;
      justify-content: space-between;
      width: 410px;
      height: 14px;
      margin-top: -2px;
      position: relative;
      z-index: 1;
    }

    .c4-stand-leg {
      width: 46px;
      height: 14px;
      background: #1e3a8a;
      border-radius: 0 0 8px 8px;
    }

    [data-theme="dark"] .c4-stand-leg {
      background: #0f172a;
      border: 1px solid #1e3a8a;
    }

    /* Slot Circular Container */
    .c4-slot {
      width: 48px !important;
      height: 48px !important;
      min-width: 48px !important;
      min-height: 48px !important;
      max-width: 48px !important;
      max-height: 48px !important;
      aspect-ratio: 1 / 1 !important;
      box-sizing: border-box !important;
      flex-shrink: 0 !important;
      border-radius: 50% !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      cursor: pointer;
      position: relative;
      background: #090e1a !important;
      box-shadow: inset 0 4px 8px rgba(0, 0, 0, 0.8) !important;
      transition: transform 0.15s ease;
    }

    .c4-slot:hover {
      transform: scale(1.04);
    }

    /* Empty Hole Inset */
    .c4-hole {
      width: 42px !important;
      height: 42px !important;
      min-width: 42px !important;
      min-height: 42px !important;
      max-width: 42px !important;
      max-height: 42px !important;
      aspect-ratio: 1 / 1 !important;
      border-radius: 50% !important;
      flex-shrink: 0 !important;
      background: #0b1329 !important;
      box-shadow: inset 0 3px 6px rgba(0, 0, 0, 0.9) !important;
      border: 1px solid rgba(255, 255, 255, 0.1) !important;
    }

    /* Checkers Discs */
    .c4-disc {
      width: 44px !important;
      height: 44px !important;
      min-width: 44px !important;
      min-height: 44px !important;
      max-width: 44px !important;
      max-height: 44px !important;
      aspect-ratio: 1 / 1 !important;
      border-radius: 50% !important;
      flex-shrink: 0 !important;
      box-sizing: border-box !important;
      animation: dropDiscAnim 0.3s cubic-bezier(0.25, 1, 0.5, 1);
      position: relative;
    }

    @keyframes dropDiscAnim {
      0% { transform: translateY(-160px); opacity: 0; }
      80% { transform: translateY(6px); opacity: 1; }
      100% { transform: translateY(0); opacity: 1; }
    }

    /* Red Disc */
    .c4-disc.red {
      background: radial-gradient(circle at 35% 35%, #f87171 0%, #ef4444 35%, #dc2626 70%, #991b1b 100%) !important;
      box-shadow: inset 0 2px 4px rgba(255,255,255,0.6), inset 0 -3px 5px rgba(0,0,0,0.6), 0 3px 6px rgba(0,0,0,0.4) !important;
      border: 3px double rgba(255,255,255,0.3) !important;
    }

    /* Yellow Disc */
    .c4-disc.yellow {
      background: radial-gradient(circle at 35% 35%, #fef08a 0%, #facc15 35%, #eab308 70%, #a16207 100%) !important;
      box-shadow: inset 0 2px 4px rgba(255,255,255,0.8), inset 0 -3px 5px rgba(0,0,0,0.5), 0 3px 6px rgba(0,0,0,0.3) !important;
      border: 3px double rgba(0,0,0,0.2) !important;
    }

    /* Winning Disc Aura */
    .c4-slot.win-disc .c4-disc {
      box-shadow: 0 0 16px #ffffff, 0 0 28px #fbbf24 !important;
      animation: c4WinDiscPulse 0.9s infinite alternate !important;
    }

    @keyframes c4WinDiscPulse {
      from { transform: scale(1); filter: brightness(1); }
      to { transform: scale(1.1); filter: brightness(1.2); }
    }

    /* =========================================================================
       CHESS DUEL BOARD (AUTHENTIC TOURNAMENT 8x8)
       ========================================================================= */
    .chess-arena-layout {
      display: flex;
      gap: 18px;
      align-items: flex-start;
      flex-wrap: wrap;
      justify-content: center;
    }

    .chess-board-grid {
      display: grid !important;
      grid-template-columns: repeat(8, 48px) !important;
      grid-template-rows: repeat(8, 48px) !important;
      width: 384px !important;
      height: 384px !important;
      min-width: 384px !important;
      min-height: 384px !important;
      border: 4px solid #334155;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 12px 30px rgba(0,0,0,0.25);
      box-sizing: border-box !important;
    }

    @media (max-width: 520px) {
      .chess-board-grid {
        grid-template-columns: repeat(8, 40px) !important;
        grid-template-rows: repeat(8, 40px) !important;
        width: 320px !important;
        height: 320px !important;
        min-width: 320px !important;
        min-height: 320px !important;
      }
    }

    .chess-sq {
      width: 100% !important;
      height: 100% !important;
      aspect-ratio: 1 / 1 !important;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      user-select: none;
      position: relative;
      box-sizing: border-box !important;
    }

    .chess-sq.light {
      background: #f0d9b5;
    }

    .chess-sq.dark {
      background: #b58863;
    }

    [data-theme="dark"] .chess-sq.light {
      background: #cbd5e1;
    }

    [data-theme="dark"] .chess-sq.dark {
      background: #475569;
    }

    .chess-sq.selected {
      background: #38bdf8 !important;
      box-shadow: inset 0 0 10px rgba(0,0,0,0.3);
    }

    .chess-sq.legal-dot::after {
      content: '';
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: rgba(16, 185, 129, 0.75);
      box-shadow: 0 0 6px rgba(16, 185, 129, 0.6);
      position: absolute;
    }

    .chess-piece {
      font-size: 34px;
      line-height: 1;
      user-select: none;
      transition: transform 0.1s ease;
    }

    .chess-piece:hover {
      transform: scale(1.12);
    }

    .chess-piece.white-piece {
      color: #ffffff;
      filter: drop-shadow(0 2px 3px rgba(0,0,0,0.8));
    }

    .chess-piece.black-piece {
      color: #0f172a;
      filter: drop-shadow(0 1px 2px rgba(255,255,255,0.4));
    }

    .chess-sidebar-notation {
      width: 160px;
      background: var(--bg-muted, #f8fafc);
      border: 1px solid var(--border-sm, #e2e8f0);
      border-radius: 10px;
      padding: 10px;
      height: 384px;
      display: flex;
      flex-direction: column;
    }

    [data-theme="dark"] .chess-sidebar-notation {
      background: #182234;
      border-color: #2b3952;
    }

    .notation-head {
      font-size: 11.5px;
      font-weight: 700;
      color: var(--text-3, #94a3b8);
      margin-bottom: 6px;
      text-transform: uppercase;
    }

    .notation-feed {
      flex: 1;
      overflow-y: auto;
      font-size: 12px;
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      align-content: flex-start;
    }


    /* =========================================================================
       LUDO MULTIPLAYER DUEL BOARD (15x15 AUTHENTIC CROSS)
       ========================================================================= */
    .ludo-arena-layout {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      width: 100%;
    }

    .ludo-board-grid {
      display: grid !important;
      grid-template-columns: repeat(15, 26px) !important;
      grid-template-rows: repeat(15, 26px) !important;
      width: 390px !important;
      height: 390px !important;
      border: 3px solid #334155;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 12px 32px rgba(0,0,0,0.28);
      background: #ffffff;
      user-select: none;
      box-sizing: border-box !important;
      position: relative;
    }

    @media (max-width: 480px) {
      .ludo-board-grid {
        grid-template-columns: repeat(15, 21px) !important;
        grid-template-rows: repeat(15, 21px) !important;
        width: 315px !important;
        height: 315px !important;
      }
    }

    /* Yards */
    .ludo-yard {
      padding: 8px;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .ludo-yard.red-yard {
      grid-column: 1 / 7;
      grid-row: 1 / 7;
      background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    }

    .ludo-yard.green-yard {
      grid-column: 10 / 16;
      grid-row: 1 / 7;
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
    }

    .ludo-yard.blue-yard {
      grid-column: 1 / 7;
      grid-row: 10 / 16;
      background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
    }

    .ludo-yard.yellow-yard {
      grid-column: 10 / 16;
      grid-row: 10 / 16;
      background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    }

    .ludo-yard.yard-active-turn {
      outline: 3px solid #38bdf8;
      box-shadow: 0 0 16px rgba(56, 189, 248, 0.6);
      transform: scale(1.02);
      z-index: 2;
    }

    .yard-player-lbl {
      display: block;
      font-size: 8.5px;
      color: #64748b;
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 90px;
    }

    .yard-box {
      width: 100%;
      height: 100%;
      background: #ffffff;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: inset 0 2px 6px rgba(0,0,0,0.15);
      padding: 6px;
      box-sizing: border-box;
    }

    .yard-box.decorative {
      opacity: 0.65;
    }

    .yard-title {
      font-size: 10.5px;
      font-weight: 800;
      color: #334155;
      margin-bottom: 6px;
      text-transform: uppercase;
      letter-spacing: 0.4px;
    }

    .yard-slots {
      display: grid !important;
      grid-template-columns: repeat(2, 28px);
      grid-template-rows: repeat(2, 28px);
      gap: 6px;
      align-items: center;
      justify-content: center;
    }

    .yard-token-slot {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #f1f5f9;
      border: 1.5px dashed #cbd5e1;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .slot-empty {
      font-size: 10px;
      color: #94a3b8;
      font-weight: 700;
    }

    /* Center Home Victory Area */
    .ludo-center-home {
      grid-column: 7 / 10;
      grid-row: 7 / 10;
      position: relative;
      background: #1e293b;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .home-triangle {
      position: absolute;
      width: 0;
      height: 0;
      border-style: solid;
    }

    .home-triangle.red-tri {
      top: 0; left: 0; bottom: 0;
      border-width: 39px 0 39px 39px;
      border-color: transparent transparent transparent #ef4444;
    }

    .home-triangle.green-tri {
      top: 0; left: 0; right: 0;
      border-width: 39px 39px 0 39px;
      border-color: #10b981 transparent transparent transparent;
    }

    .home-triangle.yellow-tri {
      top: 0; right: 0; bottom: 0;
      border-width: 39px 39px 39px 0;
      border-color: transparent #f59e0b transparent transparent;
    }

    .home-triangle.blue-tri {
      bottom: 0; left: 0; right: 0;
      border-width: 0 39px 39px 39px;
      border-color: transparent transparent #3b82f6 transparent;
    }

    .home-center-core {
      position: relative;
      z-index: 5;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }

    .home-crown {
      font-size: 18px;
      filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
    }

    .home-finished-tokens {
      display: flex;
      gap: 3px;
      margin-top: 2px;
    }

    .tok-finished {
      font-size: 9px;
      font-weight: 800;
      padding: 1px 3px;
      border-radius: 4px;
      background: rgba(0,0,0,0.6);
      color: #fff;
    }

    /* Pathway Cells */
    .ludo-cell {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 0.5px solid #cbd5e1;
      background: #ffffff;
      box-sizing: border-box;
      font-size: 11px;
    }

    [data-theme="dark"] .ludo-cell {
      background: #1e293b;
      border-color: #334155;
    }

    .cell-red-start {
      background: #fee2e2 !important;
      border: 1.5px solid #ef4444 !important;
    }

    .cell-green-start {
      background: #d1fae5 !important;
      border: 1.5px solid #10b981 !important;
    }

    .cell-red-stretch {
      background: #ef4444 !important;
      color: #ffffff !important;
    }

    .cell-green-stretch {
      background: #10b981 !important;
      color: #ffffff !important;
    }

    .cell-safe-star {
      background: #fef3c7 !important;
    }

    .cell-star-glyph {
      font-size: 11px;
      line-height: 1;
      position: absolute;
      opacity: 0.85;
      pointer-events: none;
    }

    .cell-arrow-glyph {
      font-size: 10px;
      font-weight: 800;
      color: inherit;
      position: absolute;
      opacity: 0.7;
      pointer-events: none;
    }

    /* Tokens */
    .ludo-token {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 10px;
      color: #ffffff;
      cursor: default;
      transition: all 0.15s ease;
      z-index: 10;
      user-select: none;
    }

    .ludo-token.token-red {
      background: radial-gradient(circle at 35% 35%, #f87171, #b91c1c);
      border: 1.5px solid #ffffff;
      box-shadow: 0 2px 5px rgba(185, 28, 28, 0.7);
    }

    .ludo-token.token-green {
      background: radial-gradient(circle at 35% 35%, #34d399, #047857);
      border: 1.5px solid #ffffff;
      box-shadow: 0 2px 5px rgba(4, 120, 87, 0.7);
    }

    .ludo-token.token-yellow {
      background: radial-gradient(circle at 35% 35%, #fde047, #d97706);
      border: 1.5px solid #ffffff;
      box-shadow: 0 2px 5px rgba(217, 119, 6, 0.7);
    }

    .ludo-token.token-blue {
      background: radial-gradient(circle at 35% 35%, #60a5fa, #1d4ed8);
      border: 1.5px solid #ffffff;
      box-shadow: 0 2px 5px rgba(29, 78, 216, 0.7);
    }

    .cell-yellow-start {
      background: #fef3c7 !important;
      border: 1.5px solid #f59e0b !important;
    }

    .cell-blue-start {
      background: #dbeafe !important;
      border: 1.5px solid #3b82f6 !important;
    }

    .cell-yellow-stretch {
      background: #f59e0b !important;
      color: #ffffff !important;
    }

    .cell-blue-stretch {
      background: #3b82f6 !important;
      color: #ffffff !important;
    }

    .tok-finished.yellow { background: #d97706; }
    .tok-finished.blue { background: #2563eb; }

    .progress-pill.yellow { border-left: 4px solid #f59e0b; }
    .progress-pill.blue { border-left: 4px solid #3b82f6; }

    .ludo-players-wrap {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      align-items: center;
    }

    .player-tag.turn-active {
      box-shadow: 0 0 10px rgba(56, 189, 248, 0.7);
      border-color: #38bdf8 !important;
    }

    .ludo-mode-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 8px;
    }

    .ludo-mode-btn {
      flex: 1;
      min-width: 90px;
      padding: 8px 12px;
      border-radius: 8px;
      border: 1px solid var(--border-sm, #334155);
      background: var(--bg-card, #1e293b);
      color: var(--text-1, #e2e8f0);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      text-align: center;
      transition: all 0.15s ease;
    }

    .ludo-mode-btn.active {
      background: #3b82f6;
      border-color: #60a5fa;
      color: #ffffff;
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.35);
    }

    .ludo-token.movable {
      cursor: pointer !important;
      animation: ludoTokPulse 0.9s infinite alternate !important;
      transform: scale(1.18);
      box-shadow: 0 0 10px #38bdf8, 0 0 18px #0284c7 !important;
    }

    .ludo-token.movable:hover {
      transform: scale(1.3) !important;
    }

    @keyframes ludoTokPulse {
      from { transform: scale(1.1); filter: brightness(1); }
      to { transform: scale(1.22); filter: brightness(1.25); }
    }

    /* ── Ludo Interactive 3D Dice Console ── */
    .ludo-interactive-console {
      display: flex;
      align-items: center;
      gap: 16px;
      width: 100%;
      max-width: 440px;
      background: var(--bg-muted, #f8fafc);
      border: 1px solid var(--border-sm, #e2e8f0);
      border-radius: 14px;
      padding: 12px 16px;
      box-sizing: border-box;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    }

    [data-theme="dark"] .ludo-interactive-console {
      background: #151f32;
      border-color: #2b3952;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.4);
    }

    .ludo-dice-interactive-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;
    }

    .ludo-3d-dice {
      position: relative;
      width: 64px;
      height: 64px;
      background: linear-gradient(145deg, #ffffff 0%, #f8fafc 55%, #e2e8f0 100%) !important;
      border-radius: 14px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      box-shadow: 0 6px 0 #cbd5e1, 0 10px 20px rgba(0, 0, 0, 0.25), inset 0 2px 2px rgba(255, 255, 255, 0.95), inset 0 -2px 4px rgba(0, 0, 0, 0.08) !important;
      border: 3px solid #cbd5e1 !important;
      cursor: default;
      transition: transform 0.12s ease, opacity 0.12s ease;
      user-select: none;
      box-sizing: border-box !important;
      touch-action: manipulation;
    }

    [data-theme="dark"] .ludo-3d-dice {
      background: linear-gradient(145deg, #ffffff 0%, #f1f5f9 60%, #cbd5e1 100%) !important;
      box-shadow: 0 4px 0 #94a3b8, 0 8px 16px rgba(0, 0, 0, 0.45) !important;
    }

    .ludo-3d-dice.clickable {
      cursor: pointer !important;
      animation: ludoDicePulse 1.8s ease-in-out infinite alternate !important;
    }

    @keyframes ludoDicePulse {
      0% { transform: scale(0.98); }
      100% { transform: scale(1.04); }
    }

    .ludo-3d-dice.clickable:hover {
      transform: translateY(-2px);
    }

    .ludo-3d-dice.clickable:active {
      transform: translateY(2px) scale(0.96);
    }

    .ludo-3d-dice.border-red {
      border-color: #ef4444 !important;
      box-shadow: 0 4px 0 #dc2626, 0 6px 14px rgba(239, 68, 68, 0.3) !important;
    }
    .ludo-3d-dice.border-green {
      border-color: #10b981 !important;
      box-shadow: 0 4px 0 #059669, 0 6px 14px rgba(16, 185, 129, 0.3) !important;
    }
    .ludo-3d-dice.border-yellow {
      border-color: #f59e0b !important;
      box-shadow: 0 4px 0 #d97706, 0 6px 14px rgba(245, 158, 11, 0.3) !important;
    }
    .ludo-3d-dice.border-blue {
      border-color: #3b82f6 !important;
      box-shadow: 0 4px 0 #2563eb, 0 6px 14px rgba(59, 130, 246, 0.3) !important;
    }

    .ludo-direct-number-box {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      width: 100% !important;
      height: 100% !important;
      user-select: none !important;
      pointer-events: none !important;
    }

    .ludo-direct-num {
      font-size: 38px !important;
      font-weight: 900 !important;
      line-height: 1 !important;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, system-ui, sans-serif !important;
      color: #0f172a !important;
      letter-spacing: -1px;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
      pointer-events: none !important;
    }

    [data-theme="dark"] .ludo-direct-num {
      color: #0f172a !important;
    }

    .ludo-direct-number-box.num-6 .ludo-direct-num {
      color: #ef4444 !important;
      text-shadow: 0 1px 4px rgba(239, 68, 68, 0.35);
    }

    .ludo-3d-dice.rolling {
      animation: ludoDiceWobble 0.22s ease-in-out infinite alternate !important;
      pointer-events: none !important;
    }

    @keyframes ludoDiceWobble {
      0% { transform: rotate(-7deg) scale(0.96); }
      100% { transform: rotate(7deg) scale(1.04); }
    }

    .ludo-3d-dice.just-rolled {
      animation: ludoDicePop 0.32s cubic-bezier(0.34, 1.56, 0.64, 1) !important;
    }

    @keyframes ludoDicePop {
      0% { transform: scale(0.85); }
      50% { transform: scale(1.15); }
      100% { transform: scale(1); }
    }

    .ludo-dice-svg {
      display: block !important;
      width: 52px !important;
      height: 52px !important;
      pointer-events: none !important;
      user-select: none !important;
      filter: drop-shadow(0 1px 1px rgba(0,0,0,0.08));
    }

    .ludo-dice-face {
      width: 48px !important;
      height: 48px !important;
      display: grid !important;
      grid-template-columns: repeat(3, 1fr) !important;
      grid-template-rows: repeat(3, 1fr) !important;
      gap: 3px !important;
      padding: 3px !important;
      box-sizing: border-box !important;
    }

    .ludo-pip {
      display: block !important;
      width: 10px !important;
      height: 10px !important;
      border-radius: 50% !important;
      margin: auto !important;
      padding: 0 !important;
      box-sizing: border-box !important;
      line-height: 0 !important;
      font-size: 0 !important;
    }

    .ludo-pip.ludo-pip-empty {
      visibility: hidden !important;
      opacity: 0 !important;
      pointer-events: none !important;
      background: transparent !important;
      box-shadow: none !important;
      padding: 0 !important;
      margin: auto !important;
      width: 10px !important;
      height: 10px !important;
    }

    .ludo-pip.ludo-pip-filled {
      visibility: visible !important;
      opacity: 1 !important;
      background: radial-gradient(circle at 35% 35%, #334155, #0f172a) !important;
      box-shadow: inset 0 2px 3px rgba(0,0,0,0.85), 0 1px 1px rgba(255,255,255,0.9) !important;
    }

    .ludo-dice-face.face-1 .ludo-pip.ludo-pip-filled {
      background: radial-gradient(circle at 35% 35%, #ef4444, #b91c1c) !important;
      width: 16px !important;
      height: 16px !important;
      box-shadow: inset 0 2px 4px rgba(0,0,0,0.5), 0 1px 2px rgba(255,255,255,0.8), 0 0 8px rgba(239, 68, 68, 0.45) !important;
    }

    .ludo-dice-action-badge {
      font-size: 10.5px;
      font-weight: 800;
      letter-spacing: 0.3px;
      text-transform: uppercase;
      text-align: center;
      white-space: nowrap;
    }

    .badge-click-roll {
      display: inline-flex !important;
      align-items: center !important;
      gap: 5px !important;
      color: #ffffff !important;
      background: linear-gradient(135deg, #3b82f6, #2563eb) !important;
      padding: 4px 11px !important;
      border-radius: 8px !important;
      border: 1px solid rgba(255, 255, 255, 0.25) !important;
      box-shadow: 0 3px 8px rgba(37, 99, 235, 0.35) !important;
      cursor: pointer !important;
      font-size: 10.5px !important;
      font-weight: 800 !important;
      animation: badgePulse 1.2s infinite alternate !important;
      transition: transform 0.15s ease, box-shadow 0.15s ease !important;
    }

    .badge-click-roll:hover {
      transform: translateY(-1px) scale(1.05) !important;
      box-shadow: 0 5px 12px rgba(37, 99, 235, 0.5) !important;
    }

    .badge-click-roll:active {
      transform: translateY(1px) scale(0.97) !important;
    }

    @keyframes badgePulse {
      from { transform: scale(0.98); opacity: 0.92; }
      to { transform: scale(1.03); opacity: 1; }
    }

    .badge-rolled-val {
      color: #047857 !important;
      background: rgba(16, 185, 129, 0.16) !important;
      padding: 4px 10px !important;
      border-radius: 8px !important;
      border: 1px solid rgba(16, 185, 129, 0.35) !important;
      font-weight: 800 !important;
    }

    [data-theme="dark"] .badge-rolled-val {
      color: #34d399 !important;
      background: rgba(16, 185, 129, 0.2) !important;
    }

    .badge-last-roll {
      color: var(--text-2, #64748b) !important;
      background: var(--bg-card, #e2e8f0) !important;
      padding: 3px 8px !important;
      border-radius: 6px !important;
      border: 1px solid rgba(100, 116, 139, 0.25) !important;
    }

    .badge-waiting {
      color: var(--text-3, #94a3b8);
      font-size: 10px;
    }

    .ludo-console-status-pane {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .ludo-turn-indicator-bar {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: wrap;
    }

    .ludo-turn-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      flex-shrink: 0;
    }

    .ludo-turn-dot.red { background: #ef4444; box-shadow: 0 0 6px #ef4444; }
    .ludo-turn-dot.green { background: #10b981; box-shadow: 0 0 6px #10b981; }
    .ludo-turn-dot.yellow { background: #f59e0b; box-shadow: 0 0 6px #f59e0b; }
    .ludo-turn-dot.blue { background: #3b82f6; box-shadow: 0 0 6px #3b82f6; }

    .ludo-turn-player-tag {
      font-size: 12.5px;
      color: var(--text-1, #0f172a);
    }

    [data-theme="dark"] .ludo-turn-player-tag {
      color: #f1f5f9;
    }

    .ludo-guidance-message {
      font-size: 12px;
      color: var(--text-2, #64748b);
      line-height: 1.4;
    }

    .ludo-guidance-message.highlight {
      color: #0284c7;
      font-weight: 700;
    }

    [data-theme="dark"] .ludo-guidance-message.highlight {
      color: #38bdf8;
    }

    .ludo-last-action-caption {
      font-size: 11px;
      color: var(--text-3, #94a3b8);
      background: var(--bg-card, #ffffff);
      padding: 3px 8px;
      border-radius: 6px;
      border: 1px solid var(--border-sm, #e2e8f0);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    [data-theme="dark"] .ludo-last-action-caption {
      background: #0f172a;
      border-color: #334155;
      color: #94a3b8;
    }

    /* ── Home Finished Celebratory Pawns & Badges ── */
    .yard-home-badge {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      font-size: 10px;
      font-weight: 800;
      color: #b45309;
      background: #fef3c7;
      border: 1px solid #fde68a;
      padding: 2px 6px;
      border-radius: 10px;
      margin-left: 5px;
    }

    [data-theme="dark"] .yard-home-badge {
      color: #fde047;
      background: rgba(245, 158, 11, 0.2);
      border-color: rgba(245, 158, 11, 0.4);
    }

    .tok-home-champion {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 2px 5px;
      border-radius: 10px;
      background: linear-gradient(135deg, #f59e0b, #d97706);
      border: 1.5px solid #fef08a;
      box-shadow: 0 0 10px rgba(245, 158, 11, 0.8), 0 2px 4px rgba(0,0,0,0.3);
      color: #ffffff;
      font-size: 10px;
      font-weight: 800;
      animation: homePawnGlow 1.5s infinite alternate;
    }

    .home-tri-pawn {
      position: absolute;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 8px;
      font-weight: 800;
      padding: 1px 3px;
      border-radius: 4px;
      background: rgba(0, 0, 0, 0.7);
      color: #fef08a;
      box-shadow: 0 0 6px rgba(245, 158, 11, 0.9);
      z-index: 6;
    }
    .home-triangle.red-tri .home-tri-pawn { left: 4px; top: 35%; }
    .home-triangle.green-tri .home-tri-pawn { top: 4px; left: 35%; }
    .home-triangle.yellow-tri .home-tri-pawn { right: 4px; top: 35%; }
    .home-triangle.blue-tri .home-tri-pawn { bottom: 4px; left: 35%; }

    .ludo-token.token-reached-home {
      background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%) !important;
      border: 2px solid #fef08a !important;
      box-shadow: 0 0 10px rgba(245, 158, 11, 0.9), 0 2px 4px rgba(0,0,0,0.4) !important;
      color: #ffffff !important;
      position: relative;
      animation: homePawnGlow 1.4s infinite alternate;
    }
    .home-crown-mini {
      position: absolute;
      top: -9px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 12px;
      filter: drop-shadow(0 1px 2px rgba(0,0,0,0.8));
    }
    .yard-token-slot.slot-home {
      border-color: rgba(245, 158, 11, 0.7) !important;
      background: rgba(245, 158, 11, 0.1) !important;
    }

    @keyframes homePawnGlow {
      from { box-shadow: 0 0 6px #f59e0b; }
      to { box-shadow: 0 0 14px #fbbf24; transform: scale(1.05); }
    }

    [data-theme="dark"] .progress-pill.green {
      background: rgba(16, 185, 129, 0.15);
      border-color: rgba(16, 185, 129, 0.4);
      color: #86efac;
    }

    .chess-move-token {
      background: var(--bg-card, #ffffff);
      padding: 2px 6px;
      border-radius: 4px;
      font-family: monospace;
    }

    /* Game Over Banner in Modal */
    .arena-game-over-banner {
      margin-top: 14px;
      padding: 14px 18px;
      border-radius: 12px;
      background: linear-gradient(135deg, rgba(0, 112, 243, 0.15) 0%, rgba(56, 189, 248, 0.15) 100%);
      border: 1px solid #38BDF8;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .game-over-icon {
      font-size: 32px;
    }

    .game-over-text h4 {
      margin: 0;
      font-size: 16px;
      font-weight: 800;
      color: #0284C7;
    }

    [data-theme="dark"] .game-over-text h4 {
      color: #a5b4fc;
    }

    .game-over-text p {
      margin: 2px 0 0 0;
      font-size: 12.5px;
      color: var(--text-2, #475569);
    }

    .btn-arena-rematch {
      padding: 8px 16px;
      background: linear-gradient(135deg, #0070F3 0%, #0284C7 100%);
      color: #ffffff;
      border: none;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 3px 10px rgba(0, 112, 243, 0.3);
    }

    /* General modal shared components */
    .bonding-modal-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      width: 100%;
      height: 100%;
      background: rgba(15, 23, 42, 0.65);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 9999;
      padding: 16px;
      box-sizing: border-box;
    }

    .bonding-modal-card {
      background: var(--bg-card, #ffffff);
      border: 1px solid var(--border-sm, #e2e8f0);
      border-radius: 18px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.2);
      max-height: 90vh;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      animation: modalFadeIn 0.2s ease-out;
    }

    [data-theme="dark"] .bonding-modal-card {
      background: var(--bg-surface, #111827);
      border-color: var(--border-subtle, #1f2937);
      box-shadow: 0 20px 50px rgba(0,0,0,0.6);
    }

    @keyframes modalFadeIn {
      from { opacity: 0; transform: scale(0.96); }
      to { opacity: 1; transform: scale(1); }
    }

    .bonding-modal-header {
      padding: 16px 22px;
      border-bottom: 1px solid var(--border-sm, #e2e8f0);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    [data-theme="dark"] .bonding-modal-header {
      border-color: #1f2937;
    }

    .bonding-modal-header h3 {
      font-size: 16px;
      font-weight: 700;
      margin: 0;
    }

    .bonding-modal-close {
      background: transparent;
      border: none;
      font-size: 24px;
      line-height: 1;
      cursor: pointer;
      color: var(--text-3, #94a3b8);
    }

    .bonding-modal-body {
      padding: 20px 22px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .bonding-modal-footer {
      padding: 14px 22px;
      border-top: 1px solid var(--border-sm, #e2e8f0);
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 10px;
    }

    [data-theme="dark"] .bonding-modal-footer {
      border-color: #1f2937;
    }

    .bonding-form-label {
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 6px;
      display: block;
      color: var(--text-1, #0f172a);
    }

    [data-theme="dark"] .bonding-form-label {
      color: #f1f5f9;
    }

    .bonding-input, .bonding-select {
      width: 100%;
      padding: 10px 12px;
      border-radius: 9px;
      border: 1px solid var(--border-sm, #cbd5e1);
      background: var(--bg-muted, #f8fafc);
      color: inherit;
      font-size: 13px;
      outline: none;
    }

    [data-theme="dark"] .bonding-input, [data-theme="dark"] .bonding-select {
      background: #1e293b;
      border-color: #334155;
    }

    .bonding-btn-primary {
      padding: 9px 16px;
      background: linear-gradient(135deg, #0070F3 0%, #0284C7 100%);
      color: #ffffff;
      border: none;
      border-radius: 9px;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }

    .bonding-btn-secondary {
      padding: 9px 14px;
      background: transparent;
      border: 1px solid #cbd5e1;
      color: var(--text-2, #475569);
      border-radius: 9px;
      font-size: 13px;
      cursor: pointer;
    }

    .bonding-btn-danger {
      padding: 6px 12px;
      background: rgba(239, 68, 68, 0.12);
      border: 1px solid rgba(239, 68, 68, 0.3);
      color: #ef4444;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }

    .bonding-add-member-row {
      display: flex;
      gap: 10px;
    }

    .bonding-members-list {
      max-height: 200px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .bonding-member-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 10px;
      border-radius: 8px;
      background: var(--bg-muted, #f8fafc);
    }

    [data-theme="dark"] .bonding-member-item {
      background: #1e293b;
    }

    .bonding-member-left {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .bonding-member-avatar {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: #e0e7ff;
      color: #4338ca;
      font-size: 12px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .bonding-member-name {
      font-size: 13px;
      font-weight: 600;
    }

    .bonding-member-role {
      font-size: 11px;
      color: var(--text-3, #64748b);
      margin-left: 6px;
    }

    .you-badge {
      font-size: 11px;
      color: #0070F3;
      font-weight: 700;
    }

    .bonding-danger-zone {
      margin-top: 16px;
      padding: 14px;
      border: 1px dashed rgba(239, 68, 68, 0.4);
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      background: rgba(239, 68, 68, 0.03);
    }

    .danger-zone-text strong {
      display: block;
      color: #ef4444;
      font-size: 13px;
    }

    .danger-zone-text span {
      font-size: 12px;
      color: var(--text-3, #64748b);
    }

    .bonding-user-pick-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 280px;
      overflow-y: auto;
    }

    .bonding-user-pick-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px;
      border-radius: 10px;
      background: var(--bg-muted, #f8fafc);
      cursor: pointer;
      transition: background 0.15s ease;
    }

    [data-theme="dark"] .bonding-user-pick-item {
      background: #1e293b;
    }

    .bonding-user-pick-item:hover {
      background: rgba(0, 112, 243, 0.1);
    }

    .bonding-user-pick-info {
      flex: 1;
      margin-left: 10px;
    }

    .user-pick-name {
      font-size: 13.5px;
      font-weight: 700;
      display: block;
    }

    .user-pick-role {
      font-size: 11.5px;
      color: var(--text-3, #64748b);
    }

    .bonding-avatar-picker {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .avatar-opt {
      font-size: 22px;
      padding: 8px 12px;
      border-radius: 10px;
      border: 1px solid var(--border-sm, #cbd5e1);
      cursor: pointer;
      transition: all 0.15s ease;
    }

    .avatar-opt.active {
      border-color: #0070F3;
      background: rgba(0, 112, 243, 0.12);
      transform: scale(1.08);
    }

    .bonding-member-checkboxes {
      max-height: 180px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 6px;
      border: 1px solid var(--border-sm, #cbd5e1);
      border-radius: 10px;
      padding: 8px;
    }

    .bonding-check-label {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      cursor: pointer;
      padding: 4px;
      border-radius: 6px;
    }

    .bonding-check-label:hover {
      background: var(--bg-hover, #f1f5f9);
    }

    [data-theme="dark"] .bonding-check-label:hover {
      background: #1e293b;
    }

    .bonding-emoji-popup {
      position: absolute;
      background: #ffffff;
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 6px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 4px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.18);
      z-index: 10001;
    }

    [data-theme="dark"] .bonding-emoji-popup {
      background: #1c2638;
      border-color: #334361;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }

    .emoji-opt-btn {
      font-size: 24px;
      padding: 8px;
      border: none;
      background: transparent;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.15s ease;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .emoji-opt-btn:hover {
      background: var(--bg-hover, #f1f5f9);
      transform: scale(1.2);
    }

    [data-theme="dark"] .emoji-opt-btn:hover {
      background: #2a374f;
    }

    /* Organized Chat Emoji Palette (Floating above input bar) */
    .bonding-chat-emoji-palette {
      width: 320px;
      max-width: calc(100vw - 24px);
      background: var(--bg-card, #ffffff);
      border: 1px solid var(--border-sm, #cbd5e1);
      border-radius: 16px;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.16);
      z-index: 10002;
      overflow: hidden;
      animation: bondingPalettePop 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes bondingPalettePop {
      from { opacity: 0; transform: translateY(8px) scale(0.96); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    [data-theme="dark"] .bonding-chat-emoji-palette {
      background: #111827;
      border-color: #374151;
      box-shadow: 0 20px 48px rgba(0, 0, 0, 0.55);
    }

    .emoji-palette-tabs {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 10px;
      background: var(--bg-muted, #f8fafc);
      border-bottom: 1px solid var(--border-sm, #e2e8f0);
    }

    [data-theme="dark"] .emoji-palette-tabs {
      background: #1f2937;
      border-color: #374151;
    }

    .emoji-tab-btn {
      flex: 1;
      height: 36px;
      padding: 0;
      border: none;
      background: transparent;
      font-size: 20px;
      border-radius: 10px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.15s ease;
    }

    .emoji-tab-btn:hover {
      background: var(--bg-hover, #f1f5f9);
      transform: scale(1.08);
    }

    [data-theme="dark"] .emoji-tab-btn:hover {
      background: #374151;
    }

    .emoji-tab-btn.active {
      background: rgba(0, 112, 243, 0.14);
      border-bottom: 2px solid #0070F3;
      transform: scale(1.1);
    }

    [data-theme="dark"] .emoji-tab-btn.active {
      background: rgba(0, 112, 243, 0.25);
      border-bottom-color: #38BDF8;
    }

    .emoji-palette-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 14px 4px;
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: var(--text-3, #94a3b8);
    }

    .emoji-palette-close {
      border: none;
      background: transparent;
      font-size: 20px;
      line-height: 1;
      color: var(--text-3, #94a3b8);
      cursor: pointer;
      padding: 2px 6px;
      border-radius: 6px;
      transition: all 0.15s ease;
    }

    .emoji-palette-close:hover {
      color: #ef4444;
      background: rgba(239, 68, 68, 0.1);
    }

    .emoji-palette-grid {
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 6px;
      padding: 8px 12px 14px;
      max-height: 220px;
      overflow-y: auto;
    }

    .chat-emoji-cell {
      height: 42px;
      border: none;
      background: transparent;
      font-size: 24px;
      line-height: 1;
      border-radius: 10px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.12s ease, background 0.12s ease;
      user-select: none;
    }

    .chat-emoji-cell:hover {
      background: rgba(0, 112, 243, 0.12);
      transform: scale(1.22);
    }

    [data-theme="dark"] .chat-emoji-cell:hover {
      background: rgba(0, 112, 243, 0.22);
    }
    /* Dots & Boxes 4x4 Arena & Multiplayer Board Styles */
    .dotsboxes-arena-layout {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      width: 100%;
      max-width: 440px;
      margin: 0 auto;
    }
    .dotsboxes-scoreboard {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: center;
      width: 100%;
    }
    .dots-player-card {
      display: flex;
      flex-direction: column;
      padding: 8px 14px;
      border-radius: 12px;
      background: rgba(30, 41, 59, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.1);
      min-width: 90px;
      transition: all 0.2s ease;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    }
    .dots-player-card.is-turn-active {
      border-color: #38bdf8;
      box-shadow: 0 0 14px rgba(56, 189, 248, 0.4);
      transform: translateY(-2px);
    }
    .dots-player-header {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 700;
      color: #f8fafc;
      margin-bottom: 4px;
    }
    .dots-player-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex-shrink: 0;
      box-shadow: 0 0 6px currentColor;
    }
    .dots-player-name {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 90px;
    }
    .dots-turn-pill {
      font-size: 9px;
      font-weight: 800;
      padding: 2px 5px;
      border-radius: 4px;
      background: #38bdf8;
      color: #0f172a;
      letter-spacing: 0.5px;
      margin-left: auto;
    }
    .dots-player-score {
      display: flex;
      align-items: baseline;
      gap: 4px;
    }
    .dots-player-score .score-val {
      font-size: 20px;
      font-weight: 900;
      line-height: 1;
    }
    .dots-player-score .score-lbl {
      font-size: 11px;
      color: #94a3b8;
      font-weight: 600;
    }
    .dotsboxes-board-wrapper {
      position: relative;
      padding: 18px;
      background: rgba(15, 23, 42, 0.9);
      border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: inset 0 2px 14px rgba(0, 0, 0, 0.5), 0 8px 24px rgba(0, 0, 0, 0.3);
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .dotsboxes-grid {
      display: grid;
      grid-template-columns: 14px 52px 14px 52px 14px 52px 14px 52px 14px;
      grid-template-rows: 14px 52px 14px 52px 14px 52px 14px 52px 14px;
      align-items: center;
      justify-items: center;
      user-select: none;
    }
    .dots-cell.dot-intersection {
      width: 14px;
      height: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 5;
    }
    .dots-dot {
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #f8fafc;
      box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);
      pointer-events: none;
    }
    .dots-cell.dots-line {
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.15s ease;
      z-index: 3;
    }
    .dots-cell.dots-line.h-line {
      width: 52px;
      height: 14px;
    }
    .dots-cell.dots-line.v-line {
      width: 14px;
      height: 52px;
    }
    .dots-cell.dots-line.h-line .dots-line-bar {
      width: 50px;
      height: 6px;
      border-radius: 3px;
      background: rgba(255, 255, 255, 0.12);
      transition: all 0.15s ease;
    }
    .dots-cell.dots-line.v-line .dots-line-bar {
      width: 6px;
      height: 50px;
      border-radius: 3px;
      background: rgba(255, 255, 255, 0.12);
      transition: all 0.15s ease;
    }
    .dots-cell.dots-line.clickable {
      cursor: pointer;
    }
    .dots-cell.dots-line.clickable:hover .dots-line-bar {
      background: rgba(56, 189, 248, 0.85);
      box-shadow: 0 0 10px #38bdf8;
      transform: scale(1.15);
    }
    .dots-cell.dots-line.drawn.color-red .dots-line-bar {
      background: #ef4444;
      box-shadow: 0 0 8px rgba(239, 68, 68, 0.8);
    }
    .dots-cell.dots-line.drawn.color-blue .dots-line-bar {
      background: #3b82f6;
      box-shadow: 0 0 8px rgba(59, 130, 246, 0.8);
    }
    .dots-cell.dots-line.drawn.color-green .dots-line-bar {
      background: #10b981;
      box-shadow: 0 0 8px rgba(16, 185, 129, 0.8);
    }
    .dots-cell.dots-line.drawn.color-amber .dots-line-bar {
      background: #f59e0b;
      box-shadow: 0 0 8px rgba(245, 158, 11, 0.8);
    }
    .dots-cell.dots-box {
      width: 52px;
      height: 52px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      transition: all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
      z-index: 1;
    }
    .dots-cell.dots-box.claimed {
      animation: boxClaimPop 0.3s ease-out;
    }
    @keyframes boxClaimPop {
      0% { transform: scale(0.6); opacity: 0; }
      100% { transform: scale(1); opacity: 1; }
    }
    .dots-cell.dots-box.claimed.color-red {
      background: rgba(239, 68, 68, 0.22);
      border: 1px solid rgba(239, 68, 68, 0.45);
    }
    .dots-cell.dots-box.claimed.color-blue {
      background: rgba(59, 130, 246, 0.22);
      border: 1px solid rgba(59, 130, 246, 0.45);
    }
    .dots-cell.dots-box.claimed.color-green {
      background: rgba(16, 185, 129, 0.22);
      border: 1px solid rgba(16, 185, 129, 0.45);
    }
    .dots-cell.dots-box.claimed.color-amber {
      background: rgba(245, 158, 11, 0.22);
      border: 1px solid rgba(245, 158, 11, 0.45);
    }
    .dots-box-claim-badge {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      line-height: 1;
    }
    .box-owner-initial {
      font-size: 16px;
      font-weight: 900;
      color: #f8fafc;
    }
    .box-score-tag {
      font-size: 9px;
      font-weight: 800;
      color: #38bdf8;
      margin-top: 2px;
    }
    .dotsboxes-console-bar {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      width: 100%;
      text-align: center;
      padding: 8px 12px;
      background: rgba(15, 23, 42, 0.5);
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.06);
    }
    .dots-guidance {
      font-size: 13px;
      font-weight: 600;
      color: #cbd5e1;
    }
    .dots-guidance.highlight {
      color: #38bdf8;
    }
    .dots-guidance strong {
      color: #ffffff;
    }
    .dots-caption {
      font-size: 11.5px;
      color: #94a3b8;
    }

    /* Chat Emoji Palette Popover */
    .chat-emoji-picker-popover {
      position: absolute;
      bottom: calc(100% + 8px);
      left: 10px;
      width: 290px;
      max-height: 260px;
      background: var(--bg-surface, #1e293b);
      border: 1px solid var(--border-color, rgba(255, 255, 255, 0.12));
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
      z-index: 10005;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      animation: popoverFadeIn 0.15s ease-out;
    }
    @keyframes popoverFadeIn {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .emoji-picker-nav {
      display: flex;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(0, 0, 0, 0.15);
      padding: 4px;
      gap: 2px;
    }
    .emoji-picker-tab {
      flex: 1;
      padding: 4px;
      font-size: 15px;
      background: transparent;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      text-align: center;
      transition: background 0.12s;
    }
    .emoji-picker-tab:hover, .emoji-picker-tab.active {
      background: rgba(255, 255, 255, 0.12);
    }
    .emoji-picker-body {
      flex: 1;
      overflow-y: auto;
      padding: 8px;
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 4px;
    }
    .emoji-picker-btn {
      background: transparent;
      border: none;
      font-size: 20px;
      padding: 6px 2px;
      border-radius: 6px;
      cursor: pointer;
      text-align: center;
      transition: transform 0.1s, background 0.1s;
    }
    .emoji-picker-btn:hover {
      background: rgba(255, 255, 255, 0.12);
      transform: scale(1.2);
    }

    `,document.head.appendChild(i)}function Ia(n){if(!n)return"";const i=u(n),e=/(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;return i.replace(e,p=>`<a href="${p}" target="_blank" rel="noopener noreferrer" class="ci-360-inline-link">${p} ↗</a>`)}const ua=[{key:"To Do",label:"To Do",badgeClass:"todo"},{key:"Content",label:"Content",badgeClass:"content"},{key:"Design",label:"Design",badgeClass:"design"},{key:"Under Review",label:"Under Review",badgeClass:"review"},{key:"Ready to Leave",label:"Ready to Leave",badgeClass:"ready"}],Tt=[{key:"Task",label:"Task",icon:"📝",slug:"task"},{key:"Bug",label:"Bug",icon:"🐛",slug:"bug"},{key:"Feature",label:"Feature",icon:"✨",slug:"feature"},{key:"Internal",label:"Internal",icon:"🏢",slug:"internal"},{key:"Infrastructure",label:"Infrastructure",icon:"⚙️",slug:"infrastructure"},{key:"Client Request",label:"Client Request",icon:"💼",slug:"client-request"},{key:"General",label:"General",icon:"📌",slug:"general"}],Rt=[{key:"Critical",label:"Critical",icon:"🔴 ⬆⬆",color:"#ef4444"},{key:"High",label:"High",icon:"🟠 ⬆",color:"#f97316"},{key:"Medium",label:"Medium",icon:"🟡 〓",color:"#eab308"},{key:"Low",label:"Low",icon:"🟢 ⬇",color:"#22c55e"}];async function $i(n,i={}){const{userRole:e="employee",currentUser:p=null,initialTicketId:b=null}=i,m=e==="superadmin"||e==="admin";if(e==="client"||p&&p.role==="client"){n.innerHTML=`
      <div style="padding:40px;text-align:center;color:#ef4444;font-size:16px;font-weight:700;">
        ⛔ Access Denied: Support Tickets are internal to company staff only.
      </div>
    `;return}let c=[],r={},O=[],Y=[],P={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:i.initialJobId||"all",myIssuesOnly:!1},M=null,H="comments",f=!1;n.innerHTML=`
    <div class="ci-360-module-wrap">
      <!-- Top Header Toolbar -->
      <div class="ci-360-header-bar">
        <div class="ci-360-header-left">
          <div class="ci-360-breadcrumb">
            <span class="ci-360-project-icon">CI</span>
            <span>CI360 / SUPPORT / ${m?"ALL TICKETS (ADMIN)":"MY ASSIGNED TICKETS"}</span>
          </div>
          <div class="ci-360-title-row">
            <h2 class="ci-360-main-title">🎫 ${m?"Support Tickets Board":"Support Tickets"}</h2>
          </div>
        </div>
        <div class="ci-360-header-actions">
          <button class="btn-ci-360-secondary" id="btn-ci-360-refresh" title="Refresh Board">
            🔄 Refresh
          </button>
          <button class="btn-ci-360-primary" id="btn-ci-360-create-ticket">
            + Create Ticket
          </button>
        </div>
      </div>

      <!-- Stats Overview Ribbon -->
      <div class="ci-360-stats-ribbon" id="ci-360-stats-root">
        <div class="ci-360-stat-card"><span class="ci-360-stat-val">—</span><span class="ci-360-stat-lbl">Loading Stats...</span></div>
      </div>

      <!-- Filter Toolbar -->
      <div class="ci-360-filter-bar">
        <div class="ci-360-filter-left">
          <div class="ci-360-search-wrap">
            <span class="ci-360-search-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </span>
            <input type="text" id="ci-360-search-input" class="ci-360-search-input" placeholder="Search ticket (ID, title, description)..." />
          </div>

          <select id="ci-360-filter-priority" class="ci-360-filter-select">
            <option value="all">Priority: All</option>
            <option value="Critical">🔴 Critical</option>
            <option value="High">🟠 High</option>
            <option value="Medium">🟡 Medium</option>
            <option value="Low">🟢 Low</option>
          </select>

          <select id="ci-360-filter-category" class="ci-360-filter-select">
            <option value="all">Category: All</option>
            ${Tt.map(t=>`<option value="${t.key}">${t.icon} ${t.label}</option>`).join("")}
          </select>

          <select id="ci-360-filter-job" class="ci-360-filter-select">
            <option value="all">Linked Job: All</option>
          </select>

          <select id="ci-360-filter-assignee" class="ci-360-filter-select">
            <option value="all">Assignee: All</option>
            <option value="unassigned">Unassigned</option>
          </select>

          <button type="button" class="ci-360-pill-filter" id="ci-360-pill-my-issues">
            Only My Issues
          </button>

          <span class="ci-360-clear-filters" id="ci-360-clear-filters" style="display:none;">Clear Filters</span>
        </div>
      </div>

      <!-- Scrum Board Columns Container -->
      <div class="ci-360-board-columns" id="ci-360-board-columns-root">
        <div style="padding:40px;color:#94a3b8;font-size:14px;font-weight:600;">
          Loading Scrum Board...
        </div>
      </div>

      <!-- Modal Injection Root -->
      <div id="ci-360-modals-root"></div>
    </div>
  `,await Promise.all([xe(),me(),Be(),lt()]),it(),De(),ae(),Ge(),b&&gt(b);const te=setInterval(()=>{if(!document.contains(n)){clearInterval(te);return}!(n.querySelector(".dragging")||n.querySelector("input:focus")||n.querySelector("textarea:focus"))&&!M&&be()},12e3),re=()=>{document.contains(n)&&!M&&be()};window.addEventListener("focus",re);async function me(){try{const t=new URLSearchParams;P.search&&t.set("search",P.search),P.priority!=="all"&&t.set("priority",P.priority),P.category!=="all"&&t.set("category",P.category),P.assigneeId!=="all"&&t.set("assigneeId",P.assigneeId),P.jobId&&P.jobId!=="all"&&t.set("jobId",P.jobId),P.reporterId&&P.reporterId!=="all"&&t.set("reporterId",P.reporterId),P.scope==="created"&&t.set("reporterId",p?._id||p?.id),P.scope==="assigned"&&t.set("assigneeId",p?._id||p?.id),P.myIssuesOnly&&t.set("myIssuesOnly","true");const o=await Le("/tickets?"+t.toString());c=Array.isArray(o)?o:[]}catch(t){S(t.message||"Failed to load tickets",!0),c=[]}}async function xe(){try{r=await Le("/tickets/stats")}catch(t){console.warn("Could not fetch ticket stats:",t)}}async function Be(){try{let t;try{t=await Le("/tickets/staff")}catch{t=await Le("/users")}O=(t||[]).filter(o=>o.active!==!1&&o.role!=="client")}catch(t){console.warn("Could not fetch employees:",t),O=[]}}async function lt(){try{const t=await Le("/jobs?limit=250");Y=Array.isArray(t)?t:t?.jobs||[]}catch(t){console.warn("Could not fetch jobs:",t)}}function it(){const t=n.querySelector("#ci-360-stats-root");t&&(t.innerHTML=`
      <div class="ci-360-stat-card ${P.status==="all"&&!P.myIssuesOnly?"active":""}" data-stat-filter="all">
        <span class="ci-360-stat-val">${r.total||0}</span>
        <span class="ci-360-stat-lbl">Total Tickets</span>
      </div>
      <div class="ci-360-stat-card ${P.status==="To Do"?"active":""}" data-stat-filter="To Do">
        <span class="ci-360-stat-val">${r.toDo||0}</span>
        <span class="ci-360-stat-lbl">To Do</span>
      </div>
      <div class="ci-360-stat-card content ${P.status==="Content"?"active":""}" data-stat-filter="Content">
        <span class="ci-360-stat-val">${r.content??(r.inProgress||0)}</span>
        <span class="ci-360-stat-lbl">Content</span>
      </div>
      <div class="ci-360-stat-card design ${P.status==="Design"?"active":""}" data-stat-filter="Design">
        <span class="ci-360-stat-val">${r.design||0}</span>
        <span class="ci-360-stat-lbl">Design</span>
      </div>
      <div class="ci-360-stat-card review ${P.status==="Under Review"?"active":""}" data-stat-filter="Under Review">
        <span class="ci-360-stat-val">${r.underReview||0}</span>
        <span class="ci-360-stat-lbl">Under Review</span>
      </div>
      <div class="ci-360-stat-card ready ${P.status==="Ready to Leave"?"active":""}" data-stat-filter="Ready to Leave">
        <span class="ci-360-stat-val">${r.readyToLeave??(r.resolved||r.closed||0)}</span>
        <span class="ci-360-stat-lbl">Ready to Leave</span>
      </div>
      <div class="ci-360-stat-card critical" data-stat-filter="critical">
        <span class="ci-360-stat-val">${r.critical||0}</span>
        <span class="ci-360-stat-lbl">Critical 🔴</span>
      </div>
      <div class="ci-360-stat-card overdue" data-stat-filter="overdue">
        <span class="ci-360-stat-val">${r.overdue||0}</span>
        <span class="ci-360-stat-lbl">Overdue ⚠️</span>
      </div>
    `,t.querySelectorAll(".ci-360-stat-card").forEach(o=>{o.onclick=async()=>{const x=o.dataset.statFilter;x==="all"?(P.status="all",P.priority="all"):x==="critical"?(P.priority="Critical",P.status="all"):(P.status=x,P.priority="all"),await be()}}))}function ae(){const t=n.querySelector("#ci-360-filter-assignee");t&&(t.innerHTML=`
        <option value="all">Assignee: All</option>
        <option value="unassigned">Unassigned</option>
        ${O.map(x=>`
          <option value="${x._id}" ${P.assigneeId===x._id.toString()?"selected":""}>
            ${u(x.name)} (${u(x.role)})
          </option>
        `).join("")}
      `);const o=n.querySelector("#ci-360-filter-job");o&&(o.innerHTML=`
        <option value="all">Linked Job: All</option>
        ${Y.map(x=>`
          <option value="${x._id}" ${P.jobId===x._id.toString()?"selected":""}>
            📁 ${u(x.title||"Untitled Job")}
          </option>
        `).join("")}
      `)}function De(){const t=n.querySelector("#ci-360-board-columns-root");if(!t)return;const o={};ua.forEach(x=>{o[x.key]=[]}),c.forEach(x=>{let w=x.status||"To Do";w==="In Progress"?w="Content":w==="Resolved"?w="Under Review":w==="Closed"&&(w="Ready to Leave"),o[w]||(o[w]=[]),o[w].push(x)}),t.innerHTML=ua.map(x=>{const w=o[x.key]||[];return`
        <div class="ci-360-board-column" data-status="${x.key}">
          <div class="ci-360-column-header">
            <div class="ci-360-col-title-wrap">
              <span class="ci-360-col-title">${u(x.label)}</span>
              <span class="ci-360-col-badge">${w.length}</span>
            </div>
          </div>
          <div class="ci-360-cards-list" data-column-status="${x.key}">
            ${w.length===0?`
              <div style="padding:18px 6px;text-align:center;color:#475569;font-size:11px;font-style:italic;">
                No tickets
              </div>
            `:w.map(E=>qe(E)).join("")}
          </div>
        </div>
      `}).join(""),Pe(),St()}function qe(t){const o=Tt.find(v=>v.key===t.category)||Tt[0],x=Rt.find(v=>v.key===t.priority)||Rt[2],w=t.dueDate&&new Date(t.dueDate)<new Date&&t.status!=="Ready to Leave"&&t.status!=="Closed",E=(t.subtasks||[]).filter(v=>v.completed).length,L=(t.subtasks||[]).length,j=Array.isArray(t.assignees)&&t.assignees.length>0?t.assignees:t.assignee&&t.assignee.userId?[t.assignee]:[],I=p?._id||p?.id,B=t.reporter&&t.reporter.userId&&String(t.reporter.userId)===String(I)||t.userId&&String(t.userId)===String(I),q=e==="superadmin"||p?.role==="superadmin",g=B||q;let R="";if(j.length===0)R='<div class="ci-360-avatar unassigned" title="Unassigned">?</div>';else{const v=j.slice(0,3),z=j.length-3;R=`
        <div class="ci-360-avatar-group">
          ${v.map(W=>`
            <div class="ci-360-avatar" title="Assignee: ${u(W.name||"Member")} (${u(W.role||"")})">
              ${(W.avatar||W.name?.slice(0,1)||"U").toUpperCase()}
            </div>
          `).join("")}
          ${z>0?`
            <div class="ci-360-avatar extra-count" title="${z} more assignees: ${u(j.slice(3).map(W=>W.name).join(", "))}">
              +${z}
            </div>
          `:""}
        </div>
      `}return`
      <div class="ci-360-card" draggable="true" data-ticket-id="${t._id}">
        <div class="ci-360-card-top">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="ci-360-category-pill ${o.slug}">
              ${o.icon} ${o.label}
            </span>
            ${B?`
              <span class="ci-360-reporter-tag" title="You created this ticket">
                ✍️ By You
              </span>
            `:""}
            ${t.dueDate?`
              <span class="ci-360-due-pill ${w?"overdue":""}" title="Due Date">
                ${w?"⚠️ ":"📅 "}
                ${new Date(t.dueDate).toISOString().slice(0,10)}
              </span>
            `:""}
          </div>
          ${g?`
            <button type="button" class="ci-360-card-quick-del btn-delete-card-ticket" data-ticket-id="${t._id}" data-ticket-num="${u(t.ticketId)}" title="Delete Ticket (${q?"Superadmin":"Creator"})">
              🗑️
            </button>
          `:""}
        </div>

        <div class="ci-360-card-title" title="${u(t.title)}">
          ${u(t.title)}
        </div>

        ${t.jobTitle||t.jobId&&t.jobId.title?`
          <div class="ci-360-card-job-link" title="Linked Internal Job: ${u(t.jobTitle||t.jobId.title)}">
            📁 ${u(t.jobTitle||t.jobId.title)}
          </div>
        `:""}

        ${t.linkUrl||t.links&&t.links.length>0?`
          <div style="margin: 4px 0 2px 0;">
            <a href="${u(t.linkUrl||t.links[0]?.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-card-link-badge" onclick="event.stopPropagation();" title="Open URL: ${u(t.linkUrl||t.links[0]?.url)}">
              🔗 ${t.links&&t.links[0]?.title?u(t.links[0].title):"External Link"} ↗
            </a>
          </div>
        `:""}

        <div class="ci-360-card-bottom">
          <div class="ci-360-card-id-row">
            <span class="ci-360-pri-icon" title="Priority: ${x.label}">${x.icon}</span>
            <span class="ci-360-ticket-id">${u(t.ticketId)}</span>
          </div>

          <div class="ci-360-card-assignee-row">
            ${L>0?`
              <span class="ci-360-subtask-badge" title="${E} of ${L} subtasks completed">
                ☑ ${E}/${L}
              </span>
            `:""}
            ${R}
          </div>
        </div>
      </div>
    `}function Pe(){const t=n.querySelectorAll(".ci-360-card"),o=n.querySelectorAll(".ci-360-board-column");t.forEach(x=>{x.ondragstart=w=>{w.dataTransfer.setData("text/plain",x.dataset.ticketId),x.classList.add("dragging")},x.ondragend=()=>{x.classList.remove("dragging")}}),o.forEach(x=>{x.ondragover=w=>{w.preventDefault(),x.classList.add("drag-over")},x.ondragleave=()=>{x.classList.remove("drag-over")},x.ondrop=async w=>{w.preventDefault(),x.classList.remove("drag-over");const E=w.dataTransfer.getData("text/plain"),L=x.dataset.status;if(!E||!L)return;const j=c.find(g=>g._id.toString()===E);if(!j||j.status===L)return;const I=j.status,B=j.assignees?[...j.assignees]:[],q=j.assignee?{...j.assignee}:null;if(j.status=L,L==="Under Review"){const g={name:"John",role:"Staff",email:"john@ci360.local",avatar:"J"};j.assignee=g,j.assignees=[g]}De();try{const g=await st(`/tickets/${E}/status`,{status:L}),R=L==="Under Review"?`Moved ${g.ticketId} to Under Review (Default assigned to John)`:`Moved ${g.ticketId} to ${L}`;S(R,!1),await be()}catch(g){S(g.message||"Status update failed",!0),j.status=I,j.assignees=B,j.assignee=q,await be()}}})}function St(){n.querySelectorAll(".btn-delete-card-ticket").forEach(t=>{t.onclick=async o=>{o.stopPropagation(),o.preventDefault();const x=t.dataset.ticketId,w=t.dataset.ticketNum||"ticket";if(confirm(`Are you sure you want to permanently delete ticket ${w}?`)){t.disabled=!0;try{await rt(`/tickets/${x}`),S(`Ticket ${w} deleted`,!1),await be()}catch(E){S(E.message||"Failed to delete ticket",!0),t.disabled=!1}}}}),n.querySelectorAll(".ci-360-card").forEach(t=>{t.onclick=o=>{if(o.target.tagName==="A"||o.target.closest(".btn-delete-card-ticket"))return;const x=t.dataset.ticketId;gt(x)}})}function Ge(){const t=n.querySelector("#btn-ci-360-refresh");t&&(t.onclick=async()=>{await be(),S("Board updated",!1)});const o=n.querySelector("#btn-ci-360-create-ticket");o&&(o.onclick=()=>{xt()});const x=n.querySelector("#ci-360-search-input");let w=null;x&&(x.oninput=W=>{clearTimeout(w),w=setTimeout(async()=>{P.search=W.target.value.trim(),Xe(),await be()},300)});const E=n.querySelector("#ci-360-filter-priority");E&&(E.onchange=async W=>{P.priority=W.target.value,Xe(),await be()});const L=n.querySelector("#ci-360-filter-category");L&&(L.onchange=async W=>{P.category=W.target.value,Xe(),await be()});const j=n.querySelector("#ci-360-filter-job");j&&(j.onchange=async W=>{P.jobId=W.target.value,Xe(),await be()});const I=n.querySelector("#ci-360-filter-assignee");I&&(I.onchange=async W=>{P.assigneeId=W.target.value,Xe(),await be()});const B=n.querySelector("#ci-360-pill-my-issues");B&&(B.onclick=async()=>{P.myIssuesOnly=!P.myIssuesOnly,B.classList.toggle("active",P.myIssuesOnly),Xe(),await be()});const q=n.querySelector("#ci-360-pill-scope-all"),g=n.querySelector("#ci-360-pill-scope-assigned"),R=n.querySelector("#ci-360-pill-scope-created"),v=async W=>{P.scope=W,q&&q.classList.toggle("active",W==="all"),g&&g.classList.toggle("active",W==="assigned"),R&&R.classList.toggle("active",W==="created"),Xe(),await be()};q&&(q.onclick=()=>v("all")),g&&(g.onclick=()=>v("assigned")),R&&(R.onclick=()=>v("created"));const z=n.querySelector("#ci-360-clear-filters");z&&(z.onclick=async()=>{P={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:"all",myIssuesOnly:!1},x&&(x.value=""),E&&(E.value="all"),L&&(L.value="all");const W=n.querySelector("#ci-360-filter-job");W&&(W.value="all"),I&&(I.value="all"),B&&B.classList.remove("active"),q&&q.classList.add("active"),g&&g.classList.remove("active"),R&&R.classList.remove("active"),Xe(),await be()})}function Xe(){const t=n.querySelector("#ci-360-clear-filters");if(!t)return;const o=P.search||P.priority!=="all"||P.category!=="all"||P.jobId&&P.jobId!=="all"||P.assigneeId!=="all"||P.myIssuesOnly||P.scope&&P.scope!=="all";t.style.display=o?"inline":"none"}async function be(){await me(),De()}async function gt(t){const o=n.querySelector("#ci-360-modals-root");if(o){o.innerHTML=`
      <div class="ci-360-modal-backdrop">
        <div class="ci-360-modal-card" style="align-items:center;justify-content:center;">
          <div style="color:#94a3b8;font-size:15px;font-weight:600;">Loading Issue Details...</div>
        </div>
      </div>
    `;try{M=await Le(`/tickets/${t}`)}catch(x){S(x.message||"Could not load ticket",!0),o.innerHTML="";return}Ce()}}function Ce(){const t=n.querySelector("#ci-360-modals-root");if(!t||!M)return;const o=M,x=Tt.find(a=>a.key===o.category)||Tt[0];Rt.find(a=>a.key===o.priority)||Rt[2];const w=o.subtasks||[],E=w.filter(a=>a.completed).length,L=w.length>0?Math.round(E/w.length*100):0,j=o.attachments||[],I=o.comments||[],B=(o.history||[]).slice().reverse(),q=o.workLogs||[],g=o.linkedTickets||[],R=p?._id||p?.id,v=o.reporter&&o.reporter.userId&&String(o.reporter.userId)===String(R)||o.userId&&String(o.userId)===String(R),z=e==="superadmin"||p?.role==="superadmin",W=v||z,T=Array.isArray(o.assignees)&&o.assignees.length>0?o.assignees:o.assignee&&o.assignee.userId?[o.assignee]:[];T.some(a=>a&&a.userId&&String(a.userId)===String(R));const d=o.jobId?._id?o.jobId._id.toString():o.jobId?o.jobId.toString():"",s=o.jobTitle||o.jobId&&o.jobId.title||"";t.innerHTML=`
      <div class="ci-360-modal-backdrop" id="ci-360-detail-backdrop">
        <div class="ci-360-modal-card">
          <!-- Top Bar -->
          <div class="ci-360-modal-header">
            <div class="ci-360-modal-title-row">
              <span class="ci-360-category-pill ${x.slug}">${x.icon} ${x.label}</span>
              <span class="ci-360-ticket-id" style="font-size:13px;color:#38bdf8;">${u(o.ticketId)}</span>
            </div>
            <button class="ci-360-modal-close" id="btn-close-ci-360-modal" title="Close (Esc)">&times;</button>
          </div>

          <!-- 2-Column Body -->
          <div class="ci-360-detail-body">
            <!-- Left Main Column (68%) -->
            <div class="ci-360-detail-main">
              <!-- Issue Title Header -->
              <div class="ci-360-issue-header-wrap">
                <input type="text" class="ci-360-editable-title" id="inp-detail-title" value="${u(o.title)}" title="Click to edit title" />
              </div>

              <!-- Description Section -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>Description</span>
                  <button type="button" class="ci-360-tool-btn" id="btn-toggle-desc-edit">
                    ${f?"Cancel":"✏️ Edit"}
                  </button>
                </div>

                ${f?`
                  <div class="ci-360-editor-toolbar">
                    <button type="button" class="ci-360-tool-btn" data-fmt="bold"><strong>B</strong></button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="italic"><em>I</em></button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="bullet">• List</button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="code">&lt;/&gt;</button>
                  </div>
                  <textarea id="inp-detail-desc" class="ci-360-desc-editor" rows="6">${u(o.description||"")}</textarea>
                  <div style="display:flex;gap:8px;margin-top:6px;">
                    <button class="btn-ci-360-primary" id="btn-save-desc">Save Description</button>
                    <button class="btn-ci-360-secondary" id="btn-cancel-desc">Cancel</button>
                  </div>
                `:`
                  <div class="ci-360-desc-wrap" id="view-detail-desc">
                    ${o.description?Ia(o.description):'<span style="color:#64748b;font-style:italic;">No description provided. Click "Edit" to add details.</span>'}
                  </div>
                `}
              </div>

              <!-- Reference & External URLs (Figma, Loom, Live App, Docs) -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>🔗 Reference &amp; External Links (${(o.links||[]).length+(o.linkUrl&&!(o.links||[]).some(a=>a.url===o.linkUrl)?1:0)})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-toggle-add-link" style="font-size:11px;padding:4px 9px;">
                    + Add Link
                  </button>
                </div>

                <div id="add-link-form" class="ci-360-form-box" style="display:none;padding:12px;margin-bottom:10px;">
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    <input type="url" id="inp-new-link-url" class="ci-360-form-input" placeholder="Paste link URL (e.g. https://figma.com/..., https://loom.com/..., live website)..." />
                    <input type="text" id="inp-new-link-title" class="ci-360-form-input" placeholder="Link label / description (Optional, e.g. Figma UI, Loom Video, Live App)..." />
                    <div style="display:flex;gap:8px;justify-content:flex-end;">
                      <button type="button" class="btn-ci-360-secondary" id="btn-cancel-new-link" style="font-size:12px;padding:6px 12px;">Cancel</button>
                      <button type="button" class="btn-ci-360-primary" id="btn-save-new-link" style="font-size:12px;padding:6px 12px;">Save Link 🔗</button>
                    </div>
                  </div>
                </div>

                ${o.links&&o.links.length>0||o.linkUrl?`
                  <div class="ci-360-links-list" style="display:flex;flex-direction:column;gap:8px;">
                    ${o.linkUrl&&!(o.links||[]).some(a=>a.url===o.linkUrl)?`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${u(o.linkUrl)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${u(o.linkUrl)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">Primary Reference Link</div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${u(o.linkUrl)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${u(o.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                        </div>
                      </div>
                    `:""}
                    ${(o.links||[]).map(a=>`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${u(a.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${u(a.title||a.url)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">
                              ${a.title?`<span style="word-break:break-all;">${u(a.url)}</span> · `:""}Added by ${u(a.addedBy||"Staff")}
                            </div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${u(a.url)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${u(a.url)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                          <button type="button" class="ci-360-att-del btn-del-link" data-link-id="${a.id}" title="Remove Link">&times;</button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `:`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No reference links added yet. Click "+ Add Link" to attach Figma, Loom, Live App, or Drive links.</div>
                `}
              </div>

              <!-- Attachments Section (Fast streaming - any file format up to 1GB) -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>Attachments (${j.length})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-trigger-detail-upload" style="font-size:11px;padding:4px 9px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
                    <span>📎 Upload Any File / Video (Up to 1GB)</span>
                  </button>
                  <input type="file" id="inp-detail-att-upload" multiple style="display:none;" />
                </div>

                <div id="detail-att-upload-progress" style="display:none;margin-top:8px;"></div>

                ${j.length===0?`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No attachments yet. Upload MP4 videos (up to 1GB), screen recordings, screenshots, or logs.</div>
                `:`
                  <div class="ci-360-attachments-grid">
                    ${j.map(a=>{const y=a.type&&a.type.includes("video")||a.name&&a.name.match(/\.(mp4|mov|webm|avi|mkv)$/i)||a.url&&a.url.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
                        <div class="ci-360-att-card ${y?"is-video":""}" style="${y?"grid-column: 1 / -1; display:flex; flex-direction:column; gap:6px;":""}">
                          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;">
                            <div class="ci-360-att-left">
                              <span style="font-size:${y?"16px":"13px"};">${y?"🎬":"📎"}</span>
                              <div style="display:flex;flex-direction:column;min-width:0;">
                                <a href="${a.url}" target="_blank" rel="noopener noreferrer" class="ci-360-att-name" title="${u(a.name)}">
                                  ${u(a.name)}
                                </a>
                                <span style="font-size:10.5px;color:#94a3b8;">${va(a.size)} ${y?"• MP4 Video":""}</span>
                              </div>
                            </div>
                            <div style="display:flex;align-items:center;gap:6px;">
                              ${y?`
                                <button type="button" class="btn-play-att-video" data-slot="video-slot-${a.id}" style="background:#0284c7;color:#fff;border:none;border-radius:4px;padding:3px 9px;font-size:11px;font-weight:600;cursor:pointer;">
                                  ▶ Play Video
                                </button>
                              `:""}
                              <a href="${a.url}" download="${u(a.name)}" class="btn-ci-360-secondary" style="font-size:11px;padding:3px 7px;text-decoration:none;" title="Download">⬇</a>
                              <button type="button" class="ci-360-att-del btn-del-att" data-att-id="${a.id}" title="Delete file">&times;</button>
                            </div>
                          </div>
                          ${y?`
                            <div class="ci-360-video-slot" id="video-slot-${a.id}" style="display:none;margin-top:6px;width:100%;">
                              <video controls preload="metadata" style="width:100%;max-height:360px;border-radius:6px;background:#000;">
                                <source src="${a.url}" type="${a.type||"video/mp4"}">
                                Your browser does not support HTML5 video streaming.
                              </video>
                            </div>
                          `:""}
                        </div>
                      `}).join("")}
                  </div>
                `}
              </div>

              <!-- Subtasks Section -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>Subtasks (${E}/${w.length})</span>
                  <span style="font-size:11px;color:#10b981;font-weight:700;">${L}% Done</span>
                </div>

                <div class="ci-360-subtask-progress">
                  <div class="ci-360-subtask-bar" style="width:${L}%"></div>
                </div>

                <div class="ci-360-subtask-list">
                  ${w.map(a=>`
                    <div class="ci-360-subtask-item">
                      <div class="ci-360-subtask-left">
                        <input type="checkbox" class="ci-360-subtask-cb cb-subtask-toggle" data-subtask-id="${a.id}" ${a.completed?"checked":""} />
                        <span class="ci-360-subtask-title ${a.completed?"done":""}">${u(a.title)}</span>
                      </div>
                      <button type="button" class="ci-360-att-del btn-del-subtask" data-subtask-id="${a.id}" title="Remove subtask">&times;</button>
                    </div>
                  `).join("")}
                </div>

                <div class="ci-360-subtask-add-row">
                  <input type="text" id="inp-new-subtask" class="ci-360-subtask-input" placeholder="+ Add a subtask (press Enter)..." />
                  <button type="button" class="btn-ci-360-secondary" id="btn-add-subtask">Add</button>
                </div>
              </div>

              <!-- Linked Work Items Section -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>Linked Work Items (${g.length})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-open-link-dialog" style="font-size:11px;padding:4px 8px;">
                    🔗 Link Issue
                  </button>
                </div>

                ${g.length===0?`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No linked issues.</div>
                `:`
                  <div style="display:flex;flex-direction:column;gap:6px;">
                    ${g.map(a=>`
                      <div class="ci-360-subtask-item">
                        <div style="display:flex;align-items:center;gap:8px;">
                          <span style="font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase;">${u(a.relationship)}</span>
                          <span class="ci-360-ticket-id" style="color:#38bdf8;">${u(a.ticketId)}</span>
                          <span class="ci-360-linked-title" style="font-size:12.5px;">${u(a.title)}</span>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <span class="ci-360-col-badge">${u(a.status||"Open")}</span>
                          <button type="button" class="ci-360-att-del btn-del-link" data-link-id="${a.id}" title="Remove link">&times;</button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `}

                <div id="ci-360-link-box" class="ci-360-form-box" style="display:none;padding:10px;border-radius:6px;margin-top:6px;">
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <select id="sel-link-rel" class="ci-360-select-field" style="width:140px;">
                      <option value="relates to">relates to</option>
                      <option value="blocks">blocks</option>
                      <option value="is blocked by">is blocked by</option>
                      <option value="duplicates">duplicates</option>
                    </select>
                    <input type="text" id="inp-link-target" class="ci-360-subtask-input" placeholder="Ticket ID (e.g. SUP-002)..." style="flex:1;" />
                    <button class="btn-ci-360-primary" id="btn-submit-link">Link</button>
                    <button class="btn-ci-360-secondary" id="btn-cancel-link">Cancel</button>
                  </div>
                </div>
              </div>

              <!-- Dedicated Linked Internal Job Block -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span style="display:flex;align-items:center;gap:6px;">📁 Linked Internal Job</span>
                  <button type="button" class="ci-360-tool-btn" id="btn-toggle-job-link">
                    ${s?"✏️ Change Job":"+ Link a Job"}
                  </button>
                </div>
                ${s?`
                  <div class="ci-360-linked-job-card">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span style="font-size:22px;">📁</span>
                      <div>
                        <div class="ci-360-job-card-title" style="font-weight:700;font-size:13px;">${u(s)}</div>
                        <div style="font-size:11px;color:#38bdf8;">CI360 Job ID: ${u(d)}</div>
                      </div>
                    </div>
                    <button type="button" class="ci-360-tool-btn" id="btn-unlink-job" style="color:#ef4444;border-color:rgba(239,68,68,0.3);" title="Remove job link">
                      ✕ Unlink
                    </button>
                  </div>
                `:`
                  <div style="color:#64748b;font-size:12.5px;font-style:italic;padding:4px 0;">
                    No job linked yet. Click "+ Link a Job" to associate this ticket with a client deliverable or project.
                  </div>
                `}

                <div id="ci-360-job-link-box" class="ci-360-form-box" style="display:none;padding:12px;border-radius:6px;margin-top:8px;">
                  <label class="ci-360-form-label" style="font-size:11.5px;font-weight:700;display:block;margin-bottom:6px;">Choose Job to Link:</label>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <select id="inp-modal-job-select" class="ci-360-select-field" style="flex:1;min-width:220px;">
                      <option value="">-- Select a Job --</option>
                      ${Y.map(a=>`
                        <option value="${a._id}" ${d===a._id.toString()?"selected":""}>
                          📁 ${u(a.title||"Untitled Job")}
                        </option>
                      `).join("")}
                    </select>
                    <button class="btn-ci-360-primary" id="btn-save-job-link">Link Job</button>
                    <button class="btn-ci-360-secondary" id="btn-cancel-job-link">Cancel</button>
                  </div>
                </div>
              </div>

              <!-- Activity Tabs Section -->
              <div class="ci-360-section-block" style="margin-top:10px;">
                <div class="ci-360-sec-title">Activity</div>
                <div class="ci-360-activity-tabs">
                  <button type="button" class="ci-360-act-tab ${H==="comments"?"active":""}" data-act-tab="comments">
                    Comments (${I.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${H==="history"?"active":""}" data-act-tab="history">
                    History (${B.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${H==="worklog"?"active":""}" data-act-tab="worklog">
                    Work Log (${q.length})
                  </button>
                </div>

                <!-- A. Comments Tab -->
                ${H==="comments"?`
                  <div class="ci-360-comments-feed">
                    ${I.map(a=>`
                      <div class="ci-360-comment-item">
                        <div class="ci-360-avatar" style="background:#2563eb;">
                          ${(a.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-comment-main">
                          <div class="ci-360-comment-head">
                            <span class="ci-360-comment-author">${u(a.userName)} <span style="font-size:10px;color:#94a3b8;font-weight:400;">(${u(a.userRole)})</span></span>
                            <span class="ci-360-comment-time">${oa(a.createdAt)}</span>
                          </div>
                          <div class="ci-360-comment-body">${Ia(a.content)}</div>
                        </div>
                      </div>
                    `).join("")}

                    <!-- Add Comment Composer -->
                    <div class="ci-360-comment-composer">
                      <div class="ci-360-avatar" style="background:#3b82f6;">
                        ${(p?.name||"U").slice(0,1).toUpperCase()}
                      </div>
                      <div style="flex:1;display:flex;flex-direction:column;gap:6px;">
                        <textarea id="inp-new-comment" class="ci-360-comment-textarea" rows="2" placeholder="Add an internal comment..."></textarea>
                        <div style="display:flex;justify-content:flex-end;">
                          <button class="btn-ci-360-primary" id="btn-submit-comment">Save Comment</button>
                        </div>
                      </div>
                    </div>
                  </div>
                `:""}

                <!-- B. History Tab -->
                ${H==="history"?`
                  <div class="ci-360-history-feed">
                    ${B.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No recorded history.</div>
                    `:B.map(a=>`
                      <div class="ci-360-history-item">
                        <div class="ci-360-avatar unassigned" style="width:20px;height:20px;font-size:9px;">
                          ${(a.userName||"S").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-history-main">
                          <div class="ci-360-history-head">
                            <span class="ci-360-comment-author" style="font-size:12px;">${u(a.userName)}</span>
                            <span class="ci-360-comment-time">${oa(a.timestamp)}</span>
                          </div>
                          <div style="font-size:12px;color:#94a3b8;">
                            Changed <strong class="ci-360-history-field">${u(a.field)}</strong>:
                            ${a.from?`<span style="text-decoration:line-through;color:#ef4444;">${u(a.from)}</span> ➔ `:""}
                            <span style="color:#10b981;font-weight:600;">${u(a.to)}</span>
                          </div>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `:""}

                <!-- C. Work Log Tab -->
                ${H==="worklog"?`
                  <div class="ci-360-worklog-feed">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:12px;color:#94a3b8;">Total Logged: <strong>${o.loggedHours||0} hrs</strong></span>
                      <button class="btn-ci-360-secondary" id="btn-open-worklog-dialog" style="font-size:11px;padding:4px 8px;">
                        ⏱️ Log Work
                      </button>
                    </div>

                    <div id="ci-360-worklog-box" class="ci-360-form-box" style="display:none;padding:10px;border-radius:6px;margin:6px 0;">
                      <div style="display:flex;flex-direction:column;gap:8px;">
                        <input type="text" id="inp-worklog-time" class="ci-360-subtask-input" placeholder="Time spent (e.g. 2h 30m, 45m)..." />
                        <input type="text" id="inp-worklog-desc" class="ci-360-subtask-input" placeholder="Description of work performed..." />
                        <div style="display:flex;justify-content:flex-end;gap:6px;">
                          <button class="btn-ci-360-primary" id="btn-submit-worklog">Log</button>
                          <button class="btn-ci-360-secondary" id="btn-cancel-worklog">Cancel</button>
                        </div>
                      </div>
                    </div>

                    ${q.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No work logged yet.</div>
                    `:q.map(a=>`
                      <div class="ci-360-worklog-item">
                        <div class="ci-360-avatar" style="background:#10b981;width:20px;height:20px;font-size:9px;">
                          ${(a.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-worklog-main">
                          <div class="ci-360-worklog-head">
                            <span class="ci-360-comment-author" style="font-size:12px;">${u(a.userName)} logged <strong style="color:#38bdf8;">${u(a.timeSpent)}</strong></span>
                            <span class="ci-360-comment-time">${oa(a.loggedAt)}</span>
                          </div>
                          ${a.description?`<div class="ci-360-comment-body" style="font-size:12px;">${u(a.description)}</div>`:""}
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `:""}
              </div>
            </div>

            <!-- Right Sidebar Panel (32%) -->
            <div class="ci-360-detail-sidebar">
              <!-- Status -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Status</span>
                <select id="sel-detail-status" class="ci-360-select-field">
                  ${ua.map(a=>{let y=o.status||"To Do";return y==="In Progress"?y="Content":y==="Resolved"?y="Under Review":y==="Closed"&&(y="Ready to Leave"),`
                      <option value="${a.key}" ${y===a.key?"selected":""}>
                        ${a.label}
                      </option>
                    `}).join("")}
                </select>
              </div>

              <!-- Priority -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Priority</span>
                <select id="sel-detail-priority" class="ci-360-select-field">
                  ${Rt.map(a=>`
                    <option value="${a.key}" ${o.priority===a.key?"selected":""}>
                      ${a.icon} ${a.label}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Assignees (Multi-Employee Team Assignment) -->
              <div class="ci-360-side-field">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                  <span class="ci-360-side-lbl" style="margin-bottom:0;">Assigned Personnel (${T.length})</span>
                  
                    <button type="button" class="ci-360-tool-btn" id="btn-toggle-assignee-picker" style="font-size:11px;padding:2px 7px;">
                      ✏️ Assign / Change
                    </button>
                  
                </div>

                <div class="ci-360-assigned-chips-wrap">
                  ${T.length===0?`
                    <span style="font-size:12px;color:#64748b;font-style:italic;">Unassigned</span>
                  `:T.map(a=>`
                    <div class="ci-360-assignee-chip">
                      <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                        ${(a.avatar||a.name?.slice(0,1)||"U").toUpperCase()}
                      </div>
                      <span class="ci-360-assignee-chip-name" title="${u(a.name)}">${u(a.name)}</span>
                      ${`
                        <button type="button" class="ci-360-assignee-chip-remove btn-remove-assignee" data-user-id="${a.userId}" title="Remove ${u(a.name)}">&times;</button>
                      `}
                    </div>
                  `).join("")}
                </div>

                <!-- Interactive Multi-select Assignee Picker -->
                <div id="ci-360-detail-assignee-box" class="ci-360-form-box" style="display:none;margin-top:8px;padding:10px;border-radius:6px;">
                  <div class="ci-360-assignee-header" style="font-size:11px;font-weight:700;color:#94a3b8;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;">
                    <span>ASSIGN / REASSIGN EMPLOYEES</span>
                    <button type="button" id="btn-close-detail-assignee-box" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:13px;">✕</button>
                  </div>
                  <div class="ci-360-emp-checklist" style="max-height:160px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;">
                    ${O.map(a=>{const y=T.some(F=>F&&F.userId&&String(F.userId)===String(a._id));return`
                        <label class="ci-360-emp-check-item ${y?"selected":""}">
                          <input type="checkbox" class="chk-detail-emp" value="${a._id}" ${y?"checked":""} />
                          <div class="ci-360-avatar" style="width:18px;height:18px;font-size:9px;">${(a.name||"U").slice(0,1).toUpperCase()}</div>
                          <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                            ${u(a.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${u(a.role)})</span>
                          </span>
                        </label>
                      `}).join("")}
                  </div>
                  <div style="margin-top:8px;display:flex;justify-content:flex-end;gap:6px;">
                    <button type="button" class="btn-ci-360-primary" id="btn-save-detail-assignees" style="font-size:11px;padding:4px 10px;">
                      Save Assignees
                    </button>
                  </div>
                </div>
              </div>

              <!-- Reporter (Read Only) -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Reporter</span>
                <div style="display:flex;align-items:center;gap:8px;margin-top:2px;">
                  <div class="ci-360-avatar" style="background:#2563eb;">
                    ${(o.reporter?.name||"U").slice(0,1).toUpperCase()}
                  </div>
                  <div>
                    <div style="font-size:12.5px;font-weight:600;color:#f8fafc;">${u(o.reporter?.name||"Staff")}</div>
                    <div style="font-size:11px;color:#94a3b8;">${u(o.reporter?.role||"employee")}</div>
                  </div>
                </div>
              </div>

              <!-- Category -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Category</span>
                <select id="sel-detail-category" class="ci-360-select-field">
                  ${Tt.map(a=>`
                    <option value="${a.key}" ${o.category===a.key?"selected":""}>
                      ${a.icon} ${a.label}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Due Date -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Due Date</span>
                <input type="date" id="inp-detail-duedate" class="ci-360-date-field" value="${o.dueDate?new Date(o.dueDate).toISOString().slice(0,10):""}" />
              </div>

              <!-- Linked Job / Project -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Linked Internal Project / Job</span>
                <select id="sel-detail-job" class="ci-360-select-field">
                  <option value="">None (Workspace General)</option>
                  ${Y.map(a=>`
                    <option value="${a._id}" ${d===a._id.toString()?"selected":""}>
                      📁 ${u(a.title||"Untitled Job")}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Estimated & Logged Time -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Time Tracking</span>
                <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#cbd5e1;">
                  <span>Logged: <strong>${o.loggedHours||0}h</strong></span>
                  <span>/ Est: <input type="number" id="inp-detail-esthours" class="ci-360-est-input" value="${o.estimatedHours||0}" />h</span>
                </div>
              </div>

              <!-- Timestamps -->
              <div style="padding-top:14px;border-top:1px solid #243248;display:flex;flex-direction:column;gap:4px;font-size:11px;color:#64748b;">
                <div>Created: ${new Date(o.createdAt).toLocaleString()}</div>
                <div>Updated: ${new Date(o.updatedAt).toLocaleString()}</div>
                ${o.resolvedAt?`<div style="color:#10b981;">Resolved: ${new Date(o.resolvedAt).toLocaleString()}</div>`:""}
              </div>

              <!-- Actions (Delete - Creator or Superadmin) -->
              ${W?`
                <div style="padding-top:10px;">
                  <button type="button" class="ci-360-tool-btn" id="btn-delete-ticket" style="color:#ef4444;border-color:rgba(239,68,68,0.4);width:100%;padding:6px;">
                    🗑️ Delete Ticket
                  </button>
                </div>
              `:""}
            </div>
          </div>
        </div>
      </div>
    `,ht()}function ht(){const t=n.querySelector("#ci-360-modals-root");if(!t||!M)return;const o=t.querySelector("#btn-close-ci-360-modal");o&&(o.onclick=ut);const x=t.querySelector("#ci-360-detail-backdrop");x&&(x.onclick=_=>{_.target===x&&ut()});const w=t.querySelector("#inp-detail-title");w&&(w.onchange=async()=>{const _=w.value.trim();if(_)try{M=await st(`/tickets/${M._id}`,{title:_}),await be()}catch(U){S(U.message||"Failed to update title",!0)}});const E=t.querySelector("#btn-toggle-desc-edit");E&&(E.onclick=()=>{f=!f,Ce()});const L=t.querySelector("#btn-cancel-desc");L&&(L.onclick=()=>{f=!1,Ce()});const j=t.querySelector("#btn-save-desc");j&&(j.onclick=async()=>{const _=t.querySelector("#inp-detail-desc")?.value;try{M=await st(`/tickets/${M._id}`,{description:_}),f=!1,Ce(),await be(),S("Description saved",!1)}catch(U){S(U.message||"Failed to save description",!0)}});const I=t.querySelector("#sel-detail-status");I&&(I.onchange=async _=>{try{const U=await st(`/tickets/${M._id}/status`,{status:_.target.value});M=U,Ce(),await xe(),it(),await be();const h=U.status==="Under Review"?"Status changed to Under Review (Default assigned to John)":`Status changed to ${U.status}`;S(h,!1)}catch(U){S(U.message||"Status change failed",!0)}});const B=t.querySelector("#sel-detail-priority");B&&(B.onchange=async _=>{try{M=await st(`/tickets/${M._id}`,{priority:_.target.value}),Ce(),await be()}catch(U){S(U.message,!0)}});const q=t.querySelector("#btn-toggle-assignee-picker"),g=t.querySelector("#ci-360-detail-assignee-box"),R=t.querySelector("#btn-close-detail-assignee-box"),v=t.querySelector("#btn-save-detail-assignees");q&&g&&(q.onclick=()=>{const _=g.style.display==="none";g.style.display=_?"block":"none"}),R&&g&&(R.onclick=()=>{g.style.display="none"}),t.querySelectorAll(".chk-detail-emp").forEach(_=>{_.onchange=()=>{_.closest(".ci-360-emp-check-item")?.classList.toggle("selected",_.checked)}}),v&&(v.onclick=async()=>{const _=Array.from(t.querySelectorAll(".chk-detail-emp:checked")).map(U=>U.value);try{v.disabled=!0,M=await st(`/tickets/${M._id}`,{assigneeIds:_}),Ce(),await be(),S("Assignees updated!",!1)}catch(U){S(U.message,!0),v.disabled=!1}}),t.querySelectorAll(".btn-remove-assignee").forEach(_=>{_.onclick=async()=>{const U=_.dataset.userId,ce=(Array.isArray(M.assignees)&&M.assignees.length>0?M.assignees:M.assignee?.userId?[M.assignee]:[]).filter(de=>de&&de.userId&&String(de.userId)!==String(U)).map(de=>String(de.userId));try{M=await st(`/tickets/${M._id}`,{assigneeIds:ce}),Ce(),await be(),S("Assignee removed",!1)}catch(de){S(de.message,!0)}}});const z=t.querySelector("#sel-detail-category");z&&(z.onchange=async _=>{try{M=await st(`/tickets/${M._id}`,{category:_.target.value}),Ce(),await be()}catch(U){S(U.message,!0)}});const W=t.querySelector("#inp-detail-duedate");W&&(W.onchange=async _=>{try{M=await st(`/tickets/${M._id}`,{dueDate:_.target.value||null}),Ce(),await be()}catch(U){S(U.message,!0)}});const T=t.querySelector("#sel-detail-job");T&&(T.onchange=async _=>{try{M=await st(`/tickets/${M._id}`,{jobId:_.target.value||null}),Ce(),await be(),S(_.target.value?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(U){S(U.message,!0)}});const d=t.querySelector("#btn-toggle-job-link"),s=t.querySelector("#ci-360-job-link-box");d&&s&&(d.onclick=()=>{s.style.display=s.style.display==="none"?"block":"none"});const a=t.querySelector("#btn-cancel-job-link");a&&s&&(a.onclick=()=>{s.style.display="none"});const y=t.querySelector("#btn-save-job-link");y&&(y.onclick=async()=>{const _=t.querySelector("#inp-modal-job-select")?.value||null;try{M=await st(`/tickets/${M._id}`,{jobId:_}),Ce(),await be(),S(_?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(U){S(U.message,!0)}});const F=t.querySelector("#btn-unlink-job");F&&(F.onclick=async()=>{if(confirm("Unlink this job from the support ticket?"))try{M=await st(`/tickets/${M._id}`,{jobId:null}),Ce(),await be(),S("Job unlinked",!1)}catch(_){S(_.message,!0)}});const N=t.querySelector("#inp-detail-esthours");N&&(N.onchange=async _=>{try{M=await st(`/tickets/${M._id}`,{estimatedHours:Number(_.target.value)||0})}catch(U){S(U.message,!0)}}),t.querySelectorAll(".cb-subtask-toggle").forEach(_=>{_.onchange=async()=>{const U=_.dataset.subtaskId;try{M=await st(`/tickets/${M._id}/subtasks/${U}`,{completed:_.checked}),Ce(),await be()}catch(h){S(h.message,!0)}}}),t.querySelectorAll(".btn-del-subtask").forEach(_=>{_.onclick=async()=>{const U=_.dataset.subtaskId;try{M=await rt(`/tickets/${M._id}/subtasks/${U}`),Ce(),await be()}catch(h){S(h.message,!0)}}});const A=t.querySelector("#inp-new-subtask"),J=t.querySelector("#btn-add-subtask"),X=async()=>{const _=A?.value.trim();if(_)try{M=await $e(`/tickets/${M._id}/subtasks`,{title:_}),Ce(),await be()}catch(U){S(U.message,!0)}};J&&(J.onclick=X),A&&(A.onkeydown=_=>{_.key==="Enter"&&(_.preventDefault(),X())});const C=t.querySelector("#btn-toggle-add-link"),D=t.querySelector("#add-link-form"),G=t.querySelector("#btn-cancel-new-link"),ne=t.querySelector("#btn-save-new-link"),V=t.querySelector("#inp-new-link-url"),oe=t.querySelector("#inp-new-link-title");C&&D&&(C.onclick=()=>{const _=D.style.display==="none";D.style.display=_?"block":"none",_&&V&&V.focus()}),G&&D&&(G.onclick=()=>{D.style.display="none",V&&(V.value=""),oe&&(oe.value="")}),ne&&V&&(ne.onclick=async()=>{const _=V.value.trim(),U=oe?.value.trim()||"";if(!_){S("Please enter a valid URL link",!0);return}try{ne.disabled=!0,ne.textContent="Saving...",M=await $e(`/tickets/${M._id}/links`,{url:_,title:U}),Ce(),await be(),S("Reference link added! 🔗",!1)}catch(h){S(h.message||"Failed to save link",!0),ne.disabled=!1,ne.textContent="Save Link 🔗"}}),t.querySelectorAll(".btn-copy-link").forEach(_=>{_.onclick=()=>{const U=_.dataset.url;U&&(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(U).then(()=>{S("Link copied to clipboard! 📋")}).catch(()=>{S("Link: "+U)}):S("Link: "+U))}}),t.querySelectorAll(".btn-del-link").forEach(_=>{_.onclick=async()=>{const U=_.dataset.linkId;try{M=await rt(`/tickets/${M._id}/links/${U}`),Ce(),await be(),S("Link removed")}catch(h){S(h.message||"Failed to remove link",!0)}}});const pe=t.querySelector("#btn-trigger-detail-upload"),le=t.querySelector("#inp-detail-att-upload"),he=t.querySelector("#detail-att-upload-progress");pe&&le&&(pe.onclick=_=>{_.preventDefault(),le.click()}),le&&(le.onchange=async()=>{const _=Array.from(le.files||[]);if(le.value="",!!_.length){he&&(he.style.display="block",he.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${_.length} file(s)</strong> in parallel...</span>
              <span id="att-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="att-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{const h=(await ya(_,ce=>{const de=t.querySelector("#att-prog-pct"),Re=t.querySelector("#att-prog-bar");de&&(de.textContent=`${ce}%`),Re&&(Re.style.width=`${ce}%`)})).map(ce=>({name:ce.name,url:ce.url,size:ce.size||0,type:ce.type||"application/octet-stream"}));h.length&&(M=await $e(`/tickets/${M._id}/attachments`,{attachments:h}),Ce(),S(`Successfully attached ${h.length} file(s)! 📎`,!1))}catch(U){console.error("Upload error:",U),S(`Upload failed: ${U.message}`,!0)}finally{he&&(he.style.display="none")}}}),t.querySelectorAll(".btn-play-att-video").forEach(_=>{_.onclick=()=>{const U=_.dataset.slot,h=t.querySelector("#"+U);if(h){const ce=h.style.display==="none";h.style.display=ce?"block":"none",_.textContent=ce?"⏸ Close Video":"▶ Play Video";const de=h.querySelector("video");de&&ce?de.play().catch(()=>{}):de&&de.pause()}}}),t.querySelectorAll(".btn-del-att").forEach(_=>{_.onclick=async()=>{const U=_.dataset.attId;try{M=await rt(`/tickets/${M._id}/attachments/${U}`),Ce()}catch(h){S(h.message,!0)}}}),t.querySelectorAll(".ci-360-act-tab").forEach(_=>{_.onclick=()=>{H=_.dataset.actTab,Ce()}});const Me=t.querySelector("#inp-new-comment"),ee=t.querySelector("#btn-submit-comment");ee&&Me&&(ee.onclick=async()=>{const _=Me.value.trim();if(_)try{ee.disabled=!0,ee.textContent="Saving...",M=await $e(`/tickets/${M._id}/comments`,{content:_}),Ce(),S("Comment added",!1)}catch(U){S(U.message||"Failed to add comment",!0)}finally{ee.disabled=!1}});const Ie=t.querySelector("#btn-open-link-dialog"),_e=t.querySelector("#ci-360-link-box"),se=t.querySelector("#btn-cancel-link"),ye=t.querySelector("#btn-submit-link"),Se=t.querySelector("#inp-link-target"),Ve=t.querySelector("#sel-link-rel");Ie&&_e&&(Ie.onclick=()=>{_e.style.display="block"}),se&&_e&&(se.onclick=()=>{_e.style.display="none"}),ye&&_e&&(ye.onclick=async()=>{const _=Se?.value.trim(),U=Ve?.value||"relates to";if(_)try{ye.disabled=!0,M=await $e(`/tickets/${M._id}/links`,{targetTicketId:_,relationship:U}),Ce(),S(`Linked with ${_}`,!1)}catch(h){S(h.message||"Failed to link ticket",!0)}finally{ye.disabled=!1}}),t.querySelectorAll(".btn-del-link").forEach(_=>{_.onclick=async()=>{const U=_.dataset.linkId;try{M=await rt(`/tickets/${M._id}/links/${U}`),Ce()}catch(h){S(h.message,!0)}}});const Ke=t.querySelector("#btn-open-worklog-dialog"),fe=t.querySelector("#ci-360-worklog-box"),He=t.querySelector("#btn-cancel-worklog"),We=t.querySelector("#btn-submit-worklog"),je=t.querySelector("#inp-worklog-time"),Te=t.querySelector("#inp-worklog-desc");Ke&&fe&&(Ke.onclick=()=>{fe.style.display="block"}),He&&fe&&(He.onclick=()=>{fe.style.display="none"}),We&&fe&&(We.onclick=async()=>{const _=je?.value.trim(),U=Te?.value.trim();if(!_){S("Enter time spent (e.g. 2h 30m)",!0);return}try{We.disabled=!0,M=await $e(`/tickets/${M._id}/worklogs`,{timeSpent:_,description:U}),Ce(),S("Work logged",!1)}catch(h){S(h.message||"Failed to log work",!0)}finally{We.disabled=!1}});const Oe=t.querySelector("#btn-delete-ticket");Oe&&(Oe.onclick=async()=>{if(confirm(`Are you sure you want to permanently delete ticket ${M.ticketId}?`))try{Oe.disabled=!0,await rt(`/tickets/${M._id}`),S(`Ticket ${M.ticketId} deleted`,!1),ut(),await xe(),it(),await be()}catch(_){S(_.message||"Failed to delete ticket",!0),Oe.disabled=!1}})}function ut(){M=null,f=!1;const t=n.querySelector("#ci-360-modals-root");t&&(t.innerHTML="")}function xt(t=null){const o=n.querySelector("#ci-360-modals-root");if(!o)return;const x=t||(P.jobId&&P.jobId!=="all"?P.jobId:null);o.innerHTML=`
      <div class="ci-360-modal-backdrop" id="ci-360-create-backdrop">
        <div class="ci-360-modal-card" style="max-width:680px;height:auto;max-height:92vh;">
          <div class="ci-360-modal-header">
            <h3 style="margin:0;font-size:16px;font-weight:700;color:#f8fafc;">
              🎫 Create Support Ticket
            </h3>
            <button class="ci-360-modal-close" id="btn-close-create-modal">&times;</button>
          </div>

          <div style="padding:22px;overflow-y:auto;flex:1;">
            <div class="ci-360-form-grid-2">
              <div class="ci-360-form-group">
                <label class="ci-360-form-label">Issue Type / Category *</label>
                <select id="create-ticket-cat" class="ci-360-select-field">
                  ${Tt.map(s=>`<option value="${s.key}">${s.icon} ${s.label}</option>`).join("")}
                </select>
              </div>

              <div class="ci-360-form-group">
                <label class="ci-360-form-label">Priority *</label>
                <select id="create-ticket-pri" class="ci-360-select-field">
                  <option value="Medium" selected>🟡 Medium</option>
                  <option value="Low">🟢 Low</option>
                  <option value="High">🟠 High</option>
                  <option value="Critical">🔴 Critical</option>
                </select>
              </div>
            </div>

            <div class="ci-360-form-group">
              <label class="ci-360-form-label">Summary / Title *</label>
              <input type="text" id="create-ticket-title" class="ci-360-form-input" placeholder="e.g. Navigation dropdown glitch on Safari mobile" required />
            </div>

            <div class="ci-360-form-group">
              <label class="ci-360-form-label">Description (Provide details, steps, or context)</label>
              <textarea id="create-ticket-desc" class="ci-360-form-textarea" rows="4" placeholder="Describe the issue, requirements, or internal request..."></textarea>
            </div>

            <div class="ci-360-form-group">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <label class="ci-360-form-label" style="margin-bottom:0;">Assign Employees (Choose one or multiple)</label>
                <div style="display:flex;gap:8px;">
                  <button type="button" id="btn-create-assign-self" style="background:none;border:none;color:#38bdf8;font-size:11px;font-weight:600;cursor:pointer;text-decoration:underline;">
                    + Select Myself
                  </button>
                  <button type="button" id="btn-create-clear-assign" style="background:none;border:none;color:#94a3b8;font-size:11px;cursor:pointer;">
                    Clear All
                  </button>
                </div>
              </div>

              <div class="ci-360-emp-checklist-box">
                <div class="ci-360-emp-checklist" id="create-emp-checklist">
                  ${O.map(s=>{const a=p&&String(p._id||p.id)===String(s._id);return`
                      <label class="ci-360-emp-check-item ${a?"selected":""}">
                        <input type="checkbox" class="chk-create-emp" value="${s._id}" ${a?"checked":""} />
                        <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                          ${(s.name||"U").slice(0,1).toUpperCase()}
                        </div>
                        <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                          ${u(s.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${u(s.role)})${a?" — (You)":""}</span>
                        </span>
                      </label>
                    `}).join("")}
                </div>
              </div>
              <div id="create-assignee-hint" style="font-size:11px;color:#94a3b8;margin-top:4px;">
                Check all employees you want to assign to this ticket.
              </div>
            </div>

            <div class="ci-360-form-grid-2">
              <div class="ci-360-form-group">
                <label class="ci-360-form-label">Due Date (Optional)</label>
                <input type="date" id="create-ticket-duedate" class="ci-360-date-field" />
              </div>

              <div class="ci-360-form-group">
                <label class="ci-360-form-label">Related Job / Internal Project (Optional)</label>
                <select id="create-ticket-job" class="ci-360-select-field">
                  <option value="">None (General Workspace Issue)</option>
                  ${Y.map(s=>`
                    <option value="${s._id}" ${x&&String(x)===String(s._id)?"selected":""}>
                      📁 ${u(s.title||"Untitled Job")}
                    </option>
                  `).join("")}
                </select>
              </div>
            </div>

            <!-- External Reference URL / Link -->
            <div class="ci-360-form-group">
              <label class="ci-360-form-label">🔗 External Reference Link / URL (Optional)</label>
              <input type="url" id="create-ticket-url" class="ci-360-form-input" placeholder="e.g. https://figma.com/..., https://loom.com/..., live website URL, Google Drive..." />
            </div>

            <!-- Attachments & Fast File Uploader (Up to 1GB) -->
            <div class="ci-360-form-group" style="margin-top:14px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <label class="ci-360-form-label" style="margin:0;">Attachments &amp; Files (All formats up to 1GB)</label>
                <span id="create-att-count" style="font-size:11px;color:#94a3b8;">0 files attached</span>
              </div>
              <label class="ci-360-att-dropzone" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:14px;border-radius:8px;cursor:pointer;transition:border-color 0.2s;">
                <div style="font-size:18px;">📁 ⚡</div>
                <div style="font-size:12px;font-weight:600;color:#e2e8f0;">Click or drag &amp; drop files or videos here</div>
                <div style="font-size:10.5px;color:#64748b;">Fast parallel uploading: MP4, MOV, WebM, images, PDFs, archives (Up to 1GB supported)</div>
                <input type="file" id="inp-create-ticket-att" multiple style="display:none;" />
              </label>
              <div id="create-att-progress" style="display:none;margin-top:8px;"></div>
              <div id="create-att-list" class="ci-360-attachments-grid" style="margin-top:8px;"></div>
            </div>
          </div>

          <div class="ci-360-modal-footer">
            <button type="button" class="btn-ci-360-secondary" id="btn-cancel-create-ticket">Cancel</button>
            <button type="button" class="btn-ci-360-primary" id="btn-submit-create-ticket">Create Ticket 🚀</button>
          </div>
        </div>
      </div>
    `;const w=()=>{o.querySelectorAll(".ci-360-emp-check-item").forEach(s=>{const a=s.querySelector(".chk-create-emp");s.classList.toggle("selected",!!a?.checked)})};o.querySelectorAll(".chk-create-emp").forEach(s=>{s.onchange=w});const E=o.querySelector("#btn-create-assign-self");E&&p&&(E.onclick=()=>{const s=String(p._id||p.id);o.querySelectorAll(".chk-create-emp").forEach(a=>{a.value===s&&(a.checked=!0)}),w()});const L=o.querySelector("#btn-create-clear-assign");L&&(L.onclick=()=>{o.querySelectorAll(".chk-create-emp").forEach(s=>{s.checked=!1}),w()});const j=[],I=o.querySelector("#inp-create-ticket-att"),B=o.querySelector("#create-att-list"),q=o.querySelector("#create-att-count"),g=o.querySelector("#create-att-progress"),R=()=>{q&&(q.textContent=`${j.length} file(s) attached`),B&&(B.innerHTML=j.map((s,a)=>{const y=s.type&&s.type.includes("video")||s.name&&s.name.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
          <div class="ci-360-att-card">
            <div class="ci-360-att-left">
              <span>${y?"🎬":"📎"}</span>
              <div style="display:flex;flex-direction:column;min-width:0;">
                <span class="ci-360-att-name" title="${u(s.name)}">${u(s.name)}</span>
                <span style="font-size:10px;color:#94a3b8;">${va(s.size)} ${y?"• MP4":""}</span>
              </div>
            </div>
            <button type="button" class="ci-360-att-del btn-del-pending-att" data-idx="${a}" title="Remove">&times;</button>
          </div>
        `}).join(""),B.querySelectorAll(".btn-del-pending-att").forEach(s=>{s.onclick=()=>{j.splice(Number(s.dataset.idx),1),R()}}))};I&&(I.onchange=async()=>{const s=Array.from(I.files||[]);if(I.value="",!!s.length){g&&(g.style.display="block",g.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${s.length} file(s)</strong> in parallel...</span>
              <span id="create-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="create-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{(await ya(s,y=>{const F=o.querySelector("#create-prog-pct"),N=o.querySelector("#create-prog-bar");F&&(F.textContent=`${y}%`),N&&(N.style.width=`${y}%`)})).forEach(y=>{j.push({name:y.name,url:y.url,size:y.size||0,type:y.type||"application/octet-stream"})}),R()}catch(a){S(`Failed to upload files: ${a.message}`,!0)}finally{g&&(g.style.display="none"),I.value=""}}});const v=()=>{o.innerHTML=""},z=o.querySelector("#btn-close-create-modal");z&&(z.onclick=v);const W=o.querySelector("#btn-cancel-create-ticket");W&&(W.onclick=v);const T=o.querySelector("#ci-360-create-backdrop");T&&(T.onclick=s=>{s.target===T&&v()});const d=o.querySelector("#btn-submit-create-ticket");d&&(d.onclick=async()=>{const s=o.querySelector("#create-ticket-title")?.value.trim(),a=o.querySelector("#create-ticket-desc")?.value.trim(),y=o.querySelector("#create-ticket-cat")?.value||"Task",F=o.querySelector("#create-ticket-pri")?.value||"Medium",A=Array.from(o.querySelectorAll(".chk-create-emp:checked")).map(D=>D.value),J=o.querySelector("#create-ticket-duedate")?.value||null,X=o.querySelector("#create-ticket-job")?.value||null,C=o.querySelector("#create-ticket-url")?.value.trim()||"";if(!s){S("Ticket summary / title is required",!0);return}try{d.disabled=!0,d.textContent="Creating...";const D=await $e("/tickets",{title:s,description:a,category:y,priority:F,assigneeIds:A,assigneeId:A[0]||null,dueDate:J,jobId:X,linkUrl:C,attachments:j});S(`Ticket ${D.ticketId} created! 🎫`,!1),v(),await xe(),it(),await be(),gt(D._id)}catch(D){S(D.message||"Could not create ticket",!0),d.disabled=!1,d.textContent="Create Ticket 🚀"}})}n._openCreateTicketModal=xt,n._openTicketDetailModal=gt,n._setJobFilter=async t=>{P.jobId=t||"all";const o=n.querySelector("#ci-360-filter-job");o&&(o.value=P.jobId),Xe(),await be()}}const Da={html2canvas:"https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js",jspdf:"https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js"};function _a(n,i){return i&&window[i]?Promise.resolve(window[i]):new Promise((e,p)=>{const b=document.querySelector(`script[src="${n}"]`);if(b){if(i&&window[i])return e(window[i]);b.addEventListener("load",()=>e(i?window[i]:!0)),b.addEventListener("error",()=>p(new Error("Failed to load "+n)));return}const m=document.createElement("script");m.src=n,m.async=!0,m.onload=()=>e(i?window[i]:!0),m.onerror=()=>p(new Error("Failed to load "+n)),document.head.appendChild(m)})}function ba(n=4){return Array.from({length:n},(i,e)=>({no:e+1,task:"",quantity:""}))}function xa(n){if(!n)return"";const i=String(n).trim(),e=i.match(/^(\d{4})-(\d{2})-(\d{2})$/);if(e){const p=new Date(`${e[1]}-${e[2]}-${e[3]}T00:00:00`);return isNaN(p.getTime())?`${e[3]}-${e[2]}-${e[1]}`:p.toLocaleDateString("en-US",{month:"long",day:"2-digit",year:"numeric"})}return i}function ma(n){return n==="Approved"?'<div style="font-size:10px;font-weight:800;color:#059669;border:1px solid #059669;border-radius:4px;padding:1px 6px;display:inline-block;margin-bottom:6px;letter-spacing:0.4px;">✓ APPROVED</div>':n==="Rejected"?'<div style="font-size:10px;font-weight:800;color:#dc2626;border:1px solid #dc2626;border-radius:4px;padding:1px 6px;display:inline-block;margin-bottom:6px;letter-spacing:0.4px;">✕ REJECTED</div>':'<div style="height:20px;"></div>'}function Ba(n){const i=Array.isArray(n.rows)?n.rows:[],e=Math.max(1,i.length),p=[];for(let c=0;c<e;c++){const r=i[c]||{};p.push({no:c+1,task:r.task||"",quantity:r.quantity||""})}const m=(n.justification||"").split(/\r?\n/).filter(Boolean).join(" ");return`
    <div class="ba-pdf-sheet" style="width:760px;background:#ffffff;color:#111827;font-family:Arial,Helvetica,sans-serif;padding:32px 42px;box-sizing:border-box;">
      <style>
        .ba-pdf-sheet, .ba-pdf-sheet * {
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
          font-family: Arial, Helvetica, sans-serif !important;
          box-sizing: border-box !important;
        }
        .ba-pdf-sheet th {
          background: #d1d5db !important;
          color: #111827 !important;
          text-transform: none !important;
          letter-spacing: 0 !important;
        }
        .ba-pdf-sheet td {
          color: #111827 !important;
          background: #ffffff !important;
        }
      </style>

      <!-- Top Centered Colorful Logo -->
      <div style="text-align:center;margin-bottom:14px;">
        <img src="${za}" alt="CI 360°" style="width:52px;height:52px;object-fit:contain;display:block;margin:0 auto 4px;" />
        <div style="font-size:12.5px;font-weight:800;color:#0369a1;letter-spacing:0.5px;">CI <span style="color:#06b6d4;">360°</span></div>
      </div>

      <div style="border-top:1.5px solid #1f2937;margin-bottom:14px;"></div>

      <!-- Title -->
      <div style="text-align:center;font-size:17px;font-weight:800;letter-spacing:0.6px;color:#111827;margin-bottom:18px;text-transform:uppercase;">
        BUDGET APPROVAL
      </div>

      <!-- Header Underlined Fields -->
      <div style="margin-bottom:16px;font-size:13px;color:#111827;">
        <div style="display:flex;align-items:flex-end;margin-bottom:10px;">
          <span style="font-weight:700;min-width:125px;">Date:</span>
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${u(xa(n.date||""))}</span>
        </div>
        <div style="display:flex;align-items:flex-end;margin-bottom:10px;">
          <span style="font-weight:700;min-width:125px;">Vendor Name:</span>
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${u(n.vendorName||"")}</span>
        </div>
        <div style="display:flex;align-items:flex-end;">
          <span style="font-weight:700;min-width:140px;">Task / Deliverables:</span>
          <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:600;">${u(n.taskDeliverables||"")}</span>
        </div>
      </div>

      <!-- Task / Quantity Table -->
      <table style="width:100%;border-collapse:collapse;border:1.5px solid #1f2937;table-layout:fixed;margin-bottom:18px;">
        <colgroup>
          <col style="width:10%;">
          <col style="width:66%;">
          <col style="width:24%;">
        </colgroup>
        <thead>
          <tr style="background:#d1d5db !important;">
            <th style="border:1.2px solid #1f2937;padding:8px 6px;font-size:12.5px;font-weight:700;text-align:center;background:#d1d5db !important;color:#111827 !important;">No.</th>
            <th style="border:1.2px solid #1f2937;padding:8px 10px;font-size:12.5px;font-weight:700;text-align:left;background:#d1d5db !important;color:#111827 !important;">Task</th>
            <th style="border:1.2px solid #1f2937;padding:8px 10px;font-size:12.5px;font-weight:700;text-align:left;background:#d1d5db !important;color:#111827 !important;">Quantity</th>
          </tr>
        </thead>
        <tbody>
          ${p.map(c=>`
            <tr style="height:34px;">
              <td style="border:1px solid #1f2937;padding:6px 6px;font-size:12.5px;text-align:center;font-weight:600;">${c.no}</td>
              <td style="border:1px solid #1f2937;padding:6px 10px;font-size:12.5px;text-align:left;word-break:break-word;">${u(c.task)}</td>
              <td style="border:1px solid #1f2937;padding:6px 10px;font-size:12.5px;text-align:left;word-break:break-word;">${u(c.quantity)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>

      <!-- Amount -->
      <div style="display:flex;align-items:flex-end;margin-bottom:16px;font-size:13px;color:#111827;">
        <span style="font-weight:700;min-width:75px;">Amount:</span>
        <span style="flex:1;border-bottom:1.2px solid #1f2937;padding:0 6px 3px;font-weight:700;">${u(n.amount||"")}</span>
      </div>

      <!-- Justification -->
      <div style="margin-bottom:26px;font-size:13px;color:#111827;">
        <div style="font-weight:700;margin-bottom:8px;">Justification</div>
        <div style="min-height:92px;border-top:1px solid #d1d5db;padding:6px 4px;line-height:24px;background:repeating-linear-gradient(to bottom, transparent, transparent 23px, #1f2937 23px, #1f2937 24px);font-size:12.5px;">
          ${u(m)}
        </div>
      </div>

      <!-- 4 Approval Signature Boxes -->
      <table style="width:100%;border-collapse:collapse;border:1.2px solid #1f2937;table-layout:fixed;">
        <tr>
          <td style="border:1.2px solid #1f2937;padding:10px 8px 8px;text-align:center;vertical-align:bottom;height:86px;">
            ${ma(n.approver1Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${u(n.approver1Name||"Pramit Ghosh")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:10px 8px 8px;text-align:center;vertical-align:bottom;height:86px;">
            ${ma(n.approver2Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${u(n.approver2Name||"Aashit Shah")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:10px 8px 8px;text-align:center;vertical-align:bottom;height:86px;">
            ${ma(n.approver3Status)}
            <div style="font-size:12px;font-weight:700;color:#111827;">${u(n.approver3Name||"Urna Banerji")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">Approver</div>
          </td>
          <td style="border:1.2px solid #1f2937;padding:10px 8px 8px;text-align:center;vertical-align:bottom;height:86px;">
            <div style="height:20px;"></div>
            <div style="font-size:12px;font-weight:700;color:#111827;">Name: ${u(n.clientServicingName||"")}</div>
            <div style="font-size:11px;color:#374151;margin-top:2px;">${u(n.clientServicingRole||"Client Servicing")}</div>
          </td>
        </tr>
      </table>

      ${n.footerNotes?`
        <div style="margin-top:16px;font-size:12px;color:#374151;white-space:pre-wrap;">${u(n.footerNotes)}</div>
      `:""}
    </div>
  `}async function Ea(n,i){const e=i?i.textContent:"";i&&(i.disabled=!0,i.textContent="Generating PDF…");const p=document.createElement("div");p.style.cssText="position:fixed;top:-99999px;left:-99999px;width:760px;background:#ffffff;z-index:-1;",document.body.appendChild(p);try{const[b,m]=await Promise.all([_a(Da.html2canvas,"html2canvas"),_a(Da.jspdf,"jspdf")]),{jsPDF:c}=m||window.jspdf;p.innerHTML=Ba(n);const r=p.querySelector(".ba-pdf-sheet"),O=r.querySelectorAll("img");await Promise.all(Array.from(O).map(qe=>qe.complete?Promise.resolve():new Promise(Pe=>{qe.onload=Pe,qe.onerror=Pe})));const Y=await b(r,{scale:2,useCORS:!0,backgroundColor:"#ffffff",logging:!1}),P=Y.toDataURL("image/png"),M=new c({unit:"mm",format:"a4",orientation:"portrait"}),H=M.internal.pageSize.getWidth(),f=M.internal.pageSize.getHeight(),te=10,re=H-te*2,me=f-te*2;let xe=re,Be=Y.height*xe/Y.width;Be>me&&(Be=me,xe=Y.width*Be/Y.height);const lt=(H-xe)/2,it=te;M.addImage(P,"PNG",lt,it,xe,Be);const ae=(n.vendorName||"Budget_Approval").replace(/[^a-zA-Z0-9_-]/g,"_"),De=(n.date||new Date().toISOString().slice(0,10)).replace(/[^a-zA-Z0-9_-]/g,"_");M.save(`Budget_Approval_${ae}_${De}.pdf`),S("Budget Approval PDF downloaded! 📄")}catch(b){console.error("Budget Approval PDF Error:",b),S("Failed to generate PDF: "+b.message,!0)}finally{p.remove(),i&&(i.disabled=!1,i.textContent=e)}}function Ta(n){const i=Ba(n),e=window.open("","_blank","width=850,height=1050");if(!e){S("Popup blocked. Please allow popups to print.",!0);return}e.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Budget Approval - ${u(n.vendorName||xa(n.date||""))}</title>
        <style>
          @page { size: A4 portrait; margin: 10mm; }
          body { margin: 0; padding: 0; background: #fff; display: flex; justify-content: center; }
          .ba-pdf-sheet { width: 100% !important; max-width: 760px !important; }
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
  `),e.document.close()}async function Ci(n,i={}){if(!n)return;const e=i.currentUser||{},p=e.role==="superadmin"||e.role==="admin",b={docs:[],loading:!0,view:"list",editingDoc:null,search:""};async function m(){b.loading=!0,H();try{const f=await Le("/budget-approvals");b.docs=Array.isArray(f)?f:[]}catch(f){S("Failed to load budget approvals: "+f.message,!0),b.docs=[]}finally{b.loading=!1,H()}}function c(){b.editingDoc={_id:null,date:new Date().toISOString().slice(0,10),vendorName:"",taskDeliverables:"",rows:ba(4),amount:"",justification:"",approver1Name:"Pramit Ghosh",approver1Status:"Pending",approver2Name:"Aashit Shah",approver2Status:"Pending",approver3Name:"Urna Banerji",approver3Status:"Pending",clientServicingName:e.name||"",clientServicingRole:"Client Servicing",footerNotes:"",attachments:[]},b.view="editor",H()}function r(f){const te=Array.isArray(f.rows)&&f.rows.length>0?f.rows.map((re,me)=>({no:me+1,task:re.task||"",quantity:re.quantity||""})):ba(4);b.editingDoc={_id:f._id,date:f.date||"",vendorName:f.vendorName||"",taskDeliverables:f.taskDeliverables||"",rows:te,amount:f.amount||"",justification:f.justification||"",approver1Name:f.approver1Name??"Pramit Ghosh",approver1Status:f.approver1Status||"Pending",approver2Name:f.approver2Name??"Aashit Shah",approver2Status:f.approver2Status||"Pending",approver3Name:f.approver3Name??"Urna Banerji",approver3Status:f.approver3Status||"Pending",clientServicingName:f.clientServicingName??"",clientServicingRole:f.clientServicingRole??"Client Servicing",footerNotes:f.footerNotes||"",attachments:Array.isArray(f.attachments)?[...f.attachments]:[]},b.view="editor",H()}function O(f){const te=[f.approver1Status,f.approver2Status,f.approver3Status];if(te.some(me=>me==="Rejected"))return'<span class="badge red">Rejected</span>';const re=te.filter(me=>me==="Approved").length;return re===3?'<span class="badge green">Fully Approved (3/3)</span>':re>0?`<span class="badge blue">Approved (${re}/3)</span>`:'<span class="badge amber">Pending Approval</span>'}function Y(){const f=b.search.toLowerCase().trim(),te=b.docs.filter(ae=>f?[ae.date,ae.vendorName,ae.taskDeliverables,ae.amount,ae.justification,ae.clientServicingName,ae.createdByName,...Array.isArray(ae.rows)?ae.rows.flatMap(qe=>[qe.task,qe.quantity]):[]].filter(Boolean).join(" ").toLowerCase().includes(f):!0),re=b.docs.length,me=b.docs.filter(ae=>ae.approver1Status==="Approved"||ae.approver2Status==="Approved"||ae.approver3Status==="Approved").length,xe=re-me;n.innerHTML=`
      <div class="ba-wrap" style="max-width:1280px;margin:0 auto;">
        <div class="section-header" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:18px;">
          <div>
            <h2 style="margin:0;font-size:20px;font-weight:800;color:var(--text-1);display:flex;align-items:center;gap:8px;">
              <span>📑</span> Budget Approval
            </h2>
            <div style="font-size:12.5px;color:var(--text-3);margin-top:2px;">
              Create, edit, approve & download formatted Budget Approval PDFs with the CI 360° logo
            </div>
          </div>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            <input type="text" id="baSearchInput" class="input" placeholder="🔍 Search vendor, task, amount..." value="${u(b.search)}" style="width:240px;font-size:12.5px;">
            <button type="button" id="baNewBtn" class="btn primary">+ New Budget Approval</button>
          </div>
        </div>

        <div class="kpi-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:20px;">
          <div class="kpi-card">
            <div class="kpi-label">Total Budget Sheets</div>
            <div class="kpi-value">${re}</div>
            <div class="kpi-sub">Submitted budget approvals</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Approved / In Progress</div>
            <div class="kpi-value">${me}</div>
            <div class="kpi-sub">With at least 1 approval</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Pending Approval</div>
            <div class="kpi-value">${xe}</div>
            <div class="kpi-sub">Awaiting approver sign-off</div>
          </div>
        </div>

        ${b.loading?'<div class="empty">Loading budget approvals…</div>':te.length===0?`
          <div class="card" style="padding:42px 24px;text-align:center;">
            <div style="font-size:36px;margin-bottom:10px;">📑</div>
            <h3 style="margin:0 0 6px;color:var(--text-1);">No Budget Approvals Yet</h3>
            <p style="margin:0 0 16px;color:var(--text-3);font-size:13px;">Create your first Budget Approval form to fill vendor details, tasks, justification & export PDF.</p>
            <button type="button" id="baEmptyNewBtn" class="btn primary">+ Create Budget Approval</button>
          </div>
        `:`
          <div class="card" style="overflow-x:auto;">
            <table class="table" style="width:100%;min-width:780px;">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Vendor Name</th>
                  <th>Task / Deliverables</th>
                  <th>Amount</th>
                  <th>Client Servicing</th>
                  <th>Status</th>
                  <th style="text-align:right;">Actions</th>
                </tr>
              </thead>
              <tbody>
                ${te.map(ae=>`
                  <tr>
                    <td style="font-weight:700;white-space:nowrap;">${u(xa(ae.date)||"—")}</td>
                    <td style="font-weight:600;color:var(--text-1);">${u(ae.vendorName||"—")}</td>
                    <td>
                      <div style="font-weight:600;color:var(--text-1);">${u(ae.taskDeliverables||"—")}</div>
                      <div style="font-size:11.5px;color:var(--text-3);">${(ae.rows||[]).filter(De=>De.task||De.quantity).length} task row(s)</div>
                    </td>
                    <td style="font-weight:700;color:var(--accent);">${u(ae.amount||"—")}</td>
                    <td style="font-size:12.5px;color:var(--text-2);">${u(ae.clientServicingName||ae.createdByName||"—")}</td>
                    <td>${O(ae)}</td>
                    <td style="text-align:right;white-space:nowrap;">
                      <div style="display:inline-flex;gap:6px;">
                        <button type="button" class="btn small ghost ba-edit-btn" data-id="${ae._id}">✏️ Edit</button>
                        <button type="button" class="btn small primary ba-pdf-btn" data-id="${ae._id}">📄 PDF</button>
                        <button type="button" class="btn small ghost ba-print-btn" data-id="${ae._id}" title="Print">🖨️</button>
                        <button type="button" class="btn small danger ba-del-btn" data-id="${ae._id}" title="Delete">🗑️</button>
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;const Be=n.querySelector("#baSearchInput");Be&&(Be.oninput=ae=>{b.search=ae.target.value;const De=ae.target.selectionStart;H();const qe=n.querySelector("#baSearchInput");if(qe){qe.focus();try{qe.setSelectionRange(De,De)}catch{}}});const lt=n.querySelector("#baNewBtn"),it=n.querySelector("#baEmptyNewBtn");lt&&(lt.onclick=c),it&&(it.onclick=c),n.querySelectorAll(".ba-edit-btn").forEach(ae=>{ae.onclick=()=>{const De=b.docs.find(qe=>String(qe._id)===String(ae.dataset.id));De&&r(De)}}),n.querySelectorAll(".ba-pdf-btn").forEach(ae=>{ae.onclick=()=>{const De=b.docs.find(qe=>String(qe._id)===String(ae.dataset.id));De&&Ea(De,ae)}}),n.querySelectorAll(".ba-print-btn").forEach(ae=>{ae.onclick=()=>{const De=b.docs.find(qe=>String(qe._id)===String(ae.dataset.id));De&&Ta(De)}}),n.querySelectorAll(".ba-del-btn").forEach(ae=>{ae.onclick=async()=>{if(confirm("Are you sure you want to delete this Budget Approval sheet?"))try{await rt(`/budget-approvals/${ae.dataset.id}`),S("Budget approval deleted"),await m()}catch(De){S("Delete failed: "+De.message,!0)}}})}function P(){const f=b.editingDoc;if(!f)return f;const te=me=>n.querySelector(me)?.value??"";f.date=te("#baDate"),f.vendorName=te("#baVendorName"),f.taskDeliverables=te("#baTaskDeliverables"),f.amount=te("#baAmount"),f.justification=te("#baJustification"),f.approver1Name=te("#baApp1Name"),f.approver1Status=te("#baApp1Status")||f.approver1Status||"Pending",f.approver2Name=te("#baApp2Name"),f.approver2Status=te("#baApp2Status")||f.approver2Status||"Pending",f.approver3Name=te("#baApp3Name"),f.approver3Status=te("#baApp3Status")||f.approver3Status||"Pending",f.clientServicingName=te("#baCsName"),f.clientServicingRole=te("#baCsRole")||"Client Servicing",f.footerNotes=te("#baFooterNotes");const re=n.querySelectorAll(".ba-editor-row");return f.rows=Array.from(re).map((me,xe)=>({no:xe+1,task:me.querySelector(".ba-r-task")?.value||"",quantity:me.querySelector(".ba-r-qty")?.value||""})),f}function M(){const f=b.editingDoc;if(!f)return;const te=(re,me,xe,Be,lt)=>`
      <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;gap:6px;">
        <input type="text" id="${Be}" class="input" value="${u(me)}" style="font-size:12.5px;font-weight:700;text-align:center;" />
        <div style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;">Approver</div>
        ${p?`
          <select id="${lt}" class="input" style="font-size:11.5px;padding:4px 6px;">
            <option value="Pending" ${xe==="Pending"?"selected":""}>⏳ Pending</option>
            <option value="Approved" ${xe==="Approved"?"selected":""}>✓ Approved</option>
            <option value="Rejected" ${xe==="Rejected"?"selected":""}>✕ Rejected</option>
          </select>
        `:`
          <div style="text-align:center;font-size:11px;font-weight:700;color:${xe==="Approved"?"#10b981":xe==="Rejected"?"#ef4444":"var(--text-3)"};">
            ${xe==="Approved"?"✓ Approved":xe==="Rejected"?"✕ Rejected":"⏳ Pending"}
          </div>
          <input type="hidden" id="${lt}" value="${u(xe)}" />
        `}
      </div>
    `;n.innerHTML=`
      <div class="ba-editor-wrap" style="max-width:960px;margin:0 auto;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" id="baBackBtn" class="btn ghost small">← Back to List</button>
            <h2 style="margin:0;font-size:18px;font-weight:800;color:var(--text-1);">
              ${f._id?"Edit Budget Approval":"New Budget Approval"}
            </h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" id="baPrintEditorBtn" class="btn ghost small">🖨️ Print</button>
            <button type="button" id="baPdfEditorBtn" class="btn ghost small" style="border-color:var(--accent);color:var(--accent);">📄 Download PDF</button>
            <button type="button" id="baSaveBtn" class="btn primary small">💾 Save Sheet</button>
          </div>
        </div>

        <div class="card" style="padding:22px;overflow-x:auto;">
          <div style="min-width:680px;border:1.5px solid var(--border-md);border-radius:8px;padding:20px 24px;">
            <!-- Centered Logo -->
            <div style="text-align:center;margin-bottom:12px;">
              <img src="${za}" alt="CI 360°" style="width:48px;height:48px;object-fit:contain;display:block;margin:0 auto 4px;" />
              <div style="font-size:12px;font-weight:800;color:#0284c7;">CI <span style="color:#06b6d4;">360°</span></div>
            </div>
            <div style="border-top:1.5px solid var(--border-md);margin-bottom:14px;"></div>

            <div style="text-align:center;font-size:17px;font-weight:800;letter-spacing:0.6px;color:var(--text-1);margin-bottom:18px;text-transform:uppercase;">
              BUDGET APPROVAL
            </div>

            <!-- Header Inputs -->
            <div style="display:grid;grid-template-columns:1fr;gap:10px;margin-bottom:18px;">
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="baDate" style="min-width:135px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Date:</label>
                <input type="date" id="baDate" class="input" value="${u(f.date||"")}" style="max-width:220px;font-size:12.5px;" />
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="baVendorName" style="min-width:135px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Vendor Name:</label>
                <input type="text" id="baVendorName" class="input" placeholder="e.g. Thehrav - Akshat" value="${u(f.vendorName||"")}" style="font-size:12.5px;" />
              </div>
              <div style="display:flex;align-items:center;gap:10px;">
                <label for="baTaskDeliverables" style="min-width:135px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Task / Deliverables:</label>
                <input type="text" id="baTaskDeliverables" class="input" placeholder="e.g. November - 9 Reel Edits" value="${u(f.taskDeliverables||"")}" style="font-size:12.5px;" />
              </div>
            </div>

            <!-- Task & Quantity Table -->
            <table style="width:100%;border-collapse:collapse;table-layout:fixed;border:1.5px solid var(--border-md);margin-bottom:12px;">
              <colgroup>
                <col style="width:60px;">
                <col style="width:60%;">
                <col style="width:30%;">
                <col style="width:44px;">
              </colgroup>
              <thead>
                <tr style="background:rgba(148,163,184,0.22);border-bottom:1.5px solid var(--border-md);">
                  <th style="padding:9px 6px;font-size:12px;font-weight:700;text-align:center;border-right:1px solid var(--border-sm);">No.</th>
                  <th style="padding:9px 8px;font-size:12px;font-weight:700;text-align:left;border-right:1px solid var(--border-sm);">Task</th>
                  <th style="padding:9px 8px;font-size:12px;font-weight:700;text-align:left;border-right:1px solid var(--border-sm);">Quantity</th>
                  <th style="padding:9px 4px;font-size:11px;text-align:center;"></th>
                </tr>
              </thead>
              <tbody>
                ${f.rows.map((re,me)=>`
                  <tr class="ba-editor-row" style="border-bottom:1px solid var(--border-sm);">
                    <td style="padding:6px;text-align:center;font-weight:700;font-size:12.5px;border-right:1px solid var(--border-sm);">${me+1}</td>
                    <td style="padding:5px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input ba-r-task" placeholder="Task description..." value="${u(re.task||"")}" style="padding:6px 8px;font-size:12.5px;" />
                    </td>
                    <td style="padding:5px;border-right:1px solid var(--border-sm);">
                      <input type="text" class="input ba-r-qty" placeholder="e.g. 9 reels" value="${u(re.quantity||"")}" style="padding:6px 8px;font-size:12.5px;" />
                    </td>
                    <td style="padding:4px;text-align:center;">
                      <button type="button" class="btn ghost small ba-remove-row-btn" data-idx="${me}" title="Remove row" style="padding:3px 7px;color:#ef4444;font-weight:800;">×</button>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>

            <div style="margin-bottom:16px;">
              <button type="button" id="baAddRowBtn" class="btn small ghost" style="border:1px dashed var(--accent);color:var(--accent);font-weight:700;">+ Add Row</button>
            </div>

            <!-- Amount -->
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px;">
              <label for="baAmount" style="min-width:90px;font-size:13px;font-weight:700;color:var(--text-1);margin:0;">Amount:</label>
              <input type="text" id="baAmount" class="input" placeholder="e.g. 1000 Rs / reel Edit = 9,000 Rs" value="${u(f.amount||"")}" style="font-size:12.5px;font-weight:600;" />
            </div>

            <!-- Justification -->
            <div style="margin-bottom:20px;">
              <label for="baJustification" style="font-size:13px;font-weight:700;color:var(--text-1);display:block;margin-bottom:6px;">Justification</label>
              <textarea id="baJustification" class="input" rows="3" placeholder="Enter justification details..." style="font-size:12.5px;resize:vertical;">${u(f.justification||"")}</textarea>
            </div>

            <!-- 4 Sign-Off Boxes -->
            <div style="display:grid;grid-template-columns:repeat(4, 1fr);gap:12px;margin-bottom:16px;">
              ${te(1,f.approver1Name,f.approver1Status,"baApp1Name","baApp1Status")}
              ${te(2,f.approver2Name,f.approver2Status,"baApp2Name","baApp2Status")}
              ${te(3,f.approver3Name,f.approver3Status,"baApp3Name","baApp3Status")}
              <div style="border:1px solid var(--border-md);border-radius:6px;padding:10px 12px;background:var(--bg-elevated);display:flex;flex-direction:column;gap:6px;">
                <input type="text" id="baCsName" class="input" placeholder="Your Name..." value="${u(f.clientServicingName||"")}" style="font-size:12.5px;font-weight:700;text-align:center;" />
                <input type="text" id="baCsRole" class="input" value="${u(f.clientServicingRole||"Client Servicing")}" style="font-size:11px;color:var(--text-3);text-align:center;font-weight:600;padding:3px 6px;" />
              </div>
            </div>

            <!-- Optional Notes & Attachments -->
            <div style="padding:12px;border:1px solid var(--border-sm);border-radius:8px;background:var(--bg-elevated);">
              <div style="margin-bottom:10px;">
                <label for="baFooterNotes" style="font-size:12px;font-weight:700;color:var(--text-2);display:block;margin-bottom:4px;">Notes (Optional):</label>
                <input type="text" id="baFooterNotes" class="input" placeholder="e.g. For Dec - 2026" value="${u(f.footerNotes||"")}" style="font-size:12px;" />
              </div>
              ${Fa({id:"ba-attachments-uploader",label:"Attachments (Optional)",subtitle:"Attach supporting quotes, screenshots, or vendor bills"})}
            </div>
          </div>
        </div>
      </div>
    `,Pa("ba-attachments-uploader",{existing:Array.isArray(f.attachments)?f.attachments:[]}),n.querySelector("#baBackBtn").onclick=()=>{b.view="list",b.editingDoc=null,H()},n.querySelector("#baAddRowBtn").onclick=()=>{P(),f.attachments=Ot("ba-attachments-uploader"),f.rows.push({no:f.rows.length+1,task:"",quantity:""}),H()},n.querySelectorAll(".ba-remove-row-btn").forEach(re=>{re.onclick=me=>{me.preventDefault(),me.stopPropagation(),P(),f.attachments=Ot("ba-attachments-uploader");const xe=parseInt(re.dataset.idx,10);f.rows.length<=1?f.rows=ba(1):!isNaN(xe)&&xe>=0&&xe<f.rows.length&&f.rows.splice(xe,1),H()}}),n.querySelector("#baSaveBtn").onclick=async()=>{P(),f.attachments=Ot("ba-attachments-uploader");const re=n.querySelector("#baSaveBtn"),me=re.textContent;re.disabled=!0,re.textContent="Saving…";try{const xe={date:f.date,vendorName:f.vendorName,taskDeliverables:f.taskDeliverables,rows:f.rows,amount:f.amount,justification:f.justification,approver1Name:f.approver1Name,approver1Status:f.approver1Status,approver2Name:f.approver2Name,approver2Status:f.approver2Status,approver3Name:f.approver3Name,approver3Status:f.approver3Status,clientServicingName:f.clientServicingName,clientServicingRole:f.clientServicingRole,footerNotes:f.footerNotes,attachments:f.attachments};if(f._id)await Ut(`/budget-approvals/${f._id}`,xe),S("Budget approval updated! ✓");else{const Be=await $e("/budget-approvals",xe);f._id=Be._id,S("Budget approval saved! ✓")}Le("/budget-approvals").then(Be=>{Array.isArray(Be)&&(b.docs=Be)}).catch(()=>{})}catch(xe){S("Failed to save: "+xe.message,!0)}finally{re.disabled=!1,re.textContent=me}},n.querySelector("#baPdfEditorBtn").onclick=async re=>{P(),await Ea(f,re.currentTarget)},n.querySelector("#baPrintEditorBtn").onclick=()=>{P(),Ta(f)}}function H(){b.view==="editor"?M():Y()}await m()}export{$i as a,Ci as b,Si as c,wi as i};
