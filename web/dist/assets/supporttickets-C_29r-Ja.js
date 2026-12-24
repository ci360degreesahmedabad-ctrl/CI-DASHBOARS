import{c as Oe,k as _,e as v,A as Ta,B as tt,l as at,x as Fa,p as Lt,y as Pa,z as ma,m as Jt,j as $e,C as La,E as za,F as fa,G as ia,H as ha}from"./api-Dmem12zc.js";const xa={displayName:"Daily Planner",weekStartsOn:1,timezone:"Asia/Kolkata",defaultPriority:"Medium",density:"comfortable",soundEnabled:!0};function ja(){try{const r=localStorage.getItem("ci360_planner_settings");if(r)return Object.assign({},xa,JSON.parse(r))}catch{}return Object.assign({},xa)}function Ma(r){try{localStorage.setItem("ci360_planner_settings",JSON.stringify(r))}catch{}}function Ge(){const r=new Date,a=r.getFullYear(),t=String(r.getMonth()+1).padStart(2,"0"),c=String(r.getDate()).padStart(2,"0");return`${a}-${t}-${c}`}function Kt(r,a){const t=new Date(r+"T00:00:00");t.setDate(t.getDate()+a);const c=t.getFullYear(),S=String(t.getMonth()+1).padStart(2,"0"),f=String(t.getDate()).padStart(2,"0");return`${c}-${S}-${f}`}function _t(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}):"—"}function Ne(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}):"—"}function qa(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short"}):""}function qt(r,a=1){const t=new Date(r+"T00:00:00"),c=t.getDay(),S=(c<a?7:0)+c-a,f=new Date(t);f.setDate(t.getDate()-S);const p=[];for(let E=0;E<7;E++){const l=new Date(f);l.setDate(f.getDate()+E);const Q=l.getFullYear(),B=String(l.getMonth()+1).padStart(2,"0"),O=String(l.getDate()).padStart(2,"0");p.push(`${Q}-${B}-${O}`)}return p}function Ba(){try{const r=window.AudioContext||window.webkitAudioContext;if(!r)return;const a=new r,t=a.currentTime,c=a.createOscillator(),S=a.createGain();c.type="sine",c.frequency.setValueAtTime(523.25,t),c.frequency.exponentialRampToValueAtTime(783.99,t+.15),S.gain.setValueAtTime(.2,t),S.gain.exponentialRampToValueAtTime(.001,t+.35),c.connect(S),S.connect(a.destination),c.start(t),c.stop(t+.35)}catch{}}function un(r,a={}){const{userRole:t="employee",currentUser:c=null,onNavigate:S=null}=a,f=t==="superadmin"||t==="admin",p=String(t||c?.role||"").toLowerCase()==="superadmin";let E=ja(),l={selectedDate:Ge(),viewMode:"daily",filterStatus:"all",searchQuery:"",groupByEmployee:f,collapsedEmployees:{},selectedCategory:"all",selectedPersonnelId:"all",reportPersonnelId:"all",tasks:[],personnelList:[],clientList:[],loading:!1};Ra(),Q();async function Q(){l.loading=!0,B();try{const n=[Oe("/tasks"),Oe("/personnel").catch(()=>[]),Oe("/clients").catch(()=>[])],[h,$,C]=await Promise.all(n);l.tasks=Array.isArray(h)?h:[],$&&(l.personnelList=Array.isArray($)?$:[]),C&&(l.clientList=Array.isArray(C)?C:[])}catch(n){_("Failed to load planner tasks: "+n.message,!0)}finally{l.loading=!1,ae()}}function B(){r.innerHTML=`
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
    `}function O(n){return l.tasks.filter(h=>{if(h.isDeleted===!0)return!1;if(f&&l.selectedPersonnelId!=="all"){const D=h.personnelId?._id||h.personnelId,L=String(D)===String(l.selectedPersonnelId),N=Array.isArray(h.coOwners)&&h.coOwners.some(w=>{const z=w.personnelId?._id||w.personnelId||w.userId?._id||w.userId;return String(z)===String(l.selectedPersonnelId)});if(!L&&!N)return!1}const $=h.completionDateStr||h.dateStr||(h.dueDate?new Date(h.dueDate).toISOString().slice(0,10):""),C=h.assignedDateStr||(h.assignedDate?new Date(h.assignedDate).toISOString().slice(0,10):"")||(h.createdAt?new Date(h.createdAt).toISOString().slice(0,10):"")||$;if(h.status==="In Progress"){const D=C&&$&&C<=$?C:$||C,L=C&&$&&C<=$?$:C||$;if(D&&L){if(n>=D&&n<=L)return!0}else{if($&&$===n)return!0;if(C&&C===n)return!0}}return $&&$===n||h.status!=="Completed"&&C&&C===n?!0:!$&&!C?n===Ge():!1})}function V(n,h){if(n.status==="Completed")return!1;const $=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):"");return $?$<h:!1}function X(n,h){const $=n.length,C=n.filter(z=>z.status==="Completed").length,D=n.filter(z=>z.status==="In Progress").length,L=n.filter(z=>z.status==="Pending"||z.status==="Todo").length,N=n.filter(z=>V(z,h)).length,w=$>0?Math.round(C/$*100):0;return{total:$,completed:C,inProgress:D,pending:L,overdue:N,percent:w}}function ae(){const n=Ge(),h=l.selectedDate===n,$=O(l.selectedDate),C=X($,n);r.innerHTML=`
      <div class="ci360-planner-wrap ${E.density==="compact"?"is-compact":""}">
        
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
              <h1 class="ci360-planner-heading">${v(E.displayName||"Daily Planner")}</h1>
              <p class="ci360-planner-subheading">Plan your day. Track your progress.</p>
            </div>
          </div>

          <div class="ci360-planner-header-actions">
            <!-- View Mode Switcher -->
            <div class="ci360-view-switcher" role="tablist">
              <button type="button" class="ci360-switch-btn ${l.viewMode==="daily"?"active":""}" id="btnViewDaily" title="Daily View">
                <span>📅 Daily</span>
              </button>
              <button type="button" class="ci360-switch-btn ${l.viewMode==="weekly"?"active":""}" id="btnViewWeekly" title="Weekly View">
                <span>🗓️ Weekly</span>
              </button>
              <button type="button" class="ci360-switch-btn ${l.viewMode==="report"?"active":""}" id="btnViewReport" title="Weekly Analytics & Report">
                <span>📊 Report</span>
              </button>
            </div>

            <!-- Primary Add Task Button -->
            <button type="button" class="ci360-btn-primary ${!p&&l.selectedDate<n?"is-locked-past":""}" id="btnOpenAddTaskModal" title="${!p&&l.selectedDate<n?"Cannot add tasks on previous dates (switch to today or later)":"Add Task"}">
              ${!p&&l.selectedDate<n?`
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
              <span class="date-text" id="displayDateLabel">${_t(l.selectedDate)}</span>
              <input type="date" class="ci360-hidden-date-input" id="hiddenDateInput" value="${l.selectedDate}">
            </div>

            <button type="button" class="ci360-nav-arrow" id="btnNextDay" title="Next Day">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>
            </button>

            <button type="button" class="ci360-today-btn ${h?"is-current":""}" id="btnJumpToday">
              Today
            </button>
          </div>

          <!-- Superadmin Team Filter -->
          ${f?`
            <div class="ci360-team-filter-wrap">
              <label for="admTeamSelect" class="ci360-label-inline">Team:</label>
              <select id="admTeamSelect" class="ci360-select-inline">
                <option value="all" ${l.selectedPersonnelId==="all"?"selected":""}>All Team Members</option>
                ${l.personnelList.map(D=>`
                  <option value="${D._id}" ${l.selectedPersonnelId===String(D._id)?"selected":""}>
                    ${v(D.name)} (${v(D.department||D.role||"Team")})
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
              <div class="ci360-circular-progress" style="--val: ${C.percent};">
                <svg viewBox="0 0 36 36" class="ci360-circular-svg">
                  <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path class="circle-fill" stroke-dasharray="${C.percent}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div class="ring-text">
                  <span class="ring-num">${C.percent}%</span>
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
                  <span class="kpi-num">${C.total}</span>
                  <span class="kpi-label">Total Tasks</span>
                </div>
              </div>
              <div class="kpi-box completed">
                <div class="kpi-icon-wrap completed">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${C.completed}</span>
                  <span class="kpi-label">Completed</span>
                </div>
              </div>
              <div class="kpi-box in-progress">
                <div class="kpi-icon-wrap in-prog">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${C.inProgress}</span>
                  <span class="kpi-label">In Progress</span>
                </div>
              </div>
              <div class="kpi-box pending">
                <div class="kpi-icon-wrap pending">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 22h14M5 2h14m-2 20v-5a5 5 0 0 0-2.83-4.5A5 5 0 0 0 17 7V2M7 22v-5a5 5 0 0 1 2.83-4.5A5 5 0 0 1 7 7V2"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${C.pending}</span>
                  <span class="kpi-label">Pending</span>
                </div>
              </div>
              ${C.overdue>0?`
                <div class="kpi-box overdue">
                  <div class="kpi-icon-wrap overdue">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  </div>
                  <div class="kpi-text-wrap">
                    <span class="kpi-num">${C.overdue}</span>
                    <span class="kpi-label">Overdue</span>
                  </div>
                </div>
              `:""}
            </div>
          </div>

          <!-- Progress Bar Ribbon -->
          <div class="ci360-linear-progress-wrap">
            <div class="ci360-linear-bar" style="width: ${C.percent}%"></div>
          </div>
        </section>

        <!-- View Content Area (Daily, Weekly, or Report) -->
        <main class="ci360-planner-content" id="plannerContentArea">
          ${Ie($,C)}
        </main>

      </div>
    `,pt(),At()}function Ie(n,h){return l.viewMode==="weekly"?ct():l.viewMode==="report"?Ue():Ye(n,h)}function Ye(n,h){const $=Ge(),C=l.selectedDate<$;let D=n;if(l.filterStatus==="pending"?D=D.filter(w=>w.status==="Pending"||w.status==="Todo"):l.filterStatus==="in_progress"?D=D.filter(w=>w.status==="In Progress"):l.filterStatus==="completed"?D=D.filter(w=>w.status==="Completed"):l.filterStatus==="overdue"?D=D.filter(w=>V(w,$)):l.filterStatus==="recent"&&(D=[...n].sort((w,z)=>new Date(z.updatedAt||z.createdAt||0)-new Date(w.updatedAt||w.createdAt||0))),l.searchQuery){const w=l.searchQuery.toLowerCase().trim();D=D.filter(z=>{const R=(z.title||"").toLowerCase(),b=(z.description||"").toLowerCase(),M=(z.category||"").toLowerCase(),A=(z.clientName||"").toLowerCase(),i=(z.personnelId?.name||z.userId?.name||"").toLowerCase(),o=(z.createdByName||z.createdBy?.name||(z.createdBy?.email?z.createdBy.email.split("@")[0]:"")).toLowerCase(),e=Array.isArray(z.coOwners)?z.coOwners.map(u=>(u.name||"").toLowerCase()).join(" "):"",s=(z.clientId?.name||z.jobId?.clientId?.name||"").toLowerCase();return R.includes(w)||b.includes(w)||M.includes(w)||A.includes(w)||i.includes(w)||o.includes(w)||e.includes(w)||s.includes(w)})}l.filterStatus!=="recent"&&D.sort((w,z)=>{if(w.status==="Completed"&&z.status!=="Completed")return 1;if(w.status!=="Completed"&&z.status==="Completed")return-1;const R={Urgent:0,High:1,Medium:2,Low:3};return(R[w.priority]||2)-(R[z.priority]||2)});const L=new Map;D.forEach(w=>{let z="unassigned",R="Unassigned / Team",b="",M="";w.personnelId&&typeof w.personnelId=="object"&&w.personnelId._id?(z=String(w.personnelId._id),R=w.personnelId.name||"Team Member",M=w.personnelId.role||"Personnel",b=w.personnelId.department||""):w.userId&&typeof w.userId=="object"&&w.userId._id?(z=String(w.userId._id),R=w.userId.name||"User",M=w.userId.role||"Member"):(w.createdByName||w.createdBy&&w.createdBy.name)&&(R=w.createdByName||w.createdBy.name,z="creator_"+R.toLowerCase().replace(/[^a-z0-9]/g,"_"),M="Creator"),L.has(z)||L.set(z,{key:z,name:R,department:b,role:M,tasks:[]}),L.get(z).tasks.push(w)});const N=Array.from(L.values()).sort((w,z)=>w.key==="unassigned"?1:z.key==="unassigned"?-1:w.name.localeCompare(z.name));return`
      <div class="ci360-today-focus-section">
        
        <!-- Section Header with Search & Filter Chips -->
        <div class="ci360-focus-header">
          <div class="ci360-focus-title-wrap" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <h2 class="ci360-focus-title" style="margin:0;">
              <span class="accent-dot"></span>
              ${C?"Focus Archive":"Today's Focus"}
            </h2>
            <span class="ci360-task-count-badge">${D.length} ${D.length===1?"task":"tasks"}</span>
            ${p||!C?`
              <button type="button" class="ci360-btn-primary" id="btnFocusAddTask" style="padding:6px 14px;font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:6px;border-radius:var(--r-md);margin-left:4px;cursor:pointer;box-shadow:0 2px 6px rgba(0,112,243,0.25);">
                <span style="font-size:15px;line-height:1;font-weight:800;">+</span> Add Task
              </button>
            `:""}
          </div>

          <div class="ci360-focus-controls">
            <!-- Filter Pills -->
            <div class="ci360-filter-pills">
              <button type="button" class="filter-pill ${l.filterStatus==="all"?"active":""}" data-f="all">All (${h.total})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="pending"?"active":""}" data-f="pending">Pending (${h.pending})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="in_progress"?"active":""}" data-f="in_progress">In Progress (${h.inProgress})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="completed"?"active":""}" data-f="completed">Completed (${h.completed})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="recent"?"active":""}" data-f="recent" title="Latest added, completed, or changed tasks">🕒 Recent</button>
              ${h.overdue>0?`
                <button type="button" class="filter-pill overdue ${l.filterStatus==="overdue"?"active":""}" data-f="overdue">Overdue (${h.overdue})</button>
              `:""}
            </div>

            <!-- Admin Employee Grouping Controls -->
            ${f?`
              <div class="ci360-admin-emp-controls" style="display:flex;align-items:center;gap:6px;">
                <button type="button" class="filter-pill ${l.groupByEmployee?"active":""}" id="btnToggleEmpGrouping" title="Group and collapse tasks by employee">
                  👥 ${l.groupByEmployee?"By Employee":"Flat List"}
                </button>
                ${l.groupByEmployee&&N.length>0?`
                  <button type="button" class="filter-pill" id="btnExpandAllEmp" title="Expand all employee tasks">⊞ Expand</button>
                  <button type="button" class="filter-pill" id="btnCollapseAllEmp" title="Collapse all employee tasks">⊟ Collapse</button>
                `:""}
              </div>
            `:""}

            <!-- Search Bar with employee search support -->
            <div class="ci360-search-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" id="plannerTaskSearchInp" placeholder="Search tasks, client name, employee or co-owner..." value="${v(l.searchQuery)}">
              ${l.searchQuery?'<button type="button" id="btnClearSearch" class="clear-search-btn">×</button>':""}
            </div>
          </div>
        </div>

        <!-- Past Date Banner (Only for Previous Dates when restricted) -->
        ${C&&!p?`
          <div class="ci360-past-date-banner">
            <div class="past-banner-icon">🔒</div>
            <div class="past-banner-body">
              <div class="past-banner-title">Previous Date (${Ne(l.selectedDate)})</div>
              <div class="past-banner-desc">
                Adding new tasks on previous dates is restricted. You can edit existing tasks, adjust completion dates, or mark tasks as completed.
              </div>
            </div>
          </div>
        `:""}

        <!-- Task List or Empty State -->
        <div class="ci360-tasks-container">
          ${D.length===0?it(C):f&&l.groupByEmployee?`
              <div class="ci360-emp-groups-container">
                ${N.map(w=>{const z=!!l.collapsedEmployees[w.key],R=w.tasks.filter(i=>i.status==="Completed").length,b=w.tasks.filter(i=>i.status==="In Progress").length,M=w.tasks.filter(i=>i.status==="Pending"||i.status==="Todo").length,A=w.tasks.length>0?Math.round(R/w.tasks.length*100):0;return`
                    <div class="ci360-emp-group-card ${z?"is-collapsed":""}" data-emp-key="${w.key}">
                      <div class="ci360-emp-group-header" data-action="toggle-emp-group" data-emp-key="${w.key}" role="button" tabindex="0">
                        <div class="emp-group-left">
                          <span class="emp-collapse-icon">${z?"▶":"▼"}</span>
                          <div class="emp-avatar">${v((w.name||"U").charAt(0).toUpperCase())}</div>
                          <div class="emp-info">
                            <span class="emp-name">${v(w.name)}</span>
                            ${w.department||w.role?`<span class="emp-subtitle">${v(w.department?w.department+" · "+w.role:w.role)}</span>`:""}
                          </div>
                        </div>

                        <div class="emp-group-right">
                          <span class="emp-stat-pill total">${w.tasks.length} ${w.tasks.length===1?"task":"tasks"}</span>
                          <span class="emp-stat-pill done">${R} done</span>
                          ${b>0?`<span class="emp-stat-pill in-prog">${b} in progress</span>`:""}
                          ${M>0?`<span class="emp-stat-pill pending">${M} pending</span>`:""}
                          <div class="emp-mini-bar-wrap" title="${A}% completed">
                            <div class="emp-mini-bar-fill" style="width:${A}%;"></div>
                          </div>
                        </div>
                      </div>

                      ${z?"":`
                        <div class="ci360-emp-group-body">
                          <div class="ci360-task-list">
                            ${w.tasks.map(i=>Ct(i,$)).join("")}
                          </div>
                        </div>
                      `}
                    </div>
                  `}).join("")}
              </div>
            `:`
              <div class="ci360-task-list">
                ${D.map(w=>Ct(w,$)).join("")}
              </div>
            `}
        </div>

      </div>
    `}function it(n=!1){return`
      <div class="ci360-empty-focus-state">
        <div class="empty-icon-wrap">${n?"📜":"✨"}</div>
        <h3>No tasks found for ${Ne(l.selectedDate)}</h3>
        <p>${n?"No scheduled tasks were recorded on this past date.":"Your schedule is clean and ready. Add your first priority task above or import your daily agenda."}</p>
        ${p||!n?`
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
    `}function dt(n,h=""){const $=(n.personnelId?.name||n.userId?.name||"").trim(),C=(n.createdByName||n.createdBy?.name||(n.createdBy?.email?n.createdBy.email.split("@")[0]:"")).trim(),D=String(n.createdBy?.role||"").toLowerCase(),L=D==="superadmin"||D==="admin"||/^super\s*admin$/i.test(C);return $&&L?$:C||$||h}function Ct(n,h){const $=n.status==="Completed",C=V(n,h),D=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):h),L=n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):"")||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):""),N=n.status==="In Progress"&&L&&D&&L!==D,w=`pri-${(n.priority||"medium").toLowerCase()}`,z=`status-${(n.status||"pending").toLowerCase().replace(/\s+/g,"-")}`,R=dt(n);return`
      <div class="ci360-task-card ${$?"is-completed":""} ${C?"is-overdue":""}" data-id="${n._id}">
        
        <!-- Completion Checkbox -->
        <button type="button" class="ci360-task-check ${$?"checked":""}" data-action="toggle" data-id="${n._id}" title="${$?"Reopen task":"Mark as done"}">
          <svg class="check-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </button>

        <!-- Main Task Info -->
        <div class="ci360-task-body">
          <div class="ci360-task-title-row">
            <span class="ci360-task-title">${v(n.title)}</span>
          </div>

          ${n.description?`
            <div class="ci360-task-desc">${v(n.description)}</div>
          `:""}

          <!-- Metadata Badges -->
          <div class="ci360-task-badges">
            <!-- Priority Badge -->
            <span class="ci360-badge ${w}">
              <span class="badge-dot"></span>
              ${v(n.priority||"Medium")}
            </span>

            <!-- Status Badge -->
            <span class="ci360-badge ${z}">
              ${v(n.status||"Pending")}
            </span>

            <!-- Completion Date / Date Span Badge (Always Visible & Prominent) -->
            ${N?`
              <span class="ci360-badge completion-badge" style="background:rgba(59,130,246,0.15);color:#3b82f6;border-color:rgba(59,130,246,0.3);" title="In Progress from ${Ne(L)} to ${Ne(D)}">
                📅 ${Ne(L)} ➔ Due: ${Ne(D)}
              </span>
            `:`
              <span class="ci360-badge completion-badge" title="Target Completion Date: ${D}">
                📅 Due: ${Ne(D)}
              </span>
            `}

            <!-- Date Changed / Rescheduled Badge (prominently shown when date is changed) -->
            ${n.rescheduledFrom&&n.rescheduledFrom!==D?`
              <span class="ci360-badge date-changed-badge" title="Rescheduled from ${Ne(n.rescheduledFrom)} to ${Ne(D)} (${n.dateChangeCount||1} change${(n.dateChangeCount||1)>1?"s":""})">
                🔄 Date Changed: ${Ne(n.rescheduledFrom)} ➔ ${Ne(D)}
              </span>
            `:""}

            <!-- Added By Badge (Shows Who Created the Task) -->
            ${R?`
              <span class="ci360-badge creator-badge" title="Created / Added by: ${v(R)}">
                ✍️ Added by: ${v(R)}
              </span>
            `:""}

            <!-- Category (Hide if empty or General) -->
            ${n.category&&n.category.trim()&&!["general","#general"].includes(n.category.trim().toLowerCase())?`
              <span class="ci360-badge category-badge">
                #${v(n.category.replace(/^#/,""))}
              </span>
            `:""}

            <!-- Overdue Warning -->
            ${C?`
              <span class="ci360-badge overdue-badge">
                ⚠️ Past Due
              </span>
            `:""}

            <!-- Superadmin assigned employee name (if different from addedByName) -->
            ${f&&(n.personnelId?.name||n.userId?.name)&&(n.personnelId?.name||n.userId?.name)!==R?`
              <span class="ci360-badge personnel-badge" title="Assigned Employee">
                👤 Assigned: ${v(n.personnelId?.name||n.userId?.name)}
              </span>
            `:""}

            <!-- Co-Owners Badge (Multiple People) -->
            ${Array.isArray(n.coOwners)&&n.coOwners.length>0?`
              <span class="ci360-badge coowner-badge" style="background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);" title="Co-Owners: ${n.coOwners.map(b=>b.name).filter(Boolean).join(", ")}">
                👥 Co-Owners: ${v(n.coOwners.map(b=>b.name).filter(Boolean).join(", "))}
              </span>
            `:""}

            <!-- Client Badge -->
            ${n.clientName||n.clientId?.name||n.jobId?.clientId?.name?`
              <span class="ci360-badge client-badge" style="background:rgba(16,185,129,0.1);color:#10b981;border:1px solid rgba(16,185,129,0.25);" title="Client: ${v(n.clientName||n.clientId?.name||n.jobId?.clientId?.name)}">
                🏢 ${v(n.clientName||n.clientId?.name||n.jobId?.clientId?.name)}
              </span>
            `:""}

            <!-- Attachments Badge -->
            ${Array.isArray(n.attachments)&&n.attachments.length>0?`
              <span class="ci360-badge attachments-badge btn-view-task-atts" data-id="${n._id}" style="background:rgba(59,130,246,0.12);color:#2563eb;border:1px solid rgba(59,130,246,0.25);cursor:pointer;" title="Click to view/edit ${n.attachments.length} attachment(s)">
                📎 ${n.attachments.length} file${n.attachments.length===1?"":"s"}
              </span>
            `:""}
          </div>

          <!-- Image Thumbnails Strip if any -->
          ${Array.isArray(n.attachments)&&n.attachments.some(b=>b.type&&b.type.startsWith("image/")||b.name&&b.name.match(/\.(png|jpe?g|gif|webp|svg)$/i))?`
            <div class="ci360-task-thumb-strip">
              ${n.attachments.filter(b=>b.type&&b.type.startsWith("image/")||b.name&&b.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).slice(0,6).map(b=>`
                <div class="ci360-att-thumb-box btn-preview-task-att" data-url="${v(b.url)}" data-name="${v(b.name)}" title="${v(b.name)}">
                  <img src="${v(b.url)}" alt="${v(b.name)}" loading="lazy" />
                </div>
              `).join("")}
              ${n.attachments.filter(b=>b.type&&b.type.startsWith("image/")||b.name&&b.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length>6?`
                <span class="att-more-count">+${n.attachments.filter(b=>b.type&&b.type.startsWith("image/")||b.name&&b.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length-6} more</span>
              `:""}
            </div>
          `:""}
        </div>

        <!-- Task Actions Menu: Previous tasks can be edited, deleted, changed by all -->
        <div class="ci360-task-actions">
          <button type="button" class="task-action-btn edit" data-action="edit" data-id="${n._id}" title="Edit task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button type="button" class="task-action-btn delete" data-action="delete" data-id="${n._id}" title="Delete task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>

      </div>
    `}function ct(){const n=qt(l.selectedDate,E.weekStartsOn),h=Ne(n[0]),$=Ne(n[6]),C=Ge(),D=n.flatMap(z=>O(z)),L=new Map;D.forEach(z=>{const R=z._id?String(z._id):JSON.stringify(z);L.set(R,z)});const N=Array.from(L.values()),w=X(N,C);return`
      <div class="ci360-weekly-planner-section">
        
        <!-- Week Navigator Banner -->
        <div class="ci360-week-banner">
          <div class="week-title-wrap">
            <h2 class="week-title">Weekly Schedule</h2>
            <span class="week-range-text">${h} – ${$}</span>
          </div>

          <div class="week-controls">
            <button type="button" class="ci360-btn-secondary" id="btnPrevWeek">‹ Prev Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnThisWeek">This Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnNextWeek">Next Week ›</button>
          </div>
        </div>

        <!-- 8-Card Modern Weekly Grid (7 Days + Week at a Glance) -->
        <div class="ci360-week-grid modern-grid">
          ${n.map(z=>{const R=z===C,b=z===l.selectedDate,M=O(z),A=X(M,C),i=new Date(z+"T00:00:00"),o=i.toLocaleDateString("en-US",{weekday:"short"}),e=i.toLocaleDateString("en-US",{weekday:"long"}),s=i.toLocaleDateString("en-US",{month:"short"}),u=i.getDate();return`
              <div class="ci360-weekly-day-card ${R?"is-today":""} ${b?"is-selected":""}" data-date="${z}">
                
                <!-- Day Card Header -->
                <div class="weekly-day-header ${R?"today-banner":""}">
                  <div class="day-badge-box">
                    <span class="day-badge-name">${o}</span>
                    <span class="day-badge-num">${u}</span>
                  </div>
                  <div class="day-header-meta">
                    <div class="day-full-name">${e}, ${s} ${u}</div>
                    <div class="day-header-stats-row">
                      <span class="day-done-label">${A.completed}/${A.total} Done</span>
                      <div class="day-progress-track">
                        <div class="day-progress-bar" style="width: ${A.percent}%"></div>
                      </div>
                    </div>
                  </div>
                  <button type="button" class="day-action-clipboard-btn" data-action="add-day" data-date="${z}" title="Add/Manage tasks for ${e}">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                    </svg>
                  </button>
                </div>

                <!-- Day Card Tasks List -->
                <div class="weekly-day-tasks">
                  ${M.length===0?`
                    <div class="weekly-empty-state">
                      <span>No tasks scheduled</span>
                    </div>
                  `:M.map(k=>{const g=k.status==="Completed",U=(k.priority||"medium").toLowerCase(),G=k.priority?k.priority.charAt(0).toUpperCase()+k.priority.slice(1).toLowerCase():"Medium";return`
                      <div class="weekly-task-item ${g?"done":""}" data-id="${k._id}">
                        <button type="button" class="weekly-check-btn ${g?"checked":""}" data-action="toggle" data-id="${k._id}" title="Mark ${g?"Incomplete":"Complete"}">
                          ${g?`
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          `:""}
                        </button>
                        <span class="weekly-task-title ${g?"strike":""}" data-action="edit" data-id="${k._id}" title="${v(k.title)}">
                          ${v(k.title)}
                        </span>
                        <span class="weekly-pri-badge pri-${U}">
                          ${G}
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
                  <div class="glance-m-val">${w.total}</div>
                  <div class="glance-m-lbl">Total Tasks</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon completed">✅</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${w.completed}</div>
                  <div class="glance-m-lbl">Completed</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon in-progress">🔄</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${w.inProgress}</div>
                  <div class="glance-m-lbl">In Progress</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon pending">⏳</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${w.pending}</div>
                  <div class="glance-m-lbl">Pending</div>
                </div>
              </div>
            </div>

            <div class="glance-footer">
              <div class="glance-progress-track">
                <div class="glance-progress-bar" style="width: ${w.percent}%"></div>
              </div>
              <div class="glance-progress-caption">
                ${w.completed} / ${w.total} Tasks (${w.percent}% Complete)
              </div>
            </div>
          </div>

        </div>

      </div>
    `}function Ue(){const n=qt(l.selectedDate,E.weekStartsOn),h=_t(n[0]),$=_t(n[6]),C=Ge(),D=l.reportPersonnelId||"all",L=l.personnelList.find(i=>String(i._id)===String(D)),N=L?L.name:"",w=l.tasks.filter(i=>{if(i.isDeleted===!0)return!1;const o=i.completionDateStr||i.dateStr||(i.dueDate?new Date(i.dueDate).toISOString().slice(0,10):""),e=i.assignedDateStr||(i.assignedDate?new Date(i.assignedDate).toISOString().slice(0,10):"")||o;if(!(i.status==="In Progress"&&e&&o?n.some(u=>u>=e&&u<=o):n.includes(o)||n.includes(e)))return!1;if(D!=="all"){const u=String(i.personnelId?._id||i.personnelId||""),k=Array.isArray(i.coOwners)&&i.coOwners.some(g=>String(g.personnelId?._id||g.personnelId||g.userId?._id||g.userId||"")===String(D));return u===String(D)||k}return!0}),z=w.length,R=w.filter(i=>i.status==="Completed").length,b=w.filter(i=>i.status==="In Progress").length,M=z>0?Math.round(R/z*100):0,A={Urgent:0,High:0,Medium:0,Low:0};return w.forEach(i=>{const o=i.priority||"Medium";A[o]!==void 0&&A[o]++}),`
      <div class="ci360-report-section">
        
        <div class="ci360-report-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <h2 style="font-size:22px;margin:0 0 4px">Weekly Productivity Report</h2>
            <div style="font-size:13px;color:var(--text-3);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>Week Period: ${h} – ${$}</span>
              ${D!=="all"&&N?`
                <span class="badge blue" style="font-size:11.5px;padding:2px 8px;font-weight:700;">👤 Employee: ${v(N)}</span>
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
                  <option value="all" ${D==="all"?"selected":""}>👥 All Team Members</option>
                  ${l.personnelList.map(i=>`
                    <option value="${i._id}" ${String(i._id)===String(D)?"selected":""}>
                      👤 ${v(i.name)} (${v(i.department||i.role||"Member")})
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
            <span class="value" style="font-size:28px">${z}</span>
          </div>
          <div class="card kpi">
            <span class="label">Completed Tasks</span>
            <span class="value" style="font-size:28px;color:var(--green-500)">${R}</span>
          </div>
          <div class="card kpi">
            <span class="label">In Progress</span>
            <span class="value" style="font-size:28px;color:var(--amber-500)">${b}</span>
          </div>
          <div class="card kpi">
            <span class="label">Weekly Completion</span>
            <span class="value" style="font-size:28px;color:var(--brand-600)">${M}%</span>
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
                ${n.map(i=>{const o=O(i),e=X(o,C);return`
                    <tr>
                      <td><strong>${qa(i)}</strong></td>
                      <td>${Ne(i)}</td>
                      <td>${e.total}</td>
                      <td style="color:var(--green-500);font-weight:600">${e.completed}</td>
                      <td>${e.pending+e.inProgress}</td>
                      <td>
                        <div style="display:flex;align-items:center;gap:8px">
                          <div style="flex:1;height:6px;background:var(--border-sm);border-radius:4px;overflow:hidden">
                            <div style="height:100%;background:var(--brand-600);width:${e.percent}%"></div>
                          </div>
                          <span style="font-size:12px;font-weight:600">${e.percent}%</span>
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
              <div style="font-size:22px;font-weight:700">${A.Urgent}</div>
            </div>
            <div class="kpi-box pri-high" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--amber-600)">High</div>
              <div style="font-size:22px;font-weight:700">${A.High}</div>
            </div>
            <div class="kpi-box pri-medium" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--blue-600)">Medium</div>
              <div style="font-size:22px;font-weight:700">${A.Medium}</div>
            </div>
            <div class="kpi-box pri-low" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--green-600)">Low</div>
              <div style="font-size:22px;font-weight:700">${A.Low}</div>
            </div>
          </div>
        </div>

      </div>
    `}function pt(){const n=document.getElementById("btnViewDaily"),h=document.getElementById("btnViewWeekly"),$=document.getElementById("btnViewReport");n&&(n.onclick=()=>{l.viewMode="daily",ae()}),h&&(h.onclick=()=>{l.viewMode="weekly",ae()}),$&&($.onclick=()=>{l.viewMode="report",ae()});const C=document.getElementById("btnPrevDay"),D=document.getElementById("btnNextDay"),L=document.getElementById("btnJumpToday"),N=document.getElementById("hiddenDateInput"),w=document.getElementById("datePickerBadge");C&&(C.onclick=()=>{l.selectedDate=Kt(l.selectedDate,-1),ae()}),D&&(D.onclick=()=>{l.selectedDate=Kt(l.selectedDate,1),ae()}),L&&(L.onclick=()=>{l.selectedDate=Ge(),ae()}),w&&N&&(w.onclick=()=>{try{typeof N.showPicker=="function"?N.showPicker():N.focus()}catch{N.focus()}},N.onchange=g=>{g.target.value&&(l.selectedDate=g.target.value,ae())});const z=document.getElementById("admTeamSelect");z&&(z.onchange=g=>{l.selectedPersonnelId=g.target.value,ae()});const R=document.getElementById("btnOpenAddTaskModal");R&&(R.onclick=()=>{if(!p&&l.selectedDate<Ge()){_("Cannot add tasks on previous dates. Please select Today or a future date to schedule a new task.",!0);return}Be()});const b=document.getElementById("btnOpenRecentModal");b&&(b.onclick=()=>{he()});const M=document.getElementById("btnPlannerActionsMenu"),A=document.getElementById("plannerActionsDropdown");M&&A&&(M.onclick=g=>{g.stopPropagation(),A.classList.toggle("hidden")},document.addEventListener("click",g=>{!A.contains(g.target)&&g.target!==M&&A.classList.add("hidden")}));const i=document.getElementById("btnActionImport");i&&(i.onclick=()=>{A?.classList.add("hidden"),gt()});const o=document.getElementById("btnActionExportPng");o&&(o.onclick=()=>{A?.classList.add("hidden"),Ae()});const e=document.getElementById("btnActionExportPdf");e&&(e.onclick=()=>{A?.classList.add("hidden"),rt()});const s=document.getElementById("btnActionAdminReport");s&&(s.onclick=()=>{A?.classList.add("hidden"),ut()});const u=document.getElementById("btnActionBackup");u&&(u.onclick=()=>{A?.classList.add("hidden"),F()});const k=document.getElementById("btnActionSettings");k&&(k.onclick=()=>{A?.classList.add("hidden"),Z()})}function At(n){if(l.viewMode==="daily"){document.querySelectorAll(".filter-pill").forEach(e=>{e.onclick=()=>{l.filterStatus=e.dataset.f,ae()}});const h=document.getElementById("plannerTaskSearchInp");h&&(h.oninput=e=>{const s=e.target.value;l.searchQuery=s;const u=e.target.selectionStart;ae();const k=document.getElementById("plannerTaskSearchInp");if(k&&(k.focus(),u!==null))try{k.setSelectionRange(u,u)}catch{}});const $=document.getElementById("btnClearSearch");$&&($.onclick=()=>{l.searchQuery="",ae()});const C=document.getElementById("btnFocusAddTask");C&&(C.onclick=()=>{Be(null,l.selectedDate)});const D=document.getElementById("btnEmptyStateAddTask");D&&(D.onclick=()=>{Be(null,l.selectedDate)});const L=document.getElementById("quickAddTitleInp"),N=document.getElementById("quickAddCompletionDate"),w=document.getElementById("quickAddPriority"),z=document.getElementById("quickAddCategory"),R=document.getElementById("btnQuickAddSubmit"),b=async()=>{const e=Ge();if(!p&&l.selectedDate<e){_("Cannot add tasks on previous dates. You can only view, edit, or mark existing tasks complete.",!0);return}const s=(L?.value||"").trim();if(!s){_("Please enter a task title",!0),L?.focus();return}const u=(N?.value||"").trim()||l.selectedDate;if(!p&&u<e){_("Cannot set completion date on a previous date.",!0);return}try{const k={title:s,assignedDate:l.selectedDate,assignedDateStr:l.selectedDate,dateStr:u,completionDate:u,completionDateStr:u,dueDate:u,priority:w?.value||E.defaultPriority,category:z?.value&&!["general","#general"].includes(z.value.toLowerCase())?z.value:"",status:"Pending"};if(f){const U=document.getElementById("quickAddAssignee")?.value;U==="all"?(k.assignAll=!0,k.personnelId="all"):U==="me"||!U?k.personnelId=null:U?k.personnelId=U:l.selectedPersonnelId!=="all"&&(k.personnelId=l.selectedPersonnelId)}const g=await $e("/tasks",k);l.tasks.unshift(g),_("Task added to today's focus! ✨"),L&&(L.value="",L.focus()),ae()}catch(k){_(k.message,!0)}};R&&(R.onclick=b),L&&(L.onkeydown=e=>{e.key==="Enter"&&b()}),document.querySelectorAll('[data-action="toggle-emp-group"]').forEach(e=>{e.onclick=()=>{const s=e.dataset.empKey;l.collapsedEmployees[s]=!l.collapsedEmployees[s],ae()}});const M=document.getElementById("btnToggleEmpGrouping");M&&(M.onclick=()=>{l.groupByEmployee=!l.groupByEmployee,ae()});const A=document.getElementById("btnExpandAllEmp");A&&(A.onclick=()=>{l.collapsedEmployees={},ae()});const i=document.getElementById("btnCollapseAllEmp");i&&(i.onclick=()=>{document.querySelectorAll(".ci360-emp-group-card").forEach(e=>{const s=e.dataset.empKey;s&&(l.collapsedEmployees[s]=!0)}),ae()});const o=document.getElementById("btnEmptyStateImport");o&&(o.onclick=()=>gt())}if(l.viewMode==="weekly"){const h=document.getElementById("btnPrevWeek"),$=document.getElementById("btnNextWeek"),C=document.getElementById("btnThisWeek");h&&(h.onclick=()=>{l.selectedDate=Kt(l.selectedDate,-7),ae()}),$&&($.onclick=()=>{l.selectedDate=Kt(l.selectedDate,7),ae()}),C&&(C.onclick=()=>{l.selectedDate=Ge(),ae()}),document.querySelectorAll(".day-col-header").forEach(D=>{D.onclick=()=>{l.selectedDate=D.dataset.date,l.viewMode="daily",ae()}}),document.querySelectorAll('[data-action="add-day"]').forEach(D=>{D.onclick=()=>{Be(null,D.dataset.date)}})}if(l.viewMode==="report"){const h=document.getElementById("selectWeeklyReportEmployee");h&&(h.onchange=D=>{l.reportPersonnelId=D.target.value,ae()});const $=document.getElementById("btnDownloadWeeklyPdf");$&&($.onclick=()=>rt({personnelId:l.reportPersonnelId||"all"}));const C=document.getElementById("btnOpenAdminReportModal");C&&(C.onclick=()=>ut())}r.querySelectorAll('[data-action="toggle"]').forEach(h=>{h.onclick=async $=>{$.stopPropagation();const C=h.dataset.id;await Je(C)}}),r.querySelectorAll('[data-action="edit"]').forEach(h=>{h.onclick=$=>{$.stopPropagation();const C=h.dataset.id,D=l.tasks.find(L=>L._id===C);D&&Be(D)}}),r.querySelectorAll('[data-action="delete"]').forEach(h=>{h.onclick=async $=>{$.stopPropagation();const C=h.dataset.id;await vt(C)}}),r.querySelectorAll(".btn-preview-task-att").forEach(h=>{h.onclick=$=>{$.stopPropagation();const C=h.dataset.url,D=h.dataset.name;C&&Ta({url:C,name:D})}}),r.querySelectorAll(".btn-view-task-atts").forEach(h=>{h.onclick=$=>{$.stopPropagation();const C=h.dataset.id,D=l.tasks.find(L=>L._id===C);D&&Be(D)}})}async function Je(n){const h=l.tasks.find(C=>C._id===n);if(!h)return;const $=h.status!=="Completed";try{const C=await tt(`/tasks/${n}/toggle`,{}),D=l.tasks.findIndex(L=>L._id===n);D!==-1&&(l.tasks[D]=C),$?(E.soundEnabled&&Ba(),_("Task marked as completed! 🎉")):_("Task reopened as pending."),ae()}catch(C){_(C.message,!0)}}async function vt(n){const h=l.tasks.find($=>$._id===n);if(h&&confirm(`Are you sure you want to remove "${h.title}" from your planner?
(It will be safely retained in the database archive.)`))try{await at(`/tasks/${n}`),l.tasks=l.tasks.filter($=>$._id!==n),_("Task removed from planner (safely stored in database archive)"),ae()}catch($){_($.message,!0)}}function qe(n,h){const $=document.querySelector(".ci360-emoji-palette");if($){const u=$._ownerBtn===n;if($.remove(),u)return}const C=[{name:"Smileys & Emotions",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","🥲","🥹","😊","😇","🙂","🙃","😉","😌","😍","🥰","😘","😗","😙","😚","😋","😛","😝","😜","🤪","🤨","🧐","🤓","😎","🥸","🤩","🥳","😏","😒","😞","😔","😟","😕","🙁","☹️","😣","😖","😫","😩","🥺","😢","😭","😤","😠","😡","🤬","🤯","😳","🥵","🥶","😱","😨","😰","😥","😓","🤗","🤔","🫣","🤭","🫢","🫡","🤫","🤥","😶","🫥","😐","😑","😬","🙄","😯","😦","😧","😮","😲","🥱","😴","🤤","😪","😵","😵‍💫","🤐","🥴","🤢","🤮","🤧","😷","🤒","🤕","🤑","🤠","😈","👿","👹","👺","🤡","💩","👻","💀","☠️","👽","👾","🤖","🎃"]},{name:"Hands & People",icon:"👋",emojis:["👋","🤚","🖐️","✋","🖖","🫱","🫲","🫳","🫴","👌","🤌","🤏","✌️","🤞","🫰","🤟","🤘","🤙","👈","👉","👆","🖕","👇","☝️","🫵","👍","👎","✊","👊","🤛","🤜","👏","🙌","🫶","👐","🤲","🤝","🙏","✍️","💅","🤳","💪","🦾","🦵","🦶","👂","🦻","👃","🧠","🫀","🫁","🦷","🦴","👀","👁️","👅","👄","🫦","👶","🧒","👦","👧","🧑","👨","👩","🧓","👴","👵","🙋","💁","🙅","🙆","🙇","🤦","🤷","👮","🕵️","💂","🥷","👷","🤴","👸","👳","👲","🧕","🤵","👰","🤰","🤱","👼","🎅","🤶","🦸","🦹","🧙","🧚","🧛","🧜","🧝","🧞","🧟"]},{name:"Hearts & Expressions",icon:"❤️",emojis:["❤️","🩷","🧡","💛","💚","💙","🩵","💜","🤎","🖤","🩶","🤍","💔","❤️‍🔥","❤️‍🩹","❣️","💕","💞","💓","💗","💖","💘","💝","💟","💋","💌","💯","💢","💥","💫","💦","💨","🕳️","💣","💬","👁️‍🗨️","🗨️","🗯️","💭","💤"]},{name:"Animals & Nature",icon:"🐶",emojis:["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐻‍❄️","🐨","🐯","🦁","🐮","🐷","🐽","🐸","🐵","🙈","🙉","🙊","🐒","🐔","🐧","🐦","🐤","🐣","🐥","🦆","🦅","🦉","🦇","🐺","🐗","🐴","🦄","🐝","🪱","🐛","🦋","🐌","🐞","🐜","🪰","🪲","🪳","🦟","🦗","🕷️","🕸️","🐢","🐍","🦎","🦖","🦕","🐙","🦑","🦐","🦞","🦀","🐡","🐠","🐟","🐬","🐳","🐋","🦈","🦭","🐊","🐅","🐆","🦓","🦍","🦧","🐘","🦛","🦏","🐪","🐫","🦒","🦘","🦬","🐃","🐂","🐄","🐎","🐖","🐏","🐑","🦙","🐐","🦌","🐕","🐩","🦮","🐈","🪶","🐓","🦃","🦤","🦚","🦜","🦢","🦩","🕊️","🐇","🦝","🦨","🦡","🦫","🦦","🦥","🐁","🐀","🐿️","🦔","🐾","🌲","🌳","🌴","🌵","🌾","🌿","☘️","🍀","🍁","🍂","🍃","🌸","🌺","🌻","🌹","🥀","🌷","🌼","💐","🍄","🌍","🌎","🌏","🌑","🌒","🌓","🌔","🌕","🌖","🌗","🌘","🌙","🌚","🌛","🌜","☀️","🌞","⭐","🌟","🌠","☁️","⛅","⛈️","🌧️","🌩️","🌈","⚡","❄️","🔥","💧","🌊"]},{name:"Food & Drink",icon:"🍔",emojis:["🍏","🍎","🍐","🍊","🍋","🍌","🍉","🍇","🍓","🫐","🍈","🍒","🍑","🥭","🍍","🥥","🥝","🍅","🍆","🥑","🥦","🥬","🥒","🌶️","🫑","🌽","🥕","🫒","🧄","🧅","🥔","🍠","🥐","🥯","🍞","🥖","🥨","🧀","🥚","🍳","🧈","🥞","🧇","🥓","🥩","🍗","🍖","🦴","🌭","🍔","🍟","🍕","🫓","🥪","🥙","🧆","🌮","🌯","🫔","🥗","🥘","🫕","🥫","🍝","🍜","🍲","🍛","🍣","🍱","🥟","🦪","🍤","🍙","🍚","🍘","🍥","🥠","🥮","🍢","🍡","🍧","🍨","🍦","🥧","🧁","🍰","🎂","🍮","🍭","🍬","🍫","🍿","🍩","🍪","🌰","🥜","🍯","🥛","🍼","🫖","☕","🍵","🧃","🥤","🧋","🍶","🍺","🍻","🥂","🍷","🥃","🍸","🍹","🧉","🍾","🧊"]},{name:"Activities & Celebration",icon:"🎉",emojis:["⚽","🏀","🏈","⚾","🥎","🎾","🏐","🏉","🥏","🎱","🪀","🏓","🏸","🏒","🏑","🥍","🏏","🪃","🥅","⛳","🪁","🏹","🎣","🤿","🥊","🥋","🎽","🛹","🛼","🛷","⛸️","🥌","🎿","⛷️","🏂","🪂","🏋️","🤼","🤸","⛹️","🤺","🏇","🧘","🏄","🏊","🤽","🚣","🧗","🚴","🏆","🥇","🥈","🥉","🏅","🎖️","🏵️","🎗️","🎫","🎟️","🎪","🤹","🎭","🩰","🎨","🎬","🎤","🎧","🎼","🎹","🥁","🪘","🎷","🎺","🎸","🪕","🎻","🎲","♟️","🎯","🎳","🎮","🎰","🧩","🎉","🎊","🎈","🎁","🎀","🪅","🪩"]},{name:"Work & Objects",icon:"🚀",emojis:["🚀","✈️","🚗","🚕","🚌","🏠","🏢","⌚","📱","💻","⌨️","🖥️","🖨️","🖱️","💾","📷","📹","🎥","📞","📺","🎙️","⏱️","⏰","🕰️","⌛","⏳","🔋","🔌","💡","🔦","🕯️","💸","💵","🪙","💰","💳","💎","⚖️","🧰","🔧","🔨","🛠️","⚙️","🧲","🔑","🗝️","🚪","🛍️","🛒","✉️","📧","📨","📩","📤","📥","📦","📮","✏️","✒️","🖋️","🖊️","🖌️","🖍️","📝","💼","📁","📂","🗂️","📅","📆","🗒️","🗓️","📇","📈","📉","📊","📋","📌","📍","📎","🖇️","📏","📐","✂️","🗃️","🗄️","🗑️","🔒","🔓","🔐"]},{name:"Symbols & Flags",icon:"✅",emojis:["✅","☑️","✔️","❌","❎","⚠️","❗","❕","❓","❔","‼️","⁉️","➕","➖","➗","✖️","♾️","💲","💱","™️","©️","®️","〰️","➰","➿","🔚","🔙","🔛","🔝","🔜","🔴","🟠","🟡","🟢","🔵","🟣","⚫","⚪","🟤","🔺","🔻","🔸","🔹","🔶","🔷","🔳","🔲","▪️","▫️","◼️","◻️","🟥","🟧","🟨","🟩","🟦","🟪","⬛","⬜","🟫","🔊","🔇","🔉","📢","📣","🔔","🔕","♠️","♣️","♥️","♦️","🃏","🕐","🕑","🕒","🕓","🕔","🕕","🕖","🕗","🕘","🕙","🕚","🕛","🏳️","🏴","🏁","🚩","🏳️‍🌈","🏳️‍⚧️","🇮🇳","🇺🇸","🇬🇧","🇦🇪","🇸🇬","🇨🇦","🇦🇺","🇩🇪","🇫🇷","🇯🇵"]}],D={"😢":"cry sad tear","😭":"cry sobbing crying loud tears","🥹":"cry happy tear holding back","😿":"cry cat sad","😥":"sad sweat relieved","😰":"anxious sweat","😔":"sad pensive","😞":"disappointed sad","💔":"broken heart sad","🖕":"middle finger fuck rude hand","👍":"thumbs up ok good yes","👎":"thumbs down bad no","🙏":"pray please thanks namaste","👏":"clap applause","🙌":"hands celebrate","💪":"muscle strong gym","😂":"laugh joy funny lol","🤣":"rofl laugh funny","😀":"smile happy grin","😍":"love heart eyes","🥰":"love hearts","😘":"kiss love","😎":"cool sunglasses","😡":"angry mad rage","🤬":"swear angry curse","😠":"angry","🤯":"mind blown","🥳":"party celebrate birthday","🔥":"fire hot lit","🚀":"rocket launch fast","✅":"check done yes complete","❌":"cross no wrong cancel","⚠️":"warning alert","❤️":"heart love red","💯":"100 hundred perfect","🎉":"party celebrate","☕":"coffee tea break","💼":"work briefcase office","📌":"pin note","📝":"note write memo","📅":"calendar date schedule","⏰":"alarm clock time","💰":"money bag cash","🇮🇳":"india flag","🇺🇸":"usa flag"};let L=0,N="";const w=document.createElement("div");w.className="ci360-emoji-palette",w._ownerBtn=n;function z(){const u=N.trim().toLowerCase();return u?Array.from(new Set(C.flatMap(g=>g.emojis))).filter(g=>{const U=D[g]||"",G=C.some(j=>j.emojis.includes(g)&&j.name.toLowerCase().includes(u));return U.includes(u)||G||g===u}):C[L].emojis}function R(){const u=w.querySelector(".ci360-emoji-grid");if(!u)return;const k=z();u.innerHTML=k.length?k.map(g=>`<button type="button" class="ci360-emoji-cell" data-emoji="${g}">${g}</button>`).join(""):'<div style="grid-column:1/-1;text-align:center;padding:16px;font-size:12px;color:var(--text-3);">No matching emoji</div>',u.querySelectorAll(".ci360-emoji-cell").forEach(g=>{g.onclick=U=>{U.stopPropagation();const G=g.dataset.emoji;if(h&&G){const j=h.value||"",P=typeof h.selectionStart=="number"?h.selectionStart:j.length,ne=typeof h.selectionEnd=="number"?h.selectionEnd:j.length;h.value=j.slice(0,P)+G+j.slice(ne);const be=P+G.length;h.focus(),typeof h.setSelectionRange=="function"&&h.setSelectionRange(be,be)}w.remove(),document.removeEventListener("mousedown",s)}})}function b(){w.innerHTML=`
        <div style="margin-bottom:6px;">
          <input type="text" class="ci360-emoji-search input" placeholder="Search emoji (e.g. cry, middle, fire)..." value="${v(N)}" style="width:100%;padding:5px 8px;font-size:12px;" />
        </div>
        <div class="ci360-emoji-tabs">
          ${C.map((k,g)=>`
            <button type="button" class="ci360-emoji-tab ${!N&&g===L?"active":""}" data-cat="${g}" title="${k.name}">${k.icon}</button>
          `).join("")}
        </div>
        <div class="ci360-emoji-grid"></div>
      `;const u=w.querySelector(".ci360-emoji-search");u&&(u.oninput=k=>{N=k.target.value,w.querySelectorAll(".ci360-emoji-tab").forEach((g,U)=>{g.classList.toggle("active",!N.trim()&&U===L)}),R()}),w.querySelectorAll(".ci360-emoji-tab").forEach(k=>{k.onclick=g=>{g.stopPropagation(),N="",u&&(u.value=""),L=Number(k.dataset.cat)||0,w.querySelectorAll(".ci360-emoji-tab").forEach((U,G)=>{U.classList.toggle("active",G===L)}),R()}}),R()}b(),document.body.appendChild(w);const M=n.getBoundingClientRect(),A=310,i=290;let o=M.right-A;o<10&&(o=10),o+A>window.innerWidth-10&&(o=window.innerWidth-A-10);let e=M.bottom+6;e+i>window.innerHeight-10&&(e=Math.max(10,M.top-i-6)),w.style.left=`${o}px`,w.style.top=`${e}px`;function s(u){!w.contains(u.target)&&u.target!==n&&!n.contains(u.target)&&(w.remove(),document.removeEventListener("mousedown",s))}setTimeout(()=>document.addEventListener("mousedown",s),0)}function Be(n=null,h=null){const $=!!n,C=Ge(),D=n?n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):"")||n.dateStr||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):l.selectedDate):h&&h>=C?h:l.selectedDate>=C?l.selectedDate:C;n?n.completionDateStr||n.dueDate&&new Date(n.dueDate).toISOString().slice(0,10):h&&h>=C||l.selectedDate>=C&&l.selectedDate;const L=`
      <div class="ci360-planner-modal">
        <div class="ci360-modal-header">
          <h3>${$?"Edit Task":"Add New Task"}</h3>
          <button type="button" class="ci360-modal-close" id="btnModalClose">×</button>
        </div>

        <form id="taskForm" class="ci360-modal-form">
          <!-- Title -->
          <div class="form-group">
            <label for="taskTitle" class="required">Task Title</label>
            <div class="ci360-emoji-input-wrap">
              <input type="text" id="taskTitle" class="input" placeholder="e.g. Prepare client deck for review" value="${v(n?.title||"")}" style="padding-right:40px;" required autofocus>
              <button type="button" id="btnTaskTitleEmoji" class="ci360-emoji-btn" title="Add Emoji to Task Title">😀</button>
            </div>
          </div>

          <!-- Description -->
          <div class="form-group">
            <label for="taskDesc">Description / Notes</label>
            <div class="ci360-emoji-input-wrap">
              <textarea id="taskDesc" class="input" rows="3" placeholder="Key deliverables, context, or checklist details..." style="padding-right:40px;">${v(n?.description||"")}</textarea>
              <button type="button" id="btnTaskDescEmoji" class="ci360-emoji-btn is-textarea" title="Add Emoji to Description">😀</button>
            </div>
          </div>

          <!-- Date Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskDate">Assigned Date</label>
              <input type="date" id="taskDate" class="input" value="${D}" ${$||p?"":`min="${C}"`}>
            </div>
            <div class="form-group flex-1">
              <label for="taskCompletionDate">Completion Date</label>
              <input type="date" id="taskCompletionDate" class="input" value="${n?.completionDateStr||(n?.dueDate?new Date(n.dueDate).toISOString().slice(0,10):"")}" ${$||p?"":`min="${C}"`} placeholder="Defaults to that day">
              <small style="color:var(--text-3);font-size:11px;">If left blank, will default to that day (${D})</small>
            </div>
          </div>

          <!-- Priority, Status, Category Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskPriority">Priority</label>
              <select id="taskPriority" class="input">
                <option value="Low" ${n?.priority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${!n&&E.defaultPriority==="Medium"||n?.priority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${!n&&E.defaultPriority==="High"||n?.priority==="High"?"selected":""}>High</option>
                <option value="Urgent" ${n?.priority==="Urgent"?"selected":""}>Urgent</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="taskStatus">Status</label>
              <select id="taskStatus" class="input">
                <option value="Pending" ${n?.status==="Pending"||n?.status==="Todo"||!n?"selected":""}>Pending</option>
                <option value="In Progress" ${n?.status==="In Progress"?"selected":""}>In Progress</option>
                <option value="Completed" ${n?.status==="Completed"?"selected":""}>Completed</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="taskClientName">Client Name</label>
              <input type="text" id="taskClientName" class="input" list="clientOptions" placeholder="Enter or select client name..." value="${v(n?.clientName||(n?.category&&n.category!=="General"?n.category:""))}">
              <datalist id="clientOptions">
                ${(l.clientList||[]).map(q=>`<option value="${v(q.name)}">`).join("")}
                <option value="Internal CI">
              </datalist>
            </div>
          </div>

          <!-- Superadmin Assign To -->
          ${f?`
            <div class="form-group">
              <label for="taskAssignee">Primary Assignee / Owner</label>
              <select id="taskAssignee" class="input" data-searchable="true">
                <option value="me" ${!n||!n?.personnelId&&!n?.assignAll?"selected":""}>Myself (Admin)</option>
                <option value="all" ${n?.assignAll?"selected":""}>Assign to All Active Team Members</option>
                ${l.personnelList.map(q=>{const ee=n?.personnelId?._id===q._id||n?.personnelId===q._id;return`<option value="${q._id}" ${ee?"selected":""}>👤 ${v(q.name)} (${v(q.department||q.role||"Member")})</option>`}).join("")}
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
              ${l.personnelList.map(q=>`
                <option value="${q._id}">+ 👤 ${v(q.name)} (${v(q.department||q.role||"Member")})</option>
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
              ${$?`
                <button type="button" class="btn danger small" id="btnModalDeleteTask" style="padding:6px 12px;background:#ef4444;color:#fff;border-radius:var(--r-sm);border:none;cursor:pointer;font-weight:700;font-size:12px;">🗑️ Delete Task</button>
              `:""}
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="ci360-btn-secondary" id="btnCancelModal">Cancel</button>
              <button type="submit" class="ci360-btn-primary" id="btnSaveTask">
                ${$?"Save Changes":"Create Task"}
              </button>
            </div>
          </div>
        </form>
      </div>
    `,N=Lt(L),w=N.querySelector("#taskForm"),z=N.querySelector("#btnModalClose"),R=N.querySelector("#btnCancelModal"),b=N.querySelector("#btnModalDeleteTask"),M=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(q=>q.remove()),N.remove()};z&&(z.onclick=M),R&&(R.onclick=M);const A=N.querySelector("#taskTitle"),i=N.querySelector("#taskDesc"),o=N.querySelector("#btnTaskTitleEmoji"),e=N.querySelector("#btnTaskDescEmoji");o&&A&&(o.onclick=q=>{q.preventDefault(),q.stopPropagation(),qe(o,A)}),e&&i&&(e.onclick=q=>{q.preventDefault(),q.stopPropagation(),qe(e,i)}),b&&n&&(b.onclick=async()=>{M(),await vt(n._id)});let s=[];n&&Array.isArray(n.coOwners)&&(s=n.coOwners.map(q=>({personnelId:q.personnelId?._id||q.personnelId||null,userId:q.userId?._id||q.userId||null,name:q.name||q.personnelId?.name||"",role:q.role||q.personnelId?.role||"",department:q.department||q.personnelId?.department||""})).filter(q=>q.personnelId||q.name));const u=N.querySelector("#coOwnersSelectedContainer"),k=N.querySelector("#taskCoOwnerSelect"),g=N.querySelector("#taskCoOwnerSearchInput"),U=N.querySelector("#taskCoOwnerClearBtn"),G=N.querySelector("#taskCoOwnerDropdownResults"),j=N.querySelector("#coOwnersCountBadge"),P=()=>{j&&(s.length>0?(j.textContent=String(s.length),j.style.display="inline-block"):j.style.display="none")},ne=q=>{if(!q||!q._id)return;s.some(ye=>String(ye.personnelId)===String(q._id))||(s.push({personnelId:q._id,name:q.name,role:q.role||"",department:q.department||""}),be()),g&&(g.value="",U&&(U.style.display="none"),oe(""),g.focus())},be=()=>{if(u){if(P(),s.length===0){u.innerHTML='<span style="font-size:11.5px;color:var(--text-4);font-style:italic;">No co-owners added yet</span>';return}u.innerHTML=s.map((q,ee)=>`
        <span class="co-owner-chip" style="display:inline-flex;align-items:center;gap:6px;background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);border-radius:16px;padding:3px 10px;font-size:12px;font-weight:600;">
          👤 ${v(q.name)}
          <button type="button" class="btn-remove-co" data-idx="${ee}" style="background:transparent;border:none;color:var(--accent);cursor:pointer;font-size:14px;line-height:1;padding:0;margin-left:2px;font-weight:bold;" title="Remove co-owner">×</button>
        </span>
      `).join(""),u.querySelectorAll(".btn-remove-co").forEach(q=>{q.onclick=()=>{const ee=parseInt(q.dataset.idx,10);s.splice(ee,1),be(),G&&G.style.display!=="none"&&oe(g?g.value:"")}})}},oe=(q="")=>{if(!G)return;const ee=(q||"").toLowerCase().trim(),ye=Array.isArray(l.personnelList)?l.personnelList:[],K=ye.filter(re=>{if(!ee)return!0;const xe=(re.name||"").toLowerCase(),le=(re.department||"").toLowerCase(),fe=(re.role||"").toLowerCase(),ge=(re.email||"").toLowerCase();return xe.includes(ee)||le.includes(ee)||fe.includes(ee)||ge.includes(ee)});if(K.length===0){G.innerHTML=`
          <div style="padding:14px 16px;font-size:12px;color:var(--text-3);text-align:center;">
            🔍 No team members found matching "<strong>${v(ee)}</strong>"
          </div>
        `,G.style.display="block";return}G.innerHTML=K.map(re=>{const xe=s.some(fe=>String(fe.personnelId)===String(re._id)),le=(re.name||"U").charAt(0).toUpperCase();return`
          <div class="co-owner-result-item ${xe?"already-added":""}" data-id="${re._id}">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <span style="width:26px;height:26px;border-radius:50%;background:rgba(0,112,243,0.12);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;">
                ${le}
              </span>
              <div style="min-width:0;flex:1;">
                <div style="font-weight:600;font-size:12.5px;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  ${v(re.name)}
                </div>
                <div style="font-size:11px;color:var(--text-3);">
                  ${v(re.department||re.role||"Member")}
                </div>
              </div>
            </div>
            <div style="flex-shrink:0;">
              ${xe?`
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
        `}).join(""),G.querySelectorAll(".co-owner-result-item:not(.already-added)").forEach(re=>{re.onclick=xe=>{xe.stopPropagation();const le=re.dataset.id,fe=ye.find(ge=>String(ge._id)===String(le));fe&&ne(fe)}}),G.style.display="block"};be(),g&&(g.onfocus=()=>{oe(g.value)},g.oninput=q=>{const ee=q.target.value;U&&(U.style.display=ee?"block":"none"),oe(ee)},g.onkeydown=q=>{if(q.key==="Escape")G&&(G.style.display="none");else if(q.key==="Enter"){q.preventDefault();const ee=Array.isArray(l.personnelList)?l.personnelList:[],ye=(g.value||"").toLowerCase().trim(),K=ee.find(re=>s.some(le=>String(le.personnelId)===String(re._id))?!1:ye?(re.name||"").toLowerCase().includes(ye)||(re.department||"").toLowerCase().includes(ye):!0);K&&ne(K)}}),U&&(U.onclick=q=>{q.stopPropagation(),g&&(g.value="",g.focus()),U.style.display="none",oe("")});const ie=q=>{const ee=N.querySelector(".co-owner-search-box-wrap");ee&&!ee.contains(q.target)&&G&&(G.style.display="none")};N.addEventListener("click",ie),k&&(k.onchange=()=>{const q=k.value;if(!q)return;const ee=l.personnelList.find(ye=>String(ye._id)===String(q));ee&&ne(ee),k.value=""}),Pa("task-attachments-uploader",{existing:Array.isArray(n?.attachments)?n.attachments:[]});const pe=async q=>{const ee=q.clipboardData?.items;if(!ee||!ee.length)return;const ye=[];for(let K=0;K<ee.length;K++)if(ee[K].type&&ee[K].type.startsWith("image/")){const re=ee[K].getAsFile();if(re){const xe=re.type.split("/")[1]||"png",fe=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),ge=new File([re],`screenshot-${fe}.${xe}`,{type:re.type});ye.push(ge)}}if(ye.length>0){q.preventDefault(),_(`Pasting ${ye.length} screenshot(s)... 📸`);for(const K of ye)try{const re=await La(K);if(re){const xe=ma("task-attachments-uploader");za("task-attachments-uploader",[...xe,re]),_("Screenshot attached successfully! 📸")}}catch(re){_("Failed to paste screenshot: "+(re.message||"Error"),!0)}}};N.addEventListener("paste",pe),w.onsubmit=async q=>{q.preventDefault();const ee=N.querySelector("#taskTitle").value.trim(),ye=N.querySelector("#taskDesc").value.trim(),K=N.querySelector("#taskDate").value||D,xe=N.querySelector("#taskCompletionDate")?.value?.trim()||K||l.selectedDate,le=N.querySelector("#taskPriority").value,fe=N.querySelector("#taskStatus").value,ge=(N.querySelector("#taskClientName")?.value||N.querySelector("#taskCategory")?.value||"").trim(),Le=ge||"",ze=ma("task-attachments-uploader");if(!ee){_("Task title is required",!0);return}if(!$&&!p&&(xe<C||K<C)){_("Cannot add tasks on previous dates. New tasks can only be scheduled for today or future dates.",!0);return}const de={title:ee,description:ye,assignedDate:K,assignedDateStr:K,dateStr:xe,completionDate:xe,completionDateStr:xe,dueDate:xe,startTime:"",dueTime:"",priority:le,status:fe,category:Le,clientName:ge,attachments:ze,coOwners:s};if(f){const ke=N.querySelector("#taskAssignee")?.value;ke==="all"?(de.assignAll=!0,de.personnelId="all"):!ke||ke==="me"||ke==="myself"||ke==="self"?de.personnelId=null:ke&&(de.personnelId=ke)}else de.personnelId=null;const Te=N.querySelector("#btnSaveTask");Te.disabled=!0,Te.textContent="Saving...";try{if($){const ke=await Jt(`/tasks/${n._id}`,de),De=l.tasks.findIndex(_e=>_e._id===n._id);De!==-1&&(l.tasks[De]=ke),_("Task updated successfully! ✍️")}else{const ke=await $e("/tasks",de);Array.isArray(ke.tasks)?ke.tasks.forEach(De=>l.tasks.unshift(De)):l.tasks.unshift(ke),_("Task created successfully! ✨")}M(),ae()}catch(ke){_(ke.message,!0),Te.disabled=!1,Te.textContent=$?"Save Changes":"Create Task"}}}async function he(){let n=[],h="all",$="";const D=Lt(`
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
    `),L=D.querySelector("#btnRecentModalClose");L&&(L.onclick=()=>D.remove());const N=D.querySelector("#recentTasksListContainer"),w=D.querySelector("#recentTaskSearch");try{const R=await Oe("/tasks/recent");n=Array.isArray(R)?R:l.tasks||[]}catch(R){console.warn("Fallback to local state tasks for recent:",R),n=[...l.tasks||[]].sort((b,M)=>new Date(M.updatedAt||M.createdAt||0)-new Date(b.updatedAt||b.createdAt||0))}const z=()=>{if(!N)return;let R=[...n];if(h==="completed"?(R=R.filter(b=>b.status==="Completed"||b.completedAt),R.sort((b,M)=>new Date(M.completedAt||M.updatedAt||0)-new Date(b.completedAt||b.updatedAt||0))):h==="changed"?(R=R.filter(b=>b.rescheduledFrom||b.dateChangeCount&&b.dateChangeCount>0||b.updatedAt&&b.createdAt&&new Date(b.updatedAt).getTime()-new Date(b.createdAt).getTime()>1e4),R.sort((b,M)=>new Date(M.updatedAt||0)-new Date(b.updatedAt||0))):h==="added"&&R.sort((b,M)=>new Date(M.createdAt||0)-new Date(b.createdAt||0)),$){const b=$.toLowerCase();R=R.filter(M=>M.title&&M.title.toLowerCase().includes(b)||M.description&&M.description.toLowerCase().includes(b)||M.clientName&&M.clientName.toLowerCase().includes(b)||M.personnelId?.name&&M.personnelId.name.toLowerCase().includes(b)||M.createdBy?.name&&M.createdBy.name.toLowerCase().includes(b))}if(!R.length){N.innerHTML=`
          <div style="text-align:center;padding:48px 20px;color:var(--text-4);">
            <div style="font-size:32px;margin-bottom:8px;">🔍</div>
            <div style="font-size:14px;font-weight:600;color:var(--text-2);">No matching recent tasks found</div>
            <div style="font-size:12px;margin-top:4px;">Try selecting another filter or adjusting your search term.</div>
          </div>
        `;return}N.innerHTML=R.map(b=>{const M=b.status==="Completed",A=Ne(b.assignedDateStr||b.assignedDate||(b.createdAt?new Date(b.createdAt).toISOString().slice(0,10):"")),i=Ne(b.completionDateStr||b.completionDate||b.dueDate||""),o=b.updatedAt?new Date(b.updatedAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";b.createdAt&&new Date(b.createdAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});const e=b.createdBy?.name||(typeof b.createdBy=="string"?b.createdBy:""),s=b.personnelId?.name||b.userId?.name||"",u=Array.isArray(b.attachments)&&b.attachments.length>0;return`
          <div class="recent-task-row">
            <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
              <span class="status-dot" style="width:10px;height:10px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${M?"#10b981":b.status==="In Progress"?"#3b82f6":"#f59e0b"};box-shadow:0 0 6px ${M?"rgba(16,185,129,0.5)":b.status==="In Progress"?"rgba(59,130,246,0.5)":"rgba(245,158,11,0.5)"};"></span>
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <span style="font-size:13.5px;font-weight:700;color:var(--text-1);${M?"text-decoration:line-through;color:var(--text-3);":""}">${v(b.title)}</span>
                  <span class="ci360-badge priority-${(b.priority||"medium").toLowerCase()}" style="font-size:10px;padding:2px 6px;">${v(b.priority||"Medium")}</span>
                  <span class="ci360-badge" style="font-size:10px;padding:2px 6px;background:${M?"rgba(16,185,129,0.1)":"rgba(59,130,246,0.1)"};color:${M?"#10b981":"#3b82f6"};">${M?"Completed":v(b.status)||"Pending"}</span>
                  ${b.clientName?`<span class="ci360-badge" style="background:rgba(16,185,129,0.1);color:#10b981;font-size:10px;padding:2px 6px;">🏢 ${v(b.clientName)}</span>`:""}
                  ${u?`<span class="ci360-badge" style="background:rgba(59,130,246,0.12);color:#2563eb;font-size:10px;padding:2px 6px;">📎 ${b.attachments.length} file(s)</span>`:""}
                </div>

                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--text-3);">
                  ${b.rescheduledFrom?`
                    <span style="color:#d97706;font-weight:600;">🔄 Rescheduled: ${Ne(b.rescheduledFrom)} ➔ ${i}</span>
                  `:`
                    <span>📅 Due: ${i||A}</span>
                  `}
                  ${e?`<span>✍️ By: <strong>${v(e)}</strong></span>`:""}
                  ${s?`<span>👤 Assigned: <strong>${v(s)}</strong></span>`:""}
                  ${o?`<span style="color:var(--text-4);">🕒 Updated ${o}</span>`:""}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <button type="button" class="btn secondary small btn-open-recent-task" data-id="${b._id}" style="padding:5px 12px;font-size:11.5px;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                <span>✏️ Edit</span>
              </button>
            </div>
          </div>
        `}).join(""),N.querySelectorAll(".btn-open-recent-task").forEach(b=>{b.onclick=()=>{const M=b.dataset.id,A=n.find(i=>String(i._id)===String(M))||l.tasks.find(i=>String(i._id)===String(M));A&&(D.remove(),Be(A))}})};z(),D.querySelectorAll(".recent-tab-btn").forEach(R=>{R.onclick=()=>{D.querySelectorAll(".recent-tab-btn").forEach(b=>b.classList.remove("active")),R.classList.add("active"),h=R.dataset.tab,z()}}),w&&(w.oninput=R=>{$=R.target.value.trim(),z()})}function gt(){let n=[];const h=`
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
              <input type="date" id="importTargetDate" class="input" value="${!p&&l.selectedDate<Ge()?Ge():l.selectedDate}" ${p?"":`min="${Ge()}"`}>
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
    `,$=Lt(h),C=()=>$.remove();$.querySelector("#btnImportClose").onclick=C,$.querySelector("#btnCancelImport").onclick=C;const D=$.querySelector("#importTextarea"),L=$.querySelector("#importFileInput"),N=$.querySelector("#importDropzone"),w=$.querySelector("#previewListArea"),z=$.querySelector("#previewCountLabel"),R=$.querySelector("#btnConfirmImport"),b=$.querySelector("#importFileInfo");function M(i){if(!i)return[];const o=i.split(/\r?\n/),e=[];for(let s of o)s=s.trim(),s&&(s=s.replace(/^-\s*\[\s*[xX ]?\s*\]\s*/,""),s=s.replace(/^[-*•]\s+/,""),s=s.replace(/^\d+[\.\)]\s+/,""),s=s.trim(),s&&e.push(s));return e}function A(){const i=D.value,o=M(i),e=$.querySelector("#importTargetDate").value,s=O(e),u=new Set(s.map(k=>(k.title||"").trim().toLowerCase()));n=[];for(const k of o){const g=u.has(k.toLowerCase());n.push({title:k,isDuplicate:g})}if(z.textContent=`Preview (${n.length} ${n.length===1?"task":"tasks"} found)`,R.disabled=n.length===0,R.textContent=`Import ${n.length} ${n.length===1?"Task":"Tasks"}`,n.length===0){w.innerHTML='<div style="padding:16px;text-align:center;color:var(--text-4);font-size:12px">No tasks found. Paste text above to preview.</div>';return}w.innerHTML=n.map((k,g)=>`
        <div class="preview-item ${k.isDuplicate?"is-duplicate":""}">
          <span class="preview-index">${g+1}.</span>
          <span class="preview-title">${v(k.title)}</span>
          ${k.isDuplicate?'<span class="badge overdue-badge" style="font-size:10px">Already on this date</span>':""}
        </div>
      `).join("")}D.oninput=A,N.onclick=()=>L.click(),L.onchange=i=>{const o=i.target.files[0];if(!o)return;b.textContent=`File selected: ${o.name} (${Math.round(o.size/1024)} KB)`;const e=new FileReader;e.onload=s=>{D.value=s.target.result,A()},e.readAsText(o)},N.ondragover=i=>{i.preventDefault(),N.classList.add("dragover")},N.ondragleave=()=>N.classList.remove("dragover"),N.ondrop=i=>{i.preventDefault(),N.classList.remove("dragover");const o=i.dataTransfer.files[0];if(o&&(o.type==="text/plain"||o.name.endsWith(".txt"))){b.textContent=`File dropped: ${o.name}`;const e=new FileReader;e.onload=s=>{D.value=s.target.result,A()},e.readAsText(o)}else _("Please drop a valid .txt plain-text file",!0)},R.onclick=async()=>{if(n.length===0)return;R.disabled=!0,R.textContent="Importing...";const i=$.querySelector("#importTargetDate").value;if(!p&&i<Ge()){_("Cannot import tasks for previous dates. Target date must be today or later.",!0),R.disabled=!1,R.textContent=`Import ${n.length} ${n.length===1?"Task":"Tasks"}`;return}const o=$.querySelector("#importPriority").value,e=$.querySelector("#importCategory").value.trim()||"General",s={date:i,tasks:n.map(u=>({title:u.title,priority:o,category:e,status:"Pending"}))};f&&l.selectedPersonnelId!=="all"&&(s.personnelId=l.selectedPersonnelId);try{const u=await $e("/tasks/bulk-import",s);Array.isArray(u.tasks)&&u.tasks.forEach(k=>l.tasks.unshift(k)),_(`Imported ${u.importedCount} tasks successfully! (${u.skippedCount} skipped duplicates)`),C(),l.selectedDate=i,ae()}catch(u){_(u.message,!0),R.disabled=!1,R.textContent="Retry Import"}}}async function Ae(){const n=O(l.selectedDate),h=X(n,Ge()),$=_t(l.selectedDate),C=2,D=800,L=160,N=90,w=74,z=70,R=Math.max(120,n.length*w),b=L+N+R+z,M=document.createElement("canvas");M.width=D*C,M.height=b*C;const A=M.getContext("2d");A.scale(C,C);const i=document.documentElement.getAttribute("data-theme")==="dark",o=i?"#020713":"#F0F6FF",e=i?"#081226":"#FFFFFF",s=i?"rgba(56, 189, 248, 0.16)":"#E2E8F0",u=i?"#F8FAFC":"#0F172A",k=i?"#8EA4C8":"#475569",g="#0070F3",U="#10B981",G="#F59E0B";A.fillStyle=o,A.fillRect(0,0,D,b),A.fillStyle=e,ot(A,24,20,D-48,L-30,16),A.fill(),A.strokeStyle=s,A.lineWidth=1,A.stroke(),A.fillStyle=g,A.font="bold 12px Inter, sans-serif",A.fillText("CI360 INTELLIGENCE SUITE · DAILY PLANNER",44,52),A.fillStyle=u,A.font='bold 22px "Plus Jakarta Sans", Inter, sans-serif',A.fillText($,44,86),A.fillStyle=k,A.font="13px Inter, sans-serif",A.fillText(`Planned focus list · ${h.completed} of ${h.total} tasks completed (${h.percent}%)`,44,114);const j=L+6;A.fillStyle=e,ot(A,24,j,D-48,N-16,12),A.fill(),A.stroke();const P=[{label:"TOTAL TASKS",val:String(h.total),color:u},{label:"COMPLETED",val:String(h.completed),color:U},{label:"IN PROGRESS",val:String(h.inProgress),color:G},{label:"PENDING",val:String(h.pending),color:k},{label:"PROGRESS",val:`${h.percent}%`,color:g}],ne=(D-48)/P.length;P.forEach((ie,pe)=>{const q=24+pe*ne+20;A.fillStyle=ie.color,A.font="bold 20px Inter, sans-serif",A.fillText(ie.val,q,j+36),A.fillStyle=k,A.font="10px Inter, sans-serif",A.fillText(ie.label,q,j+54)});const be=j+N;A.fillStyle=e,ot(A,24,be,D-48,R+10,16),A.fill(),A.stroke(),n.length===0?(A.fillStyle=k,A.font="14px Inter, sans-serif",A.textAlign="center",A.fillText("No scheduled tasks recorded for this date.",D/2,be+60),A.textAlign="left"):n.forEach((ie,pe)=>{const q=be+16+pe*w,ee=ie.status==="Completed";A.beginPath(),A.arc(48,q+14,10,0,Math.PI*2),ee?(A.fillStyle=U,A.fill(),A.strokeStyle="#FFFFFF",A.lineWidth=2,A.beginPath(),A.moveTo(44,q+14),A.lineTo(47,q+17),A.lineTo(52,q+11),A.stroke()):(A.strokeStyle=s,A.lineWidth=2,A.stroke()),A.fillStyle=ee?k:u,A.font=`${ee?"normal":"500"} 14px Inter, sans-serif`;const ye=ie.title.length>55?ie.title.slice(0,52)+"...":ie.title;if(A.fillText(ye,70,q+18),ee){const ze=A.measureText(ye);A.strokeStyle=k,A.lineWidth=1.2,A.beginPath(),A.moveTo(70,q+14),A.lineTo(70+ze.width,q+14),A.stroke()}const K=ie.priority||"Medium";let re="#E2E8F0",xe="#334155";K==="Urgent"?(re="#FEE2E2",xe="#DC2626"):K==="High"?(re="#FEF3C7",xe="#D97706"):K==="Low"&&(re="#ECFDF5",xe="#059669"),A.fillStyle=re,ot(A,D-150,q+4,60,20,10),A.fill(),A.fillStyle=xe,A.font="bold 10px Inter, sans-serif",A.fillText(K,D-138,q+18);const le=dt(ie,"Member"),fe=ie.completionDateStr||ie.dateStr||"",ge=[];le&&ge.push(`✍️ Added by: ${le}`),fe&&ge.push(`📅 Due: ${Ne(fe)}`),ie.dueTime&&ge.push(`🕒 ${ie.dueTime}`),ie.category&&ie.category!=="General"&&ge.push(`#${ie.category}`);const Le=ge.join("   ·   ");A.fillStyle=k,A.font="11px Inter, sans-serif",A.fillText(Le,70,q+36),pe<n.length-1&&(A.strokeStyle=s,A.lineWidth=.6,A.beginPath(),A.moveTo(40,q+54),A.lineTo(D-40,q+54),A.stroke())});const oe=b-35;A.fillStyle=k,A.font="11px Inter, sans-serif",A.fillText(`Generated by CI360 Productivity Suite · Dayfolio Native Module · ${new Date().toLocaleDateString()}`,44,oe);try{const ie=M.toDataURL("image/png"),pe=document.createElement("a");pe.href=ie,pe.download=`ci360-daily-planner-${l.selectedDate}.png`,document.body.appendChild(pe),pe.click(),pe.remove(),_("Daily Planner image exported! 🖼️")}catch(ie){_("Failed to export image: "+ie.message,!0)}}function ot(n,h,$,C,D,L){n.beginPath(),n.moveTo(h+L,$),n.lineTo(h+C-L,$),n.quadraticCurveTo(h+C,$,h+C,$+L),n.lineTo(h+C,$+D-L),n.quadraticCurveTo(h+C,$+D,h+C-L,$+D),n.lineTo(h+L,$+D),n.quadraticCurveTo(h,$+D,h,$+D-L),n.lineTo(h,$+L),n.quadraticCurveTo(h,$,h+L,$),n.closePath()}function rt(n={}){const h=qt(l.selectedDate,E.weekStartsOn),$=_t(h[0]),C=_t(h[6]),D=Ge();let L=l.tasks.filter(e=>{if(e.isDeleted===!0)return!1;const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):""),u=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):"")||s;return n.scope==="today"?s===D||u===D:n.scope==="all"?!0:e.status==="In Progress"&&u&&s?h.some(k=>k>=u&&k<=s):h.includes(s)||h.includes(u)});n.personnelId&&n.personnelId!=="all"&&(L=L.filter(e=>{const s=String(e.personnelId?._id||e.personnelId||""),u=Array.isArray(e.coOwners)&&e.coOwners.some(k=>String(k.personnelId?._id||k.personnelId||k.userId?._id||k.userId||"")===String(n.personnelId));return s===String(n.personnelId)||u})),n.status&&n.status!=="all"&&(L=L.filter(e=>e.status===n.status));const N=L.length,w=L.filter(e=>e.status==="Completed").length,z=L.filter(e=>e.status==="In Progress").length,R=N>0?Math.round(w/N*100):0,b=window.open("","_blank");if(!b){_("Pop-up blocked. Please allow pop-ups to print the PDF report.",!0);return}const M=n.title||(n.isAdminReport?"CI360 Admin Detailed Executive Report":"Weekly Productivity Report"),A=n.scope==="today"?`Date: ${_t(D)}`:n.scope==="all"?"All Active & Historical Tasks":`${$} – ${C}`;let i="";if(n.personnelId&&n.personnelId!=="all"){const e=l.personnelList.find(s=>String(s._id)===String(n.personnelId));e&&(i=`👤 Employee: ${e.name} (${e.department||e.role||"Member"})`)}const o=`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${v(M)} — ${A}</title>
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
            <h1>${v(M)}</h1>
            <div class="period">
              ${A}
              ${i?`<span class="filter-tag" style="background:#dbeafe;color:#1e40af;font-weight:700;">${v(i)}</span>`:""}
              ${n.filterSummary?`<span class="filter-tag">${v(n.filterSummary)}</span>`:""}
            </div>
          </div>
          <div style="text-align:right" class="no-print">
            <button onclick="window.print()" style="padding:8px 16px;background:#0070F3;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;font-size:13px;box-shadow:0 2px 4px rgba(0,112,243,0.3);">🖨️ Print / Save as PDF</button>
          </div>
        </div>

        <div class="kpis">
          <div class="kpi">
            <div class="kpi-label">Total Tasks</div>
            <div class="kpi-num">${N}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Completed</div>
            <div class="kpi-num" style="color:#10b981">${w}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">In Progress</div>
            <div class="kpi-num" style="color:#f59e0b">${z}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Completion Rate</div>
            <div class="kpi-num" style="color:#0070F3">${R}%</div>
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
            `:L.map(e=>{const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):"—"),u=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):""),k=e.status==="In Progress"&&u&&s&&u!==s?`${Ne(u)} ➔ ${Ne(s)}`:Ne(s),g=e.jobId?.preferredPersonName||e.jobId?.assignments&&e.jobId.assignments[0]?.personId?.name||e.personnelId?.name||e.userId?.name||e.createdByName||"—",U=e.clientId?.name||e.jobId?.clientId?.name||e.clientId?.company||""||"—",G=e.description?v(e.description):'<span style="color:#cbd5e1">—</span>',j=Array.isArray(e.coOwners)&&e.coOwners.length>0?e.coOwners.map(oe=>oe.name).filter(Boolean).join(", "):"",P=(e.priority||"medium").toLowerCase(),ne=P==="urgent"?"badge-urgent":P==="high"?"badge-high":P==="low"?"badge-low":"badge-med",be=(e.status||"pending").toLowerCase().replace(/\s+/g,"-");return`
                <tr>
                  <td><strong>${k}</strong></td>
                  <td><span class="client-tag">${v(U)}</span></td>
                  <td>
                    <span class="owner-tag">${v(g)}</span>
                    ${j?`<span class="co-owner-sub">👥 Co: ${v(j)}</span>`:""}
                  </td>
                  <td><strong>${v(e.title)}</strong></td>
                  <td><div class="desc-text">${G}</div></td>
                  <td><span class="badge ${ne}">${v(e.priority||"Medium")}</span></td>
                  <td><span class="status-tag status-${be}">${v(e.status||"Pending")}</span></td>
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
    `;b.document.write(o),b.document.close(),_("Report generated for printing & PDF download! 📄")}function ut(){const n=Ge(),h=qt(l.selectedDate,E.weekStartsOn),$=Ne(h[0]),C=Ne(h[6]),D=`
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
              <option value="week" selected>Current Week (${$} – ${C})</option>
              <option value="today">Today Only (${Ne(n)})</option>
              <option value="all">All Available Tasks</option>
            </select>
          </div>

          <!-- Employee Filter -->
          <div class="form-group">
            <label for="admRepPersonnel">Filter by Employee / Person</label>
            <select id="admRepPersonnel" class="input">
              <option value="all" ${!l.reportPersonnelId||l.reportPersonnelId==="all"?"selected":""}>👥 All Team Members</option>
              ${l.personnelList.map(s=>`
                <option value="${s._id}" ${String(s._id)===String(l.reportPersonnelId)?"selected":""}>👤 ${v(s.name)} (${v(s.department||s.role||"Member")})</option>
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
    `,L=Lt(D),N=L.querySelector("#btnAdminRepClose"),w=L.querySelector("#btnAdminRepCancel"),z=L.querySelector("#btnAdminRepPdf"),R=L.querySelector("#btnAdminRepCsv"),b=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(s=>s.remove()),L.remove()};N&&(N.onclick=b),w&&(w.onclick=b);const M=L.querySelector("#taskTitle"),A=L.querySelector("#taskDesc"),i=L.querySelector("#btnTaskTitleEmoji"),o=L.querySelector("#btnTaskDescEmoji");i&&M&&(i.onclick=s=>{s.preventDefault(),s.stopPropagation(),qe(i,M)}),o&&A&&(o.onclick=s=>{s.preventDefault(),s.stopPropagation(),qe(o,A)});const e=()=>{const s=L.querySelector("#admRepScope")?.value||"week",u=L.querySelector("#admRepPersonnel")?.value||"all",k=L.querySelector("#admRepStatus")?.value||"all";let g="";if(u!=="all"){const U=l.personnelList.find(G=>String(G._id)===String(u));U&&(g+=`Person: ${U.name} · `)}return k!=="all"&&(g+=`Status: ${k}`),{scope:s,personnelId:u,status:k,filterSummary:g.replace(/\s*·\s*$/,"")}};z&&(z.onclick=()=>{const s=e();b(),rt({...s,isAdminReport:!0,title:"CI360 Admin Detailed Executive Task Report"})}),R&&(R.onclick=()=>{const s=e();b(),x(s)})}function x(n={}){const h=qt(l.selectedDate,E.weekStartsOn),$=Ge();let C=l.tasks.filter(b=>{if(b.isDeleted===!0)return!1;const M=b.completionDateStr||b.dateStr||(b.dueDate?new Date(b.dueDate).toISOString().slice(0,10):""),A=b.assignedDateStr||(b.assignedDate?new Date(b.assignedDate).toISOString().slice(0,10):"")||M;return n.scope==="today"?M===$||A===$:n.scope==="all"?!0:b.status==="In Progress"&&A&&M?h.some(i=>i>=A&&i<=M):h.includes(M)||h.includes(A)});n.personnelId&&n.personnelId!=="all"&&(C=C.filter(b=>{const M=String(b.personnelId?._id||b.personnelId||""),A=Array.isArray(b.coOwners)&&b.coOwners.some(i=>String(i.personnelId?._id||i.personnelId||"")===String(n.personnelId));return M===String(n.personnelId)||A})),n.status&&n.status!=="all"&&(C=C.filter(b=>b.status===n.status));const D=["Date","Client Name","Job Owner","Primary Assignee","Co-Owners","Task Title","Description","Priority","Category","Status","Created By"],L=C.map(b=>{const M=b.completionDateStr||b.dateStr||(b.dueDate?new Date(b.dueDate).toISOString().slice(0,10):""),A=b.jobId?.preferredPersonName||b.jobId?.assignments&&b.jobId.assignments[0]?.personId?.name||b.personnelId?.name||b.userId?.name||b.createdByName||"",i=b.clientId?.name||b.jobId?.clientId?.name||b.clientId?.company||"",o=b.personnelId?.name||b.userId?.name||"",e=Array.isArray(b.coOwners)?b.coOwners.map(P=>P.name).filter(Boolean).join("; "):"",s=b.title||"",u=b.description||"",k=b.priority||"Medium",g=b.category||"General",U=b.status||"Pending",G=b.createdByName||b.createdBy?.name||"",j=P=>`"${String(P||"").replace(/"/g,'""').replace(/\r?\n/g," ")}"`;return[j(M),j(i),j(A),j(o),j(e),j(s),j(u),j(k),j(g),j(U),j(G)].join(",")}),N="\uFEFF"+[D.join(","),...L].join(`\r
`),w=new Blob([N],{type:"text/csv;charset=utf-8;"}),z=URL.createObjectURL(w),R=document.createElement("a");R.href=z,R.download=`ci360-admin-report-${$}.csv`,document.body.appendChild(R),R.click(),document.body.removeChild(R),URL.revokeObjectURL(z),_("Admin CSV report downloaded! 📊")}function F(){const h=Lt(`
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
    `),$=()=>h.remove();h.querySelector("#btnBackupClose").onclick=$;const C=h.querySelector("#btnDownloadBackupJson");C.onclick=async()=>{C.disabled=!0,C.textContent="Generating backup...";try{const R=await Oe("/tasks/backup"),b=new Blob([JSON.stringify(R,null,2)],{type:"application/json"}),M=URL.createObjectURL(b),A=document.createElement("a");A.href=M,A.download=`ci360-planner-backup-${Ge()}.json`,document.body.appendChild(A),A.click(),A.remove(),_("Planner backup downloaded successfully! 💾")}catch(R){_("Backup export failed: "+R.message,!0)}finally{C.disabled=!1,C.textContent="Download JSON Backup"}};const D=h.querySelector("#restoreFileInput"),L=h.querySelector("#restorePreviewArea"),N=h.querySelector("#restoreCountText"),w=h.querySelector("#btnExecuteRestore");let z=null;D.onchange=R=>{const b=R.target.files[0];if(!b)return;const M=new FileReader;M.onload=A=>{try{const i=JSON.parse(A.target.result),o=Array.isArray(i.tasks)?i.tasks:Array.isArray(i)?i:null;if(!o||o.length===0){_("Invalid backup file: No tasks found",!0);return}z=o,L.style.display="block",N.textContent=`Valid backup: ${o.length} tasks ready to restore.`,w.disabled=!1}catch(i){_("Error parsing JSON backup file: "+i.message,!0),L.style.display="none",w.disabled=!0}},M.readAsText(b)},w.onclick=async()=>{if(!z||z.length===0)return;w.disabled=!0,w.textContent="Restoring...";const R=h.querySelector('input[name="restoreMode"]:checked')?.value||"merge";try{const b=await $e("/tasks/restore",{tasks:z,mode:R});_(`Restored ${b.restoredCount} tasks! (${b.skippedCount} skipped) ✨`),$(),await Q()}catch(b){_("Restore failed: "+b.message,!0),w.disabled=!1,w.textContent="Retry Restore"}}}function Z(){const n=`
      <div class="ci360-planner-modal" style="max-width:520px">
        <div class="ci360-modal-header">
          <h3>Planner Preferences</h3>
          <button type="button" class="ci360-modal-close" id="btnSettingsClose">×</button>
        </div>

        <form id="settingsForm" class="ci360-modal-form">
          <div class="form-group">
            <label for="setDisplayName">Planner Display Title</label>
            <input type="text" id="setDisplayName" class="input" value="${v(E.displayName||"Daily Planner")}">
          </div>

          <div class="form-row">
            <div class="form-group flex-1">
              <label for="setWeekStart">Week Starts On</label>
              <select id="setWeekStart" class="input">
                <option value="1" ${E.weekStartsOn===1?"selected":""}>Monday</option>
                <option value="0" ${E.weekStartsOn===0?"selected":""}>Sunday</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="setTimezone">Timezone</label>
              <input type="text" id="setTimezone" class="input" value="${v(E.timezone||"Asia/Kolkata")}" readonly>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group flex-1">
              <label for="setDefaultPriority">Default Task Priority</label>
              <select id="setDefaultPriority" class="input">
                <option value="Low" ${E.defaultPriority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${E.defaultPriority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${E.defaultPriority==="High"?"selected":""}>High</option>
                <option value="Urgent" ${E.defaultPriority==="Urgent"?"selected":""}>Urgent</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="setDensity">Card Density</label>
              <select id="setDensity" class="input">
                <option value="comfortable" ${E.density==="comfortable"?"selected":""}>Comfortable</option>
                <option value="compact" ${E.density==="compact"?"selected":""}>Compact</option>
              </select>
            </div>
          </div>

          <div class="form-group" style="margin-top:8px">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
              <input type="checkbox" id="setSound" ${E.soundEnabled?"checked":""}>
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
    `,h=Lt(n),$=()=>h.remove();h.querySelector("#btnSettingsClose").onclick=$,h.querySelector("#btnCancelSettings").onclick=$;const C=h.querySelector("#btnPlannerTestNotif");C&&(C.onclick=async()=>{if("Notification"in window&&Notification.permission!=="granted"&&!await requestNotificationPermission()){Notification.permission==="denied"?alert(`Notifications are blocked by your browser.

In Brave or Chrome, click the lock or shield icon on the left of the address bar, set Notifications to "Allow", and reload.`):_("Please grant notification permission in your browser.",!0);return}localStorage.setItem("ci360_notif_enabled","true");const D=h.querySelector("#setNotifEnabled");D&&(D.checked=!0);const L=h.querySelector("#plannerNotifStatusLabel");L&&(L.textContent="🟢 Active on this laptop"),await triggerSystemNotification({title:"CI360 Planner Alert 🔔",message:"Laptop & browser notifications are active and ready!",id:"ci360-planner-test-"+Date.now()}),_("Test notification sent to your laptop/browser! 🔔")}),h.querySelector("#settingsForm").onsubmit=D=>{D.preventDefault(),E.displayName=h.querySelector("#setDisplayName").value.trim()||"Daily Planner",E.weekStartsOn=Number(h.querySelector("#setWeekStart").value),E.defaultPriority=h.querySelector("#setDefaultPriority").value,E.density=h.querySelector("#setDensity").value,E.soundEnabled=h.querySelector("#setSound").checked;const L=h.querySelector("#setNotifEnabled")?.checked;localStorage.setItem("ci360_notif_enabled",L?"true":"false"),L&&"Notification"in window&&Notification.permission==="default"&&requestNotificationPermission(),Ma(E),_("Planner preferences saved! ⚙️"),$(),ae()}}}function Ra(){if(document.getElementById("ci360-planner-styles"))return;const r=document.createElement("style");r.id="ci360-planner-styles",r.textContent=`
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

    /* Emoji Picker for Task Title & Description */
    .ci360-emoji-input-wrap {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
    }
    .ci360-emoji-input-wrap > .input {
      width: 100%;
    }
    .ci360-emoji-btn {
      position: absolute;
      right: 8px;
      top: 50%;
      transform: translateY(-50%);
      background: transparent;
      border: 1px solid transparent;
      border-radius: 6px;
      font-size: 16px;
      line-height: 1;
      padding: 4px 6px;
      cursor: pointer;
      opacity: 0.8;
      transition: opacity 0.15s, background 0.15s, border-color 0.15s;
      z-index: 2;
    }
    .ci360-emoji-btn.is-textarea {
      top: 8px;
      transform: none;
    }
    .ci360-emoji-btn:hover {
      opacity: 1;
      background: var(--bg-elevated, rgba(255,255,255,0.08));
      border-color: var(--border-md, rgba(255,255,255,0.15));
    }
    .ci360-emoji-palette {
      position: fixed;
      width: 310px;
      background: var(--bg-card, #111827);
      border: 1px solid var(--border-md, rgba(255,255,255,0.14));
      border-radius: 10px;
      box-shadow: 0 14px 36px rgba(0,0,0,0.45);
      padding: 8px;
      z-index: 1000000;
    }
    .ci360-emoji-tabs {
      display: flex;
      gap: 2px;
      border-bottom: 1px solid var(--border-sm, rgba(255,255,255,0.08));
      padding-bottom: 6px;
      margin-bottom: 6px;
      overflow-x: auto;
    }
    .ci360-emoji-tab {
      flex: 1;
      min-width: 28px;
      background: transparent;
      border: none;
      border-radius: 6px;
      padding: 4px 2px;
      font-size: 15px;
      cursor: pointer;
      opacity: 0.65;
    }
    .ci360-emoji-tab.active, .ci360-emoji-tab:hover {
      opacity: 1;
      background: var(--bg-elevated, rgba(255,255,255,0.1));
    }
    .ci360-emoji-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 3px;
      max-height: 205px;
      overflow-y: auto;
    }
    .ci360-emoji-cell {
      background: transparent;
      border: none;
      border-radius: 6px;
      font-size: 18px;
      padding: 4px;
      cursor: pointer;
      line-height: 1.2;
      transition: transform 0.1s, background 0.12s;
    }
    .ci360-emoji-cell:hover {
      background: var(--bg-elevated, rgba(255,255,255,0.12));
      transform: scale(1.12);
    }
  `,document.head.appendChild(r)}function Na(r){return r!==null?{comment:r,variations:[]}:{variations:[]}}function Oa(r,a,t,c,S){const f={move:r,variations:S};return a&&(f.suffix=a),t&&(f.nag=t),c!==null&&(f.comment=c),f}function Ua(...r){const[a,...t]=r;let c=a;for(const S of t)S!==null&&(c.variations=[S,...S.variations],S.variations=[],c=S);return a}function Ha(r,a){if(a.marker&&a.marker.comment){let t=a.root;for(;;){const c=t.variations[0];if(!c){t.comment=a.marker.comment;break}t=c}}return{headers:r,root:a.root,result:(a.marker&&a.marker.result)??void 0}}function Ga(r,a){function t(){this.constructor=r}t.prototype=a.prototype,r.prototype=new t}function zt(r,a,t,c){var S=Error.call(this,r);return Object.setPrototypeOf&&Object.setPrototypeOf(S,zt.prototype),S.expected=a,S.found=t,S.location=c,S.name="SyntaxError",S}Ga(zt,Error);function oa(r,a,t){return t=t||" ",r.length>a?r:(a-=r.length,t+=t.repeat(a),r+t.slice(0,a))}zt.prototype.format=function(r){var a="Error: "+this.message;if(this.location){var t=null,c;for(c=0;c<r.length;c++)if(r[c].source===this.location.source){t=r[c].text.split(/\r\n|\n|\r/g);break}var S=this.location.start,f=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(S):S,p=this.location.source+":"+f.line+":"+f.column;if(t){var E=this.location.end,l=oa("",f.line.toString().length," "),Q=t[S.line-1],B=S.line===E.line?E.column:Q.length+1,O=B-S.column||1;a+=`
 --> `+p+`
`+l+` |
`+f.line+" | "+Q+`
`+l+" | "+oa("",S.column-1," ")+oa("",O,"^")}else a+=`
 at `+p}return a};zt.buildMessage=function(r,a){var t={literal:function(Q){return'"'+S(Q.text)+'"'},class:function(Q){var B=Q.parts.map(function(O){return Array.isArray(O)?f(O[0])+"-"+f(O[1]):f(O)});return"["+(Q.inverted?"^":"")+B.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(Q){return Q.description}};function c(Q){return Q.charCodeAt(0).toString(16).toUpperCase()}function S(Q){return Q.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(B){return"\\x0"+c(B)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(B){return"\\x"+c(B)})}function f(Q){return Q.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(B){return"\\x0"+c(B)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(B){return"\\x"+c(B)})}function p(Q){return t[Q.type](Q)}function E(Q){var B=Q.map(p),O,V;if(B.sort(),B.length>0){for(O=1,V=1;O<B.length;O++)B[O-1]!==B[O]&&(B[V]=B[O],V++);B.length=V}switch(B.length){case 1:return B[0];case 2:return B[0]+" or "+B[1];default:return B.slice(0,-1).join(", ")+", or "+B[B.length-1]}}function l(Q){return Q?'"'+S(Q)+'"':"end of input"}return"Expected "+E(r)+" but "+l(a)+" found."};function Wa(r,a){a=a!==void 0?a:{};var t={},c=a.grammarSource,S={pgn:Pe},f=Pe,p="[",E='"',l="]",Q=".",B="O-O-O",O="O-O",V="0-0-0",X="0-0",ae="$",Ie="{",Ye="}",it=";",dt="(",Ct=")",ct="1-0",Ue="0-1",pt="1/2-1/2",At="*",Je=/^[a-zA-Z]/,vt=/^[^"]/,qe=/^[0-9]/,Be=/^[.]/,he=/^[a-zA-Z1-8\-=]/,gt=/^[+#]/,Ae=/^[!?]/,ot=/^[^}]/,rt=/^[^\r\n]/,ut=/^[ \t\r\n]/,x=Ee("tag pair"),F=ve("[",!1),Z=ve('"',!1),n=ve("]",!1),h=Ee("tag name"),$=Me([["a","z"],["A","Z"]],!1,!1),C=Ee("tag value"),D=Me(['"'],!0,!1),L=Ee("move number"),N=Me([["0","9"]],!1,!1),w=ve(".",!1),z=Me(["."],!1,!1),R=Ee("standard algebraic notation"),b=ve("O-O-O",!1),M=ve("O-O",!1),A=ve("0-0-0",!1),i=ve("0-0",!1),o=Me([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),e=Me(["+","#"],!1,!1),s=Ee("suffix annotation"),u=Me(["!","?"],!1,!1),k=Ee("NAG"),g=ve("$",!1),U=Ee("brace comment"),G=ve("{",!1),j=Me(["}"],!0,!1),P=ve("}",!1),ne=Ee("rest of line comment"),be=ve(";",!1),oe=Me(["\r",`
`],!0,!1),ie=Ee("variation"),pe=ve("(",!1),q=ve(")",!1),ee=Ee("game termination marker"),ye=ve("1-0",!1),K=ve("0-1",!1),re=ve("1/2-1/2",!1),xe=ve("*",!1),le=Ee("whitespace"),fe=Me([" ","	","\r",`
`],!1,!1),ge=function(I,d){return Ha(I,d)},Le=function(I){return Object.fromEntries(I)},ze=function(I,d){return[I,d]},de=function(I,d){return{root:I,marker:d}},Te=function(I,d){return Ua(Na(I),...d.flat())},ke=function(I,d,y,Y,te){return Oa(I,d,y,Y,te)},De=function(I){return I},_e=function(I){return I.replace(/[\r\n]+/g," ")},Re=function(I){return I.trim()},T=function(I){return I},H=function(I,d){return{result:I,comment:d}},m=a.peg$currPos|0,ce=[{line:1,column:1}],se=m,je=a.peg$maxFailExpected||[],W=a.peg$silentFails|0,Se;if(a.startRule){if(!(a.startRule in S))throw new Error(`Can't start parsing from rule "`+a.startRule+'".');f=S[a.startRule]}function ve(I,d){return{type:"literal",text:I,ignoreCase:d}}function Me(I,d,y){return{type:"class",parts:I,inverted:d,ignoreCase:y}}function bt(){return{type:"end"}}function Ee(I){return{type:"other",description:I}}function Fe(I){var d=ce[I],y;if(d)return d;if(I>=ce.length)y=ce.length-1;else for(y=I;!ce[--y];);for(d=ce[y],d={line:d.line,column:d.column};y<I;)r.charCodeAt(y)===10?(d.line++,d.column=1):d.column++,y++;return ce[I]=d,d}function Ce(I,d,y){var Y=Fe(I),te=Fe(d),we={source:c,start:{offset:I,line:Y.line,column:Y.column},end:{offset:d,line:te.line,column:te.column}};return we}function J(I){m<se||(m>se&&(se=m,je=[]),je.push(I))}function He(I,d,y){return new zt(zt.buildMessage(I,d),I,d,y)}function Pe(){var I,d,y;return I=m,d=Qe(),y=ea(),I=ge(d,y),I}function Qe(){var I,d,y;for(I=m,d=[],y=ht();y!==t;)d.push(y),y=ht();return y=Ze(),I=Le(d),I}function ht(){var I,d,y,Y,te,we,st;return W++,I=m,Ze(),r.charCodeAt(m)===91?(d=p,m++):(d=t,W===0&&J(F)),d!==t?(Ze(),y=Ut(),y!==t?(Ze(),r.charCodeAt(m)===34?(Y=E,m++):(Y=t,W===0&&J(Z)),Y!==t?(te=Ht(),r.charCodeAt(m)===34?(we=E,m++):(we=t,W===0&&J(Z)),we!==t?(Ze(),r.charCodeAt(m)===93?(st=l,m++):(st=t,W===0&&J(n)),st!==t?I=ze(y,te):(m=I,I=t)):(m=I,I=t)):(m=I,I=t)):(m=I,I=t)):(m=I,I=t),W--,I===t&&W===0&&J(x),I}function Ut(){var I,d,y;if(W++,I=m,d=[],y=r.charAt(m),Je.test(y)?m++:(y=t,W===0&&J($)),y!==t)for(;y!==t;)d.push(y),y=r.charAt(m),Je.test(y)?m++:(y=t,W===0&&J($));else d=t;return d!==t?I=r.substring(I,m):I=d,W--,I===t&&(d=t,W===0&&J(h)),I}function Ht(){var I,d,y;for(W++,I=m,d=[],y=r.charAt(m),vt.test(y)?m++:(y=t,W===0&&J(D));y!==t;)d.push(y),y=r.charAt(m),vt.test(y)?m++:(y=t,W===0&&J(D));return I=r.substring(I,m),W--,d=t,W===0&&J(C),I}function ea(){var I,d,y;return I=m,d=It(),Ze(),y=Pt(),y===t&&(y=null),Ze(),I=de(d,y),I}function It(){var I,d,y,Y;for(I=m,d=yt(),d===t&&(d=null),y=[],Y=jt();Y!==t;)y.push(Y),Y=jt();return I=Te(d,y),I}function jt(){var I,d,y,Y,te,we,st,ft;if(I=m,Ze(),Gt(),Ze(),d=ta(),d!==t){for(y=aa(),y===t&&(y=null),Y=[],te=Mt();te!==t;)Y.push(te),te=Mt();for(te=Ze(),we=yt(),we===t&&(we=null),st=[],ft=kt();ft!==t;)st.push(ft),ft=kt();I=ke(d,y,Y,we,st)}else m=I,I=t;return I}function Gt(){var I,d,y,Y,te,we;for(W++,I=m,d=[],y=r.charAt(m),qe.test(y)?m++:(y=t,W===0&&J(N));y!==t;)d.push(y),y=r.charAt(m),qe.test(y)?m++:(y=t,W===0&&J(N));if(r.charCodeAt(m)===46?(y=Q,m++):(y=t,W===0&&J(w)),y!==t){for(Y=Ze(),te=[],we=r.charAt(m),Be.test(we)?m++:(we=t,W===0&&J(z));we!==t;)te.push(we),we=r.charAt(m),Be.test(we)?m++:(we=t,W===0&&J(z));d=[d,y,Y,te],I=d}else m=I,I=t;return W--,I===t&&(d=t,W===0&&J(L)),I}function ta(){var I,d,y,Y,te,we;if(W++,I=m,d=m,r.substr(m,5)===B?(y=B,m+=5):(y=t,W===0&&J(b)),y===t&&(r.substr(m,3)===O?(y=O,m+=3):(y=t,W===0&&J(M)),y===t&&(r.substr(m,5)===V?(y=V,m+=5):(y=t,W===0&&J(A)),y===t&&(r.substr(m,3)===X?(y=X,m+=3):(y=t,W===0&&J(i)),y===t))))if(y=m,Y=r.charAt(m),Je.test(Y)?m++:(Y=t,W===0&&J($)),Y!==t){if(te=[],we=r.charAt(m),he.test(we)?m++:(we=t,W===0&&J(o)),we!==t)for(;we!==t;)te.push(we),we=r.charAt(m),he.test(we)?m++:(we=t,W===0&&J(o));else te=t;te!==t?(Y=[Y,te],y=Y):(m=y,y=t)}else m=y,y=t;return y!==t?(Y=r.charAt(m),gt.test(Y)?m++:(Y=t,W===0&&J(e)),Y===t&&(Y=null),y=[y,Y],d=y):(m=d,d=t),d!==t?I=r.substring(I,m):I=d,W--,I===t&&(d=t,W===0&&J(R)),I}function aa(){var I,d,y;for(W++,I=m,d=[],y=r.charAt(m),Ae.test(y)?m++:(y=t,W===0&&J(u));y!==t;)d.push(y),d.length>=2?y=t:(y=r.charAt(m),Ae.test(y)?m++:(y=t,W===0&&J(u)));return d.length<1?(m=I,I=t):I=d,W--,I===t&&(d=t,W===0&&J(s)),I}function Mt(){var I,d,y,Y,te;if(W++,I=m,Ze(),r.charCodeAt(m)===36?(d=ae,m++):(d=t,W===0&&J(g)),d!==t){if(y=m,Y=[],te=r.charAt(m),qe.test(te)?m++:(te=t,W===0&&J(N)),te!==t)for(;te!==t;)Y.push(te),te=r.charAt(m),qe.test(te)?m++:(te=t,W===0&&J(N));else Y=t;Y!==t?y=r.substring(y,m):y=Y,y!==t?I=De(y):(m=I,I=t)}else m=I,I=t;return W--,I===t&&W===0&&J(k),I}function yt(){var I;return I=na(),I===t&&(I=mt()),I}function na(){var I,d,y,Y,te;if(W++,I=m,r.charCodeAt(m)===123?(d=Ie,m++):(d=t,W===0&&J(G)),d!==t){for(y=m,Y=[],te=r.charAt(m),ot.test(te)?m++:(te=t,W===0&&J(j));te!==t;)Y.push(te),te=r.charAt(m),ot.test(te)?m++:(te=t,W===0&&J(j));y=r.substring(y,m),r.charCodeAt(m)===125?(Y=Ye,m++):(Y=t,W===0&&J(P)),Y!==t?I=_e(y):(m=I,I=t)}else m=I,I=t;return W--,I===t&&(d=t,W===0&&J(U)),I}function mt(){var I,d,y,Y,te;if(W++,I=m,r.charCodeAt(m)===59?(d=it,m++):(d=t,W===0&&J(be)),d!==t){for(y=m,Y=[],te=r.charAt(m),rt.test(te)?m++:(te=t,W===0&&J(oe));te!==t;)Y.push(te),te=r.charAt(m),rt.test(te)?m++:(te=t,W===0&&J(oe));y=r.substring(y,m),I=Re(y)}else m=I,I=t;return W--,I===t&&(d=t,W===0&&J(ne)),I}function kt(){var I,d,y,Y;return W++,I=m,Ze(),r.charCodeAt(m)===40?(d=dt,m++):(d=t,W===0&&J(pe)),d!==t?(y=It(),y!==t?(Ze(),r.charCodeAt(m)===41?(Y=Ct,m++):(Y=t,W===0&&J(q)),Y!==t?I=T(y):(m=I,I=t)):(m=I,I=t)):(m=I,I=t),W--,I===t&&W===0&&J(ie),I}function Pt(){var I,d,y;return W++,I=m,r.substr(m,3)===ct?(d=ct,m+=3):(d=t,W===0&&J(ye)),d===t&&(r.substr(m,3)===Ue?(d=Ue,m+=3):(d=t,W===0&&J(K)),d===t&&(r.substr(m,7)===pt?(d=pt,m+=7):(d=t,W===0&&J(re)),d===t&&(r.charCodeAt(m)===42?(d=At,m++):(d=t,W===0&&J(xe))))),d!==t?(Ze(),y=yt(),y===t&&(y=null),I=H(d,y)):(m=I,I=t),W--,I===t&&(d=t,W===0&&J(ee)),I}function Ze(){var I,d;for(W++,I=[],d=r.charAt(m),ut.test(d)?m++:(d=t,W===0&&J(fe));d!==t;)I.push(d),d=r.charAt(m),ut.test(d)?m++:(d=t,W===0&&J(fe));return W--,d=t,W===0&&J(le),I}if(Se=f(),a.peg$library)return{peg$result:Se,peg$currPos:m,peg$FAILED:t,peg$maxFailExpected:je,peg$maxFailPos:se};if(Se!==t&&m===r.length)return Se;throw Se!==t&&m<r.length&&J(bt()),He(je,se<r.length?r.charAt(se):null,se<r.length?Ce(se,se+1):Ce(se,se))}/**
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
 */const Qt=0xffffffffffffffffn;function ra(r,a){return(r<<a|r>>64n-a)&0xffffffffffffffffn}function va(r,a){return r*a&Qt}function Ka(r){return function(){let a=BigInt(r&Qt),t=BigInt(r>>64n&Qt);const c=va(ra(va(a,5n),7n),9n);return t^=a,a=(ra(a,24n)^t^t<<16n)&Qt,t=ra(t,37n),r=t<<64n|a,c}}const Zt=Ka(0xa187eb39cdcaed8f31c4b365b102e01en),Va=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Zt()))),Ya=Array.from({length:8},()=>Zt()),Ja=Array.from({length:16},()=>Zt()),sa=Zt(),et="w",lt="b",We="p",ua="n",Xt="b",Nt="r",$t="q",Ke="k",la="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class Vt{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(a,t){const{color:c,piece:S,from:f,to:p,flags:E,captured:l,promotion:Q}=t,B=Ve(f),O=Ve(p);this.color=c,this.piece=S,this.from=B,this.to=O,this.san=a._moveToSan(t,a._moves({legal:!0})),this.lan=B+O,this.before=a.fen(),a._makeMove(t),this.after=a.fen(),a._undoMove(),this.flags="";for(const V in me)me[V]&E&&(this.flags+=Et[V]);l&&(this.captured=l),Q&&(this.promotion=Q,this.lan+=Q)}isCapture(){return this.flags.indexOf(Et.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Et.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Et.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Et.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Et.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Et.BIG_PAWN)>-1}}const Xe=-1,Et={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},me={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ba={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Qa={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Xa={...ba,...Qa},ue={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},da={b:[16,32,17,15],w:[-16,-32,-17,-15]},ya={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Za=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],en=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],tn={p:1,n:2,b:4,r:8,q:16,k:32},an="pnbrqkPNBRQK",ka=[ua,Xt,Nt,$t],nn=7,on=6,rn=1,sn=0,Yt={[Ke]:me.KSIDE_CASTLE,[$t]:me.QSIDE_CASTLE},wt={w:[{square:ue.a1,flag:me.QSIDE_CASTLE},{square:ue.h1,flag:me.KSIDE_CASTLE}],b:[{square:ue.a8,flag:me.QSIDE_CASTLE},{square:ue.h8,flag:me.KSIDE_CASTLE}]},ln={b:rn,w:on},ca="--";function Ft(r){return r>>4}function Ot(r){return r&15}function Ca(r){return"0123456789".indexOf(r)!==-1}function Ve(r){const a=Ot(r),t=Ft(r);return"abcdefgh".substring(a,a+1)+"87654321".substring(t,t+1)}function Bt(r){return r===et?lt:et}function dn(r){const a=r.split(/\s+/);if(a.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(a[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const c=parseInt(a[4],10);if(isNaN(c)||c<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(a[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(a[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(a[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const S=a[0].split("/");if(S.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let p=0;p<S.length;p++){let E=0,l=!1;for(let Q=0;Q<S[p].length;Q++)if(Ca(S[p][Q])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};E+=parseInt(S[p][Q],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(S[p][Q]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};E+=1,l=!1}if(E!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(a[3][1]=="3"&&a[1]=="w"||a[3][1]=="6"&&a[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const f=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:p,regex:E}of f){if(!E.test(a[0]))return{ok:!1,error:`Invalid FEN: missing ${p} king`};if((a[0].match(E)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${p} kings`}}return Array.from(S[0]+S[7]).some(p=>p.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function cn(r,a){const t=r.from,c=r.to,S=r.piece;let f=0,p=0,E=0;for(let l=0,Q=a.length;l<Q;l++){const B=a[l].from,O=a[l].to,V=a[l].piece;S===V&&t!==B&&c===O&&(f++,Ft(t)===Ft(B)&&p++,Ot(t)===Ot(B)&&E++)}return f>0?p>0&&E>0?Ve(t):E>0?Ve(t).charAt(1):Ve(t).charAt(0):""}function St(r,a,t,c,S,f=void 0,p=me.NORMAL){const E=Ft(c);if(S===We&&(E===nn||E===sn))for(let l=0;l<ka.length;l++){const Q=ka[l];r.push({color:a,from:t,to:c,piece:S,captured:f,promotion:Q,flags:p|me.PROMOTION})}else r.push({color:a,from:t,to:c,piece:S,captured:f,flags:p})}function wa(r){let a=r.charAt(0);return a>="a"&&a<="h"?r.match(/[a-h]\d.*[a-h]\d/)?void 0:We:(a=a.toLowerCase(),a==="o"?Ke:a)}function pa(r){return r.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class Sa{_board=new Array(128);_turn=et;_header={};_kings={w:Xe,b:Xe};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(a=la,{skipValidation:t=!1}={}){this.load(a,{skipValidation:t})}clear({preserveHeaders:a=!1}={}){this._board=new Array(128),this._kings={w:Xe,b:Xe},this._turn=et,this._castling={w:0,b:0},this._epSquare=Xe,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=a?this._header:{...Xa},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(a,{skipValidation:t=!1,preserveHeaders:c=!1}={}){let S=a.split(/\s+/);if(S.length>=2&&S.length<6){const E=["-","-","0","1"];a=S.concat(E.slice(-(6-S.length))).join(" ")}if(S=a.split(/\s+/),!t){const{ok:E,error:l}=dn(a);if(!E)throw new Error(l)}const f=S[0];let p=0;this.clear({preserveHeaders:c});for(let E=0;E<f.length;E++){const l=f.charAt(E);if(l==="/")p+=8;else if(Ca(l))p+=parseInt(l,10);else{const Q=l<"a"?et:lt;this._put({type:l.toLowerCase(),color:Q},Ve(p)),p++}}this._turn=S[1],S[2].indexOf("K")>-1&&(this._castling.w|=me.KSIDE_CASTLE),S[2].indexOf("Q")>-1&&(this._castling.w|=me.QSIDE_CASTLE),S[2].indexOf("k")>-1&&(this._castling.b|=me.KSIDE_CASTLE),S[2].indexOf("q")>-1&&(this._castling.b|=me.QSIDE_CASTLE),this._epSquare=S[3]==="-"?Xe:ue[S[3]],this._halfMoves=parseInt(S[4],10),this._moveNumber=parseInt(S[5],10),this._hash=this._computeHash(),this._updateSetup(a),this._incPositionCount()}fen({forceEnpassantSquare:a=!1}={}){let t=0,c="";for(let p=ue.a8;p<=ue.h1;p++){if(this._board[p]){t>0&&(c+=t,t=0);const{color:E,type:l}=this._board[p];c+=E===et?l.toUpperCase():l.toLowerCase()}else t++;p+1&136&&(t>0&&(c+=t),p!==ue.h1&&(c+="/"),t=0,p+=8)}let S="";this._castling[et]&me.KSIDE_CASTLE&&(S+="K"),this._castling[et]&me.QSIDE_CASTLE&&(S+="Q"),this._castling[lt]&me.KSIDE_CASTLE&&(S+="k"),this._castling[lt]&me.QSIDE_CASTLE&&(S+="q"),S=S||"-";let f="-";if(this._epSquare!==Xe)if(a)f=Ve(this._epSquare);else{const p=this._epSquare+(this._turn===et?16:-16),E=[p+1,p-1];for(const l of E){if(l&136)continue;const Q=this._turn;if(this._board[l]?.color===Q&&this._board[l]?.type===We){this._makeMove({color:Q,from:l,to:this._epSquare,piece:We,captured:We,flags:me.EP_CAPTURE});const B=!this._isKingAttacked(Q);if(this._undoMove(),B){f=Ve(this._epSquare);break}}}}return[c,this._turn,S,f,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(a){if(!this._board[a])return 0n;const{color:t,type:c}=this._board[a],S={w:0,b:1}[t],f={p:0,n:1,b:2,r:3,q:4,k:5}[c];return Va[S][f][a]}_epKey(){return this._epSquare===Xe?0n:Ya[this._epSquare&7]}_castlingKey(){const a=this._castling.w>>5|this._castling.b>>3;return Ja[a]}_computeHash(){let a=0n;for(let t=ue.a8;t<=ue.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(a^=this._pieceKey(t))}return a^=this._epKey(),a^=this._castlingKey(),this._turn==="b"&&(a^=sa),a}_updateSetup(a){this._history.length>0||(a!==la?(this._header.SetUp="1",this._header.FEN=a):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(la)}get(a){return this._board[ue[a]]}findPiece(a){const t=[];for(let c=ue.a8;c<=ue.h1;c++){if(c&136){c+=7;continue}!this._board[c]||this._board[c]?.color!==a.color||this._board[c].color===a.color&&this._board[c].type===a.type&&t.push(Ve(c))}return t}put({type:a,color:t},c){return this._put({type:a,color:t},c)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(a,t){this._hash^=this._pieceKey(a),this._board[a]=t,this._hash^=this._pieceKey(a)}_put({type:a,color:t},c){if(an.indexOf(a.toLowerCase())===-1||!(c in ue))return!1;const S=ue[c];if(a==Ke&&!(this._kings[t]==Xe||this._kings[t]==S))return!1;const f=this._board[S];return f&&f.type===Ke&&(this._kings[f.color]=Xe),this._set(S,{type:a,color:t}),a===Ke&&(this._kings[t]=S),!0}_clear(a){this._hash^=this._pieceKey(a),delete this._board[a]}remove(a){const t=this.get(a);return this._clear(ue[a]),t&&t.type===Ke&&(this._kings[t.color]=Xe),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const a=this._board[ue.e1]?.type===Ke&&this._board[ue.e1]?.color===et,t=this._board[ue.e8]?.type===Ke&&this._board[ue.e8]?.color===lt;(!a||this._board[ue.a1]?.type!==Nt||this._board[ue.a1]?.color!==et)&&(this._castling.w&=-65),(!a||this._board[ue.h1]?.type!==Nt||this._board[ue.h1]?.color!==et)&&(this._castling.w&=-33),(!t||this._board[ue.a8]?.type!==Nt||this._board[ue.a8]?.color!==lt)&&(this._castling.b&=-65),(!t||this._board[ue.h8]?.type!==Nt||this._board[ue.h8]?.color!==lt)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Xe)return;const a=this._epSquare+(this._turn===et?-16:16),t=this._epSquare+(this._turn===et?16:-16),c=[t+1,t-1];if(this._board[a]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==Bt(this._turn)||this._board[t]?.type!==We){this._hash^=this._epKey(),this._epSquare=Xe;return}const S=f=>!(f&136)&&this._board[f]?.color===this._turn&&this._board[f]?.type===We;c.some(S)||(this._hash^=this._epKey(),this._epSquare=Xe)}_attacked(a,t,c){const S=[];for(let f=ue.a8;f<=ue.h1;f++){if(f&136){f+=7;continue}if(this._board[f]===void 0||this._board[f].color!==a)continue;const p=this._board[f],E=f-t;if(E===0)continue;const l=E+119;if(Za[l]&tn[p.type]){if(p.type===We){if(E>0&&p.color===et||E<=0&&p.color===lt)if(c)S.push(Ve(f));else return!0;continue}if(p.type==="n"||p.type==="k")if(c){S.push(Ve(f));continue}else return!0;const Q=en[l];let B=f+Q,O=!1;for(;B!==t;){if(this._board[B]!=null){O=!0;break}B+=Q}if(!O)if(c){S.push(Ve(f));continue}else return!0}}return c?S:!1}attackers(a,t){return t?this._attacked(t,ue[a],!0):this._attacked(this._turn,ue[a],!0)}_isKingAttacked(a){const t=this._kings[a];return t===-1?!1:this._attacked(Bt(a),t)}hash(){return this._hash.toString(16)}isAttacked(a,t){return this._attacked(t,ue[a])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const a={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let c=0,S=0;for(let f=ue.a8;f<=ue.h1;f++){if(S=(S+1)%2,f&136){f+=7;continue}const p=this._board[f];p&&(a[p.type]=p.type in a?a[p.type]+1:1,p.type===Xt&&t.push(S),c++)}if(c===2)return!0;if(c===3&&(a[Xt]===1||a[ua]===1))return!0;if(c===a[Xt]+2){let f=0;const p=t.length;for(let E=0;E<p;E++)f+=t[E];if(f===0||f===p)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:a=!1,square:t=void 0,piece:c=void 0}={}){const S=this._moves({square:t,piece:c});return a?S.map(f=>new Vt(this,f)):S.map(f=>this._moveToSan(f,S))}_moves({legal:a=!0,piece:t=void 0,square:c=void 0}={}){const S=c?c.toLowerCase():void 0,f=t?.toLowerCase(),p=[],E=this._turn,l=Bt(E);let Q=ue.a8,B=ue.h1,O=!1;if(S)if(S in ue)Q=B=ue[S],O=!0;else return[];for(let X=Q;X<=B;X++){if(X&136){X+=7;continue}if(!this._board[X]||this._board[X].color===l)continue;const{type:ae}=this._board[X];let Ie;if(ae===We){if(f&&f!==ae)continue;Ie=X+da[E][0],this._board[Ie]||(St(p,E,X,Ie,We),Ie=X+da[E][1],ln[E]===Ft(X)&&!this._board[Ie]&&St(p,E,X,Ie,We,void 0,me.BIG_PAWN));for(let Ye=2;Ye<4;Ye++)Ie=X+da[E][Ye],!(Ie&136)&&(this._board[Ie]?.color===l?St(p,E,X,Ie,We,this._board[Ie].type,me.CAPTURE):Ie===this._epSquare&&St(p,E,X,Ie,We,We,me.EP_CAPTURE))}else{if(f&&f!==ae)continue;for(let Ye=0,it=ya[ae].length;Ye<it;Ye++){const dt=ya[ae][Ye];for(Ie=X;Ie+=dt,!(Ie&136);){if(!this._board[Ie])St(p,E,X,Ie,ae);else{if(this._board[Ie].color===E)break;St(p,E,X,Ie,ae,this._board[Ie].type,me.CAPTURE);break}if(ae===ua||ae===Ke)break}}}}if((f===void 0||f===Ke)&&(!O||B===this._kings[E])){if(this._castling[E]&me.KSIDE_CASTLE){const X=this._kings[E],ae=X+2;!this._board[X+1]&&!this._board[ae]&&!this._attacked(l,this._kings[E])&&!this._attacked(l,X+1)&&!this._attacked(l,ae)&&St(p,E,this._kings[E],ae,Ke,void 0,me.KSIDE_CASTLE)}if(this._castling[E]&me.QSIDE_CASTLE){const X=this._kings[E],ae=X-2;!this._board[X-1]&&!this._board[X-2]&&!this._board[X-3]&&!this._attacked(l,this._kings[E])&&!this._attacked(l,X-1)&&!this._attacked(l,ae)&&St(p,E,this._kings[E],ae,Ke,void 0,me.QSIDE_CASTLE)}}if(!a||this._kings[E]===-1)return p;const V=[];for(let X=0,ae=p.length;X<ae;X++)this._makeMove(p[X]),this._isKingAttacked(E)||V.push(p[X]),this._undoMove();return V}move(a,{strict:t=!1}={}){let c=null;if(typeof a=="string")c=this._moveFromSan(a,t);else if(a===null)c=this._moveFromSan(ca,t);else if(typeof a=="object"){const f=this._moves();for(let p=0,E=f.length;p<E;p++)if(a.from===Ve(f[p].from)&&a.to===Ve(f[p].to)&&(!("promotion"in f[p])||a.promotion===f[p].promotion)){c=f[p];break}}if(!c)throw typeof a=="string"?new Error(`Invalid move: ${a}`):new Error(`Invalid move: ${JSON.stringify(a)}`);if(this.isCheck()&&c.flags&me.NULL_MOVE)throw new Error("Null move not allowed when in check");const S=new Vt(this,c);return this._makeMove(c),this._incPositionCount(),S}_push(a){this._history.push({move:a,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(a,t){this._hash^=this._pieceKey(a),this._board[t]=this._board[a],delete this._board[a],this._hash^=this._pieceKey(t)}_makeMove(a){const t=this._turn,c=Bt(t);if(this._push(a),a.flags&me.NULL_MOVE){t===lt&&this._moveNumber++,this._halfMoves++,this._turn=c,this._epSquare=Xe;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),a.captured&&(this._hash^=this._pieceKey(a.to)),this._movePiece(a.from,a.to),a.flags&me.EP_CAPTURE&&(this._turn===lt?this._clear(a.to-16):this._clear(a.to+16)),a.promotion&&(this._clear(a.to),this._set(a.to,{type:a.promotion,color:t})),this._board[a.to].type===Ke){if(this._kings[t]=a.to,a.flags&me.KSIDE_CASTLE){const S=a.to-1,f=a.to+1;this._movePiece(f,S)}else if(a.flags&me.QSIDE_CASTLE){const S=a.to+1,f=a.to-2;this._movePiece(f,S)}this._castling[t]=0}if(this._castling[t]){for(let S=0,f=wt[t].length;S<f;S++)if(a.from===wt[t][S].square&&this._castling[t]&wt[t][S].flag){this._castling[t]^=wt[t][S].flag;break}}if(this._castling[c]){for(let S=0,f=wt[c].length;S<f;S++)if(a.to===wt[c][S].square&&this._castling[c]&wt[c][S].flag){this._castling[c]^=wt[c][S].flag;break}}if(this._hash^=this._castlingKey(),a.flags&me.BIG_PAWN){let S;t===lt?S=a.to-16:S=a.to+16,!(a.to-1&136)&&this._board[a.to-1]?.type===We&&this._board[a.to-1]?.color===c||!(a.to+1&136)&&this._board[a.to+1]?.type===We&&this._board[a.to+1]?.color===c?(this._epSquare=S,this._hash^=this._epKey()):this._epSquare=Xe}else this._epSquare=Xe;a.piece===We?this._halfMoves=0:a.flags&(me.CAPTURE|me.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===lt&&this._moveNumber++,this._turn=c,this._hash^=sa}undo(){const a=this._hash,t=this._undoMove();if(t){const c=new Vt(this,t);return this._decPositionCount(a),c}return null}_undoMove(){const a=this._history.pop();if(a===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=a.move;this._kings=a.kings,this._turn=a.turn,this._castling=a.castling,this._epSquare=a.epSquare,this._halfMoves=a.halfMoves,this._moveNumber=a.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=sa;const c=this._turn,S=Bt(c);if(t.flags&me.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:c})),t.captured)if(t.flags&me.EP_CAPTURE){let f;c===lt?f=t.to-16:f=t.to+16,this._set(f,{type:We,color:S})}else this._set(t.to,{type:t.captured,color:S});if(t.flags&(me.KSIDE_CASTLE|me.QSIDE_CASTLE)){let f,p;t.flags&me.KSIDE_CASTLE?(f=t.to+1,p=t.to-1):(f=t.to-2,p=t.to+1),this._movePiece(p,f)}return t}pgn({newline:a=`
`,maxWidth:t=0}={}){const c=[];let S=!1;for(const V in this._header)this._header[V]&&c.push(`[${V} "${this._header[V]}"]`+a),S=!0;S&&this._history.length&&c.push(a);const f=V=>{const X=this._comments[this.fen()];if(typeof X<"u"){const ae=V.length>0?" ":"";V=`${V}${ae}{${X}}`}return V},p=[];for(;this._history.length>0;)p.push(this._undoMove());const E=[];let l="";for(p.length===0&&E.push(f(""));p.length>0;){l=f(l);const V=p.pop();if(!V)break;if(!this._history.length&&V.color==="b"){const X=`${this._moveNumber}. ...`;l=l?`${l} ${X}`:X}else V.color==="w"&&(l.length&&E.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(V,this._moves({legal:!0})),this._makeMove(V)}if(l.length&&E.push(f(l)),E.push(this._header.Result||"*"),t===0)return c.join("")+E.join(" ");const Q=function(){return c.length>0&&c[c.length-1]===" "?(c.pop(),!0):!1},B=function(V,X){for(const ae of X.split(" "))if(ae){if(V+ae.length>t){for(;Q();)V--;c.push(a),V=0}c.push(ae),V+=ae.length,c.push(" "),V++}return Q()&&V--,V};let O=0;for(let V=0;V<E.length;V++){if(O+E[V].length>t&&E[V].includes("{")){O=B(O,E[V]);continue}O+E[V].length>t&&V!==0?(c[c.length-1]===" "&&c.pop(),c.push(a),O=0):V!==0&&(c.push(" "),O++),c.push(E[V]),O+=E[V].length}return c.join("")}header(...a){for(let t=0;t<a.length;t+=2)typeof a[t]=="string"&&typeof a[t+1]=="string"&&(this._header[a[t]]=a[t+1]);return this._header}setHeader(a,t){return this._header[a]=t??ba[a]??null,this.getHeaders()}removeHeader(a){return a in this._header?(this._header[a]=ba[a]||null,!0):!1}getHeaders(){const a={};for(const[t,c]of Object.entries(this._header))c!==null&&(a[t]=c);return a}loadPgn(a,{strict:t=!1,newlineChar:c=`\r?
`}={}){c!==`\r?
`&&(a=a.replace(new RegExp(c,"g"),`
`));const S=Wa(a);this.reset();const f=S.headers;let p="";for(const Q in f)Q.toLowerCase()==="fen"&&(p=f[Q]),this.header(Q,f[Q]);if(!t)p&&this.load(p,{preserveHeaders:!0});else if(f.SetUp==="1"){if(!("FEN"in f))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(f.FEN,{preserveHeaders:!0})}let E=S.root;for(;E;){if(E.move){const Q=this._moveFromSan(E.move,t);if(Q==null)throw new Error(`Invalid move in PGN: ${E.move}`);this._makeMove(Q),this._incPositionCount()}E.comment!==void 0&&(this._comments[this.fen()]=E.comment),E=E.variations[0]}const l=S.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(a,t){let c="";if(a.flags&me.KSIDE_CASTLE)c="O-O";else if(a.flags&me.QSIDE_CASTLE)c="O-O-O";else{if(a.flags&me.NULL_MOVE)return ca;if(a.piece!==We){const S=cn(a,t);c+=a.piece.toUpperCase()+S}a.flags&(me.CAPTURE|me.EP_CAPTURE)&&(a.piece===We&&(c+=Ve(a.from)[0]),c+="x"),c+=Ve(a.to),a.promotion&&(c+="="+a.promotion.toUpperCase())}return this._makeMove(a),this.isCheck()&&(this.isCheckmate()?c+="#":c+="+"),this._undoMove(),c}_moveFromSan(a,t=!1){let c=pa(a);if(t||(c==="0-0"?c="O-O":c==="0-0-0"&&(c="O-O-O")),c==ca)return{color:this._turn,from:0,to:0,piece:"k",flags:me.NULL_MOVE};let S=wa(c),f=this._moves({legal:!0,piece:S});for(let V=0,X=f.length;V<X;V++)if(c===pa(this._moveToSan(f[V],f)))return f[V];if(t)return null;let p,E,l,Q,B,O=!1;if(E=c.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),E?(p=E[1],l=E[2],Q=E[3],B=E[4],l.length==1&&(O=!0)):(E=c.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),E&&(p=E[1],l=E[2],Q=E[3],B=E[4],l.length==1&&(O=!0))),S=wa(c),f=this._moves({legal:!0,piece:p||S}),!Q)return null;for(let V=0,X=f.length;V<X;V++)if(l){if((!p||p.toLowerCase()==f[V].piece)&&ue[l]==f[V].from&&ue[Q]==f[V].to&&(!B||B.toLowerCase()==f[V].promotion))return f[V];if(O){const ae=Ve(f[V].from);if((!p||p.toLowerCase()==f[V].piece)&&ue[Q]==f[V].to&&(l==ae[0]||l==ae[1])&&(!B||B.toLowerCase()==f[V].promotion))return f[V]}}else if(c===pa(this._moveToSan(f[V],f)).replace("x",""))return f[V];return null}ascii(){let a=`   +------------------------+
`;for(let t=ue.a8;t<=ue.h1;t++){if(Ot(t)===0&&(a+=" "+"87654321"[Ft(t)]+" |"),this._board[t]){const c=this._board[t].type,f=this._board[t].color===et?c.toUpperCase():c.toLowerCase();a+=" "+f+" "}else a+=" . ";t+1&136&&(a+=`|
`,t+=8)}return a+=`   +------------------------+
`,a+="     a  b  c  d  e  f  g  h",a}perft(a){const t=this._moves({legal:!1});let c=0;const S=this._turn;for(let f=0,p=t.length;f<p;f++)this._makeMove(t[f]),this._isKingAttacked(S)||(a-1>0?c+=this.perft(a-1):c++),this._undoMove();return c}setTurn(a){return this._turn==a?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const a=[];let t=[];for(let c=ue.a8;c<=ue.h1;c++)this._board[c]==null?t.push(null):t.push({square:Ve(c),type:this._board[c].type,color:this._board[c].color}),c+1&136&&(a.push(t),t=[],c+=8);return a}squareColor(a){if(a in ue){const t=ue[a];return(Ft(t)+Ot(t))%2===0?"light":"dark"}return null}history({verbose:a=!1}={}){const t=[],c=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const S=t.pop();if(!S)break;a?c.push(new Vt(this,S)):c.push(this._moveToSan(S,this._moves())),this._makeMove(S)}return c}_getPositionCount(a){return this._positionCount.get(a)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(a){const t=this._positionCount.get(a)??0;t===1?this._positionCount.delete(a):this._positionCount.set(a,t-1)}_pruneComments(){const a=[],t={},c=S=>{S in this._comments&&(t[S]=this._comments[S])};for(;this._history.length>0;)a.push(this._undoMove());for(c(this.fen());;){const S=a.pop();if(!S)break;this._makeMove(S),c(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(a){this._comments[this.fen()]=a.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const a=this._comments[this.fen()];return delete this._comments[this.fen()],a}getComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>({fen:a,comment:this._comments[a]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>{const t=this._comments[a];return delete this._comments[a],{fen:a,comment:t}})}setCastlingRights(a,t){for(const S of[Ke,$t])t[S]!==void 0&&(t[S]?this._castling[a]|=Yt[S]:this._castling[a]&=~Yt[S]);this._updateCastlingRights();const c=this.getCastlingRights(a);return(t[Ke]===void 0||t[Ke]===c[Ke])&&(t[$t]===void 0||t[$t]===c[$t])}getCastlingRights(a){return{[Ke]:(this._castling[a]&Yt[Ke])!==0,[$t]:(this._castling[a]&Yt[$t])!==0}}moveNumber(){return this._moveNumber}}async function bn(r,a={}){const t=a.currentUser||{},c=a.userRole||t?.role||"employee";let S="chat",f=[],p=null,E=[],l=[],Q=null,B=null,O=!1,V=null,X=null;r.innerHTML=`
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
  `,pn(),await ct(),qe();const ae=r.querySelector("#tab-nav-chat"),Ie=r.querySelector("#tab-nav-lounge"),Ye=r.querySelector("#bonding-chat-main-wrap"),it=r.querySelector("#bonding-lounge-main-wrap");ae?.addEventListener("click",async()=>{S="chat",ae.classList.add("active"),Ie.classList.remove("active"),Ye.style.display="grid",it.style.display="none",qe(),p&&await Ue(p._id)}),Ie?.addEventListener("click",async()=>{S="lounge_games",Ie.classList.add("active"),ae.classList.remove("active"),Ye.style.display="none",it.style.display="block",await n()}),r.querySelector("#btn-top-new-chat")?.addEventListener("click",z),r.querySelector("#btn-top-new-group")?.addEventListener("click",R),r.querySelector("#btn-top-challenge")?.addEventListener("click",()=>$());const dt=r.querySelector("#bonding-search-input");dt&&dt.addEventListener("input",i=>{const o=i.target.value.toLowerCase().trim();r.querySelectorAll(".bonding-channel-item").forEach(s=>{const u=s.textContent.toLowerCase();s.style.display=u.includes(o)?"flex":"none"})}),At(),new MutationObserver((i,o)=>{document.body.contains(r)||(B&&clearInterval(B),X&&clearInterval(X),o.disconnect())}).observe(document.body,{childList:!0,subtree:!0});async function ct(){try{const[i,o]=await Promise.all([Oe("/bonding/channels").catch(()=>[]),Oe("/bonding/colleagues").catch(()=>[])]);if(f=i,E=o,f.length>0){const e=localStorage.getItem("ci360_bonding_active_channel");e&&f.some(s=>s._id===e)?p=f.find(s=>s._id===e):p||(p=f.find(s=>s.name.includes("Lounge"))||f[0])}Je(),p&&await Ue(p._id)}catch(i){console.error("Failed to load bonding data",i)}}async function Ue(i,o=!1){if(i)try{localStorage.setItem("ci360_bonding_active_channel",i),l=await Oe(`/bonding/channels/${i}/messages`),o?F():Z()}catch(e){console.error("Failed to load messages",e)}}let pt=0;function At(){B&&clearInterval(B),B=setInterval(async()=>{try{if(!document.body.contains(r)){clearInterval(B);return}if(pt++,pt%2===0){const i=await Oe("/bonding/channels").catch(()=>null);i&&JSON.stringify(i.map(o=>o._id+o.lastMessage?.sentAt))!==JSON.stringify(f.map(o=>o._id+o.lastMessage?.sentAt))&&(f=i,Je())}S==="chat"&&p?await Ue(p._id,!0):S==="lounge_games"&&await n(!0)}catch{}},3e3)}function Je(){const i=r.querySelector("#bonding-group-list"),o=r.querySelector("#bonding-direct-list");if(!i||!o)return;const e=f.filter(u=>u.type==="group"),s=f.filter(u=>u.type==="direct");if(e.length===0)i.innerHTML='<div class="bonding-empty-text">No group lounges yet. Click + New Group to start one!</div>';else{const u=t?._id||t?.id,k=c==="superadmin"||t?.role==="superadmin";i.innerHTML=e.map(g=>{const U=p&&p._id===g._id,j=g.createdBy&&g.createdBy.userId&&String(g.createdBy.userId)===String(u)||k;return`
          <div class="bonding-channel-item ${U?"active":""}" data-channel-id="${g._id}">
            <div class="bonding-channel-icon">${g.avatar||"👥"}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${v(g.name)}</div>
              <div class="bonding-channel-preview">${v(g.lastMessage?.content||"No messages yet")}</div>
            </div>
            
            ${j?`
              <button class="bonding-channel-del-btn" data-channel-id="${g._id}" title="Delete Group (Creator only)">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            `:`
              <button class="bonding-channel-leave-btn" data-channel-id="${g._id}" title="Leave Group">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
              </button>
            `}
          </div>
        `}).join("")}s.length===0?o.innerHTML='<div class="bonding-empty-text">No direct messages yet. Click + New Chat to start a conversation!</div>':o.innerHTML=s.map(u=>{const k=p&&p._id===u._id,g=u.displayName||u.name||"Colleague",U=g.slice(0,1).toUpperCase();return`
          <div class="bonding-channel-item ${k?"active":""}" data-channel-id="${u._id}">
            <div class="bonding-channel-avatar">${U}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${v(g)}</div>
              <div class="bonding-channel-preview">${v(u.lastMessage?.content||"Say hello...")}</div>
            </div>
            <button class="bonding-channel-del-btn" data-channel-id="${u._id}" title="Delete 1-on-1 Chat">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        `}).join(""),vt()}function vt(){const i=r.querySelectorAll(".bonding-channel-item");i.forEach(o=>{o.onclick=async e=>{if(e.target.closest(".bonding-channel-del-btn")||e.target.closest(".bonding-channel-leave-btn"))return;const s=o.dataset.channelId,u=f.find(k=>k._id===s);if(u){p=u,i.forEach(g=>g.classList.remove("active")),o.classList.add("active");const k=r.querySelector("#bonding-chat-main-wrap");k&&(k.classList.remove("mobile-view-sidebar"),k.classList.add("mobile-view-chat")),qe(),await Ue(u._id)}}}),r.querySelectorAll(".bonding-channel-leave-btn").forEach(o=>{o.onclick=async e=>{e.stopPropagation();const s=o.dataset.channelId,k=f.find(g=>g._id===s)?.name||"this group";if(confirm(`Are you sure you want to leave the group "${k}"?`))try{o.disabled=!0,await $e(`/bonding/channels/${s}/leave`,{}),_(`You left "${k}"`,"info"),f=f.filter(g=>g._id!==s),p&&p._id===s&&(p=f.find(g=>g.type==="group")||f[0]||null,qe(),p&&await Ue(p._id)),Je()}catch(g){_(g.message||"Failed to leave group","error"),o.disabled=!1}}}),r.querySelectorAll(".bonding-channel-del-btn").forEach(o=>{o.onclick=async e=>{e.stopPropagation();const s=o.dataset.channelId,u=f.find(U=>U._id===s),k=u&&u.type==="direct",g=k?"this 1-on-1 chat":`the group "${u?.name||""}"`;if(confirm(`Are you sure you want to delete ${g}? All messages will be permanently removed.`))try{o.disabled=!0,await at(`/bonding/channels/${s}`),_(k?"1-on-1 chat deleted":"Group deleted","success"),f=f.filter(U=>U._id!==s),p&&p._id===s&&(p=f[0]||null,qe(),p&&await Ue(p._id)),Je()}catch(U){_(U.message||"Failed to delete conversation","error"),o.disabled=!1}}}),r.querySelector("#btn-create-group")?.addEventListener("click",R),r.querySelector("#btn-new-direct-chat")?.addEventListener("click",z)}function qe(){const i=r.querySelector("#bonding-chat-panel");if(!i)return;if(!p){i.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">💬</div>
          <h4>Select a Conversation</h4>
          <p>Choose a group lounge or direct message on the left to start chatting with your colleagues.</p>
        </div>
      `;return}const o=v(p.displayName||p.name),e=(p.members||[]).length,s=p.type==="group",u=t?._id||t?.id,k=s?null:(p.members||[]).find(j=>j.userId?.toString()!==u?.toString()),g=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(u),U=c==="superadmin"||t?.role==="superadmin",G=g||U;i.innerHTML=`
      <div class="bonding-chat-header">
        <div class="bonding-chat-header-info">
          <button type="button" class="bonding-header-btn mobile-back-channels-btn" id="btn-mobile-back-channels" title="Back to All Chats">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span>Chats</span>
          </button>
          <div class="bonding-chat-header-avatar">${s?p.avatar||"👥":"👤"}</div>
          <div class="bonding-chat-header-titles">
            <div class="bonding-chat-title">${o}</div>
            <div class="bonding-chat-sub">
              ${s?`<span>${e} members</span> · <span>${v(p.description||"Public Lounge")}</span>`:'<span>Direct Chat</span> · <span class="status-online">🟢 Active</span>'}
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

          ${s?`
            <button class="bonding-header-btn" id="btn-manage-members">
              <span>👥</span> <span>Members (${e})</span>
            </button>
            ${G?`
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
        ${Be()}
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
    `,gt(k),Ae(k),ot(),x()}function Be(){if(!l||l.length===0)return`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">👋</div>
          <h4>No messages yet</h4>
          <p>Be the first to say hello or challenge a colleague to a multiplayer game!</p>
        </div>
      `;const i=t?._id||t?.id;return l.map(o=>{const e=o.sender&&o.sender.userId&&i&&o.sender.userId.toString()===i.toString();if(o.type==="system")return`
          <div class="bonding-msg-system" data-msg-id="${o._id}">
            <span>ℹ️</span> <span>${v(o.content)}</span>
            <button class="bonding-msg-del-btn mini" data-msg-id="${o._id}" title="Delete Message">&times;</button>
          </div>
        `;if(o.type==="challenge"&&o.challengeData){const g=o.challengeData,U=g.gameTitle||"Game Challenge",G=g.gameType||"dotsboxes",j=G==="dotsboxes"?"🎮":G==="ludo"?"🎲":G==="chess"?"♟️":"❌",P=g.gameState?.invitationId,ne=g.targetUserId?.toString(),be=o.sender?.userId?.toString(),oe=i&&ne===i.toString(),ie=i&&be===i.toString();return`
          <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${o._id}">
            <div class="bonding-msg-avatar" title="${v(o.sender?.name||"Teammate")}">
              ${(o.sender?.name||"U").slice(0,1).toUpperCase()}
            </div>
            <div class="bonding-msg-bubble-wrap">
              <div class="bonding-msg-meta">
                <span class="bonding-msg-time">${A(o.createdAt)}</span>
                <button class="bonding-msg-del-btn" data-msg-id="${o._id}" title="Delete Challenge Message">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>

              <!-- Interactive Game Card -->
              <div class="bonding-game-card-bubble">
                <div class="game-bubble-top">
                  <div class="game-bubble-icon">${j}</div>
                  <div class="game-bubble-details">
                    <h4 class="game-bubble-title">${v(U)}</h4>
                    <p class="game-bubble-desc">${v(o.content)}</p>
                  </div>
                </div>

                <div class="game-bubble-status">
                  ${g.status==="pending"?'<span class="badge amber">⏳ Awaiting Response</span>':g.status==="active"||g.status==="accepted"?'<span class="badge green">🟢 Match Active</span>':g.status==="declined"?'<span class="badge red">❌ Challenge Declined</span>':g.status==="cancelled"?'<span class="badge gray">🚫 Challenge Cancelled</span>':`<span class="badge gray">${v(g.status?.toUpperCase()||"COMPLETED")}</span>`}
                </div>

                <div class="game-bubble-actions">
                  ${g.status==="pending"&&oe?`
                      <button class="game-btn-accept btn-respond-invite" data-invite-id="${P}" data-action="accept">
                        ⚔️ Accept Challenge
                      </button>
                      <button class="game-btn-decline btn-respond-invite" data-invite-id="${P}" data-action="decline">
                        Decline
                      </button>
                    `:g.status==="pending"&&ie?`
                        <div class="game-pending-text">Waiting for opponent to accept...</div>
                        <button class="game-btn-cancel btn-respond-invite" data-invite-id="${P}" data-action="cancel">
                          Cancel
                        </button>
                      `:g.status==="declined"||g.status==="cancelled"?`
                        <div class="game-pending-text" style="font-size:11.5px;color:var(--text-3);font-style:italic;">
                          ${g.status==="declined"?"Challenge was declined":"Challenge was cancelled"}
                        </div>
                      `:`
                        <button class="game-btn-play btn-launch-match-from-card" data-match-id="${g.gameState?.matchId||""}" data-invite-id="${P||""}">
                          🎮 Enter Match Arena
                        </button>
                      `}
                </div>
              </div>

              ${he(o)}
            </div>
          </div>
        `}const s=v(o.sender?.name||"Teammate"),u=A(o.createdAt),k=he(o);return`
        <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${o._id}">
          <div class="bonding-msg-avatar" title="${s}">${s.slice(0,1).toUpperCase()}</div>
          <div class="bonding-msg-bubble-wrap">
            <div class="bonding-msg-meta">
              <span class="bonding-msg-time">${u}</span>
              <button class="bonding-msg-del-btn" data-msg-id="${o._id}" title="Delete Message">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
            <div class="bonding-msg-bubble">
              ${v(o.content).replace(/\n/g,"<br/>")}
            </div>
            ${k}
          </div>
        </div>
      `}).join("")}function he(i){const o=i.reactions||[];return!o||o.length===0?"":`
      <div class="bonding-reactions-row">
        ${o.map(s=>{const u=t?._id||t?.id;return`
        <button class="bonding-rxn-tag ${(s.users||[]).some(g=>g.toString()===u?.toString())?"active":""}" data-msg-id="${i._id}" data-emoji="${s.emoji}">
          <span>${s.emoji}</span> <span>${s.users?s.users.length:1}</span>
        </button>
      `}).join("")}
      </div>
    `}function gt(i){const o=r.querySelector("#btn-mobile-back-channels");o&&(o.onclick=G=>{G.stopPropagation();const j=r.querySelector("#bonding-chat-main-wrap");j&&(j.classList.remove("mobile-view-chat"),j.classList.add("mobile-view-sidebar"))});const e=r.querySelector("#btn-chat-challenge");e&&(e.onclick=()=>{i?$(null,i.userId||i._id):$()});const s=r.querySelector("#btn-manage-members");s&&(s.onclick=L);const u=r.querySelector("#btn-delete-group");u&&(u.onclick=w);const k=r.querySelector("#btn-leave-group");k&&(k.onclick=N);const g=r.querySelector("#btn-delete-direct");g&&(g.onclick=async()=>{if(p&&confirm("Are you sure you want to delete this 1-on-1 chat? All messages will be permanently removed."))try{g.disabled=!0,await at(`/bonding/channels/${p._id}`),_("1-on-1 chat deleted successfully","success");const G=p._id;f=f.filter(j=>j._id!==G),p=f[0]||null,Je(),qe(),p&&await Ue(p._id)}catch(G){_(G.message||"Could not delete 1-on-1 chat","error"),g.disabled=!1}});const U=r.querySelector("#btn-clear-chat");U&&(U.onclick=async()=>{if(p&&confirm("Are you sure you want to clear all messages in this conversation?"))try{U.disabled=!0,await at(`/bonding/channels/${p._id}/messages`),_("Chat messages cleared","success"),l=[],Z()}catch(G){_(G.message||"Could not clear chat messages","error")}finally{U.disabled=!1}})}function Ae(i){const o=r.querySelector("#bonding-message-input"),e=r.querySelector("#btn-send-message"),s=r.querySelector("#btn-quick-emoji"),u=r.querySelector("#btn-input-challenge");o&&o.addEventListener("keydown",k=>{k.key==="Enter"&&!k.shiftKey&&(k.preventDefault(),rt())}),e&&(e.onclick=rt),u&&(u.onclick=()=>{i?$(null,i.userId||i._id):$()}),s&&(s.onclick=k=>{k.stopPropagation(),o&&b(s,g=>{const U=o.selectionStart??o.value.length,G=o.selectionEnd??o.value.length,j=o.value;o.value=j.substring(0,U)+g+j.substring(G),o.focus();const P=U+g.length;try{o.setSelectionRange(P,P)}catch{}})})}function ot(){r.querySelectorAll(".btn-respond-invite").forEach(s=>{s.onclick=async()=>{const u=s.dataset.inviteId,k=s.dataset.action;await C(u,k)}}),r.querySelectorAll(".btn-launch-match-from-card").forEach(s=>{s.onclick=async()=>{const u=s.dataset.matchId,k=s.dataset.inviteId;if(u){D(u);return}try{s.disabled=!0;const g=await Oe("/bonding/invitations"),G=(g.incoming||[]).concat(g.sent||[]).find(ne=>ne._id===k||ne.matchId&&ne.matchId.toString()===k);if(G&&G.matchId){D(G.matchId);return}const P=(await Oe("/bonding/matches").catch(()=>[])||[]).find(ne=>ne.invitationId===k||ne._id===k);if(P){D(P._id);return}_("Match has not started yet or has finished","warning")}catch(g){_(g.message||"Could not load match","error")}finally{s.disabled=!1}}}),r.querySelectorAll(".bonding-msg-del-btn").forEach(s=>{s.onclick=async u=>{u.stopPropagation();const k=s.dataset.msgId;if(confirm("Are you sure you want to delete this message?"))try{s.disabled=!0,await at(`/bonding/messages/${k}`),l=l.filter(g=>g._id!==k),F(),_("Message deleted","success")}catch(g){_(g.message||"Failed to delete message","error"),s.disabled=!1}}}),r.querySelectorAll(".bonding-rxn-tag").forEach(s=>{s.onclick=async()=>{const u=s.dataset.msgId,k=s.dataset.emoji;await ut(u,k)}}),r.querySelectorAll(".bonding-add-rxn-btn").forEach(s=>{s.onclick=u=>{const k=s.dataset.msgId;M(u.currentTarget,async g=>{await ut(k,g)})}})}async function rt(){const i=r.querySelector("#bonding-message-input");if(!i||!p||O)return;const o=i.value.trim();if(o)try{O=!0,i.value="";const e=await $e(`/bonding/channels/${p._id}/messages`,{content:o,type:"text"});l.push(e),Z(),x()}catch(e){_(e.message||"Failed to send message","error")}finally{O=!1,i.focus()}}async function ut(i,o){try{const e=await $e(`/bonding/messages/${i}/react`,{emoji:o}),s=l.find(u=>u._id===i);s&&(s.reactions=e,F())}catch(e){_(e.message||"Failed to react","error")}}function x(){const i=r.querySelector("#bonding-messages-feed");i&&(i.scrollTop=i.scrollHeight)}function F(){const i=r.querySelector("#bonding-messages-feed");if(!i)return;const o=i.scrollHeight-i.scrollTop<=i.clientHeight+80;i.innerHTML=Be(),ot(),o&&x()}function Z(){const i=r.querySelector("#bonding-messages-feed");i&&(i.innerHTML=Be(),ot())}async function n(i=!1){const o=r.querySelector("#bonding-lounge-main-wrap");if(o){i||(o.innerHTML='<div class="bonding-loading-text" style="padding:40px;text-align:center">Loading Games Arena & Live Matches...</div>');try{const e=await Oe("/bonding/games/overview");Q=e;const s=e.myStats||{},u=e.availableGames||[],k=e.incomingChallenges||[],g=e.sentChallenges||[],U=e.activeMatches||[],G=e.recentMatches||[],j=t?._id||t?.id;o.innerHTML=`
        <div class="lounge-container">
          <!-- Top Stats Ribbon -->
          <div class="lounge-stats-ribbon">
            <div class="lounge-stat-card">
              <span class="stat-num">${s.gamesPlayed||0}</span>
              <span class="stat-lbl">Matches Played</span>
            </div>
            <div class="lounge-stat-card highlight">
              <span class="stat-num">${s.wins||0}</span>
              <span class="stat-lbl">Victories 🏆</span>
            </div>
            <div class="lounge-stat-card">
              <span class="stat-num">${s.losses||0}</span>
              <span class="stat-lbl">Losses</span>
            </div>
            <div class="lounge-stat-card">
              <span class="stat-num">${s.draws||0}</span>
              <span class="stat-lbl">Draws</span>
            </div>
            <div class="lounge-stat-card">
              <span class="stat-num">${s.gamesPlayed>0?Math.round((s.wins||0)/s.gamesPlayed*100):0}%</span>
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
              ${u.map(P=>`
                <div class="lounge-game-card" data-game-id="${P.id}">
                  <div class="game-card-icon">${P.icon}</div>
                  <div class="game-card-content">
                    <h4 class="game-card-title">${v(P.name)}</h4>
                    <p class="game-card-desc">${v(P.desc)}</p>
                    <div class="game-card-meta">
                      <span class="meta-pill">⏱️ ${P.duration}</span>
                      ${P.id==="ludo"||P.id==="dotsboxes"?`<span class="meta-pill">👥 Up to 4 Players</span><span class="meta-pill">${P.id==="dotsboxes"?"🎮 16 Boxes Grid":"🎯 4 Pawns / Base"}</span>`:'<span class="meta-pill">👥 2 Players</span>'}
                    </div>
                  </div>
                  <button class="lounge-card-challenge-btn btn-challenge-game" data-game-id="${P.id}" data-game-title="${v(P.name)}">
                    ${P.id==="dotsboxes"?"⚔️ Play Dots & Boxes (2P–4P)":P.id==="ludo"?"⚔️ Play Ludo (2P–4P)":"⚔️ Challenge Employee"}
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
                <span class="badge blue">${k.length+g.length} Total</span>
              </div>

              <!-- Incoming -->
              <h5 class="sub-box-title">Incoming Challenges (${k.length})</h5>
              ${k.length===0?'<div class="box-empty-text">No incoming challenges waiting. Start one with a teammate!</div>':`
                  <div class="lounge-invites-list">
                    ${k.map(P=>`
                      <div class="lounge-invite-item incoming">
                        <div class="invite-left">
                          <div class="invite-avatar">${(P.sender.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${v(P.gameTitle)}</span>
                            <span class="invite-sender">from <strong>${v(P.sender.name)}</strong> (${v(P.sender.role)})</span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <button class="btn-invite-accept btn-respond-invite" data-invite-id="${P._id}" data-action="accept">
                            Accept ⚔️
                          </button>
                          <button class="btn-invite-decline btn-respond-invite" data-invite-id="${P._id}" data-action="decline">
                            Decline
                          </button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `}

              <!-- Sent -->
              <h5 class="sub-box-title" style="margin-top: 18px;">Sent Challenges (${g.length})</h5>
              ${g.length===0?'<div class="box-empty-text">No pending outgoing invitations.</div>':`
                  <div class="lounge-invites-list">
                    ${g.map(P=>`
                      <div class="lounge-invite-item outgoing">
                        <div class="invite-left">
                          <div class="invite-avatar">${(P.recipient.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${v(P.gameTitle)}</span>
                            <span class="invite-sender">sent to <strong>${v(P.recipient.name)}</strong></span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <span class="badge amber">Pending</span>
                          <button class="btn-invite-cancel btn-respond-invite" data-invite-id="${P._id}" data-action="cancel">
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
                <span class="badge green">${U.length} Live</span>
              </div>

              ${U.length===0?'<div class="box-empty-text" style="padding: 24px 0">No active matches in progress right now. Accept an invitation or challenge a teammate to begin!</div>':`
                  <div class="lounge-active-matches-list">
                    ${U.map(P=>{const be=(P.players||P.gameState?.players||[P.player1,P.player2].filter(Boolean)).filter(q=>q.userId&&q.userId.toString()!==j?.toString()),oe=P.player1?.userId?.toString()===j?.toString()?P.player2:P.player1,ie=be.length>0?be.map(q=>v(q.name)).join(", "):oe?.name?v(oe.name):"Colleagues",pe=j&&P.currentTurnUserId&&P.currentTurnUserId.toString()===j.toString();return`
                        <div class="lounge-active-match-card ${pe?"turn-active":""}">
                          <div class="active-match-left">
                            <span class="match-game-icon">${P.gameType==="dotsboxes"?"🎮":P.gameType==="ludo"?"🎲":P.gameType==="chess"?"♟️":"❌"}</span>
                            <div>
                              <div class="match-game-title">${v(P.gameTitle)}</div>
                              <div class="match-opp-text">Opponent(s): <strong>${ie}</strong></div>
                            </div>
                          </div>

                          <div class="active-match-right">
                            <span class="match-turn-tag ${pe?"my-turn":"wait"}">
                              ${pe?"⚡ Your Turn!":"⏳ Opponent Turn"}
                            </span>
                            <button class="btn-resume-match" data-match-id="${P._id}">
                              Resume Match 🎮
                            </button>
                            <button class="btn-delete-match" data-match-id="${P._id}" title="Delete Match">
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
              ${G.length>0?`
                <button class="btn-clear-matches" id="btn-clear-matches" title="Clear all completed matches">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  <span>Clear History</span>
                </button>
              `:""}
            </div>

            ${G.length===0?'<div class="box-empty-text">No recently completed matches found.</div>':`
                <div class="lounge-recent-matches-grid">
                  ${G.map(P=>{const be=j&&P.player1.userId.toString()===j.toString()?P.player2:P.player1,oe=j&&P.winnerId&&P.winnerId.toString()===j.toString(),ie=P.status==="draw";return`
                      <div class="recent-match-card">
                        <div class="recent-card-head">
                          <span class="recent-game-title">${v(P.gameTitle)}</span>
                          <span class="recent-date">${A(P.completedAt||P.updatedAt)}</span>
                          <button class="btn-delete-match mini" data-match-id="${P._id}" title="Delete Match Record">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                        <div class="recent-card-body">
                          <div>Opponent: <strong>${v(be.name)}</strong></div>
                          <div class="recent-outcome ${oe?"win":ie?"draw":"loss"}">
                            ${oe?"🏆 VICTORY":ie?"🤝 DRAW":"DEFEAT"}
                            <span style="font-size:11px;font-weight:normal;color:var(--text-3)">(${v(P.winningReason||P.status)})</span>
                          </div>
                        </div>
                        <div style="display:flex;gap:8px;margin-top:4px;">
                          <button class="btn-recent-rematch" data-match-id="${P._id}" style="flex:1;">
                            🔄 Rematch
                          </button>
                          <button class="btn-delete-match text-btn" data-match-id="${P._id}" title="Delete Match Record">
                            Delete
                          </button>
                        </div>
                      </div>
                    `}).join("")}
                </div>
              `}
          </div>
        </div>
      `,h()}catch(e){o.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">⚠️</div>
          <h4>Failed to load Games Arena</h4>
          <p>${v(e.message)}</p>
        </div>
      `}}}function h(){r.querySelectorAll(".btn-challenge-game").forEach(o=>{o.onclick=()=>{const e=o.dataset.gameId;$(e)}}),r.querySelectorAll(".btn-respond-invite").forEach(o=>{o.onclick=async()=>{const e=o.dataset.inviteId,s=o.dataset.action;await C(e,s),await n()}}),r.querySelectorAll(".btn-resume-match").forEach(o=>{o.onclick=()=>{const e=o.dataset.matchId;D(e)}}),r.querySelectorAll(".btn-recent-rematch").forEach(o=>{o.onclick=async()=>{const e=o.dataset.matchId;try{o.disabled=!0;const s=await $e(`/bonding/matches/${e}/action`,{action:"rematch"});s.match&&(_("Rematch created! Opening arena ⚔️","success"),D(s.match._id))}catch(s){_(s.message||"Could not start rematch","error")}finally{o.disabled=!1}}}),r.querySelectorAll(".btn-delete-match").forEach(o=>{o.onclick=async e=>{e.stopPropagation();const s=o.dataset.matchId;if(confirm("Are you sure you want to delete this match record?"))try{o.disabled=!0,await at(`/bonding/matches/${s}`),_("Match deleted successfully","success"),await n()}catch(u){_(u.message||"Failed to delete match","error")}finally{o.disabled=!1}}});const i=r.querySelector("#btn-clear-matches");i&&(i.onclick=async()=>{if(confirm("Are you sure you want to delete all completed matches in history?"))try{i.disabled=!0,await at("/bonding/matches?filter=completed"),_("Completed matches history cleared","success"),await n()}catch(o){_(o.message||"Failed to clear matches","error")}finally{i.disabled=!1}})}function $(i=null,o=null){const e=r.querySelector("#bonding-modals-root"),s=t?._id||t?.id,u=new Set(["employee","admin","superadmin"]),k=E.filter(oe=>!oe.isSelf&&oe._id.toString()!==s?.toString()&&u.has(oe.role));let g=i||"dotsboxes",U=o?o.toString():null,G=2,j=U?[U]:[],P="none";function ne(){const oe=k.find(ee=>ee._id.toString()===U),ie=g==="dotsboxes"||g==="ludo",pe=G-1,q=j.length===pe;e.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card challenge-flow-modal">
            <div class="bonding-modal-header">
              <h3>⚔️ ${g==="dotsboxes"?"Play Dots & Boxes (2P, 3P, 4P)":g==="ludo"?"Play Ludo (2P, 3P, 4P)":"Multiplayer Game Challenge"}</h3>
              <button class="bonding-modal-close">&times;</button>
            </div>

            <div class="bonding-modal-body">
              <!-- Step 1: Select Game -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">Step 1 — Choose Game</div>
                <div class="game-select-pills">
                  <button class="game-pill-btn ${g==="dotsboxes"?"active":""}" data-game="dotsboxes">
                    <span>🎮</span> <span>Dots & Boxes</span>
                  </button>
                  <button class="game-pill-btn ${g==="ludo"?"active":""}" data-game="ludo">
                    <span>🎲</span> <span>Ludo Royale</span>
                  </button>
                  <button class="game-pill-btn ${g==="tictactoe"?"active":""}" data-game="tictactoe">
                    <span>❌</span> <span>Tic-Tac-Toe</span>
                  </button>
                </div>
              </div>

              <!-- MULTIPLAYER: Step 2 Player Count Selector (2P, 3P, 4P) -->
              ${ie?`
                <div class="flow-step-box">
                  <div class="flow-step-lbl">Step 2 — Select Player Mode</div>
                  <div class="ludo-mode-pills">
                    <button class="ludo-mode-btn ${G===2?"active":""}" data-count="2">
                      👥 2P Duel (1v1)
                    </button>
                    <button class="ludo-mode-btn ${G===3?"active":""}" data-count="3">
                      ⚔️ 3P Battle (3 Players)
                    </button>
                    <button class="ludo-mode-btn ${G===4?"active":""}" data-count="4">
                      👑 4P Royale (4 Players)
                    </button>
                  </div>
                </div>
              `:""}

              <!-- Step: Opponent Selection -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">
                  ${ie?`Step ${ie?3:2} — Select Colleagues to Play With (${j.length}/${pe} Selected) *`:"Step 2 — Select Employee to Challenge *"}
                </div>
                <div class="emp-search-wrap">
                  <input type="text" id="flow-emp-search" placeholder="🔍 Search employee by name or role..." class="bonding-input" />
                </div>

                <div class="eligible-emp-list" id="eligible-emp-list-wrap">
                  ${k.map(ee=>{const ye=ie?j.includes(ee._id.toString()):U===ee._id.toString();return`
                      <div class="eligible-emp-item ${ye?"selected":""}" data-user-id="${ee._id}">
                        <div class="emp-item-avatar">${ee.name.slice(0,1).toUpperCase()}</div>
                        <div class="emp-item-info">
                          <span class="emp-item-name">${v(ee.name)}</span>
                          <span class="emp-item-role">${v(ee.role==="superadmin"?"Superadmin":ee.role==="admin"?"Admin":"Employee")} · ${v(ee.email||"")}</span>
                        </div>
                        <button class="btn-select-opponent ${ye?"active":""}">
                          ${ye?"Selected ✓":"Select"}
                        </button>
                      </div>
                    `}).join("")}
                </div>
              </div>

              <!-- Confirmation Card -->
              <div class="flow-confirmation-card">
                <div class="confirm-head">Match Summary:</div>
                <div class="confirm-body">
                  <div><strong>Game:</strong> ${g==="dotsboxes"?`🎮 Dots & Boxes (${G} Players)`:g==="ludo"?`🎲 Ludo (${G} Players · 4 Pawns)`:"❌ Tic-Tac-Toe Challenge"}</div>
                  ${ie?`
                    <div><strong>Opponents:</strong> ${j.length>0?j.map(ee=>{const ye=k.find(K=>K._id.toString()===ee);return ye?`<strong>${v(ye.name)}</strong>`:"Colleague"}).join(", "):'<span style="color:#ef4444">⚠️ Please select '+pe+" colleague(s)</span>"}</div>
                  `:`
                    <div><strong>Opponent:</strong> ${oe?`<strong>${v(oe.name)}</strong> (${v(oe.role)})`:'<span style="color:#ef4444">⚠️ No employee selected yet</span>'}</div>
                  `}
                </div>
              </div>
            </div>

            <div class="bonding-modal-footer">
              <button class="bonding-btn-secondary" id="btn-cancel-challenge-flow">Cancel</button>
              <button class="bonding-btn-primary" id="btn-submit-challenge-flow" ${(ie?!q:!U)?"disabled":""}>
                ${g==="dotsboxes"?`Start ${G}P Dots & Boxes 🎮`:g==="ludo"?`Start ${G}P Ludo Match 🎲`:"Send Challenge 🚀"}
              </button>
            </div>
          </div>
        </div>
      `,be()}function be(){e.querySelector(".bonding-modal-close").onclick=()=>{e.innerHTML=""},e.querySelector("#btn-cancel-challenge-flow").onclick=()=>{e.innerHTML=""},e.querySelectorAll(".game-pill-btn").forEach(pe=>{pe.onclick=()=>{g=pe.dataset.game,ne()}}),e.querySelectorAll(".ludo-mode-btn").forEach(pe=>{pe.onclick=()=>{G=Number(pe.dataset.count),j=j.slice(0,G-1),ne()}});const oe=e.querySelector("#flow-emp-search");oe&&(oe.oninput=pe=>{const q=pe.target.value.toLowerCase().trim();e.querySelectorAll(".eligible-emp-item").forEach(ee=>{const ye=ee.textContent.toLowerCase();ee.style.display=ye.includes(q)?"flex":"none"})}),e.querySelectorAll(".eligible-emp-item").forEach(pe=>{pe.onclick=()=>{const q=pe.dataset.userId;if(g==="dotsboxes"||g==="ludo"){const ye=G-1;j.includes(q)?j=j.filter(K=>K!==q):j.length<ye?j.push(q):j[ye-1]=q}else U=q;ne()}});const ie=e.querySelector("#btn-submit-challenge-flow");ie&&(ie.onclick=async()=>{if(g==="dotsboxes"){const pe=G-1;if(j.length<pe){_(`Please select ${pe} colleague(s) to play with`,"warning");return}try{ie.disabled=!0,ie.textContent="Launching Dots & Boxes...";const q=await $e("/bonding/matches/instant-dotsboxes",{playerCount:G,targetUserIds:j});e.innerHTML="",_(`Dots & Boxes match started (${G} Players)! 🎮`,"success"),q&&q._id&&D(q._id)}catch(q){_(q.message||"Failed to start Dots & Boxes match","error"),ie.disabled=!1,ie.textContent=`Start ${G}P Dots & Boxes 🎮`}return}if(g==="ludo"){const pe=G-1;if(j.length<pe){_(`Please select ${pe} colleague(s) to play with`,"warning");return}try{ie.disabled=!0,ie.textContent="Launching Match...";const q=await $e("/bonding/matches/instant-ludo",{playerCount:G,targetUserIds:j});e.innerHTML="",_(`Ludo match started (${G} Players)! 🎲`,"success"),q&&q._id&&D(q._id)}catch(q){_(q.message||"Failed to start Ludo match","error"),ie.disabled=!1,ie.textContent=`Start ${G}P Ludo Match 🎲`}return}if(!U){_("Please select an employee to challenge","warning");return}try{ie.disabled=!0,ie.textContent="Sending Challenge...",await $e("/bonding/invitations",{gameType:g,targetUserId:U,matchSettings:{timerMode:P},channelId:null}),_("Game challenge delivered to personal chat! Awaiting acceptance ⚔️","success"),e.innerHTML="",await loadChannels();const pe=f.find(q=>q.type==="direct"&&q.members?.some(ee=>(ee.userId||ee._id)?.toString()===U));pe?selectChannel(pe):p&&await Ue(p._id),S==="lounge_games"&&await n()}catch(pe){_(pe.message||"Could not send challenge","error"),ie.disabled=!1,ie.textContent="Send Challenge 🚀"}})}ne()}async function C(i,o){if(!(!i||!o))try{const e=await Jt(`/bonding/invitations/${i}/respond`,{action:o});o==="accept"?(_("Challenge accepted! Entering match arena ⚔️","success"),e.match&&D(e.match._id)):o==="decline"?(_("Challenge declined","info"),r.querySelectorAll(`[data-invite-id="${i}"]`).forEach(s=>{const u=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");u&&u.remove()})):o==="cancel"&&(_("Challenge cancelled","info"),r.querySelectorAll(`[data-invite-id="${i}"]`).forEach(s=>{const u=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");u&&u.remove()})),p&&await Ue(p._id),S==="lounge_games"&&await n()}catch(e){_(e.message||"Action failed","error")}}async function D(i){if(!i)return;V=i,X&&clearInterval(X);const o=r.querySelector("#bonding-modals-root");let e=null,s=null,u=[],k="",g=null,U=!1,G=!1,j=0;function P(K){return K?JSON.stringify({status:K.status,turn:K.currentTurnUserId?.toString(),turnColor:K.turn,movesCount:K.moves?.length,dice:K.gameState?.dice,rolled:K.gameState?.rolled,lastRoll:K.gameState?.lastRoll,lastRollColor:K.gameState?.lastRollColor,lastRollBy:K.gameState?.lastRollBy,lastActionText:K.gameState?.lastActionText,tokens:K.gameState?.tokens,board:K.gameState?.board,grid:K.gameState?.grid,fen:K.gameState?.fen,hLines:K.gameState?.hLines,vLines:K.gameState?.vLines,boxes:K.gameState?.boxes,scores:K.gameState?.scores,draw:K.drawOfferedBy?.toString(),rematchOfferedBy:K.rematchOfferedBy?.toString(),rematchDeclined:!!K.rematchDeclined}):""}async function ne(){try{return e=await Oe(`/bonding/matches/${i}`),e}catch(K){return _(K.message||"Could not load match","error"),be(),null}}if(e=await ne(),!e)return;k=P(e);function be(){X&&clearInterval(X),g&&clearTimeout(g),U=!1,V=null,o.innerHTML="",S==="lounge_games"&&n(!0),p&&Ue(p._id,!0)}X=setInterval(async()=>{if(!V||V!==i){clearInterval(X);return}if(!(G&&Date.now()-j<2500))try{const K=await Oe(`/bonding/matches/${i}`);if(!K)return;const re=P(K);if(re!==k){if(k=re,e=K,K.rematchDeclined){_("Rematch was declined","info"),be();return}oe()}}catch{}},800);function oe(){if(!e)return;const K=t?._id||t?.id,re=K&&e.player1?.userId?.toString()===K.toString(),xe=re?e.player1:e.player2||e.player1,le=re&&e.player2||e.player1,fe=K&&e.currentTurnUserId&&e.currentTurnUserId.toString()===K.toString(),ge=e.status!=="active";let Le=[];e.gameState?.players&&Array.isArray(e.gameState.players)&&e.gameState.players.length>0?Le=e.gameState.players:Le=[e.player1,e.player2].filter(Boolean);const ze=[{emoji:"🐻",name:"Gentle Bear"},{emoji:"🦌",name:"Clever Deer"},{emoji:"🦊",name:"Swift Fox"},{emoji:"🦁",name:"Mighty Lion"}];o.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card game-arena-modal arena-split-layout">
            <!-- Dedicated Top-Right Close Button -->
            <button class="arena-close-btn" id="btn-close-arena" title="Exit Match">&times;</button>

            <!-- Left Sidebar Panel with Players & Controls -->
            <aside class="arena-sidebar-panel">
              <div class="arena-sidebar-players">
                ${Le.map((de,Te)=>{const ke=ze[Te]||{emoji:"🎮",name:"Challenger"},De=de.userId&&K&&de.userId.toString()===K.toString();let _e=!1,Re="✕";if(e.gameType==="tictactoe"){const ce=de.assignedRole||(Te===0?"X":"O");_e=(e.turn===ce||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!ge,Re=ce==="O"?"◯":"✕"}else if(e.gameType==="dotsboxes"){const ce=e.turn||e.gameState?.turnColor;_e=(de.color&&de.color===ce||e.gameState?.turnIndex!==void 0&&e.gameState.turnIndex===Te||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!ge,Re="⏹"}else if(e.gameType==="ludo"){const ce=e.turn||e.gameState?.turnColor;_e=(de.color&&de.color===ce||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!ge,Re="🎲"}else{const ce=de.assignedRole||(Te===0?"white":"black");_e=(e.turn===ce||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!ge,Re="♟"}let T="";e.gameType==="dotsboxes"&&e.gameState?.scores?T=` · ${e.gameState.scores[de.color]||0} pts`:e.gameType==="ludo"&&e.gameState?.tokens&&(T=` · ${(e.gameState.tokens[de.color]||[]).filter(je=>je.step>=57).length}/4 Home`);const H=de.name?de.name:ke.name,m=De?"You":"Opponent";return`
                    <div class="game-sidebar-player-row ${_e?"active-turn":""}">
                      <div class="turn-indicator-slot">
                        ${_e?`
                          <div class="turn-pointer-pill">
                            <span class="pill-sym">${Re}</span>
                            <span class="pill-txt">Turn</span>
                          </div>
                        `:""}
                      </div>
                      <div class="game-player-avatar-circle p-color-${Te}">
                        <span class="avatar-emoji">${ke.emoji}</span>
                      </div>
                      <div class="game-player-meta">
                        <div class="game-player-name" title="${v(H)}">${v(H)}</div>
                        <div class="game-player-role">${m}${T}</div>
                      </div>
                    </div>
                  `}).join("")}
              </div>

              <!-- Sidebar Bottom Footer -->
              <div class="arena-sidebar-footer">
                <div class="game-code-display">Game code: <strong>${(e._id||"7370").slice(-4).toUpperCase()}</strong></div>
                <div class="arena-sidebar-divider"></div>
                <div class="arena-sidebar-actions">
                  ${ge?`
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
              ${e.drawOfferedBy&&e.drawOfferedBy.toString()!==K?.toString()&&!ge?`
                <div class="arena-draw-offer-banner">
                  <span>🤝 ${v(le?.name||"Opponent")} has offered a draw. Accept?</span>
                  <div style="display:flex;gap:8px;">
                    <button class="btn-accept-draw" id="btn-confirm-accept-draw">Accept Draw</button>
                    <button class="btn-decline-draw" id="btn-confirm-decline-draw">Decline</button>
                  </div>
                </div>
              `:""}

              <!-- Main Playing Board -->
              <div class="arena-board-wrap">
                ${e.gameType==="dotsboxes"?ie(re):""}
                ${e.gameType==="chess"?pe(re):""}
                ${e.gameType==="tictactoe"?q():""}
                ${e.gameType==="ludo"?ee(re):""}
              </div>

              <!-- Match Result Banner (When finished) -->
              ${ge?`
                <div class="arena-game-over-banner">
                  <div class="game-over-icon">${e.winnerId&&e.winnerId.toString()===K?.toString()?"🏆":e.status==="draw"?"🤝":"🎖️"}</div>
                  <div class="game-over-text">
                    <h4>${e.winnerId&&e.winnerId.toString()===K?.toString()?"VICTORY!":e.status==="draw"?"STALEMATE / DRAW":`${v(e.winnerName)} Wins!`}</h4>
                    <p>Reason: ${v(e.winningReason||"Match concluded")}</p>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    ${e.rematchOfferedBy&&e.rematchOfferedBy.toString()===K?.toString()?`
                      <div class="game-pending-text" style="font-size:12px;color:var(--text-2);padding:6px 12px;background:rgba(255,255,255,0.06);border-radius:var(--r-md);border:1px solid rgba(255,255,255,0.1);">
                        ⏳ Rematch requested. Waiting for opponent...
                      </div>
                    `:e.rematchOfferedBy?`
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
      `,ye(fe,re,xe)}function ie(K,re,xe){const le=e.gameState||{},fe=le.rows||4,ge=le.cols||4,Le=le.players||[{...e.player1,color:"red",assignedRole:"red"},{...e.player2,color:"blue",assignedRole:"blue"}],ze=le.activeColors||["red","blue"],de=e.turn||le.turnColor||"red",Te=t?._id||t?.id,De=(Le.find(Se=>Se.userId&&Se.userId.toString()===Te?.toString())||Le[0])?.color||(K?"red":"blue"),_e=De===de&&e.status==="active",Re=le.scores||{red:0,blue:0,green:0,amber:0},T=le.hLines||Array(fe+1).fill(null).map(()=>Array(ge).fill(null)),H=le.vLines||Array(fe).fill(null).map(()=>Array(ge+1).fill(null)),m=le.boxes||Array(fe).fill(null).map(()=>Array(ge).fill(null)),ce={red:{name:"Red",hex:"#ef4444",light:"rgba(239,68,68,0.18)",border:"#f87171"},blue:{name:"Blue",hex:"#3b82f6",light:"rgba(59,130,246,0.18)",border:"#60a5fa"},green:{name:"Green",hex:"#10b981",light:"rgba(16,185,129,0.18)",border:"#34d399"},amber:{name:"Amber",hex:"#f59e0b",light:"rgba(245,158,11,0.18)",border:"#fbbf24"}},se=Le.find(Se=>Se.color===de),je=se?v(se.name):de.toUpperCase();let W=[];for(let Se=0;Se<=fe*2;Se++)for(let ve=0;ve<=ge*2;ve++){const Me=Se%2===0,bt=ve%2===0;if(Me&&bt)W.push(`
              <div class="dots-cell dot-intersection" data-r="${Se/2}" data-c="${ve/2}">
                <span class="dots-dot"></span>
              </div>
            `);else if(Me&&!bt){const Ee=Se/2,Fe=Math.floor(ve/2),Ce=T[Ee]&&T[Ee][Fe],J=!!Ce,He=Ce?.color||"",Pe=_e&&!J&&e.status==="active";W.push(`
              <div 
                class="dots-cell dots-line h-line ${J?"drawn color-"+He:""} ${Pe?"clickable my-color-"+De:""}"
                data-type="h" 
                data-r="${Ee}" 
                data-c="${Fe}"
                role="button"
                tabindex="${Pe?"0":"-1"}"
                title="${J?`Drawn by ${v(Ce.player||He)}`:Pe?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else if(!Me&&bt){const Ee=Math.floor(Se/2),Fe=ve/2,Ce=H[Ee]&&H[Ee][Fe],J=!!Ce,He=Ce?.color||"",Pe=_e&&!J&&e.status==="active";W.push(`
              <div 
                class="dots-cell dots-line v-line ${J?"drawn color-"+He:""} ${Pe?"clickable my-color-"+De:""}"
                data-type="v" 
                data-r="${Ee}" 
                data-c="${Fe}"
                role="button"
                tabindex="${Pe?"0":"-1"}"
                title="${J?`Drawn by ${v(Ce.player||He)}`:Pe?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else{const Ee=Math.floor(Se/2),Fe=Math.floor(ve/2),Ce=m[Ee]&&m[Ee][Fe],J=!!Ce,He=Ce?.owner||"",Pe=Ce?.ownerName?Ce.ownerName.charAt(0).toUpperCase():He.charAt(0).toUpperCase();W.push(`
              <div class="dots-cell dots-box ${J?"claimed color-"+He:""}" data-br="${Ee}" data-bc="${Fe}">
                ${J?`
                  <div class="dots-box-claim-badge">
                    <span class="box-owner-initial">${Pe}</span>
                    <span class="box-score-tag">+1</span>
                  </div>
                `:""}
              </div>
            `)}}return`
        <div class="dotsboxes-arena-layout">
          <!-- Scoreboard Header for up to 4 Players -->
          <div class="dotsboxes-scoreboard">
            ${ze.map(Se=>{const ve=Le.find(Fe=>Fe.color===Se)||{name:ce[Se].name},Me=de===Se&&e.status==="active",bt=ve.userId&&ve.userId.toString()===Te?.toString(),Ee=Re[Se]||0;return`
                <div class="dots-player-card ${Se} ${Me?"is-turn-active":""}">
                  <div class="dots-player-header">
                    <span class="dots-player-dot" style="background:${ce[Se].hex}"></span>
                    <span class="dots-player-name">${v(ve.name)} ${bt?"(You)":""}</span>
                    ${Me?'<span class="dots-turn-pill">TURN</span>':""}
                  </div>
                  <div class="dots-player-score">
                    <span class="score-val" style="color:${ce[Se].hex}">${Ee}</span>
                    <span class="score-lbl">boxes</span>
                  </div>
                </div>
              `}).join("")}
          </div>

          <!-- Board Grid Container (9x9) -->
          <div class="dotsboxes-board-wrapper">
            <div class="dotsboxes-grid">
              ${W.join("")}
            </div>
          </div>

          <!-- Console & Status Bar -->
          <div class="dotsboxes-console-bar">
            <div class="dots-guidance ${_e?"highlight":""}">
              ${_e?`👉 It is your turn (<strong>${ce[De].name}</strong>)! Click any open line between two dots to draw.`:`⏳ Waiting for <strong>${je}</strong> (<strong>${ce[de]?.name||de}</strong>) to draw a line...`}
            </div>
            <div class="dots-caption">
              ${v(le.lastActionText||"Connect 4 sides to claim a box and earn a bonus turn!")}
            </div>
          </div>
        </div>
      `}function pe(K){const re=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",xe=new Sa(re),le=K?e.player1.assignedRole==="white":e.player2.assignedRole==="white",fe={p:"♟",r:"♜",n:"♞",b:"♝",q:"♛",k:"♚",P:"♙",R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔"},ge=le?["a","b","c","d","e","f","g","h"]:["h","g","f","e","d","c","b","a"],Le=le?[8,7,6,5,4,3,2,1]:[1,2,3,4,5,6,7,8];let ze='<div class="chess-board-grid">';for(const ke of Le)for(const De of ge){const _e=`${De}${ke}`,Re=xe.get(_e),T=(De.charCodeAt(0)-97+ke)%2!==0,H=s===_e,m=u.includes(_e),ce=Re?Re.color==="w"?fe[Re.type.toUpperCase()]:fe[Re.type]:"";ze+=`
            <div class="chess-sq ${T?"light":"dark"} ${H?"selected":""} ${m?"legal-dot":""}" data-square="${_e}">
              ${ce?`<span class="chess-piece ${Re.color==="w"?"white-piece":"black-piece"}">${ce}</span>`:""}
            </div>
          `}ze+="</div>";const Te=(e.moves||[]).map(ke=>`
        <span class="chess-move-token">${ke.moveNum}. ${ke.moveData?.san||""}</span>
      `).join(" ");return`
        <div class="chess-arena-layout">
          ${ze}
          <div class="chess-sidebar-notation">
            <div class="notation-head">Move Notation</div>
            <div class="notation-feed">${Te||'<span class="muted">No moves yet</span>'}</div>
          </div>
        </div>
      `}function q(){const K=e.gameState?.board||Array(9).fill(null),re=e.winningCells||[];return`
        <div class="ttt-modern-court">
          <div class="ttt-modern-grid">
            ${K.map((xe,le)=>{const fe=re.includes(le);let ge="";return xe==="X"?ge=`
                  <svg class="ttt-svg-symbol x" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <line x1="15" y1="15" x2="43" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                    <line x1="43" y1="15" x2="15" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                  </svg>
                `:xe==="O"&&(ge=`
                  <svg class="ttt-svg-symbol o" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <circle cx="29" cy="29" r="16" stroke="#FF2A5F" stroke-width="8" fill="none"/>
                  </svg>
                `),`
                <div class="ttt-cell ttt-modern-tile ${xe?"filled":"empty"} ${fe?"win-cell":""}" data-cell-idx="${le}">
                  ${ge}
                </div>
              `}).join("")}
          </div>
        </div>
      `}function ee(K,re,xe){const le=e.gameState||{},fe=le.activeColors||["red","green"],ge=le.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],Le=le.tokens||{},ze=d=>{const y=Le[d]||(d==="red"?le.p1Tokens:d==="green"?le.p2Tokens:[])||[];return Array.from({length:4},(Y,te)=>y[te]||{id:te,step:-1})},de=ze("red"),Te=ze("green"),ke=ze("yellow"),De=ze("blue"),_e=t?._id||t?.id,T=(ge.find(d=>d.userId&&d.userId.toString()===_e?.toString())||ge[0])?.color||(K?"red":"green"),H=le.turnColor||e.turn||"red",m=T===H&&e.status==="active",ce=!!le.rolled,se=le.dice,je=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]],W=[[7,1],[7,2],[7,3],[7,4],[7,5]],Se=[[1,7],[2,7],[3,7],[4,7],[5,7]],ve=[[7,13],[7,12],[7,11],[7,10],[7,9]],Me=[[13,7],[12,7],[11,7],[10,7],[9,7]],bt=[0,8,13,21,26,34,39,47];function Ee(d,y){return y<0?null:y>=56?d==="red"?[7,6]:d==="green"?[6,7]:d==="yellow"?[7,8]:[8,7]:d==="red"?y<=50?je[y]:W[y-51]:d==="green"?y<=50?je[(13+y)%52]:Se[y-51]:d==="yellow"?y<=50?je[(26+y)%52]:ve[y-51]:y<=50?je[(39+y)%52]:Me[y-51]}function Fe(d,y){return d!==T||!m||!ce||!se||e.status!=="active"?!1:y.step===-1?se===6:y.step>=0&&y.step+se<=56}const Ce={},J=(d,y)=>{y.forEach(Y=>{if(Y.step>=0&&Y.step<56){const te=Ee(d,Y.step);if(te){const we=te[0]+","+te[1];(Ce[we]=Ce[we]||[]).push({color:d,id:Y.id,step:Y.step,movable:Fe(d,Y)})}}})};fe.includes("red")&&J("red",de),fe.includes("green")&&J("green",Te),fe.includes("yellow")&&J("yellow",ke),fe.includes("blue")&&J("blue",De);const He={};je.forEach(([d,y],Y)=>{He[d+","+y]=Y});const Pe={};W.forEach(([d,y],Y)=>{Pe[d+","+y]=Y+1});const Qe={};Se.forEach(([d,y],Y)=>{Qe[d+","+y]=Y+1});const ht={};ve.forEach(([d,y],Y)=>{ht[d+","+y]=Y+1});const Ut={};Me.forEach(([d,y],Y)=>{Ut[d+","+y]=Y+1});const Ht=[];for(let d=0;d<15;d++)for(let y=0;y<15;y++){if(d<6&&y<6||d<6&&y>8||d>8&&y<6||d>8&&y>8||d>=6&&d<=8&&y>=6&&y<=8)continue;const Y=d+","+y,te=He[Y],we=te!==void 0&&bt.includes(te),st=d===6&&y===1,ft=d===1&&y===8,nt=d===8&&y===13,Wt=d===13&&y===6,Aa=Pe[Y],Ia=Qe[Y],Da=ht[Y],_a=Ut[Y];let xt="ludo-cell";st?xt+=" cell-red-start":ft?xt+=" cell-green-start":nt?xt+=" cell-yellow-start":Wt?xt+=" cell-blue-start":Aa?xt+=" cell-red-stretch":Ia?xt+=" cell-green-stretch":Da?xt+=" cell-yellow-stretch":_a?xt+=" cell-blue-stretch":we&&(xt+=" cell-safe-star");const Ea=Ce[Y]||[];Ht.push(`
            <div class="${xt}" style="grid-row:${d+1};grid-column:${y+1}" data-pos="${Y}">
              ${we?'<span class="cell-star-glyph">⭐</span>':""}
              ${st||ft||nt||Wt?'<span class="cell-arrow-glyph">➔</span>':""}
              ${Ea.map(Dt=>`
                <div class="ludo-token token-${Dt.color} ${Dt.movable?"movable":""}" data-token-id="${Dt.id}" data-color="${Dt.color}" title="${Dt.color.toUpperCase()} Pawn ${Dt.id+1}">
                  <span>${Dt.id+1}</span>
                </div>
              `).join("")}
            </div>
          `)}function ea(d,y=!1){if(y||!d)return`
            <div class="ludo-direct-number-box num-prompt" role="img" aria-label="Dice ready">
              <span class="ludo-direct-num prompt-icon" style="font-size:30px;line-height:1;">🎲</span>
            </div>
          `;const Y=Math.max(1,Math.min(6,Number(d)||1));return`
          <div class="ludo-direct-number-box num-${Y}" role="img" aria-label="Number ${Y}">
            <span class="ludo-direct-num">${Y}</span>
          </div>
        `}function It(d,y,Y,te,we){const st=`${d}-yard`;if(!Y)return`
            <div class="ludo-yard ${st}">
              <div class="yard-box decorative">
                <div class="yard-title">${y} (Inactive)</div>
              </div>
            </div>
          `;const ft=we.filter(nt=>nt.step===56).length;return`
          <div class="ludo-yard ${st} ${H===d?"yard-active-turn":""}">
            <div class="yard-box">
              <div class="yard-title">
                <span>${y}</span>
                ${ft>0?`<span class="yard-home-badge" title="${ft} of 4 pawns reached Home!">👑 ${ft}/4 Home</span>`:""}
                ${te?`<small class="yard-player-lbl">${v(te.name)}${te.isBot?" 🤖":""}</small>`:""}
              </div>
              <div class="yard-slots">
                ${we.map((nt,Wt)=>`
                  <div class="yard-token-slot ${nt.step===56?"slot-home":""}">
                    ${nt.step===-1?`
                      <div class="ludo-token token-${d} ${Fe(d,nt)?"movable":""}" data-token-id="${nt.id}" data-color="${d}" title="${d.toUpperCase()} Pawn ${nt.id+1}">
                        <span>${nt.id+1}</span>
                      </div>
                    `:nt.step===56?`
                      <div class="ludo-token token-reached-home token-${d}" title="${d.toUpperCase()} Pawn ${nt.id+1} Reached Home! 👑">
                        <span class="home-crown-mini">👑</span>
                        <span>${nt.id+1}</span>
                      </div>
                    `:`<span class="slot-empty">${Wt+1}</span>`}
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `}const jt=ge.find(d=>d.color==="red"),Gt=ge.find(d=>d.color==="green"),ta=ge.find(d=>d.color==="yellow"),aa=ge.find(d=>d.color==="blue"),Mt=ge.find(d=>d.color===H)||(H==="red"?jt:Gt),yt=Mt?v(Mt.name):H.toUpperCase(),na={red:"🔴",green:"🟢",yellow:"🟡",blue:"🔵"}[H]||"🔴",mt=!!(ce&&(se||le.lastRoll&&le.lastRollColor===H)),kt=se||(mt?le.lastRoll:null),Pt=m&&!mt&&e.status==="active",I=ze(T).filter(d=>Fe(T,d));return`
        <div class="ludo-arena-layout">
          <div class="ludo-board-grid">
            <!-- 1. Red Base Yard (Top-Left 6x6) -->
            ${It("red","🔴 Red Base",fe.includes("red"),jt,de)}

            <!-- 2. Green Base Yard (Top-Right 6x6) -->
            ${It("green","🟢 Green Base",fe.includes("green"),Gt,Te)}

            <!-- 3. Blue Base Yard (Bottom-Left 6x6) -->
            ${It("blue","🔵 Blue Base",fe.includes("blue"),aa,De)}

            <!-- 4. Yellow Base Yard (Bottom-Right 6x6) -->
            ${It("yellow","🟡 Yellow Base",fe.includes("yellow"),ta,ke)}

            <!-- 5. Center Home Victory Zone (3x3) with celebratory crowned pawns -->
            <div class="ludo-center-home">
              <div class="home-triangle red-tri">
                ${de.filter(d=>d.step===56).map(d=>`<div class="home-tri-pawn red" title="Red Pawn ${d.id+1} Home! 👑">👑${d.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle green-tri">
                ${Te.filter(d=>d.step===56).map(d=>`<div class="home-tri-pawn green" title="Green Pawn ${d.id+1} Home! 👑">👑${d.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle yellow-tri">
                ${ke.filter(d=>d.step===56).map(d=>`<div class="home-tri-pawn yellow" title="Yellow Pawn ${d.id+1} Home! 👑">👑${d.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle blue-tri">
                ${De.filter(d=>d.step===56).map(d=>`<div class="home-tri-pawn blue" title="Blue Pawn ${d.id+1} Home! 👑">👑${d.id+1}</div>`).join("")}
              </div>
              <div class="home-center-core">
                <span class="home-crown">🏆</span>
                <div class="home-finished-tokens">
                  ${[...de.filter(d=>d.step===56).map(d=>({col:"red",id:d.id})),...Te.filter(d=>d.step===56).map(d=>({col:"green",id:d.id})),...ke.filter(d=>d.step===56).map(d=>({col:"yellow",id:d.id})),...De.filter(d=>d.step===56).map(d=>({col:"blue",id:d.id}))].map(d=>`
                    <div class="tok-home-champion ${d.col}" title="${d.col.toUpperCase()} Pawn ${d.id+1} Reached Home! 👑">
                      <span class="champ-crown">👑</span>
                      <span class="champ-num">${d.id+1}</span>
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
                class="ludo-3d-dice ${Pt?"clickable":""} ${mt?"just-rolled":""} border-${H}"
                id="btn-interactive-ludo-dice"
                role="button"
                tabindex="${Pt?"0":"-1"}"
                title="${Pt?"Tap dice to roll!":m?"Choose a pawn to move":mt?`${yt} rolled ${kt}`:`Waiting for ${yt} to roll`}"
                style="${Pt?"cursor:pointer;touch-action:manipulation;":""}"
              >
                ${ea(kt,!mt)}
              </div>
            </div>

            <div class="ludo-console-status-pane">
              <div class="ludo-turn-indicator-bar">
                <span class="ludo-turn-dot ${H}"></span>
                <span class="ludo-turn-player-tag">
                  <strong>${yt}</strong> (${H.toUpperCase()})
                </span>
                ${m?'<span class="badge green" style="font-size:10px;padding:2px 6px;">YOUR TURN</span>':`<span class="badge blue" style="font-size:10px;padding:2px 6px;">OPPONENT'S TURN</span>`}
              </div>

              <div class="ludo-guidance-message ${m&&mt?"highlight":""}">
                ${m&&!mt&&e.status==="active"?"👉 It is your turn! <strong>Click the dice</strong> to roll!":m&&mt&&e.status==="active"?I.length>0?I.length===1?`🎲 Rolled <strong>${kt}</strong>! Auto-advancing single pawn...`:`🎲 Rolled <strong>${kt}</strong>! Tap your <strong>glowing pawn</strong> to move!`:`🎲 Rolled <strong>${kt}</strong>. No legal moves possible — turn passing...`:e.status==="active"?mt?`🎲 ${na} <strong>${yt}</strong> rolled <strong>${kt}</strong>!`:`⏳ Waiting for <strong>${yt}</strong> to roll the dice...`:"🏁 Match Concluded"}
              </div>

              <div class="ludo-last-action-caption">
                ${v(le.lastActionText||"Match live!")}
              </div>
            </div>
          </div>
        </div>
      `}function ye(K,re,xe){const le=o.querySelector("#btn-close-arena");le&&(le.onclick=be);const fe=o.querySelector("#btn-sidebar-leave");fe&&(fe.onclick=be);const ge=o.querySelector("#btn-arena-settings");ge&&(ge.onclick=()=>{_(`🎮 ${e.gameTitle} • Code ${(e._id||"7370").slice(-4).toUpperCase()} • Audio & Visual cues enabled`,"info")});const Le=o.querySelector("#btn-arena-resign");Le&&(Le.onclick=async()=>{if(confirm("Are you sure you want to resign this match?"))try{Le.disabled=!0,await $e(`/bonding/matches/${i}/action`,{action:"resign"}),await ne(),oe()}catch(T){_(T.message||"Resign failed","error"),Le.disabled=!1}});const ze=o.querySelector("#btn-arena-draw");ze&&(ze.onclick=async()=>{try{await $e(`/bonding/matches/${i}/action`,{action:"offer_draw"}),_("Draw offer sent to opponent","info"),await ne(),oe()}catch(T){_(T.message||"Draw offer failed","error")}});const de=o.querySelector("#btn-confirm-accept-draw");de&&(de.onclick=async()=>{try{await $e(`/bonding/matches/${i}/action`,{action:"accept_draw"}),_("Draw agreed!","info"),await ne(),oe()}catch(T){_(T.message,"error")}});const Te=o.querySelector("#btn-confirm-decline-draw");Te&&(Te.onclick=async()=>{try{await $e(`/bonding/matches/${i}/action`,{action:"decline_draw"}),await ne(),oe()}catch(T){_(T.message,"error")}}),[o.querySelector("#btn-arena-delete-match"),o.querySelector("#btn-arena-delete-match-ended")].filter(Boolean).forEach(T=>{T.onclick=async()=>{if(confirm("Are you sure you want to permanently delete this match?"))try{T.disabled=!0,await at(`/bonding/matches/${i}`),_("Match deleted","success"),be(),S==="lounge_games"&&await n()}catch(H){_(H.message||"Failed to delete match","error"),T.disabled=!1}}});const De=o.querySelector("#btn-arena-rematch-action");De&&(De.onclick=async()=>{try{De.disabled=!0,De.textContent="Requesting...";const T=await $e(`/bonding/matches/${i}/action`,{action:"rematch_request"});T.match&&(e=T.match,k=P(T.match),oe(),_("Rematch request sent! Waiting for opponent ⚔️","info"))}catch(T){_(T.message||"Rematch request failed","error"),De.disabled=!1,De.textContent="🔄 Request Rematch"}});const _e=o.querySelector("#btn-arena-accept-rematch");_e&&(_e.onclick=async()=>{try{_e.disabled=!0,_e.textContent="Starting...";const T=await $e(`/bonding/matches/${i}/action`,{action:"rematch_accept"});T.match&&(e=T.match,k=P(T.match),_("Rematch started! Same game is live ⚔️","success"),oe())}catch(T){_(T.message||"Could not accept rematch","error"),_e.disabled=!1}});const Re=o.querySelector("#btn-arena-decline-rematch");if(Re&&(Re.onclick=async()=>{try{await $e(`/bonding/matches/${i}/action`,{action:"rematch_decline"}),_("Rematch declined","info"),be()}catch{be()}}),e.gameType==="dotsboxes"&&K&&e.status==="active"&&o.querySelectorAll(".dots-line.clickable").forEach(T=>{T.onclick=async()=>{const H=T.dataset.type,m=T.dataset.r,ce=T.dataset.c;try{T.style.opacity="0.5";const se=await $e(`/bonding/matches/${i}/move`,{type:H,r:m,c:ce});e=se,k=P(se),oe()}catch(se){T.style.opacity="1",_(se.message||"Failed to draw line","error")}}}),e.gameType==="chess"&&K&&e.status==="active"){const T=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",H=new Sa(T),m=xe.assignedRole==="white"?"w":"b";o.querySelectorAll(".chess-sq").forEach(ce=>{ce.onclick=async()=>{const se=ce.dataset.square;if(s){if(s===se){s=null,u=[],oe();return}if(u.includes(se)){const W=H.get(s);let Se;W&&W.type==="p"&&(se.endsWith("8")||se.endsWith("1"))&&(Se=prompt("Pawn Promotion! Choose: q (Queen), r (Rook), b (Bishop), n (Knight)","q")||"q");try{const ve={from:s,to:se,promotion:Se?Se.toLowerCase():void 0};s=null,u=[],e=await $e(`/bonding/matches/${i}/move`,{move:ve}),oe()}catch(ve){_(ve.message||"Illegal chess move","error"),s=null,u=[],oe()}return}}const je=H.get(se);je&&je.color===m?(s=se,u=H.moves({square:se,verbose:!0}).map(Se=>Se.to),oe()):(s=null,u=[],oe())}})}if(e.gameType==="tictactoe"&&K&&e.status==="active"&&o.querySelectorAll(".ttt-cell.empty").forEach(T=>{T.onclick=async()=>{const H=T.dataset.cellIdx;try{T.style.opacity="0.5",e=await $e(`/bonding/matches/${i}/move`,{cellIndex:Number(H)}),oe()}catch(m){_(m.message||"Invalid move","error")}}}),e.gameType==="ludo"&&e.status==="active"){const T=e.gameState||{},H=!!T.rolled,m=T.turnColor||e.turn||"red",ce=!!(H&&(T.dice||T.lastRoll&&T.lastRollColor===m)),se=t?._id||t?.id,je=T.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],W=se&&e.player1.userId.toString()===se.toString(),ve=(je.find(Ce=>Ce.userId&&Ce.userId.toString()===se?.toString())||(W?je[0]:je[1]))?.color||(W?"red":"green"),Me=ve===m&&e.status==="active",bt=je.find(Ce=>Ce.color===m)||(m==="red"?e.player1:e.player2),Ee=v(bt?.name||(m==="red"?"Player 1":"Player 2")),Fe=o.querySelector("#btn-interactive-ludo-dice");if(Fe){const Ce=async J=>{if(J&&(J.preventDefault(),J.stopPropagation()),!Me){_(`${Ee}'s turn right now`,"info");return}if(ce){_("Dice already rolled! Tap your glowing pawn to move.","info");return}if(e.status!=="active"){_("Match has ended","info");return}if(G||Fe.dataset.rolling==="true")return;G=!0,j=Date.now(),Fe.dataset.rolling="true",Fe.classList.add("rolling");let He=0;const Pe=setInterval(()=>{He++;const Qe=Math.floor(Math.random()*6)+1;Fe.innerHTML=renderNumberDisplay(Qe),He>=4&&clearInterval(Pe)},50);try{const Qe=await $e(`/bonding/matches/${i}/move`,{action:"roll"});clearInterval(Pe),e=Qe,k=P(Qe),oe()}catch(Qe){clearInterval(Pe),_(Qe.message||"Failed to roll dice","error"),Fe&&(delete Fe.dataset.rolling,Fe.classList.remove("rolling"))}finally{G=!1}};Fe.onclick=Ce,Fe.onkeydown=J=>{(J.key==="Enter"||J.key===" ")&&(J.preventDefault(),Ce(J))}}if(Me&&ce){const J=(T.tokens||{})[ve]||[],He=T.dice||T.lastRoll||0,Pe=J.filter(Qe=>Qe.step===-1&&He===6||Qe.step>=0&&Qe.step+He<=56);if(Pe.length===1&&!U){U=!0;const Qe=Pe[0];g&&clearTimeout(g),g=setTimeout(async()=>{try{const ht=await $e(`/bonding/matches/${i}/move`,{action:"move",tokenId:Number(Qe.id)});e=ht,k=P(ht),U=!1,oe()}catch(ht){U=!1,_(ht.message||"Auto-move failed","error")}},400)}}Me&&H&&o.querySelectorAll(".ludo-token.movable").forEach(Ce=>{Ce.onclick=async J=>{J.stopPropagation();const He=Ce.dataset.tokenId;try{Ce.style.opacity="0.5";const Pe=await $e(`/bonding/matches/${i}/move`,{action:"move",tokenId:Number(He)});e=Pe,k=P(Pe),oe()}catch(Pe){_(Pe.message||"Invalid token move","error"),Ce.style.opacity="1"}}})}}oe()}function L(){if(!p||p.type==="direct")return;const i=r.querySelector("#bonding-modals-root"),o=j=>j==="employee"||j==="admin"||j==="superadmin",e=p.members||[],s=new Set(e.map(j=>j.userId?.toString())),u=E.filter(j=>o(j.role)&&!s.has(j._id.toString()));i.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>👥 Group Members · ${v(p.name)}</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>

          <div class="bonding-modal-body">
            <!-- Add New Member Section -->
            <div class="bonding-form-section">
              <label class="bonding-form-label">Add Colleague to this Group (Employees & Admins only):</label>
              <div class="bonding-add-member-row">
                <select id="sel-add-colleague" class="bonding-select">
                  <option value="">Select an employee or admin to add...</option>
                  ${u.map(j=>`
                    <option value="${j._id}">${v(j.name)} (${v(j.role==="superadmin"?"Superadmin":j.role==="admin"?"Admin":"Employee")})</option>
                  `).join("")}
                </select>
                <button class="bonding-btn-primary" id="btn-submit-add-member" ${u.length===0?"disabled":""}>
                  Add to Group
                </button>
              </div>
              ${u.length===0?'<div class="bonding-hint-text">All active employees and administrators are already members of this group!</div>':""}
            </div>

            <!-- Current Members List -->
            <div class="bonding-form-section" style="margin-top: 20px;">
              <label class="bonding-form-label">Current Members (${e.length}):</label>
              <div class="bonding-members-list">
                ${e.map(j=>{const P=t?._id||t?.id,ne=P&&j.userId&&j.userId.toString()===P.toString(),be=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(P),oe=c==="superadmin"||t?.role==="superadmin",ie=be||oe;return`
                    <div class="bonding-member-item">
                      <div class="bonding-member-left">
                        <div class="bonding-member-avatar">${(j.name||"U").slice(0,1).toUpperCase()}</div>
                        <div class="bonding-member-info">
                          <span class="bonding-member-name">${v(j.name)} ${ne?'<span class="you-badge">(You)</span>':""}</span>
                          <span class="bonding-member-role">${v(j.role||"Member")}</span>
                        </div>
                      </div>
                      <div class="bonding-member-actions">
                        ${ne?`
                          <button class="bonding-btn-danger btn-leave-group-action" data-user-id="${j.userId}">
                            🚪 Leave Group
                          </button>
                        `:ie?`
                          <button class="bonding-btn-danger btn-remove-member" data-user-id="${j.userId}" data-name="${v(j.name)}">
                            Remove
                          </button>
                        `:""}
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>

            ${(()=>{const j=t?._id||t?.id,P=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(j),ne=c==="superadmin"||t?.role==="superadmin";return P||ne?`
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
    `,i.querySelector(".bonding-modal-close").onclick=()=>{i.innerHTML=""};const k=i.querySelector("#btn-modal-delete-group");k&&(k.onclick=()=>{i.innerHTML="",w()});const g=i.querySelector("#btn-modal-leave-group");g&&(g.onclick=()=>{i.innerHTML="",N()}),i.querySelectorAll(".btn-leave-group-action").forEach(j=>{j.onclick=()=>{i.innerHTML="",N()}});const U=i.querySelector("#btn-submit-add-member");U&&(U.onclick=async()=>{const P=i.querySelector("#sel-add-colleague").value;if(!P){_("Please select a colleague to add","warning");return}try{U.disabled=!0,U.textContent="Adding...";const ne=await Jt(`/bonding/channels/${p._id}/members`,{action:"add",userIds:[P]});_("Colleague added to group! 🎉","success"),p=ne.channel,i.innerHTML="",await Ue(p._id),qe()}catch(ne){_(ne.message||"Failed to add member","error"),U.disabled=!1,U.textContent="Add to Group"}}),i.querySelectorAll(".btn-remove-member").forEach(j=>{j.onclick=async()=>{const P=j.dataset.userId,ne=j.dataset.name;if(confirm(`Are you sure you want to remove ${ne} from this group?`))try{j.disabled=!0;const be=await Jt(`/bonding/channels/${p._id}/members`,{action:"remove",userId:P});_(`${ne} removed from group`,"info"),p=be.channel,i.innerHTML="",await Ue(p._id),qe()}catch(be){_(be.message||"Failed to remove member","error"),j.disabled=!1}}})}async function N(){if(!p||p.type==="direct")return;const i=p.name;if(confirm(`Are you sure you want to leave the group "${i}"?`))try{await $e(`/bonding/channels/${p._id}/leave`,{}),_(`You left "${i}"`,"info"),f=await Oe("/bonding/channels").catch(()=>[]),p=f.find(e=>e.type==="group")||f[0]||null,Je(),qe(),p&&await Ue(p._id)}catch(e){_(e.message||"Failed to leave group","error")}}async function w(){if(!p||p.type==="direct")return;const i=p.name;if(confirm(`Are you sure you want to delete the group "${i}"?

All messages in this lounge will be deleted.`))try{await at(`/bonding/channels/${p._id}`),_(`Group "${i}" deleted successfully`,"success"),f=await Oe("/bonding/channels").catch(()=>[]),p=f.find(e=>e.type==="group")||f[0]||null,Je(),qe(),p&&await Ue(p._id)}catch(e){_(e.message||"Failed to delete group","error")}}function z(){const i=r.querySelector("#bonding-modals-root"),o=u=>u==="employee"||u==="admin"||u==="superadmin",e=E.filter(u=>!u.isSelf&&o(u.role));i.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>💬 Start a Personal Direct Chat</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>
          <div class="bonding-modal-body">
            <p class="bonding-hint-text">Choose any employee or administrator to start a 1-on-1 private conversation.</p>
            <div class="bonding-user-pick-list">
              ${e.map(u=>`
                <div class="bonding-user-pick-item" data-user-id="${u._id}" data-name="${v(u.name)}">
                  <div class="bonding-member-avatar">${u.name.slice(0,1).toUpperCase()}</div>
                  <div class="bonding-user-pick-info">
                    <span class="user-pick-name">${v(u.name)}</span>
                    <span class="user-pick-role">${v(u.role==="superadmin"?"Superadmin":u.role==="admin"?"Admin":"Employee")} · ${v(u.email||"")}</span>
                  </div>
                  <button class="bonding-btn-primary">Chat Now</button>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `,i.querySelector(".bonding-modal-close").onclick=()=>{i.innerHTML=""},i.querySelectorAll(".bonding-user-pick-item").forEach(u=>{u.onclick=async()=>{const k=u.dataset.userId;try{const g=await $e("/bonding/channels",{type:"direct",targetUserId:k});i.innerHTML="",f=await Oe("/bonding/channels"),p=f.find(U=>U._id===g._id)||g,Je(),qe(),await Ue(p._id)}catch(g){_(g.message||"Failed to open personal chat","error")}}})}function R(){const i=r.querySelector("#bonding-modals-root"),o=g=>g==="employee"||g==="admin"||g==="superadmin",e=E.filter(g=>!g.isSelf&&o(g.role));i.innerHTML=`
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
                ${e.map(g=>`
                  <label class="bonding-check-label">
                    <input type="checkbox" class="new-group-member-chk" value="${g._id}" />
                    <span>${v(g.name)} (${v(g.role==="superadmin"?"Superadmin":g.role==="admin"?"Admin":"Employee")})</span>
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
    `,i.querySelector(".bonding-modal-close").onclick=()=>{i.innerHTML=""},i.querySelector("#btn-cancel-create-grp").onclick=()=>{i.innerHTML=""};let s="👥";const u=i.querySelectorAll(".avatar-opt");u.forEach(g=>{g.onclick=()=>{u.forEach(U=>U.classList.remove("active")),g.classList.add("active"),s=g.textContent.trim()}});const k=i.querySelector("#btn-confirm-create-grp");k.onclick=async()=>{const g=i.querySelector("#new-group-name"),U=i.querySelector("#new-group-desc"),G=g.value.trim();if(!G){_("Please enter a group name","warning"),g.focus();return}const j=i.querySelectorAll(".new-group-member-chk:checked"),P=Array.from(j).map(ne=>ne.value);try{k.disabled=!0,k.textContent="Creating...";const ne=await $e("/bonding/channels",{type:"group",name:G,description:U.value.trim(),avatar:s,memberIds:P});_(`Group "${G}" created! 🎉`,"success"),i.innerHTML="",f=await Oe("/bonding/channels"),p=f.find(be=>be._id===ne._id)||ne,Je(),qe(),await Ue(p._id)}catch(ne){_(ne.message||"Failed to create group","error"),k.disabled=!1,k.textContent="Create Group 🎉"}}}function b(i,o){const e=document.querySelector(".bonding-chat-emoji-palette");if(e){e.remove();return}const s=[{name:"Smileys & Faces",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","😊","😇","🙂","😉","😍","🥰","😘","😋","😎","🤔","🤨","😐","😴","🤯","🥳","🥺"]},{name:"Hands & People",icon:"👍",emojis:["👍","👎","👏","🙌","👐","🤝","✌️","🤞","🤟","🤘","🤙","👈","👉","👆","👇","💪","🫡","🙏","🙋","🙆"]},{name:"Celebration & Work",icon:"🎉",emojis:["🎉","🎊","🔥","✨","💯","🚀","🎯","🏆","🥇","⭐","🌟","💡","📌","💼","📊","📈","⏱️","⏳","✅","❌","⚡"]},{name:"Break & Fun",icon:"☕",emojis:["☕","🍵","🍕","🍔","🍟","🎂","🍰","🍩","🍿","🍺","🍻","🎮","🎲","🎯","🧩","🎵","🏖️","⚽","❤️","💖","💙"]}];let u=0;const k=document.createElement("div");k.className="bonding-chat-emoji-palette";function g(){const j=s[u];k.innerHTML=`
        <div class="emoji-palette-tabs">
          ${s.map((P,ne)=>`
            <button class="emoji-tab-btn ${ne===u?"active":""}" data-cat-idx="${ne}" title="${P.name}">
              ${P.icon}
            </button>
          `).join("")}
        </div>
        <div class="emoji-palette-header">
          <span>${j.name}</span>
          <button class="emoji-palette-close" type="button">&times;</button>
        </div>
        <div class="emoji-palette-grid">
          ${j.emojis.map(P=>`
            <button class="chat-emoji-cell" data-e="${P}" type="button">${P}</button>
          `).join("")}
        </div>
      `,k.querySelectorAll(".emoji-tab-btn").forEach(P=>{P.onclick=ne=>{ne.stopPropagation(),u=Number(P.dataset.catIdx),g()}}),k.querySelector(".emoji-palette-close").onclick=P=>{P.stopPropagation(),k.remove()},k.querySelectorAll(".chat-emoji-cell").forEach(P=>{P.onclick=ne=>{ne.stopPropagation(),o(P.dataset.e),k.remove()}})}g();const U=i.getBoundingClientRect();k.style.position="fixed",k.style.bottom=`${window.innerHeight-U.top+8}px`,k.style.left=`${Math.max(12,Math.min(window.innerWidth-300,U.left-40))}px`,document.body.appendChild(k);const G=j=>{!k.contains(j.target)&&j.target!==i&&!i.contains(j.target)&&(k.remove(),document.removeEventListener("click",G))};setTimeout(()=>document.addEventListener("click",G),10)}function M(i,o){const e=document.querySelector(".bonding-emoji-popup");e&&e.remove();const s=["👍","❤️","🔥","😂","🎉","👏","🎯","✨","🙌","💯","🚀","💡"],u=document.createElement("div");u.className="bonding-emoji-popup",u.innerHTML=s.map(U=>`<button class="emoji-opt-btn" data-e="${U}">${U}</button>`).join("");const k=i.getBoundingClientRect();u.style.top=`${k.bottom+window.scrollY+6}px`,u.style.left=`${k.left+window.scrollX}px`,document.body.appendChild(u),u.querySelectorAll(".emoji-opt-btn").forEach(U=>{U.onclick=G=>{G.stopPropagation(),o(U.dataset.e),u.remove()}});const g=U=>{u.contains(U.target)||(u.remove(),document.removeEventListener("click",g))};setTimeout(()=>document.addEventListener("click",g),10)}function A(i){if(!i)return"";try{return new Date(i).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch{return""}}}function pn(){const r=document.getElementById("ci360-bonding-styles");r&&r.remove();const a=document.createElement("style");a.id="ci360-bonding-styles",a.textContent=`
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

    `,document.head.appendChild(a)}function $a(r){if(!r)return"";const a=v(r),t=/(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;return a.replace(t,c=>`<a href="${c}" target="_blank" rel="noopener noreferrer" class="ci-360-inline-link">${c} ↗</a>`)}const ga=[{key:"To Do",label:"To Do",badgeClass:"todo"},{key:"Content",label:"Content",badgeClass:"content"},{key:"Design",label:"Design",badgeClass:"design"},{key:"Under Review",label:"Under Review",badgeClass:"review"},{key:"Ready to Leave",label:"Ready to Leave",badgeClass:"ready"}],Tt=[{key:"Task",label:"Task",icon:"📝",slug:"task"},{key:"Bug",label:"Bug",icon:"🐛",slug:"bug"},{key:"Feature",label:"Feature",icon:"✨",slug:"feature"},{key:"Internal",label:"Internal",icon:"🏢",slug:"internal"},{key:"Infrastructure",label:"Infrastructure",icon:"⚙️",slug:"infrastructure"},{key:"Client Request",label:"Client Request",icon:"💼",slug:"client-request"},{key:"General",label:"General",icon:"📌",slug:"general"}],Rt=[{key:"Critical",label:"Critical",icon:"🔴 ⬆⬆",color:"#ef4444"},{key:"High",label:"High",icon:"🟠 ⬆",color:"#f97316"},{key:"Medium",label:"Medium",icon:"🟡 〓",color:"#eab308"},{key:"Low",label:"Low",icon:"🟢 ⬇",color:"#22c55e"}];async function mn(r,a={}){const{userRole:t="employee",currentUser:c=null,initialTicketId:S=null}=a,f=t==="superadmin"||t==="admin";if(t==="client"||c&&c.role==="client"){r.innerHTML=`
      <div style="padding:40px;text-align:center;color:#ef4444;font-size:16px;font-weight:700;">
        ⛔ Access Denied: Support Tickets are internal to company staff only.
      </div>
    `;return}let p=[],E={},l=[],Q=[],B={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:a.initialJobId||"all",myIssuesOnly:!1},O=null,V="comments",X=!1;r.innerHTML=`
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
  `,await Promise.all([it(),Ye(),dt(),Ct()]),ct(),pt(),Ue(),qe(),S&&gt(S);const ae=setInterval(()=>{if(!document.contains(r)){clearInterval(ae);return}!(r.querySelector(".dragging")||r.querySelector("input:focus")||r.querySelector("textarea:focus"))&&!O&&he()},12e3),Ie=()=>{document.contains(r)&&!O&&he()};window.addEventListener("focus",Ie);async function Ye(){try{const x=new URLSearchParams;B.search&&x.set("search",B.search),B.priority!=="all"&&x.set("priority",B.priority),B.category!=="all"&&x.set("category",B.category),B.assigneeId!=="all"&&x.set("assigneeId",B.assigneeId),B.jobId&&B.jobId!=="all"&&x.set("jobId",B.jobId),B.reporterId&&B.reporterId!=="all"&&x.set("reporterId",B.reporterId),B.scope==="created"&&x.set("reporterId",c?._id||c?.id),B.scope==="assigned"&&x.set("assigneeId",c?._id||c?.id),B.myIssuesOnly&&x.set("myIssuesOnly","true");const F=await Oe("/tickets?"+x.toString());p=Array.isArray(F)?F:[]}catch(x){_(x.message||"Failed to load tickets",!0),p=[]}}async function it(){try{E=await Oe("/tickets/stats")}catch(x){console.warn("Could not fetch ticket stats:",x)}}async function dt(){try{let x;try{x=await Oe("/tickets/staff")}catch{x=await Oe("/users")}l=(x||[]).filter(F=>F.active!==!1&&F.role!=="client")}catch(x){console.warn("Could not fetch employees:",x),l=[]}}async function Ct(){try{const x=await Oe("/jobs?limit=250");Q=Array.isArray(x)?x:x?.jobs||[]}catch(x){console.warn("Could not fetch jobs:",x)}}function ct(){const x=r.querySelector("#ci-360-stats-root");x&&(x.innerHTML=`
      <div class="ci-360-stat-card ${B.status==="all"&&!B.myIssuesOnly?"active":""}" data-stat-filter="all">
        <span class="ci-360-stat-val">${E.total||0}</span>
        <span class="ci-360-stat-lbl">Total Tickets</span>
      </div>
      <div class="ci-360-stat-card ${B.status==="To Do"?"active":""}" data-stat-filter="To Do">
        <span class="ci-360-stat-val">${E.toDo||0}</span>
        <span class="ci-360-stat-lbl">To Do</span>
      </div>
      <div class="ci-360-stat-card content ${B.status==="Content"?"active":""}" data-stat-filter="Content">
        <span class="ci-360-stat-val">${E.content??(E.inProgress||0)}</span>
        <span class="ci-360-stat-lbl">Content</span>
      </div>
      <div class="ci-360-stat-card design ${B.status==="Design"?"active":""}" data-stat-filter="Design">
        <span class="ci-360-stat-val">${E.design||0}</span>
        <span class="ci-360-stat-lbl">Design</span>
      </div>
      <div class="ci-360-stat-card review ${B.status==="Under Review"?"active":""}" data-stat-filter="Under Review">
        <span class="ci-360-stat-val">${E.underReview||0}</span>
        <span class="ci-360-stat-lbl">Under Review</span>
      </div>
      <div class="ci-360-stat-card ready ${B.status==="Ready to Leave"?"active":""}" data-stat-filter="Ready to Leave">
        <span class="ci-360-stat-val">${E.readyToLeave??(E.resolved||E.closed||0)}</span>
        <span class="ci-360-stat-lbl">Ready to Leave</span>
      </div>
      <div class="ci-360-stat-card critical" data-stat-filter="critical">
        <span class="ci-360-stat-val">${E.critical||0}</span>
        <span class="ci-360-stat-lbl">Critical 🔴</span>
      </div>
      <div class="ci-360-stat-card overdue" data-stat-filter="overdue">
        <span class="ci-360-stat-val">${E.overdue||0}</span>
        <span class="ci-360-stat-lbl">Overdue ⚠️</span>
      </div>
    `,x.querySelectorAll(".ci-360-stat-card").forEach(F=>{F.onclick=async()=>{const Z=F.dataset.statFilter;Z==="all"?(B.status="all",B.priority="all"):Z==="critical"?(B.priority="Critical",B.status="all"):(B.status=Z,B.priority="all"),await he()}}))}function Ue(){const x=r.querySelector("#ci-360-filter-assignee");x&&(x.innerHTML=`
        <option value="all">Assignee: All</option>
        <option value="unassigned">Unassigned</option>
        ${l.map(Z=>`
          <option value="${Z._id}" ${B.assigneeId===Z._id.toString()?"selected":""}>
            ${v(Z.name)} (${v(Z.role)})
          </option>
        `).join("")}
      `);const F=r.querySelector("#ci-360-filter-job");F&&(F.innerHTML=`
        <option value="all">Linked Job: All</option>
        ${Q.map(Z=>`
          <option value="${Z._id}" ${B.jobId===Z._id.toString()?"selected":""}>
            📁 ${v(Z.title||"Untitled Job")}
          </option>
        `).join("")}
      `)}function pt(){const x=r.querySelector("#ci-360-board-columns-root");if(!x)return;const F={};ga.forEach(Z=>{F[Z.key]=[]}),p.forEach(Z=>{let n=Z.status||"To Do";n==="In Progress"?n="Content":n==="Resolved"?n="Under Review":n==="Closed"&&(n="Ready to Leave"),F[n]||(F[n]=[]),F[n].push(Z)}),x.innerHTML=ga.map(Z=>{const n=F[Z.key]||[];return`
        <div class="ci-360-board-column" data-status="${Z.key}">
          <div class="ci-360-column-header">
            <div class="ci-360-col-title-wrap">
              <span class="ci-360-col-title">${v(Z.label)}</span>
              <span class="ci-360-col-badge">${n.length}</span>
            </div>
          </div>
          <div class="ci-360-cards-list" data-column-status="${Z.key}">
            ${n.length===0?`
              <div style="padding:18px 6px;text-align:center;color:#475569;font-size:11px;font-style:italic;">
                No tickets
              </div>
            `:n.map(h=>At(h)).join("")}
          </div>
        </div>
      `}).join(""),Je(),vt()}function At(x){const F=Tt.find(R=>R.key===x.category)||Tt[0],Z=Rt.find(R=>R.key===x.priority)||Rt[2],n=x.dueDate&&new Date(x.dueDate)<new Date&&x.status!=="Ready to Leave"&&x.status!=="Closed",h=(x.subtasks||[]).filter(R=>R.completed).length,$=(x.subtasks||[]).length,C=Array.isArray(x.assignees)&&x.assignees.length>0?x.assignees:x.assignee&&x.assignee.userId?[x.assignee]:[],D=c?._id||c?.id,L=x.reporter&&x.reporter.userId&&String(x.reporter.userId)===String(D)||x.userId&&String(x.userId)===String(D),N=t==="superadmin"||c?.role==="superadmin",w=L||N;let z="";if(C.length===0)z='<div class="ci-360-avatar unassigned" title="Unassigned">?</div>';else{const R=C.slice(0,3),b=C.length-3;z=`
        <div class="ci-360-avatar-group">
          ${R.map(M=>`
            <div class="ci-360-avatar" title="Assignee: ${v(M.name||"Member")} (${v(M.role||"")})">
              ${(M.avatar||M.name?.slice(0,1)||"U").toUpperCase()}
            </div>
          `).join("")}
          ${b>0?`
            <div class="ci-360-avatar extra-count" title="${b} more assignees: ${v(C.slice(3).map(M=>M.name).join(", "))}">
              +${b}
            </div>
          `:""}
        </div>
      `}return`
      <div class="ci-360-card" draggable="true" data-ticket-id="${x._id}">
        <div class="ci-360-card-top">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="ci-360-category-pill ${F.slug}">
              ${F.icon} ${F.label}
            </span>
            ${L?`
              <span class="ci-360-reporter-tag" title="You created this ticket">
                ✍️ By You
              </span>
            `:""}
            ${x.dueDate?`
              <span class="ci-360-due-pill ${n?"overdue":""}" title="Due Date">
                ${n?"⚠️ ":"📅 "}
                ${new Date(x.dueDate).toISOString().slice(0,10)}
              </span>
            `:""}
          </div>
          ${w?`
            <button type="button" class="ci-360-card-quick-del btn-delete-card-ticket" data-ticket-id="${x._id}" data-ticket-num="${v(x.ticketId)}" title="Delete Ticket (${N?"Superadmin":"Creator"})">
              🗑️
            </button>
          `:""}
        </div>

        <div class="ci-360-card-title" title="${v(x.title)}">
          ${v(x.title)}
        </div>

        ${x.jobTitle||x.jobId&&x.jobId.title?`
          <div class="ci-360-card-job-link" title="Linked Internal Job: ${v(x.jobTitle||x.jobId.title)}">
            📁 ${v(x.jobTitle||x.jobId.title)}
          </div>
        `:""}

        ${x.linkUrl||x.links&&x.links.length>0?`
          <div style="margin: 4px 0 2px 0;">
            <a href="${v(x.linkUrl||x.links[0]?.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-card-link-badge" onclick="event.stopPropagation();" title="Open URL: ${v(x.linkUrl||x.links[0]?.url)}">
              🔗 ${x.links&&x.links[0]?.title?v(x.links[0].title):"External Link"} ↗
            </a>
          </div>
        `:""}

        <div class="ci-360-card-bottom">
          <div class="ci-360-card-id-row">
            <span class="ci-360-pri-icon" title="Priority: ${Z.label}">${Z.icon}</span>
            <span class="ci-360-ticket-id">${v(x.ticketId)}</span>
          </div>

          <div class="ci-360-card-assignee-row">
            ${$>0?`
              <span class="ci-360-subtask-badge" title="${h} of ${$} subtasks completed">
                ☑ ${h}/${$}
              </span>
            `:""}
            ${z}
          </div>
        </div>
      </div>
    `}function Je(){const x=r.querySelectorAll(".ci-360-card"),F=r.querySelectorAll(".ci-360-board-column");x.forEach(Z=>{Z.ondragstart=n=>{n.dataTransfer.setData("text/plain",Z.dataset.ticketId),Z.classList.add("dragging")},Z.ondragend=()=>{Z.classList.remove("dragging")}}),F.forEach(Z=>{Z.ondragover=n=>{n.preventDefault(),Z.classList.add("drag-over")},Z.ondragleave=()=>{Z.classList.remove("drag-over")},Z.ondrop=async n=>{n.preventDefault(),Z.classList.remove("drag-over");const h=n.dataTransfer.getData("text/plain"),$=Z.dataset.status;if(!h||!$)return;const C=p.find(w=>w._id.toString()===h);if(!C||C.status===$)return;const D=C.status,L=C.assignees?[...C.assignees]:[],N=C.assignee?{...C.assignee}:null;if(C.status=$,$==="Under Review"){const w={name:"John",role:"Staff",email:"john@ci360.local",avatar:"J"};C.assignee=w,C.assignees=[w]}pt();try{const w=await tt(`/tickets/${h}/status`,{status:$}),z=$==="Under Review"?`Moved ${w.ticketId} to Under Review (Default assigned to John)`:`Moved ${w.ticketId} to ${$}`;_(z,!1),await he()}catch(w){_(w.message||"Status update failed",!0),C.status=D,C.assignees=L,C.assignee=N,await he()}}})}function vt(){r.querySelectorAll(".btn-delete-card-ticket").forEach(x=>{x.onclick=async F=>{F.stopPropagation(),F.preventDefault();const Z=x.dataset.ticketId,n=x.dataset.ticketNum||"ticket";if(confirm(`Are you sure you want to permanently delete ticket ${n}?`)){x.disabled=!0;try{await at(`/tickets/${Z}`),_(`Ticket ${n} deleted`,!1),await he()}catch(h){_(h.message||"Failed to delete ticket",!0),x.disabled=!1}}}}),r.querySelectorAll(".ci-360-card").forEach(x=>{x.onclick=F=>{if(F.target.tagName==="A"||F.target.closest(".btn-delete-card-ticket"))return;const Z=x.dataset.ticketId;gt(Z)}})}function qe(){const x=r.querySelector("#btn-ci-360-refresh");x&&(x.onclick=async()=>{await he(),_("Board updated",!1)});const F=r.querySelector("#btn-ci-360-create-ticket");F&&(F.onclick=()=>{ut()});const Z=r.querySelector("#ci-360-search-input");let n=null;Z&&(Z.oninput=M=>{clearTimeout(n),n=setTimeout(async()=>{B.search=M.target.value.trim(),Be(),await he()},300)});const h=r.querySelector("#ci-360-filter-priority");h&&(h.onchange=async M=>{B.priority=M.target.value,Be(),await he()});const $=r.querySelector("#ci-360-filter-category");$&&($.onchange=async M=>{B.category=M.target.value,Be(),await he()});const C=r.querySelector("#ci-360-filter-job");C&&(C.onchange=async M=>{B.jobId=M.target.value,Be(),await he()});const D=r.querySelector("#ci-360-filter-assignee");D&&(D.onchange=async M=>{B.assigneeId=M.target.value,Be(),await he()});const L=r.querySelector("#ci-360-pill-my-issues");L&&(L.onclick=async()=>{B.myIssuesOnly=!B.myIssuesOnly,L.classList.toggle("active",B.myIssuesOnly),Be(),await he()});const N=r.querySelector("#ci-360-pill-scope-all"),w=r.querySelector("#ci-360-pill-scope-assigned"),z=r.querySelector("#ci-360-pill-scope-created"),R=async M=>{B.scope=M,N&&N.classList.toggle("active",M==="all"),w&&w.classList.toggle("active",M==="assigned"),z&&z.classList.toggle("active",M==="created"),Be(),await he()};N&&(N.onclick=()=>R("all")),w&&(w.onclick=()=>R("assigned")),z&&(z.onclick=()=>R("created"));const b=r.querySelector("#ci-360-clear-filters");b&&(b.onclick=async()=>{B={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:"all",myIssuesOnly:!1},Z&&(Z.value=""),h&&(h.value="all"),$&&($.value="all");const M=r.querySelector("#ci-360-filter-job");M&&(M.value="all"),D&&(D.value="all"),L&&L.classList.remove("active"),N&&N.classList.add("active"),w&&w.classList.remove("active"),z&&z.classList.remove("active"),Be(),await he()})}function Be(){const x=r.querySelector("#ci-360-clear-filters");if(!x)return;const F=B.search||B.priority!=="all"||B.category!=="all"||B.jobId&&B.jobId!=="all"||B.assigneeId!=="all"||B.myIssuesOnly||B.scope&&B.scope!=="all";x.style.display=F?"inline":"none"}async function he(){await Ye(),pt()}async function gt(x){const F=r.querySelector("#ci-360-modals-root");if(F){F.innerHTML=`
      <div class="ci-360-modal-backdrop">
        <div class="ci-360-modal-card" style="align-items:center;justify-content:center;">
          <div style="color:#94a3b8;font-size:15px;font-weight:600;">Loading Issue Details...</div>
        </div>
      </div>
    `;try{O=await Oe(`/tickets/${x}`)}catch(Z){_(Z.message||"Could not load ticket",!0),F.innerHTML="";return}Ae()}}function Ae(){const x=r.querySelector("#ci-360-modals-root");if(!x||!O)return;const F=O,Z=Tt.find(e=>e.key===F.category)||Tt[0];Rt.find(e=>e.key===F.priority)||Rt[2];const n=F.subtasks||[],h=n.filter(e=>e.completed).length,$=n.length>0?Math.round(h/n.length*100):0,C=F.attachments||[],D=F.comments||[],L=(F.history||[]).slice().reverse(),N=F.workLogs||[],w=F.linkedTickets||[],z=c?._id||c?.id,R=F.reporter&&F.reporter.userId&&String(F.reporter.userId)===String(z)||F.userId&&String(F.userId)===String(z),b=t==="superadmin"||c?.role==="superadmin",M=R||b,A=Array.isArray(F.assignees)&&F.assignees.length>0?F.assignees:F.assignee&&F.assignee.userId?[F.assignee]:[];A.some(e=>e&&e.userId&&String(e.userId)===String(z));const i=F.jobId?._id?F.jobId._id.toString():F.jobId?F.jobId.toString():"",o=F.jobTitle||F.jobId&&F.jobId.title||"";x.innerHTML=`
      <div class="ci-360-modal-backdrop" id="ci-360-detail-backdrop">
        <div class="ci-360-modal-card">
          <!-- Top Bar -->
          <div class="ci-360-modal-header">
            <div class="ci-360-modal-title-row">
              <span class="ci-360-category-pill ${Z.slug}">${Z.icon} ${Z.label}</span>
              <span class="ci-360-ticket-id" style="font-size:13px;color:#38bdf8;">${v(F.ticketId)}</span>
            </div>
            <button class="ci-360-modal-close" id="btn-close-ci-360-modal" title="Close (Esc)">&times;</button>
          </div>

          <!-- 2-Column Body -->
          <div class="ci-360-detail-body">
            <!-- Left Main Column (68%) -->
            <div class="ci-360-detail-main">
              <!-- Issue Title Header -->
              <div class="ci-360-issue-header-wrap">
                <input type="text" class="ci-360-editable-title" id="inp-detail-title" value="${v(F.title)}" title="Click to edit title" />
              </div>

              <!-- Description Section -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>Description</span>
                  <button type="button" class="ci-360-tool-btn" id="btn-toggle-desc-edit">
                    ${X?"Cancel":"✏️ Edit"}
                  </button>
                </div>

                ${X?`
                  <div class="ci-360-editor-toolbar">
                    <button type="button" class="ci-360-tool-btn" data-fmt="bold"><strong>B</strong></button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="italic"><em>I</em></button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="bullet">• List</button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="code">&lt;/&gt;</button>
                  </div>
                  <textarea id="inp-detail-desc" class="ci-360-desc-editor" rows="6">${v(F.description||"")}</textarea>
                  <div style="display:flex;gap:8px;margin-top:6px;">
                    <button class="btn-ci-360-primary" id="btn-save-desc">Save Description</button>
                    <button class="btn-ci-360-secondary" id="btn-cancel-desc">Cancel</button>
                  </div>
                `:`
                  <div class="ci-360-desc-wrap" id="view-detail-desc">
                    ${F.description?$a(F.description):'<span style="color:#64748b;font-style:italic;">No description provided. Click "Edit" to add details.</span>'}
                  </div>
                `}
              </div>

              <!-- Reference & External URLs (Figma, Loom, Live App, Docs) -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>🔗 Reference &amp; External Links (${(F.links||[]).length+(F.linkUrl&&!(F.links||[]).some(e=>e.url===F.linkUrl)?1:0)})</span>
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

                ${F.links&&F.links.length>0||F.linkUrl?`
                  <div class="ci-360-links-list" style="display:flex;flex-direction:column;gap:8px;">
                    ${F.linkUrl&&!(F.links||[]).some(e=>e.url===F.linkUrl)?`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${v(F.linkUrl)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${v(F.linkUrl)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">Primary Reference Link</div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${v(F.linkUrl)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${v(F.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                        </div>
                      </div>
                    `:""}
                    ${(F.links||[]).map(e=>`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${v(e.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${v(e.title||e.url)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">
                              ${e.title?`<span style="word-break:break-all;">${v(e.url)}</span> · `:""}Added by ${v(e.addedBy||"Staff")}
                            </div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${v(e.url)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${v(e.url)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                          <button type="button" class="ci-360-att-del btn-del-link" data-link-id="${e.id}" title="Remove Link">&times;</button>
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
                  <span>Attachments (${C.length})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-trigger-detail-upload" style="font-size:11px;padding:4px 9px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
                    <span>📎 Upload Any File / Video (Up to 1GB)</span>
                  </button>
                  <input type="file" id="inp-detail-att-upload" multiple style="display:none;" />
                </div>

                <div id="detail-att-upload-progress" style="display:none;margin-top:8px;"></div>

                ${C.length===0?`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No attachments yet. Upload MP4 videos (up to 1GB), screen recordings, screenshots, or logs.</div>
                `:`
                  <div class="ci-360-attachments-grid">
                    ${C.map(e=>{const s=e.type&&e.type.includes("video")||e.name&&e.name.match(/\.(mp4|mov|webm|avi|mkv)$/i)||e.url&&e.url.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
                        <div class="ci-360-att-card ${s?"is-video":""}" style="${s?"grid-column: 1 / -1; display:flex; flex-direction:column; gap:6px;":""}">
                          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;">
                            <div class="ci-360-att-left">
                              <span style="font-size:${s?"16px":"13px"};">${s?"🎬":"📎"}</span>
                              <div style="display:flex;flex-direction:column;min-width:0;">
                                <a href="${e.url}" target="_blank" rel="noopener noreferrer" class="ci-360-att-name" title="${v(e.name)}">
                                  ${v(e.name)}
                                </a>
                                <span style="font-size:10.5px;color:#94a3b8;">${fa(e.size)} ${s?"• MP4 Video":""}</span>
                              </div>
                            </div>
                            <div style="display:flex;align-items:center;gap:6px;">
                              ${s?`
                                <button type="button" class="btn-play-att-video" data-slot="video-slot-${e.id}" style="background:#0284c7;color:#fff;border:none;border-radius:4px;padding:3px 9px;font-size:11px;font-weight:600;cursor:pointer;">
                                  ▶ Play Video
                                </button>
                              `:""}
                              <a href="${e.url}" download="${v(e.name)}" class="btn-ci-360-secondary" style="font-size:11px;padding:3px 7px;text-decoration:none;" title="Download">⬇</a>
                              <button type="button" class="ci-360-att-del btn-del-att" data-att-id="${e.id}" title="Delete file">&times;</button>
                            </div>
                          </div>
                          ${s?`
                            <div class="ci-360-video-slot" id="video-slot-${e.id}" style="display:none;margin-top:6px;width:100%;">
                              <video controls preload="metadata" style="width:100%;max-height:360px;border-radius:6px;background:#000;">
                                <source src="${e.url}" type="${e.type||"video/mp4"}">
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
                  <span>Subtasks (${h}/${n.length})</span>
                  <span style="font-size:11px;color:#10b981;font-weight:700;">${$}% Done</span>
                </div>

                <div class="ci-360-subtask-progress">
                  <div class="ci-360-subtask-bar" style="width:${$}%"></div>
                </div>

                <div class="ci-360-subtask-list">
                  ${n.map(e=>`
                    <div class="ci-360-subtask-item">
                      <div class="ci-360-subtask-left">
                        <input type="checkbox" class="ci-360-subtask-cb cb-subtask-toggle" data-subtask-id="${e.id}" ${e.completed?"checked":""} />
                        <span class="ci-360-subtask-title ${e.completed?"done":""}">${v(e.title)}</span>
                      </div>
                      <button type="button" class="ci-360-att-del btn-del-subtask" data-subtask-id="${e.id}" title="Remove subtask">&times;</button>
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
                  <span>Linked Work Items (${w.length})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-open-link-dialog" style="font-size:11px;padding:4px 8px;">
                    🔗 Link Issue
                  </button>
                </div>

                ${w.length===0?`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No linked issues.</div>
                `:`
                  <div style="display:flex;flex-direction:column;gap:6px;">
                    ${w.map(e=>`
                      <div class="ci-360-subtask-item">
                        <div style="display:flex;align-items:center;gap:8px;">
                          <span style="font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase;">${v(e.relationship)}</span>
                          <span class="ci-360-ticket-id" style="color:#38bdf8;">${v(e.ticketId)}</span>
                          <span class="ci-360-linked-title" style="font-size:12.5px;">${v(e.title)}</span>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <span class="ci-360-col-badge">${v(e.status||"Open")}</span>
                          <button type="button" class="ci-360-att-del btn-del-link" data-link-id="${e.id}" title="Remove link">&times;</button>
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
                    ${o?"✏️ Change Job":"+ Link a Job"}
                  </button>
                </div>
                ${o?`
                  <div class="ci-360-linked-job-card">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span style="font-size:22px;">📁</span>
                      <div>
                        <div class="ci-360-job-card-title" style="font-weight:700;font-size:13px;">${v(o)}</div>
                        <div style="font-size:11px;color:#38bdf8;">CI360 Job ID: ${v(i)}</div>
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
                      ${Q.map(e=>`
                        <option value="${e._id}" ${i===e._id.toString()?"selected":""}>
                          📁 ${v(e.title||"Untitled Job")}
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
                    Comments (${D.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${V==="history"?"active":""}" data-act-tab="history">
                    History (${L.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${V==="worklog"?"active":""}" data-act-tab="worklog">
                    Work Log (${N.length})
                  </button>
                </div>

                <!-- A. Comments Tab -->
                ${V==="comments"?`
                  <div class="ci-360-comments-feed">
                    ${D.map(e=>`
                      <div class="ci-360-comment-item">
                        <div class="ci-360-avatar" style="background:#2563eb;">
                          ${(e.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-comment-main">
                          <div class="ci-360-comment-head">
                            <span class="ci-360-comment-author">${v(e.userName)} <span style="font-size:10px;color:#94a3b8;font-weight:400;">(${v(e.userRole)})</span></span>
                            <span class="ci-360-comment-time">${ia(e.createdAt)}</span>
                          </div>
                          <div class="ci-360-comment-body">${$a(e.content)}</div>
                        </div>
                      </div>
                    `).join("")}

                    <!-- Add Comment Composer -->
                    <div class="ci-360-comment-composer">
                      <div class="ci-360-avatar" style="background:#3b82f6;">
                        ${(c?.name||"U").slice(0,1).toUpperCase()}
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
                    ${L.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No recorded history.</div>
                    `:L.map(e=>`
                      <div class="ci-360-history-item">
                        <div class="ci-360-avatar unassigned" style="width:20px;height:20px;font-size:9px;">
                          ${(e.userName||"S").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-history-main">
                          <div class="ci-360-history-head">
                            <span class="ci-360-comment-author" style="font-size:12px;">${v(e.userName)}</span>
                            <span class="ci-360-comment-time">${ia(e.timestamp)}</span>
                          </div>
                          <div style="font-size:12px;color:#94a3b8;">
                            Changed <strong class="ci-360-history-field">${v(e.field)}</strong>:
                            ${e.from?`<span style="text-decoration:line-through;color:#ef4444;">${v(e.from)}</span> ➔ `:""}
                            <span style="color:#10b981;font-weight:600;">${v(e.to)}</span>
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
                      <span style="font-size:12px;color:#94a3b8;">Total Logged: <strong>${F.loggedHours||0} hrs</strong></span>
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

                    ${N.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No work logged yet.</div>
                    `:N.map(e=>`
                      <div class="ci-360-worklog-item">
                        <div class="ci-360-avatar" style="background:#10b981;width:20px;height:20px;font-size:9px;">
                          ${(e.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-worklog-main">
                          <div class="ci-360-worklog-head">
                            <span class="ci-360-comment-author" style="font-size:12px;">${v(e.userName)} logged <strong style="color:#38bdf8;">${v(e.timeSpent)}</strong></span>
                            <span class="ci-360-comment-time">${ia(e.loggedAt)}</span>
                          </div>
                          ${e.description?`<div class="ci-360-comment-body" style="font-size:12px;">${v(e.description)}</div>`:""}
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
                  ${ga.map(e=>{let s=F.status||"To Do";return s==="In Progress"?s="Content":s==="Resolved"?s="Under Review":s==="Closed"&&(s="Ready to Leave"),`
                      <option value="${e.key}" ${s===e.key?"selected":""}>
                        ${e.label}
                      </option>
                    `}).join("")}
                </select>
              </div>

              <!-- Priority -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Priority</span>
                <select id="sel-detail-priority" class="ci-360-select-field">
                  ${Rt.map(e=>`
                    <option value="${e.key}" ${F.priority===e.key?"selected":""}>
                      ${e.icon} ${e.label}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Assignees (Multi-Employee Team Assignment) -->
              <div class="ci-360-side-field">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                  <span class="ci-360-side-lbl" style="margin-bottom:0;">Assigned Personnel (${A.length})</span>
                  
                    <button type="button" class="ci-360-tool-btn" id="btn-toggle-assignee-picker" style="font-size:11px;padding:2px 7px;">
                      ✏️ Assign / Change
                    </button>
                  
                </div>

                <div class="ci-360-assigned-chips-wrap">
                  ${A.length===0?`
                    <span style="font-size:12px;color:#64748b;font-style:italic;">Unassigned</span>
                  `:A.map(e=>`
                    <div class="ci-360-assignee-chip">
                      <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                        ${(e.avatar||e.name?.slice(0,1)||"U").toUpperCase()}
                      </div>
                      <span class="ci-360-assignee-chip-name" title="${v(e.name)}">${v(e.name)}</span>
                      ${`
                        <button type="button" class="ci-360-assignee-chip-remove btn-remove-assignee" data-user-id="${e.userId}" title="Remove ${v(e.name)}">&times;</button>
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
                    ${l.map(e=>{const s=A.some(u=>u&&u.userId&&String(u.userId)===String(e._id));return`
                        <label class="ci-360-emp-check-item ${s?"selected":""}">
                          <input type="checkbox" class="chk-detail-emp" value="${e._id}" ${s?"checked":""} />
                          <div class="ci-360-avatar" style="width:18px;height:18px;font-size:9px;">${(e.name||"U").slice(0,1).toUpperCase()}</div>
                          <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                            ${v(e.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${v(e.role)})</span>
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
                    ${(F.reporter?.name||"U").slice(0,1).toUpperCase()}
                  </div>
                  <div>
                    <div style="font-size:12.5px;font-weight:600;color:#f8fafc;">${v(F.reporter?.name||"Staff")}</div>
                    <div style="font-size:11px;color:#94a3b8;">${v(F.reporter?.role||"employee")}</div>
                  </div>
                </div>
              </div>

              <!-- Category -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Category</span>
                <select id="sel-detail-category" class="ci-360-select-field">
                  ${Tt.map(e=>`
                    <option value="${e.key}" ${F.category===e.key?"selected":""}>
                      ${e.icon} ${e.label}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Due Date -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Due Date</span>
                <input type="date" id="inp-detail-duedate" class="ci-360-date-field" value="${F.dueDate?new Date(F.dueDate).toISOString().slice(0,10):""}" />
              </div>

              <!-- Linked Job / Project -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Linked Internal Project / Job</span>
                <select id="sel-detail-job" class="ci-360-select-field">
                  <option value="">None (Workspace General)</option>
                  ${Q.map(e=>`
                    <option value="${e._id}" ${i===e._id.toString()?"selected":""}>
                      📁 ${v(e.title||"Untitled Job")}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Estimated & Logged Time -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Time Tracking</span>
                <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#cbd5e1;">
                  <span>Logged: <strong>${F.loggedHours||0}h</strong></span>
                  <span>/ Est: <input type="number" id="inp-detail-esthours" class="ci-360-est-input" value="${F.estimatedHours||0}" />h</span>
                </div>
              </div>

              <!-- Timestamps -->
              <div style="padding-top:14px;border-top:1px solid #243248;display:flex;flex-direction:column;gap:4px;font-size:11px;color:#64748b;">
                <div>Created: ${new Date(F.createdAt).toLocaleString()}</div>
                <div>Updated: ${new Date(F.updatedAt).toLocaleString()}</div>
                ${F.resolvedAt?`<div style="color:#10b981;">Resolved: ${new Date(F.resolvedAt).toLocaleString()}</div>`:""}
              </div>

              <!-- Actions (Delete - Creator or Superadmin) -->
              ${M?`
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
    `,ot()}function ot(){const x=r.querySelector("#ci-360-modals-root");if(!x||!O)return;const F=x.querySelector("#btn-close-ci-360-modal");F&&(F.onclick=rt);const Z=x.querySelector("#ci-360-detail-backdrop");Z&&(Z.onclick=T=>{T.target===Z&&rt()});const n=x.querySelector("#inp-detail-title");n&&(n.onchange=async()=>{const T=n.value.trim();if(T)try{O=await tt(`/tickets/${O._id}`,{title:T}),await he()}catch(H){_(H.message||"Failed to update title",!0)}});const h=x.querySelector("#btn-toggle-desc-edit");h&&(h.onclick=()=>{X=!X,Ae()});const $=x.querySelector("#btn-cancel-desc");$&&($.onclick=()=>{X=!1,Ae()});const C=x.querySelector("#btn-save-desc");C&&(C.onclick=async()=>{const T=x.querySelector("#inp-detail-desc")?.value;try{O=await tt(`/tickets/${O._id}`,{description:T}),X=!1,Ae(),await he(),_("Description saved",!1)}catch(H){_(H.message||"Failed to save description",!0)}});const D=x.querySelector("#sel-detail-status");D&&(D.onchange=async T=>{try{const H=await tt(`/tickets/${O._id}/status`,{status:T.target.value});O=H,Ae(),await it(),ct(),await he();const m=H.status==="Under Review"?"Status changed to Under Review (Default assigned to John)":`Status changed to ${H.status}`;_(m,!1)}catch(H){_(H.message||"Status change failed",!0)}});const L=x.querySelector("#sel-detail-priority");L&&(L.onchange=async T=>{try{O=await tt(`/tickets/${O._id}`,{priority:T.target.value}),Ae(),await he()}catch(H){_(H.message,!0)}});const N=x.querySelector("#btn-toggle-assignee-picker"),w=x.querySelector("#ci-360-detail-assignee-box"),z=x.querySelector("#btn-close-detail-assignee-box"),R=x.querySelector("#btn-save-detail-assignees");N&&w&&(N.onclick=()=>{const T=w.style.display==="none";w.style.display=T?"block":"none"}),z&&w&&(z.onclick=()=>{w.style.display="none"}),x.querySelectorAll(".chk-detail-emp").forEach(T=>{T.onchange=()=>{T.closest(".ci-360-emp-check-item")?.classList.toggle("selected",T.checked)}}),R&&(R.onclick=async()=>{const T=Array.from(x.querySelectorAll(".chk-detail-emp:checked")).map(H=>H.value);try{R.disabled=!0,O=await tt(`/tickets/${O._id}`,{assigneeIds:T}),Ae(),await he(),_("Assignees updated!",!1)}catch(H){_(H.message,!0),R.disabled=!1}}),x.querySelectorAll(".btn-remove-assignee").forEach(T=>{T.onclick=async()=>{const H=T.dataset.userId,ce=(Array.isArray(O.assignees)&&O.assignees.length>0?O.assignees:O.assignee?.userId?[O.assignee]:[]).filter(se=>se&&se.userId&&String(se.userId)!==String(H)).map(se=>String(se.userId));try{O=await tt(`/tickets/${O._id}`,{assigneeIds:ce}),Ae(),await he(),_("Assignee removed",!1)}catch(se){_(se.message,!0)}}});const b=x.querySelector("#sel-detail-category");b&&(b.onchange=async T=>{try{O=await tt(`/tickets/${O._id}`,{category:T.target.value}),Ae(),await he()}catch(H){_(H.message,!0)}});const M=x.querySelector("#inp-detail-duedate");M&&(M.onchange=async T=>{try{O=await tt(`/tickets/${O._id}`,{dueDate:T.target.value||null}),Ae(),await he()}catch(H){_(H.message,!0)}});const A=x.querySelector("#sel-detail-job");A&&(A.onchange=async T=>{try{O=await tt(`/tickets/${O._id}`,{jobId:T.target.value||null}),Ae(),await he(),_(T.target.value?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(H){_(H.message,!0)}});const i=x.querySelector("#btn-toggle-job-link"),o=x.querySelector("#ci-360-job-link-box");i&&o&&(i.onclick=()=>{o.style.display=o.style.display==="none"?"block":"none"});const e=x.querySelector("#btn-cancel-job-link");e&&o&&(e.onclick=()=>{o.style.display="none"});const s=x.querySelector("#btn-save-job-link");s&&(s.onclick=async()=>{const T=x.querySelector("#inp-modal-job-select")?.value||null;try{O=await tt(`/tickets/${O._id}`,{jobId:T}),Ae(),await he(),_(T?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(H){_(H.message,!0)}});const u=x.querySelector("#btn-unlink-job");u&&(u.onclick=async()=>{if(confirm("Unlink this job from the support ticket?"))try{O=await tt(`/tickets/${O._id}`,{jobId:null}),Ae(),await he(),_("Job unlinked",!1)}catch(T){_(T.message,!0)}});const k=x.querySelector("#inp-detail-esthours");k&&(k.onchange=async T=>{try{O=await tt(`/tickets/${O._id}`,{estimatedHours:Number(T.target.value)||0})}catch(H){_(H.message,!0)}}),x.querySelectorAll(".cb-subtask-toggle").forEach(T=>{T.onchange=async()=>{const H=T.dataset.subtaskId;try{O=await tt(`/tickets/${O._id}/subtasks/${H}`,{completed:T.checked}),Ae(),await he()}catch(m){_(m.message,!0)}}}),x.querySelectorAll(".btn-del-subtask").forEach(T=>{T.onclick=async()=>{const H=T.dataset.subtaskId;try{O=await at(`/tickets/${O._id}/subtasks/${H}`),Ae(),await he()}catch(m){_(m.message,!0)}}});const g=x.querySelector("#inp-new-subtask"),U=x.querySelector("#btn-add-subtask"),G=async()=>{const T=g?.value.trim();if(T)try{O=await $e(`/tickets/${O._id}/subtasks`,{title:T}),Ae(),await he()}catch(H){_(H.message,!0)}};U&&(U.onclick=G),g&&(g.onkeydown=T=>{T.key==="Enter"&&(T.preventDefault(),G())});const j=x.querySelector("#btn-toggle-add-link"),P=x.querySelector("#add-link-form"),ne=x.querySelector("#btn-cancel-new-link"),be=x.querySelector("#btn-save-new-link"),oe=x.querySelector("#inp-new-link-url"),ie=x.querySelector("#inp-new-link-title");j&&P&&(j.onclick=()=>{const T=P.style.display==="none";P.style.display=T?"block":"none",T&&oe&&oe.focus()}),ne&&P&&(ne.onclick=()=>{P.style.display="none",oe&&(oe.value=""),ie&&(ie.value="")}),be&&oe&&(be.onclick=async()=>{const T=oe.value.trim(),H=ie?.value.trim()||"";if(!T){_("Please enter a valid URL link",!0);return}try{be.disabled=!0,be.textContent="Saving...",O=await $e(`/tickets/${O._id}/links`,{url:T,title:H}),Ae(),await he(),_("Reference link added! 🔗",!1)}catch(m){_(m.message||"Failed to save link",!0),be.disabled=!1,be.textContent="Save Link 🔗"}}),x.querySelectorAll(".btn-copy-link").forEach(T=>{T.onclick=()=>{const H=T.dataset.url;H&&(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(H).then(()=>{_("Link copied to clipboard! 📋")}).catch(()=>{_("Link: "+H)}):_("Link: "+H))}}),x.querySelectorAll(".btn-del-link").forEach(T=>{T.onclick=async()=>{const H=T.dataset.linkId;try{O=await at(`/tickets/${O._id}/links/${H}`),Ae(),await he(),_("Link removed")}catch(m){_(m.message||"Failed to remove link",!0)}}});const pe=x.querySelector("#btn-trigger-detail-upload"),q=x.querySelector("#inp-detail-att-upload"),ee=x.querySelector("#detail-att-upload-progress");pe&&q&&(pe.onclick=T=>{T.preventDefault(),q.click()}),q&&(q.onchange=async()=>{const T=Array.from(q.files||[]);if(q.value="",!!T.length){ee&&(ee.style.display="block",ee.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${T.length} file(s)</strong> in parallel...</span>
              <span id="att-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="att-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{const m=(await ha(T,ce=>{const se=x.querySelector("#att-prog-pct"),je=x.querySelector("#att-prog-bar");se&&(se.textContent=`${ce}%`),je&&(je.style.width=`${ce}%`)})).map(ce=>({name:ce.name,url:ce.url,size:ce.size||0,type:ce.type||"application/octet-stream"}));m.length&&(O=await $e(`/tickets/${O._id}/attachments`,{attachments:m}),Ae(),_(`Successfully attached ${m.length} file(s)! 📎`,!1))}catch(H){console.error("Upload error:",H),_(`Upload failed: ${H.message}`,!0)}finally{ee&&(ee.style.display="none")}}}),x.querySelectorAll(".btn-play-att-video").forEach(T=>{T.onclick=()=>{const H=T.dataset.slot,m=x.querySelector("#"+H);if(m){const ce=m.style.display==="none";m.style.display=ce?"block":"none",T.textContent=ce?"⏸ Close Video":"▶ Play Video";const se=m.querySelector("video");se&&ce?se.play().catch(()=>{}):se&&se.pause()}}}),x.querySelectorAll(".btn-del-att").forEach(T=>{T.onclick=async()=>{const H=T.dataset.attId;try{O=await at(`/tickets/${O._id}/attachments/${H}`),Ae()}catch(m){_(m.message,!0)}}}),x.querySelectorAll(".ci-360-act-tab").forEach(T=>{T.onclick=()=>{V=T.dataset.actTab,Ae()}});const ye=x.querySelector("#inp-new-comment"),K=x.querySelector("#btn-submit-comment");K&&ye&&(K.onclick=async()=>{const T=ye.value.trim();if(T)try{K.disabled=!0,K.textContent="Saving...",O=await $e(`/tickets/${O._id}/comments`,{content:T}),Ae(),_("Comment added",!1)}catch(H){_(H.message||"Failed to add comment",!0)}finally{K.disabled=!1}});const re=x.querySelector("#btn-open-link-dialog"),xe=x.querySelector("#ci-360-link-box"),le=x.querySelector("#btn-cancel-link"),fe=x.querySelector("#btn-submit-link"),ge=x.querySelector("#inp-link-target"),Le=x.querySelector("#sel-link-rel");re&&xe&&(re.onclick=()=>{xe.style.display="block"}),le&&xe&&(le.onclick=()=>{xe.style.display="none"}),fe&&xe&&(fe.onclick=async()=>{const T=ge?.value.trim(),H=Le?.value||"relates to";if(T)try{fe.disabled=!0,O=await $e(`/tickets/${O._id}/links`,{targetTicketId:T,relationship:H}),Ae(),_(`Linked with ${T}`,!1)}catch(m){_(m.message||"Failed to link ticket",!0)}finally{fe.disabled=!1}}),x.querySelectorAll(".btn-del-link").forEach(T=>{T.onclick=async()=>{const H=T.dataset.linkId;try{O=await at(`/tickets/${O._id}/links/${H}`),Ae()}catch(m){_(m.message,!0)}}});const ze=x.querySelector("#btn-open-worklog-dialog"),de=x.querySelector("#ci-360-worklog-box"),Te=x.querySelector("#btn-cancel-worklog"),ke=x.querySelector("#btn-submit-worklog"),De=x.querySelector("#inp-worklog-time"),_e=x.querySelector("#inp-worklog-desc");ze&&de&&(ze.onclick=()=>{de.style.display="block"}),Te&&de&&(Te.onclick=()=>{de.style.display="none"}),ke&&de&&(ke.onclick=async()=>{const T=De?.value.trim(),H=_e?.value.trim();if(!T){_("Enter time spent (e.g. 2h 30m)",!0);return}try{ke.disabled=!0,O=await $e(`/tickets/${O._id}/worklogs`,{timeSpent:T,description:H}),Ae(),_("Work logged",!1)}catch(m){_(m.message||"Failed to log work",!0)}finally{ke.disabled=!1}});const Re=x.querySelector("#btn-delete-ticket");Re&&(Re.onclick=async()=>{if(confirm(`Are you sure you want to permanently delete ticket ${O.ticketId}?`))try{Re.disabled=!0,await at(`/tickets/${O._id}`),_(`Ticket ${O.ticketId} deleted`,!1),rt(),await it(),ct(),await he()}catch(T){_(T.message||"Failed to delete ticket",!0),Re.disabled=!1}})}function rt(){O=null,X=!1;const x=r.querySelector("#ci-360-modals-root");x&&(x.innerHTML="")}function ut(x=null){const F=r.querySelector("#ci-360-modals-root");if(!F)return;const Z=x||(B.jobId&&B.jobId!=="all"?B.jobId:null);F.innerHTML=`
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
                  ${Tt.map(o=>`<option value="${o.key}">${o.icon} ${o.label}</option>`).join("")}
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
                  ${l.map(o=>{const e=c&&String(c._id||c.id)===String(o._id);return`
                      <label class="ci-360-emp-check-item ${e?"selected":""}">
                        <input type="checkbox" class="chk-create-emp" value="${o._id}" ${e?"checked":""} />
                        <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                          ${(o.name||"U").slice(0,1).toUpperCase()}
                        </div>
                        <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                          ${v(o.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${v(o.role)})${e?" — (You)":""}</span>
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
                  ${Q.map(o=>`
                    <option value="${o._id}" ${Z&&String(Z)===String(o._id)?"selected":""}>
                      📁 ${v(o.title||"Untitled Job")}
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
    `;const n=()=>{F.querySelectorAll(".ci-360-emp-check-item").forEach(o=>{const e=o.querySelector(".chk-create-emp");o.classList.toggle("selected",!!e?.checked)})};F.querySelectorAll(".chk-create-emp").forEach(o=>{o.onchange=n});const h=F.querySelector("#btn-create-assign-self");h&&c&&(h.onclick=()=>{const o=String(c._id||c.id);F.querySelectorAll(".chk-create-emp").forEach(e=>{e.value===o&&(e.checked=!0)}),n()});const $=F.querySelector("#btn-create-clear-assign");$&&($.onclick=()=>{F.querySelectorAll(".chk-create-emp").forEach(o=>{o.checked=!1}),n()});const C=[],D=F.querySelector("#inp-create-ticket-att"),L=F.querySelector("#create-att-list"),N=F.querySelector("#create-att-count"),w=F.querySelector("#create-att-progress"),z=()=>{N&&(N.textContent=`${C.length} file(s) attached`),L&&(L.innerHTML=C.map((o,e)=>{const s=o.type&&o.type.includes("video")||o.name&&o.name.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
          <div class="ci-360-att-card">
            <div class="ci-360-att-left">
              <span>${s?"🎬":"📎"}</span>
              <div style="display:flex;flex-direction:column;min-width:0;">
                <span class="ci-360-att-name" title="${v(o.name)}">${v(o.name)}</span>
                <span style="font-size:10px;color:#94a3b8;">${fa(o.size)} ${s?"• MP4":""}</span>
              </div>
            </div>
            <button type="button" class="ci-360-att-del btn-del-pending-att" data-idx="${e}" title="Remove">&times;</button>
          </div>
        `}).join(""),L.querySelectorAll(".btn-del-pending-att").forEach(o=>{o.onclick=()=>{C.splice(Number(o.dataset.idx),1),z()}}))};D&&(D.onchange=async()=>{const o=Array.from(D.files||[]);if(D.value="",!!o.length){w&&(w.style.display="block",w.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${o.length} file(s)</strong> in parallel...</span>
              <span id="create-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="create-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{(await ha(o,s=>{const u=F.querySelector("#create-prog-pct"),k=F.querySelector("#create-prog-bar");u&&(u.textContent=`${s}%`),k&&(k.style.width=`${s}%`)})).forEach(s=>{C.push({name:s.name,url:s.url,size:s.size||0,type:s.type||"application/octet-stream"})}),z()}catch(e){_(`Failed to upload files: ${e.message}`,!0)}finally{w&&(w.style.display="none"),D.value=""}}});const R=()=>{F.innerHTML=""},b=F.querySelector("#btn-close-create-modal");b&&(b.onclick=R);const M=F.querySelector("#btn-cancel-create-ticket");M&&(M.onclick=R);const A=F.querySelector("#ci-360-create-backdrop");A&&(A.onclick=o=>{o.target===A&&R()});const i=F.querySelector("#btn-submit-create-ticket");i&&(i.onclick=async()=>{const o=F.querySelector("#create-ticket-title")?.value.trim(),e=F.querySelector("#create-ticket-desc")?.value.trim(),s=F.querySelector("#create-ticket-cat")?.value||"Task",u=F.querySelector("#create-ticket-pri")?.value||"Medium",g=Array.from(F.querySelectorAll(".chk-create-emp:checked")).map(P=>P.value),U=F.querySelector("#create-ticket-duedate")?.value||null,G=F.querySelector("#create-ticket-job")?.value||null,j=F.querySelector("#create-ticket-url")?.value.trim()||"";if(!o){_("Ticket summary / title is required",!0);return}try{i.disabled=!0,i.textContent="Creating...";const P=await $e("/tickets",{title:o,description:e,category:s,priority:u,assigneeIds:g,assigneeId:g[0]||null,dueDate:U,jobId:G,linkUrl:j,attachments:C});_(`Ticket ${P.ticketId} created! 🎫`,!1),R(),await it(),ct(),await he(),gt(P._id)}catch(P){_(P.message||"Could not create ticket",!0),i.disabled=!1,i.textContent="Create Ticket 🚀"}})}r._openCreateTicketModal=ut,r._openTicketDetailModal=gt,r._setJobFilter=async x=>{B.jobId=x||"all";const F=r.querySelector("#ci-360-filter-job");F&&(F.value=B.jobId),Be(),await he()}}export{mn as a,bn as b,un as i};
