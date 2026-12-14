import{c as Be,k as $,e as y,A as Ta,B as tt,l as at,x as Fa,p as Lt,y as Pa,z as ma,m as Jt,j as we,C as La,E as za,F as fa,G as ia,H as ha}from"./api-D6hmLVFE.js";const xa={displayName:"Daily Planner",weekStartsOn:1,timezone:"Asia/Kolkata",defaultPriority:"Medium",density:"comfortable",soundEnabled:!0};function Ma(){try{const o=localStorage.getItem("ci360_planner_settings");if(o)return Object.assign({},xa,JSON.parse(o))}catch{}return Object.assign({},xa)}function qa(o){try{localStorage.setItem("ci360_planner_settings",JSON.stringify(o))}catch{}}function He(){const o=new Date,a=o.getFullYear(),e=String(o.getMonth()+1).padStart(2,"0"),d=String(o.getDate()).padStart(2,"0");return`${a}-${e}-${d}`}function Kt(o,a){const e=new Date(o+"T00:00:00");e.setDate(e.getDate()+a);const d=e.getFullYear(),k=String(e.getMonth()+1).padStart(2,"0"),f=String(e.getDate()).padStart(2,"0");return`${d}-${k}-${f}`}function _t(o){return o?new Date(o+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}):"—"}function qe(o){return o?new Date(o+"T00:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}):"—"}function Ba(o){return o?new Date(o+"T00:00:00").toLocaleDateString("en-US",{weekday:"short"}):""}function Bt(o,a=1){const e=new Date(o+"T00:00:00"),d=e.getDay(),k=(d<a?7:0)+d-a,f=new Date(e);f.setDate(e.getDate()-k);const p=[];for(let A=0;A<7;A++){const r=new Date(f);r.setDate(f.getDate()+A);const Z=r.getFullYear(),q=String(r.getMonth()+1).padStart(2,"0"),R=String(r.getDate()).padStart(2,"0");p.push(`${Z}-${q}-${R}`)}return p}function ja(){try{const o=window.AudioContext||window.webkitAudioContext;if(!o)return;const a=new o,e=a.currentTime,d=a.createOscillator(),k=a.createGain();d.type="sine",d.frequency.setValueAtTime(523.25,e),d.frequency.exponentialRampToValueAtTime(783.99,e+.15),k.gain.setValueAtTime(.2,e),k.gain.exponentialRampToValueAtTime(.001,e+.35),d.connect(k),k.connect(a.destination),d.start(e),d.stop(e+.35)}catch{}}function un(o,a={}){const{userRole:e="employee",currentUser:d=null,onNavigate:k=null}=a,f=e==="superadmin"||e==="admin",p=String(e||d?.role||"").toLowerCase()==="superadmin";let A=Ma(),r={selectedDate:He(),viewMode:"daily",filterStatus:"all",searchQuery:"",groupByEmployee:f,collapsedEmployees:{},selectedCategory:"all",selectedPersonnelId:"all",reportPersonnelId:"all",tasks:[],personnelList:[],clientList:[],loading:!1};Ra(),Z();async function Z(){r.loading=!0,q();try{const i=[Be("/tasks"),Be("/personnel").catch(()=>[]),Be("/clients").catch(()=>[])],[u,C,I]=await Promise.all(i);r.tasks=Array.isArray(u)?u:[],C&&(r.personnelList=Array.isArray(C)?C:[]),I&&(r.clientList=Array.isArray(I)?I:[])}catch(i){$("Failed to load planner tasks: "+i.message,!0)}finally{r.loading=!1,oe()}}function q(){o.innerHTML=`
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
    `}function R(i){return r.tasks.filter(u=>{if(u.isDeleted===!0)return!1;if(f&&r.selectedPersonnelId!=="all"){const w=u.personnelId?._id||u.personnelId,z=String(w)===String(r.selectedPersonnelId),H=Array.isArray(u.coOwners)&&u.coOwners.some(_=>{const F=_.personnelId?._id||_.personnelId||_.userId?._id||_.userId;return String(F)===String(r.selectedPersonnelId)});if(!z&&!H)return!1}const C=u.completionDateStr||u.dateStr||(u.dueDate?new Date(u.dueDate).toISOString().slice(0,10):""),I=u.assignedDateStr||(u.assignedDate?new Date(u.assignedDate).toISOString().slice(0,10):"")||(u.createdAt?new Date(u.createdAt).toISOString().slice(0,10):"")||C;if(u.status==="In Progress"){const w=I&&C&&I<=C?I:C||I,z=I&&C&&I<=C?C:I||C;if(w&&z){if(i>=w&&i<=z)return!0}else{if(C&&C===i)return!0;if(I&&I===i)return!0}}return C&&C===i||u.status!=="Completed"&&I&&I===i?!0:!C&&!I?i===He():!1})}function V(i,u){if(i.status==="Completed")return!1;const C=i.completionDateStr||i.dateStr||(i.dueDate?new Date(i.dueDate).toISOString().slice(0,10):"");return C?C<u:!1}function ae(i,u){const C=i.length,I=i.filter(F=>F.status==="Completed").length,w=i.filter(F=>F.status==="In Progress").length,z=i.filter(F=>F.status==="Pending"||F.status==="Todo").length,H=i.filter(F=>V(F,u)).length,_=C>0?Math.round(I/C*100):0;return{total:C,completed:I,inProgress:w,pending:z,overdue:H,percent:_}}function oe(){const i=He(),u=r.selectedDate===i,C=R(r.selectedDate),I=ae(C,i);o.innerHTML=`
      <div class="ci360-planner-wrap ${A.density==="compact"?"is-compact":""}">
        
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
              <h1 class="ci360-planner-heading">${y(A.displayName||"Daily Planner")}</h1>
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
            <button type="button" class="ci360-btn-primary ${!p&&r.selectedDate<i?"is-locked-past":""}" id="btnOpenAddTaskModal" title="${!p&&r.selectedDate<i?"Cannot add tasks on previous dates (switch to today or later)":"Add Task"}">
              ${!p&&r.selectedDate<i?`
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

            <button type="button" class="ci360-today-btn ${u?"is-current":""}" id="btnJumpToday">
              Today
            </button>
          </div>

          <!-- Superadmin Team Filter -->
          ${f?`
            <div class="ci360-team-filter-wrap">
              <label for="admTeamSelect" class="ci360-label-inline">Team:</label>
              <select id="admTeamSelect" class="ci360-select-inline">
                <option value="all" ${r.selectedPersonnelId==="all"?"selected":""}>All Team Members</option>
                ${r.personnelList.map(w=>`
                  <option value="${w._id}" ${r.selectedPersonnelId===String(w._id)?"selected":""}>
                    ${y(w.name)} (${y(w.department||w.role||"Team")})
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
              <div class="ci360-circular-progress" style="--val: ${I.percent};">
                <svg viewBox="0 0 36 36" class="ci360-circular-svg">
                  <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path class="circle-fill" stroke-dasharray="${I.percent}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div class="ring-text">
                  <span class="ring-num">${I.percent}%</span>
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
                  <span class="kpi-num">${I.total}</span>
                  <span class="kpi-label">Total Tasks</span>
                </div>
              </div>
              <div class="kpi-box completed">
                <div class="kpi-icon-wrap completed">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${I.completed}</span>
                  <span class="kpi-label">Completed</span>
                </div>
              </div>
              <div class="kpi-box in-progress">
                <div class="kpi-icon-wrap in-prog">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${I.inProgress}</span>
                  <span class="kpi-label">In Progress</span>
                </div>
              </div>
              <div class="kpi-box pending">
                <div class="kpi-icon-wrap pending">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 22h14M5 2h14m-2 20v-5a5 5 0 0 0-2.83-4.5A5 5 0 0 0 17 7V2M7 22v-5a5 5 0 0 1 2.83-4.5A5 5 0 0 1 7 7V2"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${I.pending}</span>
                  <span class="kpi-label">Pending</span>
                </div>
              </div>
              ${I.overdue>0?`
                <div class="kpi-box overdue">
                  <div class="kpi-icon-wrap overdue">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  </div>
                  <div class="kpi-text-wrap">
                    <span class="kpi-num">${I.overdue}</span>
                    <span class="kpi-label">Overdue</span>
                  </div>
                </div>
              `:""}
            </div>
          </div>

          <!-- Progress Bar Ribbon -->
          <div class="ci360-linear-progress-wrap">
            <div class="ci360-linear-bar" style="width: ${I.percent}%"></div>
          </div>
        </section>

        <!-- View Content Area (Daily, Weekly, or Report) -->
        <main class="ci360-planner-content" id="plannerContentArea">
          ${$e(C,I)}
        </main>

      </div>
    `,pt(),It()}function $e(i,u){return r.viewMode==="weekly"?ct():r.viewMode==="report"?je():Ye(i,u)}function Ye(i,u){const C=He(),I=r.selectedDate<C;let w=i;if(r.filterStatus==="pending"?w=w.filter(_=>_.status==="Pending"||_.status==="Todo"):r.filterStatus==="in_progress"?w=w.filter(_=>_.status==="In Progress"):r.filterStatus==="completed"?w=w.filter(_=>_.status==="Completed"):r.filterStatus==="overdue"?w=w.filter(_=>V(_,C)):r.filterStatus==="recent"&&(w=[...i].sort((_,F)=>new Date(F.updatedAt||F.createdAt||0)-new Date(_.updatedAt||_.createdAt||0))),r.searchQuery){const _=r.searchQuery.toLowerCase().trim();w=w.filter(F=>{const j=(F.title||"").toLowerCase(),g=(F.description||"").toLowerCase(),O=(F.category||"").toLowerCase(),m=(F.clientName||"").toLowerCase(),L=(F.personnelId?.name||F.userId?.name||"").toLowerCase(),l=(F.createdByName||F.createdBy?.name||(F.createdBy?.email?F.createdBy.email.split("@")[0]:"")).toLowerCase(),n=Array.isArray(F.coOwners)?F.coOwners.map(c=>(c.name||"").toLowerCase()).join(" "):"",t=(F.clientId?.name||F.jobId?.clientId?.name||"").toLowerCase();return j.includes(_)||g.includes(_)||O.includes(_)||m.includes(_)||L.includes(_)||l.includes(_)||n.includes(_)||t.includes(_)})}r.filterStatus!=="recent"&&w.sort((_,F)=>{if(_.status==="Completed"&&F.status!=="Completed")return 1;if(_.status!=="Completed"&&F.status==="Completed")return-1;const j={Urgent:0,High:1,Medium:2,Low:3};return(j[_.priority]||2)-(j[F.priority]||2)});const z=new Map;w.forEach(_=>{let F="unassigned",j="Unassigned / Team",g="",O="";_.personnelId&&typeof _.personnelId=="object"&&_.personnelId._id?(F=String(_.personnelId._id),j=_.personnelId.name||"Team Member",O=_.personnelId.role||"Personnel",g=_.personnelId.department||""):_.userId&&typeof _.userId=="object"&&_.userId._id?(F=String(_.userId._id),j=_.userId.name||"User",O=_.userId.role||"Member"):(_.createdByName||_.createdBy&&_.createdBy.name)&&(j=_.createdByName||_.createdBy.name,F="creator_"+j.toLowerCase().replace(/[^a-z0-9]/g,"_"),O="Creator"),z.has(F)||z.set(F,{key:F,name:j,department:g,role:O,tasks:[]}),z.get(F).tasks.push(_)});const H=Array.from(z.values()).sort((_,F)=>_.key==="unassigned"?1:F.key==="unassigned"?-1:_.name.localeCompare(F.name));return`
      <div class="ci360-today-focus-section">
        
        <!-- Section Header with Search & Filter Chips -->
        <div class="ci360-focus-header">
          <div class="ci360-focus-title-wrap" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <h2 class="ci360-focus-title" style="margin:0;">
              <span class="accent-dot"></span>
              ${I?"Focus Archive":"Today's Focus"}
            </h2>
            <span class="ci360-task-count-badge">${w.length} ${w.length===1?"task":"tasks"}</span>
            ${p||!I?`
              <button type="button" class="ci360-btn-primary" id="btnFocusAddTask" style="padding:6px 14px;font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:6px;border-radius:var(--r-md);margin-left:4px;cursor:pointer;box-shadow:0 2px 6px rgba(0,112,243,0.25);">
                <span style="font-size:15px;line-height:1;font-weight:800;">+</span> Add Task
              </button>
            `:""}
          </div>

          <div class="ci360-focus-controls">
            <!-- Filter Pills -->
            <div class="ci360-filter-pills">
              <button type="button" class="filter-pill ${r.filterStatus==="all"?"active":""}" data-f="all">All (${u.total})</button>
              <button type="button" class="filter-pill ${r.filterStatus==="pending"?"active":""}" data-f="pending">Pending (${u.pending})</button>
              <button type="button" class="filter-pill ${r.filterStatus==="in_progress"?"active":""}" data-f="in_progress">In Progress (${u.inProgress})</button>
              <button type="button" class="filter-pill ${r.filterStatus==="completed"?"active":""}" data-f="completed">Completed (${u.completed})</button>
              <button type="button" class="filter-pill ${r.filterStatus==="recent"?"active":""}" data-f="recent" title="Latest added, completed, or changed tasks">🕒 Recent</button>
              ${u.overdue>0?`
                <button type="button" class="filter-pill overdue ${r.filterStatus==="overdue"?"active":""}" data-f="overdue">Overdue (${u.overdue})</button>
              `:""}
            </div>

            <!-- Admin Employee Grouping Controls -->
            ${f?`
              <div class="ci360-admin-emp-controls" style="display:flex;align-items:center;gap:6px;">
                <button type="button" class="filter-pill ${r.groupByEmployee?"active":""}" id="btnToggleEmpGrouping" title="Group and collapse tasks by employee">
                  👥 ${r.groupByEmployee?"By Employee":"Flat List"}
                </button>
                ${r.groupByEmployee&&H.length>0?`
                  <button type="button" class="filter-pill" id="btnExpandAllEmp" title="Expand all employee tasks">⊞ Expand</button>
                  <button type="button" class="filter-pill" id="btnCollapseAllEmp" title="Collapse all employee tasks">⊟ Collapse</button>
                `:""}
              </div>
            `:""}

            <!-- Search Bar with employee search support -->
            <div class="ci360-search-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" id="plannerTaskSearchInp" placeholder="Search tasks, client name, employee or co-owner..." value="${y(r.searchQuery)}">
              ${r.searchQuery?'<button type="button" id="btnClearSearch" class="clear-search-btn">×</button>':""}
            </div>
          </div>
        </div>

        <!-- Past Date Banner (Only for Previous Dates when restricted) -->
        ${I&&!p?`
          <div class="ci360-past-date-banner">
            <div class="past-banner-icon">🔒</div>
            <div class="past-banner-body">
              <div class="past-banner-title">Previous Date (${qe(r.selectedDate)})</div>
              <div class="past-banner-desc">
                Adding new tasks on previous dates is restricted. You can edit existing tasks, adjust completion dates, or mark tasks as completed.
              </div>
            </div>
          </div>
        `:""}

        <!-- Task List or Empty State -->
        <div class="ci360-tasks-container">
          ${w.length===0?it(I):f&&r.groupByEmployee?`
              <div class="ci360-emp-groups-container">
                ${H.map(_=>{const F=!!r.collapsedEmployees[_.key],j=_.tasks.filter(L=>L.status==="Completed").length,g=_.tasks.filter(L=>L.status==="In Progress").length,O=_.tasks.filter(L=>L.status==="Pending"||L.status==="Todo").length,m=_.tasks.length>0?Math.round(j/_.tasks.length*100):0;return`
                    <div class="ci360-emp-group-card ${F?"is-collapsed":""}" data-emp-key="${_.key}">
                      <div class="ci360-emp-group-header" data-action="toggle-emp-group" data-emp-key="${_.key}" role="button" tabindex="0">
                        <div class="emp-group-left">
                          <span class="emp-collapse-icon">${F?"▶":"▼"}</span>
                          <div class="emp-avatar">${y((_.name||"U").charAt(0).toUpperCase())}</div>
                          <div class="emp-info">
                            <span class="emp-name">${y(_.name)}</span>
                            ${_.department||_.role?`<span class="emp-subtitle">${y(_.department?_.department+" · "+_.role:_.role)}</span>`:""}
                          </div>
                        </div>

                        <div class="emp-group-right">
                          <span class="emp-stat-pill total">${_.tasks.length} ${_.tasks.length===1?"task":"tasks"}</span>
                          <span class="emp-stat-pill done">${j} done</span>
                          ${g>0?`<span class="emp-stat-pill in-prog">${g} in progress</span>`:""}
                          ${O>0?`<span class="emp-stat-pill pending">${O} pending</span>`:""}
                          <div class="emp-mini-bar-wrap" title="${m}% completed">
                            <div class="emp-mini-bar-fill" style="width:${m}%;"></div>
                          </div>
                        </div>
                      </div>

                      ${F?"":`
                        <div class="ci360-emp-group-body">
                          <div class="ci360-task-list">
                            ${_.tasks.map(L=>Ct(L,C)).join("")}
                          </div>
                        </div>
                      `}
                    </div>
                  `}).join("")}
              </div>
            `:`
              <div class="ci360-task-list">
                ${w.map(_=>Ct(_,C)).join("")}
              </div>
            `}
        </div>

      </div>
    `}function it(i=!1){return`
      <div class="ci360-empty-focus-state">
        <div class="empty-icon-wrap">${i?"📜":"✨"}</div>
        <h3>No tasks found for ${qe(r.selectedDate)}</h3>
        <p>${i?"No scheduled tasks were recorded on this past date.":"Your schedule is clean and ready. Add your first priority task above or import your daily agenda."}</p>
        ${p||!i?`
          <div style="display:flex;gap:10px;justify-content:center;margin-top:14px">
            <button type="button" class="ci360-btn-primary" id="btnEmptyStateAddTask">
              + Add Task
            </button>
            <button type="button" class="ci360-btn-secondary" id="btnEmptyStateImport">
              📥 Import List
            </button>
          </div>
        `:""}
      </div>
    `}function dt(i,u=""){const C=(i.personnelId?.name||i.userId?.name||"").trim(),I=(i.createdByName||i.createdBy?.name||(i.createdBy?.email?i.createdBy.email.split("@")[0]:"")).trim(),w=String(i.createdBy?.role||"").toLowerCase(),z=w==="superadmin"||w==="admin"||/^super\s*admin$/i.test(I);return C&&z?C:I||C||u}function Ct(i,u){const C=i.status==="Completed",I=V(i,u),w=i.completionDateStr||i.dateStr||(i.dueDate?new Date(i.dueDate).toISOString().slice(0,10):u),z=i.assignedDateStr||(i.assignedDate?new Date(i.assignedDate).toISOString().slice(0,10):"")||(i.createdAt?new Date(i.createdAt).toISOString().slice(0,10):""),H=i.status==="In Progress"&&z&&w&&z!==w,_=`pri-${(i.priority||"medium").toLowerCase()}`,F=`status-${(i.status||"pending").toLowerCase().replace(/\s+/g,"-")}`,j=dt(i);return`
      <div class="ci360-task-card ${C?"is-completed":""} ${I?"is-overdue":""}" data-id="${i._id}">
        
        <!-- Completion Checkbox -->
        <button type="button" class="ci360-task-check ${C?"checked":""}" data-action="toggle" data-id="${i._id}" title="${C?"Reopen task":"Mark as done"}">
          <svg class="check-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </button>

        <!-- Main Task Info -->
        <div class="ci360-task-body">
          <div class="ci360-task-title-row">
            <span class="ci360-task-title">${y(i.title)}</span>
          </div>

          ${i.description?`
            <div class="ci360-task-desc">${y(i.description)}</div>
          `:""}

          <!-- Metadata Badges -->
          <div class="ci360-task-badges">
            <!-- Priority Badge -->
            <span class="ci360-badge ${_}">
              <span class="badge-dot"></span>
              ${y(i.priority||"Medium")}
            </span>

            <!-- Status Badge -->
            <span class="ci360-badge ${F}">
              ${y(i.status||"Pending")}
            </span>

            <!-- Completion Date / Date Span Badge (Always Visible & Prominent) -->
            ${H?`
              <span class="ci360-badge completion-badge" style="background:rgba(59,130,246,0.15);color:#3b82f6;border-color:rgba(59,130,246,0.3);" title="In Progress from ${qe(z)} to ${qe(w)}">
                📅 ${qe(z)} ➔ Due: ${qe(w)}
              </span>
            `:`
              <span class="ci360-badge completion-badge" title="Target Completion Date: ${w}">
                📅 Due: ${qe(w)}
              </span>
            `}

            <!-- Date Changed / Rescheduled Badge (prominently shown when date is changed) -->
            ${i.rescheduledFrom&&i.rescheduledFrom!==w?`
              <span class="ci360-badge date-changed-badge" title="Rescheduled from ${qe(i.rescheduledFrom)} to ${qe(w)} (${i.dateChangeCount||1} change${(i.dateChangeCount||1)>1?"s":""})">
                🔄 Date Changed: ${qe(i.rescheduledFrom)} ➔ ${qe(w)}
              </span>
            `:""}

            <!-- Added By Badge (Shows Who Created the Task) -->
            ${j?`
              <span class="ci360-badge creator-badge" title="Created / Added by: ${y(j)}">
                ✍️ Added by: ${y(j)}
              </span>
            `:""}

            <!-- Category (Hide if empty or General) -->
            ${i.category&&i.category.trim()&&!["general","#general"].includes(i.category.trim().toLowerCase())?`
              <span class="ci360-badge category-badge">
                #${y(i.category.replace(/^#/,""))}
              </span>
            `:""}

            <!-- Overdue Warning -->
            ${I?`
              <span class="ci360-badge overdue-badge">
                ⚠️ Past Due
              </span>
            `:""}

            <!-- Superadmin assigned employee name (if different from addedByName) -->
            ${f&&(i.personnelId?.name||i.userId?.name)&&(i.personnelId?.name||i.userId?.name)!==j?`
              <span class="ci360-badge personnel-badge" title="Assigned Employee">
                👤 Assigned: ${y(i.personnelId?.name||i.userId?.name)}
              </span>
            `:""}

            <!-- Co-Owners Badge (Multiple People) -->
            ${Array.isArray(i.coOwners)&&i.coOwners.length>0?`
              <span class="ci360-badge coowner-badge" style="background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);" title="Co-Owners: ${i.coOwners.map(g=>g.name).filter(Boolean).join(", ")}">
                👥 Co-Owners: ${y(i.coOwners.map(g=>g.name).filter(Boolean).join(", "))}
              </span>
            `:""}

            <!-- Client Badge -->
            ${i.clientName||i.clientId?.name||i.jobId?.clientId?.name?`
              <span class="ci360-badge client-badge" style="background:rgba(16,185,129,0.1);color:#10b981;border:1px solid rgba(16,185,129,0.25);" title="Client: ${y(i.clientName||i.clientId?.name||i.jobId?.clientId?.name)}">
                🏢 ${y(i.clientName||i.clientId?.name||i.jobId?.clientId?.name)}
              </span>
            `:""}

            <!-- Attachments Badge -->
            ${Array.isArray(i.attachments)&&i.attachments.length>0?`
              <span class="ci360-badge attachments-badge btn-view-task-atts" data-id="${i._id}" style="background:rgba(59,130,246,0.12);color:#2563eb;border:1px solid rgba(59,130,246,0.25);cursor:pointer;" title="Click to view/edit ${i.attachments.length} attachment(s)">
                📎 ${i.attachments.length} file${i.attachments.length===1?"":"s"}
              </span>
            `:""}
          </div>

          <!-- Image Thumbnails Strip if any -->
          ${Array.isArray(i.attachments)&&i.attachments.some(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i))?`
            <div class="ci360-task-thumb-strip">
              ${i.attachments.filter(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).slice(0,6).map(g=>`
                <div class="ci360-att-thumb-box btn-preview-task-att" data-url="${y(g.url)}" data-name="${y(g.name)}" title="${y(g.name)}">
                  <img src="${y(g.url)}" alt="${y(g.name)}" loading="lazy" />
                </div>
              `).join("")}
              ${i.attachments.filter(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length>6?`
                <span class="att-more-count">+${i.attachments.filter(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length-6} more</span>
              `:""}
            </div>
          `:""}
        </div>

        <!-- Task Actions Menu: Previous tasks can be edited, deleted, changed by all -->
        <div class="ci360-task-actions">
          <button type="button" class="task-action-btn edit" data-action="edit" data-id="${i._id}" title="Edit task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button type="button" class="task-action-btn delete" data-action="delete" data-id="${i._id}" title="Delete task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>

      </div>
    `}function ct(){const i=Bt(r.selectedDate,A.weekStartsOn),u=qe(i[0]),C=qe(i[6]),I=He(),w=i.flatMap(F=>R(F)),z=new Map;w.forEach(F=>{const j=F._id?String(F._id):JSON.stringify(F);z.set(j,F)});const H=Array.from(z.values()),_=ae(H,I);return`
      <div class="ci360-weekly-planner-section">
        
        <!-- Week Navigator Banner -->
        <div class="ci360-week-banner">
          <div class="week-title-wrap">
            <h2 class="week-title">Weekly Schedule</h2>
            <span class="week-range-text">${u} – ${C}</span>
          </div>

          <div class="week-controls">
            <button type="button" class="ci360-btn-secondary" id="btnPrevWeek">‹ Prev Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnThisWeek">This Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnNextWeek">Next Week ›</button>
          </div>
        </div>

        <!-- 8-Card Modern Weekly Grid (7 Days + Week at a Glance) -->
        <div class="ci360-week-grid modern-grid">
          ${i.map(F=>{const j=F===I,g=F===r.selectedDate,O=R(F),m=ae(O,I),L=new Date(F+"T00:00:00"),l=L.toLocaleDateString("en-US",{weekday:"short"}),n=L.toLocaleDateString("en-US",{weekday:"long"}),t=L.toLocaleDateString("en-US",{month:"short"}),c=L.getDate();return`
              <div class="ci360-weekly-day-card ${j?"is-today":""} ${g?"is-selected":""}" data-date="${F}">
                
                <!-- Day Card Header -->
                <div class="weekly-day-header ${j?"today-banner":""}">
                  <div class="day-badge-box">
                    <span class="day-badge-name">${l}</span>
                    <span class="day-badge-num">${c}</span>
                  </div>
                  <div class="day-header-meta">
                    <div class="day-full-name">${n}, ${t} ${c}</div>
                    <div class="day-header-stats-row">
                      <span class="day-done-label">${m.completed}/${m.total} Done</span>
                      <div class="day-progress-track">
                        <div class="day-progress-bar" style="width: ${m.percent}%"></div>
                      </div>
                    </div>
                  </div>
                  <button type="button" class="day-action-clipboard-btn" data-action="add-day" data-date="${F}" title="Add/Manage tasks for ${n}">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                    </svg>
                  </button>
                </div>

                <!-- Day Card Tasks List -->
                <div class="weekly-day-tasks">
                  ${O.length===0?`
                    <div class="weekly-empty-state">
                      <span>No tasks scheduled</span>
                    </div>
                  `:O.map(h=>{const P=h.status==="Completed",E=(h.priority||"medium").toLowerCase(),Y=h.priority?h.priority.charAt(0).toUpperCase()+h.priority.slice(1).toLowerCase():"Medium";return`
                      <div class="weekly-task-item ${P?"done":""}" data-id="${h._id}">
                        <button type="button" class="weekly-check-btn ${P?"checked":""}" data-action="toggle" data-id="${h._id}" title="Mark ${P?"Incomplete":"Complete"}">
                          ${P?`
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          `:""}
                        </button>
                        <span class="weekly-task-title ${P?"strike":""}" data-action="edit" data-id="${h._id}" title="${y(h.title)}">
                          ${y(h.title)}
                        </span>
                        <span class="weekly-pri-badge pri-${E}">
                          ${Y}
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
                  <div class="glance-m-val">${_.total}</div>
                  <div class="glance-m-lbl">Total Tasks</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon completed">✅</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${_.completed}</div>
                  <div class="glance-m-lbl">Completed</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon in-progress">🔄</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${_.inProgress}</div>
                  <div class="glance-m-lbl">In Progress</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon pending">⏳</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${_.pending}</div>
                  <div class="glance-m-lbl">Pending</div>
                </div>
              </div>
            </div>

            <div class="glance-footer">
              <div class="glance-progress-track">
                <div class="glance-progress-bar" style="width: ${_.percent}%"></div>
              </div>
              <div class="glance-progress-caption">
                ${_.completed} / ${_.total} Tasks (${_.percent}% Complete)
              </div>
            </div>
          </div>

        </div>

      </div>
    `}function je(){const i=Bt(r.selectedDate,A.weekStartsOn),u=_t(i[0]),C=_t(i[6]),I=He(),w=r.reportPersonnelId||"all",z=r.personnelList.find(L=>String(L._id)===String(w)),H=z?z.name:"",_=r.tasks.filter(L=>{if(L.isDeleted===!0)return!1;const l=L.completionDateStr||L.dateStr||(L.dueDate?new Date(L.dueDate).toISOString().slice(0,10):""),n=L.assignedDateStr||(L.assignedDate?new Date(L.assignedDate).toISOString().slice(0,10):"")||l;if(!(L.status==="In Progress"&&n&&l?i.some(c=>c>=n&&c<=l):i.includes(l)||i.includes(n)))return!1;if(w!=="all"){const c=String(L.personnelId?._id||L.personnelId||""),h=Array.isArray(L.coOwners)&&L.coOwners.some(P=>String(P.personnelId?._id||P.personnelId||P.userId?._id||P.userId||"")===String(w));return c===String(w)||h}return!0}),F=_.length,j=_.filter(L=>L.status==="Completed").length,g=_.filter(L=>L.status==="In Progress").length,O=F>0?Math.round(j/F*100):0,m={Urgent:0,High:0,Medium:0,Low:0};return _.forEach(L=>{const l=L.priority||"Medium";m[l]!==void 0&&m[l]++}),`
      <div class="ci360-report-section">
        
        <div class="ci360-report-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <h2 style="font-size:22px;margin:0 0 4px">Weekly Productivity Report</h2>
            <div style="font-size:13px;color:var(--text-3);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>Week Period: ${u} – ${C}</span>
              ${w!=="all"&&H?`
                <span class="badge blue" style="font-size:11.5px;padding:2px 8px;font-weight:700;">👤 Employee: ${y(H)}</span>
              `:`
                <span class="badge gray" style="font-size:11.5px;padding:2px 8px;font-weight:600;">👥 All Team Members</span>
              `}
            </div>
          </div>

          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            ${f?`
              <div style="display:inline-flex;align-items:center;gap:6px;">
                <label for="selectWeeklyReportEmployee" style="font-size:12px;font-weight:700;color:var(--text-2);white-space:nowrap;">Whose Report:</label>
                <select id="selectWeeklyReportEmployee" class="input" style="padding:6px 12px;font-size:12.5px;font-weight:600;min-width:180px;height:36px;border-radius:var(--r-md);background:var(--bg-surface);color:var(--text-1);border:1px solid var(--border-sm);">
                  <option value="all" ${w==="all"?"selected":""}>👥 All Team Members</option>
                  ${r.personnelList.map(L=>`
                    <option value="${L._id}" ${String(L._id)===String(w)?"selected":""}>
                      👤 ${y(L.name)} (${y(L.department||L.role||"Member")})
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
            <span class="value" style="font-size:28px">${F}</span>
          </div>
          <div class="card kpi">
            <span class="label">Completed Tasks</span>
            <span class="value" style="font-size:28px;color:var(--green-500)">${j}</span>
          </div>
          <div class="card kpi">
            <span class="label">In Progress</span>
            <span class="value" style="font-size:28px;color:var(--amber-500)">${g}</span>
          </div>
          <div class="card kpi">
            <span class="label">Weekly Completion</span>
            <span class="value" style="font-size:28px;color:var(--brand-600)">${O}%</span>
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
                ${i.map(L=>{const l=R(L),n=ae(l,I);return`
                    <tr>
                      <td><strong>${Ba(L)}</strong></td>
                      <td>${qe(L)}</td>
                      <td>${n.total}</td>
                      <td style="color:var(--green-500);font-weight:600">${n.completed}</td>
                      <td>${n.pending+n.inProgress}</td>
                      <td>
                        <div style="display:flex;align-items:center;gap:8px">
                          <div style="flex:1;height:6px;background:var(--border-sm);border-radius:4px;overflow:hidden">
                            <div style="height:100%;background:var(--brand-600);width:${n.percent}%"></div>
                          </div>
                          <span style="font-size:12px;font-weight:600">${n.percent}%</span>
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
              <div style="font-size:22px;font-weight:700">${m.Urgent}</div>
            </div>
            <div class="kpi-box pri-high" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--amber-600)">High</div>
              <div style="font-size:22px;font-weight:700">${m.High}</div>
            </div>
            <div class="kpi-box pri-medium" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--blue-600)">Medium</div>
              <div style="font-size:22px;font-weight:700">${m.Medium}</div>
            </div>
            <div class="kpi-box pri-low" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--green-600)">Low</div>
              <div style="font-size:22px;font-weight:700">${m.Low}</div>
            </div>
          </div>
        </div>

      </div>
    `}function pt(){const i=document.getElementById("btnViewDaily"),u=document.getElementById("btnViewWeekly"),C=document.getElementById("btnViewReport");i&&(i.onclick=()=>{r.viewMode="daily",oe()}),u&&(u.onclick=()=>{r.viewMode="weekly",oe()}),C&&(C.onclick=()=>{r.viewMode="report",oe()});const I=document.getElementById("btnPrevDay"),w=document.getElementById("btnNextDay"),z=document.getElementById("btnJumpToday"),H=document.getElementById("hiddenDateInput"),_=document.getElementById("datePickerBadge");I&&(I.onclick=()=>{r.selectedDate=Kt(r.selectedDate,-1),oe()}),w&&(w.onclick=()=>{r.selectedDate=Kt(r.selectedDate,1),oe()}),z&&(z.onclick=()=>{r.selectedDate=He(),oe()}),_&&H&&(_.onclick=()=>{try{typeof H.showPicker=="function"?H.showPicker():H.focus()}catch{H.focus()}},H.onchange=P=>{P.target.value&&(r.selectedDate=P.target.value,oe())});const F=document.getElementById("admTeamSelect");F&&(F.onchange=P=>{r.selectedPersonnelId=P.target.value,oe()});const j=document.getElementById("btnOpenAddTaskModal");j&&(j.onclick=()=>{if(!p&&r.selectedDate<He()){$("Cannot add tasks on previous dates. Please select Today or a future date to schedule a new task.",!0);return}Ee()});const g=document.getElementById("btnOpenRecentModal");g&&(g.onclick=()=>{Ke()});const O=document.getElementById("btnPlannerActionsMenu"),m=document.getElementById("plannerActionsDropdown");O&&m&&(O.onclick=P=>{P.stopPropagation(),m.classList.toggle("hidden")},document.addEventListener("click",P=>{!m.contains(P.target)&&P.target!==O&&m.classList.add("hidden")}));const L=document.getElementById("btnActionImport");L&&(L.onclick=()=>{m?.classList.add("hidden"),be()});const l=document.getElementById("btnActionExportPng");l&&(l.onclick=()=>{m?.classList.add("hidden"),mt()});const n=document.getElementById("btnActionExportPdf");n&&(n.onclick=()=>{m?.classList.add("hidden"),st()});const t=document.getElementById("btnActionAdminReport");t&&(t.onclick=()=>{m?.classList.add("hidden"),lt()});const c=document.getElementById("btnActionBackup");c&&(c.onclick=()=>{m?.classList.add("hidden"),x()});const h=document.getElementById("btnActionSettings");h&&(h.onclick=()=>{m?.classList.add("hidden"),T()})}function It(i){if(r.viewMode==="daily"){document.querySelectorAll(".filter-pill").forEach(n=>{n.onclick=()=>{r.filterStatus=n.dataset.f,oe()}});const u=document.getElementById("plannerTaskSearchInp");u&&(u.oninput=n=>{const t=n.target.value;r.searchQuery=t;const c=n.target.selectionStart;oe();const h=document.getElementById("plannerTaskSearchInp");if(h&&(h.focus(),c!==null))try{h.setSelectionRange(c,c)}catch{}});const C=document.getElementById("btnClearSearch");C&&(C.onclick=()=>{r.searchQuery="",oe()});const I=document.getElementById("btnFocusAddTask");I&&(I.onclick=()=>{Ee(null,r.selectedDate)});const w=document.getElementById("btnEmptyStateAddTask");w&&(w.onclick=()=>{Ee(null,r.selectedDate)});const z=document.getElementById("quickAddTitleInp"),H=document.getElementById("quickAddCompletionDate"),_=document.getElementById("quickAddPriority"),F=document.getElementById("quickAddCategory"),j=document.getElementById("btnQuickAddSubmit"),g=async()=>{const n=He();if(!p&&r.selectedDate<n){$("Cannot add tasks on previous dates. You can only view, edit, or mark existing tasks complete.",!0);return}const t=(z?.value||"").trim();if(!t){$("Please enter a task title",!0),z?.focus();return}const c=(H?.value||"").trim()||r.selectedDate;if(!p&&c<n){$("Cannot set completion date on a previous date.",!0);return}try{const h={title:t,assignedDate:r.selectedDate,assignedDateStr:r.selectedDate,dateStr:c,completionDate:c,completionDateStr:c,dueDate:c,priority:_?.value||A.defaultPriority,category:F?.value&&!["general","#general"].includes(F.value.toLowerCase())?F.value:"",status:"Pending"};if(f){const E=document.getElementById("quickAddAssignee")?.value;E==="all"?(h.assignAll=!0,h.personnelId="all"):E==="me"||!E?h.personnelId=null:E?h.personnelId=E:r.selectedPersonnelId!=="all"&&(h.personnelId=r.selectedPersonnelId)}const P=await we("/tasks",h);r.tasks.unshift(P),$("Task added to today's focus! ✨"),z&&(z.value="",z.focus()),oe()}catch(h){$(h.message,!0)}};j&&(j.onclick=g),z&&(z.onkeydown=n=>{n.key==="Enter"&&g()}),document.querySelectorAll('[data-action="toggle-emp-group"]').forEach(n=>{n.onclick=()=>{const t=n.dataset.empKey;r.collapsedEmployees[t]=!r.collapsedEmployees[t],oe()}});const O=document.getElementById("btnToggleEmpGrouping");O&&(O.onclick=()=>{r.groupByEmployee=!r.groupByEmployee,oe()});const m=document.getElementById("btnExpandAllEmp");m&&(m.onclick=()=>{r.collapsedEmployees={},oe()});const L=document.getElementById("btnCollapseAllEmp");L&&(L.onclick=()=>{document.querySelectorAll(".ci360-emp-group-card").forEach(n=>{const t=n.dataset.empKey;t&&(r.collapsedEmployees[t]=!0)}),oe()});const l=document.getElementById("btnEmptyStateImport");l&&(l.onclick=()=>be())}if(r.viewMode==="weekly"){const u=document.getElementById("btnPrevWeek"),C=document.getElementById("btnNextWeek"),I=document.getElementById("btnThisWeek");u&&(u.onclick=()=>{r.selectedDate=Kt(r.selectedDate,-7),oe()}),C&&(C.onclick=()=>{r.selectedDate=Kt(r.selectedDate,7),oe()}),I&&(I.onclick=()=>{r.selectedDate=He(),oe()}),document.querySelectorAll(".day-col-header").forEach(w=>{w.onclick=()=>{r.selectedDate=w.dataset.date,r.viewMode="daily",oe()}}),document.querySelectorAll('[data-action="add-day"]').forEach(w=>{w.onclick=()=>{Ee(null,w.dataset.date)}})}if(r.viewMode==="report"){const u=document.getElementById("selectWeeklyReportEmployee");u&&(u.onchange=w=>{r.reportPersonnelId=w.target.value,oe()});const C=document.getElementById("btnDownloadWeeklyPdf");C&&(C.onclick=()=>st({personnelId:r.reportPersonnelId||"all"}));const I=document.getElementById("btnOpenAdminReportModal");I&&(I.onclick=()=>lt())}o.querySelectorAll('[data-action="toggle"]').forEach(u=>{u.onclick=async C=>{C.stopPropagation();const I=u.dataset.id;await Je(I)}}),o.querySelectorAll('[data-action="edit"]').forEach(u=>{u.onclick=C=>{C.stopPropagation();const I=u.dataset.id,w=r.tasks.find(z=>z._id===I);w&&Ee(w)}}),o.querySelectorAll('[data-action="delete"]').forEach(u=>{u.onclick=async C=>{C.stopPropagation();const I=u.dataset.id;await vt(I)}}),o.querySelectorAll(".btn-preview-task-att").forEach(u=>{u.onclick=C=>{C.stopPropagation();const I=u.dataset.url,w=u.dataset.name;I&&Ta({url:I,name:w})}}),o.querySelectorAll(".btn-view-task-atts").forEach(u=>{u.onclick=C=>{C.stopPropagation();const I=u.dataset.id,w=r.tasks.find(z=>z._id===I);w&&Ee(w)}})}async function Je(i){const u=r.tasks.find(I=>I._id===i);if(!u)return;const C=u.status!=="Completed";try{const I=await tt(`/tasks/${i}/toggle`,{}),w=r.tasks.findIndex(z=>z._id===i);w!==-1&&(r.tasks[w]=I),C?(A.soundEnabled&&ja(),$("Task marked as completed! 🎉")):$("Task reopened as pending."),oe()}catch(I){$(I.message,!0)}}async function vt(i){const u=r.tasks.find(C=>C._id===i);if(u&&confirm(`Are you sure you want to remove "${u.title}" from your planner?
(It will be safely retained in the database archive.)`))try{await at(`/tasks/${i}`),r.tasks=r.tasks.filter(C=>C._id!==i),$("Task removed from planner (safely stored in database archive)"),oe()}catch(C){$(C.message,!0)}}function Ee(i=null,u=null){const C=!!i,I=He(),w=i?i.assignedDateStr||(i.assignedDate?new Date(i.assignedDate).toISOString().slice(0,10):"")||i.dateStr||(i.createdAt?new Date(i.createdAt).toISOString().slice(0,10):r.selectedDate):u&&u>=I?u:r.selectedDate>=I?r.selectedDate:I;i?i.completionDateStr||i.dueDate&&new Date(i.dueDate).toISOString().slice(0,10):u&&u>=I||r.selectedDate>=I&&r.selectedDate;const z=`
      <div class="ci360-planner-modal">
        <div class="ci360-modal-header">
          <h3>${C?"Edit Task":"Add New Task"}</h3>
          <button type="button" class="ci360-modal-close" id="btnModalClose">×</button>
        </div>

        <form id="taskForm" class="ci360-modal-form">
          <!-- Title -->
          <div class="form-group">
            <label for="taskTitle" class="required">Task Title</label>
            <input type="text" id="taskTitle" class="input" placeholder="e.g. Prepare client deck for review" value="${y(i?.title||"")}" required autofocus>
          </div>

          <!-- Description -->
          <div class="form-group">
            <label for="taskDesc">Description / Notes</label>
            <textarea id="taskDesc" class="input" rows="3" placeholder="Key deliverables, context, or checklist details...">${y(i?.description||"")}</textarea>
          </div>

          <!-- Date Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskDate">Assigned Date</label>
              <input type="date" id="taskDate" class="input" value="${w}" ${C||p?"":`min="${I}"`}>
            </div>
            <div class="form-group flex-1">
              <label for="taskCompletionDate">Completion Date</label>
              <input type="date" id="taskCompletionDate" class="input" value="${i?.completionDateStr||(i?.dueDate?new Date(i.dueDate).toISOString().slice(0,10):"")}" ${C||p?"":`min="${I}"`} placeholder="Defaults to that day">
              <small style="color:var(--text-3);font-size:11px;">If left blank, will default to that day (${w})</small>
            </div>
          </div>

          <!-- Priority, Status, Category Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskPriority">Priority</label>
              <select id="taskPriority" class="input">
                <option value="Low" ${i?.priority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${!i&&A.defaultPriority==="Medium"||i?.priority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${!i&&A.defaultPriority==="High"||i?.priority==="High"?"selected":""}>High</option>
                <option value="Urgent" ${i?.priority==="Urgent"?"selected":""}>Urgent</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="taskStatus">Status</label>
              <select id="taskStatus" class="input">
                <option value="Pending" ${i?.status==="Pending"||i?.status==="Todo"||!i?"selected":""}>Pending</option>
                <option value="In Progress" ${i?.status==="In Progress"?"selected":""}>In Progress</option>
                <option value="Completed" ${i?.status==="Completed"?"selected":""}>Completed</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="taskClientName">Client Name</label>
              <input type="text" id="taskClientName" class="input" list="clientOptions" placeholder="Enter or select client name..." value="${y(i?.clientName||(i?.category&&i.category!=="General"?i.category:""))}">
              <datalist id="clientOptions">
                ${(r.clientList||[]).map(B=>`<option value="${y(B.name)}">`).join("")}
                <option value="Internal CI">
              </datalist>
            </div>
          </div>

          <!-- Superadmin Assign To -->
          ${f?`
            <div class="form-group">
              <label for="taskAssignee">Primary Assignee / Owner</label>
              <select id="taskAssignee" class="input">
                <option value="me" ${!i||!i?.personnelId&&!i?.assignAll?"selected":""}>Myself (Admin)</option>
                <option value="all" ${i?.assignAll?"selected":""}>Assign to All Active Team Members</option>
                ${r.personnelList.map(B=>{const te=i?.personnelId?._id===B._id||i?.personnelId===B._id;return`<option value="${B._id}" ${te?"selected":""}>👤 ${y(B.name)} (${y(B.department||B.role||"Member")})</option>`}).join("")}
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
              ${r.personnelList.map(B=>`
                <option value="${B._id}">+ 👤 ${y(B.name)} (${y(B.department||B.role||"Member")})</option>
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
              ${C?`
                <button type="button" class="btn danger small" id="btnModalDeleteTask" style="padding:6px 12px;background:#ef4444;color:#fff;border-radius:var(--r-sm);border:none;cursor:pointer;font-weight:700;font-size:12px;">🗑️ Delete Task</button>
              `:""}
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="ci360-btn-secondary" id="btnCancelModal">Cancel</button>
              <button type="submit" class="ci360-btn-primary" id="btnSaveTask">
                ${C?"Save Changes":"Create Task"}
              </button>
            </div>
          </div>
        </form>
      </div>
    `,H=Lt(z),_=H.querySelector("#taskForm"),F=H.querySelector("#btnModalClose"),j=H.querySelector("#btnCancelModal"),g=H.querySelector("#btnModalDeleteTask"),O=()=>H.remove();F&&(F.onclick=O),j&&(j.onclick=O),g&&i&&(g.onclick=async()=>{O(),await vt(i._id)});let m=[];i&&Array.isArray(i.coOwners)&&(m=i.coOwners.map(B=>({personnelId:B.personnelId?._id||B.personnelId||null,userId:B.userId?._id||B.userId||null,name:B.name||B.personnelId?.name||"",role:B.role||B.personnelId?.role||"",department:B.department||B.personnelId?.department||""})).filter(B=>B.personnelId||B.name));const L=H.querySelector("#coOwnersSelectedContainer"),l=H.querySelector("#taskCoOwnerSelect"),n=H.querySelector("#taskCoOwnerSearchInput"),t=H.querySelector("#taskCoOwnerClearBtn"),c=H.querySelector("#taskCoOwnerDropdownResults"),h=H.querySelector("#coOwnersCountBadge"),P=()=>{h&&(m.length>0?(h.textContent=String(m.length),h.style.display="inline-block"):h.style.display="none")},E=B=>{if(!B||!B._id)return;m.some(K=>String(K.personnelId)===String(B._id))||(m.push({personnelId:B._id,name:B.name,role:B.role||"",department:B.department||""}),Y()),n&&(n.value="",t&&(t.style.display="none"),W(""),n.focus())},Y=()=>{if(L){if(P(),m.length===0){L.innerHTML='<span style="font-size:11.5px;color:var(--text-4);font-style:italic;">No co-owners added yet</span>';return}L.innerHTML=m.map((B,te)=>`
        <span class="co-owner-chip" style="display:inline-flex;align-items:center;gap:6px;background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);border-radius:16px;padding:3px 10px;font-size:12px;font-weight:600;">
          👤 ${y(B.name)}
          <button type="button" class="btn-remove-co" data-idx="${te}" style="background:transparent;border:none;color:var(--accent);cursor:pointer;font-size:14px;line-height:1;padding:0;margin-left:2px;font-weight:bold;" title="Remove co-owner">×</button>
        </span>
      `).join(""),L.querySelectorAll(".btn-remove-co").forEach(B=>{B.onclick=()=>{const te=parseInt(B.dataset.idx,10);m.splice(te,1),Y(),c&&c.style.display!=="none"&&W(n?n.value:"")}})}},W=(B="")=>{if(!c)return;const te=(B||"").toLowerCase().trim(),K=Array.isArray(r.personnelList)?r.personnelList:[],ne=K.filter(X=>{if(!te)return!0;const re=(X.name||"").toLowerCase(),me=(X.department||"").toLowerCase(),ke=(X.role||"").toLowerCase(),ee=(X.email||"").toLowerCase();return re.includes(te)||me.includes(te)||ke.includes(te)||ee.includes(te)});if(ne.length===0){c.innerHTML=`
          <div style="padding:14px 16px;font-size:12px;color:var(--text-3);text-align:center;">
            🔍 No team members found matching "<strong>${y(te)}</strong>"
          </div>
        `,c.style.display="block";return}c.innerHTML=ne.map(X=>{const re=m.some(ke=>String(ke.personnelId)===String(X._id)),me=(X.name||"U").charAt(0).toUpperCase();return`
          <div class="co-owner-result-item ${re?"already-added":""}" data-id="${X._id}">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <span style="width:26px;height:26px;border-radius:50%;background:rgba(0,112,243,0.12);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;">
                ${me}
              </span>
              <div style="min-width:0;flex:1;">
                <div style="font-weight:600;font-size:12.5px;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  ${y(X.name)}
                </div>
                <div style="font-size:11px;color:var(--text-3);">
                  ${y(X.department||X.role||"Member")}
                </div>
              </div>
            </div>
            <div style="flex-shrink:0;">
              ${re?`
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
        `}).join(""),c.querySelectorAll(".co-owner-result-item:not(.already-added)").forEach(X=>{X.onclick=re=>{re.stopPropagation();const me=X.dataset.id,ke=K.find(ee=>String(ee._id)===String(me));ke&&E(ke)}}),c.style.display="block"};Y(),n&&(n.onfocus=()=>{W(n.value)},n.oninput=B=>{const te=B.target.value;t&&(t.style.display=te?"block":"none"),W(te)},n.onkeydown=B=>{if(B.key==="Escape")c&&(c.style.display="none");else if(B.key==="Enter"){B.preventDefault();const te=Array.isArray(r.personnelList)?r.personnelList:[],K=(n.value||"").toLowerCase().trim(),ne=te.find(X=>m.some(me=>String(me.personnelId)===String(X._id))?!1:K?(X.name||"").toLowerCase().includes(K)||(X.department||"").toLowerCase().includes(K):!0);ne&&E(ne)}}),t&&(t.onclick=B=>{B.stopPropagation(),n&&(n.value="",n.focus()),t.style.display="none",W("")});const N=B=>{const te=H.querySelector(".co-owner-search-box-wrap");te&&!te.contains(B.target)&&c&&(c.style.display="none")};H.addEventListener("click",N),l&&(l.onchange=()=>{const B=l.value;if(!B)return;const te=r.personnelList.find(K=>String(K._id)===String(B));te&&E(te),l.value=""}),Pa("task-attachments-uploader",{existing:Array.isArray(i?.attachments)?i.attachments:[]});const M=async B=>{const te=B.clipboardData?.items;if(!te||!te.length)return;const K=[];for(let ne=0;ne<te.length;ne++)if(te[ne].type&&te[ne].type.startsWith("image/")){const X=te[ne].getAsFile();if(X){const re=X.type.split("/")[1]||"png",ke=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),ee=new File([X],`screenshot-${ke}.${re}`,{type:X.type});K.push(ee)}}if(K.length>0){B.preventDefault(),$(`Pasting ${K.length} screenshot(s)... 📸`);for(const ne of K)try{const X=await La(ne);if(X){const re=ma("task-attachments-uploader");za("task-attachments-uploader",[...re,X]),$("Screenshot attached successfully! 📸")}}catch(X){$("Failed to paste screenshot: "+(X.message||"Error"),!0)}}};H.addEventListener("paste",M),_.onsubmit=async B=>{B.preventDefault();const te=H.querySelector("#taskTitle").value.trim(),K=H.querySelector("#taskDesc").value.trim(),ne=H.querySelector("#taskDate").value||w,re=H.querySelector("#taskCompletionDate")?.value?.trim()||ne||r.selectedDate,me=H.querySelector("#taskPriority").value,ke=H.querySelector("#taskStatus").value,ee=(H.querySelector("#taskClientName")?.value||H.querySelector("#taskCategory")?.value||"").trim(),Ie=ee||"",ze=ma("task-attachments-uploader");if(!te){$("Task title is required",!0);return}if(!C&&!p&&(re<I||ne<I)){$("Cannot add tasks on previous dates. New tasks can only be scheduled for today or future dates.",!0);return}const ce={title:te,description:K,assignedDate:ne,assignedDateStr:ne,dateStr:re,completionDate:re,completionDateStr:re,dueDate:re,startTime:"",dueTime:"",priority:me,status:ke,category:Ie,clientName:ee,attachments:ze,coOwners:m};if(f){const de=H.querySelector("#taskAssignee")?.value;de==="all"?(ce.assignAll=!0,ce.personnelId="all"):!de||de==="me"||de==="myself"||de==="self"?ce.personnelId=null:de&&(ce.personnelId=de)}else ce.personnelId=null;const fe=H.querySelector("#btnSaveTask");fe.disabled=!0,fe.textContent="Saving...";try{if(C){const de=await Jt(`/tasks/${i._id}`,ce),Ae=r.tasks.findIndex(Re=>Re._id===i._id);Ae!==-1&&(r.tasks[Ae]=de),$("Task updated successfully! ✍️")}else{const de=await we("/tasks",ce);Array.isArray(de.tasks)?de.tasks.forEach(Ae=>r.tasks.unshift(Ae)):r.tasks.unshift(de),$("Task created successfully! ✨")}O(),oe()}catch(de){$(de.message,!0),fe.disabled=!1,fe.textContent=C?"Save Changes":"Create Task"}}}async function Ke(){let i=[],u="all",C="";const w=Lt(`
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
    `),z=w.querySelector("#btnRecentModalClose");z&&(z.onclick=()=>w.remove());const H=w.querySelector("#recentTasksListContainer"),_=w.querySelector("#recentTaskSearch");try{const j=await Be("/tasks/recent");i=Array.isArray(j)?j:r.tasks||[]}catch(j){console.warn("Fallback to local state tasks for recent:",j),i=[...r.tasks||[]].sort((g,O)=>new Date(O.updatedAt||O.createdAt||0)-new Date(g.updatedAt||g.createdAt||0))}const F=()=>{if(!H)return;let j=[...i];if(u==="completed"?(j=j.filter(g=>g.status==="Completed"||g.completedAt),j.sort((g,O)=>new Date(O.completedAt||O.updatedAt||0)-new Date(g.completedAt||g.updatedAt||0))):u==="changed"?(j=j.filter(g=>g.rescheduledFrom||g.dateChangeCount&&g.dateChangeCount>0||g.updatedAt&&g.createdAt&&new Date(g.updatedAt).getTime()-new Date(g.createdAt).getTime()>1e4),j.sort((g,O)=>new Date(O.updatedAt||0)-new Date(g.updatedAt||0))):u==="added"&&j.sort((g,O)=>new Date(O.createdAt||0)-new Date(g.createdAt||0)),C){const g=C.toLowerCase();j=j.filter(O=>O.title&&O.title.toLowerCase().includes(g)||O.description&&O.description.toLowerCase().includes(g)||O.clientName&&O.clientName.toLowerCase().includes(g)||O.personnelId?.name&&O.personnelId.name.toLowerCase().includes(g)||O.createdBy?.name&&O.createdBy.name.toLowerCase().includes(g))}if(!j.length){H.innerHTML=`
          <div style="text-align:center;padding:48px 20px;color:var(--text-4);">
            <div style="font-size:32px;margin-bottom:8px;">🔍</div>
            <div style="font-size:14px;font-weight:600;color:var(--text-2);">No matching recent tasks found</div>
            <div style="font-size:12px;margin-top:4px;">Try selecting another filter or adjusting your search term.</div>
          </div>
        `;return}H.innerHTML=j.map(g=>{const O=g.status==="Completed",m=qe(g.assignedDateStr||g.assignedDate||(g.createdAt?new Date(g.createdAt).toISOString().slice(0,10):"")),L=qe(g.completionDateStr||g.completionDate||g.dueDate||""),l=g.updatedAt?new Date(g.updatedAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";g.createdAt&&new Date(g.createdAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});const n=g.createdBy?.name||(typeof g.createdBy=="string"?g.createdBy:""),t=g.personnelId?.name||g.userId?.name||"",c=Array.isArray(g.attachments)&&g.attachments.length>0;return`
          <div class="recent-task-row">
            <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
              <span class="status-dot" style="width:10px;height:10px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${O?"#10b981":g.status==="In Progress"?"#3b82f6":"#f59e0b"};box-shadow:0 0 6px ${O?"rgba(16,185,129,0.5)":g.status==="In Progress"?"rgba(59,130,246,0.5)":"rgba(245,158,11,0.5)"};"></span>
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <span style="font-size:13.5px;font-weight:700;color:var(--text-1);${O?"text-decoration:line-through;color:var(--text-3);":""}">${y(g.title)}</span>
                  <span class="ci360-badge priority-${(g.priority||"medium").toLowerCase()}" style="font-size:10px;padding:2px 6px;">${y(g.priority||"Medium")}</span>
                  <span class="ci360-badge" style="font-size:10px;padding:2px 6px;background:${O?"rgba(16,185,129,0.1)":"rgba(59,130,246,0.1)"};color:${O?"#10b981":"#3b82f6"};">${O?"Completed":y(g.status)||"Pending"}</span>
                  ${g.clientName?`<span class="ci360-badge" style="background:rgba(16,185,129,0.1);color:#10b981;font-size:10px;padding:2px 6px;">🏢 ${y(g.clientName)}</span>`:""}
                  ${c?`<span class="ci360-badge" style="background:rgba(59,130,246,0.12);color:#2563eb;font-size:10px;padding:2px 6px;">📎 ${g.attachments.length} file(s)</span>`:""}
                </div>

                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--text-3);">
                  ${g.rescheduledFrom?`
                    <span style="color:#d97706;font-weight:600;">🔄 Rescheduled: ${qe(g.rescheduledFrom)} ➔ ${L}</span>
                  `:`
                    <span>📅 Due: ${L||m}</span>
                  `}
                  ${n?`<span>✍️ By: <strong>${y(n)}</strong></span>`:""}
                  ${t?`<span>👤 Assigned: <strong>${y(t)}</strong></span>`:""}
                  ${l?`<span style="color:var(--text-4);">🕒 Updated ${l}</span>`:""}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <button type="button" class="btn secondary small btn-open-recent-task" data-id="${g._id}" style="padding:5px 12px;font-size:11.5px;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                <span>✏️ Edit</span>
              </button>
            </div>
          </div>
        `}).join(""),H.querySelectorAll(".btn-open-recent-task").forEach(g=>{g.onclick=()=>{const O=g.dataset.id,m=i.find(L=>String(L._id)===String(O))||r.tasks.find(L=>String(L._id)===String(O));m&&(w.remove(),Ee(m))}})};F(),w.querySelectorAll(".recent-tab-btn").forEach(j=>{j.onclick=()=>{w.querySelectorAll(".recent-tab-btn").forEach(g=>g.classList.remove("active")),j.classList.add("active"),u=j.dataset.tab,F()}}),_&&(_.oninput=j=>{C=j.target.value.trim(),F()})}function be(){let i=[];const u=`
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
              <input type="date" id="importTargetDate" class="input" value="${!p&&r.selectedDate<He()?He():r.selectedDate}" ${p?"":`min="${He()}"`}>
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
    `,C=Lt(u),I=()=>C.remove();C.querySelector("#btnImportClose").onclick=I,C.querySelector("#btnCancelImport").onclick=I;const w=C.querySelector("#importTextarea"),z=C.querySelector("#importFileInput"),H=C.querySelector("#importDropzone"),_=C.querySelector("#previewListArea"),F=C.querySelector("#previewCountLabel"),j=C.querySelector("#btnConfirmImport"),g=C.querySelector("#importFileInfo");function O(L){if(!L)return[];const l=L.split(/\r?\n/),n=[];for(let t of l)t=t.trim(),t&&(t=t.replace(/^-\s*\[\s*[xX ]?\s*\]\s*/,""),t=t.replace(/^[-*•]\s+/,""),t=t.replace(/^\d+[\.\)]\s+/,""),t=t.trim(),t&&n.push(t));return n}function m(){const L=w.value,l=O(L),n=C.querySelector("#importTargetDate").value,t=R(n),c=new Set(t.map(h=>(h.title||"").trim().toLowerCase()));i=[];for(const h of l){const P=c.has(h.toLowerCase());i.push({title:h,isDuplicate:P})}if(F.textContent=`Preview (${i.length} ${i.length===1?"task":"tasks"} found)`,j.disabled=i.length===0,j.textContent=`Import ${i.length} ${i.length===1?"Task":"Tasks"}`,i.length===0){_.innerHTML='<div style="padding:16px;text-align:center;color:var(--text-4);font-size:12px">No tasks found. Paste text above to preview.</div>';return}_.innerHTML=i.map((h,P)=>`
        <div class="preview-item ${h.isDuplicate?"is-duplicate":""}">
          <span class="preview-index">${P+1}.</span>
          <span class="preview-title">${y(h.title)}</span>
          ${h.isDuplicate?'<span class="badge overdue-badge" style="font-size:10px">Already on this date</span>':""}
        </div>
      `).join("")}w.oninput=m,H.onclick=()=>z.click(),z.onchange=L=>{const l=L.target.files[0];if(!l)return;g.textContent=`File selected: ${l.name} (${Math.round(l.size/1024)} KB)`;const n=new FileReader;n.onload=t=>{w.value=t.target.result,m()},n.readAsText(l)},H.ondragover=L=>{L.preventDefault(),H.classList.add("dragover")},H.ondragleave=()=>H.classList.remove("dragover"),H.ondrop=L=>{L.preventDefault(),H.classList.remove("dragover");const l=L.dataTransfer.files[0];if(l&&(l.type==="text/plain"||l.name.endsWith(".txt"))){g.textContent=`File dropped: ${l.name}`;const n=new FileReader;n.onload=t=>{w.value=t.target.result,m()},n.readAsText(l)}else $("Please drop a valid .txt plain-text file",!0)},j.onclick=async()=>{if(i.length===0)return;j.disabled=!0,j.textContent="Importing...";const L=C.querySelector("#importTargetDate").value;if(!p&&L<He()){$("Cannot import tasks for previous dates. Target date must be today or later.",!0),j.disabled=!1,j.textContent=`Import ${i.length} ${i.length===1?"Task":"Tasks"}`;return}const l=C.querySelector("#importPriority").value,n=C.querySelector("#importCategory").value.trim()||"General",t={date:L,tasks:i.map(c=>({title:c.title,priority:l,category:n,status:"Pending"}))};f&&r.selectedPersonnelId!=="all"&&(t.personnelId=r.selectedPersonnelId);try{const c=await we("/tasks/bulk-import",t);Array.isArray(c.tasks)&&c.tasks.forEach(h=>r.tasks.unshift(h)),$(`Imported ${c.importedCount} tasks successfully! (${c.skippedCount} skipped duplicates)`),I(),r.selectedDate=L,oe()}catch(c){$(c.message,!0),j.disabled=!1,j.textContent="Retry Import"}}}async function mt(){const i=R(r.selectedDate),u=ae(i,He()),C=_t(r.selectedDate),I=2,w=800,z=160,H=90,_=74,F=70,j=Math.max(120,i.length*_),g=z+H+j+F,O=document.createElement("canvas");O.width=w*I,O.height=g*I;const m=O.getContext("2d");m.scale(I,I);const L=document.documentElement.getAttribute("data-theme")==="dark",l=L?"#020713":"#F0F6FF",n=L?"#081226":"#FFFFFF",t=L?"rgba(56, 189, 248, 0.16)":"#E2E8F0",c=L?"#F8FAFC":"#0F172A",h=L?"#8EA4C8":"#475569",P="#0070F3",E="#10B981",Y="#F59E0B";m.fillStyle=l,m.fillRect(0,0,w,g),m.fillStyle=n,ye(m,24,20,w-48,z-30,16),m.fill(),m.strokeStyle=t,m.lineWidth=1,m.stroke(),m.fillStyle=P,m.font="bold 12px Inter, sans-serif",m.fillText("CI360 INTELLIGENCE SUITE · DAILY PLANNER",44,52),m.fillStyle=c,m.font='bold 22px "Plus Jakarta Sans", Inter, sans-serif',m.fillText(C,44,86),m.fillStyle=h,m.font="13px Inter, sans-serif",m.fillText(`Planned focus list · ${u.completed} of ${u.total} tasks completed (${u.percent}%)`,44,114);const W=z+6;m.fillStyle=n,ye(m,24,W,w-48,H-16,12),m.fill(),m.stroke();const N=[{label:"TOTAL TASKS",val:String(u.total),color:c},{label:"COMPLETED",val:String(u.completed),color:E},{label:"IN PROGRESS",val:String(u.inProgress),color:Y},{label:"PENDING",val:String(u.pending),color:h},{label:"PROGRESS",val:`${u.percent}%`,color:P}],M=(w-48)/N.length;N.forEach((K,ne)=>{const X=24+ne*M+20;m.fillStyle=K.color,m.font="bold 20px Inter, sans-serif",m.fillText(K.val,X,W+36),m.fillStyle=h,m.font="10px Inter, sans-serif",m.fillText(K.label,X,W+54)});const B=W+H;m.fillStyle=n,ye(m,24,B,w-48,j+10,16),m.fill(),m.stroke(),i.length===0?(m.fillStyle=h,m.font="14px Inter, sans-serif",m.textAlign="center",m.fillText("No scheduled tasks recorded for this date.",w/2,B+60),m.textAlign="left"):i.forEach((K,ne)=>{const X=B+16+ne*_,re=K.status==="Completed";m.beginPath(),m.arc(48,X+14,10,0,Math.PI*2),re?(m.fillStyle=E,m.fill(),m.strokeStyle="#FFFFFF",m.lineWidth=2,m.beginPath(),m.moveTo(44,X+14),m.lineTo(47,X+17),m.lineTo(52,X+11),m.stroke()):(m.strokeStyle=t,m.lineWidth=2,m.stroke()),m.fillStyle=re?h:c,m.font=`${re?"normal":"500"} 14px Inter, sans-serif`;const me=K.title.length>55?K.title.slice(0,52)+"...":K.title;if(m.fillText(me,70,X+18),re){const Ae=m.measureText(me);m.strokeStyle=h,m.lineWidth=1.2,m.beginPath(),m.moveTo(70,X+14),m.lineTo(70+Ae.width,X+14),m.stroke()}const ke=K.priority||"Medium";let ee="#E2E8F0",Ie="#334155";ke==="Urgent"?(ee="#FEE2E2",Ie="#DC2626"):ke==="High"?(ee="#FEF3C7",Ie="#D97706"):ke==="Low"&&(ee="#ECFDF5",Ie="#059669"),m.fillStyle=ee,ye(m,w-150,X+4,60,20,10),m.fill(),m.fillStyle=Ie,m.font="bold 10px Inter, sans-serif",m.fillText(ke,w-138,X+18);const ze=dt(K,"Member"),ce=K.completionDateStr||K.dateStr||"",fe=[];ze&&fe.push(`✍️ Added by: ${ze}`),ce&&fe.push(`📅 Due: ${qe(ce)}`),K.dueTime&&fe.push(`🕒 ${K.dueTime}`),K.category&&K.category!=="General"&&fe.push(`#${K.category}`);const de=fe.join("   ·   ");m.fillStyle=h,m.font="11px Inter, sans-serif",m.fillText(de,70,X+36),ne<i.length-1&&(m.strokeStyle=t,m.lineWidth=.6,m.beginPath(),m.moveTo(40,X+54),m.lineTo(w-40,X+54),m.stroke())});const te=g-35;m.fillStyle=h,m.font="11px Inter, sans-serif",m.fillText(`Generated by CI360 Productivity Suite · Dayfolio Native Module · ${new Date().toLocaleDateString()}`,44,te);try{const K=O.toDataURL("image/png"),ne=document.createElement("a");ne.href=K,ne.download=`ci360-daily-planner-${r.selectedDate}.png`,document.body.appendChild(ne),ne.click(),ne.remove(),$("Daily Planner image exported! 🖼️")}catch(K){$("Failed to export image: "+K.message,!0)}}function ye(i,u,C,I,w,z){i.beginPath(),i.moveTo(u+z,C),i.lineTo(u+I-z,C),i.quadraticCurveTo(u+I,C,u+I,C+z),i.lineTo(u+I,C+w-z),i.quadraticCurveTo(u+I,C+w,u+I-z,C+w),i.lineTo(u+z,C+w),i.quadraticCurveTo(u,C+w,u,C+w-z),i.lineTo(u,C+z),i.quadraticCurveTo(u,C,u+z,C),i.closePath()}function st(i={}){const u=Bt(r.selectedDate,A.weekStartsOn),C=_t(u[0]),I=_t(u[6]),w=He();let z=r.tasks.filter(n=>{if(n.isDeleted===!0)return!1;const t=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):""),c=n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):"")||t;return i.scope==="today"?t===w||c===w:i.scope==="all"?!0:n.status==="In Progress"&&c&&t?u.some(h=>h>=c&&h<=t):u.includes(t)||u.includes(c)});i.personnelId&&i.personnelId!=="all"&&(z=z.filter(n=>{const t=String(n.personnelId?._id||n.personnelId||""),c=Array.isArray(n.coOwners)&&n.coOwners.some(h=>String(h.personnelId?._id||h.personnelId||h.userId?._id||h.userId||"")===String(i.personnelId));return t===String(i.personnelId)||c})),i.status&&i.status!=="all"&&(z=z.filter(n=>n.status===i.status));const H=z.length,_=z.filter(n=>n.status==="Completed").length,F=z.filter(n=>n.status==="In Progress").length,j=H>0?Math.round(_/H*100):0,g=window.open("","_blank");if(!g){$("Pop-up blocked. Please allow pop-ups to print the PDF report.",!0);return}const O=i.title||(i.isAdminReport?"CI360 Admin Detailed Executive Report":"Weekly Productivity Report"),m=i.scope==="today"?`Date: ${_t(w)}`:i.scope==="all"?"All Active & Historical Tasks":`${C} – ${I}`;let L="";if(i.personnelId&&i.personnelId!=="all"){const n=r.personnelList.find(t=>String(t._id)===String(i.personnelId));n&&(L=`👤 Employee: ${n.name} (${n.department||n.role||"Member"})`)}const l=`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${y(O)} — ${m}</title>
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
            <h1>${y(O)}</h1>
            <div class="period">
              ${m}
              ${L?`<span class="filter-tag" style="background:#dbeafe;color:#1e40af;font-weight:700;">${y(L)}</span>`:""}
              ${i.filterSummary?`<span class="filter-tag">${y(i.filterSummary)}</span>`:""}
            </div>
          </div>
          <div style="text-align:right" class="no-print">
            <button onclick="window.print()" style="padding:8px 16px;background:#0070F3;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;font-size:13px;box-shadow:0 2px 4px rgba(0,112,243,0.3);">🖨️ Print / Save as PDF</button>
          </div>
        </div>

        <div class="kpis">
          <div class="kpi">
            <div class="kpi-label">Total Tasks</div>
            <div class="kpi-num">${H}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Completed</div>
            <div class="kpi-num" style="color:#10b981">${_}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">In Progress</div>
            <div class="kpi-num" style="color:#f59e0b">${F}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Completion Rate</div>
            <div class="kpi-num" style="color:#0070F3">${j}%</div>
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
            ${z.length===0?`
              <tr><td colspan="7" style="text-align:center;padding:30px;color:#94a3b8;font-weight:600">No scheduled tasks match the selected criteria.</td></tr>
            `:z.map(n=>{const t=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):"—"),c=n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):""),h=n.status==="In Progress"&&c&&t&&c!==t?`${qe(c)} ➔ ${qe(t)}`:qe(t),P=n.jobId?.preferredPersonName||n.jobId?.assignments&&n.jobId.assignments[0]?.personId?.name||n.personnelId?.name||n.userId?.name||n.createdByName||"—",E=n.clientId?.name||n.jobId?.clientId?.name||n.clientId?.company||""||"—",Y=n.description?y(n.description):'<span style="color:#cbd5e1">—</span>',W=Array.isArray(n.coOwners)&&n.coOwners.length>0?n.coOwners.map(te=>te.name).filter(Boolean).join(", "):"",N=(n.priority||"medium").toLowerCase(),M=N==="urgent"?"badge-urgent":N==="high"?"badge-high":N==="low"?"badge-low":"badge-med",B=(n.status||"pending").toLowerCase().replace(/\s+/g,"-");return`
                <tr>
                  <td><strong>${h}</strong></td>
                  <td><span class="client-tag">${y(E)}</span></td>
                  <td>
                    <span class="owner-tag">${y(P)}</span>
                    ${W?`<span class="co-owner-sub">👥 Co: ${y(W)}</span>`:""}
                  </td>
                  <td><strong>${y(n.title)}</strong></td>
                  <td><div class="desc-text">${Y}</div></td>
                  <td><span class="badge ${M}">${y(n.priority||"Medium")}</span></td>
                  <td><span class="status-tag status-${B}">${y(n.status||"Pending")}</span></td>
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
    `;g.document.write(l),g.document.close(),$("Report generated for printing & PDF download! 📄")}function lt(){const i=He(),u=Bt(r.selectedDate,A.weekStartsOn),C=qe(u[0]),I=qe(u[6]),w=`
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
              <option value="week" selected>Current Week (${C} – ${I})</option>
              <option value="today">Today Only (${qe(i)})</option>
              <option value="all">All Available Tasks</option>
            </select>
          </div>

          <!-- Employee Filter -->
          <div class="form-group">
            <label for="admRepPersonnel">Filter by Employee / Person</label>
            <select id="admRepPersonnel" class="input">
              <option value="all" ${!r.reportPersonnelId||r.reportPersonnelId==="all"?"selected":""}>👥 All Team Members</option>
              ${r.personnelList.map(m=>`
                <option value="${m._id}" ${String(m._id)===String(r.reportPersonnelId)?"selected":""}>👤 ${y(m.name)} (${y(m.department||m.role||"Member")})</option>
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
    `,z=Lt(w),H=z.querySelector("#btnAdminRepClose"),_=z.querySelector("#btnAdminRepCancel"),F=z.querySelector("#btnAdminRepPdf"),j=z.querySelector("#btnAdminRepCsv"),g=()=>z.remove();H&&(H.onclick=g),_&&(_.onclick=g);const O=()=>{const m=z.querySelector("#admRepScope")?.value||"week",L=z.querySelector("#admRepPersonnel")?.value||"all",l=z.querySelector("#admRepStatus")?.value||"all";let n="";if(L!=="all"){const t=r.personnelList.find(c=>String(c._id)===String(L));t&&(n+=`Person: ${t.name} · `)}return l!=="all"&&(n+=`Status: ${l}`),{scope:m,personnelId:L,status:l,filterSummary:n.replace(/\s*·\s*$/,"")}};F&&(F.onclick=()=>{const m=O();g(),st({...m,isAdminReport:!0,title:"CI360 Admin Detailed Executive Task Report"})}),j&&(j.onclick=()=>{const m=O();g(),ft(m)})}function ft(i={}){const u=Bt(r.selectedDate,A.weekStartsOn),C=He();let I=r.tasks.filter(g=>{if(g.isDeleted===!0)return!1;const O=g.completionDateStr||g.dateStr||(g.dueDate?new Date(g.dueDate).toISOString().slice(0,10):""),m=g.assignedDateStr||(g.assignedDate?new Date(g.assignedDate).toISOString().slice(0,10):"")||O;return i.scope==="today"?O===C||m===C:i.scope==="all"?!0:g.status==="In Progress"&&m&&O?u.some(L=>L>=m&&L<=O):u.includes(O)||u.includes(m)});i.personnelId&&i.personnelId!=="all"&&(I=I.filter(g=>{const O=String(g.personnelId?._id||g.personnelId||""),m=Array.isArray(g.coOwners)&&g.coOwners.some(L=>String(L.personnelId?._id||L.personnelId||"")===String(i.personnelId));return O===String(i.personnelId)||m})),i.status&&i.status!=="all"&&(I=I.filter(g=>g.status===i.status));const w=["Date","Client Name","Job Owner","Primary Assignee","Co-Owners","Task Title","Description","Priority","Category","Status","Created By"],z=I.map(g=>{const O=g.completionDateStr||g.dateStr||(g.dueDate?new Date(g.dueDate).toISOString().slice(0,10):""),m=g.jobId?.preferredPersonName||g.jobId?.assignments&&g.jobId.assignments[0]?.personId?.name||g.personnelId?.name||g.userId?.name||g.createdByName||"",L=g.clientId?.name||g.jobId?.clientId?.name||g.clientId?.company||"",l=g.personnelId?.name||g.userId?.name||"",n=Array.isArray(g.coOwners)?g.coOwners.map(N=>N.name).filter(Boolean).join("; "):"",t=g.title||"",c=g.description||"",h=g.priority||"Medium",P=g.category||"General",E=g.status||"Pending",Y=g.createdByName||g.createdBy?.name||"",W=N=>`"${String(N||"").replace(/"/g,'""').replace(/\r?\n/g," ")}"`;return[W(O),W(L),W(m),W(l),W(n),W(t),W(c),W(h),W(P),W(E),W(Y)].join(",")}),H="\uFEFF"+[w.join(","),...z].join(`\r
`),_=new Blob([H],{type:"text/csv;charset=utf-8;"}),F=URL.createObjectURL(_),j=document.createElement("a");j.href=F,j.download=`ci360-admin-report-${C}.csv`,document.body.appendChild(j),j.click(),document.body.removeChild(j),URL.revokeObjectURL(F),$("Admin CSV report downloaded! 📊")}function x(){const u=Lt(`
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
    `),C=()=>u.remove();u.querySelector("#btnBackupClose").onclick=C;const I=u.querySelector("#btnDownloadBackupJson");I.onclick=async()=>{I.disabled=!0,I.textContent="Generating backup...";try{const j=await Be("/tasks/backup"),g=new Blob([JSON.stringify(j,null,2)],{type:"application/json"}),O=URL.createObjectURL(g),m=document.createElement("a");m.href=O,m.download=`ci360-planner-backup-${He()}.json`,document.body.appendChild(m),m.click(),m.remove(),$("Planner backup downloaded successfully! 💾")}catch(j){$("Backup export failed: "+j.message,!0)}finally{I.disabled=!1,I.textContent="Download JSON Backup"}};const w=u.querySelector("#restoreFileInput"),z=u.querySelector("#restorePreviewArea"),H=u.querySelector("#restoreCountText"),_=u.querySelector("#btnExecuteRestore");let F=null;w.onchange=j=>{const g=j.target.files[0];if(!g)return;const O=new FileReader;O.onload=m=>{try{const L=JSON.parse(m.target.result),l=Array.isArray(L.tasks)?L.tasks:Array.isArray(L)?L:null;if(!l||l.length===0){$("Invalid backup file: No tasks found",!0);return}F=l,z.style.display="block",H.textContent=`Valid backup: ${l.length} tasks ready to restore.`,_.disabled=!1}catch(L){$("Error parsing JSON backup file: "+L.message,!0),z.style.display="none",_.disabled=!0}},O.readAsText(g)},_.onclick=async()=>{if(!F||F.length===0)return;_.disabled=!0,_.textContent="Restoring...";const j=u.querySelector('input[name="restoreMode"]:checked')?.value||"merge";try{const g=await we("/tasks/restore",{tasks:F,mode:j});$(`Restored ${g.restoredCount} tasks! (${g.skippedCount} skipped) ✨`),C(),await Z()}catch(g){$("Restore failed: "+g.message,!0),_.disabled=!1,_.textContent="Retry Restore"}}}function T(){const i=`
      <div class="ci360-planner-modal" style="max-width:520px">
        <div class="ci360-modal-header">
          <h3>Planner Preferences</h3>
          <button type="button" class="ci360-modal-close" id="btnSettingsClose">×</button>
        </div>

        <form id="settingsForm" class="ci360-modal-form">
          <div class="form-group">
            <label for="setDisplayName">Planner Display Title</label>
            <input type="text" id="setDisplayName" class="input" value="${y(A.displayName||"Daily Planner")}">
          </div>

          <div class="form-row">
            <div class="form-group flex-1">
              <label for="setWeekStart">Week Starts On</label>
              <select id="setWeekStart" class="input">
                <option value="1" ${A.weekStartsOn===1?"selected":""}>Monday</option>
                <option value="0" ${A.weekStartsOn===0?"selected":""}>Sunday</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="setTimezone">Timezone</label>
              <input type="text" id="setTimezone" class="input" value="${y(A.timezone||"Asia/Kolkata")}" readonly>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group flex-1">
              <label for="setDefaultPriority">Default Task Priority</label>
              <select id="setDefaultPriority" class="input">
                <option value="Low" ${A.defaultPriority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${A.defaultPriority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${A.defaultPriority==="High"?"selected":""}>High</option>
                <option value="Urgent" ${A.defaultPriority==="Urgent"?"selected":""}>Urgent</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="setDensity">Card Density</label>
              <select id="setDensity" class="input">
                <option value="comfortable" ${A.density==="comfortable"?"selected":""}>Comfortable</option>
                <option value="compact" ${A.density==="compact"?"selected":""}>Compact</option>
              </select>
            </div>
          </div>

          <div class="form-group" style="margin-top:8px">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
              <input type="checkbox" id="setSound" ${A.soundEnabled?"checked":""}>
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
    `,u=Lt(i),C=()=>u.remove();u.querySelector("#btnSettingsClose").onclick=C,u.querySelector("#btnCancelSettings").onclick=C;const I=u.querySelector("#btnPlannerTestNotif");I&&(I.onclick=async()=>{if("Notification"in window&&Notification.permission!=="granted"&&!await requestNotificationPermission()){Notification.permission==="denied"?alert(`Notifications are blocked by your browser.

In Brave or Chrome, click the lock or shield icon on the left of the address bar, set Notifications to "Allow", and reload.`):$("Please grant notification permission in your browser.",!0);return}localStorage.setItem("ci360_notif_enabled","true");const w=u.querySelector("#setNotifEnabled");w&&(w.checked=!0);const z=u.querySelector("#plannerNotifStatusLabel");z&&(z.textContent="🟢 Active on this laptop"),await triggerSystemNotification({title:"CI360 Planner Alert 🔔",message:"Laptop & browser notifications are active and ready!",id:"ci360-planner-test-"+Date.now()}),$("Test notification sent to your laptop/browser! 🔔")}),u.querySelector("#settingsForm").onsubmit=w=>{w.preventDefault(),A.displayName=u.querySelector("#setDisplayName").value.trim()||"Daily Planner",A.weekStartsOn=Number(u.querySelector("#setWeekStart").value),A.defaultPriority=u.querySelector("#setDefaultPriority").value,A.density=u.querySelector("#setDensity").value,A.soundEnabled=u.querySelector("#setSound").checked;const z=u.querySelector("#setNotifEnabled")?.checked;localStorage.setItem("ci360_notif_enabled",z?"true":"false"),z&&"Notification"in window&&Notification.permission==="default"&&requestNotificationPermission(),qa(A),$("Planner preferences saved! ⚙️"),C(),oe()}}}function Ra(){if(document.getElementById("ci360-planner-styles"))return;const o=document.createElement("style");o.id="ci360-planner-styles",o.textContent=`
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
  `,document.head.appendChild(o)}function Na(o){return o!==null?{comment:o,variations:[]}:{variations:[]}}function Oa(o,a,e,d,k){const f={move:o,variations:k};return a&&(f.suffix=a),e&&(f.nag=e),d!==null&&(f.comment=d),f}function Ua(...o){const[a,...e]=o;let d=a;for(const k of e)k!==null&&(d.variations=[k,...k.variations],k.variations=[],d=k);return a}function Ha(o,a){if(a.marker&&a.marker.comment){let e=a.root;for(;;){const d=e.variations[0];if(!d){e.comment=a.marker.comment;break}e=d}}return{headers:o,root:a.root,result:(a.marker&&a.marker.result)??void 0}}function Ga(o,a){function e(){this.constructor=o}e.prototype=a.prototype,o.prototype=new e}function zt(o,a,e,d){var k=Error.call(this,o);return Object.setPrototypeOf&&Object.setPrototypeOf(k,zt.prototype),k.expected=a,k.found=e,k.location=d,k.name="SyntaxError",k}Ga(zt,Error);function oa(o,a,e){return e=e||" ",o.length>a?o:(a-=o.length,e+=e.repeat(a),o+e.slice(0,a))}zt.prototype.format=function(o){var a="Error: "+this.message;if(this.location){var e=null,d;for(d=0;d<o.length;d++)if(o[d].source===this.location.source){e=o[d].text.split(/\r\n|\n|\r/g);break}var k=this.location.start,f=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(k):k,p=this.location.source+":"+f.line+":"+f.column;if(e){var A=this.location.end,r=oa("",f.line.toString().length," "),Z=e[k.line-1],q=k.line===A.line?A.column:Z.length+1,R=q-k.column||1;a+=`
 --> `+p+`
`+r+` |
`+f.line+" | "+Z+`
`+r+" | "+oa("",k.column-1," ")+oa("",R,"^")}else a+=`
 at `+p}return a};zt.buildMessage=function(o,a){var e={literal:function(Z){return'"'+k(Z.text)+'"'},class:function(Z){var q=Z.parts.map(function(R){return Array.isArray(R)?f(R[0])+"-"+f(R[1]):f(R)});return"["+(Z.inverted?"^":"")+q.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(Z){return Z.description}};function d(Z){return Z.charCodeAt(0).toString(16).toUpperCase()}function k(Z){return Z.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(q){return"\\x0"+d(q)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(q){return"\\x"+d(q)})}function f(Z){return Z.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(q){return"\\x0"+d(q)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(q){return"\\x"+d(q)})}function p(Z){return e[Z.type](Z)}function A(Z){var q=Z.map(p),R,V;if(q.sort(),q.length>0){for(R=1,V=1;R<q.length;R++)q[R-1]!==q[R]&&(q[V]=q[R],V++);q.length=V}switch(q.length){case 1:return q[0];case 2:return q[0]+" or "+q[1];default:return q.slice(0,-1).join(", ")+", or "+q[q.length-1]}}function r(Z){return Z?'"'+k(Z)+'"':"end of input"}return"Expected "+A(o)+" but "+r(a)+" found."};function Wa(o,a){a=a!==void 0?a:{};var e={},d=a.grammarSource,k={pgn:Te},f=Te,p="[",A='"',r="]",Z=".",q="O-O-O",R="O-O",V="0-0-0",ae="0-0",oe="$",$e="{",Ye="}",it=";",dt="(",Ct=")",ct="1-0",je="0-1",pt="1/2-1/2",It="*",Je=/^[a-zA-Z]/,vt=/^[^"]/,Ee=/^[0-9]/,Ke=/^[.]/,be=/^[a-zA-Z1-8\-=]/,mt=/^[+#]/,ye=/^[!?]/,st=/^[^}]/,lt=/^[^\r\n]/,ft=/^[ \t\r\n]/,x=Ce("tag pair"),T=he("[",!1),i=he('"',!1),u=he("]",!1),C=Ce("tag name"),I=Le([["a","z"],["A","Z"]],!1,!1),w=Ce("tag value"),z=Le(['"'],!0,!1),H=Ce("move number"),_=Le([["0","9"]],!1,!1),F=he(".",!1),j=Le(["."],!1,!1),g=Ce("standard algebraic notation"),O=he("O-O-O",!1),m=he("O-O",!1),L=he("0-0-0",!1),l=he("0-0",!1),n=Le([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),t=Le(["+","#"],!1,!1),c=Ce("suffix annotation"),h=Le(["!","?"],!1,!1),P=Ce("NAG"),E=he("$",!1),Y=Ce("brace comment"),W=he("{",!1),N=Le(["}"],!0,!1),M=he("}",!1),B=Ce("rest of line comment"),te=he(";",!1),K=Le(["\r",`
`],!0,!1),ne=Ce("variation"),X=he("(",!1),re=he(")",!1),me=Ce("game termination marker"),ke=he("1-0",!1),ee=he("0-1",!1),Ie=he("1/2-1/2",!1),ze=he("*",!1),ce=Ce("whitespace"),fe=Le([" ","	","\r",`
`],!1,!1),de=function(S,s){return Ha(S,s)},Ae=function(S){return Object.fromEntries(S)},Re=function(S,s){return[S,s]},ue=function(S,s){return{root:S,marker:s}},Ne=function(S,s){return Ua(Na(S),...s.flat())},Oe=function(S,s,v,J,ie){return Oa(S,s,v,J,ie)},Fe=function(S){return S},De=function(S){return S.replace(/[\r\n]+/g," ")},Me=function(S){return S.trim()},D=function(S){return S},U=function(S,s){return{result:S,comment:s}},b=a.peg$currPos|0,le=[{line:1,column:1}],se=b,Pe=a.peg$maxFailExpected||[],G=a.peg$silentFails|0,ve;if(a.startRule){if(!(a.startRule in k))throw new Error(`Can't start parsing from rule "`+a.startRule+'".');f=k[a.startRule]}function he(S,s){return{type:"literal",text:S,ignoreCase:s}}function Le(S,s,v){return{type:"class",parts:S,inverted:s,ignoreCase:v}}function gt(){return{type:"end"}}function Ce(S){return{type:"other",description:S}}function _e(S){var s=le[S],v;if(s)return s;if(S>=le.length)v=le.length-1;else for(v=S;!le[--v];);for(s=le[v],s={line:s.line,column:s.column};v<S;)o.charCodeAt(v)===10?(s.line++,s.column=1):s.column++,v++;return le[S]=s,s}function Se(S,s,v){var J=_e(S),ie=_e(s),xe={source:d,start:{offset:S,line:J.line,column:J.column},end:{offset:s,line:ie.line,column:ie.column}};return xe}function Q(S){b<se||(b>se&&(se=b,Pe=[]),Pe.push(S))}function Ue(S,s,v){return new zt(zt.buildMessage(S,s),S,s,v)}function Te(){var S,s,v;return S=b,s=Qe(),v=ea(),S=de(s,v),S}function Qe(){var S,s,v;for(S=b,s=[],v=ht();v!==e;)s.push(v),v=ht();return v=Ze(),S=Ae(s),S}function ht(){var S,s,v,J,ie,xe,ot;return G++,S=b,Ze(),o.charCodeAt(b)===91?(s=p,b++):(s=e,G===0&&Q(T)),s!==e?(Ze(),v=Ut(),v!==e?(Ze(),o.charCodeAt(b)===34?(J=A,b++):(J=e,G===0&&Q(i)),J!==e?(ie=Ht(),o.charCodeAt(b)===34?(xe=A,b++):(xe=e,G===0&&Q(i)),xe!==e?(Ze(),o.charCodeAt(b)===93?(ot=r,b++):(ot=e,G===0&&Q(u)),ot!==e?S=Re(v,ie):(b=S,S=e)):(b=S,S=e)):(b=S,S=e)):(b=S,S=e)):(b=S,S=e),G--,S===e&&G===0&&Q(x),S}function Ut(){var S,s,v;if(G++,S=b,s=[],v=o.charAt(b),Je.test(v)?b++:(v=e,G===0&&Q(I)),v!==e)for(;v!==e;)s.push(v),v=o.charAt(b),Je.test(v)?b++:(v=e,G===0&&Q(I));else s=e;return s!==e?S=o.substring(S,b):S=s,G--,S===e&&(s=e,G===0&&Q(C)),S}function Ht(){var S,s,v;for(G++,S=b,s=[],v=o.charAt(b),vt.test(v)?b++:(v=e,G===0&&Q(z));v!==e;)s.push(v),v=o.charAt(b),vt.test(v)?b++:(v=e,G===0&&Q(z));return S=o.substring(S,b),G--,s=e,G===0&&Q(w),S}function ea(){var S,s,v;return S=b,s=At(),Ze(),v=Pt(),v===e&&(v=null),Ze(),S=ue(s,v),S}function At(){var S,s,v,J;for(S=b,s=yt(),s===e&&(s=null),v=[],J=Mt();J!==e;)v.push(J),J=Mt();return S=Ne(s,v),S}function Mt(){var S,s,v,J,ie,xe,ot,bt;if(S=b,Ze(),Gt(),Ze(),s=ta(),s!==e){for(v=aa(),v===e&&(v=null),J=[],ie=qt();ie!==e;)J.push(ie),ie=qt();for(ie=Ze(),xe=yt(),xe===e&&(xe=null),ot=[],bt=kt();bt!==e;)ot.push(bt),bt=kt();S=Oe(s,v,J,xe,ot)}else b=S,S=e;return S}function Gt(){var S,s,v,J,ie,xe;for(G++,S=b,s=[],v=o.charAt(b),Ee.test(v)?b++:(v=e,G===0&&Q(_));v!==e;)s.push(v),v=o.charAt(b),Ee.test(v)?b++:(v=e,G===0&&Q(_));if(o.charCodeAt(b)===46?(v=Z,b++):(v=e,G===0&&Q(F)),v!==e){for(J=Ze(),ie=[],xe=o.charAt(b),Ke.test(xe)?b++:(xe=e,G===0&&Q(j));xe!==e;)ie.push(xe),xe=o.charAt(b),Ke.test(xe)?b++:(xe=e,G===0&&Q(j));s=[s,v,J,ie],S=s}else b=S,S=e;return G--,S===e&&(s=e,G===0&&Q(H)),S}function ta(){var S,s,v,J,ie,xe;if(G++,S=b,s=b,o.substr(b,5)===q?(v=q,b+=5):(v=e,G===0&&Q(O)),v===e&&(o.substr(b,3)===R?(v=R,b+=3):(v=e,G===0&&Q(m)),v===e&&(o.substr(b,5)===V?(v=V,b+=5):(v=e,G===0&&Q(L)),v===e&&(o.substr(b,3)===ae?(v=ae,b+=3):(v=e,G===0&&Q(l)),v===e))))if(v=b,J=o.charAt(b),Je.test(J)?b++:(J=e,G===0&&Q(I)),J!==e){if(ie=[],xe=o.charAt(b),be.test(xe)?b++:(xe=e,G===0&&Q(n)),xe!==e)for(;xe!==e;)ie.push(xe),xe=o.charAt(b),be.test(xe)?b++:(xe=e,G===0&&Q(n));else ie=e;ie!==e?(J=[J,ie],v=J):(b=v,v=e)}else b=v,v=e;return v!==e?(J=o.charAt(b),mt.test(J)?b++:(J=e,G===0&&Q(t)),J===e&&(J=null),v=[v,J],s=v):(b=s,s=e),s!==e?S=o.substring(S,b):S=s,G--,S===e&&(s=e,G===0&&Q(g)),S}function aa(){var S,s,v;for(G++,S=b,s=[],v=o.charAt(b),ye.test(v)?b++:(v=e,G===0&&Q(h));v!==e;)s.push(v),s.length>=2?v=e:(v=o.charAt(b),ye.test(v)?b++:(v=e,G===0&&Q(h)));return s.length<1?(b=S,S=e):S=s,G--,S===e&&(s=e,G===0&&Q(c)),S}function qt(){var S,s,v,J,ie;if(G++,S=b,Ze(),o.charCodeAt(b)===36?(s=oe,b++):(s=e,G===0&&Q(E)),s!==e){if(v=b,J=[],ie=o.charAt(b),Ee.test(ie)?b++:(ie=e,G===0&&Q(_)),ie!==e)for(;ie!==e;)J.push(ie),ie=o.charAt(b),Ee.test(ie)?b++:(ie=e,G===0&&Q(_));else J=e;J!==e?v=o.substring(v,b):v=J,v!==e?S=Fe(v):(b=S,S=e)}else b=S,S=e;return G--,S===e&&G===0&&Q(P),S}function yt(){var S;return S=na(),S===e&&(S=ut()),S}function na(){var S,s,v,J,ie;if(G++,S=b,o.charCodeAt(b)===123?(s=$e,b++):(s=e,G===0&&Q(W)),s!==e){for(v=b,J=[],ie=o.charAt(b),st.test(ie)?b++:(ie=e,G===0&&Q(N));ie!==e;)J.push(ie),ie=o.charAt(b),st.test(ie)?b++:(ie=e,G===0&&Q(N));v=o.substring(v,b),o.charCodeAt(b)===125?(J=Ye,b++):(J=e,G===0&&Q(M)),J!==e?S=De(v):(b=S,S=e)}else b=S,S=e;return G--,S===e&&(s=e,G===0&&Q(Y)),S}function ut(){var S,s,v,J,ie;if(G++,S=b,o.charCodeAt(b)===59?(s=it,b++):(s=e,G===0&&Q(te)),s!==e){for(v=b,J=[],ie=o.charAt(b),lt.test(ie)?b++:(ie=e,G===0&&Q(K));ie!==e;)J.push(ie),ie=o.charAt(b),lt.test(ie)?b++:(ie=e,G===0&&Q(K));v=o.substring(v,b),S=Me(v)}else b=S,S=e;return G--,S===e&&(s=e,G===0&&Q(B)),S}function kt(){var S,s,v,J;return G++,S=b,Ze(),o.charCodeAt(b)===40?(s=dt,b++):(s=e,G===0&&Q(X)),s!==e?(v=At(),v!==e?(Ze(),o.charCodeAt(b)===41?(J=Ct,b++):(J=e,G===0&&Q(re)),J!==e?S=D(v):(b=S,S=e)):(b=S,S=e)):(b=S,S=e),G--,S===e&&G===0&&Q(ne),S}function Pt(){var S,s,v;return G++,S=b,o.substr(b,3)===ct?(s=ct,b+=3):(s=e,G===0&&Q(ke)),s===e&&(o.substr(b,3)===je?(s=je,b+=3):(s=e,G===0&&Q(ee)),s===e&&(o.substr(b,7)===pt?(s=pt,b+=7):(s=e,G===0&&Q(Ie)),s===e&&(o.charCodeAt(b)===42?(s=It,b++):(s=e,G===0&&Q(ze))))),s!==e?(Ze(),v=yt(),v===e&&(v=null),S=U(s,v)):(b=S,S=e),G--,S===e&&(s=e,G===0&&Q(me)),S}function Ze(){var S,s;for(G++,S=[],s=o.charAt(b),ft.test(s)?b++:(s=e,G===0&&Q(fe));s!==e;)S.push(s),s=o.charAt(b),ft.test(s)?b++:(s=e,G===0&&Q(fe));return G--,s=e,G===0&&Q(ce),S}if(ve=f(),a.peg$library)return{peg$result:ve,peg$currPos:b,peg$FAILED:e,peg$maxFailExpected:Pe,peg$maxFailPos:se};if(ve!==e&&b===o.length)return ve;throw ve!==e&&b<o.length&&Q(gt()),Ue(Pe,se<o.length?o.charAt(se):null,se<o.length?Se(se,se+1):Se(se,se))}/**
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
 */const Qt=0xffffffffffffffffn;function ra(o,a){return(o<<a|o>>64n-a)&0xffffffffffffffffn}function va(o,a){return o*a&Qt}function Ka(o){return function(){let a=BigInt(o&Qt),e=BigInt(o>>64n&Qt);const d=va(ra(va(a,5n),7n),9n);return e^=a,a=(ra(a,24n)^e^e<<16n)&Qt,e=ra(e,37n),o=e<<64n|a,d}}const Zt=Ka(0xa187eb39cdcaed8f31c4b365b102e01en),Va=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Zt()))),Ya=Array.from({length:8},()=>Zt()),Ja=Array.from({length:16},()=>Zt()),sa=Zt(),et="w",rt="b",Ge="p",ua="n",Xt="b",Nt="r",$t="q",We="k",la="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class Vt{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(a,e){const{color:d,piece:k,from:f,to:p,flags:A,captured:r,promotion:Z}=e,q=Ve(f),R=Ve(p);this.color=d,this.piece=k,this.from=q,this.to=R,this.san=a._moveToSan(e,a._moves({legal:!0})),this.lan=q+R,this.before=a.fen(),a._makeMove(e),this.after=a.fen(),a._undoMove(),this.flags="";for(const V in ge)ge[V]&A&&(this.flags+=Et[V]);r&&(this.captured=r),Z&&(this.promotion=Z,this.lan+=Z)}isCapture(){return this.flags.indexOf(Et.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Et.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Et.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Et.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Et.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Et.BIG_PAWN)>-1}}const Xe=-1,Et={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},ge={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ba={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Qa={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Xa={...ba,...Qa},pe={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},da={b:[16,32,17,15],w:[-16,-32,-17,-15]},ya={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Za=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],en=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],tn={p:1,n:2,b:4,r:8,q:16,k:32},an="pnbrqkPNBRQK",ka=[ua,Xt,Nt,$t],nn=7,on=6,rn=1,sn=0,Yt={[We]:ge.KSIDE_CASTLE,[$t]:ge.QSIDE_CASTLE},wt={w:[{square:pe.a1,flag:ge.QSIDE_CASTLE},{square:pe.h1,flag:ge.KSIDE_CASTLE}],b:[{square:pe.a8,flag:ge.QSIDE_CASTLE},{square:pe.h8,flag:ge.KSIDE_CASTLE}]},ln={b:rn,w:on},ca="--";function Ft(o){return o>>4}function Ot(o){return o&15}function Ca(o){return"0123456789".indexOf(o)!==-1}function Ve(o){const a=Ot(o),e=Ft(o);return"abcdefgh".substring(a,a+1)+"87654321".substring(e,e+1)}function jt(o){return o===et?rt:et}function dn(o){const a=o.split(/\s+/);if(a.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const e=parseInt(a[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const d=parseInt(a[4],10);if(isNaN(d)||d<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(a[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(a[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(a[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const k=a[0].split("/");if(k.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let p=0;p<k.length;p++){let A=0,r=!1;for(let Z=0;Z<k[p].length;Z++)if(Ca(k[p][Z])){if(r)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};A+=parseInt(k[p][Z],10),r=!0}else{if(!/^[prnbqkPRNBQK]$/.test(k[p][Z]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};A+=1,r=!1}if(A!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(a[3][1]=="3"&&a[1]=="w"||a[3][1]=="6"&&a[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const f=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:p,regex:A}of f){if(!A.test(a[0]))return{ok:!1,error:`Invalid FEN: missing ${p} king`};if((a[0].match(A)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${p} kings`}}return Array.from(k[0]+k[7]).some(p=>p.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function cn(o,a){const e=o.from,d=o.to,k=o.piece;let f=0,p=0,A=0;for(let r=0,Z=a.length;r<Z;r++){const q=a[r].from,R=a[r].to,V=a[r].piece;k===V&&e!==q&&d===R&&(f++,Ft(e)===Ft(q)&&p++,Ot(e)===Ot(q)&&A++)}return f>0?p>0&&A>0?Ve(e):A>0?Ve(e).charAt(1):Ve(e).charAt(0):""}function St(o,a,e,d,k,f=void 0,p=ge.NORMAL){const A=Ft(d);if(k===Ge&&(A===nn||A===sn))for(let r=0;r<ka.length;r++){const Z=ka[r];o.push({color:a,from:e,to:d,piece:k,captured:f,promotion:Z,flags:p|ge.PROMOTION})}else o.push({color:a,from:e,to:d,piece:k,captured:f,flags:p})}function wa(o){let a=o.charAt(0);return a>="a"&&a<="h"?o.match(/[a-h]\d.*[a-h]\d/)?void 0:Ge:(a=a.toLowerCase(),a==="o"?We:a)}function pa(o){return o.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class Sa{_board=new Array(128);_turn=et;_header={};_kings={w:Xe,b:Xe};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(a=la,{skipValidation:e=!1}={}){this.load(a,{skipValidation:e})}clear({preserveHeaders:a=!1}={}){this._board=new Array(128),this._kings={w:Xe,b:Xe},this._turn=et,this._castling={w:0,b:0},this._epSquare=Xe,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=a?this._header:{...Xa},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(a,{skipValidation:e=!1,preserveHeaders:d=!1}={}){let k=a.split(/\s+/);if(k.length>=2&&k.length<6){const A=["-","-","0","1"];a=k.concat(A.slice(-(6-k.length))).join(" ")}if(k=a.split(/\s+/),!e){const{ok:A,error:r}=dn(a);if(!A)throw new Error(r)}const f=k[0];let p=0;this.clear({preserveHeaders:d});for(let A=0;A<f.length;A++){const r=f.charAt(A);if(r==="/")p+=8;else if(Ca(r))p+=parseInt(r,10);else{const Z=r<"a"?et:rt;this._put({type:r.toLowerCase(),color:Z},Ve(p)),p++}}this._turn=k[1],k[2].indexOf("K")>-1&&(this._castling.w|=ge.KSIDE_CASTLE),k[2].indexOf("Q")>-1&&(this._castling.w|=ge.QSIDE_CASTLE),k[2].indexOf("k")>-1&&(this._castling.b|=ge.KSIDE_CASTLE),k[2].indexOf("q")>-1&&(this._castling.b|=ge.QSIDE_CASTLE),this._epSquare=k[3]==="-"?Xe:pe[k[3]],this._halfMoves=parseInt(k[4],10),this._moveNumber=parseInt(k[5],10),this._hash=this._computeHash(),this._updateSetup(a),this._incPositionCount()}fen({forceEnpassantSquare:a=!1}={}){let e=0,d="";for(let p=pe.a8;p<=pe.h1;p++){if(this._board[p]){e>0&&(d+=e,e=0);const{color:A,type:r}=this._board[p];d+=A===et?r.toUpperCase():r.toLowerCase()}else e++;p+1&136&&(e>0&&(d+=e),p!==pe.h1&&(d+="/"),e=0,p+=8)}let k="";this._castling[et]&ge.KSIDE_CASTLE&&(k+="K"),this._castling[et]&ge.QSIDE_CASTLE&&(k+="Q"),this._castling[rt]&ge.KSIDE_CASTLE&&(k+="k"),this._castling[rt]&ge.QSIDE_CASTLE&&(k+="q"),k=k||"-";let f="-";if(this._epSquare!==Xe)if(a)f=Ve(this._epSquare);else{const p=this._epSquare+(this._turn===et?16:-16),A=[p+1,p-1];for(const r of A){if(r&136)continue;const Z=this._turn;if(this._board[r]?.color===Z&&this._board[r]?.type===Ge){this._makeMove({color:Z,from:r,to:this._epSquare,piece:Ge,captured:Ge,flags:ge.EP_CAPTURE});const q=!this._isKingAttacked(Z);if(this._undoMove(),q){f=Ve(this._epSquare);break}}}}return[d,this._turn,k,f,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(a){if(!this._board[a])return 0n;const{color:e,type:d}=this._board[a],k={w:0,b:1}[e],f={p:0,n:1,b:2,r:3,q:4,k:5}[d];return Va[k][f][a]}_epKey(){return this._epSquare===Xe?0n:Ya[this._epSquare&7]}_castlingKey(){const a=this._castling.w>>5|this._castling.b>>3;return Ja[a]}_computeHash(){let a=0n;for(let e=pe.a8;e<=pe.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(a^=this._pieceKey(e))}return a^=this._epKey(),a^=this._castlingKey(),this._turn==="b"&&(a^=sa),a}_updateSetup(a){this._history.length>0||(a!==la?(this._header.SetUp="1",this._header.FEN=a):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(la)}get(a){return this._board[pe[a]]}findPiece(a){const e=[];for(let d=pe.a8;d<=pe.h1;d++){if(d&136){d+=7;continue}!this._board[d]||this._board[d]?.color!==a.color||this._board[d].color===a.color&&this._board[d].type===a.type&&e.push(Ve(d))}return e}put({type:a,color:e},d){return this._put({type:a,color:e},d)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(a,e){this._hash^=this._pieceKey(a),this._board[a]=e,this._hash^=this._pieceKey(a)}_put({type:a,color:e},d){if(an.indexOf(a.toLowerCase())===-1||!(d in pe))return!1;const k=pe[d];if(a==We&&!(this._kings[e]==Xe||this._kings[e]==k))return!1;const f=this._board[k];return f&&f.type===We&&(this._kings[f.color]=Xe),this._set(k,{type:a,color:e}),a===We&&(this._kings[e]=k),!0}_clear(a){this._hash^=this._pieceKey(a),delete this._board[a]}remove(a){const e=this.get(a);return this._clear(pe[a]),e&&e.type===We&&(this._kings[e.color]=Xe),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();const a=this._board[pe.e1]?.type===We&&this._board[pe.e1]?.color===et,e=this._board[pe.e8]?.type===We&&this._board[pe.e8]?.color===rt;(!a||this._board[pe.a1]?.type!==Nt||this._board[pe.a1]?.color!==et)&&(this._castling.w&=-65),(!a||this._board[pe.h1]?.type!==Nt||this._board[pe.h1]?.color!==et)&&(this._castling.w&=-33),(!e||this._board[pe.a8]?.type!==Nt||this._board[pe.a8]?.color!==rt)&&(this._castling.b&=-65),(!e||this._board[pe.h8]?.type!==Nt||this._board[pe.h8]?.color!==rt)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Xe)return;const a=this._epSquare+(this._turn===et?-16:16),e=this._epSquare+(this._turn===et?16:-16),d=[e+1,e-1];if(this._board[a]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==jt(this._turn)||this._board[e]?.type!==Ge){this._hash^=this._epKey(),this._epSquare=Xe;return}const k=f=>!(f&136)&&this._board[f]?.color===this._turn&&this._board[f]?.type===Ge;d.some(k)||(this._hash^=this._epKey(),this._epSquare=Xe)}_attacked(a,e,d){const k=[];for(let f=pe.a8;f<=pe.h1;f++){if(f&136){f+=7;continue}if(this._board[f]===void 0||this._board[f].color!==a)continue;const p=this._board[f],A=f-e;if(A===0)continue;const r=A+119;if(Za[r]&tn[p.type]){if(p.type===Ge){if(A>0&&p.color===et||A<=0&&p.color===rt)if(d)k.push(Ve(f));else return!0;continue}if(p.type==="n"||p.type==="k")if(d){k.push(Ve(f));continue}else return!0;const Z=en[r];let q=f+Z,R=!1;for(;q!==e;){if(this._board[q]!=null){R=!0;break}q+=Z}if(!R)if(d){k.push(Ve(f));continue}else return!0}}return d?k:!1}attackers(a,e){return e?this._attacked(e,pe[a],!0):this._attacked(this._turn,pe[a],!0)}_isKingAttacked(a){const e=this._kings[a];return e===-1?!1:this._attacked(jt(a),e)}hash(){return this._hash.toString(16)}isAttacked(a,e){return this._attacked(e,pe[a])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const a={b:0,n:0,r:0,q:0,k:0,p:0},e=[];let d=0,k=0;for(let f=pe.a8;f<=pe.h1;f++){if(k=(k+1)%2,f&136){f+=7;continue}const p=this._board[f];p&&(a[p.type]=p.type in a?a[p.type]+1:1,p.type===Xt&&e.push(k),d++)}if(d===2)return!0;if(d===3&&(a[Xt]===1||a[ua]===1))return!0;if(d===a[Xt]+2){let f=0;const p=e.length;for(let A=0;A<p;A++)f+=e[A];if(f===0||f===p)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:a=!1,square:e=void 0,piece:d=void 0}={}){const k=this._moves({square:e,piece:d});return a?k.map(f=>new Vt(this,f)):k.map(f=>this._moveToSan(f,k))}_moves({legal:a=!0,piece:e=void 0,square:d=void 0}={}){const k=d?d.toLowerCase():void 0,f=e?.toLowerCase(),p=[],A=this._turn,r=jt(A);let Z=pe.a8,q=pe.h1,R=!1;if(k)if(k in pe)Z=q=pe[k],R=!0;else return[];for(let ae=Z;ae<=q;ae++){if(ae&136){ae+=7;continue}if(!this._board[ae]||this._board[ae].color===r)continue;const{type:oe}=this._board[ae];let $e;if(oe===Ge){if(f&&f!==oe)continue;$e=ae+da[A][0],this._board[$e]||(St(p,A,ae,$e,Ge),$e=ae+da[A][1],ln[A]===Ft(ae)&&!this._board[$e]&&St(p,A,ae,$e,Ge,void 0,ge.BIG_PAWN));for(let Ye=2;Ye<4;Ye++)$e=ae+da[A][Ye],!($e&136)&&(this._board[$e]?.color===r?St(p,A,ae,$e,Ge,this._board[$e].type,ge.CAPTURE):$e===this._epSquare&&St(p,A,ae,$e,Ge,Ge,ge.EP_CAPTURE))}else{if(f&&f!==oe)continue;for(let Ye=0,it=ya[oe].length;Ye<it;Ye++){const dt=ya[oe][Ye];for($e=ae;$e+=dt,!($e&136);){if(!this._board[$e])St(p,A,ae,$e,oe);else{if(this._board[$e].color===A)break;St(p,A,ae,$e,oe,this._board[$e].type,ge.CAPTURE);break}if(oe===ua||oe===We)break}}}}if((f===void 0||f===We)&&(!R||q===this._kings[A])){if(this._castling[A]&ge.KSIDE_CASTLE){const ae=this._kings[A],oe=ae+2;!this._board[ae+1]&&!this._board[oe]&&!this._attacked(r,this._kings[A])&&!this._attacked(r,ae+1)&&!this._attacked(r,oe)&&St(p,A,this._kings[A],oe,We,void 0,ge.KSIDE_CASTLE)}if(this._castling[A]&ge.QSIDE_CASTLE){const ae=this._kings[A],oe=ae-2;!this._board[ae-1]&&!this._board[ae-2]&&!this._board[ae-3]&&!this._attacked(r,this._kings[A])&&!this._attacked(r,ae-1)&&!this._attacked(r,oe)&&St(p,A,this._kings[A],oe,We,void 0,ge.QSIDE_CASTLE)}}if(!a||this._kings[A]===-1)return p;const V=[];for(let ae=0,oe=p.length;ae<oe;ae++)this._makeMove(p[ae]),this._isKingAttacked(A)||V.push(p[ae]),this._undoMove();return V}move(a,{strict:e=!1}={}){let d=null;if(typeof a=="string")d=this._moveFromSan(a,e);else if(a===null)d=this._moveFromSan(ca,e);else if(typeof a=="object"){const f=this._moves();for(let p=0,A=f.length;p<A;p++)if(a.from===Ve(f[p].from)&&a.to===Ve(f[p].to)&&(!("promotion"in f[p])||a.promotion===f[p].promotion)){d=f[p];break}}if(!d)throw typeof a=="string"?new Error(`Invalid move: ${a}`):new Error(`Invalid move: ${JSON.stringify(a)}`);if(this.isCheck()&&d.flags&ge.NULL_MOVE)throw new Error("Null move not allowed when in check");const k=new Vt(this,d);return this._makeMove(d),this._incPositionCount(),k}_push(a){this._history.push({move:a,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(a,e){this._hash^=this._pieceKey(a),this._board[e]=this._board[a],delete this._board[a],this._hash^=this._pieceKey(e)}_makeMove(a){const e=this._turn,d=jt(e);if(this._push(a),a.flags&ge.NULL_MOVE){e===rt&&this._moveNumber++,this._halfMoves++,this._turn=d,this._epSquare=Xe;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),a.captured&&(this._hash^=this._pieceKey(a.to)),this._movePiece(a.from,a.to),a.flags&ge.EP_CAPTURE&&(this._turn===rt?this._clear(a.to-16):this._clear(a.to+16)),a.promotion&&(this._clear(a.to),this._set(a.to,{type:a.promotion,color:e})),this._board[a.to].type===We){if(this._kings[e]=a.to,a.flags&ge.KSIDE_CASTLE){const k=a.to-1,f=a.to+1;this._movePiece(f,k)}else if(a.flags&ge.QSIDE_CASTLE){const k=a.to+1,f=a.to-2;this._movePiece(f,k)}this._castling[e]=0}if(this._castling[e]){for(let k=0,f=wt[e].length;k<f;k++)if(a.from===wt[e][k].square&&this._castling[e]&wt[e][k].flag){this._castling[e]^=wt[e][k].flag;break}}if(this._castling[d]){for(let k=0,f=wt[d].length;k<f;k++)if(a.to===wt[d][k].square&&this._castling[d]&wt[d][k].flag){this._castling[d]^=wt[d][k].flag;break}}if(this._hash^=this._castlingKey(),a.flags&ge.BIG_PAWN){let k;e===rt?k=a.to-16:k=a.to+16,!(a.to-1&136)&&this._board[a.to-1]?.type===Ge&&this._board[a.to-1]?.color===d||!(a.to+1&136)&&this._board[a.to+1]?.type===Ge&&this._board[a.to+1]?.color===d?(this._epSquare=k,this._hash^=this._epKey()):this._epSquare=Xe}else this._epSquare=Xe;a.piece===Ge?this._halfMoves=0:a.flags&(ge.CAPTURE|ge.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===rt&&this._moveNumber++,this._turn=d,this._hash^=sa}undo(){const a=this._hash,e=this._undoMove();if(e){const d=new Vt(this,e);return this._decPositionCount(a),d}return null}_undoMove(){const a=this._history.pop();if(a===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const e=a.move;this._kings=a.kings,this._turn=a.turn,this._castling=a.castling,this._epSquare=a.epSquare,this._halfMoves=a.halfMoves,this._moveNumber=a.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=sa;const d=this._turn,k=jt(d);if(e.flags&ge.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:d})),e.captured)if(e.flags&ge.EP_CAPTURE){let f;d===rt?f=e.to-16:f=e.to+16,this._set(f,{type:Ge,color:k})}else this._set(e.to,{type:e.captured,color:k});if(e.flags&(ge.KSIDE_CASTLE|ge.QSIDE_CASTLE)){let f,p;e.flags&ge.KSIDE_CASTLE?(f=e.to+1,p=e.to-1):(f=e.to-2,p=e.to+1),this._movePiece(p,f)}return e}pgn({newline:a=`
`,maxWidth:e=0}={}){const d=[];let k=!1;for(const V in this._header)this._header[V]&&d.push(`[${V} "${this._header[V]}"]`+a),k=!0;k&&this._history.length&&d.push(a);const f=V=>{const ae=this._comments[this.fen()];if(typeof ae<"u"){const oe=V.length>0?" ":"";V=`${V}${oe}{${ae}}`}return V},p=[];for(;this._history.length>0;)p.push(this._undoMove());const A=[];let r="";for(p.length===0&&A.push(f(""));p.length>0;){r=f(r);const V=p.pop();if(!V)break;if(!this._history.length&&V.color==="b"){const ae=`${this._moveNumber}. ...`;r=r?`${r} ${ae}`:ae}else V.color==="w"&&(r.length&&A.push(r),r=this._moveNumber+".");r=r+" "+this._moveToSan(V,this._moves({legal:!0})),this._makeMove(V)}if(r.length&&A.push(f(r)),A.push(this._header.Result||"*"),e===0)return d.join("")+A.join(" ");const Z=function(){return d.length>0&&d[d.length-1]===" "?(d.pop(),!0):!1},q=function(V,ae){for(const oe of ae.split(" "))if(oe){if(V+oe.length>e){for(;Z();)V--;d.push(a),V=0}d.push(oe),V+=oe.length,d.push(" "),V++}return Z()&&V--,V};let R=0;for(let V=0;V<A.length;V++){if(R+A[V].length>e&&A[V].includes("{")){R=q(R,A[V]);continue}R+A[V].length>e&&V!==0?(d[d.length-1]===" "&&d.pop(),d.push(a),R=0):V!==0&&(d.push(" "),R++),d.push(A[V]),R+=A[V].length}return d.join("")}header(...a){for(let e=0;e<a.length;e+=2)typeof a[e]=="string"&&typeof a[e+1]=="string"&&(this._header[a[e]]=a[e+1]);return this._header}setHeader(a,e){return this._header[a]=e??ba[a]??null,this.getHeaders()}removeHeader(a){return a in this._header?(this._header[a]=ba[a]||null,!0):!1}getHeaders(){const a={};for(const[e,d]of Object.entries(this._header))d!==null&&(a[e]=d);return a}loadPgn(a,{strict:e=!1,newlineChar:d=`\r?
`}={}){d!==`\r?
`&&(a=a.replace(new RegExp(d,"g"),`
`));const k=Wa(a);this.reset();const f=k.headers;let p="";for(const Z in f)Z.toLowerCase()==="fen"&&(p=f[Z]),this.header(Z,f[Z]);if(!e)p&&this.load(p,{preserveHeaders:!0});else if(f.SetUp==="1"){if(!("FEN"in f))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(f.FEN,{preserveHeaders:!0})}let A=k.root;for(;A;){if(A.move){const Z=this._moveFromSan(A.move,e);if(Z==null)throw new Error(`Invalid move in PGN: ${A.move}`);this._makeMove(Z),this._incPositionCount()}A.comment!==void 0&&(this._comments[this.fen()]=A.comment),A=A.variations[0]}const r=k.result;r&&Object.keys(this._header).length&&this._header.Result!==r&&this.setHeader("Result",r)}_moveToSan(a,e){let d="";if(a.flags&ge.KSIDE_CASTLE)d="O-O";else if(a.flags&ge.QSIDE_CASTLE)d="O-O-O";else{if(a.flags&ge.NULL_MOVE)return ca;if(a.piece!==Ge){const k=cn(a,e);d+=a.piece.toUpperCase()+k}a.flags&(ge.CAPTURE|ge.EP_CAPTURE)&&(a.piece===Ge&&(d+=Ve(a.from)[0]),d+="x"),d+=Ve(a.to),a.promotion&&(d+="="+a.promotion.toUpperCase())}return this._makeMove(a),this.isCheck()&&(this.isCheckmate()?d+="#":d+="+"),this._undoMove(),d}_moveFromSan(a,e=!1){let d=pa(a);if(e||(d==="0-0"?d="O-O":d==="0-0-0"&&(d="O-O-O")),d==ca)return{color:this._turn,from:0,to:0,piece:"k",flags:ge.NULL_MOVE};let k=wa(d),f=this._moves({legal:!0,piece:k});for(let V=0,ae=f.length;V<ae;V++)if(d===pa(this._moveToSan(f[V],f)))return f[V];if(e)return null;let p,A,r,Z,q,R=!1;if(A=d.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),A?(p=A[1],r=A[2],Z=A[3],q=A[4],r.length==1&&(R=!0)):(A=d.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),A&&(p=A[1],r=A[2],Z=A[3],q=A[4],r.length==1&&(R=!0))),k=wa(d),f=this._moves({legal:!0,piece:p||k}),!Z)return null;for(let V=0,ae=f.length;V<ae;V++)if(r){if((!p||p.toLowerCase()==f[V].piece)&&pe[r]==f[V].from&&pe[Z]==f[V].to&&(!q||q.toLowerCase()==f[V].promotion))return f[V];if(R){const oe=Ve(f[V].from);if((!p||p.toLowerCase()==f[V].piece)&&pe[Z]==f[V].to&&(r==oe[0]||r==oe[1])&&(!q||q.toLowerCase()==f[V].promotion))return f[V]}}else if(d===pa(this._moveToSan(f[V],f)).replace("x",""))return f[V];return null}ascii(){let a=`   +------------------------+
`;for(let e=pe.a8;e<=pe.h1;e++){if(Ot(e)===0&&(a+=" "+"87654321"[Ft(e)]+" |"),this._board[e]){const d=this._board[e].type,f=this._board[e].color===et?d.toUpperCase():d.toLowerCase();a+=" "+f+" "}else a+=" . ";e+1&136&&(a+=`|
`,e+=8)}return a+=`   +------------------------+
`,a+="     a  b  c  d  e  f  g  h",a}perft(a){const e=this._moves({legal:!1});let d=0;const k=this._turn;for(let f=0,p=e.length;f<p;f++)this._makeMove(e[f]),this._isKingAttacked(k)||(a-1>0?d+=this.perft(a-1):d++),this._undoMove();return d}setTurn(a){return this._turn==a?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const a=[];let e=[];for(let d=pe.a8;d<=pe.h1;d++)this._board[d]==null?e.push(null):e.push({square:Ve(d),type:this._board[d].type,color:this._board[d].color}),d+1&136&&(a.push(e),e=[],d+=8);return a}squareColor(a){if(a in pe){const e=pe[a];return(Ft(e)+Ot(e))%2===0?"light":"dark"}return null}history({verbose:a=!1}={}){const e=[],d=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){const k=e.pop();if(!k)break;a?d.push(new Vt(this,k)):d.push(this._moveToSan(k,this._moves())),this._makeMove(k)}return d}_getPositionCount(a){return this._positionCount.get(a)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(a){const e=this._positionCount.get(a)??0;e===1?this._positionCount.delete(a):this._positionCount.set(a,e-1)}_pruneComments(){const a=[],e={},d=k=>{k in this._comments&&(e[k]=this._comments[k])};for(;this._history.length>0;)a.push(this._undoMove());for(d(this.fen());;){const k=a.pop();if(!k)break;this._makeMove(k),d(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(a){this._comments[this.fen()]=a.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const a=this._comments[this.fen()];return delete this._comments[this.fen()],a}getComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>({fen:a,comment:this._comments[a]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>{const e=this._comments[a];return delete this._comments[a],{fen:a,comment:e}})}setCastlingRights(a,e){for(const k of[We,$t])e[k]!==void 0&&(e[k]?this._castling[a]|=Yt[k]:this._castling[a]&=~Yt[k]);this._updateCastlingRights();const d=this.getCastlingRights(a);return(e[We]===void 0||e[We]===d[We])&&(e[$t]===void 0||e[$t]===d[$t])}getCastlingRights(a){return{[We]:(this._castling[a]&Yt[We])!==0,[$t]:(this._castling[a]&Yt[$t])!==0}}moveNumber(){return this._moveNumber}}async function bn(o,a={}){const e=a.currentUser||{},d=a.userRole||e?.role||"employee";let k="chat",f=[],p=null,A=[],r=[],Z=null,q=null,R=!1,V=null,ae=null;o.innerHTML=`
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
  `,pn(),await ct(),Ee();const oe=o.querySelector("#tab-nav-chat"),$e=o.querySelector("#tab-nav-lounge"),Ye=o.querySelector("#bonding-chat-main-wrap"),it=o.querySelector("#bonding-lounge-main-wrap");oe?.addEventListener("click",async()=>{k="chat",oe.classList.add("active"),$e.classList.remove("active"),Ye.style.display="grid",it.style.display="none",Ee(),p&&await je(p._id)}),$e?.addEventListener("click",async()=>{k="lounge_games",$e.classList.add("active"),oe.classList.remove("active"),Ye.style.display="none",it.style.display="block",await u()}),o.querySelector("#btn-top-new-chat")?.addEventListener("click",j),o.querySelector("#btn-top-new-group")?.addEventListener("click",g),o.querySelector("#btn-top-challenge")?.addEventListener("click",()=>I());const dt=o.querySelector("#bonding-search-input");dt&&dt.addEventListener("input",l=>{const n=l.target.value.toLowerCase().trim();o.querySelectorAll(".bonding-channel-item").forEach(c=>{const h=c.textContent.toLowerCase();c.style.display=h.includes(n)?"flex":"none"})}),It(),new MutationObserver((l,n)=>{document.body.contains(o)||(q&&clearInterval(q),ae&&clearInterval(ae),n.disconnect())}).observe(document.body,{childList:!0,subtree:!0});async function ct(){try{const[l,n]=await Promise.all([Be("/bonding/channels").catch(()=>[]),Be("/bonding/colleagues").catch(()=>[])]);if(f=l,A=n,f.length>0){const t=localStorage.getItem("ci360_bonding_active_channel");t&&f.some(c=>c._id===t)?p=f.find(c=>c._id===t):p||(p=f.find(c=>c.name.includes("Lounge"))||f[0])}Je(),p&&await je(p._id)}catch(l){console.error("Failed to load bonding data",l)}}async function je(l,n=!1){if(l)try{localStorage.setItem("ci360_bonding_active_channel",l),r=await Be(`/bonding/channels/${l}/messages`),n?T():i()}catch(t){console.error("Failed to load messages",t)}}let pt=0;function It(){q&&clearInterval(q),q=setInterval(async()=>{try{if(!document.body.contains(o)){clearInterval(q);return}if(pt++,pt%2===0){const l=await Be("/bonding/channels").catch(()=>null);l&&JSON.stringify(l.map(n=>n._id+n.lastMessage?.sentAt))!==JSON.stringify(f.map(n=>n._id+n.lastMessage?.sentAt))&&(f=l,Je())}k==="chat"&&p?await je(p._id,!0):k==="lounge_games"&&await u(!0)}catch{}},3e3)}function Je(){const l=o.querySelector("#bonding-group-list"),n=o.querySelector("#bonding-direct-list");if(!l||!n)return;const t=f.filter(h=>h.type==="group"),c=f.filter(h=>h.type==="direct");if(t.length===0)l.innerHTML='<div class="bonding-empty-text">No group lounges yet. Click + New Group to start one!</div>';else{const h=e?._id||e?.id,P=d==="superadmin"||e?.role==="superadmin";l.innerHTML=t.map(E=>{const Y=p&&p._id===E._id,N=E.createdBy&&E.createdBy.userId&&String(E.createdBy.userId)===String(h)||P;return`
          <div class="bonding-channel-item ${Y?"active":""}" data-channel-id="${E._id}">
            <div class="bonding-channel-icon">${E.avatar||"👥"}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${y(E.name)}</div>
              <div class="bonding-channel-preview">${y(E.lastMessage?.content||"No messages yet")}</div>
            </div>
            
            ${N?`
              <button class="bonding-channel-del-btn" data-channel-id="${E._id}" title="Delete Group (Creator only)">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            `:`
              <button class="bonding-channel-leave-btn" data-channel-id="${E._id}" title="Leave Group">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
              </button>
            `}
          </div>
        `}).join("")}c.length===0?n.innerHTML='<div class="bonding-empty-text">No direct messages yet. Click + New Chat to start a conversation!</div>':n.innerHTML=c.map(h=>{const P=p&&p._id===h._id,E=h.displayName||h.name||"Colleague",Y=E.slice(0,1).toUpperCase();return`
          <div class="bonding-channel-item ${P?"active":""}" data-channel-id="${h._id}">
            <div class="bonding-channel-avatar">${Y}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${y(E)}</div>
              <div class="bonding-channel-preview">${y(h.lastMessage?.content||"Say hello...")}</div>
            </div>
            <button class="bonding-channel-del-btn" data-channel-id="${h._id}" title="Delete 1-on-1 Chat">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        `}).join(""),vt()}function vt(){const l=o.querySelectorAll(".bonding-channel-item");l.forEach(n=>{n.onclick=async t=>{if(t.target.closest(".bonding-channel-del-btn")||t.target.closest(".bonding-channel-leave-btn"))return;const c=n.dataset.channelId,h=f.find(P=>P._id===c);if(h){p=h,l.forEach(E=>E.classList.remove("active")),n.classList.add("active");const P=o.querySelector("#bonding-chat-main-wrap");P&&(P.classList.remove("mobile-view-sidebar"),P.classList.add("mobile-view-chat")),Ee(),await je(h._id)}}}),o.querySelectorAll(".bonding-channel-leave-btn").forEach(n=>{n.onclick=async t=>{t.stopPropagation();const c=n.dataset.channelId,P=f.find(E=>E._id===c)?.name||"this group";if(confirm(`Are you sure you want to leave the group "${P}"?`))try{n.disabled=!0,await we(`/bonding/channels/${c}/leave`,{}),$(`You left "${P}"`,"info"),f=f.filter(E=>E._id!==c),p&&p._id===c&&(p=f.find(E=>E.type==="group")||f[0]||null,Ee(),p&&await je(p._id)),Je()}catch(E){$(E.message||"Failed to leave group","error"),n.disabled=!1}}}),o.querySelectorAll(".bonding-channel-del-btn").forEach(n=>{n.onclick=async t=>{t.stopPropagation();const c=n.dataset.channelId,h=f.find(Y=>Y._id===c),P=h&&h.type==="direct",E=P?"this 1-on-1 chat":`the group "${h?.name||""}"`;if(confirm(`Are you sure you want to delete ${E}? All messages will be permanently removed.`))try{n.disabled=!0,await at(`/bonding/channels/${c}`),$(P?"1-on-1 chat deleted":"Group deleted","success"),f=f.filter(Y=>Y._id!==c),p&&p._id===c&&(p=f[0]||null,Ee(),p&&await je(p._id)),Je()}catch(Y){$(Y.message||"Failed to delete conversation","error"),n.disabled=!1}}}),o.querySelector("#btn-create-group")?.addEventListener("click",g),o.querySelector("#btn-new-direct-chat")?.addEventListener("click",j)}function Ee(){const l=o.querySelector("#bonding-chat-panel");if(!l)return;if(!p){l.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">💬</div>
          <h4>Select a Conversation</h4>
          <p>Choose a group lounge or direct message on the left to start chatting with your colleagues.</p>
        </div>
      `;return}const n=y(p.displayName||p.name),t=(p.members||[]).length,c=p.type==="group",h=e?._id||e?.id,P=c?null:(p.members||[]).find(N=>N.userId?.toString()!==h?.toString()),E=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(h),Y=d==="superadmin"||e?.role==="superadmin",W=E||Y;l.innerHTML=`
      <div class="bonding-chat-header">
        <div class="bonding-chat-header-info">
          <button type="button" class="bonding-header-btn mobile-back-channels-btn" id="btn-mobile-back-channels" title="Back to All Chats">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span>Chats</span>
          </button>
          <div class="bonding-chat-header-avatar">${c?p.avatar||"👥":"👤"}</div>
          <div class="bonding-chat-header-titles">
            <div class="bonding-chat-title">${n}</div>
            <div class="bonding-chat-sub">
              ${c?`<span>${t} members</span> · <span>${y(p.description||"Public Lounge")}</span>`:'<span>Direct Chat</span> · <span class="status-online">🟢 Active</span>'}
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

          ${c?`
            <button class="bonding-header-btn" id="btn-manage-members">
              <span>👥</span> <span>Members (${t})</span>
            </button>
            ${W?`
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
        ${Ke()}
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
    `,mt(P),ye(P),st(),x()}function Ke(){if(!r||r.length===0)return`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">👋</div>
          <h4>No messages yet</h4>
          <p>Be the first to say hello or challenge a colleague to a multiplayer game!</p>
        </div>
      `;const l=e?._id||e?.id;return r.map(n=>{const t=n.sender&&n.sender.userId&&l&&n.sender.userId.toString()===l.toString();if(n.type==="system")return`
          <div class="bonding-msg-system" data-msg-id="${n._id}">
            <span>ℹ️</span> <span>${y(n.content)}</span>
            <button class="bonding-msg-del-btn mini" data-msg-id="${n._id}" title="Delete Message">&times;</button>
          </div>
        `;if(n.type==="challenge"&&n.challengeData){const E=n.challengeData,Y=E.gameTitle||"Game Challenge",W=E.gameType||"dotsboxes",N=W==="dotsboxes"?"🎮":W==="ludo"?"🎲":W==="chess"?"♟️":"❌",M=E.gameState?.invitationId,B=E.targetUserId?.toString(),te=n.sender?.userId?.toString(),K=l&&B===l.toString(),ne=l&&te===l.toString();return`
          <div class="bonding-msg-row ${t?"self":"other"}" data-msg-id="${n._id}">
            <div class="bonding-msg-avatar" title="${y(n.sender?.name||"Teammate")}">
              ${(n.sender?.name||"U").slice(0,1).toUpperCase()}
            </div>
            <div class="bonding-msg-bubble-wrap">
              <div class="bonding-msg-meta">
                <span class="bonding-msg-time">${L(n.createdAt)}</span>
                <button class="bonding-msg-del-btn" data-msg-id="${n._id}" title="Delete Challenge Message">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>

              <!-- Interactive Game Card -->
              <div class="bonding-game-card-bubble">
                <div class="game-bubble-top">
                  <div class="game-bubble-icon">${N}</div>
                  <div class="game-bubble-details">
                    <h4 class="game-bubble-title">${y(Y)}</h4>
                    <p class="game-bubble-desc">${y(n.content)}</p>
                  </div>
                </div>

                <div class="game-bubble-status">
                  ${E.status==="pending"?'<span class="badge amber">⏳ Awaiting Response</span>':E.status==="active"||E.status==="accepted"?'<span class="badge green">🟢 Match Active</span>':E.status==="declined"?'<span class="badge red">❌ Challenge Declined</span>':E.status==="cancelled"?'<span class="badge gray">🚫 Challenge Cancelled</span>':`<span class="badge gray">${y(E.status?.toUpperCase()||"COMPLETED")}</span>`}
                </div>

                <div class="game-bubble-actions">
                  ${E.status==="pending"&&K?`
                      <button class="game-btn-accept btn-respond-invite" data-invite-id="${M}" data-action="accept">
                        ⚔️ Accept Challenge
                      </button>
                      <button class="game-btn-decline btn-respond-invite" data-invite-id="${M}" data-action="decline">
                        Decline
                      </button>
                    `:E.status==="pending"&&ne?`
                        <div class="game-pending-text">Waiting for opponent to accept...</div>
                        <button class="game-btn-cancel btn-respond-invite" data-invite-id="${M}" data-action="cancel">
                          Cancel
                        </button>
                      `:E.status==="declined"||E.status==="cancelled"?`
                        <div class="game-pending-text" style="font-size:11.5px;color:var(--text-3);font-style:italic;">
                          ${E.status==="declined"?"Challenge was declined":"Challenge was cancelled"}
                        </div>
                      `:`
                        <button class="game-btn-play btn-launch-match-from-card" data-match-id="${E.gameState?.matchId||""}" data-invite-id="${M||""}">
                          🎮 Enter Match Arena
                        </button>
                      `}
                </div>
              </div>

              ${be(n)}
            </div>
          </div>
        `}const c=y(n.sender?.name||"Teammate"),h=L(n.createdAt),P=be(n);return`
        <div class="bonding-msg-row ${t?"self":"other"}" data-msg-id="${n._id}">
          <div class="bonding-msg-avatar" title="${c}">${c.slice(0,1).toUpperCase()}</div>
          <div class="bonding-msg-bubble-wrap">
            <div class="bonding-msg-meta">
              <span class="bonding-msg-time">${h}</span>
              <button class="bonding-msg-del-btn" data-msg-id="${n._id}" title="Delete Message">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
            <div class="bonding-msg-bubble">
              ${y(n.content).replace(/\n/g,"<br/>")}
            </div>
            ${P}
          </div>
        </div>
      `}).join("")}function be(l){const n=l.reactions||[];return!n||n.length===0?"":`
      <div class="bonding-reactions-row">
        ${n.map(c=>{const h=e?._id||e?.id;return`
        <button class="bonding-rxn-tag ${(c.users||[]).some(E=>E.toString()===h?.toString())?"active":""}" data-msg-id="${l._id}" data-emoji="${c.emoji}">
          <span>${c.emoji}</span> <span>${c.users?c.users.length:1}</span>
        </button>
      `}).join("")}
      </div>
    `}function mt(l){const n=o.querySelector("#btn-mobile-back-channels");n&&(n.onclick=W=>{W.stopPropagation();const N=o.querySelector("#bonding-chat-main-wrap");N&&(N.classList.remove("mobile-view-chat"),N.classList.add("mobile-view-sidebar"))});const t=o.querySelector("#btn-chat-challenge");t&&(t.onclick=()=>{l?I(null,l.userId||l._id):I()});const c=o.querySelector("#btn-manage-members");c&&(c.onclick=H);const h=o.querySelector("#btn-delete-group");h&&(h.onclick=F);const P=o.querySelector("#btn-leave-group");P&&(P.onclick=_);const E=o.querySelector("#btn-delete-direct");E&&(E.onclick=async()=>{if(p&&confirm("Are you sure you want to delete this 1-on-1 chat? All messages will be permanently removed."))try{E.disabled=!0,await at(`/bonding/channels/${p._id}`),$("1-on-1 chat deleted successfully","success");const W=p._id;f=f.filter(N=>N._id!==W),p=f[0]||null,Je(),Ee(),p&&await je(p._id)}catch(W){$(W.message||"Could not delete 1-on-1 chat","error"),E.disabled=!1}});const Y=o.querySelector("#btn-clear-chat");Y&&(Y.onclick=async()=>{if(p&&confirm("Are you sure you want to clear all messages in this conversation?"))try{Y.disabled=!0,await at(`/bonding/channels/${p._id}/messages`),$("Chat messages cleared","success"),r=[],i()}catch(W){$(W.message||"Could not clear chat messages","error")}finally{Y.disabled=!1}})}function ye(l){const n=o.querySelector("#bonding-message-input"),t=o.querySelector("#btn-send-message"),c=o.querySelector("#btn-quick-emoji"),h=o.querySelector("#btn-input-challenge");n&&n.addEventListener("keydown",P=>{P.key==="Enter"&&!P.shiftKey&&(P.preventDefault(),lt())}),t&&(t.onclick=lt),h&&(h.onclick=()=>{l?I(null,l.userId||l._id):I()}),c&&(c.onclick=P=>{P.stopPropagation(),n&&O(c,E=>{const Y=n.selectionStart??n.value.length,W=n.selectionEnd??n.value.length,N=n.value;n.value=N.substring(0,Y)+E+N.substring(W),n.focus();const M=Y+E.length;try{n.setSelectionRange(M,M)}catch{}})})}function st(){o.querySelectorAll(".btn-respond-invite").forEach(c=>{c.onclick=async()=>{const h=c.dataset.inviteId,P=c.dataset.action;await w(h,P)}}),o.querySelectorAll(".btn-launch-match-from-card").forEach(c=>{c.onclick=async()=>{const h=c.dataset.matchId,P=c.dataset.inviteId;if(h){z(h);return}try{c.disabled=!0;const E=await Be("/bonding/invitations"),W=(E.incoming||[]).concat(E.sent||[]).find(B=>B._id===P||B.matchId&&B.matchId.toString()===P);if(W&&W.matchId){z(W.matchId);return}const M=(await Be("/bonding/matches").catch(()=>[])||[]).find(B=>B.invitationId===P||B._id===P);if(M){z(M._id);return}$("Match has not started yet or has finished","warning")}catch(E){$(E.message||"Could not load match","error")}finally{c.disabled=!1}}}),o.querySelectorAll(".bonding-msg-del-btn").forEach(c=>{c.onclick=async h=>{h.stopPropagation();const P=c.dataset.msgId;if(confirm("Are you sure you want to delete this message?"))try{c.disabled=!0,await at(`/bonding/messages/${P}`),r=r.filter(E=>E._id!==P),T(),$("Message deleted","success")}catch(E){$(E.message||"Failed to delete message","error"),c.disabled=!1}}}),o.querySelectorAll(".bonding-rxn-tag").forEach(c=>{c.onclick=async()=>{const h=c.dataset.msgId,P=c.dataset.emoji;await ft(h,P)}}),o.querySelectorAll(".bonding-add-rxn-btn").forEach(c=>{c.onclick=h=>{const P=c.dataset.msgId;m(h.currentTarget,async E=>{await ft(P,E)})}})}async function lt(){const l=o.querySelector("#bonding-message-input");if(!l||!p||R)return;const n=l.value.trim();if(n)try{R=!0,l.value="";const t=await we(`/bonding/channels/${p._id}/messages`,{content:n,type:"text"});r.push(t),i(),x()}catch(t){$(t.message||"Failed to send message","error")}finally{R=!1,l.focus()}}async function ft(l,n){try{const t=await we(`/bonding/messages/${l}/react`,{emoji:n}),c=r.find(h=>h._id===l);c&&(c.reactions=t,T())}catch(t){$(t.message||"Failed to react","error")}}function x(){const l=o.querySelector("#bonding-messages-feed");l&&(l.scrollTop=l.scrollHeight)}function T(){const l=o.querySelector("#bonding-messages-feed");if(!l)return;const n=l.scrollHeight-l.scrollTop<=l.clientHeight+80;l.innerHTML=Ke(),st(),n&&x()}function i(){const l=o.querySelector("#bonding-messages-feed");l&&(l.innerHTML=Ke(),st())}async function u(l=!1){const n=o.querySelector("#bonding-lounge-main-wrap");if(n){l||(n.innerHTML='<div class="bonding-loading-text" style="padding:40px;text-align:center">Loading Games Arena & Live Matches...</div>');try{const t=await Be("/bonding/games/overview");Z=t;const c=t.myStats||{},h=t.availableGames||[],P=t.incomingChallenges||[],E=t.sentChallenges||[],Y=t.activeMatches||[],W=t.recentMatches||[],N=e?._id||e?.id;n.innerHTML=`
        <div class="lounge-container">
          <!-- Top Stats Ribbon -->
          <div class="lounge-stats-ribbon">
            <div class="lounge-stat-card">
              <span class="stat-num">${c.gamesPlayed||0}</span>
              <span class="stat-lbl">Matches Played</span>
            </div>
            <div class="lounge-stat-card highlight">
              <span class="stat-num">${c.wins||0}</span>
              <span class="stat-lbl">Victories 🏆</span>
            </div>
            <div class="lounge-stat-card">
              <span class="stat-num">${c.losses||0}</span>
              <span class="stat-lbl">Losses</span>
            </div>
            <div class="lounge-stat-card">
              <span class="stat-num">${c.draws||0}</span>
              <span class="stat-lbl">Draws</span>
            </div>
            <div class="lounge-stat-card">
              <span class="stat-num">${c.gamesPlayed>0?Math.round((c.wins||0)/c.gamesPlayed*100):0}%</span>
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
              ${h.map(M=>`
                <div class="lounge-game-card" data-game-id="${M.id}">
                  <div class="game-card-icon">${M.icon}</div>
                  <div class="game-card-content">
                    <h4 class="game-card-title">${y(M.name)}</h4>
                    <p class="game-card-desc">${y(M.desc)}</p>
                    <div class="game-card-meta">
                      <span class="meta-pill">⏱️ ${M.duration}</span>
                      ${M.id==="ludo"||M.id==="dotsboxes"?`<span class="meta-pill">👥 Up to 4 Players</span><span class="meta-pill">${M.id==="dotsboxes"?"🎮 16 Boxes Grid":"🎯 4 Pawns / Base"}</span>`:'<span class="meta-pill">👥 2 Players</span>'}
                    </div>
                  </div>
                  <button class="lounge-card-challenge-btn btn-challenge-game" data-game-id="${M.id}" data-game-title="${y(M.name)}">
                    ${M.id==="dotsboxes"?"⚔️ Play Dots & Boxes (2P–4P)":M.id==="ludo"?"⚔️ Play Ludo (2P–4P)":"⚔️ Challenge Employee"}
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
                <span class="badge blue">${P.length+E.length} Total</span>
              </div>

              <!-- Incoming -->
              <h5 class="sub-box-title">Incoming Challenges (${P.length})</h5>
              ${P.length===0?'<div class="box-empty-text">No incoming challenges waiting. Start one with a teammate!</div>':`
                  <div class="lounge-invites-list">
                    ${P.map(M=>`
                      <div class="lounge-invite-item incoming">
                        <div class="invite-left">
                          <div class="invite-avatar">${(M.sender.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${y(M.gameTitle)}</span>
                            <span class="invite-sender">from <strong>${y(M.sender.name)}</strong> (${y(M.sender.role)})</span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <button class="btn-invite-accept btn-respond-invite" data-invite-id="${M._id}" data-action="accept">
                            Accept ⚔️
                          </button>
                          <button class="btn-invite-decline btn-respond-invite" data-invite-id="${M._id}" data-action="decline">
                            Decline
                          </button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `}

              <!-- Sent -->
              <h5 class="sub-box-title" style="margin-top: 18px;">Sent Challenges (${E.length})</h5>
              ${E.length===0?'<div class="box-empty-text">No pending outgoing invitations.</div>':`
                  <div class="lounge-invites-list">
                    ${E.map(M=>`
                      <div class="lounge-invite-item outgoing">
                        <div class="invite-left">
                          <div class="invite-avatar">${(M.recipient.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${y(M.gameTitle)}</span>
                            <span class="invite-sender">sent to <strong>${y(M.recipient.name)}</strong></span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <span class="badge amber">Pending</span>
                          <button class="btn-invite-cancel btn-respond-invite" data-invite-id="${M._id}" data-action="cancel">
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
                <span class="badge green">${Y.length} Live</span>
              </div>

              ${Y.length===0?'<div class="box-empty-text" style="padding: 24px 0">No active matches in progress right now. Accept an invitation or challenge a teammate to begin!</div>':`
                  <div class="lounge-active-matches-list">
                    ${Y.map(M=>{const te=(M.players||M.gameState?.players||[M.player1,M.player2].filter(Boolean)).filter(re=>re.userId&&re.userId.toString()!==N?.toString()),K=M.player1?.userId?.toString()===N?.toString()?M.player2:M.player1,ne=te.length>0?te.map(re=>y(re.name)).join(", "):K?.name?y(K.name):"Colleagues",X=N&&M.currentTurnUserId&&M.currentTurnUserId.toString()===N.toString();return`
                        <div class="lounge-active-match-card ${X?"turn-active":""}">
                          <div class="active-match-left">
                            <span class="match-game-icon">${M.gameType==="dotsboxes"?"🎮":M.gameType==="ludo"?"🎲":M.gameType==="chess"?"♟️":"❌"}</span>
                            <div>
                              <div class="match-game-title">${y(M.gameTitle)}</div>
                              <div class="match-opp-text">Opponent(s): <strong>${ne}</strong></div>
                            </div>
                          </div>

                          <div class="active-match-right">
                            <span class="match-turn-tag ${X?"my-turn":"wait"}">
                              ${X?"⚡ Your Turn!":"⏳ Opponent Turn"}
                            </span>
                            <button class="btn-resume-match" data-match-id="${M._id}">
                              Resume Match 🎮
                            </button>
                            <button class="btn-delete-match" data-match-id="${M._id}" title="Delete Match">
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
              ${W.length>0?`
                <button class="btn-clear-matches" id="btn-clear-matches" title="Clear all completed matches">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  <span>Clear History</span>
                </button>
              `:""}
            </div>

            ${W.length===0?'<div class="box-empty-text">No recently completed matches found.</div>':`
                <div class="lounge-recent-matches-grid">
                  ${W.map(M=>{const te=N&&M.player1.userId.toString()===N.toString()?M.player2:M.player1,K=N&&M.winnerId&&M.winnerId.toString()===N.toString(),ne=M.status==="draw";return`
                      <div class="recent-match-card">
                        <div class="recent-card-head">
                          <span class="recent-game-title">${y(M.gameTitle)}</span>
                          <span class="recent-date">${L(M.completedAt||M.updatedAt)}</span>
                          <button class="btn-delete-match mini" data-match-id="${M._id}" title="Delete Match Record">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                        <div class="recent-card-body">
                          <div>Opponent: <strong>${y(te.name)}</strong></div>
                          <div class="recent-outcome ${K?"win":ne?"draw":"loss"}">
                            ${K?"🏆 VICTORY":ne?"🤝 DRAW":"DEFEAT"}
                            <span style="font-size:11px;font-weight:normal;color:var(--text-3)">(${y(M.winningReason||M.status)})</span>
                          </div>
                        </div>
                        <div style="display:flex;gap:8px;margin-top:4px;">
                          <button class="btn-recent-rematch" data-match-id="${M._id}" style="flex:1;">
                            🔄 Rematch
                          </button>
                          <button class="btn-delete-match text-btn" data-match-id="${M._id}" title="Delete Match Record">
                            Delete
                          </button>
                        </div>
                      </div>
                    `}).join("")}
                </div>
              `}
          </div>
        </div>
      `,C()}catch(t){n.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">⚠️</div>
          <h4>Failed to load Games Arena</h4>
          <p>${y(t.message)}</p>
        </div>
      `}}}function C(){o.querySelectorAll(".btn-challenge-game").forEach(n=>{n.onclick=()=>{const t=n.dataset.gameId;I(t)}}),o.querySelectorAll(".btn-respond-invite").forEach(n=>{n.onclick=async()=>{const t=n.dataset.inviteId,c=n.dataset.action;await w(t,c),await u()}}),o.querySelectorAll(".btn-resume-match").forEach(n=>{n.onclick=()=>{const t=n.dataset.matchId;z(t)}}),o.querySelectorAll(".btn-recent-rematch").forEach(n=>{n.onclick=async()=>{const t=n.dataset.matchId;try{n.disabled=!0;const c=await we(`/bonding/matches/${t}/action`,{action:"rematch"});c.match&&($("Rematch created! Opening arena ⚔️","success"),z(c.match._id))}catch(c){$(c.message||"Could not start rematch","error")}finally{n.disabled=!1}}}),o.querySelectorAll(".btn-delete-match").forEach(n=>{n.onclick=async t=>{t.stopPropagation();const c=n.dataset.matchId;if(confirm("Are you sure you want to delete this match record?"))try{n.disabled=!0,await at(`/bonding/matches/${c}`),$("Match deleted successfully","success"),await u()}catch(h){$(h.message||"Failed to delete match","error")}finally{n.disabled=!1}}});const l=o.querySelector("#btn-clear-matches");l&&(l.onclick=async()=>{if(confirm("Are you sure you want to delete all completed matches in history?"))try{l.disabled=!0,await at("/bonding/matches?filter=completed"),$("Completed matches history cleared","success"),await u()}catch(n){$(n.message||"Failed to clear matches","error")}finally{l.disabled=!1}})}function I(l=null,n=null){const t=o.querySelector("#bonding-modals-root"),c=e?._id||e?.id,h=new Set(["employee","admin","superadmin"]),P=A.filter(K=>!K.isSelf&&K._id.toString()!==c?.toString()&&h.has(K.role));let E=l||"dotsboxes",Y=n?n.toString():null,W=2,N=Y?[Y]:[],M="none";function B(){const K=P.find(me=>me._id.toString()===Y),ne=E==="dotsboxes"||E==="ludo",X=W-1,re=N.length===X;t.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card challenge-flow-modal">
            <div class="bonding-modal-header">
              <h3>⚔️ ${E==="dotsboxes"?"Play Dots & Boxes (2P, 3P, 4P)":E==="ludo"?"Play Ludo (2P, 3P, 4P)":"Multiplayer Game Challenge"}</h3>
              <button class="bonding-modal-close">&times;</button>
            </div>

            <div class="bonding-modal-body">
              <!-- Step 1: Select Game -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">Step 1 — Choose Game</div>
                <div class="game-select-pills">
                  <button class="game-pill-btn ${E==="dotsboxes"?"active":""}" data-game="dotsboxes">
                    <span>🎮</span> <span>Dots & Boxes</span>
                  </button>
                  <button class="game-pill-btn ${E==="ludo"?"active":""}" data-game="ludo">
                    <span>🎲</span> <span>Ludo Royale</span>
                  </button>
                  <button class="game-pill-btn ${E==="tictactoe"?"active":""}" data-game="tictactoe">
                    <span>❌</span> <span>Tic-Tac-Toe</span>
                  </button>
                </div>
              </div>

              <!-- MULTIPLAYER: Step 2 Player Count Selector (2P, 3P, 4P) -->
              ${ne?`
                <div class="flow-step-box">
                  <div class="flow-step-lbl">Step 2 — Select Player Mode</div>
                  <div class="ludo-mode-pills">
                    <button class="ludo-mode-btn ${W===2?"active":""}" data-count="2">
                      👥 2P Duel (1v1)
                    </button>
                    <button class="ludo-mode-btn ${W===3?"active":""}" data-count="3">
                      ⚔️ 3P Battle (3 Players)
                    </button>
                    <button class="ludo-mode-btn ${W===4?"active":""}" data-count="4">
                      👑 4P Royale (4 Players)
                    </button>
                  </div>
                </div>
              `:""}

              <!-- Step: Opponent Selection -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">
                  ${ne?`Step ${ne?3:2} — Select Colleagues to Play With (${N.length}/${X} Selected) *`:"Step 2 — Select Employee to Challenge *"}
                </div>
                <div class="emp-search-wrap">
                  <input type="text" id="flow-emp-search" placeholder="🔍 Search employee by name or role..." class="bonding-input" />
                </div>

                <div class="eligible-emp-list" id="eligible-emp-list-wrap">
                  ${P.map(me=>{const ke=ne?N.includes(me._id.toString()):Y===me._id.toString();return`
                      <div class="eligible-emp-item ${ke?"selected":""}" data-user-id="${me._id}">
                        <div class="emp-item-avatar">${me.name.slice(0,1).toUpperCase()}</div>
                        <div class="emp-item-info">
                          <span class="emp-item-name">${y(me.name)}</span>
                          <span class="emp-item-role">${y(me.role==="superadmin"?"Superadmin":me.role==="admin"?"Admin":"Employee")} · ${y(me.email||"")}</span>
                        </div>
                        <button class="btn-select-opponent ${ke?"active":""}">
                          ${ke?"Selected ✓":"Select"}
                        </button>
                      </div>
                    `}).join("")}
                </div>
              </div>

              <!-- Confirmation Card -->
              <div class="flow-confirmation-card">
                <div class="confirm-head">Match Summary:</div>
                <div class="confirm-body">
                  <div><strong>Game:</strong> ${E==="dotsboxes"?`🎮 Dots & Boxes (${W} Players)`:E==="ludo"?`🎲 Ludo (${W} Players · 4 Pawns)`:"❌ Tic-Tac-Toe Challenge"}</div>
                  ${ne?`
                    <div><strong>Opponents:</strong> ${N.length>0?N.map(me=>{const ke=P.find(ee=>ee._id.toString()===me);return ke?`<strong>${y(ke.name)}</strong>`:"Colleague"}).join(", "):'<span style="color:#ef4444">⚠️ Please select '+X+" colleague(s)</span>"}</div>
                  `:`
                    <div><strong>Opponent:</strong> ${K?`<strong>${y(K.name)}</strong> (${y(K.role)})`:'<span style="color:#ef4444">⚠️ No employee selected yet</span>'}</div>
                  `}
                </div>
              </div>
            </div>

            <div class="bonding-modal-footer">
              <button class="bonding-btn-secondary" id="btn-cancel-challenge-flow">Cancel</button>
              <button class="bonding-btn-primary" id="btn-submit-challenge-flow" ${(ne?!re:!Y)?"disabled":""}>
                ${E==="dotsboxes"?`Start ${W}P Dots & Boxes 🎮`:E==="ludo"?`Start ${W}P Ludo Match 🎲`:"Send Challenge 🚀"}
              </button>
            </div>
          </div>
        </div>
      `,te()}function te(){t.querySelector(".bonding-modal-close").onclick=()=>{t.innerHTML=""},t.querySelector("#btn-cancel-challenge-flow").onclick=()=>{t.innerHTML=""},t.querySelectorAll(".game-pill-btn").forEach(X=>{X.onclick=()=>{E=X.dataset.game,B()}}),t.querySelectorAll(".ludo-mode-btn").forEach(X=>{X.onclick=()=>{W=Number(X.dataset.count),N=N.slice(0,W-1),B()}});const K=t.querySelector("#flow-emp-search");K&&(K.oninput=X=>{const re=X.target.value.toLowerCase().trim();t.querySelectorAll(".eligible-emp-item").forEach(me=>{const ke=me.textContent.toLowerCase();me.style.display=ke.includes(re)?"flex":"none"})}),t.querySelectorAll(".eligible-emp-item").forEach(X=>{X.onclick=()=>{const re=X.dataset.userId;if(E==="dotsboxes"||E==="ludo"){const ke=W-1;N.includes(re)?N=N.filter(ee=>ee!==re):N.length<ke?N.push(re):N[ke-1]=re}else Y=re;B()}});const ne=t.querySelector("#btn-submit-challenge-flow");ne&&(ne.onclick=async()=>{if(E==="dotsboxes"){const X=W-1;if(N.length<X){$(`Please select ${X} colleague(s) to play with`,"warning");return}try{ne.disabled=!0,ne.textContent="Launching Dots & Boxes...";const re=await we("/bonding/matches/instant-dotsboxes",{playerCount:W,targetUserIds:N});t.innerHTML="",$(`Dots & Boxes match started (${W} Players)! 🎮`,"success"),re&&re._id&&z(re._id)}catch(re){$(re.message||"Failed to start Dots & Boxes match","error"),ne.disabled=!1,ne.textContent=`Start ${W}P Dots & Boxes 🎮`}return}if(E==="ludo"){const X=W-1;if(N.length<X){$(`Please select ${X} colleague(s) to play with`,"warning");return}try{ne.disabled=!0,ne.textContent="Launching Match...";const re=await we("/bonding/matches/instant-ludo",{playerCount:W,targetUserIds:N});t.innerHTML="",$(`Ludo match started (${W} Players)! 🎲`,"success"),re&&re._id&&z(re._id)}catch(re){$(re.message||"Failed to start Ludo match","error"),ne.disabled=!1,ne.textContent=`Start ${W}P Ludo Match 🎲`}return}if(!Y){$("Please select an employee to challenge","warning");return}try{ne.disabled=!0,ne.textContent="Sending Challenge...",await we("/bonding/invitations",{gameType:E,targetUserId:Y,matchSettings:{timerMode:M},channelId:null}),$("Game challenge delivered to personal chat! Awaiting acceptance ⚔️","success"),t.innerHTML="",await loadChannels();const X=f.find(re=>re.type==="direct"&&re.members?.some(me=>(me.userId||me._id)?.toString()===Y));X?selectChannel(X):p&&await je(p._id),k==="lounge_games"&&await u()}catch(X){$(X.message||"Could not send challenge","error"),ne.disabled=!1,ne.textContent="Send Challenge 🚀"}})}B()}async function w(l,n){if(!(!l||!n))try{const t=await Jt(`/bonding/invitations/${l}/respond`,{action:n});n==="accept"?($("Challenge accepted! Entering match arena ⚔️","success"),t.match&&z(t.match._id)):n==="decline"?($("Challenge declined","info"),o.querySelectorAll(`[data-invite-id="${l}"]`).forEach(c=>{const h=c.closest(".lounge-invite-item")||c.closest(".bonding-msg-row");h&&h.remove()})):n==="cancel"&&($("Challenge cancelled","info"),o.querySelectorAll(`[data-invite-id="${l}"]`).forEach(c=>{const h=c.closest(".lounge-invite-item")||c.closest(".bonding-msg-row");h&&h.remove()})),p&&await je(p._id),k==="lounge_games"&&await u()}catch(t){$(t.message||"Action failed","error")}}async function z(l){if(!l)return;V=l,ae&&clearInterval(ae);const n=o.querySelector("#bonding-modals-root");let t=null,c=null,h=[],P="",E=null,Y=!1,W=!1,N=0;function M(ee){return ee?JSON.stringify({status:ee.status,turn:ee.currentTurnUserId?.toString(),turnColor:ee.turn,movesCount:ee.moves?.length,dice:ee.gameState?.dice,rolled:ee.gameState?.rolled,lastRoll:ee.gameState?.lastRoll,lastRollColor:ee.gameState?.lastRollColor,lastRollBy:ee.gameState?.lastRollBy,lastActionText:ee.gameState?.lastActionText,tokens:ee.gameState?.tokens,board:ee.gameState?.board,grid:ee.gameState?.grid,fen:ee.gameState?.fen,hLines:ee.gameState?.hLines,vLines:ee.gameState?.vLines,boxes:ee.gameState?.boxes,scores:ee.gameState?.scores,draw:ee.drawOfferedBy?.toString(),rematchOfferedBy:ee.rematchOfferedBy?.toString(),rematchDeclined:!!ee.rematchDeclined}):""}async function B(){try{return t=await Be(`/bonding/matches/${l}`),t}catch(ee){return $(ee.message||"Could not load match","error"),te(),null}}if(t=await B(),!t)return;P=M(t);function te(){ae&&clearInterval(ae),E&&clearTimeout(E),Y=!1,V=null,n.innerHTML="",k==="lounge_games"&&u(!0),p&&je(p._id,!0)}ae=setInterval(async()=>{if(!V||V!==l){clearInterval(ae);return}if(!(W&&Date.now()-N<2500))try{const ee=await Be(`/bonding/matches/${l}`);if(!ee)return;const Ie=M(ee);if(Ie!==P){if(P=Ie,t=ee,ee.rematchDeclined){$("Rematch was declined","info"),te();return}K()}}catch{}},800);function K(){if(!t)return;const ee=e?._id||e?.id,Ie=ee&&t.player1?.userId?.toString()===ee.toString(),ze=Ie?t.player1:t.player2||t.player1,ce=Ie&&t.player2||t.player1,fe=ee&&t.currentTurnUserId&&t.currentTurnUserId.toString()===ee.toString(),de=t.status!=="active";let Ae=[];t.gameState?.players&&Array.isArray(t.gameState.players)&&t.gameState.players.length>0?Ae=t.gameState.players:Ae=[t.player1,t.player2].filter(Boolean);const Re=[{emoji:"🐻",name:"Gentle Bear"},{emoji:"🦌",name:"Clever Deer"},{emoji:"🦊",name:"Swift Fox"},{emoji:"🦁",name:"Mighty Lion"}];n.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card game-arena-modal arena-split-layout">
            <!-- Dedicated Top-Right Close Button -->
            <button class="arena-close-btn" id="btn-close-arena" title="Exit Match">&times;</button>

            <!-- Left Sidebar Panel with Players & Controls -->
            <aside class="arena-sidebar-panel">
              <div class="arena-sidebar-players">
                ${Ae.map((ue,Ne)=>{const Oe=Re[Ne]||{emoji:"🎮",name:"Challenger"},Fe=ue.userId&&ee&&ue.userId.toString()===ee.toString();let De=!1,Me="✕";if(t.gameType==="tictactoe"){const le=ue.assignedRole||(Ne===0?"X":"O");De=(t.turn===le||t.currentTurnUserId&&ue.userId&&t.currentTurnUserId.toString()===ue.userId.toString())&&!de,Me=le==="O"?"◯":"✕"}else if(t.gameType==="dotsboxes"){const le=t.turn||t.gameState?.turnColor;De=(ue.color&&ue.color===le||t.gameState?.turnIndex!==void 0&&t.gameState.turnIndex===Ne||t.currentTurnUserId&&ue.userId&&t.currentTurnUserId.toString()===ue.userId.toString())&&!de,Me="⏹"}else if(t.gameType==="ludo"){const le=t.turn||t.gameState?.turnColor;De=(ue.color&&ue.color===le||t.currentTurnUserId&&ue.userId&&t.currentTurnUserId.toString()===ue.userId.toString())&&!de,Me="🎲"}else{const le=ue.assignedRole||(Ne===0?"white":"black");De=(t.turn===le||t.currentTurnUserId&&ue.userId&&t.currentTurnUserId.toString()===ue.userId.toString())&&!de,Me="♟"}let D="";t.gameType==="dotsboxes"&&t.gameState?.scores?D=` · ${t.gameState.scores[ue.color]||0} pts`:t.gameType==="ludo"&&t.gameState?.tokens&&(D=` · ${(t.gameState.tokens[ue.color]||[]).filter(Pe=>Pe.step>=57).length}/4 Home`);const U=ue.name?ue.name:Oe.name,b=Fe?"You":"Opponent";return`
                    <div class="game-sidebar-player-row ${De?"active-turn":""}">
                      <div class="turn-indicator-slot">
                        ${De?`
                          <div class="turn-pointer-pill">
                            <span class="pill-sym">${Me}</span>
                            <span class="pill-txt">Turn</span>
                          </div>
                        `:""}
                      </div>
                      <div class="game-player-avatar-circle p-color-${Ne}">
                        <span class="avatar-emoji">${Oe.emoji}</span>
                      </div>
                      <div class="game-player-meta">
                        <div class="game-player-name" title="${y(U)}">${y(U)}</div>
                        <div class="game-player-role">${b}${D}</div>
                      </div>
                    </div>
                  `}).join("")}
              </div>

              <!-- Sidebar Bottom Footer -->
              <div class="arena-sidebar-footer">
                <div class="game-code-display">Game code: <strong>${(t._id||"7370").slice(-4).toUpperCase()}</strong></div>
                <div class="arena-sidebar-divider"></div>
                <div class="arena-sidebar-actions">
                  ${de?`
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
              ${t.drawOfferedBy&&t.drawOfferedBy.toString()!==ee?.toString()&&!de?`
                <div class="arena-draw-offer-banner">
                  <span>🤝 ${y(ce?.name||"Opponent")} has offered a draw. Accept?</span>
                  <div style="display:flex;gap:8px;">
                    <button class="btn-accept-draw" id="btn-confirm-accept-draw">Accept Draw</button>
                    <button class="btn-decline-draw" id="btn-confirm-decline-draw">Decline</button>
                  </div>
                </div>
              `:""}

              <!-- Main Playing Board -->
              <div class="arena-board-wrap">
                ${t.gameType==="dotsboxes"?ne(Ie):""}
                ${t.gameType==="chess"?X(Ie):""}
                ${t.gameType==="tictactoe"?re():""}
                ${t.gameType==="ludo"?me(Ie):""}
              </div>

              <!-- Match Result Banner (When finished) -->
              ${de?`
                <div class="arena-game-over-banner">
                  <div class="game-over-icon">${t.winnerId&&t.winnerId.toString()===ee?.toString()?"🏆":t.status==="draw"?"🤝":"🎖️"}</div>
                  <div class="game-over-text">
                    <h4>${t.winnerId&&t.winnerId.toString()===ee?.toString()?"VICTORY!":t.status==="draw"?"STALEMATE / DRAW":`${y(t.winnerName)} Wins!`}</h4>
                    <p>Reason: ${y(t.winningReason||"Match concluded")}</p>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    ${t.rematchOfferedBy&&t.rematchOfferedBy.toString()===ee?.toString()?`
                      <div class="game-pending-text" style="font-size:12px;color:var(--text-2);padding:6px 12px;background:rgba(255,255,255,0.06);border-radius:var(--r-md);border:1px solid rgba(255,255,255,0.1);">
                        ⏳ Rematch requested. Waiting for opponent...
                      </div>
                    `:t.rematchOfferedBy?`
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
      `,ke(fe,Ie,ze)}function ne(ee,Ie,ze){const ce=t.gameState||{},fe=ce.rows||4,de=ce.cols||4,Ae=ce.players||[{...t.player1,color:"red",assignedRole:"red"},{...t.player2,color:"blue",assignedRole:"blue"}],Re=ce.activeColors||["red","blue"],ue=t.turn||ce.turnColor||"red",Ne=e?._id||e?.id,Fe=(Ae.find(ve=>ve.userId&&ve.userId.toString()===Ne?.toString())||Ae[0])?.color||(ee?"red":"blue"),De=Fe===ue&&t.status==="active",Me=ce.scores||{red:0,blue:0,green:0,amber:0},D=ce.hLines||Array(fe+1).fill(null).map(()=>Array(de).fill(null)),U=ce.vLines||Array(fe).fill(null).map(()=>Array(de+1).fill(null)),b=ce.boxes||Array(fe).fill(null).map(()=>Array(de).fill(null)),le={red:{name:"Red",hex:"#ef4444",light:"rgba(239,68,68,0.18)",border:"#f87171"},blue:{name:"Blue",hex:"#3b82f6",light:"rgba(59,130,246,0.18)",border:"#60a5fa"},green:{name:"Green",hex:"#10b981",light:"rgba(16,185,129,0.18)",border:"#34d399"},amber:{name:"Amber",hex:"#f59e0b",light:"rgba(245,158,11,0.18)",border:"#fbbf24"}},se=Ae.find(ve=>ve.color===ue),Pe=se?y(se.name):ue.toUpperCase();let G=[];for(let ve=0;ve<=fe*2;ve++)for(let he=0;he<=de*2;he++){const Le=ve%2===0,gt=he%2===0;if(Le&&gt)G.push(`
              <div class="dots-cell dot-intersection" data-r="${ve/2}" data-c="${he/2}">
                <span class="dots-dot"></span>
              </div>
            `);else if(Le&&!gt){const Ce=ve/2,_e=Math.floor(he/2),Se=D[Ce]&&D[Ce][_e],Q=!!Se,Ue=Se?.color||"",Te=De&&!Q&&t.status==="active";G.push(`
              <div 
                class="dots-cell dots-line h-line ${Q?"drawn color-"+Ue:""} ${Te?"clickable my-color-"+Fe:""}"
                data-type="h" 
                data-r="${Ce}" 
                data-c="${_e}"
                role="button"
                tabindex="${Te?"0":"-1"}"
                title="${Q?`Drawn by ${y(Se.player||Ue)}`:Te?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else if(!Le&&gt){const Ce=Math.floor(ve/2),_e=he/2,Se=U[Ce]&&U[Ce][_e],Q=!!Se,Ue=Se?.color||"",Te=De&&!Q&&t.status==="active";G.push(`
              <div 
                class="dots-cell dots-line v-line ${Q?"drawn color-"+Ue:""} ${Te?"clickable my-color-"+Fe:""}"
                data-type="v" 
                data-r="${Ce}" 
                data-c="${_e}"
                role="button"
                tabindex="${Te?"0":"-1"}"
                title="${Q?`Drawn by ${y(Se.player||Ue)}`:Te?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else{const Ce=Math.floor(ve/2),_e=Math.floor(he/2),Se=b[Ce]&&b[Ce][_e],Q=!!Se,Ue=Se?.owner||"",Te=Se?.ownerName?Se.ownerName.charAt(0).toUpperCase():Ue.charAt(0).toUpperCase();G.push(`
              <div class="dots-cell dots-box ${Q?"claimed color-"+Ue:""}" data-br="${Ce}" data-bc="${_e}">
                ${Q?`
                  <div class="dots-box-claim-badge">
                    <span class="box-owner-initial">${Te}</span>
                    <span class="box-score-tag">+1</span>
                  </div>
                `:""}
              </div>
            `)}}return`
        <div class="dotsboxes-arena-layout">
          <!-- Scoreboard Header for up to 4 Players -->
          <div class="dotsboxes-scoreboard">
            ${Re.map(ve=>{const he=Ae.find(_e=>_e.color===ve)||{name:le[ve].name},Le=ue===ve&&t.status==="active",gt=he.userId&&he.userId.toString()===Ne?.toString(),Ce=Me[ve]||0;return`
                <div class="dots-player-card ${ve} ${Le?"is-turn-active":""}">
                  <div class="dots-player-header">
                    <span class="dots-player-dot" style="background:${le[ve].hex}"></span>
                    <span class="dots-player-name">${y(he.name)} ${gt?"(You)":""}</span>
                    ${Le?'<span class="dots-turn-pill">TURN</span>':""}
                  </div>
                  <div class="dots-player-score">
                    <span class="score-val" style="color:${le[ve].hex}">${Ce}</span>
                    <span class="score-lbl">boxes</span>
                  </div>
                </div>
              `}).join("")}
          </div>

          <!-- Board Grid Container (9x9) -->
          <div class="dotsboxes-board-wrapper">
            <div class="dotsboxes-grid">
              ${G.join("")}
            </div>
          </div>

          <!-- Console & Status Bar -->
          <div class="dotsboxes-console-bar">
            <div class="dots-guidance ${De?"highlight":""}">
              ${De?`👉 It is your turn (<strong>${le[Fe].name}</strong>)! Click any open line between two dots to draw.`:`⏳ Waiting for <strong>${Pe}</strong> (<strong>${le[ue]?.name||ue}</strong>) to draw a line...`}
            </div>
            <div class="dots-caption">
              ${y(ce.lastActionText||"Connect 4 sides to claim a box and earn a bonus turn!")}
            </div>
          </div>
        </div>
      `}function X(ee){const Ie=t.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",ze=new Sa(Ie),ce=ee?t.player1.assignedRole==="white":t.player2.assignedRole==="white",fe={p:"♟",r:"♜",n:"♞",b:"♝",q:"♛",k:"♚",P:"♙",R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔"},de=ce?["a","b","c","d","e","f","g","h"]:["h","g","f","e","d","c","b","a"],Ae=ce?[8,7,6,5,4,3,2,1]:[1,2,3,4,5,6,7,8];let Re='<div class="chess-board-grid">';for(const Oe of Ae)for(const Fe of de){const De=`${Fe}${Oe}`,Me=ze.get(De),D=(Fe.charCodeAt(0)-97+Oe)%2!==0,U=c===De,b=h.includes(De),le=Me?Me.color==="w"?fe[Me.type.toUpperCase()]:fe[Me.type]:"";Re+=`
            <div class="chess-sq ${D?"light":"dark"} ${U?"selected":""} ${b?"legal-dot":""}" data-square="${De}">
              ${le?`<span class="chess-piece ${Me.color==="w"?"white-piece":"black-piece"}">${le}</span>`:""}
            </div>
          `}Re+="</div>";const Ne=(t.moves||[]).map(Oe=>`
        <span class="chess-move-token">${Oe.moveNum}. ${Oe.moveData?.san||""}</span>
      `).join(" ");return`
        <div class="chess-arena-layout">
          ${Re}
          <div class="chess-sidebar-notation">
            <div class="notation-head">Move Notation</div>
            <div class="notation-feed">${Ne||'<span class="muted">No moves yet</span>'}</div>
          </div>
        </div>
      `}function re(){const ee=t.gameState?.board||Array(9).fill(null),Ie=t.winningCells||[];return`
        <div class="ttt-modern-court">
          <div class="ttt-modern-grid">
            ${ee.map((ze,ce)=>{const fe=Ie.includes(ce);let de="";return ze==="X"?de=`
                  <svg class="ttt-svg-symbol x" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <line x1="15" y1="15" x2="43" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                    <line x1="43" y1="15" x2="15" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                  </svg>
                `:ze==="O"&&(de=`
                  <svg class="ttt-svg-symbol o" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <circle cx="29" cy="29" r="16" stroke="#FF2A5F" stroke-width="8" fill="none"/>
                  </svg>
                `),`
                <div class="ttt-cell ttt-modern-tile ${ze?"filled":"empty"} ${fe?"win-cell":""}" data-cell-idx="${ce}">
                  ${de}
                </div>
              `}).join("")}
          </div>
        </div>
      `}function me(ee,Ie,ze){const ce=t.gameState||{},fe=ce.activeColors||["red","green"],de=ce.players||[{...t.player1,color:"red",assignedRole:"red",isBot:!1},{...t.player2,color:"green",assignedRole:"green",isBot:!1}],Ae=ce.tokens||{},Re=s=>{const v=Ae[s]||(s==="red"?ce.p1Tokens:s==="green"?ce.p2Tokens:[])||[];return Array.from({length:4},(J,ie)=>v[ie]||{id:ie,step:-1})},ue=Re("red"),Ne=Re("green"),Oe=Re("yellow"),Fe=Re("blue"),De=e?._id||e?.id,D=(de.find(s=>s.userId&&s.userId.toString()===De?.toString())||de[0])?.color||(ee?"red":"green"),U=ce.turnColor||t.turn||"red",b=D===U&&t.status==="active",le=!!ce.rolled,se=ce.dice,Pe=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]],G=[[7,1],[7,2],[7,3],[7,4],[7,5]],ve=[[1,7],[2,7],[3,7],[4,7],[5,7]],he=[[7,13],[7,12],[7,11],[7,10],[7,9]],Le=[[13,7],[12,7],[11,7],[10,7],[9,7]],gt=[0,8,13,21,26,34,39,47];function Ce(s,v){return v<0?null:v>=56?s==="red"?[7,6]:s==="green"?[6,7]:s==="yellow"?[7,8]:[8,7]:s==="red"?v<=50?Pe[v]:G[v-51]:s==="green"?v<=50?Pe[(13+v)%52]:ve[v-51]:s==="yellow"?v<=50?Pe[(26+v)%52]:he[v-51]:v<=50?Pe[(39+v)%52]:Le[v-51]}function _e(s,v){return s!==D||!b||!le||!se||t.status!=="active"?!1:v.step===-1?se===6:v.step>=0&&v.step+se<=56}const Se={},Q=(s,v)=>{v.forEach(J=>{if(J.step>=0&&J.step<56){const ie=Ce(s,J.step);if(ie){const xe=ie[0]+","+ie[1];(Se[xe]=Se[xe]||[]).push({color:s,id:J.id,step:J.step,movable:_e(s,J)})}}})};fe.includes("red")&&Q("red",ue),fe.includes("green")&&Q("green",Ne),fe.includes("yellow")&&Q("yellow",Oe),fe.includes("blue")&&Q("blue",Fe);const Ue={};Pe.forEach(([s,v],J)=>{Ue[s+","+v]=J});const Te={};G.forEach(([s,v],J)=>{Te[s+","+v]=J+1});const Qe={};ve.forEach(([s,v],J)=>{Qe[s+","+v]=J+1});const ht={};he.forEach(([s,v],J)=>{ht[s+","+v]=J+1});const Ut={};Le.forEach(([s,v],J)=>{Ut[s+","+v]=J+1});const Ht=[];for(let s=0;s<15;s++)for(let v=0;v<15;v++){if(s<6&&v<6||s<6&&v>8||s>8&&v<6||s>8&&v>8||s>=6&&s<=8&&v>=6&&v<=8)continue;const J=s+","+v,ie=Ue[J],xe=ie!==void 0&&gt.includes(ie),ot=s===6&&v===1,bt=s===1&&v===8,nt=s===8&&v===13,Wt=s===13&&v===6,Ia=Te[J],Aa=Qe[J],Da=ht[J],_a=Ut[J];let xt="ludo-cell";ot?xt+=" cell-red-start":bt?xt+=" cell-green-start":nt?xt+=" cell-yellow-start":Wt?xt+=" cell-blue-start":Ia?xt+=" cell-red-stretch":Aa?xt+=" cell-green-stretch":Da?xt+=" cell-yellow-stretch":_a?xt+=" cell-blue-stretch":xe&&(xt+=" cell-safe-star");const Ea=Se[J]||[];Ht.push(`
            <div class="${xt}" style="grid-row:${s+1};grid-column:${v+1}" data-pos="${J}">
              ${xe?'<span class="cell-star-glyph">⭐</span>':""}
              ${ot||bt||nt||Wt?'<span class="cell-arrow-glyph">➔</span>':""}
              ${Ea.map(Dt=>`
                <div class="ludo-token token-${Dt.color} ${Dt.movable?"movable":""}" data-token-id="${Dt.id}" data-color="${Dt.color}" title="${Dt.color.toUpperCase()} Pawn ${Dt.id+1}">
                  <span>${Dt.id+1}</span>
                </div>
              `).join("")}
            </div>
          `)}function ea(s,v=!1){if(v||!s)return`
            <div class="ludo-direct-number-box num-prompt" role="img" aria-label="Dice ready">
              <span class="ludo-direct-num prompt-icon" style="font-size:30px;line-height:1;">🎲</span>
            </div>
          `;const J=Math.max(1,Math.min(6,Number(s)||1));return`
          <div class="ludo-direct-number-box num-${J}" role="img" aria-label="Number ${J}">
            <span class="ludo-direct-num">${J}</span>
          </div>
        `}function At(s,v,J,ie,xe){const ot=`${s}-yard`;if(!J)return`
            <div class="ludo-yard ${ot}">
              <div class="yard-box decorative">
                <div class="yard-title">${v} (Inactive)</div>
              </div>
            </div>
          `;const bt=xe.filter(nt=>nt.step===56).length;return`
          <div class="ludo-yard ${ot} ${U===s?"yard-active-turn":""}">
            <div class="yard-box">
              <div class="yard-title">
                <span>${v}</span>
                ${bt>0?`<span class="yard-home-badge" title="${bt} of 4 pawns reached Home!">👑 ${bt}/4 Home</span>`:""}
                ${ie?`<small class="yard-player-lbl">${y(ie.name)}${ie.isBot?" 🤖":""}</small>`:""}
              </div>
              <div class="yard-slots">
                ${xe.map((nt,Wt)=>`
                  <div class="yard-token-slot ${nt.step===56?"slot-home":""}">
                    ${nt.step===-1?`
                      <div class="ludo-token token-${s} ${_e(s,nt)?"movable":""}" data-token-id="${nt.id}" data-color="${s}" title="${s.toUpperCase()} Pawn ${nt.id+1}">
                        <span>${nt.id+1}</span>
                      </div>
                    `:nt.step===56?`
                      <div class="ludo-token token-reached-home token-${s}" title="${s.toUpperCase()} Pawn ${nt.id+1} Reached Home! 👑">
                        <span class="home-crown-mini">👑</span>
                        <span>${nt.id+1}</span>
                      </div>
                    `:`<span class="slot-empty">${Wt+1}</span>`}
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `}const Mt=de.find(s=>s.color==="red"),Gt=de.find(s=>s.color==="green"),ta=de.find(s=>s.color==="yellow"),aa=de.find(s=>s.color==="blue"),qt=de.find(s=>s.color===U)||(U==="red"?Mt:Gt),yt=qt?y(qt.name):U.toUpperCase(),na={red:"🔴",green:"🟢",yellow:"🟡",blue:"🔵"}[U]||"🔴",ut=!!(le&&(se||ce.lastRoll&&ce.lastRollColor===U)),kt=se||(ut?ce.lastRoll:null),Pt=b&&!ut&&t.status==="active",S=Re(D).filter(s=>_e(D,s));return`
        <div class="ludo-arena-layout">
          <div class="ludo-board-grid">
            <!-- 1. Red Base Yard (Top-Left 6x6) -->
            ${At("red","🔴 Red Base",fe.includes("red"),Mt,ue)}

            <!-- 2. Green Base Yard (Top-Right 6x6) -->
            ${At("green","🟢 Green Base",fe.includes("green"),Gt,Ne)}

            <!-- 3. Blue Base Yard (Bottom-Left 6x6) -->
            ${At("blue","🔵 Blue Base",fe.includes("blue"),aa,Fe)}

            <!-- 4. Yellow Base Yard (Bottom-Right 6x6) -->
            ${At("yellow","🟡 Yellow Base",fe.includes("yellow"),ta,Oe)}

            <!-- 5. Center Home Victory Zone (3x3) with celebratory crowned pawns -->
            <div class="ludo-center-home">
              <div class="home-triangle red-tri">
                ${ue.filter(s=>s.step===56).map(s=>`<div class="home-tri-pawn red" title="Red Pawn ${s.id+1} Home! 👑">👑${s.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle green-tri">
                ${Ne.filter(s=>s.step===56).map(s=>`<div class="home-tri-pawn green" title="Green Pawn ${s.id+1} Home! 👑">👑${s.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle yellow-tri">
                ${Oe.filter(s=>s.step===56).map(s=>`<div class="home-tri-pawn yellow" title="Yellow Pawn ${s.id+1} Home! 👑">👑${s.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle blue-tri">
                ${Fe.filter(s=>s.step===56).map(s=>`<div class="home-tri-pawn blue" title="Blue Pawn ${s.id+1} Home! 👑">👑${s.id+1}</div>`).join("")}
              </div>
              <div class="home-center-core">
                <span class="home-crown">🏆</span>
                <div class="home-finished-tokens">
                  ${[...ue.filter(s=>s.step===56).map(s=>({col:"red",id:s.id})),...Ne.filter(s=>s.step===56).map(s=>({col:"green",id:s.id})),...Oe.filter(s=>s.step===56).map(s=>({col:"yellow",id:s.id})),...Fe.filter(s=>s.step===56).map(s=>({col:"blue",id:s.id}))].map(s=>`
                    <div class="tok-home-champion ${s.col}" title="${s.col.toUpperCase()} Pawn ${s.id+1} Reached Home! 👑">
                      <span class="champ-crown">👑</span>
                      <span class="champ-num">${s.id+1}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            </div>

            <!-- 6. All Track Cells -->
            ${Ht.join("")}
          </div>

          <!-- Ludo Action & Interactive Dice Console -->
          <div class="ludo-interactive-console">
            <div class="ludo-dice-interactive-box">
              <div 
                class="ludo-3d-dice ${Pt?"clickable":""} ${ut?"just-rolled":""} border-${U}"
                id="btn-interactive-ludo-dice"
                role="button"
                tabindex="${Pt?"0":"-1"}"
                title="${Pt?"Tap dice to roll!":b?"Choose a pawn to move":ut?`${yt} rolled ${kt}`:`Waiting for ${yt} to roll`}"
                style="${Pt?"cursor:pointer;touch-action:manipulation;":""}"
              >
                ${ea(kt,!ut)}
              </div>
            </div>

            <div class="ludo-console-status-pane">
              <div class="ludo-turn-indicator-bar">
                <span class="ludo-turn-dot ${U}"></span>
                <span class="ludo-turn-player-tag">
                  <strong>${yt}</strong> (${U.toUpperCase()})
                </span>
                ${b?'<span class="badge green" style="font-size:10px;padding:2px 6px;">YOUR TURN</span>':`<span class="badge blue" style="font-size:10px;padding:2px 6px;">OPPONENT'S TURN</span>`}
              </div>

              <div class="ludo-guidance-message ${b&&ut?"highlight":""}">
                ${b&&!ut&&t.status==="active"?"👉 It is your turn! <strong>Click the dice</strong> to roll!":b&&ut&&t.status==="active"?S.length>0?S.length===1?`🎲 Rolled <strong>${kt}</strong>! Auto-advancing single pawn...`:`🎲 Rolled <strong>${kt}</strong>! Tap your <strong>glowing pawn</strong> to move!`:`🎲 Rolled <strong>${kt}</strong>. No legal moves possible — turn passing...`:t.status==="active"?ut?`🎲 ${na} <strong>${yt}</strong> rolled <strong>${kt}</strong>!`:`⏳ Waiting for <strong>${yt}</strong> to roll the dice...`:"🏁 Match Concluded"}
              </div>

              <div class="ludo-last-action-caption">
                ${y(ce.lastActionText||"Match live!")}
              </div>
            </div>
          </div>
        </div>
      `}function ke(ee,Ie,ze){const ce=n.querySelector("#btn-close-arena");ce&&(ce.onclick=te);const fe=n.querySelector("#btn-sidebar-leave");fe&&(fe.onclick=te);const de=n.querySelector("#btn-arena-settings");de&&(de.onclick=()=>{$(`🎮 ${t.gameTitle} • Code ${(t._id||"7370").slice(-4).toUpperCase()} • Audio & Visual cues enabled`,"info")});const Ae=n.querySelector("#btn-arena-resign");Ae&&(Ae.onclick=async()=>{if(confirm("Are you sure you want to resign this match?"))try{Ae.disabled=!0,await we(`/bonding/matches/${l}/action`,{action:"resign"}),await B(),K()}catch(D){$(D.message||"Resign failed","error"),Ae.disabled=!1}});const Re=n.querySelector("#btn-arena-draw");Re&&(Re.onclick=async()=>{try{await we(`/bonding/matches/${l}/action`,{action:"offer_draw"}),$("Draw offer sent to opponent","info"),await B(),K()}catch(D){$(D.message||"Draw offer failed","error")}});const ue=n.querySelector("#btn-confirm-accept-draw");ue&&(ue.onclick=async()=>{try{await we(`/bonding/matches/${l}/action`,{action:"accept_draw"}),$("Draw agreed!","info"),await B(),K()}catch(D){$(D.message,"error")}});const Ne=n.querySelector("#btn-confirm-decline-draw");Ne&&(Ne.onclick=async()=>{try{await we(`/bonding/matches/${l}/action`,{action:"decline_draw"}),await B(),K()}catch(D){$(D.message,"error")}}),[n.querySelector("#btn-arena-delete-match"),n.querySelector("#btn-arena-delete-match-ended")].filter(Boolean).forEach(D=>{D.onclick=async()=>{if(confirm("Are you sure you want to permanently delete this match?"))try{D.disabled=!0,await at(`/bonding/matches/${l}`),$("Match deleted","success"),te(),k==="lounge_games"&&await u()}catch(U){$(U.message||"Failed to delete match","error"),D.disabled=!1}}});const Fe=n.querySelector("#btn-arena-rematch-action");Fe&&(Fe.onclick=async()=>{try{Fe.disabled=!0,Fe.textContent="Requesting...";const D=await we(`/bonding/matches/${l}/action`,{action:"rematch_request"});D.match&&(t=D.match,P=M(D.match),K(),$("Rematch request sent! Waiting for opponent ⚔️","info"))}catch(D){$(D.message||"Rematch request failed","error"),Fe.disabled=!1,Fe.textContent="🔄 Request Rematch"}});const De=n.querySelector("#btn-arena-accept-rematch");De&&(De.onclick=async()=>{try{De.disabled=!0,De.textContent="Starting...";const D=await we(`/bonding/matches/${l}/action`,{action:"rematch_accept"});D.match&&(t=D.match,P=M(D.match),$("Rematch started! Same game is live ⚔️","success"),K())}catch(D){$(D.message||"Could not accept rematch","error"),De.disabled=!1}});const Me=n.querySelector("#btn-arena-decline-rematch");if(Me&&(Me.onclick=async()=>{try{await we(`/bonding/matches/${l}/action`,{action:"rematch_decline"}),$("Rematch declined","info"),te()}catch{te()}}),t.gameType==="dotsboxes"&&ee&&t.status==="active"&&n.querySelectorAll(".dots-line.clickable").forEach(D=>{D.onclick=async()=>{const U=D.dataset.type,b=D.dataset.r,le=D.dataset.c;try{D.style.opacity="0.5";const se=await we(`/bonding/matches/${l}/move`,{type:U,r:b,c:le});t=se,P=M(se),K()}catch(se){D.style.opacity="1",$(se.message||"Failed to draw line","error")}}}),t.gameType==="chess"&&ee&&t.status==="active"){const D=t.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",U=new Sa(D),b=ze.assignedRole==="white"?"w":"b";n.querySelectorAll(".chess-sq").forEach(le=>{le.onclick=async()=>{const se=le.dataset.square;if(c){if(c===se){c=null,h=[],K();return}if(h.includes(se)){const G=U.get(c);let ve;G&&G.type==="p"&&(se.endsWith("8")||se.endsWith("1"))&&(ve=prompt("Pawn Promotion! Choose: q (Queen), r (Rook), b (Bishop), n (Knight)","q")||"q");try{const he={from:c,to:se,promotion:ve?ve.toLowerCase():void 0};c=null,h=[],t=await we(`/bonding/matches/${l}/move`,{move:he}),K()}catch(he){$(he.message||"Illegal chess move","error"),c=null,h=[],K()}return}}const Pe=U.get(se);Pe&&Pe.color===b?(c=se,h=U.moves({square:se,verbose:!0}).map(ve=>ve.to),K()):(c=null,h=[],K())}})}if(t.gameType==="tictactoe"&&ee&&t.status==="active"&&n.querySelectorAll(".ttt-cell.empty").forEach(D=>{D.onclick=async()=>{const U=D.dataset.cellIdx;try{D.style.opacity="0.5",t=await we(`/bonding/matches/${l}/move`,{cellIndex:Number(U)}),K()}catch(b){$(b.message||"Invalid move","error")}}}),t.gameType==="ludo"&&t.status==="active"){const D=t.gameState||{},U=!!D.rolled,b=D.turnColor||t.turn||"red",le=!!(U&&(D.dice||D.lastRoll&&D.lastRollColor===b)),se=e?._id||e?.id,Pe=D.players||[{...t.player1,color:"red",assignedRole:"red",isBot:!1},{...t.player2,color:"green",assignedRole:"green",isBot:!1}],G=se&&t.player1.userId.toString()===se.toString(),he=(Pe.find(Se=>Se.userId&&Se.userId.toString()===se?.toString())||(G?Pe[0]:Pe[1]))?.color||(G?"red":"green"),Le=he===b&&t.status==="active",gt=Pe.find(Se=>Se.color===b)||(b==="red"?t.player1:t.player2),Ce=y(gt?.name||(b==="red"?"Player 1":"Player 2")),_e=n.querySelector("#btn-interactive-ludo-dice");if(_e){const Se=async Q=>{if(Q&&(Q.preventDefault(),Q.stopPropagation()),!Le){$(`${Ce}'s turn right now`,"info");return}if(le){$("Dice already rolled! Tap your glowing pawn to move.","info");return}if(t.status!=="active"){$("Match has ended","info");return}if(W||_e.dataset.rolling==="true")return;W=!0,N=Date.now(),_e.dataset.rolling="true",_e.classList.add("rolling");let Ue=0;const Te=setInterval(()=>{Ue++;const Qe=Math.floor(Math.random()*6)+1;_e.innerHTML=renderNumberDisplay(Qe),Ue>=4&&clearInterval(Te)},50);try{const Qe=await we(`/bonding/matches/${l}/move`,{action:"roll"});clearInterval(Te),t=Qe,P=M(Qe),K()}catch(Qe){clearInterval(Te),$(Qe.message||"Failed to roll dice","error"),_e&&(delete _e.dataset.rolling,_e.classList.remove("rolling"))}finally{W=!1}};_e.onclick=Se,_e.onkeydown=Q=>{(Q.key==="Enter"||Q.key===" ")&&(Q.preventDefault(),Se(Q))}}if(Le&&le){const Q=(D.tokens||{})[he]||[],Ue=D.dice||D.lastRoll||0,Te=Q.filter(Qe=>Qe.step===-1&&Ue===6||Qe.step>=0&&Qe.step+Ue<=56);if(Te.length===1&&!Y){Y=!0;const Qe=Te[0];E&&clearTimeout(E),E=setTimeout(async()=>{try{const ht=await we(`/bonding/matches/${l}/move`,{action:"move",tokenId:Number(Qe.id)});t=ht,P=M(ht),Y=!1,K()}catch(ht){Y=!1,$(ht.message||"Auto-move failed","error")}},400)}}Le&&U&&n.querySelectorAll(".ludo-token.movable").forEach(Se=>{Se.onclick=async Q=>{Q.stopPropagation();const Ue=Se.dataset.tokenId;try{Se.style.opacity="0.5";const Te=await we(`/bonding/matches/${l}/move`,{action:"move",tokenId:Number(Ue)});t=Te,P=M(Te),K()}catch(Te){$(Te.message||"Invalid token move","error"),Se.style.opacity="1"}}})}}K()}function H(){if(!p||p.type==="direct")return;const l=o.querySelector("#bonding-modals-root"),n=N=>N==="employee"||N==="admin"||N==="superadmin",t=p.members||[],c=new Set(t.map(N=>N.userId?.toString())),h=A.filter(N=>n(N.role)&&!c.has(N._id.toString()));l.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>👥 Group Members · ${y(p.name)}</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>

          <div class="bonding-modal-body">
            <!-- Add New Member Section -->
            <div class="bonding-form-section">
              <label class="bonding-form-label">Add Colleague to this Group (Employees & Admins only):</label>
              <div class="bonding-add-member-row">
                <select id="sel-add-colleague" class="bonding-select">
                  <option value="">Select an employee or admin to add...</option>
                  ${h.map(N=>`
                    <option value="${N._id}">${y(N.name)} (${y(N.role==="superadmin"?"Superadmin":N.role==="admin"?"Admin":"Employee")})</option>
                  `).join("")}
                </select>
                <button class="bonding-btn-primary" id="btn-submit-add-member" ${h.length===0?"disabled":""}>
                  Add to Group
                </button>
              </div>
              ${h.length===0?'<div class="bonding-hint-text">All active employees and administrators are already members of this group!</div>':""}
            </div>

            <!-- Current Members List -->
            <div class="bonding-form-section" style="margin-top: 20px;">
              <label class="bonding-form-label">Current Members (${t.length}):</label>
              <div class="bonding-members-list">
                ${t.map(N=>{const M=e?._id||e?.id,B=M&&N.userId&&N.userId.toString()===M.toString(),te=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(M),K=d==="superadmin"||e?.role==="superadmin",ne=te||K;return`
                    <div class="bonding-member-item">
                      <div class="bonding-member-left">
                        <div class="bonding-member-avatar">${(N.name||"U").slice(0,1).toUpperCase()}</div>
                        <div class="bonding-member-info">
                          <span class="bonding-member-name">${y(N.name)} ${B?'<span class="you-badge">(You)</span>':""}</span>
                          <span class="bonding-member-role">${y(N.role||"Member")}</span>
                        </div>
                      </div>
                      <div class="bonding-member-actions">
                        ${B?`
                          <button class="bonding-btn-danger btn-leave-group-action" data-user-id="${N.userId}">
                            🚪 Leave Group
                          </button>
                        `:ne?`
                          <button class="bonding-btn-danger btn-remove-member" data-user-id="${N.userId}" data-name="${y(N.name)}">
                            Remove
                          </button>
                        `:""}
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>

            ${(()=>{const N=e?._id||e?.id,M=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(N),B=d==="superadmin"||e?.role==="superadmin";return M||B?`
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
    `,l.querySelector(".bonding-modal-close").onclick=()=>{l.innerHTML=""};const P=l.querySelector("#btn-modal-delete-group");P&&(P.onclick=()=>{l.innerHTML="",F()});const E=l.querySelector("#btn-modal-leave-group");E&&(E.onclick=()=>{l.innerHTML="",_()}),l.querySelectorAll(".btn-leave-group-action").forEach(N=>{N.onclick=()=>{l.innerHTML="",_()}});const Y=l.querySelector("#btn-submit-add-member");Y&&(Y.onclick=async()=>{const M=l.querySelector("#sel-add-colleague").value;if(!M){$("Please select a colleague to add","warning");return}try{Y.disabled=!0,Y.textContent="Adding...";const B=await Jt(`/bonding/channels/${p._id}/members`,{action:"add",userIds:[M]});$("Colleague added to group! 🎉","success"),p=B.channel,l.innerHTML="",await je(p._id),Ee()}catch(B){$(B.message||"Failed to add member","error"),Y.disabled=!1,Y.textContent="Add to Group"}}),l.querySelectorAll(".btn-remove-member").forEach(N=>{N.onclick=async()=>{const M=N.dataset.userId,B=N.dataset.name;if(confirm(`Are you sure you want to remove ${B} from this group?`))try{N.disabled=!0;const te=await Jt(`/bonding/channels/${p._id}/members`,{action:"remove",userId:M});$(`${B} removed from group`,"info"),p=te.channel,l.innerHTML="",await je(p._id),Ee()}catch(te){$(te.message||"Failed to remove member","error"),N.disabled=!1}}})}async function _(){if(!p||p.type==="direct")return;const l=p.name;if(confirm(`Are you sure you want to leave the group "${l}"?`))try{await we(`/bonding/channels/${p._id}/leave`,{}),$(`You left "${l}"`,"info"),f=await Be("/bonding/channels").catch(()=>[]),p=f.find(t=>t.type==="group")||f[0]||null,Je(),Ee(),p&&await je(p._id)}catch(t){$(t.message||"Failed to leave group","error")}}async function F(){if(!p||p.type==="direct")return;const l=p.name;if(confirm(`Are you sure you want to delete the group "${l}"?

All messages in this lounge will be deleted.`))try{await at(`/bonding/channels/${p._id}`),$(`Group "${l}" deleted successfully`,"success"),f=await Be("/bonding/channels").catch(()=>[]),p=f.find(t=>t.type==="group")||f[0]||null,Je(),Ee(),p&&await je(p._id)}catch(t){$(t.message||"Failed to delete group","error")}}function j(){const l=o.querySelector("#bonding-modals-root"),n=h=>h==="employee"||h==="admin"||h==="superadmin",t=A.filter(h=>!h.isSelf&&n(h.role));l.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>💬 Start a Personal Direct Chat</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>
          <div class="bonding-modal-body">
            <p class="bonding-hint-text">Choose any employee or administrator to start a 1-on-1 private conversation.</p>
            <div class="bonding-user-pick-list">
              ${t.map(h=>`
                <div class="bonding-user-pick-item" data-user-id="${h._id}" data-name="${y(h.name)}">
                  <div class="bonding-member-avatar">${h.name.slice(0,1).toUpperCase()}</div>
                  <div class="bonding-user-pick-info">
                    <span class="user-pick-name">${y(h.name)}</span>
                    <span class="user-pick-role">${y(h.role==="superadmin"?"Superadmin":h.role==="admin"?"Admin":"Employee")} · ${y(h.email||"")}</span>
                  </div>
                  <button class="bonding-btn-primary">Chat Now</button>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `,l.querySelector(".bonding-modal-close").onclick=()=>{l.innerHTML=""},l.querySelectorAll(".bonding-user-pick-item").forEach(h=>{h.onclick=async()=>{const P=h.dataset.userId;try{const E=await we("/bonding/channels",{type:"direct",targetUserId:P});l.innerHTML="",f=await Be("/bonding/channels"),p=f.find(Y=>Y._id===E._id)||E,Je(),Ee(),await je(p._id)}catch(E){$(E.message||"Failed to open personal chat","error")}}})}function g(){const l=o.querySelector("#bonding-modals-root"),n=E=>E==="employee"||E==="admin"||E==="superadmin",t=A.filter(E=>!E.isSelf&&n(E.role));l.innerHTML=`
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
                ${t.map(E=>`
                  <label class="bonding-check-label">
                    <input type="checkbox" class="new-group-member-chk" value="${E._id}" />
                    <span>${y(E.name)} (${y(E.role==="superadmin"?"Superadmin":E.role==="admin"?"Admin":"Employee")})</span>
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
    `,l.querySelector(".bonding-modal-close").onclick=()=>{l.innerHTML=""},l.querySelector("#btn-cancel-create-grp").onclick=()=>{l.innerHTML=""};let c="👥";const h=l.querySelectorAll(".avatar-opt");h.forEach(E=>{E.onclick=()=>{h.forEach(Y=>Y.classList.remove("active")),E.classList.add("active"),c=E.textContent.trim()}});const P=l.querySelector("#btn-confirm-create-grp");P.onclick=async()=>{const E=l.querySelector("#new-group-name"),Y=l.querySelector("#new-group-desc"),W=E.value.trim();if(!W){$("Please enter a group name","warning"),E.focus();return}const N=l.querySelectorAll(".new-group-member-chk:checked"),M=Array.from(N).map(B=>B.value);try{P.disabled=!0,P.textContent="Creating...";const B=await we("/bonding/channels",{type:"group",name:W,description:Y.value.trim(),avatar:c,memberIds:M});$(`Group "${W}" created! 🎉`,"success"),l.innerHTML="",f=await Be("/bonding/channels"),p=f.find(te=>te._id===B._id)||B,Je(),Ee(),await je(p._id)}catch(B){$(B.message||"Failed to create group","error"),P.disabled=!1,P.textContent="Create Group 🎉"}}}function O(l,n){const t=document.querySelector(".bonding-chat-emoji-palette");if(t){t.remove();return}const c=[{name:"Smileys & Faces",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","😊","😇","🙂","😉","😍","🥰","😘","😋","😎","🤔","🤨","😐","😴","🤯","🥳","🥺"]},{name:"Hands & People",icon:"👍",emojis:["👍","👎","👏","🙌","👐","🤝","✌️","🤞","🤟","🤘","🤙","👈","👉","👆","👇","💪","🫡","🙏","🙋","🙆"]},{name:"Celebration & Work",icon:"🎉",emojis:["🎉","🎊","🔥","✨","💯","🚀","🎯","🏆","🥇","⭐","🌟","💡","📌","💼","📊","📈","⏱️","⏳","✅","❌","⚡"]},{name:"Break & Fun",icon:"☕",emojis:["☕","🍵","🍕","🍔","🍟","🎂","🍰","🍩","🍿","🍺","🍻","🎮","🎲","🎯","🧩","🎵","🏖️","⚽","❤️","💖","💙"]}];let h=0;const P=document.createElement("div");P.className="bonding-chat-emoji-palette";function E(){const N=c[h];P.innerHTML=`
        <div class="emoji-palette-tabs">
          ${c.map((M,B)=>`
            <button class="emoji-tab-btn ${B===h?"active":""}" data-cat-idx="${B}" title="${M.name}">
              ${M.icon}
            </button>
          `).join("")}
        </div>
        <div class="emoji-palette-header">
          <span>${N.name}</span>
          <button class="emoji-palette-close" type="button">&times;</button>
        </div>
        <div class="emoji-palette-grid">
          ${N.emojis.map(M=>`
            <button class="chat-emoji-cell" data-e="${M}" type="button">${M}</button>
          `).join("")}
        </div>
      `,P.querySelectorAll(".emoji-tab-btn").forEach(M=>{M.onclick=B=>{B.stopPropagation(),h=Number(M.dataset.catIdx),E()}}),P.querySelector(".emoji-palette-close").onclick=M=>{M.stopPropagation(),P.remove()},P.querySelectorAll(".chat-emoji-cell").forEach(M=>{M.onclick=B=>{B.stopPropagation(),n(M.dataset.e),P.remove()}})}E();const Y=l.getBoundingClientRect();P.style.position="fixed",P.style.bottom=`${window.innerHeight-Y.top+8}px`,P.style.left=`${Math.max(12,Math.min(window.innerWidth-300,Y.left-40))}px`,document.body.appendChild(P);const W=N=>{!P.contains(N.target)&&N.target!==l&&!l.contains(N.target)&&(P.remove(),document.removeEventListener("click",W))};setTimeout(()=>document.addEventListener("click",W),10)}function m(l,n){const t=document.querySelector(".bonding-emoji-popup");t&&t.remove();const c=["👍","❤️","🔥","😂","🎉","👏","🎯","✨","🙌","💯","🚀","💡"],h=document.createElement("div");h.className="bonding-emoji-popup",h.innerHTML=c.map(Y=>`<button class="emoji-opt-btn" data-e="${Y}">${Y}</button>`).join("");const P=l.getBoundingClientRect();h.style.top=`${P.bottom+window.scrollY+6}px`,h.style.left=`${P.left+window.scrollX}px`,document.body.appendChild(h),h.querySelectorAll(".emoji-opt-btn").forEach(Y=>{Y.onclick=W=>{W.stopPropagation(),n(Y.dataset.e),h.remove()}});const E=Y=>{h.contains(Y.target)||(h.remove(),document.removeEventListener("click",E))};setTimeout(()=>document.addEventListener("click",E),10)}function L(l){if(!l)return"";try{return new Date(l).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch{return""}}}function pn(){const o=document.getElementById("ci360-bonding-styles");o&&o.remove();const a=document.createElement("style");a.id="ci360-bonding-styles",a.textContent=`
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

    `,document.head.appendChild(a)}function $a(o){if(!o)return"";const a=y(o),e=/(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;return a.replace(e,d=>`<a href="${d}" target="_blank" rel="noopener noreferrer" class="ci-360-inline-link">${d} ↗</a>`)}const ga=[{key:"To Do",label:"To Do",badgeClass:"todo"},{key:"Content",label:"Content",badgeClass:"content"},{key:"Design",label:"Design",badgeClass:"design"},{key:"Under Review",label:"Under Review",badgeClass:"review"},{key:"Ready to Leave",label:"Ready to Leave",badgeClass:"ready"}],Tt=[{key:"Task",label:"Task",icon:"📝",slug:"task"},{key:"Bug",label:"Bug",icon:"🐛",slug:"bug"},{key:"Feature",label:"Feature",icon:"✨",slug:"feature"},{key:"Internal",label:"Internal",icon:"🏢",slug:"internal"},{key:"Infrastructure",label:"Infrastructure",icon:"⚙️",slug:"infrastructure"},{key:"Client Request",label:"Client Request",icon:"💼",slug:"client-request"},{key:"General",label:"General",icon:"📌",slug:"general"}],Rt=[{key:"Critical",label:"Critical",icon:"🔴 ⬆⬆",color:"#ef4444"},{key:"High",label:"High",icon:"🟠 ⬆",color:"#f97316"},{key:"Medium",label:"Medium",icon:"🟡 〓",color:"#eab308"},{key:"Low",label:"Low",icon:"🟢 ⬇",color:"#22c55e"}];async function mn(o,a={}){const{userRole:e="employee",currentUser:d=null,initialTicketId:k=null}=a,f=e==="superadmin"||e==="admin";if(e==="client"||d&&d.role==="client"){o.innerHTML=`
      <div style="padding:40px;text-align:center;color:#ef4444;font-size:16px;font-weight:700;">
        ⛔ Access Denied: Support Tickets are internal to company staff only.
      </div>
    `;return}let p=[],A={},r=[],Z=[],q={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:a.initialJobId||"all",myIssuesOnly:!1},R=null,V="comments",ae=!1;o.innerHTML=`
    <div class="ci-360-module-wrap">
      <!-- Top Header Toolbar -->
      <div class="ci-360-header-bar">
        <div class="ci-360-header-left">
          <div class="ci-360-breadcrumb">
            <span class="ci-360-project-icon">CI</span>
            <span>CI360 / SUPPORT / ${f?"ALL TICKETS (ADMIN)":"MY ASSIGNED TICKETS"}</span>
          </div>
          <div class="ci-360-title-row">
            <h2 class="ci-360-main-title">🎫 ${f?"Support Tickets Board":"Support Tickets"}</h2>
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
            ${Tt.map(x=>`<option value="${x.key}">${x.icon} ${x.label}</option>`).join("")}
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
  `,await Promise.all([it(),Ye(),dt(),Ct()]),ct(),pt(),je(),Ee(),k&&mt(k);const oe=setInterval(()=>{if(!document.contains(o)){clearInterval(oe);return}!(o.querySelector(".dragging")||o.querySelector("input:focus")||o.querySelector("textarea:focus"))&&!R&&be()},12e3),$e=()=>{document.contains(o)&&!R&&be()};window.addEventListener("focus",$e);async function Ye(){try{const x=new URLSearchParams;q.search&&x.set("search",q.search),q.priority!=="all"&&x.set("priority",q.priority),q.category!=="all"&&x.set("category",q.category),q.assigneeId!=="all"&&x.set("assigneeId",q.assigneeId),q.jobId&&q.jobId!=="all"&&x.set("jobId",q.jobId),q.reporterId&&q.reporterId!=="all"&&x.set("reporterId",q.reporterId),q.scope==="created"&&x.set("reporterId",d?._id||d?.id),q.scope==="assigned"&&x.set("assigneeId",d?._id||d?.id),q.myIssuesOnly&&x.set("myIssuesOnly","true");const T=await Be("/tickets?"+x.toString());p=Array.isArray(T)?T:[]}catch(x){$(x.message||"Failed to load tickets",!0),p=[]}}async function it(){try{A=await Be("/tickets/stats")}catch(x){console.warn("Could not fetch ticket stats:",x)}}async function dt(){try{let x;try{x=await Be("/tickets/staff")}catch{x=await Be("/users")}r=(x||[]).filter(T=>T.active!==!1&&T.role!=="client")}catch(x){console.warn("Could not fetch employees:",x),r=[]}}async function Ct(){try{const x=await Be("/jobs?limit=250");Z=Array.isArray(x)?x:x?.jobs||[]}catch(x){console.warn("Could not fetch jobs:",x)}}function ct(){const x=o.querySelector("#ci-360-stats-root");x&&(x.innerHTML=`
      <div class="ci-360-stat-card ${q.status==="all"&&!q.myIssuesOnly?"active":""}" data-stat-filter="all">
        <span class="ci-360-stat-val">${A.total||0}</span>
        <span class="ci-360-stat-lbl">Total Tickets</span>
      </div>
      <div class="ci-360-stat-card ${q.status==="To Do"?"active":""}" data-stat-filter="To Do">
        <span class="ci-360-stat-val">${A.toDo||0}</span>
        <span class="ci-360-stat-lbl">To Do</span>
      </div>
      <div class="ci-360-stat-card content ${q.status==="Content"?"active":""}" data-stat-filter="Content">
        <span class="ci-360-stat-val">${A.content??(A.inProgress||0)}</span>
        <span class="ci-360-stat-lbl">Content</span>
      </div>
      <div class="ci-360-stat-card design ${q.status==="Design"?"active":""}" data-stat-filter="Design">
        <span class="ci-360-stat-val">${A.design||0}</span>
        <span class="ci-360-stat-lbl">Design</span>
      </div>
      <div class="ci-360-stat-card review ${q.status==="Under Review"?"active":""}" data-stat-filter="Under Review">
        <span class="ci-360-stat-val">${A.underReview||0}</span>
        <span class="ci-360-stat-lbl">Under Review</span>
      </div>
      <div class="ci-360-stat-card ready ${q.status==="Ready to Leave"?"active":""}" data-stat-filter="Ready to Leave">
        <span class="ci-360-stat-val">${A.readyToLeave??(A.resolved||A.closed||0)}</span>
        <span class="ci-360-stat-lbl">Ready to Leave</span>
      </div>
      <div class="ci-360-stat-card critical" data-stat-filter="critical">
        <span class="ci-360-stat-val">${A.critical||0}</span>
        <span class="ci-360-stat-lbl">Critical 🔴</span>
      </div>
      <div class="ci-360-stat-card overdue" data-stat-filter="overdue">
        <span class="ci-360-stat-val">${A.overdue||0}</span>
        <span class="ci-360-stat-lbl">Overdue ⚠️</span>
      </div>
    `,x.querySelectorAll(".ci-360-stat-card").forEach(T=>{T.onclick=async()=>{const i=T.dataset.statFilter;i==="all"?(q.status="all",q.priority="all"):i==="critical"?(q.priority="Critical",q.status="all"):(q.status=i,q.priority="all"),await be()}}))}function je(){const x=o.querySelector("#ci-360-filter-assignee");x&&(x.innerHTML=`
        <option value="all">Assignee: All</option>
        <option value="unassigned">Unassigned</option>
        ${r.map(i=>`
          <option value="${i._id}" ${q.assigneeId===i._id.toString()?"selected":""}>
            ${y(i.name)} (${y(i.role)})
          </option>
        `).join("")}
      `);const T=o.querySelector("#ci-360-filter-job");T&&(T.innerHTML=`
        <option value="all">Linked Job: All</option>
        ${Z.map(i=>`
          <option value="${i._id}" ${q.jobId===i._id.toString()?"selected":""}>
            📁 ${y(i.title||"Untitled Job")}
          </option>
        `).join("")}
      `)}function pt(){const x=o.querySelector("#ci-360-board-columns-root");if(!x)return;const T={};ga.forEach(i=>{T[i.key]=[]}),p.forEach(i=>{let u=i.status||"To Do";u==="In Progress"?u="Content":u==="Resolved"?u="Under Review":u==="Closed"&&(u="Ready to Leave"),T[u]||(T[u]=[]),T[u].push(i)}),x.innerHTML=ga.map(i=>{const u=T[i.key]||[];return`
        <div class="ci-360-board-column" data-status="${i.key}">
          <div class="ci-360-column-header">
            <div class="ci-360-col-title-wrap">
              <span class="ci-360-col-title">${y(i.label)}</span>
              <span class="ci-360-col-badge">${u.length}</span>
            </div>
          </div>
          <div class="ci-360-cards-list" data-column-status="${i.key}">
            ${u.length===0?`
              <div style="padding:18px 6px;text-align:center;color:#475569;font-size:11px;font-style:italic;">
                No tickets
              </div>
            `:u.map(C=>It(C)).join("")}
          </div>
        </div>
      `}).join(""),Je(),vt()}function It(x){const T=Tt.find(g=>g.key===x.category)||Tt[0],i=Rt.find(g=>g.key===x.priority)||Rt[2],u=x.dueDate&&new Date(x.dueDate)<new Date&&x.status!=="Ready to Leave"&&x.status!=="Closed",C=(x.subtasks||[]).filter(g=>g.completed).length,I=(x.subtasks||[]).length,w=Array.isArray(x.assignees)&&x.assignees.length>0?x.assignees:x.assignee&&x.assignee.userId?[x.assignee]:[],z=d?._id||d?.id,H=x.reporter&&x.reporter.userId&&String(x.reporter.userId)===String(z)||x.userId&&String(x.userId)===String(z),_=e==="superadmin"||d?.role==="superadmin",F=H||_;let j="";if(w.length===0)j='<div class="ci-360-avatar unassigned" title="Unassigned">?</div>';else{const g=w.slice(0,3),O=w.length-3;j=`
        <div class="ci-360-avatar-group">
          ${g.map(m=>`
            <div class="ci-360-avatar" title="Assignee: ${y(m.name||"Member")} (${y(m.role||"")})">
              ${(m.avatar||m.name?.slice(0,1)||"U").toUpperCase()}
            </div>
          `).join("")}
          ${O>0?`
            <div class="ci-360-avatar extra-count" title="${O} more assignees: ${y(w.slice(3).map(m=>m.name).join(", "))}">
              +${O}
            </div>
          `:""}
        </div>
      `}return`
      <div class="ci-360-card" draggable="true" data-ticket-id="${x._id}">
        <div class="ci-360-card-top">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="ci-360-category-pill ${T.slug}">
              ${T.icon} ${T.label}
            </span>
            ${H?`
              <span class="ci-360-reporter-tag" title="You created this ticket">
                ✍️ By You
              </span>
            `:""}
            ${x.dueDate?`
              <span class="ci-360-due-pill ${u?"overdue":""}" title="Due Date">
                ${u?"⚠️ ":"📅 "}
                ${new Date(x.dueDate).toISOString().slice(0,10)}
              </span>
            `:""}
          </div>
          ${F?`
            <button type="button" class="ci-360-card-quick-del btn-delete-card-ticket" data-ticket-id="${x._id}" data-ticket-num="${y(x.ticketId)}" title="Delete Ticket (${_?"Superadmin":"Creator"})">
              🗑️
            </button>
          `:""}
        </div>

        <div class="ci-360-card-title" title="${y(x.title)}">
          ${y(x.title)}
        </div>

        ${x.jobTitle||x.jobId&&x.jobId.title?`
          <div class="ci-360-card-job-link" title="Linked Internal Job: ${y(x.jobTitle||x.jobId.title)}">
            📁 ${y(x.jobTitle||x.jobId.title)}
          </div>
        `:""}

        ${x.linkUrl||x.links&&x.links.length>0?`
          <div style="margin: 4px 0 2px 0;">
            <a href="${y(x.linkUrl||x.links[0]?.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-card-link-badge" onclick="event.stopPropagation();" title="Open URL: ${y(x.linkUrl||x.links[0]?.url)}">
              🔗 ${x.links&&x.links[0]?.title?y(x.links[0].title):"External Link"} ↗
            </a>
          </div>
        `:""}

        <div class="ci-360-card-bottom">
          <div class="ci-360-card-id-row">
            <span class="ci-360-pri-icon" title="Priority: ${i.label}">${i.icon}</span>
            <span class="ci-360-ticket-id">${y(x.ticketId)}</span>
          </div>

          <div class="ci-360-card-assignee-row">
            ${I>0?`
              <span class="ci-360-subtask-badge" title="${C} of ${I} subtasks completed">
                ☑ ${C}/${I}
              </span>
            `:""}
            ${j}
          </div>
        </div>
      </div>
    `}function Je(){const x=o.querySelectorAll(".ci-360-card"),T=o.querySelectorAll(".ci-360-board-column");x.forEach(i=>{i.ondragstart=u=>{u.dataTransfer.setData("text/plain",i.dataset.ticketId),i.classList.add("dragging")},i.ondragend=()=>{i.classList.remove("dragging")}}),T.forEach(i=>{i.ondragover=u=>{u.preventDefault(),i.classList.add("drag-over")},i.ondragleave=()=>{i.classList.remove("drag-over")},i.ondrop=async u=>{u.preventDefault(),i.classList.remove("drag-over");const C=u.dataTransfer.getData("text/plain"),I=i.dataset.status;if(!C||!I)return;const w=p.find(F=>F._id.toString()===C);if(!w||w.status===I)return;const z=w.status,H=w.assignees?[...w.assignees]:[],_=w.assignee?{...w.assignee}:null;if(w.status=I,I==="Under Review"){const F={name:"John",role:"Staff",email:"john@ci360.local",avatar:"J"};w.assignee=F,w.assignees=[F]}pt();try{const F=await tt(`/tickets/${C}/status`,{status:I}),j=I==="Under Review"?`Moved ${F.ticketId} to Under Review (Default assigned to John)`:`Moved ${F.ticketId} to ${I}`;$(j,!1),await be()}catch(F){$(F.message||"Status update failed",!0),w.status=z,w.assignees=H,w.assignee=_,await be()}}})}function vt(){o.querySelectorAll(".btn-delete-card-ticket").forEach(x=>{x.onclick=async T=>{T.stopPropagation(),T.preventDefault();const i=x.dataset.ticketId,u=x.dataset.ticketNum||"ticket";if(confirm(`Are you sure you want to permanently delete ticket ${u}?`)){x.disabled=!0;try{await at(`/tickets/${i}`),$(`Ticket ${u} deleted`,!1),await be()}catch(C){$(C.message||"Failed to delete ticket",!0),x.disabled=!1}}}}),o.querySelectorAll(".ci-360-card").forEach(x=>{x.onclick=T=>{if(T.target.tagName==="A"||T.target.closest(".btn-delete-card-ticket"))return;const i=x.dataset.ticketId;mt(i)}})}function Ee(){const x=o.querySelector("#btn-ci-360-refresh");x&&(x.onclick=async()=>{await be(),$("Board updated",!1)});const T=o.querySelector("#btn-ci-360-create-ticket");T&&(T.onclick=()=>{ft()});const i=o.querySelector("#ci-360-search-input");let u=null;i&&(i.oninput=m=>{clearTimeout(u),u=setTimeout(async()=>{q.search=m.target.value.trim(),Ke(),await be()},300)});const C=o.querySelector("#ci-360-filter-priority");C&&(C.onchange=async m=>{q.priority=m.target.value,Ke(),await be()});const I=o.querySelector("#ci-360-filter-category");I&&(I.onchange=async m=>{q.category=m.target.value,Ke(),await be()});const w=o.querySelector("#ci-360-filter-job");w&&(w.onchange=async m=>{q.jobId=m.target.value,Ke(),await be()});const z=o.querySelector("#ci-360-filter-assignee");z&&(z.onchange=async m=>{q.assigneeId=m.target.value,Ke(),await be()});const H=o.querySelector("#ci-360-pill-my-issues");H&&(H.onclick=async()=>{q.myIssuesOnly=!q.myIssuesOnly,H.classList.toggle("active",q.myIssuesOnly),Ke(),await be()});const _=o.querySelector("#ci-360-pill-scope-all"),F=o.querySelector("#ci-360-pill-scope-assigned"),j=o.querySelector("#ci-360-pill-scope-created"),g=async m=>{q.scope=m,_&&_.classList.toggle("active",m==="all"),F&&F.classList.toggle("active",m==="assigned"),j&&j.classList.toggle("active",m==="created"),Ke(),await be()};_&&(_.onclick=()=>g("all")),F&&(F.onclick=()=>g("assigned")),j&&(j.onclick=()=>g("created"));const O=o.querySelector("#ci-360-clear-filters");O&&(O.onclick=async()=>{q={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:"all",myIssuesOnly:!1},i&&(i.value=""),C&&(C.value="all"),I&&(I.value="all");const m=o.querySelector("#ci-360-filter-job");m&&(m.value="all"),z&&(z.value="all"),H&&H.classList.remove("active"),_&&_.classList.add("active"),F&&F.classList.remove("active"),j&&j.classList.remove("active"),Ke(),await be()})}function Ke(){const x=o.querySelector("#ci-360-clear-filters");if(!x)return;const T=q.search||q.priority!=="all"||q.category!=="all"||q.jobId&&q.jobId!=="all"||q.assigneeId!=="all"||q.myIssuesOnly||q.scope&&q.scope!=="all";x.style.display=T?"inline":"none"}async function be(){await Ye(),pt()}async function mt(x){const T=o.querySelector("#ci-360-modals-root");if(T){T.innerHTML=`
      <div class="ci-360-modal-backdrop">
        <div class="ci-360-modal-card" style="align-items:center;justify-content:center;">
          <div style="color:#94a3b8;font-size:15px;font-weight:600;">Loading Issue Details...</div>
        </div>
      </div>
    `;try{R=await Be(`/tickets/${x}`)}catch(i){$(i.message||"Could not load ticket",!0),T.innerHTML="";return}ye()}}function ye(){const x=o.querySelector("#ci-360-modals-root");if(!x||!R)return;const T=R,i=Tt.find(t=>t.key===T.category)||Tt[0];Rt.find(t=>t.key===T.priority)||Rt[2];const u=T.subtasks||[],C=u.filter(t=>t.completed).length,I=u.length>0?Math.round(C/u.length*100):0,w=T.attachments||[],z=T.comments||[],H=(T.history||[]).slice().reverse(),_=T.workLogs||[],F=T.linkedTickets||[],j=d?._id||d?.id,g=T.reporter&&T.reporter.userId&&String(T.reporter.userId)===String(j)||T.userId&&String(T.userId)===String(j),O=e==="superadmin"||d?.role==="superadmin",m=g||O,L=Array.isArray(T.assignees)&&T.assignees.length>0?T.assignees:T.assignee&&T.assignee.userId?[T.assignee]:[];L.some(t=>t&&t.userId&&String(t.userId)===String(j));const l=T.jobId?._id?T.jobId._id.toString():T.jobId?T.jobId.toString():"",n=T.jobTitle||T.jobId&&T.jobId.title||"";x.innerHTML=`
      <div class="ci-360-modal-backdrop" id="ci-360-detail-backdrop">
        <div class="ci-360-modal-card">
          <!-- Top Bar -->
          <div class="ci-360-modal-header">
            <div class="ci-360-modal-title-row">
              <span class="ci-360-category-pill ${i.slug}">${i.icon} ${i.label}</span>
              <span class="ci-360-ticket-id" style="font-size:13px;color:#38bdf8;">${y(T.ticketId)}</span>
            </div>
            <button class="ci-360-modal-close" id="btn-close-ci-360-modal" title="Close (Esc)">&times;</button>
          </div>

          <!-- 2-Column Body -->
          <div class="ci-360-detail-body">
            <!-- Left Main Column (68%) -->
            <div class="ci-360-detail-main">
              <!-- Issue Title Header -->
              <div class="ci-360-issue-header-wrap">
                <input type="text" class="ci-360-editable-title" id="inp-detail-title" value="${y(T.title)}" title="Click to edit title" />
              </div>

              <!-- Description Section -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>Description</span>
                  <button type="button" class="ci-360-tool-btn" id="btn-toggle-desc-edit">
                    ${ae?"Cancel":"✏️ Edit"}
                  </button>
                </div>

                ${ae?`
                  <div class="ci-360-editor-toolbar">
                    <button type="button" class="ci-360-tool-btn" data-fmt="bold"><strong>B</strong></button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="italic"><em>I</em></button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="bullet">• List</button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="code">&lt;/&gt;</button>
                  </div>
                  <textarea id="inp-detail-desc" class="ci-360-desc-editor" rows="6">${y(T.description||"")}</textarea>
                  <div style="display:flex;gap:8px;margin-top:6px;">
                    <button class="btn-ci-360-primary" id="btn-save-desc">Save Description</button>
                    <button class="btn-ci-360-secondary" id="btn-cancel-desc">Cancel</button>
                  </div>
                `:`
                  <div class="ci-360-desc-wrap" id="view-detail-desc">
                    ${T.description?$a(T.description):'<span style="color:#64748b;font-style:italic;">No description provided. Click "Edit" to add details.</span>'}
                  </div>
                `}
              </div>

              <!-- Reference & External URLs (Figma, Loom, Live App, Docs) -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>🔗 Reference &amp; External Links (${(T.links||[]).length+(T.linkUrl&&!(T.links||[]).some(t=>t.url===T.linkUrl)?1:0)})</span>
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

                ${T.links&&T.links.length>0||T.linkUrl?`
                  <div class="ci-360-links-list" style="display:flex;flex-direction:column;gap:8px;">
                    ${T.linkUrl&&!(T.links||[]).some(t=>t.url===T.linkUrl)?`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${y(T.linkUrl)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${y(T.linkUrl)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">Primary Reference Link</div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${y(T.linkUrl)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${y(T.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                        </div>
                      </div>
                    `:""}
                    ${(T.links||[]).map(t=>`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${y(t.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${y(t.title||t.url)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">
                              ${t.title?`<span style="word-break:break-all;">${y(t.url)}</span> · `:""}Added by ${y(t.addedBy||"Staff")}
                            </div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${y(t.url)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${y(t.url)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                          <button type="button" class="ci-360-att-del btn-del-link" data-link-id="${t.id}" title="Remove Link">&times;</button>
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
                  <span>Attachments (${w.length})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-trigger-detail-upload" style="font-size:11px;padding:4px 9px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
                    <span>📎 Upload Any File / Video (Up to 1GB)</span>
                  </button>
                  <input type="file" id="inp-detail-att-upload" multiple style="display:none;" />
                </div>

                <div id="detail-att-upload-progress" style="display:none;margin-top:8px;"></div>

                ${w.length===0?`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No attachments yet. Upload MP4 videos (up to 1GB), screen recordings, screenshots, or logs.</div>
                `:`
                  <div class="ci-360-attachments-grid">
                    ${w.map(t=>{const c=t.type&&t.type.includes("video")||t.name&&t.name.match(/\.(mp4|mov|webm|avi|mkv)$/i)||t.url&&t.url.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
                        <div class="ci-360-att-card ${c?"is-video":""}" style="${c?"grid-column: 1 / -1; display:flex; flex-direction:column; gap:6px;":""}">
                          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;">
                            <div class="ci-360-att-left">
                              <span style="font-size:${c?"16px":"13px"};">${c?"🎬":"📎"}</span>
                              <div style="display:flex;flex-direction:column;min-width:0;">
                                <a href="${t.url}" target="_blank" rel="noopener noreferrer" class="ci-360-att-name" title="${y(t.name)}">
                                  ${y(t.name)}
                                </a>
                                <span style="font-size:10.5px;color:#94a3b8;">${fa(t.size)} ${c?"• MP4 Video":""}</span>
                              </div>
                            </div>
                            <div style="display:flex;align-items:center;gap:6px;">
                              ${c?`
                                <button type="button" class="btn-play-att-video" data-slot="video-slot-${t.id}" style="background:#0284c7;color:#fff;border:none;border-radius:4px;padding:3px 9px;font-size:11px;font-weight:600;cursor:pointer;">
                                  ▶ Play Video
                                </button>
                              `:""}
                              <a href="${t.url}" download="${y(t.name)}" class="btn-ci-360-secondary" style="font-size:11px;padding:3px 7px;text-decoration:none;" title="Download">⬇</a>
                              <button type="button" class="ci-360-att-del btn-del-att" data-att-id="${t.id}" title="Delete file">&times;</button>
                            </div>
                          </div>
                          ${c?`
                            <div class="ci-360-video-slot" id="video-slot-${t.id}" style="display:none;margin-top:6px;width:100%;">
                              <video controls preload="metadata" style="width:100%;max-height:360px;border-radius:6px;background:#000;">
                                <source src="${t.url}" type="${t.type||"video/mp4"}">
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
                  <span>Subtasks (${C}/${u.length})</span>
                  <span style="font-size:11px;color:#10b981;font-weight:700;">${I}% Done</span>
                </div>

                <div class="ci-360-subtask-progress">
                  <div class="ci-360-subtask-bar" style="width:${I}%"></div>
                </div>

                <div class="ci-360-subtask-list">
                  ${u.map(t=>`
                    <div class="ci-360-subtask-item">
                      <div class="ci-360-subtask-left">
                        <input type="checkbox" class="ci-360-subtask-cb cb-subtask-toggle" data-subtask-id="${t.id}" ${t.completed?"checked":""} />
                        <span class="ci-360-subtask-title ${t.completed?"done":""}">${y(t.title)}</span>
                      </div>
                      <button type="button" class="ci-360-att-del btn-del-subtask" data-subtask-id="${t.id}" title="Remove subtask">&times;</button>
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
                  <span>Linked Work Items (${F.length})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-open-link-dialog" style="font-size:11px;padding:4px 8px;">
                    🔗 Link Issue
                  </button>
                </div>

                ${F.length===0?`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No linked issues.</div>
                `:`
                  <div style="display:flex;flex-direction:column;gap:6px;">
                    ${F.map(t=>`
                      <div class="ci-360-subtask-item">
                        <div style="display:flex;align-items:center;gap:8px;">
                          <span style="font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase;">${y(t.relationship)}</span>
                          <span class="ci-360-ticket-id" style="color:#38bdf8;">${y(t.ticketId)}</span>
                          <span class="ci-360-linked-title" style="font-size:12.5px;">${y(t.title)}</span>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <span class="ci-360-col-badge">${y(t.status||"Open")}</span>
                          <button type="button" class="ci-360-att-del btn-del-link" data-link-id="${t.id}" title="Remove link">&times;</button>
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
                    ${n?"✏️ Change Job":"+ Link a Job"}
                  </button>
                </div>
                ${n?`
                  <div class="ci-360-linked-job-card">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span style="font-size:22px;">📁</span>
                      <div>
                        <div class="ci-360-job-card-title" style="font-weight:700;font-size:13px;">${y(n)}</div>
                        <div style="font-size:11px;color:#38bdf8;">CI360 Job ID: ${y(l)}</div>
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
                      ${Z.map(t=>`
                        <option value="${t._id}" ${l===t._id.toString()?"selected":""}>
                          📁 ${y(t.title||"Untitled Job")}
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
                  <button type="button" class="ci-360-act-tab ${V==="comments"?"active":""}" data-act-tab="comments">
                    Comments (${z.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${V==="history"?"active":""}" data-act-tab="history">
                    History (${H.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${V==="worklog"?"active":""}" data-act-tab="worklog">
                    Work Log (${_.length})
                  </button>
                </div>

                <!-- A. Comments Tab -->
                ${V==="comments"?`
                  <div class="ci-360-comments-feed">
                    ${z.map(t=>`
                      <div class="ci-360-comment-item">
                        <div class="ci-360-avatar" style="background:#2563eb;">
                          ${(t.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-comment-main">
                          <div class="ci-360-comment-head">
                            <span class="ci-360-comment-author">${y(t.userName)} <span style="font-size:10px;color:#94a3b8;font-weight:400;">(${y(t.userRole)})</span></span>
                            <span class="ci-360-comment-time">${ia(t.createdAt)}</span>
                          </div>
                          <div class="ci-360-comment-body">${$a(t.content)}</div>
                        </div>
                      </div>
                    `).join("")}

                    <!-- Add Comment Composer -->
                    <div class="ci-360-comment-composer">
                      <div class="ci-360-avatar" style="background:#3b82f6;">
                        ${(d?.name||"U").slice(0,1).toUpperCase()}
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
                ${V==="history"?`
                  <div class="ci-360-history-feed">
                    ${H.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No recorded history.</div>
                    `:H.map(t=>`
                      <div class="ci-360-history-item">
                        <div class="ci-360-avatar unassigned" style="width:20px;height:20px;font-size:9px;">
                          ${(t.userName||"S").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-history-main">
                          <div class="ci-360-history-head">
                            <span class="ci-360-comment-author" style="font-size:12px;">${y(t.userName)}</span>
                            <span class="ci-360-comment-time">${ia(t.timestamp)}</span>
                          </div>
                          <div style="font-size:12px;color:#94a3b8;">
                            Changed <strong class="ci-360-history-field">${y(t.field)}</strong>:
                            ${t.from?`<span style="text-decoration:line-through;color:#ef4444;">${y(t.from)}</span> ➔ `:""}
                            <span style="color:#10b981;font-weight:600;">${y(t.to)}</span>
                          </div>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `:""}

                <!-- C. Work Log Tab -->
                ${V==="worklog"?`
                  <div class="ci-360-worklog-feed">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:12px;color:#94a3b8;">Total Logged: <strong>${T.loggedHours||0} hrs</strong></span>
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

                    ${_.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No work logged yet.</div>
                    `:_.map(t=>`
                      <div class="ci-360-worklog-item">
                        <div class="ci-360-avatar" style="background:#10b981;width:20px;height:20px;font-size:9px;">
                          ${(t.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-worklog-main">
                          <div class="ci-360-worklog-head">
                            <span class="ci-360-comment-author" style="font-size:12px;">${y(t.userName)} logged <strong style="color:#38bdf8;">${y(t.timeSpent)}</strong></span>
                            <span class="ci-360-comment-time">${ia(t.loggedAt)}</span>
                          </div>
                          ${t.description?`<div class="ci-360-comment-body" style="font-size:12px;">${y(t.description)}</div>`:""}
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
                  ${ga.map(t=>{let c=T.status||"To Do";return c==="In Progress"?c="Content":c==="Resolved"?c="Under Review":c==="Closed"&&(c="Ready to Leave"),`
                      <option value="${t.key}" ${c===t.key?"selected":""}>
                        ${t.label}
                      </option>
                    `}).join("")}
                </select>
              </div>

              <!-- Priority -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Priority</span>
                <select id="sel-detail-priority" class="ci-360-select-field">
                  ${Rt.map(t=>`
                    <option value="${t.key}" ${T.priority===t.key?"selected":""}>
                      ${t.icon} ${t.label}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Assignees (Multi-Employee Team Assignment) -->
              <div class="ci-360-side-field">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                  <span class="ci-360-side-lbl" style="margin-bottom:0;">Assigned Personnel (${L.length})</span>
                  
                    <button type="button" class="ci-360-tool-btn" id="btn-toggle-assignee-picker" style="font-size:11px;padding:2px 7px;">
                      ✏️ Assign / Change
                    </button>
                  
                </div>

                <div class="ci-360-assigned-chips-wrap">
                  ${L.length===0?`
                    <span style="font-size:12px;color:#64748b;font-style:italic;">Unassigned</span>
                  `:L.map(t=>`
                    <div class="ci-360-assignee-chip">
                      <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                        ${(t.avatar||t.name?.slice(0,1)||"U").toUpperCase()}
                      </div>
                      <span class="ci-360-assignee-chip-name" title="${y(t.name)}">${y(t.name)}</span>
                      ${`
                        <button type="button" class="ci-360-assignee-chip-remove btn-remove-assignee" data-user-id="${t.userId}" title="Remove ${y(t.name)}">&times;</button>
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
                    ${r.map(t=>{const c=L.some(h=>h&&h.userId&&String(h.userId)===String(t._id));return`
                        <label class="ci-360-emp-check-item ${c?"selected":""}">
                          <input type="checkbox" class="chk-detail-emp" value="${t._id}" ${c?"checked":""} />
                          <div class="ci-360-avatar" style="width:18px;height:18px;font-size:9px;">${(t.name||"U").slice(0,1).toUpperCase()}</div>
                          <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                            ${y(t.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${y(t.role)})</span>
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
                    ${(T.reporter?.name||"U").slice(0,1).toUpperCase()}
                  </div>
                  <div>
                    <div style="font-size:12.5px;font-weight:600;color:#f8fafc;">${y(T.reporter?.name||"Staff")}</div>
                    <div style="font-size:11px;color:#94a3b8;">${y(T.reporter?.role||"employee")}</div>
                  </div>
                </div>
              </div>

              <!-- Category -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Category</span>
                <select id="sel-detail-category" class="ci-360-select-field">
                  ${Tt.map(t=>`
                    <option value="${t.key}" ${T.category===t.key?"selected":""}>
                      ${t.icon} ${t.label}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Due Date -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Due Date</span>
                <input type="date" id="inp-detail-duedate" class="ci-360-date-field" value="${T.dueDate?new Date(T.dueDate).toISOString().slice(0,10):""}" />
              </div>

              <!-- Linked Job / Project -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Linked Internal Project / Job</span>
                <select id="sel-detail-job" class="ci-360-select-field">
                  <option value="">None (Workspace General)</option>
                  ${Z.map(t=>`
                    <option value="${t._id}" ${l===t._id.toString()?"selected":""}>
                      📁 ${y(t.title||"Untitled Job")}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Estimated & Logged Time -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Time Tracking</span>
                <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#cbd5e1;">
                  <span>Logged: <strong>${T.loggedHours||0}h</strong></span>
                  <span>/ Est: <input type="number" id="inp-detail-esthours" class="ci-360-est-input" value="${T.estimatedHours||0}" />h</span>
                </div>
              </div>

              <!-- Timestamps -->
              <div style="padding-top:14px;border-top:1px solid #243248;display:flex;flex-direction:column;gap:4px;font-size:11px;color:#64748b;">
                <div>Created: ${new Date(T.createdAt).toLocaleString()}</div>
                <div>Updated: ${new Date(T.updatedAt).toLocaleString()}</div>
                ${T.resolvedAt?`<div style="color:#10b981;">Resolved: ${new Date(T.resolvedAt).toLocaleString()}</div>`:""}
              </div>

              <!-- Actions (Delete - Creator or Superadmin) -->
              ${m?`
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
    `,st()}function st(){const x=o.querySelector("#ci-360-modals-root");if(!x||!R)return;const T=x.querySelector("#btn-close-ci-360-modal");T&&(T.onclick=lt);const i=x.querySelector("#ci-360-detail-backdrop");i&&(i.onclick=D=>{D.target===i&&lt()});const u=x.querySelector("#inp-detail-title");u&&(u.onchange=async()=>{const D=u.value.trim();if(D)try{R=await tt(`/tickets/${R._id}`,{title:D}),await be()}catch(U){$(U.message||"Failed to update title",!0)}});const C=x.querySelector("#btn-toggle-desc-edit");C&&(C.onclick=()=>{ae=!ae,ye()});const I=x.querySelector("#btn-cancel-desc");I&&(I.onclick=()=>{ae=!1,ye()});const w=x.querySelector("#btn-save-desc");w&&(w.onclick=async()=>{const D=x.querySelector("#inp-detail-desc")?.value;try{R=await tt(`/tickets/${R._id}`,{description:D}),ae=!1,ye(),await be(),$("Description saved",!1)}catch(U){$(U.message||"Failed to save description",!0)}});const z=x.querySelector("#sel-detail-status");z&&(z.onchange=async D=>{try{const U=await tt(`/tickets/${R._id}/status`,{status:D.target.value});R=U,ye(),await it(),ct(),await be();const b=U.status==="Under Review"?"Status changed to Under Review (Default assigned to John)":`Status changed to ${U.status}`;$(b,!1)}catch(U){$(U.message||"Status change failed",!0)}});const H=x.querySelector("#sel-detail-priority");H&&(H.onchange=async D=>{try{R=await tt(`/tickets/${R._id}`,{priority:D.target.value}),ye(),await be()}catch(U){$(U.message,!0)}});const _=x.querySelector("#btn-toggle-assignee-picker"),F=x.querySelector("#ci-360-detail-assignee-box"),j=x.querySelector("#btn-close-detail-assignee-box"),g=x.querySelector("#btn-save-detail-assignees");_&&F&&(_.onclick=()=>{const D=F.style.display==="none";F.style.display=D?"block":"none"}),j&&F&&(j.onclick=()=>{F.style.display="none"}),x.querySelectorAll(".chk-detail-emp").forEach(D=>{D.onchange=()=>{D.closest(".ci-360-emp-check-item")?.classList.toggle("selected",D.checked)}}),g&&(g.onclick=async()=>{const D=Array.from(x.querySelectorAll(".chk-detail-emp:checked")).map(U=>U.value);try{g.disabled=!0,R=await tt(`/tickets/${R._id}`,{assigneeIds:D}),ye(),await be(),$("Assignees updated!",!1)}catch(U){$(U.message,!0),g.disabled=!1}}),x.querySelectorAll(".btn-remove-assignee").forEach(D=>{D.onclick=async()=>{const U=D.dataset.userId,le=(Array.isArray(R.assignees)&&R.assignees.length>0?R.assignees:R.assignee?.userId?[R.assignee]:[]).filter(se=>se&&se.userId&&String(se.userId)!==String(U)).map(se=>String(se.userId));try{R=await tt(`/tickets/${R._id}`,{assigneeIds:le}),ye(),await be(),$("Assignee removed",!1)}catch(se){$(se.message,!0)}}});const O=x.querySelector("#sel-detail-category");O&&(O.onchange=async D=>{try{R=await tt(`/tickets/${R._id}`,{category:D.target.value}),ye(),await be()}catch(U){$(U.message,!0)}});const m=x.querySelector("#inp-detail-duedate");m&&(m.onchange=async D=>{try{R=await tt(`/tickets/${R._id}`,{dueDate:D.target.value||null}),ye(),await be()}catch(U){$(U.message,!0)}});const L=x.querySelector("#sel-detail-job");L&&(L.onchange=async D=>{try{R=await tt(`/tickets/${R._id}`,{jobId:D.target.value||null}),ye(),await be(),$(D.target.value?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(U){$(U.message,!0)}});const l=x.querySelector("#btn-toggle-job-link"),n=x.querySelector("#ci-360-job-link-box");l&&n&&(l.onclick=()=>{n.style.display=n.style.display==="none"?"block":"none"});const t=x.querySelector("#btn-cancel-job-link");t&&n&&(t.onclick=()=>{n.style.display="none"});const c=x.querySelector("#btn-save-job-link");c&&(c.onclick=async()=>{const D=x.querySelector("#inp-modal-job-select")?.value||null;try{R=await tt(`/tickets/${R._id}`,{jobId:D}),ye(),await be(),$(D?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(U){$(U.message,!0)}});const h=x.querySelector("#btn-unlink-job");h&&(h.onclick=async()=>{if(confirm("Unlink this job from the support ticket?"))try{R=await tt(`/tickets/${R._id}`,{jobId:null}),ye(),await be(),$("Job unlinked",!1)}catch(D){$(D.message,!0)}});const P=x.querySelector("#inp-detail-esthours");P&&(P.onchange=async D=>{try{R=await tt(`/tickets/${R._id}`,{estimatedHours:Number(D.target.value)||0})}catch(U){$(U.message,!0)}}),x.querySelectorAll(".cb-subtask-toggle").forEach(D=>{D.onchange=async()=>{const U=D.dataset.subtaskId;try{R=await tt(`/tickets/${R._id}/subtasks/${U}`,{completed:D.checked}),ye(),await be()}catch(b){$(b.message,!0)}}}),x.querySelectorAll(".btn-del-subtask").forEach(D=>{D.onclick=async()=>{const U=D.dataset.subtaskId;try{R=await at(`/tickets/${R._id}/subtasks/${U}`),ye(),await be()}catch(b){$(b.message,!0)}}});const E=x.querySelector("#inp-new-subtask"),Y=x.querySelector("#btn-add-subtask"),W=async()=>{const D=E?.value.trim();if(D)try{R=await we(`/tickets/${R._id}/subtasks`,{title:D}),ye(),await be()}catch(U){$(U.message,!0)}};Y&&(Y.onclick=W),E&&(E.onkeydown=D=>{D.key==="Enter"&&(D.preventDefault(),W())});const N=x.querySelector("#btn-toggle-add-link"),M=x.querySelector("#add-link-form"),B=x.querySelector("#btn-cancel-new-link"),te=x.querySelector("#btn-save-new-link"),K=x.querySelector("#inp-new-link-url"),ne=x.querySelector("#inp-new-link-title");N&&M&&(N.onclick=()=>{const D=M.style.display==="none";M.style.display=D?"block":"none",D&&K&&K.focus()}),B&&M&&(B.onclick=()=>{M.style.display="none",K&&(K.value=""),ne&&(ne.value="")}),te&&K&&(te.onclick=async()=>{const D=K.value.trim(),U=ne?.value.trim()||"";if(!D){$("Please enter a valid URL link",!0);return}try{te.disabled=!0,te.textContent="Saving...",R=await we(`/tickets/${R._id}/links`,{url:D,title:U}),ye(),await be(),$("Reference link added! 🔗",!1)}catch(b){$(b.message||"Failed to save link",!0),te.disabled=!1,te.textContent="Save Link 🔗"}}),x.querySelectorAll(".btn-copy-link").forEach(D=>{D.onclick=()=>{const U=D.dataset.url;U&&(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(U).then(()=>{$("Link copied to clipboard! 📋")}).catch(()=>{$("Link: "+U)}):$("Link: "+U))}}),x.querySelectorAll(".btn-del-link").forEach(D=>{D.onclick=async()=>{const U=D.dataset.linkId;try{R=await at(`/tickets/${R._id}/links/${U}`),ye(),await be(),$("Link removed")}catch(b){$(b.message||"Failed to remove link",!0)}}});const X=x.querySelector("#btn-trigger-detail-upload"),re=x.querySelector("#inp-detail-att-upload"),me=x.querySelector("#detail-att-upload-progress");X&&re&&(X.onclick=D=>{D.preventDefault(),re.click()}),re&&(re.onchange=async()=>{const D=Array.from(re.files||[]);if(re.value="",!!D.length){me&&(me.style.display="block",me.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${D.length} file(s)</strong> in parallel...</span>
              <span id="att-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="att-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{const b=(await ha(D,le=>{const se=x.querySelector("#att-prog-pct"),Pe=x.querySelector("#att-prog-bar");se&&(se.textContent=`${le}%`),Pe&&(Pe.style.width=`${le}%`)})).map(le=>({name:le.name,url:le.url,size:le.size||0,type:le.type||"application/octet-stream"}));b.length&&(R=await we(`/tickets/${R._id}/attachments`,{attachments:b}),ye(),$(`Successfully attached ${b.length} file(s)! 📎`,!1))}catch(U){console.error("Upload error:",U),$(`Upload failed: ${U.message}`,!0)}finally{me&&(me.style.display="none")}}}),x.querySelectorAll(".btn-play-att-video").forEach(D=>{D.onclick=()=>{const U=D.dataset.slot,b=x.querySelector("#"+U);if(b){const le=b.style.display==="none";b.style.display=le?"block":"none",D.textContent=le?"⏸ Close Video":"▶ Play Video";const se=b.querySelector("video");se&&le?se.play().catch(()=>{}):se&&se.pause()}}}),x.querySelectorAll(".btn-del-att").forEach(D=>{D.onclick=async()=>{const U=D.dataset.attId;try{R=await at(`/tickets/${R._id}/attachments/${U}`),ye()}catch(b){$(b.message,!0)}}}),x.querySelectorAll(".ci-360-act-tab").forEach(D=>{D.onclick=()=>{V=D.dataset.actTab,ye()}});const ke=x.querySelector("#inp-new-comment"),ee=x.querySelector("#btn-submit-comment");ee&&ke&&(ee.onclick=async()=>{const D=ke.value.trim();if(D)try{ee.disabled=!0,ee.textContent="Saving...",R=await we(`/tickets/${R._id}/comments`,{content:D}),ye(),$("Comment added",!1)}catch(U){$(U.message||"Failed to add comment",!0)}finally{ee.disabled=!1}});const Ie=x.querySelector("#btn-open-link-dialog"),ze=x.querySelector("#ci-360-link-box"),ce=x.querySelector("#btn-cancel-link"),fe=x.querySelector("#btn-submit-link"),de=x.querySelector("#inp-link-target"),Ae=x.querySelector("#sel-link-rel");Ie&&ze&&(Ie.onclick=()=>{ze.style.display="block"}),ce&&ze&&(ce.onclick=()=>{ze.style.display="none"}),fe&&ze&&(fe.onclick=async()=>{const D=de?.value.trim(),U=Ae?.value||"relates to";if(D)try{fe.disabled=!0,R=await we(`/tickets/${R._id}/links`,{targetTicketId:D,relationship:U}),ye(),$(`Linked with ${D}`,!1)}catch(b){$(b.message||"Failed to link ticket",!0)}finally{fe.disabled=!1}}),x.querySelectorAll(".btn-del-link").forEach(D=>{D.onclick=async()=>{const U=D.dataset.linkId;try{R=await at(`/tickets/${R._id}/links/${U}`),ye()}catch(b){$(b.message,!0)}}});const Re=x.querySelector("#btn-open-worklog-dialog"),ue=x.querySelector("#ci-360-worklog-box"),Ne=x.querySelector("#btn-cancel-worklog"),Oe=x.querySelector("#btn-submit-worklog"),Fe=x.querySelector("#inp-worklog-time"),De=x.querySelector("#inp-worklog-desc");Re&&ue&&(Re.onclick=()=>{ue.style.display="block"}),Ne&&ue&&(Ne.onclick=()=>{ue.style.display="none"}),Oe&&ue&&(Oe.onclick=async()=>{const D=Fe?.value.trim(),U=De?.value.trim();if(!D){$("Enter time spent (e.g. 2h 30m)",!0);return}try{Oe.disabled=!0,R=await we(`/tickets/${R._id}/worklogs`,{timeSpent:D,description:U}),ye(),$("Work logged",!1)}catch(b){$(b.message||"Failed to log work",!0)}finally{Oe.disabled=!1}});const Me=x.querySelector("#btn-delete-ticket");Me&&(Me.onclick=async()=>{if(confirm(`Are you sure you want to permanently delete ticket ${R.ticketId}?`))try{Me.disabled=!0,await at(`/tickets/${R._id}`),$(`Ticket ${R.ticketId} deleted`,!1),lt(),await it(),ct(),await be()}catch(D){$(D.message||"Failed to delete ticket",!0),Me.disabled=!1}})}function lt(){R=null,ae=!1;const x=o.querySelector("#ci-360-modals-root");x&&(x.innerHTML="")}function ft(x=null){const T=o.querySelector("#ci-360-modals-root");if(!T)return;const i=x||(q.jobId&&q.jobId!=="all"?q.jobId:null);T.innerHTML=`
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
                  ${Tt.map(n=>`<option value="${n.key}">${n.icon} ${n.label}</option>`).join("")}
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
                  ${r.map(n=>{const t=d&&String(d._id||d.id)===String(n._id);return`
                      <label class="ci-360-emp-check-item ${t?"selected":""}">
                        <input type="checkbox" class="chk-create-emp" value="${n._id}" ${t?"checked":""} />
                        <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                          ${(n.name||"U").slice(0,1).toUpperCase()}
                        </div>
                        <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                          ${y(n.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${y(n.role)})${t?" — (You)":""}</span>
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
                  ${Z.map(n=>`
                    <option value="${n._id}" ${i&&String(i)===String(n._id)?"selected":""}>
                      📁 ${y(n.title||"Untitled Job")}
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
    `;const u=()=>{T.querySelectorAll(".ci-360-emp-check-item").forEach(n=>{const t=n.querySelector(".chk-create-emp");n.classList.toggle("selected",!!t?.checked)})};T.querySelectorAll(".chk-create-emp").forEach(n=>{n.onchange=u});const C=T.querySelector("#btn-create-assign-self");C&&d&&(C.onclick=()=>{const n=String(d._id||d.id);T.querySelectorAll(".chk-create-emp").forEach(t=>{t.value===n&&(t.checked=!0)}),u()});const I=T.querySelector("#btn-create-clear-assign");I&&(I.onclick=()=>{T.querySelectorAll(".chk-create-emp").forEach(n=>{n.checked=!1}),u()});const w=[],z=T.querySelector("#inp-create-ticket-att"),H=T.querySelector("#create-att-list"),_=T.querySelector("#create-att-count"),F=T.querySelector("#create-att-progress"),j=()=>{_&&(_.textContent=`${w.length} file(s) attached`),H&&(H.innerHTML=w.map((n,t)=>{const c=n.type&&n.type.includes("video")||n.name&&n.name.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
          <div class="ci-360-att-card">
            <div class="ci-360-att-left">
              <span>${c?"🎬":"📎"}</span>
              <div style="display:flex;flex-direction:column;min-width:0;">
                <span class="ci-360-att-name" title="${y(n.name)}">${y(n.name)}</span>
                <span style="font-size:10px;color:#94a3b8;">${fa(n.size)} ${c?"• MP4":""}</span>
              </div>
            </div>
            <button type="button" class="ci-360-att-del btn-del-pending-att" data-idx="${t}" title="Remove">&times;</button>
          </div>
        `}).join(""),H.querySelectorAll(".btn-del-pending-att").forEach(n=>{n.onclick=()=>{w.splice(Number(n.dataset.idx),1),j()}}))};z&&(z.onchange=async()=>{const n=Array.from(z.files||[]);if(z.value="",!!n.length){F&&(F.style.display="block",F.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${n.length} file(s)</strong> in parallel...</span>
              <span id="create-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="create-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{(await ha(n,c=>{const h=T.querySelector("#create-prog-pct"),P=T.querySelector("#create-prog-bar");h&&(h.textContent=`${c}%`),P&&(P.style.width=`${c}%`)})).forEach(c=>{w.push({name:c.name,url:c.url,size:c.size||0,type:c.type||"application/octet-stream"})}),j()}catch(t){$(`Failed to upload files: ${t.message}`,!0)}finally{F&&(F.style.display="none"),z.value=""}}});const g=()=>{T.innerHTML=""},O=T.querySelector("#btn-close-create-modal");O&&(O.onclick=g);const m=T.querySelector("#btn-cancel-create-ticket");m&&(m.onclick=g);const L=T.querySelector("#ci-360-create-backdrop");L&&(L.onclick=n=>{n.target===L&&g()});const l=T.querySelector("#btn-submit-create-ticket");l&&(l.onclick=async()=>{const n=T.querySelector("#create-ticket-title")?.value.trim(),t=T.querySelector("#create-ticket-desc")?.value.trim(),c=T.querySelector("#create-ticket-cat")?.value||"Task",h=T.querySelector("#create-ticket-pri")?.value||"Medium",E=Array.from(T.querySelectorAll(".chk-create-emp:checked")).map(M=>M.value),Y=T.querySelector("#create-ticket-duedate")?.value||null,W=T.querySelector("#create-ticket-job")?.value||null,N=T.querySelector("#create-ticket-url")?.value.trim()||"";if(!n){$("Ticket summary / title is required",!0);return}try{l.disabled=!0,l.textContent="Creating...";const M=await we("/tickets",{title:n,description:t,category:c,priority:h,assigneeIds:E,assigneeId:E[0]||null,dueDate:Y,jobId:W,linkUrl:N,attachments:w});$(`Ticket ${M.ticketId} created! 🎫`,!1),g(),await it(),ct(),await be(),mt(M._id)}catch(M){$(M.message||"Could not create ticket",!0),l.disabled=!1,l.textContent="Create Ticket 🚀"}})}o._openCreateTicketModal=ft,o._openTicketDetailModal=mt,o._setJobFilter=async x=>{q.jobId=x||"all";const T=o.querySelector("#ci-360-filter-job");T&&(T.value=q.jobId),Ke(),await be()}}export{mn as a,bn as b,un as i};
