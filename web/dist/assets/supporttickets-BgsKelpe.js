import{c as Me,k as C,e as y,A as Ta,B as tt,l as at,x as Fa,p as Lt,y as Pa,z as ma,m as Jt,j as ke,C as La,E as za,F as fa,G as ia,H as ha}from"./api-D6hmLVFE.js";const xa={displayName:"Daily Planner",weekStartsOn:1,timezone:"Asia/Kolkata",defaultPriority:"Medium",density:"comfortable",soundEnabled:!0};function Ma(){try{const r=localStorage.getItem("ci360_planner_settings");if(r)return Object.assign({},xa,JSON.parse(r))}catch{}return Object.assign({},xa)}function qa(r){try{localStorage.setItem("ci360_planner_settings",JSON.stringify(r))}catch{}}function He(){const r=new Date,n=r.getFullYear(),e=String(r.getMonth()+1).padStart(2,"0"),d=String(r.getDate()).padStart(2,"0");return`${n}-${e}-${d}`}function Kt(r,n){const e=new Date(r+"T00:00:00");e.setDate(e.getDate()+n);const d=e.getFullYear(),w=String(e.getMonth()+1).padStart(2,"0"),m=String(e.getDate()).padStart(2,"0");return`${d}-${w}-${m}`}function Dt(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}):"—"}function ze(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}):"—"}function Ba(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short"}):""}function Bt(r,n=1){const e=new Date(r+"T00:00:00"),d=e.getDay(),w=(d<n?7:0)+d-n,m=new Date(e);m.setDate(e.getDate()-w);const g=[];for(let A=0;A<7;A++){const s=new Date(m);s.setDate(m.getDate()+A);const J=s.getFullYear(),M=String(s.getMonth()+1).padStart(2,"0"),j=String(s.getDate()).padStart(2,"0");g.push(`${J}-${M}-${j}`)}return g}function ja(){try{const r=window.AudioContext||window.webkitAudioContext;if(!r)return;const n=new r,e=n.currentTime,d=n.createOscillator(),w=n.createGain();d.type="sine",d.frequency.setValueAtTime(523.25,e),d.frequency.exponentialRampToValueAtTime(783.99,e+.15),w.gain.setValueAtTime(.2,e),w.gain.exponentialRampToValueAtTime(.001,e+.35),d.connect(w),w.connect(n.destination),d.start(e),d.stop(e+.35)}catch{}}function un(r,n={}){const{userRole:e="employee",currentUser:d=null,onNavigate:w=null}=n,m=e==="superadmin"||e==="admin",g=String(e||d?.role||"").toLowerCase()==="superadmin";let A=Ma(),s={selectedDate:He(),viewMode:"daily",filterStatus:"all",searchQuery:"",groupByEmployee:m,collapsedEmployees:{},selectedCategory:"all",selectedPersonnelId:"all",reportPersonnelId:"all",tasks:[],personnelList:[],clientList:[],loading:!1};Ra(),J();async function J(){s.loading=!0,M();try{const a=[Me("/tasks"),Me("/personnel").catch(()=>[]),Me("/clients").catch(()=>[])],[p,x,_]=await Promise.all(a);s.tasks=Array.isArray(p)?p:[],x&&(s.personnelList=Array.isArray(x)?x:[]),_&&(s.clientList=Array.isArray(_)?_:[])}catch(a){C("Failed to load planner tasks: "+a.message,!0)}finally{s.loading=!1,ie()}}function M(){r.innerHTML=`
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
    `}function j(a){return s.tasks.filter(p=>{if(p.isDeleted===!0)return!1;if(m&&s.selectedPersonnelId!=="all"){const $=p.personnelId?._id||p.personnelId,P=String($)===String(s.selectedPersonnelId),R=Array.isArray(p.coOwners)&&p.coOwners.some(E=>{const z=E.personnelId?._id||E.personnelId||E.userId?._id||E.userId;return String(z)===String(s.selectedPersonnelId)});if(!P&&!R)return!1}const x=p.completionDateStr||p.dateStr||(p.dueDate?new Date(p.dueDate).toISOString().slice(0,10):""),_=p.assignedDateStr||(p.assignedDate?new Date(p.assignedDate).toISOString().slice(0,10):"")||(p.createdAt?new Date(p.createdAt).toISOString().slice(0,10):"")||x;if(p.status==="In Progress"){const $=_&&x&&_<=x?_:x||_,P=_&&x&&_<=x?x:_||x;if($&&P){if(a>=$&&a<=P)return!0}else{if(x&&x===a)return!0;if(_&&_===a)return!0}}return x&&x===a||p.status!=="Completed"&&_&&_===a?!0:!x&&!_?a===He():!1})}function W(a,p){if(a.status==="Completed")return!1;const x=a.completionDateStr||a.dateStr||(a.dueDate?new Date(a.dueDate).toISOString().slice(0,10):"");return x?x<p:!1}function ae(a,p){const x=a.length,_=a.filter(z=>z.status==="Completed").length,$=a.filter(z=>z.status==="In Progress").length,P=a.filter(z=>z.status==="Pending"||z.status==="Todo").length,R=a.filter(z=>W(z,p)).length,E=x>0?Math.round(_/x*100):0;return{total:x,completed:_,inProgress:$,pending:P,overdue:R,percent:E}}function ie(){const a=He(),p=s.selectedDate===a,x=j(s.selectedDate),_=ae(x,a);r.innerHTML=`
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
              <button type="button" class="ci360-switch-btn ${s.viewMode==="daily"?"active":""}" id="btnViewDaily" title="Daily View">
                <span>📅 Daily</span>
              </button>
              <button type="button" class="ci360-switch-btn ${s.viewMode==="weekly"?"active":""}" id="btnViewWeekly" title="Weekly View">
                <span>🗓️ Weekly</span>
              </button>
              <button type="button" class="ci360-switch-btn ${s.viewMode==="report"?"active":""}" id="btnViewReport" title="Weekly Analytics & Report">
                <span>📊 Report</span>
              </button>
            </div>

            <!-- Primary Add Task Button -->
            <button type="button" class="ci360-btn-primary ${!g&&s.selectedDate<a?"is-locked-past":""}" id="btnOpenAddTaskModal" title="${!g&&s.selectedDate<a?"Cannot add tasks on previous dates (switch to today or later)":"Add Task"}">
              ${!g&&s.selectedDate<a?`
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
              <span class="date-text" id="displayDateLabel">${Dt(s.selectedDate)}</span>
              <input type="date" class="ci360-hidden-date-input" id="hiddenDateInput" value="${s.selectedDate}">
            </div>

            <button type="button" class="ci360-nav-arrow" id="btnNextDay" title="Next Day">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>
            </button>

            <button type="button" class="ci360-today-btn ${p?"is-current":""}" id="btnJumpToday">
              Today
            </button>
          </div>

          <!-- Superadmin Team Filter -->
          ${m?`
            <div class="ci360-team-filter-wrap">
              <label for="admTeamSelect" class="ci360-label-inline">Team:</label>
              <select id="admTeamSelect" class="ci360-select-inline">
                <option value="all" ${s.selectedPersonnelId==="all"?"selected":""}>All Team Members</option>
                ${s.personnelList.map($=>`
                  <option value="${$._id}" ${s.selectedPersonnelId===String($._id)?"selected":""}>
                    ${y($.name)} (${y($.department||$.role||"Team")})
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
              <div class="ci360-circular-progress" style="--val: ${_.percent};">
                <svg viewBox="0 0 36 36" class="ci360-circular-svg">
                  <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path class="circle-fill" stroke-dasharray="${_.percent}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div class="ring-text">
                  <span class="ring-num">${_.percent}%</span>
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
                  <span class="kpi-num">${_.total}</span>
                  <span class="kpi-label">Total Tasks</span>
                </div>
              </div>
              <div class="kpi-box completed">
                <div class="kpi-icon-wrap completed">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${_.completed}</span>
                  <span class="kpi-label">Completed</span>
                </div>
              </div>
              <div class="kpi-box in-progress">
                <div class="kpi-icon-wrap in-prog">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${_.inProgress}</span>
                  <span class="kpi-label">In Progress</span>
                </div>
              </div>
              <div class="kpi-box pending">
                <div class="kpi-icon-wrap pending">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 22h14M5 2h14m-2 20v-5a5 5 0 0 0-2.83-4.5A5 5 0 0 0 17 7V2M7 22v-5a5 5 0 0 1 2.83-4.5A5 5 0 0 1 7 7V2"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${_.pending}</span>
                  <span class="kpi-label">Pending</span>
                </div>
              </div>
              ${_.overdue>0?`
                <div class="kpi-box overdue">
                  <div class="kpi-icon-wrap overdue">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  </div>
                  <div class="kpi-text-wrap">
                    <span class="kpi-num">${_.overdue}</span>
                    <span class="kpi-label">Overdue</span>
                  </div>
                </div>
              `:""}
            </div>
          </div>

          <!-- Progress Bar Ribbon -->
          <div class="ci360-linear-progress-wrap">
            <div class="ci360-linear-bar" style="width: ${_.percent}%"></div>
          </div>
        </section>

        <!-- View Content Area (Daily, Weekly, or Report) -->
        <main class="ci360-planner-content" id="plannerContentArea">
          ${$e(x,_)}
        </main>

      </div>
    `,qe(),pt()}function $e(a,p){return s.viewMode==="weekly"?Ft():s.viewMode==="report"?ct():Je(a,p)}function Je(a,p){const x=He(),_=s.selectedDate<x;let $=a;if(s.filterStatus==="pending"?$=$.filter(E=>E.status==="Pending"||E.status==="Todo"):s.filterStatus==="in_progress"?$=$.filter(E=>E.status==="In Progress"):s.filterStatus==="completed"?$=$.filter(E=>E.status==="Completed"):s.filterStatus==="overdue"?$=$.filter(E=>W(E,x)):s.filterStatus==="recent"&&($=[...a].sort((E,z)=>new Date(z.updatedAt||z.createdAt||0)-new Date(E.updatedAt||E.createdAt||0))),s.searchQuery){const E=s.searchQuery.toLowerCase().trim();$=$.filter(z=>{const L=(z.title||"").toLowerCase(),u=(z.description||"").toLowerCase(),B=(z.category||"").toLowerCase(),k=(z.clientName||"").toLowerCase(),F=(z.personnelId?.name||z.userId?.name||"").toLowerCase(),ee=(z.createdByName||z.createdBy?.name||(z.createdBy?.email?z.createdBy.email.split("@")[0]:"")).toLowerCase(),i=Array.isArray(z.coOwners)?z.coOwners.map(t=>(t.name||"").toLowerCase()).join(" "):"",o=(z.clientId?.name||z.jobId?.clientId?.name||"").toLowerCase();return L.includes(E)||u.includes(E)||B.includes(E)||k.includes(E)||F.includes(E)||ee.includes(E)||i.includes(E)||o.includes(E)})}s.filterStatus!=="recent"&&$.sort((E,z)=>{if(E.status==="Completed"&&z.status!=="Completed")return 1;if(E.status!=="Completed"&&z.status==="Completed")return-1;const L={Urgent:0,High:1,Medium:2,Low:3};return(L[E.priority]||2)-(L[z.priority]||2)});const P=new Map;$.forEach(E=>{let z="unassigned",L="Unassigned / Team",u="",B="";E.personnelId&&typeof E.personnelId=="object"&&E.personnelId._id?(z=String(E.personnelId._id),L=E.personnelId.name||"Team Member",B=E.personnelId.role||"Personnel",u=E.personnelId.department||""):E.userId&&typeof E.userId=="object"&&E.userId._id?(z=String(E.userId._id),L=E.userId.name||"User",B=E.userId.role||"Member"):(E.createdByName||E.createdBy&&E.createdBy.name)&&(L=E.createdByName||E.createdBy.name,z="creator_"+L.toLowerCase().replace(/[^a-z0-9]/g,"_"),B="Creator"),P.has(z)||P.set(z,{key:z,name:L,department:u,role:B,tasks:[]}),P.get(z).tasks.push(E)});const R=Array.from(P.values()).sort((E,z)=>E.key==="unassigned"?1:z.key==="unassigned"?-1:E.name.localeCompare(z.name));return`
      <div class="ci360-today-focus-section">
        
        <!-- Section Header with Search & Filter Chips -->
        <div class="ci360-focus-header">
          <div class="ci360-focus-title-wrap" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <h2 class="ci360-focus-title" style="margin:0;">
              <span class="accent-dot"></span>
              ${_?"Focus Archive":"Today's Focus"}
            </h2>
            <span class="ci360-task-count-badge">${$.length} ${$.length===1?"task":"tasks"}</span>
            ${g||!_?`
              <button type="button" class="ci360-btn-primary" id="btnFocusAddTask" style="padding:6px 14px;font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:6px;border-radius:var(--r-md);margin-left:4px;cursor:pointer;box-shadow:0 2px 6px rgba(0,112,243,0.25);">
                <span style="font-size:15px;line-height:1;font-weight:800;">+</span> Add Task
              </button>
            `:""}
          </div>

          <div class="ci360-focus-controls">
            <!-- Filter Pills -->
            <div class="ci360-filter-pills">
              <button type="button" class="filter-pill ${s.filterStatus==="all"?"active":""}" data-f="all">All (${p.total})</button>
              <button type="button" class="filter-pill ${s.filterStatus==="pending"?"active":""}" data-f="pending">Pending (${p.pending})</button>
              <button type="button" class="filter-pill ${s.filterStatus==="in_progress"?"active":""}" data-f="in_progress">In Progress (${p.inProgress})</button>
              <button type="button" class="filter-pill ${s.filterStatus==="completed"?"active":""}" data-f="completed">Completed (${p.completed})</button>
              <button type="button" class="filter-pill ${s.filterStatus==="recent"?"active":""}" data-f="recent" title="Latest added, completed, or changed tasks">🕒 Recent</button>
              ${p.overdue>0?`
                <button type="button" class="filter-pill overdue ${s.filterStatus==="overdue"?"active":""}" data-f="overdue">Overdue (${p.overdue})</button>
              `:""}
            </div>

            <!-- Admin Employee Grouping Controls -->
            ${m?`
              <div class="ci360-admin-emp-controls" style="display:flex;align-items:center;gap:6px;">
                <button type="button" class="filter-pill ${s.groupByEmployee?"active":""}" id="btnToggleEmpGrouping" title="Group and collapse tasks by employee">
                  👥 ${s.groupByEmployee?"By Employee":"Flat List"}
                </button>
                ${s.groupByEmployee&&R.length>0?`
                  <button type="button" class="filter-pill" id="btnExpandAllEmp" title="Expand all employee tasks">⊞ Expand</button>
                  <button type="button" class="filter-pill" id="btnCollapseAllEmp" title="Collapse all employee tasks">⊟ Collapse</button>
                `:""}
              </div>
            `:""}

            <!-- Search Bar with employee search support -->
            <div class="ci360-search-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" id="plannerTaskSearchInp" placeholder="Search tasks, client name, employee or co-owner..." value="${y(s.searchQuery)}">
              ${s.searchQuery?'<button type="button" id="btnClearSearch" class="clear-search-btn">×</button>':""}
            </div>
          </div>
        </div>

        <!-- Past Date Banner (Only for Previous Dates when restricted) -->
        ${_&&!g?`
          <div class="ci360-past-date-banner">
            <div class="past-banner-icon">🔒</div>
            <div class="past-banner-body">
              <div class="past-banner-title">Previous Date (${ze(s.selectedDate)})</div>
              <div class="past-banner-desc">
                Adding new tasks on previous dates is restricted. You can edit existing tasks, adjust completion dates, or mark tasks as completed.
              </div>
            </div>
          </div>
        `:""}

        <!-- Task List or Empty State -->
        <div class="ci360-tasks-container">
          ${$.length===0?ot(_):m&&s.groupByEmployee?`
              <div class="ci360-emp-groups-container">
                ${R.map(E=>{const z=!!s.collapsedEmployees[E.key],L=E.tasks.filter(F=>F.status==="Completed").length,u=E.tasks.filter(F=>F.status==="In Progress").length,B=E.tasks.filter(F=>F.status==="Pending"||F.status==="Todo").length,k=E.tasks.length>0?Math.round(L/E.tasks.length*100):0;return`
                    <div class="ci360-emp-group-card ${z?"is-collapsed":""}" data-emp-key="${E.key}">
                      <div class="ci360-emp-group-header" data-action="toggle-emp-group" data-emp-key="${E.key}" role="button" tabindex="0">
                        <div class="emp-group-left">
                          <span class="emp-collapse-icon">${z?"▶":"▼"}</span>
                          <div class="emp-avatar">${y((E.name||"U").charAt(0).toUpperCase())}</div>
                          <div class="emp-info">
                            <span class="emp-name">${y(E.name)}</span>
                            ${E.department||E.role?`<span class="emp-subtitle">${y(E.department?E.department+" · "+E.role:E.role)}</span>`:""}
                          </div>
                        </div>

                        <div class="emp-group-right">
                          <span class="emp-stat-pill total">${E.tasks.length} ${E.tasks.length===1?"task":"tasks"}</span>
                          <span class="emp-stat-pill done">${L} done</span>
                          ${u>0?`<span class="emp-stat-pill in-prog">${u} in progress</span>`:""}
                          ${B>0?`<span class="emp-stat-pill pending">${B} pending</span>`:""}
                          <div class="emp-mini-bar-wrap" title="${k}% completed">
                            <div class="emp-mini-bar-fill" style="width:${k}%;"></div>
                          </div>
                        </div>
                      </div>

                      ${z?"":`
                        <div class="ci360-emp-group-body">
                          <div class="ci360-task-list">
                            ${E.tasks.map(F=>dt(F,x)).join("")}
                          </div>
                        </div>
                      `}
                    </div>
                  `}).join("")}
              </div>
            `:`
              <div class="ci360-task-list">
                ${$.map(E=>dt(E,x)).join("")}
              </div>
            `}
        </div>

      </div>
    `}function ot(a=!1){return`
      <div class="ci360-empty-focus-state">
        <div class="empty-icon-wrap">${a?"📜":"✨"}</div>
        <h3>No tasks found for ${ze(s.selectedDate)}</h3>
        <p>${a?"No scheduled tasks were recorded on this past date.":"Your schedule is clean and ready. Add your first priority task above or import your daily agenda."}</p>
        ${g||!a?`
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
    `}function dt(a,p){const x=a.status==="Completed",_=W(a,p),$=a.completionDateStr||a.dateStr||(a.dueDate?new Date(a.dueDate).toISOString().slice(0,10):p),P=a.assignedDateStr||(a.assignedDate?new Date(a.assignedDate).toISOString().slice(0,10):"")||(a.createdAt?new Date(a.createdAt).toISOString().slice(0,10):""),R=a.status==="In Progress"&&P&&$&&P!==$,E=`pri-${(a.priority||"medium").toLowerCase()}`,z=`status-${(a.status||"pending").toLowerCase().replace(/\s+/g,"-")}`,L=a.createdByName||a.createdBy?.name||(a.createdBy?.email?a.createdBy.email.split("@")[0]:"")||a.personnelId?.name||a.userId?.name||"";return`
      <div class="ci360-task-card ${x?"is-completed":""} ${_?"is-overdue":""}" data-id="${a._id}">
        
        <!-- Completion Checkbox -->
        <button type="button" class="ci360-task-check ${x?"checked":""}" data-action="toggle" data-id="${a._id}" title="${x?"Reopen task":"Mark as done"}">
          <svg class="check-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </button>

        <!-- Main Task Info -->
        <div class="ci360-task-body">
          <div class="ci360-task-title-row">
            <span class="ci360-task-title">${y(a.title)}</span>
          </div>

          ${a.description?`
            <div class="ci360-task-desc">${y(a.description)}</div>
          `:""}

          <!-- Metadata Badges -->
          <div class="ci360-task-badges">
            <!-- Priority Badge -->
            <span class="ci360-badge ${E}">
              <span class="badge-dot"></span>
              ${y(a.priority||"Medium")}
            </span>

            <!-- Status Badge -->
            <span class="ci360-badge ${z}">
              ${y(a.status||"Pending")}
            </span>

            <!-- Completion Date / Date Span Badge (Always Visible & Prominent) -->
            ${R?`
              <span class="ci360-badge completion-badge" style="background:rgba(59,130,246,0.15);color:#3b82f6;border-color:rgba(59,130,246,0.3);" title="In Progress from ${ze(P)} to ${ze($)}">
                📅 ${ze(P)} ➔ Due: ${ze($)}
              </span>
            `:`
              <span class="ci360-badge completion-badge" title="Target Completion Date: ${$}">
                📅 Due: ${ze($)}
              </span>
            `}

            <!-- Date Changed / Rescheduled Badge (prominently shown when date is changed) -->
            ${a.rescheduledFrom&&a.rescheduledFrom!==$?`
              <span class="ci360-badge date-changed-badge" title="Rescheduled from ${ze(a.rescheduledFrom)} to ${ze($)} (${a.dateChangeCount||1} change${(a.dateChangeCount||1)>1?"s":""})">
                🔄 Date Changed: ${ze(a.rescheduledFrom)} ➔ ${ze($)}
              </span>
            `:""}

            <!-- Added By Badge (Shows Who Created the Task) -->
            ${L?`
              <span class="ci360-badge creator-badge" title="Created / Added by: ${y(L)}">
                ✍️ Added by: ${y(L)}
              </span>
            `:""}

            <!-- Category (Hide if empty or General) -->
            ${a.category&&a.category.trim()&&!["general","#general"].includes(a.category.trim().toLowerCase())?`
              <span class="ci360-badge category-badge">
                #${y(a.category.replace(/^#/,""))}
              </span>
            `:""}

            <!-- Overdue Warning -->
            ${_?`
              <span class="ci360-badge overdue-badge">
                ⚠️ Past Due
              </span>
            `:""}

            <!-- Superadmin assigned employee name (if different from addedByName) -->
            ${m&&(a.personnelId?.name||a.userId?.name)&&(a.personnelId?.name||a.userId?.name)!==L?`
              <span class="ci360-badge personnel-badge" title="Assigned Employee">
                👤 Assigned: ${y(a.personnelId?.name||a.userId?.name)}
              </span>
            `:""}

            <!-- Co-Owners Badge (Multiple People) -->
            ${Array.isArray(a.coOwners)&&a.coOwners.length>0?`
              <span class="ci360-badge coowner-badge" style="background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);" title="Co-Owners: ${a.coOwners.map(u=>u.name).filter(Boolean).join(", ")}">
                👥 Co-Owners: ${y(a.coOwners.map(u=>u.name).filter(Boolean).join(", "))}
              </span>
            `:""}

            <!-- Client Badge -->
            ${a.clientName||a.clientId?.name||a.jobId?.clientId?.name?`
              <span class="ci360-badge client-badge" style="background:rgba(16,185,129,0.1);color:#10b981;border:1px solid rgba(16,185,129,0.25);" title="Client: ${y(a.clientName||a.clientId?.name||a.jobId?.clientId?.name)}">
                🏢 ${y(a.clientName||a.clientId?.name||a.jobId?.clientId?.name)}
              </span>
            `:""}

            <!-- Attachments Badge -->
            ${Array.isArray(a.attachments)&&a.attachments.length>0?`
              <span class="ci360-badge attachments-badge btn-view-task-atts" data-id="${a._id}" style="background:rgba(59,130,246,0.12);color:#2563eb;border:1px solid rgba(59,130,246,0.25);cursor:pointer;" title="Click to view/edit ${a.attachments.length} attachment(s)">
                📎 ${a.attachments.length} file${a.attachments.length===1?"":"s"}
              </span>
            `:""}
          </div>

          <!-- Image Thumbnails Strip if any -->
          ${Array.isArray(a.attachments)&&a.attachments.some(u=>u.type&&u.type.startsWith("image/")||u.name&&u.name.match(/\.(png|jpe?g|gif|webp|svg)$/i))?`
            <div class="ci360-task-thumb-strip">
              ${a.attachments.filter(u=>u.type&&u.type.startsWith("image/")||u.name&&u.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).slice(0,6).map(u=>`
                <div class="ci360-att-thumb-box btn-preview-task-att" data-url="${y(u.url)}" data-name="${y(u.name)}" title="${y(u.name)}">
                  <img src="${y(u.url)}" alt="${y(u.name)}" loading="lazy" />
                </div>
              `).join("")}
              ${a.attachments.filter(u=>u.type&&u.type.startsWith("image/")||u.name&&u.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length>6?`
                <span class="att-more-count">+${a.attachments.filter(u=>u.type&&u.type.startsWith("image/")||u.name&&u.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length-6} more</span>
              `:""}
            </div>
          `:""}
        </div>

        <!-- Task Actions Menu: Previous tasks can be edited, deleted, changed by all -->
        <div class="ci360-task-actions">
          <button type="button" class="task-action-btn edit" data-action="edit" data-id="${a._id}" title="Edit task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button type="button" class="task-action-btn delete" data-action="delete" data-id="${a._id}" title="Delete task">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
          </button>
        </div>

      </div>
    `}function Ft(){const a=Bt(s.selectedDate,A.weekStartsOn),p=ze(a[0]),x=ze(a[6]),_=He(),$=a.flatMap(z=>j(z)),P=new Map;$.forEach(z=>{const L=z._id?String(z._id):JSON.stringify(z);P.set(L,z)});const R=Array.from(P.values()),E=ae(R,_);return`
      <div class="ci360-weekly-planner-section">
        
        <!-- Week Navigator Banner -->
        <div class="ci360-week-banner">
          <div class="week-title-wrap">
            <h2 class="week-title">Weekly Schedule</h2>
            <span class="week-range-text">${p} – ${x}</span>
          </div>

          <div class="week-controls">
            <button type="button" class="ci360-btn-secondary" id="btnPrevWeek">‹ Prev Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnThisWeek">This Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnNextWeek">Next Week ›</button>
          </div>
        </div>

        <!-- 8-Card Modern Weekly Grid (7 Days + Week at a Glance) -->
        <div class="ci360-week-grid modern-grid">
          ${a.map(z=>{const L=z===_,u=z===s.selectedDate,B=j(z),k=ae(B,_),F=new Date(z+"T00:00:00"),ee=F.toLocaleDateString("en-US",{weekday:"short"}),i=F.toLocaleDateString("en-US",{weekday:"long"}),o=F.toLocaleDateString("en-US",{month:"short"}),t=F.getDate();return`
              <div class="ci360-weekly-day-card ${L?"is-today":""} ${u?"is-selected":""}" data-date="${z}">
                
                <!-- Day Card Header -->
                <div class="weekly-day-header ${L?"today-banner":""}">
                  <div class="day-badge-box">
                    <span class="day-badge-name">${ee}</span>
                    <span class="day-badge-num">${t}</span>
                  </div>
                  <div class="day-header-meta">
                    <div class="day-full-name">${i}, ${o} ${t}</div>
                    <div class="day-header-stats-row">
                      <span class="day-done-label">${k.completed}/${k.total} Done</span>
                      <div class="day-progress-track">
                        <div class="day-progress-bar" style="width: ${k.percent}%"></div>
                      </div>
                    </div>
                  </div>
                  <button type="button" class="day-action-clipboard-btn" data-action="add-day" data-date="${z}" title="Add/Manage tasks for ${i}">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                    </svg>
                  </button>
                </div>

                <!-- Day Card Tasks List -->
                <div class="weekly-day-tasks">
                  ${B.length===0?`
                    <div class="weekly-empty-state">
                      <span>No tasks scheduled</span>
                    </div>
                  `:B.map(c=>{const I=c.status==="Completed",q=(c.priority||"medium").toLowerCase(),T=c.priority?c.priority.charAt(0).toUpperCase()+c.priority.slice(1).toLowerCase():"Medium";return`
                      <div class="weekly-task-item ${I?"done":""}" data-id="${c._id}">
                        <button type="button" class="weekly-check-btn ${I?"checked":""}" data-action="toggle" data-id="${c._id}" title="Mark ${I?"Incomplete":"Complete"}">
                          ${I?`
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          `:""}
                        </button>
                        <span class="weekly-task-title ${I?"strike":""}" data-action="edit" data-id="${c._id}" title="${y(c.title)}">
                          ${y(c.title)}
                        </span>
                        <span class="weekly-pri-badge pri-${q}">
                          ${T}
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
                  <div class="glance-m-val">${E.total}</div>
                  <div class="glance-m-lbl">Total Tasks</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon completed">✅</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${E.completed}</div>
                  <div class="glance-m-lbl">Completed</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon in-progress">🔄</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${E.inProgress}</div>
                  <div class="glance-m-lbl">In Progress</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon pending">⏳</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${E.pending}</div>
                  <div class="glance-m-lbl">Pending</div>
                </div>
              </div>
            </div>

            <div class="glance-footer">
              <div class="glance-progress-track">
                <div class="glance-progress-bar" style="width: ${E.percent}%"></div>
              </div>
              <div class="glance-progress-caption">
                ${E.completed} / ${E.total} Tasks (${E.percent}% Complete)
              </div>
            </div>
          </div>

        </div>

      </div>
    `}function ct(){const a=Bt(s.selectedDate,A.weekStartsOn),p=Dt(a[0]),x=Dt(a[6]),_=He(),$=s.reportPersonnelId||"all",P=s.personnelList.find(F=>String(F._id)===String($)),R=P?P.name:"",E=s.tasks.filter(F=>{if(F.isDeleted===!0)return!1;const ee=F.completionDateStr||F.dateStr||(F.dueDate?new Date(F.dueDate).toISOString().slice(0,10):""),i=F.assignedDateStr||(F.assignedDate?new Date(F.assignedDate).toISOString().slice(0,10):"")||ee;if(!(F.status==="In Progress"&&i&&ee?a.some(t=>t>=i&&t<=ee):a.includes(ee)||a.includes(i)))return!1;if($!=="all"){const t=String(F.personnelId?._id||F.personnelId||""),c=Array.isArray(F.coOwners)&&F.coOwners.some(I=>String(I.personnelId?._id||I.personnelId||I.userId?._id||I.userId||"")===String($));return t===String($)||c}return!0}),z=E.length,L=E.filter(F=>F.status==="Completed").length,u=E.filter(F=>F.status==="In Progress").length,B=z>0?Math.round(L/z*100):0,k={Urgent:0,High:0,Medium:0,Low:0};return E.forEach(F=>{const ee=F.priority||"Medium";k[ee]!==void 0&&k[ee]++}),`
      <div class="ci360-report-section">
        
        <div class="ci360-report-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <h2 style="font-size:22px;margin:0 0 4px">Weekly Productivity Report</h2>
            <div style="font-size:13px;color:var(--text-3);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>Week Period: ${p} – ${x}</span>
              ${$!=="all"&&R?`
                <span class="badge blue" style="font-size:11.5px;padding:2px 8px;font-weight:700;">👤 Employee: ${y(R)}</span>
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
                  <option value="all" ${$==="all"?"selected":""}>👥 All Team Members</option>
                  ${s.personnelList.map(F=>`
                    <option value="${F._id}" ${String(F._id)===String($)?"selected":""}>
                      👤 ${y(F.name)} (${y(F.department||F.role||"Member")})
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
            <span class="value" style="font-size:28px;color:var(--green-500)">${L}</span>
          </div>
          <div class="card kpi">
            <span class="label">In Progress</span>
            <span class="value" style="font-size:28px;color:var(--amber-500)">${u}</span>
          </div>
          <div class="card kpi">
            <span class="label">Weekly Completion</span>
            <span class="value" style="font-size:28px;color:var(--brand-600)">${B}%</span>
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
                ${a.map(F=>{const ee=j(F),i=ae(ee,_);return`
                    <tr>
                      <td><strong>${Ba(F)}</strong></td>
                      <td>${ze(F)}</td>
                      <td>${i.total}</td>
                      <td style="color:var(--green-500);font-weight:600">${i.completed}</td>
                      <td>${i.pending+i.inProgress}</td>
                      <td>
                        <div style="display:flex;align-items:center;gap:8px">
                          <div style="flex:1;height:6px;background:var(--border-sm);border-radius:4px;overflow:hidden">
                            <div style="height:100%;background:var(--brand-600);width:${i.percent}%"></div>
                          </div>
                          <span style="font-size:12px;font-weight:600">${i.percent}%</span>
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
              <div style="font-size:22px;font-weight:700">${k.Urgent}</div>
            </div>
            <div class="kpi-box pri-high" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--amber-600)">High</div>
              <div style="font-size:22px;font-weight:700">${k.High}</div>
            </div>
            <div class="kpi-box pri-medium" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--blue-600)">Medium</div>
              <div style="font-size:22px;font-weight:700">${k.Medium}</div>
            </div>
            <div class="kpi-box pri-low" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--green-600)">Low</div>
              <div style="font-size:22px;font-weight:700">${k.Low}</div>
            </div>
          </div>
        </div>

      </div>
    `}function qe(){const a=document.getElementById("btnViewDaily"),p=document.getElementById("btnViewWeekly"),x=document.getElementById("btnViewReport");a&&(a.onclick=()=>{s.viewMode="daily",ie()}),p&&(p.onclick=()=>{s.viewMode="weekly",ie()}),x&&(x.onclick=()=>{s.viewMode="report",ie()});const _=document.getElementById("btnPrevDay"),$=document.getElementById("btnNextDay"),P=document.getElementById("btnJumpToday"),R=document.getElementById("hiddenDateInput"),E=document.getElementById("datePickerBadge");_&&(_.onclick=()=>{s.selectedDate=Kt(s.selectedDate,-1),ie()}),$&&($.onclick=()=>{s.selectedDate=Kt(s.selectedDate,1),ie()}),P&&(P.onclick=()=>{s.selectedDate=He(),ie()}),E&&R&&(E.onclick=()=>{try{typeof R.showPicker=="function"?R.showPicker():R.focus()}catch{R.focus()}},R.onchange=I=>{I.target.value&&(s.selectedDate=I.target.value,ie())});const z=document.getElementById("admTeamSelect");z&&(z.onchange=I=>{s.selectedPersonnelId=I.target.value,ie()});const L=document.getElementById("btnOpenAddTaskModal");L&&(L.onclick=()=>{if(!g&&s.selectedDate<He()){C("Cannot add tasks on previous dates. Please select Today or a future date to schedule a new task.",!0);return}nt()});const u=document.getElementById("btnOpenRecentModal");u&&(u.onclick=()=>{Ne()});const B=document.getElementById("btnPlannerActionsMenu"),k=document.getElementById("plannerActionsDropdown");B&&k&&(B.onclick=I=>{I.stopPropagation(),k.classList.toggle("hidden")},document.addEventListener("click",I=>{!k.contains(I.target)&&I.target!==B&&k.classList.add("hidden")}));const F=document.getElementById("btnActionImport");F&&(F.onclick=()=>{k?.classList.add("hidden"),We()});const ee=document.getElementById("btnActionExportPng");ee&&(ee.onclick=()=>{k?.classList.add("hidden"),me()});const i=document.getElementById("btnActionExportPdf");i&&(i.onclick=()=>{k?.classList.add("hidden"),ye()});const o=document.getElementById("btnActionAdminReport");o&&(o.onclick=()=>{k?.classList.add("hidden"),gt()});const t=document.getElementById("btnActionBackup");t&&(t.onclick=()=>{k?.classList.add("hidden"),ht()});const c=document.getElementById("btnActionSettings");c&&(c.onclick=()=>{k?.classList.add("hidden"),f()})}function pt(a){if(s.viewMode==="daily"){document.querySelectorAll(".filter-pill").forEach(i=>{i.onclick=()=>{s.filterStatus=i.dataset.f,ie()}});const p=document.getElementById("plannerTaskSearchInp");p&&(p.oninput=i=>{const o=i.target.value;s.searchQuery=o;const t=i.target.selectionStart;ie();const c=document.getElementById("plannerTaskSearchInp");if(c&&(c.focus(),t!==null))try{c.setSelectionRange(t,t)}catch{}});const x=document.getElementById("btnClearSearch");x&&(x.onclick=()=>{s.searchQuery="",ie()});const _=document.getElementById("btnFocusAddTask");_&&(_.onclick=()=>{nt(null,s.selectedDate)});const $=document.getElementById("btnEmptyStateAddTask");$&&($.onclick=()=>{nt(null,s.selectedDate)});const P=document.getElementById("quickAddTitleInp"),R=document.getElementById("quickAddCompletionDate"),E=document.getElementById("quickAddPriority"),z=document.getElementById("quickAddCategory"),L=document.getElementById("btnQuickAddSubmit"),u=async()=>{const i=He();if(!g&&s.selectedDate<i){C("Cannot add tasks on previous dates. You can only view, edit, or mark existing tasks complete.",!0);return}const o=(P?.value||"").trim();if(!o){C("Please enter a task title",!0),P?.focus();return}const t=(R?.value||"").trim()||s.selectedDate;if(!g&&t<i){C("Cannot set completion date on a previous date.",!0);return}try{const c={title:o,assignedDate:s.selectedDate,assignedDateStr:s.selectedDate,dateStr:t,completionDate:t,completionDateStr:t,dueDate:t,priority:E?.value||A.defaultPriority,category:z?.value&&!["general","#general"].includes(z.value.toLowerCase())?z.value:"",status:"Pending"};if(m){const q=document.getElementById("quickAddAssignee")?.value;q==="all"?(c.assignAll=!0,c.personnelId="all"):q==="me"||!q?c.personnelId=null:q?c.personnelId=q:s.selectedPersonnelId!=="all"&&(c.personnelId=s.selectedPersonnelId)}const I=await ke("/tasks",c);s.tasks.unshift(I),C("Task added to today's focus! ✨"),P&&(P.value="",P.focus()),ie()}catch(c){C(c.message,!0)}};L&&(L.onclick=u),P&&(P.onkeydown=i=>{i.key==="Enter"&&u()}),document.querySelectorAll('[data-action="toggle-emp-group"]').forEach(i=>{i.onclick=()=>{const o=i.dataset.empKey;s.collapsedEmployees[o]=!s.collapsedEmployees[o],ie()}});const B=document.getElementById("btnToggleEmpGrouping");B&&(B.onclick=()=>{s.groupByEmployee=!s.groupByEmployee,ie()});const k=document.getElementById("btnExpandAllEmp");k&&(k.onclick=()=>{s.collapsedEmployees={},ie()});const F=document.getElementById("btnCollapseAllEmp");F&&(F.onclick=()=>{document.querySelectorAll(".ci360-emp-group-card").forEach(i=>{const o=i.dataset.empKey;o&&(s.collapsedEmployees[o]=!0)}),ie()});const ee=document.getElementById("btnEmptyStateImport");ee&&(ee.onclick=()=>We())}if(s.viewMode==="weekly"){const p=document.getElementById("btnPrevWeek"),x=document.getElementById("btnNextWeek"),_=document.getElementById("btnThisWeek");p&&(p.onclick=()=>{s.selectedDate=Kt(s.selectedDate,-7),ie()}),x&&(x.onclick=()=>{s.selectedDate=Kt(s.selectedDate,7),ie()}),_&&(_.onclick=()=>{s.selectedDate=He(),ie()}),document.querySelectorAll(".day-col-header").forEach($=>{$.onclick=()=>{s.selectedDate=$.dataset.date,s.viewMode="daily",ie()}}),document.querySelectorAll('[data-action="add-day"]').forEach($=>{$.onclick=()=>{nt(null,$.dataset.date)}})}if(s.viewMode==="report"){const p=document.getElementById("selectWeeklyReportEmployee");p&&(p.onchange=$=>{s.reportPersonnelId=$.target.value,ie()});const x=document.getElementById("btnDownloadWeeklyPdf");x&&(x.onclick=()=>ye({personnelId:s.reportPersonnelId||"all"}));const _=document.getElementById("btnOpenAdminReportModal");_&&(_.onclick=()=>gt())}r.querySelectorAll('[data-action="toggle"]').forEach(p=>{p.onclick=async x=>{x.stopPropagation();const _=p.dataset.id;await Ct(_)}}),r.querySelectorAll('[data-action="edit"]').forEach(p=>{p.onclick=x=>{x.stopPropagation();const _=p.dataset.id,$=s.tasks.find(P=>P._id===_);$&&nt($)}}),r.querySelectorAll('[data-action="delete"]').forEach(p=>{p.onclick=async x=>{x.stopPropagation();const _=p.dataset.id;await Ve(_)}}),r.querySelectorAll(".btn-preview-task-att").forEach(p=>{p.onclick=x=>{x.stopPropagation();const _=p.dataset.url,$=p.dataset.name;_&&Ta({url:_,name:$})}}),r.querySelectorAll(".btn-view-task-atts").forEach(p=>{p.onclick=x=>{x.stopPropagation();const _=p.dataset.id,$=s.tasks.find(P=>P._id===_);$&&nt($)}})}async function Ct(a){const p=s.tasks.find(_=>_._id===a);if(!p)return;const x=p.status!=="Completed";try{const _=await tt(`/tasks/${a}/toggle`,{}),$=s.tasks.findIndex(P=>P._id===a);$!==-1&&(s.tasks[$]=_),x?(A.soundEnabled&&ja(),C("Task marked as completed! 🎉")):C("Task reopened as pending."),ie()}catch(_){C(_.message,!0)}}async function Ve(a){const p=s.tasks.find(x=>x._id===a);if(p&&confirm(`Are you sure you want to remove "${p.title}" from your planner?
(It will be safely retained in the database archive.)`))try{await at(`/tasks/${a}`),s.tasks=s.tasks.filter(x=>x._id!==a),C("Task removed from planner (safely stored in database archive)"),ie()}catch(x){C(x.message,!0)}}function nt(a=null,p=null){const x=!!a,_=He(),$=a?a.assignedDateStr||(a.assignedDate?new Date(a.assignedDate).toISOString().slice(0,10):"")||a.dateStr||(a.createdAt?new Date(a.createdAt).toISOString().slice(0,10):s.selectedDate):p&&p>=_?p:s.selectedDate>=_?s.selectedDate:_;a?a.completionDateStr||a.dueDate&&new Date(a.dueDate).toISOString().slice(0,10):p&&p>=_||s.selectedDate>=_&&s.selectedDate;const P=`
      <div class="ci360-planner-modal">
        <div class="ci360-modal-header">
          <h3>${x?"Edit Task":"Add New Task"}</h3>
          <button type="button" class="ci360-modal-close" id="btnModalClose">×</button>
        </div>

        <form id="taskForm" class="ci360-modal-form">
          <!-- Title -->
          <div class="form-group">
            <label for="taskTitle" class="required">Task Title</label>
            <input type="text" id="taskTitle" class="input" placeholder="e.g. Prepare client deck for review" value="${y(a?.title||"")}" required autofocus>
          </div>

          <!-- Description -->
          <div class="form-group">
            <label for="taskDesc">Description / Notes</label>
            <textarea id="taskDesc" class="input" rows="3" placeholder="Key deliverables, context, or checklist details...">${y(a?.description||"")}</textarea>
          </div>

          <!-- Date Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskDate">Assigned Date</label>
              <input type="date" id="taskDate" class="input" value="${$}" ${x||g?"":`min="${_}"`}>
            </div>
            <div class="form-group flex-1">
              <label for="taskCompletionDate">Completion Date</label>
              <input type="date" id="taskCompletionDate" class="input" value="${a?.completionDateStr||(a?.dueDate?new Date(a.dueDate).toISOString().slice(0,10):"")}" ${x||g?"":`min="${_}"`} placeholder="Defaults to that day">
              <small style="color:var(--text-3);font-size:11px;">If left blank, will default to that day (${$})</small>
            </div>
          </div>

          <!-- Priority, Status, Category Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskPriority">Priority</label>
              <select id="taskPriority" class="input">
                <option value="Low" ${a?.priority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${!a&&A.defaultPriority==="Medium"||a?.priority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${!a&&A.defaultPriority==="High"||a?.priority==="High"?"selected":""}>High</option>
                <option value="Urgent" ${a?.priority==="Urgent"?"selected":""}>Urgent</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="taskStatus">Status</label>
              <select id="taskStatus" class="input">
                <option value="Pending" ${a?.status==="Pending"||a?.status==="Todo"||!a?"selected":""}>Pending</option>
                <option value="In Progress" ${a?.status==="In Progress"?"selected":""}>In Progress</option>
                <option value="Completed" ${a?.status==="Completed"?"selected":""}>Completed</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="taskClientName">Client Name</label>
              <input type="text" id="taskClientName" class="input" list="clientOptions" placeholder="Enter or select client name..." value="${y(a?.clientName||(a?.category&&a.category!=="General"?a.category:""))}">
              <datalist id="clientOptions">
                ${(s.clientList||[]).map(h=>`<option value="${y(h.name)}">`).join("")}
                <option value="Internal CI">
              </datalist>
            </div>
          </div>

          <!-- Superadmin Assign To -->
          ${m?`
            <div class="form-group">
              <label for="taskAssignee">Primary Assignee / Owner</label>
              <select id="taskAssignee" class="input">
                <option value="me" ${!a||!a?.personnelId&&!a?.assignAll?"selected":""}>Myself (Admin)</option>
                <option value="all" ${a?.assignAll?"selected":""}>Assign to All Active Team Members</option>
                ${s.personnelList.map(h=>{const G=a?.personnelId?._id===h._id||a?.personnelId===h._id;return`<option value="${h._id}" ${G?"selected":""}>👤 ${y(h.name)} (${y(h.department||h.role||"Member")})</option>`}).join("")}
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
              ${s.personnelList.map(h=>`
                <option value="${h._id}">+ 👤 ${y(h.name)} (${y(h.department||h.role||"Member")})</option>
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
    `,R=Lt(P),E=R.querySelector("#taskForm"),z=R.querySelector("#btnModalClose"),L=R.querySelector("#btnCancelModal"),u=R.querySelector("#btnModalDeleteTask"),B=()=>R.remove();z&&(z.onclick=B),L&&(L.onclick=B),u&&a&&(u.onclick=async()=>{B(),await Ve(a._id)});let k=[];a&&Array.isArray(a.coOwners)&&(k=a.coOwners.map(h=>({personnelId:h.personnelId?._id||h.personnelId||null,userId:h.userId?._id||h.userId||null,name:h.name||h.personnelId?.name||"",role:h.role||h.personnelId?.role||"",department:h.department||h.personnelId?.department||""})).filter(h=>h.personnelId||h.name));const F=R.querySelector("#coOwnersSelectedContainer"),ee=R.querySelector("#taskCoOwnerSelect"),i=R.querySelector("#taskCoOwnerSearchInput"),o=R.querySelector("#taskCoOwnerClearBtn"),t=R.querySelector("#taskCoOwnerDropdownResults"),c=R.querySelector("#coOwnersCountBadge"),I=()=>{c&&(k.length>0?(c.textContent=String(k.length),c.style.display="inline-block"):c.style.display="none")},q=h=>{if(!h||!h._id)return;k.some(X=>String(X.personnelId)===String(h._id))||(k.push({personnelId:h._id,name:h.name,role:h.role||"",department:h.department||""}),T()),i&&(i.value="",o&&(o.style.display="none"),U(""),i.focus())},T=()=>{if(F){if(I(),k.length===0){F.innerHTML='<span style="font-size:11.5px;color:var(--text-4);font-style:italic;">No co-owners added yet</span>';return}F.innerHTML=k.map((h,G)=>`
        <span class="co-owner-chip" style="display:inline-flex;align-items:center;gap:6px;background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);border-radius:16px;padding:3px 10px;font-size:12px;font-weight:600;">
          👤 ${y(h.name)}
          <button type="button" class="btn-remove-co" data-idx="${G}" style="background:transparent;border:none;color:var(--accent);cursor:pointer;font-size:14px;line-height:1;padding:0;margin-left:2px;font-weight:bold;" title="Remove co-owner">×</button>
        </span>
      `).join(""),F.querySelectorAll(".btn-remove-co").forEach(h=>{h.onclick=()=>{const G=parseInt(h.dataset.idx,10);k.splice(G,1),T(),t&&t.style.display!=="none"&&U(i?i.value:"")}})}},U=(h="")=>{if(!t)return;const G=(h||"").toLowerCase().trim(),X=Array.isArray(s.personnelList)?s.personnelList:[],Z=X.filter(V=>{if(!G)return!0;const oe=(V.name||"").toLowerCase(),se=(V.department||"").toLowerCase(),ue=(V.role||"").toLowerCase(),Se=(V.email||"").toLowerCase();return oe.includes(G)||se.includes(G)||ue.includes(G)||Se.includes(G)});if(Z.length===0){t.innerHTML=`
          <div style="padding:14px 16px;font-size:12px;color:var(--text-3);text-align:center;">
            🔍 No team members found matching "<strong>${y(G)}</strong>"
          </div>
        `,t.style.display="block";return}t.innerHTML=Z.map(V=>{const oe=k.some(ue=>String(ue.personnelId)===String(V._id)),se=(V.name||"U").charAt(0).toUpperCase();return`
          <div class="co-owner-result-item ${oe?"already-added":""}" data-id="${V._id}">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <span style="width:26px;height:26px;border-radius:50%;background:rgba(0,112,243,0.12);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;">
                ${se}
              </span>
              <div style="min-width:0;flex:1;">
                <div style="font-weight:600;font-size:12.5px;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  ${y(V.name)}
                </div>
                <div style="font-size:11px;color:var(--text-3);">
                  ${y(V.department||V.role||"Member")}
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
        `}).join(""),t.querySelectorAll(".co-owner-result-item:not(.already-added)").forEach(V=>{V.onclick=oe=>{oe.stopPropagation();const se=V.dataset.id,ue=X.find(Se=>String(Se._id)===String(se));ue&&q(ue)}}),t.style.display="block"};T(),i&&(i.onfocus=()=>{U(i.value)},i.oninput=h=>{const G=h.target.value;o&&(o.style.display=G?"block":"none"),U(G)},i.onkeydown=h=>{if(h.key==="Escape")t&&(t.style.display="none");else if(h.key==="Enter"){h.preventDefault();const G=Array.isArray(s.personnelList)?s.personnelList:[],X=(i.value||"").toLowerCase().trim(),Z=G.find(V=>k.some(se=>String(se.personnelId)===String(V._id))?!1:X?(V.name||"").toLowerCase().includes(X)||(V.department||"").toLowerCase().includes(X):!0);Z&&q(Z)}}),o&&(o.onclick=h=>{h.stopPropagation(),i&&(i.value="",i.focus()),o.style.display="none",U("")});const Q=h=>{const G=R.querySelector(".co-owner-search-box-wrap");G&&!G.contains(h.target)&&t&&(t.style.display="none")};R.addEventListener("click",Q),ee&&(ee.onchange=()=>{const h=ee.value;if(!h)return;const G=s.personnelList.find(X=>String(X._id)===String(h));G&&q(G),ee.value=""}),Pa("task-attachments-uploader",{existing:Array.isArray(a?.attachments)?a.attachments:[]});const O=async h=>{const G=h.clipboardData?.items;if(!G||!G.length)return;const X=[];for(let Z=0;Z<G.length;Z++)if(G[Z].type&&G[Z].type.startsWith("image/")){const V=G[Z].getAsFile();if(V){const oe=V.type.split("/")[1]||"png",ue=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),Se=new File([V],`screenshot-${ue}.${oe}`,{type:V.type});X.push(Se)}}if(X.length>0){h.preventDefault(),C(`Pasting ${X.length} screenshot(s)... 📸`);for(const Z of X)try{const V=await La(Z);if(V){const oe=ma("task-attachments-uploader");za("task-attachments-uploader",[...oe,V]),C("Screenshot attached successfully! 📸")}}catch(V){C("Failed to paste screenshot: "+(V.message||"Error"),!0)}}};R.addEventListener("paste",O),E.onsubmit=async h=>{h.preventDefault();const G=R.querySelector("#taskTitle").value.trim(),X=R.querySelector("#taskDesc").value.trim(),Z=R.querySelector("#taskDate").value||$,oe=R.querySelector("#taskCompletionDate")?.value?.trim()||Z||s.selectedDate,se=R.querySelector("#taskPriority").value,ue=R.querySelector("#taskStatus").value,Se=(R.querySelector("#taskClientName")?.value||R.querySelector("#taskCategory")?.value||"").trim(),te=Se||"",Ee=ma("task-attachments-uploader");if(!G){C("Task title is required",!0);return}if(!x&&!g&&(oe<_||Z<_)){C("Cannot add tasks on previous dates. New tasks can only be scheduled for today or future dates.",!0);return}const Ce={title:G,description:X,assignedDate:Z,assignedDateStr:Z,dateStr:oe,completionDate:oe,completionDateStr:oe,dueDate:oe,startTime:"",dueTime:"",priority:se,status:ue,category:te,clientName:Se,attachments:Ee,coOwners:k};if(m){const ce=R.querySelector("#taskAssignee")?.value;ce==="all"?(Ce.assignAll=!0,Ce.personnelId="all"):!ce||ce==="me"||ce==="myself"||ce==="self"?Ce.personnelId=null:ce&&(Ce.personnelId=ce)}else Ce.personnelId=null;const de=R.querySelector("#btnSaveTask");de.disabled=!0,de.textContent="Saving...";try{if(x){const ce=await Jt(`/tasks/${a._id}`,Ce),fe=s.tasks.findIndex(Be=>Be._id===a._id);fe!==-1&&(s.tasks[fe]=ce),C("Task updated successfully! ✍️")}else{const ce=await ke("/tasks",Ce);Array.isArray(ce.tasks)?ce.tasks.forEach(fe=>s.tasks.unshift(fe)):s.tasks.unshift(ce),C("Task created successfully! ✨")}B(),ie()}catch(ce){C(ce.message,!0),de.disabled=!1,de.textContent=x?"Save Changes":"Create Task"}}}async function Ne(){let a=[],p="all",x="";const $=Lt(`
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
    `),P=$.querySelector("#btnRecentModalClose");P&&(P.onclick=()=>$.remove());const R=$.querySelector("#recentTasksListContainer"),E=$.querySelector("#recentTaskSearch");try{const L=await Me("/tasks/recent");a=Array.isArray(L)?L:s.tasks||[]}catch(L){console.warn("Fallback to local state tasks for recent:",L),a=[...s.tasks||[]].sort((u,B)=>new Date(B.updatedAt||B.createdAt||0)-new Date(u.updatedAt||u.createdAt||0))}const z=()=>{if(!R)return;let L=[...a];if(p==="completed"?(L=L.filter(u=>u.status==="Completed"||u.completedAt),L.sort((u,B)=>new Date(B.completedAt||B.updatedAt||0)-new Date(u.completedAt||u.updatedAt||0))):p==="changed"?(L=L.filter(u=>u.rescheduledFrom||u.dateChangeCount&&u.dateChangeCount>0||u.updatedAt&&u.createdAt&&new Date(u.updatedAt).getTime()-new Date(u.createdAt).getTime()>1e4),L.sort((u,B)=>new Date(B.updatedAt||0)-new Date(u.updatedAt||0))):p==="added"&&L.sort((u,B)=>new Date(B.createdAt||0)-new Date(u.createdAt||0)),x){const u=x.toLowerCase();L=L.filter(B=>B.title&&B.title.toLowerCase().includes(u)||B.description&&B.description.toLowerCase().includes(u)||B.clientName&&B.clientName.toLowerCase().includes(u)||B.personnelId?.name&&B.personnelId.name.toLowerCase().includes(u)||B.createdBy?.name&&B.createdBy.name.toLowerCase().includes(u))}if(!L.length){R.innerHTML=`
          <div style="text-align:center;padding:48px 20px;color:var(--text-4);">
            <div style="font-size:32px;margin-bottom:8px;">🔍</div>
            <div style="font-size:14px;font-weight:600;color:var(--text-2);">No matching recent tasks found</div>
            <div style="font-size:12px;margin-top:4px;">Try selecting another filter or adjusting your search term.</div>
          </div>
        `;return}R.innerHTML=L.map(u=>{const B=u.status==="Completed",k=ze(u.assignedDateStr||u.assignedDate||(u.createdAt?new Date(u.createdAt).toISOString().slice(0,10):"")),F=ze(u.completionDateStr||u.completionDate||u.dueDate||""),ee=u.updatedAt?new Date(u.updatedAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";u.createdAt&&new Date(u.createdAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});const i=u.createdBy?.name||(typeof u.createdBy=="string"?u.createdBy:""),o=u.personnelId?.name||u.userId?.name||"",t=Array.isArray(u.attachments)&&u.attachments.length>0;return`
          <div class="recent-task-row">
            <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
              <span class="status-dot" style="width:10px;height:10px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${B?"#10b981":u.status==="In Progress"?"#3b82f6":"#f59e0b"};box-shadow:0 0 6px ${B?"rgba(16,185,129,0.5)":u.status==="In Progress"?"rgba(59,130,246,0.5)":"rgba(245,158,11,0.5)"};"></span>
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <span style="font-size:13.5px;font-weight:700;color:var(--text-1);${B?"text-decoration:line-through;color:var(--text-3);":""}">${y(u.title)}</span>
                  <span class="ci360-badge priority-${(u.priority||"medium").toLowerCase()}" style="font-size:10px;padding:2px 6px;">${y(u.priority||"Medium")}</span>
                  <span class="ci360-badge" style="font-size:10px;padding:2px 6px;background:${B?"rgba(16,185,129,0.1)":"rgba(59,130,246,0.1)"};color:${B?"#10b981":"#3b82f6"};">${B?"Completed":y(u.status)||"Pending"}</span>
                  ${u.clientName?`<span class="ci360-badge" style="background:rgba(16,185,129,0.1);color:#10b981;font-size:10px;padding:2px 6px;">🏢 ${y(u.clientName)}</span>`:""}
                  ${t?`<span class="ci360-badge" style="background:rgba(59,130,246,0.12);color:#2563eb;font-size:10px;padding:2px 6px;">📎 ${u.attachments.length} file(s)</span>`:""}
                </div>

                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--text-3);">
                  ${u.rescheduledFrom?`
                    <span style="color:#d97706;font-weight:600;">🔄 Rescheduled: ${ze(u.rescheduledFrom)} ➔ ${F}</span>
                  `:`
                    <span>📅 Due: ${F||k}</span>
                  `}
                  ${i?`<span>✍️ By: <strong>${y(i)}</strong></span>`:""}
                  ${o?`<span>👤 Assigned: <strong>${y(o)}</strong></span>`:""}
                  ${ee?`<span style="color:var(--text-4);">🕒 Updated ${ee}</span>`:""}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <button type="button" class="btn secondary small btn-open-recent-task" data-id="${u._id}" style="padding:5px 12px;font-size:11.5px;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                <span>✏️ Edit</span>
              </button>
            </div>
          </div>
        `}).join(""),R.querySelectorAll(".btn-open-recent-task").forEach(u=>{u.onclick=()=>{const B=u.dataset.id,k=a.find(F=>String(F._id)===String(B))||s.tasks.find(F=>String(F._id)===String(B));k&&($.remove(),nt(k))}})};z(),$.querySelectorAll(".recent-tab-btn").forEach(L=>{L.onclick=()=>{$.querySelectorAll(".recent-tab-btn").forEach(u=>u.classList.remove("active")),L.classList.add("active"),p=L.dataset.tab,z()}}),E&&(E.oninput=L=>{x=L.target.value.trim(),z()})}function We(){let a=[];const p=`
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
              <input type="date" id="importTargetDate" class="input" value="${!g&&s.selectedDate<He()?He():s.selectedDate}" ${g?"":`min="${He()}"`}>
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
    `,x=Lt(p),_=()=>x.remove();x.querySelector("#btnImportClose").onclick=_,x.querySelector("#btnCancelImport").onclick=_;const $=x.querySelector("#importTextarea"),P=x.querySelector("#importFileInput"),R=x.querySelector("#importDropzone"),E=x.querySelector("#previewListArea"),z=x.querySelector("#previewCountLabel"),L=x.querySelector("#btnConfirmImport"),u=x.querySelector("#importFileInfo");function B(F){if(!F)return[];const ee=F.split(/\r?\n/),i=[];for(let o of ee)o=o.trim(),o&&(o=o.replace(/^-\s*\[\s*[xX ]?\s*\]\s*/,""),o=o.replace(/^[-*•]\s+/,""),o=o.replace(/^\d+[\.\)]\s+/,""),o=o.trim(),o&&i.push(o));return i}function k(){const F=$.value,ee=B(F),i=x.querySelector("#importTargetDate").value,o=j(i),t=new Set(o.map(c=>(c.title||"").trim().toLowerCase()));a=[];for(const c of ee){const I=t.has(c.toLowerCase());a.push({title:c,isDuplicate:I})}if(z.textContent=`Preview (${a.length} ${a.length===1?"task":"tasks"} found)`,L.disabled=a.length===0,L.textContent=`Import ${a.length} ${a.length===1?"Task":"Tasks"}`,a.length===0){E.innerHTML='<div style="padding:16px;text-align:center;color:var(--text-4);font-size:12px">No tasks found. Paste text above to preview.</div>';return}E.innerHTML=a.map((c,I)=>`
        <div class="preview-item ${c.isDuplicate?"is-duplicate":""}">
          <span class="preview-index">${I+1}.</span>
          <span class="preview-title">${y(c.title)}</span>
          ${c.isDuplicate?'<span class="badge overdue-badge" style="font-size:10px">Already on this date</span>':""}
        </div>
      `).join("")}$.oninput=k,R.onclick=()=>P.click(),P.onchange=F=>{const ee=F.target.files[0];if(!ee)return;u.textContent=`File selected: ${ee.name} (${Math.round(ee.size/1024)} KB)`;const i=new FileReader;i.onload=o=>{$.value=o.target.result,k()},i.readAsText(ee)},R.ondragover=F=>{F.preventDefault(),R.classList.add("dragover")},R.ondragleave=()=>R.classList.remove("dragover"),R.ondrop=F=>{F.preventDefault(),R.classList.remove("dragover");const ee=F.dataTransfer.files[0];if(ee&&(ee.type==="text/plain"||ee.name.endsWith(".txt"))){u.textContent=`File dropped: ${ee.name}`;const i=new FileReader;i.onload=o=>{$.value=o.target.result,k()},i.readAsText(ee)}else C("Please drop a valid .txt plain-text file",!0)},L.onclick=async()=>{if(a.length===0)return;L.disabled=!0,L.textContent="Importing...";const F=x.querySelector("#importTargetDate").value;if(!g&&F<He()){C("Cannot import tasks for previous dates. Target date must be today or later.",!0),L.disabled=!1,L.textContent=`Import ${a.length} ${a.length===1?"Task":"Tasks"}`;return}const ee=x.querySelector("#importPriority").value,i=x.querySelector("#importCategory").value.trim()||"General",o={date:F,tasks:a.map(t=>({title:t.title,priority:ee,category:i,status:"Pending"}))};m&&s.selectedPersonnelId!=="all"&&(o.personnelId=s.selectedPersonnelId);try{const t=await ke("/tasks/bulk-import",o);Array.isArray(t.tasks)&&t.tasks.forEach(c=>s.tasks.unshift(c)),C(`Imported ${t.importedCount} tasks successfully! (${t.skippedCount} skipped duplicates)`),_(),s.selectedDate=F,ie()}catch(t){C(t.message,!0),L.disabled=!1,L.textContent="Retry Import"}}}async function me(){const a=j(s.selectedDate),p=ae(a,He()),x=Dt(s.selectedDate),_=2,$=800,P=160,R=90,E=74,z=70,L=Math.max(120,a.length*E),u=P+R+L+z,B=document.createElement("canvas");B.width=$*_,B.height=u*_;const k=B.getContext("2d");k.scale(_,_);const F=document.documentElement.getAttribute("data-theme")==="dark",ee=F?"#020713":"#F0F6FF",i=F?"#081226":"#FFFFFF",o=F?"rgba(56, 189, 248, 0.16)":"#E2E8F0",t=F?"#F8FAFC":"#0F172A",c=F?"#8EA4C8":"#475569",I="#0070F3",q="#10B981",T="#F59E0B";k.fillStyle=ee,k.fillRect(0,0,$,u),k.fillStyle=i,rt(k,24,20,$-48,P-30,16),k.fill(),k.strokeStyle=o,k.lineWidth=1,k.stroke(),k.fillStyle=I,k.font="bold 12px Inter, sans-serif",k.fillText("CI360 INTELLIGENCE SUITE · DAILY PLANNER",44,52),k.fillStyle=t,k.font='bold 22px "Plus Jakarta Sans", Inter, sans-serif',k.fillText(x,44,86),k.fillStyle=c,k.font="13px Inter, sans-serif",k.fillText(`Planned focus list · ${p.completed} of ${p.total} tasks completed (${p.percent}%)`,44,114);const U=P+6;k.fillStyle=i,rt(k,24,U,$-48,R-16,12),k.fill(),k.stroke();const Q=[{label:"TOTAL TASKS",val:String(p.total),color:t},{label:"COMPLETED",val:String(p.completed),color:q},{label:"IN PROGRESS",val:String(p.inProgress),color:T},{label:"PENDING",val:String(p.pending),color:c},{label:"PROGRESS",val:`${p.percent}%`,color:I}],O=($-48)/Q.length;Q.forEach((X,Z)=>{const V=24+Z*O+20;k.fillStyle=X.color,k.font="bold 20px Inter, sans-serif",k.fillText(X.val,V,U+36),k.fillStyle=c,k.font="10px Inter, sans-serif",k.fillText(X.label,V,U+54)});const h=U+R;k.fillStyle=i,rt(k,24,h,$-48,L+10,16),k.fill(),k.stroke(),a.length===0?(k.fillStyle=c,k.font="14px Inter, sans-serif",k.textAlign="center",k.fillText("No scheduled tasks recorded for this date.",$/2,h+60),k.textAlign="left"):a.forEach((X,Z)=>{const V=h+16+Z*E,oe=X.status==="Completed";k.beginPath(),k.arc(48,V+14,10,0,Math.PI*2),oe?(k.fillStyle=q,k.fill(),k.strokeStyle="#FFFFFF",k.lineWidth=2,k.beginPath(),k.moveTo(44,V+14),k.lineTo(47,V+17),k.lineTo(52,V+11),k.stroke()):(k.strokeStyle=o,k.lineWidth=2,k.stroke()),k.fillStyle=oe?c:t,k.font=`${oe?"normal":"500"} 14px Inter, sans-serif`;const se=X.title.length>55?X.title.slice(0,52)+"...":X.title;if(k.fillText(se,70,V+18),oe){const fe=k.measureText(se);k.strokeStyle=c,k.lineWidth=1.2,k.beginPath(),k.moveTo(70,V+14),k.lineTo(70+fe.width,V+14),k.stroke()}const ue=X.priority||"Medium";let Se="#E2E8F0",te="#334155";ue==="Urgent"?(Se="#FEE2E2",te="#DC2626"):ue==="High"?(Se="#FEF3C7",te="#D97706"):ue==="Low"&&(Se="#ECFDF5",te="#059669"),k.fillStyle=Se,rt(k,$-150,V+4,60,20,10),k.fill(),k.fillStyle=te,k.font="bold 10px Inter, sans-serif",k.fillText(ue,$-138,V+18);const Ee=X.createdByName||X.createdBy?.name||(X.createdBy?.email?X.createdBy.email.split("@")[0]:"")||X.personnelId?.name||X.userId?.name||"Member",Ce=X.completionDateStr||X.dateStr||"",de=[];de.push(`✍️ Added by: ${Ee}`),Ce&&de.push(`📅 Due: ${ze(Ce)}`),X.dueTime&&de.push(`🕒 ${X.dueTime}`),X.category&&X.category!=="General"&&de.push(`#${X.category}`);const ce=de.join("   ·   ");k.fillStyle=c,k.font="11px Inter, sans-serif",k.fillText(ce,70,V+36),Z<a.length-1&&(k.strokeStyle=o,k.lineWidth=.6,k.beginPath(),k.moveTo(40,V+54),k.lineTo($-40,V+54),k.stroke())});const G=u-35;k.fillStyle=c,k.font="11px Inter, sans-serif",k.fillText(`Generated by CI360 Productivity Suite · Dayfolio Native Module · ${new Date().toLocaleDateString()}`,44,G);try{const X=B.toDataURL("image/png"),Z=document.createElement("a");Z.href=X,Z.download=`ci360-daily-planner-${s.selectedDate}.png`,document.body.appendChild(Z),Z.click(),Z.remove(),C("Daily Planner image exported! 🖼️")}catch(X){C("Failed to export image: "+X.message,!0)}}function rt(a,p,x,_,$,P){a.beginPath(),a.moveTo(p+P,x),a.lineTo(p+_-P,x),a.quadraticCurveTo(p+_,x,p+_,x+P),a.lineTo(p+_,x+$-P),a.quadraticCurveTo(p+_,x+$,p+_-P,x+$),a.lineTo(p+P,x+$),a.quadraticCurveTo(p,x+$,p,x+$-P),a.lineTo(p,x+P),a.quadraticCurveTo(p,x,p+P,x),a.closePath()}function ye(a={}){const p=Bt(s.selectedDate,A.weekStartsOn),x=Dt(p[0]),_=Dt(p[6]),$=He();let P=s.tasks.filter(i=>{if(i.isDeleted===!0)return!1;const o=i.completionDateStr||i.dateStr||(i.dueDate?new Date(i.dueDate).toISOString().slice(0,10):""),t=i.assignedDateStr||(i.assignedDate?new Date(i.assignedDate).toISOString().slice(0,10):"")||o;return a.scope==="today"?o===$||t===$:a.scope==="all"?!0:i.status==="In Progress"&&t&&o?p.some(c=>c>=t&&c<=o):p.includes(o)||p.includes(t)});a.personnelId&&a.personnelId!=="all"&&(P=P.filter(i=>{const o=String(i.personnelId?._id||i.personnelId||""),t=Array.isArray(i.coOwners)&&i.coOwners.some(c=>String(c.personnelId?._id||c.personnelId||c.userId?._id||c.userId||"")===String(a.personnelId));return o===String(a.personnelId)||t})),a.status&&a.status!=="all"&&(P=P.filter(i=>i.status===a.status));const R=P.length,E=P.filter(i=>i.status==="Completed").length,z=P.filter(i=>i.status==="In Progress").length,L=R>0?Math.round(E/R*100):0,u=window.open("","_blank");if(!u){C("Pop-up blocked. Please allow pop-ups to print the PDF report.",!0);return}const B=a.title||(a.isAdminReport?"CI360 Admin Detailed Executive Report":"Weekly Productivity Report"),k=a.scope==="today"?`Date: ${Dt($)}`:a.scope==="all"?"All Active & Historical Tasks":`${x} – ${_}`;let F="";if(a.personnelId&&a.personnelId!=="all"){const i=s.personnelList.find(o=>String(o._id)===String(a.personnelId));i&&(F=`👤 Employee: ${i.name} (${i.department||i.role||"Member"})`)}const ee=`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${y(B)} — ${k}</title>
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
            <h1>${y(B)}</h1>
            <div class="period">
              ${k}
              ${F?`<span class="filter-tag" style="background:#dbeafe;color:#1e40af;font-weight:700;">${y(F)}</span>`:""}
              ${a.filterSummary?`<span class="filter-tag">${y(a.filterSummary)}</span>`:""}
            </div>
          </div>
          <div style="text-align:right" class="no-print">
            <button onclick="window.print()" style="padding:8px 16px;background:#0070F3;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;font-size:13px;box-shadow:0 2px 4px rgba(0,112,243,0.3);">🖨️ Print / Save as PDF</button>
          </div>
        </div>

        <div class="kpis">
          <div class="kpi">
            <div class="kpi-label">Total Tasks</div>
            <div class="kpi-num">${R}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Completed</div>
            <div class="kpi-num" style="color:#10b981">${E}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">In Progress</div>
            <div class="kpi-num" style="color:#f59e0b">${z}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Completion Rate</div>
            <div class="kpi-num" style="color:#0070F3">${L}%</div>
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
            ${P.length===0?`
              <tr><td colspan="7" style="text-align:center;padding:30px;color:#94a3b8;font-weight:600">No scheduled tasks match the selected criteria.</td></tr>
            `:P.map(i=>{const o=i.completionDateStr||i.dateStr||(i.dueDate?new Date(i.dueDate).toISOString().slice(0,10):"—"),t=i.assignedDateStr||(i.assignedDate?new Date(i.assignedDate).toISOString().slice(0,10):""),c=i.status==="In Progress"&&t&&o&&t!==o?`${ze(t)} ➔ ${ze(o)}`:ze(o),I=i.jobId?.preferredPersonName||i.jobId?.assignments&&i.jobId.assignments[0]?.personId?.name||i.personnelId?.name||i.userId?.name||i.createdByName||"—",q=i.clientId?.name||i.jobId?.clientId?.name||i.clientId?.company||""||"—",T=i.description?y(i.description):'<span style="color:#cbd5e1">—</span>',U=Array.isArray(i.coOwners)&&i.coOwners.length>0?i.coOwners.map(G=>G.name).filter(Boolean).join(", "):"",Q=(i.priority||"medium").toLowerCase(),O=Q==="urgent"?"badge-urgent":Q==="high"?"badge-high":Q==="low"?"badge-low":"badge-med",h=(i.status||"pending").toLowerCase().replace(/\s+/g,"-");return`
                <tr>
                  <td><strong>${c}</strong></td>
                  <td><span class="client-tag">${y(q)}</span></td>
                  <td>
                    <span class="owner-tag">${y(I)}</span>
                    ${U?`<span class="co-owner-sub">👥 Co: ${y(U)}</span>`:""}
                  </td>
                  <td><strong>${y(i.title)}</strong></td>
                  <td><div class="desc-text">${T}</div></td>
                  <td><span class="badge ${O}">${y(i.priority||"Medium")}</span></td>
                  <td><span class="status-tag status-${h}">${y(i.status||"Pending")}</span></td>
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
    `;u.document.write(ee),u.document.close(),C("Report generated for printing & PDF download! 📄")}function gt(){const a=He(),p=Bt(s.selectedDate,A.weekStartsOn),x=ze(p[0]),_=ze(p[6]),$=`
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
              <option value="week" selected>Current Week (${x} – ${_})</option>
              <option value="today">Today Only (${ze(a)})</option>
              <option value="all">All Available Tasks</option>
            </select>
          </div>

          <!-- Employee Filter -->
          <div class="form-group">
            <label for="admRepPersonnel">Filter by Employee / Person</label>
            <select id="admRepPersonnel" class="input">
              <option value="all" ${!s.reportPersonnelId||s.reportPersonnelId==="all"?"selected":""}>👥 All Team Members</option>
              ${s.personnelList.map(k=>`
                <option value="${k._id}" ${String(k._id)===String(s.reportPersonnelId)?"selected":""}>👤 ${y(k.name)} (${y(k.department||k.role||"Member")})</option>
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
    `,P=Lt($),R=P.querySelector("#btnAdminRepClose"),E=P.querySelector("#btnAdminRepCancel"),z=P.querySelector("#btnAdminRepPdf"),L=P.querySelector("#btnAdminRepCsv"),u=()=>P.remove();R&&(R.onclick=u),E&&(E.onclick=u);const B=()=>{const k=P.querySelector("#admRepScope")?.value||"week",F=P.querySelector("#admRepPersonnel")?.value||"all",ee=P.querySelector("#admRepStatus")?.value||"all";let i="";if(F!=="all"){const o=s.personnelList.find(t=>String(t._id)===String(F));o&&(i+=`Person: ${o.name} · `)}return ee!=="all"&&(i+=`Status: ${ee}`),{scope:k,personnelId:F,status:ee,filterSummary:i.replace(/\s*·\s*$/,"")}};z&&(z.onclick=()=>{const k=B();u(),ye({...k,isAdminReport:!0,title:"CI360 Admin Detailed Executive Task Report"})}),L&&(L.onclick=()=>{const k=B();u(),ut(k)})}function ut(a={}){const p=Bt(s.selectedDate,A.weekStartsOn),x=He();let _=s.tasks.filter(u=>{if(u.isDeleted===!0)return!1;const B=u.completionDateStr||u.dateStr||(u.dueDate?new Date(u.dueDate).toISOString().slice(0,10):""),k=u.assignedDateStr||(u.assignedDate?new Date(u.assignedDate).toISOString().slice(0,10):"")||B;return a.scope==="today"?B===x||k===x:a.scope==="all"?!0:u.status==="In Progress"&&k&&B?p.some(F=>F>=k&&F<=B):p.includes(B)||p.includes(k)});a.personnelId&&a.personnelId!=="all"&&(_=_.filter(u=>{const B=String(u.personnelId?._id||u.personnelId||""),k=Array.isArray(u.coOwners)&&u.coOwners.some(F=>String(F.personnelId?._id||F.personnelId||"")===String(a.personnelId));return B===String(a.personnelId)||k})),a.status&&a.status!=="all"&&(_=_.filter(u=>u.status===a.status));const $=["Date","Client Name","Job Owner","Primary Assignee","Co-Owners","Task Title","Description","Priority","Category","Status","Created By"],P=_.map(u=>{const B=u.completionDateStr||u.dateStr||(u.dueDate?new Date(u.dueDate).toISOString().slice(0,10):""),k=u.jobId?.preferredPersonName||u.jobId?.assignments&&u.jobId.assignments[0]?.personId?.name||u.personnelId?.name||u.userId?.name||u.createdByName||"",F=u.clientId?.name||u.jobId?.clientId?.name||u.clientId?.company||"",ee=u.personnelId?.name||u.userId?.name||"",i=Array.isArray(u.coOwners)?u.coOwners.map(Q=>Q.name).filter(Boolean).join("; "):"",o=u.title||"",t=u.description||"",c=u.priority||"Medium",I=u.category||"General",q=u.status||"Pending",T=u.createdByName||u.createdBy?.name||"",U=Q=>`"${String(Q||"").replace(/"/g,'""').replace(/\r?\n/g," ")}"`;return[U(B),U(F),U(k),U(ee),U(i),U(o),U(t),U(c),U(I),U(q),U(T)].join(",")}),R="\uFEFF"+[$.join(","),...P].join(`\r
`),E=new Blob([R],{type:"text/csv;charset=utf-8;"}),z=URL.createObjectURL(E),L=document.createElement("a");L.href=z,L.download=`ci360-admin-report-${x}.csv`,document.body.appendChild(L),L.click(),document.body.removeChild(L),URL.revokeObjectURL(z),C("Admin CSV report downloaded! 📊")}function ht(){const p=Lt(`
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
    `),x=()=>p.remove();p.querySelector("#btnBackupClose").onclick=x;const _=p.querySelector("#btnDownloadBackupJson");_.onclick=async()=>{_.disabled=!0,_.textContent="Generating backup...";try{const L=await Me("/tasks/backup"),u=new Blob([JSON.stringify(L,null,2)],{type:"application/json"}),B=URL.createObjectURL(u),k=document.createElement("a");k.href=B,k.download=`ci360-planner-backup-${He()}.json`,document.body.appendChild(k),k.click(),k.remove(),C("Planner backup downloaded successfully! 💾")}catch(L){C("Backup export failed: "+L.message,!0)}finally{_.disabled=!1,_.textContent="Download JSON Backup"}};const $=p.querySelector("#restoreFileInput"),P=p.querySelector("#restorePreviewArea"),R=p.querySelector("#restoreCountText"),E=p.querySelector("#btnExecuteRestore");let z=null;$.onchange=L=>{const u=L.target.files[0];if(!u)return;const B=new FileReader;B.onload=k=>{try{const F=JSON.parse(k.target.result),ee=Array.isArray(F.tasks)?F.tasks:Array.isArray(F)?F:null;if(!ee||ee.length===0){C("Invalid backup file: No tasks found",!0);return}z=ee,P.style.display="block",R.textContent=`Valid backup: ${ee.length} tasks ready to restore.`,E.disabled=!1}catch(F){C("Error parsing JSON backup file: "+F.message,!0),P.style.display="none",E.disabled=!0}},B.readAsText(u)},E.onclick=async()=>{if(!z||z.length===0)return;E.disabled=!0,E.textContent="Restoring...";const L=p.querySelector('input[name="restoreMode"]:checked')?.value||"merge";try{const u=await ke("/tasks/restore",{tasks:z,mode:L});C(`Restored ${u.restoredCount} tasks! (${u.skippedCount} skipped) ✨`),x(),await J()}catch(u){C("Restore failed: "+u.message,!0),E.disabled=!1,E.textContent="Retry Restore"}}}function f(){const a=`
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
    `,p=Lt(a),x=()=>p.remove();p.querySelector("#btnSettingsClose").onclick=x,p.querySelector("#btnCancelSettings").onclick=x;const _=p.querySelector("#btnPlannerTestNotif");_&&(_.onclick=async()=>{if("Notification"in window&&Notification.permission!=="granted"&&!await requestNotificationPermission()){Notification.permission==="denied"?alert(`Notifications are blocked by your browser.

In Brave or Chrome, click the lock or shield icon on the left of the address bar, set Notifications to "Allow", and reload.`):C("Please grant notification permission in your browser.",!0);return}localStorage.setItem("ci360_notif_enabled","true");const $=p.querySelector("#setNotifEnabled");$&&($.checked=!0);const P=p.querySelector("#plannerNotifStatusLabel");P&&(P.textContent="🟢 Active on this laptop"),await triggerSystemNotification({title:"CI360 Planner Alert 🔔",message:"Laptop & browser notifications are active and ready!",id:"ci360-planner-test-"+Date.now()}),C("Test notification sent to your laptop/browser! 🔔")}),p.querySelector("#settingsForm").onsubmit=$=>{$.preventDefault(),A.displayName=p.querySelector("#setDisplayName").value.trim()||"Daily Planner",A.weekStartsOn=Number(p.querySelector("#setWeekStart").value),A.defaultPriority=p.querySelector("#setDefaultPriority").value,A.density=p.querySelector("#setDensity").value,A.soundEnabled=p.querySelector("#setSound").checked;const P=p.querySelector("#setNotifEnabled")?.checked;localStorage.setItem("ci360_notif_enabled",P?"true":"false"),P&&"Notification"in window&&Notification.permission==="default"&&requestNotificationPermission(),qa(A),C("Planner preferences saved! ⚙️"),x(),ie()}}}function Ra(){if(document.getElementById("ci360-planner-styles"))return;const r=document.createElement("style");r.id="ci360-planner-styles",r.textContent=`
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
  `,document.head.appendChild(r)}function Na(r){return r!==null?{comment:r,variations:[]}:{variations:[]}}function Oa(r,n,e,d,w){const m={move:r,variations:w};return n&&(m.suffix=n),e&&(m.nag=e),d!==null&&(m.comment=d),m}function Ua(...r){const[n,...e]=r;let d=n;for(const w of e)w!==null&&(d.variations=[w,...w.variations],w.variations=[],d=w);return n}function Ha(r,n){if(n.marker&&n.marker.comment){let e=n.root;for(;;){const d=e.variations[0];if(!d){e.comment=n.marker.comment;break}e=d}}return{headers:r,root:n.root,result:(n.marker&&n.marker.result)??void 0}}function Ga(r,n){function e(){this.constructor=r}e.prototype=n.prototype,r.prototype=new e}function zt(r,n,e,d){var w=Error.call(this,r);return Object.setPrototypeOf&&Object.setPrototypeOf(w,zt.prototype),w.expected=n,w.found=e,w.location=d,w.name="SyntaxError",w}Ga(zt,Error);function oa(r,n,e){return e=e||" ",r.length>n?r:(n-=r.length,e+=e.repeat(n),r+e.slice(0,n))}zt.prototype.format=function(r){var n="Error: "+this.message;if(this.location){var e=null,d;for(d=0;d<r.length;d++)if(r[d].source===this.location.source){e=r[d].text.split(/\r\n|\n|\r/g);break}var w=this.location.start,m=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(w):w,g=this.location.source+":"+m.line+":"+m.column;if(e){var A=this.location.end,s=oa("",m.line.toString().length," "),J=e[w.line-1],M=w.line===A.line?A.column:J.length+1,j=M-w.column||1;n+=`
 --> `+g+`
`+s+` |
`+m.line+" | "+J+`
`+s+" | "+oa("",w.column-1," ")+oa("",j,"^")}else n+=`
 at `+g}return n};zt.buildMessage=function(r,n){var e={literal:function(J){return'"'+w(J.text)+'"'},class:function(J){var M=J.parts.map(function(j){return Array.isArray(j)?m(j[0])+"-"+m(j[1]):m(j)});return"["+(J.inverted?"^":"")+M.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(J){return J.description}};function d(J){return J.charCodeAt(0).toString(16).toUpperCase()}function w(J){return J.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(M){return"\\x0"+d(M)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(M){return"\\x"+d(M)})}function m(J){return J.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(M){return"\\x0"+d(M)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(M){return"\\x"+d(M)})}function g(J){return e[J.type](J)}function A(J){var M=J.map(g),j,W;if(M.sort(),M.length>0){for(j=1,W=1;j<M.length;j++)M[j-1]!==M[j]&&(M[W]=M[j],W++);M.length=W}switch(M.length){case 1:return M[0];case 2:return M[0]+" or "+M[1];default:return M.slice(0,-1).join(", ")+", or "+M[M.length-1]}}function s(J){return J?'"'+w(J)+'"':"end of input"}return"Expected "+A(r)+" but "+s(n)+" found."};function Wa(r,n){n=n!==void 0?n:{};var e={},d=n.grammarSource,w={pgn:_e},m=_e,g="[",A='"',s="]",J=".",M="O-O-O",j="O-O",W="0-0-0",ae="0-0",ie="$",$e="{",Je="}",ot=";",dt="(",Ft=")",ct="1-0",qe="0-1",pt="1/2-1/2",Ct="*",Ve=/^[a-zA-Z]/,nt=/^[^"]/,Ne=/^[0-9]/,We=/^[.]/,me=/^[a-zA-Z1-8\-=]/,rt=/^[+#]/,ye=/^[!?]/,gt=/^[^}]/,ut=/^[^\r\n]/,ht=/^[ \t\r\n]/,f=Ie("tag pair"),a=he("[",!1),p=he('"',!1),x=he("]",!1),_=Ie("tag name"),$=Pe([["a","z"],["A","Z"]],!1,!1),P=Ie("tag value"),R=Pe(['"'],!0,!1),E=Ie("move number"),z=Pe([["0","9"]],!1,!1),L=he(".",!1),u=Pe(["."],!1,!1),B=Ie("standard algebraic notation"),k=he("O-O-O",!1),F=he("O-O",!1),ee=he("0-0-0",!1),i=he("0-0",!1),o=Pe([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),t=Pe(["+","#"],!1,!1),c=Ie("suffix annotation"),I=Pe(["!","?"],!1,!1),q=Ie("NAG"),T=he("$",!1),U=Ie("brace comment"),Q=he("{",!1),O=Pe(["}"],!0,!1),h=he("}",!1),G=Ie("rest of line comment"),X=he(";",!1),Z=Pe(["\r",`
`],!0,!1),V=Ie("variation"),oe=he("(",!1),se=he(")",!1),ue=Ie("game termination marker"),Se=he("1-0",!1),te=he("0-1",!1),Ee=he("1/2-1/2",!1),Ce=he("*",!1),de=Ie("whitespace"),ce=Pe([" ","	","\r",`
`],!1,!1),fe=function(S,l){return Ha(S,l)},Be=function(S){return Object.fromEntries(S)},Oe=function(S,l){return[S,l]},be=function(S,l){return{root:S,marker:l}},je=function(S,l){return Ua(Na(S),...l.flat())},Re=function(S,l,v,K,ne){return Oa(S,l,v,K,ne)},Te=function(S){return S},Ae=function(S){return S.replace(/[\r\n]+/g," ")},Le=function(S){return S.trim()},D=function(S){return S},N=function(S,l){return{result:S,comment:l}},b=n.peg$currPos|0,le=[{line:1,column:1}],re=b,Fe=n.peg$maxFailExpected||[],H=n.peg$silentFails|0,ve;if(n.startRule){if(!(n.startRule in w))throw new Error(`Can't start parsing from rule "`+n.startRule+'".');m=w[n.startRule]}function he(S,l){return{type:"literal",text:S,ignoreCase:l}}function Pe(S,l,v){return{type:"class",parts:S,inverted:l,ignoreCase:v}}function bt(){return{type:"end"}}function Ie(S){return{type:"other",description:S}}function De(S){var l=le[S],v;if(l)return l;if(S>=le.length)v=le.length-1;else for(v=S;!le[--v];);for(l=le[v],l={line:l.line,column:l.column};v<S;)r.charCodeAt(v)===10?(l.line++,l.column=1):l.column++,v++;return le[S]=l,l}function we(S,l,v){var K=De(S),ne=De(l),xe={source:d,start:{offset:S,line:K.line,column:K.column},end:{offset:l,line:ne.line,column:ne.column}};return xe}function Y(S){b<re||(b>re&&(re=b,Fe=[]),Fe.push(S))}function Ue(S,l,v){return new zt(zt.buildMessage(S,l),S,l,v)}function _e(){var S,l,v;return S=b,l=Qe(),v=ea(),S=fe(l,v),S}function Qe(){var S,l,v;for(S=b,l=[],v=xt();v!==e;)l.push(v),v=xt();return v=Ze(),S=Be(l),S}function xt(){var S,l,v,K,ne,xe,st;return H++,S=b,Ze(),r.charCodeAt(b)===91?(l=g,b++):(l=e,H===0&&Y(a)),l!==e?(Ze(),v=Ut(),v!==e?(Ze(),r.charCodeAt(b)===34?(K=A,b++):(K=e,H===0&&Y(p)),K!==e?(ne=Ht(),r.charCodeAt(b)===34?(xe=A,b++):(xe=e,H===0&&Y(p)),xe!==e?(Ze(),r.charCodeAt(b)===93?(st=s,b++):(st=e,H===0&&Y(x)),st!==e?S=Oe(v,ne):(b=S,S=e)):(b=S,S=e)):(b=S,S=e)):(b=S,S=e)):(b=S,S=e),H--,S===e&&H===0&&Y(f),S}function Ut(){var S,l,v;if(H++,S=b,l=[],v=r.charAt(b),Ve.test(v)?b++:(v=e,H===0&&Y($)),v!==e)for(;v!==e;)l.push(v),v=r.charAt(b),Ve.test(v)?b++:(v=e,H===0&&Y($));else l=e;return l!==e?S=r.substring(S,b):S=l,H--,S===e&&(l=e,H===0&&Y(_)),S}function Ht(){var S,l,v;for(H++,S=b,l=[],v=r.charAt(b),nt.test(v)?b++:(v=e,H===0&&Y(R));v!==e;)l.push(v),v=r.charAt(b),nt.test(v)?b++:(v=e,H===0&&Y(R));return S=r.substring(S,b),H--,l=e,H===0&&Y(P),S}function ea(){var S,l,v;return S=b,l=It(),Ze(),v=Pt(),v===e&&(v=null),Ze(),S=be(l,v),S}function It(){var S,l,v,K;for(S=b,l=yt(),l===e&&(l=null),v=[],K=Mt();K!==e;)v.push(K),K=Mt();return S=je(l,v),S}function Mt(){var S,l,v,K,ne,xe,st,ft;if(S=b,Ze(),Gt(),Ze(),l=ta(),l!==e){for(v=aa(),v===e&&(v=null),K=[],ne=qt();ne!==e;)K.push(ne),ne=qt();for(ne=Ze(),xe=yt(),xe===e&&(xe=null),st=[],ft=kt();ft!==e;)st.push(ft),ft=kt();S=Re(l,v,K,xe,st)}else b=S,S=e;return S}function Gt(){var S,l,v,K,ne,xe;for(H++,S=b,l=[],v=r.charAt(b),Ne.test(v)?b++:(v=e,H===0&&Y(z));v!==e;)l.push(v),v=r.charAt(b),Ne.test(v)?b++:(v=e,H===0&&Y(z));if(r.charCodeAt(b)===46?(v=J,b++):(v=e,H===0&&Y(L)),v!==e){for(K=Ze(),ne=[],xe=r.charAt(b),We.test(xe)?b++:(xe=e,H===0&&Y(u));xe!==e;)ne.push(xe),xe=r.charAt(b),We.test(xe)?b++:(xe=e,H===0&&Y(u));l=[l,v,K,ne],S=l}else b=S,S=e;return H--,S===e&&(l=e,H===0&&Y(E)),S}function ta(){var S,l,v,K,ne,xe;if(H++,S=b,l=b,r.substr(b,5)===M?(v=M,b+=5):(v=e,H===0&&Y(k)),v===e&&(r.substr(b,3)===j?(v=j,b+=3):(v=e,H===0&&Y(F)),v===e&&(r.substr(b,5)===W?(v=W,b+=5):(v=e,H===0&&Y(ee)),v===e&&(r.substr(b,3)===ae?(v=ae,b+=3):(v=e,H===0&&Y(i)),v===e))))if(v=b,K=r.charAt(b),Ve.test(K)?b++:(K=e,H===0&&Y($)),K!==e){if(ne=[],xe=r.charAt(b),me.test(xe)?b++:(xe=e,H===0&&Y(o)),xe!==e)for(;xe!==e;)ne.push(xe),xe=r.charAt(b),me.test(xe)?b++:(xe=e,H===0&&Y(o));else ne=e;ne!==e?(K=[K,ne],v=K):(b=v,v=e)}else b=v,v=e;return v!==e?(K=r.charAt(b),rt.test(K)?b++:(K=e,H===0&&Y(t)),K===e&&(K=null),v=[v,K],l=v):(b=l,l=e),l!==e?S=r.substring(S,b):S=l,H--,S===e&&(l=e,H===0&&Y(B)),S}function aa(){var S,l,v;for(H++,S=b,l=[],v=r.charAt(b),ye.test(v)?b++:(v=e,H===0&&Y(I));v!==e;)l.push(v),l.length>=2?v=e:(v=r.charAt(b),ye.test(v)?b++:(v=e,H===0&&Y(I)));return l.length<1?(b=S,S=e):S=l,H--,S===e&&(l=e,H===0&&Y(c)),S}function qt(){var S,l,v,K,ne;if(H++,S=b,Ze(),r.charCodeAt(b)===36?(l=ie,b++):(l=e,H===0&&Y(T)),l!==e){if(v=b,K=[],ne=r.charAt(b),Ne.test(ne)?b++:(ne=e,H===0&&Y(z)),ne!==e)for(;ne!==e;)K.push(ne),ne=r.charAt(b),Ne.test(ne)?b++:(ne=e,H===0&&Y(z));else K=e;K!==e?v=r.substring(v,b):v=K,v!==e?S=Te(v):(b=S,S=e)}else b=S,S=e;return H--,S===e&&H===0&&Y(q),S}function yt(){var S;return S=na(),S===e&&(S=mt()),S}function na(){var S,l,v,K,ne;if(H++,S=b,r.charCodeAt(b)===123?(l=$e,b++):(l=e,H===0&&Y(Q)),l!==e){for(v=b,K=[],ne=r.charAt(b),gt.test(ne)?b++:(ne=e,H===0&&Y(O));ne!==e;)K.push(ne),ne=r.charAt(b),gt.test(ne)?b++:(ne=e,H===0&&Y(O));v=r.substring(v,b),r.charCodeAt(b)===125?(K=Je,b++):(K=e,H===0&&Y(h)),K!==e?S=Ae(v):(b=S,S=e)}else b=S,S=e;return H--,S===e&&(l=e,H===0&&Y(U)),S}function mt(){var S,l,v,K,ne;if(H++,S=b,r.charCodeAt(b)===59?(l=ot,b++):(l=e,H===0&&Y(X)),l!==e){for(v=b,K=[],ne=r.charAt(b),ut.test(ne)?b++:(ne=e,H===0&&Y(Z));ne!==e;)K.push(ne),ne=r.charAt(b),ut.test(ne)?b++:(ne=e,H===0&&Y(Z));v=r.substring(v,b),S=Le(v)}else b=S,S=e;return H--,S===e&&(l=e,H===0&&Y(G)),S}function kt(){var S,l,v,K;return H++,S=b,Ze(),r.charCodeAt(b)===40?(l=dt,b++):(l=e,H===0&&Y(oe)),l!==e?(v=It(),v!==e?(Ze(),r.charCodeAt(b)===41?(K=Ft,b++):(K=e,H===0&&Y(se)),K!==e?S=D(v):(b=S,S=e)):(b=S,S=e)):(b=S,S=e),H--,S===e&&H===0&&Y(V),S}function Pt(){var S,l,v;return H++,S=b,r.substr(b,3)===ct?(l=ct,b+=3):(l=e,H===0&&Y(Se)),l===e&&(r.substr(b,3)===qe?(l=qe,b+=3):(l=e,H===0&&Y(te)),l===e&&(r.substr(b,7)===pt?(l=pt,b+=7):(l=e,H===0&&Y(Ee)),l===e&&(r.charCodeAt(b)===42?(l=Ct,b++):(l=e,H===0&&Y(Ce))))),l!==e?(Ze(),v=yt(),v===e&&(v=null),S=N(l,v)):(b=S,S=e),H--,S===e&&(l=e,H===0&&Y(ue)),S}function Ze(){var S,l;for(H++,S=[],l=r.charAt(b),ht.test(l)?b++:(l=e,H===0&&Y(ce));l!==e;)S.push(l),l=r.charAt(b),ht.test(l)?b++:(l=e,H===0&&Y(ce));return H--,l=e,H===0&&Y(de),S}if(ve=m(),n.peg$library)return{peg$result:ve,peg$currPos:b,peg$FAILED:e,peg$maxFailExpected:Fe,peg$maxFailPos:re};if(ve!==e&&b===r.length)return ve;throw ve!==e&&b<r.length&&Y(bt()),Ue(Fe,re<r.length?r.charAt(re):null,re<r.length?we(re,re+1):we(re,re))}/**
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
 */const Qt=0xffffffffffffffffn;function ra(r,n){return(r<<n|r>>64n-n)&0xffffffffffffffffn}function va(r,n){return r*n&Qt}function Ka(r){return function(){let n=BigInt(r&Qt),e=BigInt(r>>64n&Qt);const d=va(ra(va(n,5n),7n),9n);return e^=n,n=(ra(n,24n)^e^e<<16n)&Qt,e=ra(e,37n),r=e<<64n|n,d}}const Zt=Ka(0xa187eb39cdcaed8f31c4b365b102e01en),Va=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Zt()))),Ya=Array.from({length:8},()=>Zt()),Ja=Array.from({length:16},()=>Zt()),sa=Zt(),et="w",lt="b",Ge="p",ua="n",Xt="b",Nt="r",$t="q",Ke="k",la="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class Vt{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(n,e){const{color:d,piece:w,from:m,to:g,flags:A,captured:s,promotion:J}=e,M=Ye(m),j=Ye(g);this.color=d,this.piece=w,this.from=M,this.to=j,this.san=n._moveToSan(e,n._moves({legal:!0})),this.lan=M+j,this.before=n.fen(),n._makeMove(e),this.after=n.fen(),n._undoMove(),this.flags="";for(const W in ge)ge[W]&A&&(this.flags+=_t[W]);s&&(this.captured=s),J&&(this.promotion=J,this.lan+=J)}isCapture(){return this.flags.indexOf(_t.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(_t.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(_t.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(_t.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(_t.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(_t.BIG_PAWN)>-1}}const Xe=-1,_t={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},ge={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ba={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Qa={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Xa={...ba,...Qa},pe={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},da={b:[16,32,17,15],w:[-16,-32,-17,-15]},ya={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Za=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],en=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],tn={p:1,n:2,b:4,r:8,q:16,k:32},an="pnbrqkPNBRQK",ka=[ua,Xt,Nt,$t],nn=7,on=6,rn=1,sn=0,Yt={[Ke]:ge.KSIDE_CASTLE,[$t]:ge.QSIDE_CASTLE},wt={w:[{square:pe.a1,flag:ge.QSIDE_CASTLE},{square:pe.h1,flag:ge.KSIDE_CASTLE}],b:[{square:pe.a8,flag:ge.QSIDE_CASTLE},{square:pe.h8,flag:ge.KSIDE_CASTLE}]},ln={b:rn,w:on},ca="--";function Tt(r){return r>>4}function Ot(r){return r&15}function Ca(r){return"0123456789".indexOf(r)!==-1}function Ye(r){const n=Ot(r),e=Tt(r);return"abcdefgh".substring(n,n+1)+"87654321".substring(e,e+1)}function jt(r){return r===et?lt:et}function dn(r){const n=r.split(/\s+/);if(n.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const e=parseInt(n[5],10);if(isNaN(e)||e<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const d=parseInt(n[4],10);if(isNaN(d)||d<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(n[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(n[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(n[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const w=n[0].split("/");if(w.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let g=0;g<w.length;g++){let A=0,s=!1;for(let J=0;J<w[g].length;J++)if(Ca(w[g][J])){if(s)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};A+=parseInt(w[g][J],10),s=!0}else{if(!/^[prnbqkPRNBQK]$/.test(w[g][J]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};A+=1,s=!1}if(A!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(n[3][1]=="3"&&n[1]=="w"||n[3][1]=="6"&&n[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const m=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:g,regex:A}of m){if(!A.test(n[0]))return{ok:!1,error:`Invalid FEN: missing ${g} king`};if((n[0].match(A)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${g} kings`}}return Array.from(w[0]+w[7]).some(g=>g.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function cn(r,n){const e=r.from,d=r.to,w=r.piece;let m=0,g=0,A=0;for(let s=0,J=n.length;s<J;s++){const M=n[s].from,j=n[s].to,W=n[s].piece;w===W&&e!==M&&d===j&&(m++,Tt(e)===Tt(M)&&g++,Ot(e)===Ot(M)&&A++)}return m>0?g>0&&A>0?Ye(e):A>0?Ye(e).charAt(1):Ye(e).charAt(0):""}function St(r,n,e,d,w,m=void 0,g=ge.NORMAL){const A=Tt(d);if(w===Ge&&(A===nn||A===sn))for(let s=0;s<ka.length;s++){const J=ka[s];r.push({color:n,from:e,to:d,piece:w,captured:m,promotion:J,flags:g|ge.PROMOTION})}else r.push({color:n,from:e,to:d,piece:w,captured:m,flags:g})}function wa(r){let n=r.charAt(0);return n>="a"&&n<="h"?r.match(/[a-h]\d.*[a-h]\d/)?void 0:Ge:(n=n.toLowerCase(),n==="o"?Ke:n)}function pa(r){return r.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class Sa{_board=new Array(128);_turn=et;_header={};_kings={w:Xe,b:Xe};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(n=la,{skipValidation:e=!1}={}){this.load(n,{skipValidation:e})}clear({preserveHeaders:n=!1}={}){this._board=new Array(128),this._kings={w:Xe,b:Xe},this._turn=et,this._castling={w:0,b:0},this._epSquare=Xe,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=n?this._header:{...Xa},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(n,{skipValidation:e=!1,preserveHeaders:d=!1}={}){let w=n.split(/\s+/);if(w.length>=2&&w.length<6){const A=["-","-","0","1"];n=w.concat(A.slice(-(6-w.length))).join(" ")}if(w=n.split(/\s+/),!e){const{ok:A,error:s}=dn(n);if(!A)throw new Error(s)}const m=w[0];let g=0;this.clear({preserveHeaders:d});for(let A=0;A<m.length;A++){const s=m.charAt(A);if(s==="/")g+=8;else if(Ca(s))g+=parseInt(s,10);else{const J=s<"a"?et:lt;this._put({type:s.toLowerCase(),color:J},Ye(g)),g++}}this._turn=w[1],w[2].indexOf("K")>-1&&(this._castling.w|=ge.KSIDE_CASTLE),w[2].indexOf("Q")>-1&&(this._castling.w|=ge.QSIDE_CASTLE),w[2].indexOf("k")>-1&&(this._castling.b|=ge.KSIDE_CASTLE),w[2].indexOf("q")>-1&&(this._castling.b|=ge.QSIDE_CASTLE),this._epSquare=w[3]==="-"?Xe:pe[w[3]],this._halfMoves=parseInt(w[4],10),this._moveNumber=parseInt(w[5],10),this._hash=this._computeHash(),this._updateSetup(n),this._incPositionCount()}fen({forceEnpassantSquare:n=!1}={}){let e=0,d="";for(let g=pe.a8;g<=pe.h1;g++){if(this._board[g]){e>0&&(d+=e,e=0);const{color:A,type:s}=this._board[g];d+=A===et?s.toUpperCase():s.toLowerCase()}else e++;g+1&136&&(e>0&&(d+=e),g!==pe.h1&&(d+="/"),e=0,g+=8)}let w="";this._castling[et]&ge.KSIDE_CASTLE&&(w+="K"),this._castling[et]&ge.QSIDE_CASTLE&&(w+="Q"),this._castling[lt]&ge.KSIDE_CASTLE&&(w+="k"),this._castling[lt]&ge.QSIDE_CASTLE&&(w+="q"),w=w||"-";let m="-";if(this._epSquare!==Xe)if(n)m=Ye(this._epSquare);else{const g=this._epSquare+(this._turn===et?16:-16),A=[g+1,g-1];for(const s of A){if(s&136)continue;const J=this._turn;if(this._board[s]?.color===J&&this._board[s]?.type===Ge){this._makeMove({color:J,from:s,to:this._epSquare,piece:Ge,captured:Ge,flags:ge.EP_CAPTURE});const M=!this._isKingAttacked(J);if(this._undoMove(),M){m=Ye(this._epSquare);break}}}}return[d,this._turn,w,m,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(n){if(!this._board[n])return 0n;const{color:e,type:d}=this._board[n],w={w:0,b:1}[e],m={p:0,n:1,b:2,r:3,q:4,k:5}[d];return Va[w][m][n]}_epKey(){return this._epSquare===Xe?0n:Ya[this._epSquare&7]}_castlingKey(){const n=this._castling.w>>5|this._castling.b>>3;return Ja[n]}_computeHash(){let n=0n;for(let e=pe.a8;e<=pe.h1;e++){if(e&136){e+=7;continue}this._board[e]&&(n^=this._pieceKey(e))}return n^=this._epKey(),n^=this._castlingKey(),this._turn==="b"&&(n^=sa),n}_updateSetup(n){this._history.length>0||(n!==la?(this._header.SetUp="1",this._header.FEN=n):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(la)}get(n){return this._board[pe[n]]}findPiece(n){const e=[];for(let d=pe.a8;d<=pe.h1;d++){if(d&136){d+=7;continue}!this._board[d]||this._board[d]?.color!==n.color||this._board[d].color===n.color&&this._board[d].type===n.type&&e.push(Ye(d))}return e}put({type:n,color:e},d){return this._put({type:n,color:e},d)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(n,e){this._hash^=this._pieceKey(n),this._board[n]=e,this._hash^=this._pieceKey(n)}_put({type:n,color:e},d){if(an.indexOf(n.toLowerCase())===-1||!(d in pe))return!1;const w=pe[d];if(n==Ke&&!(this._kings[e]==Xe||this._kings[e]==w))return!1;const m=this._board[w];return m&&m.type===Ke&&(this._kings[m.color]=Xe),this._set(w,{type:n,color:e}),n===Ke&&(this._kings[e]=w),!0}_clear(n){this._hash^=this._pieceKey(n),delete this._board[n]}remove(n){const e=this.get(n);return this._clear(pe[n]),e&&e.type===Ke&&(this._kings[e.color]=Xe),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),e}_updateCastlingRights(){this._hash^=this._castlingKey();const n=this._board[pe.e1]?.type===Ke&&this._board[pe.e1]?.color===et,e=this._board[pe.e8]?.type===Ke&&this._board[pe.e8]?.color===lt;(!n||this._board[pe.a1]?.type!==Nt||this._board[pe.a1]?.color!==et)&&(this._castling.w&=-65),(!n||this._board[pe.h1]?.type!==Nt||this._board[pe.h1]?.color!==et)&&(this._castling.w&=-33),(!e||this._board[pe.a8]?.type!==Nt||this._board[pe.a8]?.color!==lt)&&(this._castling.b&=-65),(!e||this._board[pe.h8]?.type!==Nt||this._board[pe.h8]?.color!==lt)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Xe)return;const n=this._epSquare+(this._turn===et?-16:16),e=this._epSquare+(this._turn===et?16:-16),d=[e+1,e-1];if(this._board[n]!==null||this._board[this._epSquare]!==null||this._board[e]?.color!==jt(this._turn)||this._board[e]?.type!==Ge){this._hash^=this._epKey(),this._epSquare=Xe;return}const w=m=>!(m&136)&&this._board[m]?.color===this._turn&&this._board[m]?.type===Ge;d.some(w)||(this._hash^=this._epKey(),this._epSquare=Xe)}_attacked(n,e,d){const w=[];for(let m=pe.a8;m<=pe.h1;m++){if(m&136){m+=7;continue}if(this._board[m]===void 0||this._board[m].color!==n)continue;const g=this._board[m],A=m-e;if(A===0)continue;const s=A+119;if(Za[s]&tn[g.type]){if(g.type===Ge){if(A>0&&g.color===et||A<=0&&g.color===lt)if(d)w.push(Ye(m));else return!0;continue}if(g.type==="n"||g.type==="k")if(d){w.push(Ye(m));continue}else return!0;const J=en[s];let M=m+J,j=!1;for(;M!==e;){if(this._board[M]!=null){j=!0;break}M+=J}if(!j)if(d){w.push(Ye(m));continue}else return!0}}return d?w:!1}attackers(n,e){return e?this._attacked(e,pe[n],!0):this._attacked(this._turn,pe[n],!0)}_isKingAttacked(n){const e=this._kings[n];return e===-1?!1:this._attacked(jt(n),e)}hash(){return this._hash.toString(16)}isAttacked(n,e){return this._attacked(e,pe[n])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const n={b:0,n:0,r:0,q:0,k:0,p:0},e=[];let d=0,w=0;for(let m=pe.a8;m<=pe.h1;m++){if(w=(w+1)%2,m&136){m+=7;continue}const g=this._board[m];g&&(n[g.type]=g.type in n?n[g.type]+1:1,g.type===Xt&&e.push(w),d++)}if(d===2)return!0;if(d===3&&(n[Xt]===1||n[ua]===1))return!0;if(d===n[Xt]+2){let m=0;const g=e.length;for(let A=0;A<g;A++)m+=e[A];if(m===0||m===g)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:n=!1,square:e=void 0,piece:d=void 0}={}){const w=this._moves({square:e,piece:d});return n?w.map(m=>new Vt(this,m)):w.map(m=>this._moveToSan(m,w))}_moves({legal:n=!0,piece:e=void 0,square:d=void 0}={}){const w=d?d.toLowerCase():void 0,m=e?.toLowerCase(),g=[],A=this._turn,s=jt(A);let J=pe.a8,M=pe.h1,j=!1;if(w)if(w in pe)J=M=pe[w],j=!0;else return[];for(let ae=J;ae<=M;ae++){if(ae&136){ae+=7;continue}if(!this._board[ae]||this._board[ae].color===s)continue;const{type:ie}=this._board[ae];let $e;if(ie===Ge){if(m&&m!==ie)continue;$e=ae+da[A][0],this._board[$e]||(St(g,A,ae,$e,Ge),$e=ae+da[A][1],ln[A]===Tt(ae)&&!this._board[$e]&&St(g,A,ae,$e,Ge,void 0,ge.BIG_PAWN));for(let Je=2;Je<4;Je++)$e=ae+da[A][Je],!($e&136)&&(this._board[$e]?.color===s?St(g,A,ae,$e,Ge,this._board[$e].type,ge.CAPTURE):$e===this._epSquare&&St(g,A,ae,$e,Ge,Ge,ge.EP_CAPTURE))}else{if(m&&m!==ie)continue;for(let Je=0,ot=ya[ie].length;Je<ot;Je++){const dt=ya[ie][Je];for($e=ae;$e+=dt,!($e&136);){if(!this._board[$e])St(g,A,ae,$e,ie);else{if(this._board[$e].color===A)break;St(g,A,ae,$e,ie,this._board[$e].type,ge.CAPTURE);break}if(ie===ua||ie===Ke)break}}}}if((m===void 0||m===Ke)&&(!j||M===this._kings[A])){if(this._castling[A]&ge.KSIDE_CASTLE){const ae=this._kings[A],ie=ae+2;!this._board[ae+1]&&!this._board[ie]&&!this._attacked(s,this._kings[A])&&!this._attacked(s,ae+1)&&!this._attacked(s,ie)&&St(g,A,this._kings[A],ie,Ke,void 0,ge.KSIDE_CASTLE)}if(this._castling[A]&ge.QSIDE_CASTLE){const ae=this._kings[A],ie=ae-2;!this._board[ae-1]&&!this._board[ae-2]&&!this._board[ae-3]&&!this._attacked(s,this._kings[A])&&!this._attacked(s,ae-1)&&!this._attacked(s,ie)&&St(g,A,this._kings[A],ie,Ke,void 0,ge.QSIDE_CASTLE)}}if(!n||this._kings[A]===-1)return g;const W=[];for(let ae=0,ie=g.length;ae<ie;ae++)this._makeMove(g[ae]),this._isKingAttacked(A)||W.push(g[ae]),this._undoMove();return W}move(n,{strict:e=!1}={}){let d=null;if(typeof n=="string")d=this._moveFromSan(n,e);else if(n===null)d=this._moveFromSan(ca,e);else if(typeof n=="object"){const m=this._moves();for(let g=0,A=m.length;g<A;g++)if(n.from===Ye(m[g].from)&&n.to===Ye(m[g].to)&&(!("promotion"in m[g])||n.promotion===m[g].promotion)){d=m[g];break}}if(!d)throw typeof n=="string"?new Error(`Invalid move: ${n}`):new Error(`Invalid move: ${JSON.stringify(n)}`);if(this.isCheck()&&d.flags&ge.NULL_MOVE)throw new Error("Null move not allowed when in check");const w=new Vt(this,d);return this._makeMove(d),this._incPositionCount(),w}_push(n){this._history.push({move:n,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(n,e){this._hash^=this._pieceKey(n),this._board[e]=this._board[n],delete this._board[n],this._hash^=this._pieceKey(e)}_makeMove(n){const e=this._turn,d=jt(e);if(this._push(n),n.flags&ge.NULL_MOVE){e===lt&&this._moveNumber++,this._halfMoves++,this._turn=d,this._epSquare=Xe;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),n.captured&&(this._hash^=this._pieceKey(n.to)),this._movePiece(n.from,n.to),n.flags&ge.EP_CAPTURE&&(this._turn===lt?this._clear(n.to-16):this._clear(n.to+16)),n.promotion&&(this._clear(n.to),this._set(n.to,{type:n.promotion,color:e})),this._board[n.to].type===Ke){if(this._kings[e]=n.to,n.flags&ge.KSIDE_CASTLE){const w=n.to-1,m=n.to+1;this._movePiece(m,w)}else if(n.flags&ge.QSIDE_CASTLE){const w=n.to+1,m=n.to-2;this._movePiece(m,w)}this._castling[e]=0}if(this._castling[e]){for(let w=0,m=wt[e].length;w<m;w++)if(n.from===wt[e][w].square&&this._castling[e]&wt[e][w].flag){this._castling[e]^=wt[e][w].flag;break}}if(this._castling[d]){for(let w=0,m=wt[d].length;w<m;w++)if(n.to===wt[d][w].square&&this._castling[d]&wt[d][w].flag){this._castling[d]^=wt[d][w].flag;break}}if(this._hash^=this._castlingKey(),n.flags&ge.BIG_PAWN){let w;e===lt?w=n.to-16:w=n.to+16,!(n.to-1&136)&&this._board[n.to-1]?.type===Ge&&this._board[n.to-1]?.color===d||!(n.to+1&136)&&this._board[n.to+1]?.type===Ge&&this._board[n.to+1]?.color===d?(this._epSquare=w,this._hash^=this._epKey()):this._epSquare=Xe}else this._epSquare=Xe;n.piece===Ge?this._halfMoves=0:n.flags&(ge.CAPTURE|ge.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,e===lt&&this._moveNumber++,this._turn=d,this._hash^=sa}undo(){const n=this._hash,e=this._undoMove();if(e){const d=new Vt(this,e);return this._decPositionCount(n),d}return null}_undoMove(){const n=this._history.pop();if(n===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const e=n.move;this._kings=n.kings,this._turn=n.turn,this._castling=n.castling,this._epSquare=n.epSquare,this._halfMoves=n.halfMoves,this._moveNumber=n.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=sa;const d=this._turn,w=jt(d);if(e.flags&ge.NULL_MOVE)return e;if(this._movePiece(e.to,e.from),e.piece&&(this._clear(e.from),this._set(e.from,{type:e.piece,color:d})),e.captured)if(e.flags&ge.EP_CAPTURE){let m;d===lt?m=e.to-16:m=e.to+16,this._set(m,{type:Ge,color:w})}else this._set(e.to,{type:e.captured,color:w});if(e.flags&(ge.KSIDE_CASTLE|ge.QSIDE_CASTLE)){let m,g;e.flags&ge.KSIDE_CASTLE?(m=e.to+1,g=e.to-1):(m=e.to-2,g=e.to+1),this._movePiece(g,m)}return e}pgn({newline:n=`
`,maxWidth:e=0}={}){const d=[];let w=!1;for(const W in this._header)this._header[W]&&d.push(`[${W} "${this._header[W]}"]`+n),w=!0;w&&this._history.length&&d.push(n);const m=W=>{const ae=this._comments[this.fen()];if(typeof ae<"u"){const ie=W.length>0?" ":"";W=`${W}${ie}{${ae}}`}return W},g=[];for(;this._history.length>0;)g.push(this._undoMove());const A=[];let s="";for(g.length===0&&A.push(m(""));g.length>0;){s=m(s);const W=g.pop();if(!W)break;if(!this._history.length&&W.color==="b"){const ae=`${this._moveNumber}. ...`;s=s?`${s} ${ae}`:ae}else W.color==="w"&&(s.length&&A.push(s),s=this._moveNumber+".");s=s+" "+this._moveToSan(W,this._moves({legal:!0})),this._makeMove(W)}if(s.length&&A.push(m(s)),A.push(this._header.Result||"*"),e===0)return d.join("")+A.join(" ");const J=function(){return d.length>0&&d[d.length-1]===" "?(d.pop(),!0):!1},M=function(W,ae){for(const ie of ae.split(" "))if(ie){if(W+ie.length>e){for(;J();)W--;d.push(n),W=0}d.push(ie),W+=ie.length,d.push(" "),W++}return J()&&W--,W};let j=0;for(let W=0;W<A.length;W++){if(j+A[W].length>e&&A[W].includes("{")){j=M(j,A[W]);continue}j+A[W].length>e&&W!==0?(d[d.length-1]===" "&&d.pop(),d.push(n),j=0):W!==0&&(d.push(" "),j++),d.push(A[W]),j+=A[W].length}return d.join("")}header(...n){for(let e=0;e<n.length;e+=2)typeof n[e]=="string"&&typeof n[e+1]=="string"&&(this._header[n[e]]=n[e+1]);return this._header}setHeader(n,e){return this._header[n]=e??ba[n]??null,this.getHeaders()}removeHeader(n){return n in this._header?(this._header[n]=ba[n]||null,!0):!1}getHeaders(){const n={};for(const[e,d]of Object.entries(this._header))d!==null&&(n[e]=d);return n}loadPgn(n,{strict:e=!1,newlineChar:d=`\r?
`}={}){d!==`\r?
`&&(n=n.replace(new RegExp(d,"g"),`
`));const w=Wa(n);this.reset();const m=w.headers;let g="";for(const J in m)J.toLowerCase()==="fen"&&(g=m[J]),this.header(J,m[J]);if(!e)g&&this.load(g,{preserveHeaders:!0});else if(m.SetUp==="1"){if(!("FEN"in m))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(m.FEN,{preserveHeaders:!0})}let A=w.root;for(;A;){if(A.move){const J=this._moveFromSan(A.move,e);if(J==null)throw new Error(`Invalid move in PGN: ${A.move}`);this._makeMove(J),this._incPositionCount()}A.comment!==void 0&&(this._comments[this.fen()]=A.comment),A=A.variations[0]}const s=w.result;s&&Object.keys(this._header).length&&this._header.Result!==s&&this.setHeader("Result",s)}_moveToSan(n,e){let d="";if(n.flags&ge.KSIDE_CASTLE)d="O-O";else if(n.flags&ge.QSIDE_CASTLE)d="O-O-O";else{if(n.flags&ge.NULL_MOVE)return ca;if(n.piece!==Ge){const w=cn(n,e);d+=n.piece.toUpperCase()+w}n.flags&(ge.CAPTURE|ge.EP_CAPTURE)&&(n.piece===Ge&&(d+=Ye(n.from)[0]),d+="x"),d+=Ye(n.to),n.promotion&&(d+="="+n.promotion.toUpperCase())}return this._makeMove(n),this.isCheck()&&(this.isCheckmate()?d+="#":d+="+"),this._undoMove(),d}_moveFromSan(n,e=!1){let d=pa(n);if(e||(d==="0-0"?d="O-O":d==="0-0-0"&&(d="O-O-O")),d==ca)return{color:this._turn,from:0,to:0,piece:"k",flags:ge.NULL_MOVE};let w=wa(d),m=this._moves({legal:!0,piece:w});for(let W=0,ae=m.length;W<ae;W++)if(d===pa(this._moveToSan(m[W],m)))return m[W];if(e)return null;let g,A,s,J,M,j=!1;if(A=d.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),A?(g=A[1],s=A[2],J=A[3],M=A[4],s.length==1&&(j=!0)):(A=d.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),A&&(g=A[1],s=A[2],J=A[3],M=A[4],s.length==1&&(j=!0))),w=wa(d),m=this._moves({legal:!0,piece:g||w}),!J)return null;for(let W=0,ae=m.length;W<ae;W++)if(s){if((!g||g.toLowerCase()==m[W].piece)&&pe[s]==m[W].from&&pe[J]==m[W].to&&(!M||M.toLowerCase()==m[W].promotion))return m[W];if(j){const ie=Ye(m[W].from);if((!g||g.toLowerCase()==m[W].piece)&&pe[J]==m[W].to&&(s==ie[0]||s==ie[1])&&(!M||M.toLowerCase()==m[W].promotion))return m[W]}}else if(d===pa(this._moveToSan(m[W],m)).replace("x",""))return m[W];return null}ascii(){let n=`   +------------------------+
`;for(let e=pe.a8;e<=pe.h1;e++){if(Ot(e)===0&&(n+=" "+"87654321"[Tt(e)]+" |"),this._board[e]){const d=this._board[e].type,m=this._board[e].color===et?d.toUpperCase():d.toLowerCase();n+=" "+m+" "}else n+=" . ";e+1&136&&(n+=`|
`,e+=8)}return n+=`   +------------------------+
`,n+="     a  b  c  d  e  f  g  h",n}perft(n){const e=this._moves({legal:!1});let d=0;const w=this._turn;for(let m=0,g=e.length;m<g;m++)this._makeMove(e[m]),this._isKingAttacked(w)||(n-1>0?d+=this.perft(n-1):d++),this._undoMove();return d}setTurn(n){return this._turn==n?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const n=[];let e=[];for(let d=pe.a8;d<=pe.h1;d++)this._board[d]==null?e.push(null):e.push({square:Ye(d),type:this._board[d].type,color:this._board[d].color}),d+1&136&&(n.push(e),e=[],d+=8);return n}squareColor(n){if(n in pe){const e=pe[n];return(Tt(e)+Ot(e))%2===0?"light":"dark"}return null}history({verbose:n=!1}={}){const e=[],d=[];for(;this._history.length>0;)e.push(this._undoMove());for(;;){const w=e.pop();if(!w)break;n?d.push(new Vt(this,w)):d.push(this._moveToSan(w,this._moves())),this._makeMove(w)}return d}_getPositionCount(n){return this._positionCount.get(n)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(n){const e=this._positionCount.get(n)??0;e===1?this._positionCount.delete(n):this._positionCount.set(n,e-1)}_pruneComments(){const n=[],e={},d=w=>{w in this._comments&&(e[w]=this._comments[w])};for(;this._history.length>0;)n.push(this._undoMove());for(d(this.fen());;){const w=n.pop();if(!w)break;this._makeMove(w),d(this.fen())}this._comments=e}getComment(){return this._comments[this.fen()]}setComment(n){this._comments[this.fen()]=n.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const n=this._comments[this.fen()];return delete this._comments[this.fen()],n}getComments(){return this._pruneComments(),Object.keys(this._comments).map(n=>({fen:n,comment:this._comments[n]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(n=>{const e=this._comments[n];return delete this._comments[n],{fen:n,comment:e}})}setCastlingRights(n,e){for(const w of[Ke,$t])e[w]!==void 0&&(e[w]?this._castling[n]|=Yt[w]:this._castling[n]&=~Yt[w]);this._updateCastlingRights();const d=this.getCastlingRights(n);return(e[Ke]===void 0||e[Ke]===d[Ke])&&(e[$t]===void 0||e[$t]===d[$t])}getCastlingRights(n){return{[Ke]:(this._castling[n]&Yt[Ke])!==0,[$t]:(this._castling[n]&Yt[$t])!==0}}moveNumber(){return this._moveNumber}}async function bn(r,n={}){const e=n.currentUser||{},d=n.userRole||e?.role||"employee";let w="chat",m=[],g=null,A=[],s=[],J=null,M=null,j=!1,W=null,ae=null;r.innerHTML=`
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
  `,pn(),await ct(),Ne();const ie=r.querySelector("#tab-nav-chat"),$e=r.querySelector("#tab-nav-lounge"),Je=r.querySelector("#bonding-chat-main-wrap"),ot=r.querySelector("#bonding-lounge-main-wrap");ie?.addEventListener("click",async()=>{w="chat",ie.classList.add("active"),$e.classList.remove("active"),Je.style.display="grid",ot.style.display="none",Ne(),g&&await qe(g._id)}),$e?.addEventListener("click",async()=>{w="lounge_games",$e.classList.add("active"),ie.classList.remove("active"),Je.style.display="none",ot.style.display="block",await x()}),r.querySelector("#btn-top-new-chat")?.addEventListener("click",u),r.querySelector("#btn-top-new-group")?.addEventListener("click",B),r.querySelector("#btn-top-challenge")?.addEventListener("click",()=>$());const dt=r.querySelector("#bonding-search-input");dt&&dt.addEventListener("input",i=>{const o=i.target.value.toLowerCase().trim();r.querySelectorAll(".bonding-channel-item").forEach(c=>{const I=c.textContent.toLowerCase();c.style.display=I.includes(o)?"flex":"none"})}),Ct(),new MutationObserver((i,o)=>{document.body.contains(r)||(M&&clearInterval(M),ae&&clearInterval(ae),o.disconnect())}).observe(document.body,{childList:!0,subtree:!0});async function ct(){try{const[i,o]=await Promise.all([Me("/bonding/channels").catch(()=>[]),Me("/bonding/colleagues").catch(()=>[])]);if(m=i,A=o,m.length>0){const t=localStorage.getItem("ci360_bonding_active_channel");t&&m.some(c=>c._id===t)?g=m.find(c=>c._id===t):g||(g=m.find(c=>c.name.includes("Lounge"))||m[0])}Ve(),g&&await qe(g._id)}catch(i){console.error("Failed to load bonding data",i)}}async function qe(i,o=!1){if(i)try{localStorage.setItem("ci360_bonding_active_channel",i),s=await Me(`/bonding/channels/${i}/messages`),o?a():p()}catch(t){console.error("Failed to load messages",t)}}let pt=0;function Ct(){M&&clearInterval(M),M=setInterval(async()=>{try{if(!document.body.contains(r)){clearInterval(M);return}if(pt++,pt%2===0){const i=await Me("/bonding/channels").catch(()=>null);i&&JSON.stringify(i.map(o=>o._id+o.lastMessage?.sentAt))!==JSON.stringify(m.map(o=>o._id+o.lastMessage?.sentAt))&&(m=i,Ve())}w==="chat"&&g?await qe(g._id,!0):w==="lounge_games"&&await x(!0)}catch{}},3e3)}function Ve(){const i=r.querySelector("#bonding-group-list"),o=r.querySelector("#bonding-direct-list");if(!i||!o)return;const t=m.filter(I=>I.type==="group"),c=m.filter(I=>I.type==="direct");if(t.length===0)i.innerHTML='<div class="bonding-empty-text">No group lounges yet. Click + New Group to start one!</div>';else{const I=e?._id||e?.id,q=d==="superadmin"||e?.role==="superadmin";i.innerHTML=t.map(T=>{const U=g&&g._id===T._id,O=T.createdBy&&T.createdBy.userId&&String(T.createdBy.userId)===String(I)||q;return`
          <div class="bonding-channel-item ${U?"active":""}" data-channel-id="${T._id}">
            <div class="bonding-channel-icon">${T.avatar||"👥"}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${y(T.name)}</div>
              <div class="bonding-channel-preview">${y(T.lastMessage?.content||"No messages yet")}</div>
            </div>
            
            ${O?`
              <button class="bonding-channel-del-btn" data-channel-id="${T._id}" title="Delete Group (Creator only)">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            `:`
              <button class="bonding-channel-leave-btn" data-channel-id="${T._id}" title="Leave Group">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
              </button>
            `}
          </div>
        `}).join("")}c.length===0?o.innerHTML='<div class="bonding-empty-text">No direct messages yet. Click + New Chat to start a conversation!</div>':o.innerHTML=c.map(I=>{const q=g&&g._id===I._id,T=I.displayName||I.name||"Colleague",U=T.slice(0,1).toUpperCase();return`
          <div class="bonding-channel-item ${q?"active":""}" data-channel-id="${I._id}">
            <div class="bonding-channel-avatar">${U}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${y(T)}</div>
              <div class="bonding-channel-preview">${y(I.lastMessage?.content||"Say hello...")}</div>
            </div>
            <button class="bonding-channel-del-btn" data-channel-id="${I._id}" title="Delete 1-on-1 Chat">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        `}).join(""),nt()}function nt(){const i=r.querySelectorAll(".bonding-channel-item");i.forEach(o=>{o.onclick=async t=>{if(t.target.closest(".bonding-channel-del-btn")||t.target.closest(".bonding-channel-leave-btn"))return;const c=o.dataset.channelId,I=m.find(q=>q._id===c);if(I){g=I,i.forEach(T=>T.classList.remove("active")),o.classList.add("active");const q=r.querySelector("#bonding-chat-main-wrap");q&&(q.classList.remove("mobile-view-sidebar"),q.classList.add("mobile-view-chat")),Ne(),await qe(I._id)}}}),r.querySelectorAll(".bonding-channel-leave-btn").forEach(o=>{o.onclick=async t=>{t.stopPropagation();const c=o.dataset.channelId,q=m.find(T=>T._id===c)?.name||"this group";if(confirm(`Are you sure you want to leave the group "${q}"?`))try{o.disabled=!0,await ke(`/bonding/channels/${c}/leave`,{}),C(`You left "${q}"`,"info"),m=m.filter(T=>T._id!==c),g&&g._id===c&&(g=m.find(T=>T.type==="group")||m[0]||null,Ne(),g&&await qe(g._id)),Ve()}catch(T){C(T.message||"Failed to leave group","error"),o.disabled=!1}}}),r.querySelectorAll(".bonding-channel-del-btn").forEach(o=>{o.onclick=async t=>{t.stopPropagation();const c=o.dataset.channelId,I=m.find(U=>U._id===c),q=I&&I.type==="direct",T=q?"this 1-on-1 chat":`the group "${I?.name||""}"`;if(confirm(`Are you sure you want to delete ${T}? All messages will be permanently removed.`))try{o.disabled=!0,await at(`/bonding/channels/${c}`),C(q?"1-on-1 chat deleted":"Group deleted","success"),m=m.filter(U=>U._id!==c),g&&g._id===c&&(g=m[0]||null,Ne(),g&&await qe(g._id)),Ve()}catch(U){C(U.message||"Failed to delete conversation","error"),o.disabled=!1}}}),r.querySelector("#btn-create-group")?.addEventListener("click",B),r.querySelector("#btn-new-direct-chat")?.addEventListener("click",u)}function Ne(){const i=r.querySelector("#bonding-chat-panel");if(!i)return;if(!g){i.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">💬</div>
          <h4>Select a Conversation</h4>
          <p>Choose a group lounge or direct message on the left to start chatting with your colleagues.</p>
        </div>
      `;return}const o=y(g.displayName||g.name),t=(g.members||[]).length,c=g.type==="group",I=e?._id||e?.id,q=c?null:(g.members||[]).find(O=>O.userId?.toString()!==I?.toString()),T=g.createdBy&&g.createdBy.userId&&String(g.createdBy.userId)===String(I),U=d==="superadmin"||e?.role==="superadmin",Q=T||U;i.innerHTML=`
      <div class="bonding-chat-header">
        <div class="bonding-chat-header-info">
          <button type="button" class="bonding-header-btn mobile-back-channels-btn" id="btn-mobile-back-channels" title="Back to All Chats">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <span>Chats</span>
          </button>
          <div class="bonding-chat-header-avatar">${c?g.avatar||"👥":"👤"}</div>
          <div class="bonding-chat-header-titles">
            <div class="bonding-chat-title">${o}</div>
            <div class="bonding-chat-sub">
              ${c?`<span>${t} members</span> · <span>${y(g.description||"Public Lounge")}</span>`:'<span>Direct Chat</span> · <span class="status-online">🟢 Active</span>'}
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
            ${Q?`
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
        ${We()}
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
    `,rt(q),ye(q),gt(),f()}function We(){if(!s||s.length===0)return`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">👋</div>
          <h4>No messages yet</h4>
          <p>Be the first to say hello or challenge a colleague to a multiplayer game!</p>
        </div>
      `;const i=e?._id||e?.id;return s.map(o=>{const t=o.sender&&o.sender.userId&&i&&o.sender.userId.toString()===i.toString();if(o.type==="system")return`
          <div class="bonding-msg-system" data-msg-id="${o._id}">
            <span>ℹ️</span> <span>${y(o.content)}</span>
            <button class="bonding-msg-del-btn mini" data-msg-id="${o._id}" title="Delete Message">&times;</button>
          </div>
        `;if(o.type==="challenge"&&o.challengeData){const T=o.challengeData,U=T.gameTitle||"Game Challenge",Q=T.gameType||"dotsboxes",O=Q==="dotsboxes"?"🎮":Q==="ludo"?"🎲":Q==="chess"?"♟️":"❌",h=T.gameState?.invitationId,G=T.targetUserId?.toString(),X=o.sender?.userId?.toString(),Z=i&&G===i.toString(),V=i&&X===i.toString();return`
          <div class="bonding-msg-row ${t?"self":"other"}" data-msg-id="${o._id}">
            <div class="bonding-msg-avatar" title="${y(o.sender?.name||"Teammate")}">
              ${(o.sender?.name||"U").slice(0,1).toUpperCase()}
            </div>
            <div class="bonding-msg-bubble-wrap">
              <div class="bonding-msg-meta">
                <span class="bonding-msg-time">${ee(o.createdAt)}</span>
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
                  <div class="game-bubble-icon">${O}</div>
                  <div class="game-bubble-details">
                    <h4 class="game-bubble-title">${y(U)}</h4>
                    <p class="game-bubble-desc">${y(o.content)}</p>
                  </div>
                </div>

                <div class="game-bubble-status">
                  ${T.status==="pending"?'<span class="badge amber">⏳ Awaiting Response</span>':T.status==="active"||T.status==="accepted"?'<span class="badge green">🟢 Match Active</span>':T.status==="declined"?'<span class="badge red">❌ Challenge Declined</span>':T.status==="cancelled"?'<span class="badge gray">🚫 Challenge Cancelled</span>':`<span class="badge gray">${y(T.status?.toUpperCase()||"COMPLETED")}</span>`}
                </div>

                <div class="game-bubble-actions">
                  ${T.status==="pending"&&Z?`
                      <button class="game-btn-accept btn-respond-invite" data-invite-id="${h}" data-action="accept">
                        ⚔️ Accept Challenge
                      </button>
                      <button class="game-btn-decline btn-respond-invite" data-invite-id="${h}" data-action="decline">
                        Decline
                      </button>
                    `:T.status==="pending"&&V?`
                        <div class="game-pending-text">Waiting for opponent to accept...</div>
                        <button class="game-btn-cancel btn-respond-invite" data-invite-id="${h}" data-action="cancel">
                          Cancel
                        </button>
                      `:T.status==="declined"||T.status==="cancelled"?`
                        <div class="game-pending-text" style="font-size:11.5px;color:var(--text-3);font-style:italic;">
                          ${T.status==="declined"?"Challenge was declined":"Challenge was cancelled"}
                        </div>
                      `:`
                        <button class="game-btn-play btn-launch-match-from-card" data-match-id="${T.gameState?.matchId||""}" data-invite-id="${h||""}">
                          🎮 Enter Match Arena
                        </button>
                      `}
                </div>
              </div>

              ${me(o)}
            </div>
          </div>
        `}const c=y(o.sender?.name||"Teammate"),I=ee(o.createdAt),q=me(o);return`
        <div class="bonding-msg-row ${t?"self":"other"}" data-msg-id="${o._id}">
          <div class="bonding-msg-avatar" title="${c}">${c.slice(0,1).toUpperCase()}</div>
          <div class="bonding-msg-bubble-wrap">
            <div class="bonding-msg-meta">
              <span class="bonding-msg-time">${I}</span>
              <button class="bonding-msg-del-btn" data-msg-id="${o._id}" title="Delete Message">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
            <div class="bonding-msg-bubble">
              ${y(o.content).replace(/\n/g,"<br/>")}
            </div>
            ${q}
          </div>
        </div>
      `}).join("")}function me(i){const o=i.reactions||[];return!o||o.length===0?"":`
      <div class="bonding-reactions-row">
        ${o.map(c=>{const I=e?._id||e?.id;return`
        <button class="bonding-rxn-tag ${(c.users||[]).some(T=>T.toString()===I?.toString())?"active":""}" data-msg-id="${i._id}" data-emoji="${c.emoji}">
          <span>${c.emoji}</span> <span>${c.users?c.users.length:1}</span>
        </button>
      `}).join("")}
      </div>
    `}function rt(i){const o=r.querySelector("#btn-mobile-back-channels");o&&(o.onclick=Q=>{Q.stopPropagation();const O=r.querySelector("#bonding-chat-main-wrap");O&&(O.classList.remove("mobile-view-chat"),O.classList.add("mobile-view-sidebar"))});const t=r.querySelector("#btn-chat-challenge");t&&(t.onclick=()=>{i?$(null,i.userId||i._id):$()});const c=r.querySelector("#btn-manage-members");c&&(c.onclick=E);const I=r.querySelector("#btn-delete-group");I&&(I.onclick=L);const q=r.querySelector("#btn-leave-group");q&&(q.onclick=z);const T=r.querySelector("#btn-delete-direct");T&&(T.onclick=async()=>{if(g&&confirm("Are you sure you want to delete this 1-on-1 chat? All messages will be permanently removed."))try{T.disabled=!0,await at(`/bonding/channels/${g._id}`),C("1-on-1 chat deleted successfully","success");const Q=g._id;m=m.filter(O=>O._id!==Q),g=m[0]||null,Ve(),Ne(),g&&await qe(g._id)}catch(Q){C(Q.message||"Could not delete 1-on-1 chat","error"),T.disabled=!1}});const U=r.querySelector("#btn-clear-chat");U&&(U.onclick=async()=>{if(g&&confirm("Are you sure you want to clear all messages in this conversation?"))try{U.disabled=!0,await at(`/bonding/channels/${g._id}/messages`),C("Chat messages cleared","success"),s=[],p()}catch(Q){C(Q.message||"Could not clear chat messages","error")}finally{U.disabled=!1}})}function ye(i){const o=r.querySelector("#bonding-message-input"),t=r.querySelector("#btn-send-message"),c=r.querySelector("#btn-quick-emoji"),I=r.querySelector("#btn-input-challenge");o&&o.addEventListener("keydown",q=>{q.key==="Enter"&&!q.shiftKey&&(q.preventDefault(),ut())}),t&&(t.onclick=ut),I&&(I.onclick=()=>{i?$(null,i.userId||i._id):$()}),c&&(c.onclick=q=>{q.stopPropagation(),o&&k(c,T=>{const U=o.selectionStart??o.value.length,Q=o.selectionEnd??o.value.length,O=o.value;o.value=O.substring(0,U)+T+O.substring(Q),o.focus();const h=U+T.length;try{o.setSelectionRange(h,h)}catch{}})})}function gt(){r.querySelectorAll(".btn-respond-invite").forEach(c=>{c.onclick=async()=>{const I=c.dataset.inviteId,q=c.dataset.action;await P(I,q)}}),r.querySelectorAll(".btn-launch-match-from-card").forEach(c=>{c.onclick=async()=>{const I=c.dataset.matchId,q=c.dataset.inviteId;if(I){R(I);return}try{c.disabled=!0;const T=await Me("/bonding/invitations"),Q=(T.incoming||[]).concat(T.sent||[]).find(G=>G._id===q||G.matchId&&G.matchId.toString()===q);if(Q&&Q.matchId){R(Q.matchId);return}const h=(await Me("/bonding/matches").catch(()=>[])||[]).find(G=>G.invitationId===q||G._id===q);if(h){R(h._id);return}C("Match has not started yet or has finished","warning")}catch(T){C(T.message||"Could not load match","error")}finally{c.disabled=!1}}}),r.querySelectorAll(".bonding-msg-del-btn").forEach(c=>{c.onclick=async I=>{I.stopPropagation();const q=c.dataset.msgId;if(confirm("Are you sure you want to delete this message?"))try{c.disabled=!0,await at(`/bonding/messages/${q}`),s=s.filter(T=>T._id!==q),a(),C("Message deleted","success")}catch(T){C(T.message||"Failed to delete message","error"),c.disabled=!1}}}),r.querySelectorAll(".bonding-rxn-tag").forEach(c=>{c.onclick=async()=>{const I=c.dataset.msgId,q=c.dataset.emoji;await ht(I,q)}}),r.querySelectorAll(".bonding-add-rxn-btn").forEach(c=>{c.onclick=I=>{const q=c.dataset.msgId;F(I.currentTarget,async T=>{await ht(q,T)})}})}async function ut(){const i=r.querySelector("#bonding-message-input");if(!i||!g||j)return;const o=i.value.trim();if(o)try{j=!0,i.value="";const t=await ke(`/bonding/channels/${g._id}/messages`,{content:o,type:"text"});s.push(t),p(),f()}catch(t){C(t.message||"Failed to send message","error")}finally{j=!1,i.focus()}}async function ht(i,o){try{const t=await ke(`/bonding/messages/${i}/react`,{emoji:o}),c=s.find(I=>I._id===i);c&&(c.reactions=t,a())}catch(t){C(t.message||"Failed to react","error")}}function f(){const i=r.querySelector("#bonding-messages-feed");i&&(i.scrollTop=i.scrollHeight)}function a(){const i=r.querySelector("#bonding-messages-feed");if(!i)return;const o=i.scrollHeight-i.scrollTop<=i.clientHeight+80;i.innerHTML=We(),gt(),o&&f()}function p(){const i=r.querySelector("#bonding-messages-feed");i&&(i.innerHTML=We(),gt())}async function x(i=!1){const o=r.querySelector("#bonding-lounge-main-wrap");if(o){i||(o.innerHTML='<div class="bonding-loading-text" style="padding:40px;text-align:center">Loading Games Arena & Live Matches...</div>');try{const t=await Me("/bonding/games/overview");J=t;const c=t.myStats||{},I=t.availableGames||[],q=t.incomingChallenges||[],T=t.sentChallenges||[],U=t.activeMatches||[],Q=t.recentMatches||[],O=e?._id||e?.id;o.innerHTML=`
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
              ${I.map(h=>`
                <div class="lounge-game-card" data-game-id="${h.id}">
                  <div class="game-card-icon">${h.icon}</div>
                  <div class="game-card-content">
                    <h4 class="game-card-title">${y(h.name)}</h4>
                    <p class="game-card-desc">${y(h.desc)}</p>
                    <div class="game-card-meta">
                      <span class="meta-pill">⏱️ ${h.duration}</span>
                      ${h.id==="ludo"||h.id==="dotsboxes"?`<span class="meta-pill">👥 Up to 4 Players</span><span class="meta-pill">${h.id==="dotsboxes"?"🎮 16 Boxes Grid":"🎯 4 Pawns / Base"}</span>`:'<span class="meta-pill">👥 2 Players</span>'}
                    </div>
                  </div>
                  <button class="lounge-card-challenge-btn btn-challenge-game" data-game-id="${h.id}" data-game-title="${y(h.name)}">
                    ${h.id==="dotsboxes"?"⚔️ Play Dots & Boxes (2P–4P)":h.id==="ludo"?"⚔️ Play Ludo (2P–4P)":"⚔️ Challenge Employee"}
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
                <span class="badge blue">${q.length+T.length} Total</span>
              </div>

              <!-- Incoming -->
              <h5 class="sub-box-title">Incoming Challenges (${q.length})</h5>
              ${q.length===0?'<div class="box-empty-text">No incoming challenges waiting. Start one with a teammate!</div>':`
                  <div class="lounge-invites-list">
                    ${q.map(h=>`
                      <div class="lounge-invite-item incoming">
                        <div class="invite-left">
                          <div class="invite-avatar">${(h.sender.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${y(h.gameTitle)}</span>
                            <span class="invite-sender">from <strong>${y(h.sender.name)}</strong> (${y(h.sender.role)})</span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <button class="btn-invite-accept btn-respond-invite" data-invite-id="${h._id}" data-action="accept">
                            Accept ⚔️
                          </button>
                          <button class="btn-invite-decline btn-respond-invite" data-invite-id="${h._id}" data-action="decline">
                            Decline
                          </button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `}

              <!-- Sent -->
              <h5 class="sub-box-title" style="margin-top: 18px;">Sent Challenges (${T.length})</h5>
              ${T.length===0?'<div class="box-empty-text">No pending outgoing invitations.</div>':`
                  <div class="lounge-invites-list">
                    ${T.map(h=>`
                      <div class="lounge-invite-item outgoing">
                        <div class="invite-left">
                          <div class="invite-avatar">${(h.recipient.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${y(h.gameTitle)}</span>
                            <span class="invite-sender">sent to <strong>${y(h.recipient.name)}</strong></span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <span class="badge amber">Pending</span>
                          <button class="btn-invite-cancel btn-respond-invite" data-invite-id="${h._id}" data-action="cancel">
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
                    ${U.map(h=>{const X=(h.players||h.gameState?.players||[h.player1,h.player2].filter(Boolean)).filter(se=>se.userId&&se.userId.toString()!==O?.toString()),Z=h.player1?.userId?.toString()===O?.toString()?h.player2:h.player1,V=X.length>0?X.map(se=>y(se.name)).join(", "):Z?.name?y(Z.name):"Colleagues",oe=O&&h.currentTurnUserId&&h.currentTurnUserId.toString()===O.toString();return`
                        <div class="lounge-active-match-card ${oe?"turn-active":""}">
                          <div class="active-match-left">
                            <span class="match-game-icon">${h.gameType==="dotsboxes"?"🎮":h.gameType==="ludo"?"🎲":h.gameType==="chess"?"♟️":"❌"}</span>
                            <div>
                              <div class="match-game-title">${y(h.gameTitle)}</div>
                              <div class="match-opp-text">Opponent(s): <strong>${V}</strong></div>
                            </div>
                          </div>

                          <div class="active-match-right">
                            <span class="match-turn-tag ${oe?"my-turn":"wait"}">
                              ${oe?"⚡ Your Turn!":"⏳ Opponent Turn"}
                            </span>
                            <button class="btn-resume-match" data-match-id="${h._id}">
                              Resume Match 🎮
                            </button>
                            <button class="btn-delete-match" data-match-id="${h._id}" title="Delete Match">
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
              ${Q.length>0?`
                <button class="btn-clear-matches" id="btn-clear-matches" title="Clear all completed matches">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  <span>Clear History</span>
                </button>
              `:""}
            </div>

            ${Q.length===0?'<div class="box-empty-text">No recently completed matches found.</div>':`
                <div class="lounge-recent-matches-grid">
                  ${Q.map(h=>{const X=O&&h.player1.userId.toString()===O.toString()?h.player2:h.player1,Z=O&&h.winnerId&&h.winnerId.toString()===O.toString(),V=h.status==="draw";return`
                      <div class="recent-match-card">
                        <div class="recent-card-head">
                          <span class="recent-game-title">${y(h.gameTitle)}</span>
                          <span class="recent-date">${ee(h.completedAt||h.updatedAt)}</span>
                          <button class="btn-delete-match mini" data-match-id="${h._id}" title="Delete Match Record">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                        <div class="recent-card-body">
                          <div>Opponent: <strong>${y(X.name)}</strong></div>
                          <div class="recent-outcome ${Z?"win":V?"draw":"loss"}">
                            ${Z?"🏆 VICTORY":V?"🤝 DRAW":"DEFEAT"}
                            <span style="font-size:11px;font-weight:normal;color:var(--text-3)">(${y(h.winningReason||h.status)})</span>
                          </div>
                        </div>
                        <div style="display:flex;gap:8px;margin-top:4px;">
                          <button class="btn-recent-rematch" data-match-id="${h._id}" style="flex:1;">
                            🔄 Rematch
                          </button>
                          <button class="btn-delete-match text-btn" data-match-id="${h._id}" title="Delete Match Record">
                            Delete
                          </button>
                        </div>
                      </div>
                    `}).join("")}
                </div>
              `}
          </div>
        </div>
      `,_()}catch(t){o.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">⚠️</div>
          <h4>Failed to load Games Arena</h4>
          <p>${y(t.message)}</p>
        </div>
      `}}}function _(){r.querySelectorAll(".btn-challenge-game").forEach(o=>{o.onclick=()=>{const t=o.dataset.gameId;$(t)}}),r.querySelectorAll(".btn-respond-invite").forEach(o=>{o.onclick=async()=>{const t=o.dataset.inviteId,c=o.dataset.action;await P(t,c),await x()}}),r.querySelectorAll(".btn-resume-match").forEach(o=>{o.onclick=()=>{const t=o.dataset.matchId;R(t)}}),r.querySelectorAll(".btn-recent-rematch").forEach(o=>{o.onclick=async()=>{const t=o.dataset.matchId;try{o.disabled=!0;const c=await ke(`/bonding/matches/${t}/action`,{action:"rematch"});c.match&&(C("Rematch created! Opening arena ⚔️","success"),R(c.match._id))}catch(c){C(c.message||"Could not start rematch","error")}finally{o.disabled=!1}}}),r.querySelectorAll(".btn-delete-match").forEach(o=>{o.onclick=async t=>{t.stopPropagation();const c=o.dataset.matchId;if(confirm("Are you sure you want to delete this match record?"))try{o.disabled=!0,await at(`/bonding/matches/${c}`),C("Match deleted successfully","success"),await x()}catch(I){C(I.message||"Failed to delete match","error")}finally{o.disabled=!1}}});const i=r.querySelector("#btn-clear-matches");i&&(i.onclick=async()=>{if(confirm("Are you sure you want to delete all completed matches in history?"))try{i.disabled=!0,await at("/bonding/matches?filter=completed"),C("Completed matches history cleared","success"),await x()}catch(o){C(o.message||"Failed to clear matches","error")}finally{i.disabled=!1}})}function $(i=null,o=null){const t=r.querySelector("#bonding-modals-root"),c=e?._id||e?.id,I=new Set(["employee","admin","superadmin"]),q=A.filter(Z=>!Z.isSelf&&Z._id.toString()!==c?.toString()&&I.has(Z.role));let T=i||"dotsboxes",U=o?o.toString():null,Q=2,O=U?[U]:[],h="none";function G(){const Z=q.find(ue=>ue._id.toString()===U),V=T==="dotsboxes"||T==="ludo",oe=Q-1,se=O.length===oe;t.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card challenge-flow-modal">
            <div class="bonding-modal-header">
              <h3>⚔️ ${T==="dotsboxes"?"Play Dots & Boxes (2P, 3P, 4P)":T==="ludo"?"Play Ludo (2P, 3P, 4P)":"Multiplayer Game Challenge"}</h3>
              <button class="bonding-modal-close">&times;</button>
            </div>

            <div class="bonding-modal-body">
              <!-- Step 1: Select Game -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">Step 1 — Choose Game</div>
                <div class="game-select-pills">
                  <button class="game-pill-btn ${T==="dotsboxes"?"active":""}" data-game="dotsboxes">
                    <span>🎮</span> <span>Dots & Boxes</span>
                  </button>
                  <button class="game-pill-btn ${T==="ludo"?"active":""}" data-game="ludo">
                    <span>🎲</span> <span>Ludo Royale</span>
                  </button>
                  <button class="game-pill-btn ${T==="tictactoe"?"active":""}" data-game="tictactoe">
                    <span>❌</span> <span>Tic-Tac-Toe</span>
                  </button>
                </div>
              </div>

              <!-- MULTIPLAYER: Step 2 Player Count Selector (2P, 3P, 4P) -->
              ${V?`
                <div class="flow-step-box">
                  <div class="flow-step-lbl">Step 2 — Select Player Mode</div>
                  <div class="ludo-mode-pills">
                    <button class="ludo-mode-btn ${Q===2?"active":""}" data-count="2">
                      👥 2P Duel (1v1)
                    </button>
                    <button class="ludo-mode-btn ${Q===3?"active":""}" data-count="3">
                      ⚔️ 3P Battle (3 Players)
                    </button>
                    <button class="ludo-mode-btn ${Q===4?"active":""}" data-count="4">
                      👑 4P Royale (4 Players)
                    </button>
                  </div>
                </div>
              `:""}

              <!-- Step: Opponent Selection -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">
                  ${V?`Step ${V?3:2} — Select Colleagues to Play With (${O.length}/${oe} Selected) *`:"Step 2 — Select Employee to Challenge *"}
                </div>
                <div class="emp-search-wrap">
                  <input type="text" id="flow-emp-search" placeholder="🔍 Search employee by name or role..." class="bonding-input" />
                </div>

                <div class="eligible-emp-list" id="eligible-emp-list-wrap">
                  ${q.map(ue=>{const Se=V?O.includes(ue._id.toString()):U===ue._id.toString();return`
                      <div class="eligible-emp-item ${Se?"selected":""}" data-user-id="${ue._id}">
                        <div class="emp-item-avatar">${ue.name.slice(0,1).toUpperCase()}</div>
                        <div class="emp-item-info">
                          <span class="emp-item-name">${y(ue.name)}</span>
                          <span class="emp-item-role">${y(ue.role==="superadmin"?"Superadmin":ue.role==="admin"?"Admin":"Employee")} · ${y(ue.email||"")}</span>
                        </div>
                        <button class="btn-select-opponent ${Se?"active":""}">
                          ${Se?"Selected ✓":"Select"}
                        </button>
                      </div>
                    `}).join("")}
                </div>
              </div>

              <!-- Confirmation Card -->
              <div class="flow-confirmation-card">
                <div class="confirm-head">Match Summary:</div>
                <div class="confirm-body">
                  <div><strong>Game:</strong> ${T==="dotsboxes"?`🎮 Dots & Boxes (${Q} Players)`:T==="ludo"?`🎲 Ludo (${Q} Players · 4 Pawns)`:"❌ Tic-Tac-Toe Challenge"}</div>
                  ${V?`
                    <div><strong>Opponents:</strong> ${O.length>0?O.map(ue=>{const Se=q.find(te=>te._id.toString()===ue);return Se?`<strong>${y(Se.name)}</strong>`:"Colleague"}).join(", "):'<span style="color:#ef4444">⚠️ Please select '+oe+" colleague(s)</span>"}</div>
                  `:`
                    <div><strong>Opponent:</strong> ${Z?`<strong>${y(Z.name)}</strong> (${y(Z.role)})`:'<span style="color:#ef4444">⚠️ No employee selected yet</span>'}</div>
                  `}
                </div>
              </div>
            </div>

            <div class="bonding-modal-footer">
              <button class="bonding-btn-secondary" id="btn-cancel-challenge-flow">Cancel</button>
              <button class="bonding-btn-primary" id="btn-submit-challenge-flow" ${(V?!se:!U)?"disabled":""}>
                ${T==="dotsboxes"?`Start ${Q}P Dots & Boxes 🎮`:T==="ludo"?`Start ${Q}P Ludo Match 🎲`:"Send Challenge 🚀"}
              </button>
            </div>
          </div>
        </div>
      `,X()}function X(){t.querySelector(".bonding-modal-close").onclick=()=>{t.innerHTML=""},t.querySelector("#btn-cancel-challenge-flow").onclick=()=>{t.innerHTML=""},t.querySelectorAll(".game-pill-btn").forEach(oe=>{oe.onclick=()=>{T=oe.dataset.game,G()}}),t.querySelectorAll(".ludo-mode-btn").forEach(oe=>{oe.onclick=()=>{Q=Number(oe.dataset.count),O=O.slice(0,Q-1),G()}});const Z=t.querySelector("#flow-emp-search");Z&&(Z.oninput=oe=>{const se=oe.target.value.toLowerCase().trim();t.querySelectorAll(".eligible-emp-item").forEach(ue=>{const Se=ue.textContent.toLowerCase();ue.style.display=Se.includes(se)?"flex":"none"})}),t.querySelectorAll(".eligible-emp-item").forEach(oe=>{oe.onclick=()=>{const se=oe.dataset.userId;if(T==="dotsboxes"||T==="ludo"){const Se=Q-1;O.includes(se)?O=O.filter(te=>te!==se):O.length<Se?O.push(se):O[Se-1]=se}else U=se;G()}});const V=t.querySelector("#btn-submit-challenge-flow");V&&(V.onclick=async()=>{if(T==="dotsboxes"){const oe=Q-1;if(O.length<oe){C(`Please select ${oe} colleague(s) to play with`,"warning");return}try{V.disabled=!0,V.textContent="Launching Dots & Boxes...";const se=await ke("/bonding/matches/instant-dotsboxes",{playerCount:Q,targetUserIds:O});t.innerHTML="",C(`Dots & Boxes match started (${Q} Players)! 🎮`,"success"),se&&se._id&&R(se._id)}catch(se){C(se.message||"Failed to start Dots & Boxes match","error"),V.disabled=!1,V.textContent=`Start ${Q}P Dots & Boxes 🎮`}return}if(T==="ludo"){const oe=Q-1;if(O.length<oe){C(`Please select ${oe} colleague(s) to play with`,"warning");return}try{V.disabled=!0,V.textContent="Launching Match...";const se=await ke("/bonding/matches/instant-ludo",{playerCount:Q,targetUserIds:O});t.innerHTML="",C(`Ludo match started (${Q} Players)! 🎲`,"success"),se&&se._id&&R(se._id)}catch(se){C(se.message||"Failed to start Ludo match","error"),V.disabled=!1,V.textContent=`Start ${Q}P Ludo Match 🎲`}return}if(!U){C("Please select an employee to challenge","warning");return}try{V.disabled=!0,V.textContent="Sending Challenge...",await ke("/bonding/invitations",{gameType:T,targetUserId:U,matchSettings:{timerMode:h},channelId:null}),C("Game challenge delivered to personal chat! Awaiting acceptance ⚔️","success"),t.innerHTML="",await loadChannels();const oe=m.find(se=>se.type==="direct"&&se.members?.some(ue=>(ue.userId||ue._id)?.toString()===U));oe?selectChannel(oe):g&&await qe(g._id),w==="lounge_games"&&await x()}catch(oe){C(oe.message||"Could not send challenge","error"),V.disabled=!1,V.textContent="Send Challenge 🚀"}})}G()}async function P(i,o){if(!(!i||!o))try{const t=await Jt(`/bonding/invitations/${i}/respond`,{action:o});o==="accept"?(C("Challenge accepted! Entering match arena ⚔️","success"),t.match&&R(t.match._id)):o==="decline"?(C("Challenge declined","info"),r.querySelectorAll(`[data-invite-id="${i}"]`).forEach(c=>{const I=c.closest(".lounge-invite-item")||c.closest(".bonding-msg-row");I&&I.remove()})):o==="cancel"&&(C("Challenge cancelled","info"),r.querySelectorAll(`[data-invite-id="${i}"]`).forEach(c=>{const I=c.closest(".lounge-invite-item")||c.closest(".bonding-msg-row");I&&I.remove()})),g&&await qe(g._id),w==="lounge_games"&&await x()}catch(t){C(t.message||"Action failed","error")}}async function R(i){if(!i)return;W=i,ae&&clearInterval(ae);const o=r.querySelector("#bonding-modals-root");let t=null,c=null,I=[],q="",T=null,U=!1,Q=!1,O=0;function h(te){return te?JSON.stringify({status:te.status,turn:te.currentTurnUserId?.toString(),turnColor:te.turn,movesCount:te.moves?.length,dice:te.gameState?.dice,rolled:te.gameState?.rolled,lastRoll:te.gameState?.lastRoll,lastRollColor:te.gameState?.lastRollColor,lastRollBy:te.gameState?.lastRollBy,lastActionText:te.gameState?.lastActionText,tokens:te.gameState?.tokens,board:te.gameState?.board,grid:te.gameState?.grid,fen:te.gameState?.fen,hLines:te.gameState?.hLines,vLines:te.gameState?.vLines,boxes:te.gameState?.boxes,scores:te.gameState?.scores,draw:te.drawOfferedBy?.toString(),rematchOfferedBy:te.rematchOfferedBy?.toString(),rematchDeclined:!!te.rematchDeclined}):""}async function G(){try{return t=await Me(`/bonding/matches/${i}`),t}catch(te){return C(te.message||"Could not load match","error"),X(),null}}if(t=await G(),!t)return;q=h(t);function X(){ae&&clearInterval(ae),T&&clearTimeout(T),U=!1,W=null,o.innerHTML="",w==="lounge_games"&&x(!0),g&&qe(g._id,!0)}ae=setInterval(async()=>{if(!W||W!==i){clearInterval(ae);return}if(!(Q&&Date.now()-O<2500))try{const te=await Me(`/bonding/matches/${i}`);if(!te)return;const Ee=h(te);if(Ee!==q){if(q=Ee,t=te,te.rematchDeclined){C("Rematch was declined","info"),X();return}Z()}}catch{}},800);function Z(){if(!t)return;const te=e?._id||e?.id,Ee=te&&t.player1?.userId?.toString()===te.toString(),Ce=Ee?t.player1:t.player2||t.player1,de=Ee&&t.player2||t.player1,ce=te&&t.currentTurnUserId&&t.currentTurnUserId.toString()===te.toString(),fe=t.status!=="active";let Be=[];t.gameState?.players&&Array.isArray(t.gameState.players)&&t.gameState.players.length>0?Be=t.gameState.players:Be=[t.player1,t.player2].filter(Boolean);const Oe=[{emoji:"🐻",name:"Gentle Bear"},{emoji:"🦌",name:"Clever Deer"},{emoji:"🦊",name:"Swift Fox"},{emoji:"🦁",name:"Mighty Lion"}];o.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card game-arena-modal arena-split-layout">
            <!-- Dedicated Top-Right Close Button -->
            <button class="arena-close-btn" id="btn-close-arena" title="Exit Match">&times;</button>

            <!-- Left Sidebar Panel with Players & Controls -->
            <aside class="arena-sidebar-panel">
              <div class="arena-sidebar-players">
                ${Be.map((be,je)=>{const Re=Oe[je]||{emoji:"🎮",name:"Challenger"},Te=be.userId&&te&&be.userId.toString()===te.toString();let Ae=!1,Le="✕";if(t.gameType==="tictactoe"){const le=be.assignedRole||(je===0?"X":"O");Ae=(t.turn===le||t.currentTurnUserId&&be.userId&&t.currentTurnUserId.toString()===be.userId.toString())&&!fe,Le=le==="O"?"◯":"✕"}else if(t.gameType==="dotsboxes"){const le=t.turn||t.gameState?.turnColor;Ae=(be.color&&be.color===le||t.gameState?.turnIndex!==void 0&&t.gameState.turnIndex===je||t.currentTurnUserId&&be.userId&&t.currentTurnUserId.toString()===be.userId.toString())&&!fe,Le="⏹"}else if(t.gameType==="ludo"){const le=t.turn||t.gameState?.turnColor;Ae=(be.color&&be.color===le||t.currentTurnUserId&&be.userId&&t.currentTurnUserId.toString()===be.userId.toString())&&!fe,Le="🎲"}else{const le=be.assignedRole||(je===0?"white":"black");Ae=(t.turn===le||t.currentTurnUserId&&be.userId&&t.currentTurnUserId.toString()===be.userId.toString())&&!fe,Le="♟"}let D="";t.gameType==="dotsboxes"&&t.gameState?.scores?D=` · ${t.gameState.scores[be.color]||0} pts`:t.gameType==="ludo"&&t.gameState?.tokens&&(D=` · ${(t.gameState.tokens[be.color]||[]).filter(Fe=>Fe.step>=57).length}/4 Home`);const N=be.name?be.name:Re.name,b=Te?"You":"Opponent";return`
                    <div class="game-sidebar-player-row ${Ae?"active-turn":""}">
                      <div class="turn-indicator-slot">
                        ${Ae?`
                          <div class="turn-pointer-pill">
                            <span class="pill-sym">${Le}</span>
                            <span class="pill-txt">Turn</span>
                          </div>
                        `:""}
                      </div>
                      <div class="game-player-avatar-circle p-color-${je}">
                        <span class="avatar-emoji">${Re.emoji}</span>
                      </div>
                      <div class="game-player-meta">
                        <div class="game-player-name" title="${y(N)}">${y(N)}</div>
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
                  ${fe?`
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
              ${t.drawOfferedBy&&t.drawOfferedBy.toString()!==te?.toString()&&!fe?`
                <div class="arena-draw-offer-banner">
                  <span>🤝 ${y(de?.name||"Opponent")} has offered a draw. Accept?</span>
                  <div style="display:flex;gap:8px;">
                    <button class="btn-accept-draw" id="btn-confirm-accept-draw">Accept Draw</button>
                    <button class="btn-decline-draw" id="btn-confirm-decline-draw">Decline</button>
                  </div>
                </div>
              `:""}

              <!-- Main Playing Board -->
              <div class="arena-board-wrap">
                ${t.gameType==="dotsboxes"?V(Ee):""}
                ${t.gameType==="chess"?oe(Ee):""}
                ${t.gameType==="tictactoe"?se():""}
                ${t.gameType==="ludo"?ue(Ee):""}
              </div>

              <!-- Match Result Banner (When finished) -->
              ${fe?`
                <div class="arena-game-over-banner">
                  <div class="game-over-icon">${t.winnerId&&t.winnerId.toString()===te?.toString()?"🏆":t.status==="draw"?"🤝":"🎖️"}</div>
                  <div class="game-over-text">
                    <h4>${t.winnerId&&t.winnerId.toString()===te?.toString()?"VICTORY!":t.status==="draw"?"STALEMATE / DRAW":`${y(t.winnerName)} Wins!`}</h4>
                    <p>Reason: ${y(t.winningReason||"Match concluded")}</p>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    ${t.rematchOfferedBy&&t.rematchOfferedBy.toString()===te?.toString()?`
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
      `,Se(ce,Ee,Ce)}function V(te,Ee,Ce){const de=t.gameState||{},ce=de.rows||4,fe=de.cols||4,Be=de.players||[{...t.player1,color:"red",assignedRole:"red"},{...t.player2,color:"blue",assignedRole:"blue"}],Oe=de.activeColors||["red","blue"],be=t.turn||de.turnColor||"red",je=e?._id||e?.id,Te=(Be.find(ve=>ve.userId&&ve.userId.toString()===je?.toString())||Be[0])?.color||(te?"red":"blue"),Ae=Te===be&&t.status==="active",Le=de.scores||{red:0,blue:0,green:0,amber:0},D=de.hLines||Array(ce+1).fill(null).map(()=>Array(fe).fill(null)),N=de.vLines||Array(ce).fill(null).map(()=>Array(fe+1).fill(null)),b=de.boxes||Array(ce).fill(null).map(()=>Array(fe).fill(null)),le={red:{name:"Red",hex:"#ef4444",light:"rgba(239,68,68,0.18)",border:"#f87171"},blue:{name:"Blue",hex:"#3b82f6",light:"rgba(59,130,246,0.18)",border:"#60a5fa"},green:{name:"Green",hex:"#10b981",light:"rgba(16,185,129,0.18)",border:"#34d399"},amber:{name:"Amber",hex:"#f59e0b",light:"rgba(245,158,11,0.18)",border:"#fbbf24"}},re=Be.find(ve=>ve.color===be),Fe=re?y(re.name):be.toUpperCase();let H=[];for(let ve=0;ve<=ce*2;ve++)for(let he=0;he<=fe*2;he++){const Pe=ve%2===0,bt=he%2===0;if(Pe&&bt)H.push(`
              <div class="dots-cell dot-intersection" data-r="${ve/2}" data-c="${he/2}">
                <span class="dots-dot"></span>
              </div>
            `);else if(Pe&&!bt){const Ie=ve/2,De=Math.floor(he/2),we=D[Ie]&&D[Ie][De],Y=!!we,Ue=we?.color||"",_e=Ae&&!Y&&t.status==="active";H.push(`
              <div 
                class="dots-cell dots-line h-line ${Y?"drawn color-"+Ue:""} ${_e?"clickable my-color-"+Te:""}"
                data-type="h" 
                data-r="${Ie}" 
                data-c="${De}"
                role="button"
                tabindex="${_e?"0":"-1"}"
                title="${Y?`Drawn by ${y(we.player||Ue)}`:_e?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else if(!Pe&&bt){const Ie=Math.floor(ve/2),De=he/2,we=N[Ie]&&N[Ie][De],Y=!!we,Ue=we?.color||"",_e=Ae&&!Y&&t.status==="active";H.push(`
              <div 
                class="dots-cell dots-line v-line ${Y?"drawn color-"+Ue:""} ${_e?"clickable my-color-"+Te:""}"
                data-type="v" 
                data-r="${Ie}" 
                data-c="${De}"
                role="button"
                tabindex="${_e?"0":"-1"}"
                title="${Y?`Drawn by ${y(we.player||Ue)}`:_e?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else{const Ie=Math.floor(ve/2),De=Math.floor(he/2),we=b[Ie]&&b[Ie][De],Y=!!we,Ue=we?.owner||"",_e=we?.ownerName?we.ownerName.charAt(0).toUpperCase():Ue.charAt(0).toUpperCase();H.push(`
              <div class="dots-cell dots-box ${Y?"claimed color-"+Ue:""}" data-br="${Ie}" data-bc="${De}">
                ${Y?`
                  <div class="dots-box-claim-badge">
                    <span class="box-owner-initial">${_e}</span>
                    <span class="box-score-tag">+1</span>
                  </div>
                `:""}
              </div>
            `)}}return`
        <div class="dotsboxes-arena-layout">
          <!-- Scoreboard Header for up to 4 Players -->
          <div class="dotsboxes-scoreboard">
            ${Oe.map(ve=>{const he=Be.find(De=>De.color===ve)||{name:le[ve].name},Pe=be===ve&&t.status==="active",bt=he.userId&&he.userId.toString()===je?.toString(),Ie=Le[ve]||0;return`
                <div class="dots-player-card ${ve} ${Pe?"is-turn-active":""}">
                  <div class="dots-player-header">
                    <span class="dots-player-dot" style="background:${le[ve].hex}"></span>
                    <span class="dots-player-name">${y(he.name)} ${bt?"(You)":""}</span>
                    ${Pe?'<span class="dots-turn-pill">TURN</span>':""}
                  </div>
                  <div class="dots-player-score">
                    <span class="score-val" style="color:${le[ve].hex}">${Ie}</span>
                    <span class="score-lbl">boxes</span>
                  </div>
                </div>
              `}).join("")}
          </div>

          <!-- Board Grid Container (9x9) -->
          <div class="dotsboxes-board-wrapper">
            <div class="dotsboxes-grid">
              ${H.join("")}
            </div>
          </div>

          <!-- Console & Status Bar -->
          <div class="dotsboxes-console-bar">
            <div class="dots-guidance ${Ae?"highlight":""}">
              ${Ae?`👉 It is your turn (<strong>${le[Te].name}</strong>)! Click any open line between two dots to draw.`:`⏳ Waiting for <strong>${Fe}</strong> (<strong>${le[be]?.name||be}</strong>) to draw a line...`}
            </div>
            <div class="dots-caption">
              ${y(de.lastActionText||"Connect 4 sides to claim a box and earn a bonus turn!")}
            </div>
          </div>
        </div>
      `}function oe(te){const Ee=t.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Ce=new Sa(Ee),de=te?t.player1.assignedRole==="white":t.player2.assignedRole==="white",ce={p:"♟",r:"♜",n:"♞",b:"♝",q:"♛",k:"♚",P:"♙",R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔"},fe=de?["a","b","c","d","e","f","g","h"]:["h","g","f","e","d","c","b","a"],Be=de?[8,7,6,5,4,3,2,1]:[1,2,3,4,5,6,7,8];let Oe='<div class="chess-board-grid">';for(const Re of Be)for(const Te of fe){const Ae=`${Te}${Re}`,Le=Ce.get(Ae),D=(Te.charCodeAt(0)-97+Re)%2!==0,N=c===Ae,b=I.includes(Ae),le=Le?Le.color==="w"?ce[Le.type.toUpperCase()]:ce[Le.type]:"";Oe+=`
            <div class="chess-sq ${D?"light":"dark"} ${N?"selected":""} ${b?"legal-dot":""}" data-square="${Ae}">
              ${le?`<span class="chess-piece ${Le.color==="w"?"white-piece":"black-piece"}">${le}</span>`:""}
            </div>
          `}Oe+="</div>";const je=(t.moves||[]).map(Re=>`
        <span class="chess-move-token">${Re.moveNum}. ${Re.moveData?.san||""}</span>
      `).join(" ");return`
        <div class="chess-arena-layout">
          ${Oe}
          <div class="chess-sidebar-notation">
            <div class="notation-head">Move Notation</div>
            <div class="notation-feed">${je||'<span class="muted">No moves yet</span>'}</div>
          </div>
        </div>
      `}function se(){const te=t.gameState?.board||Array(9).fill(null),Ee=t.winningCells||[];return`
        <div class="ttt-modern-court">
          <div class="ttt-modern-grid">
            ${te.map((Ce,de)=>{const ce=Ee.includes(de);let fe="";return Ce==="X"?fe=`
                  <svg class="ttt-svg-symbol x" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <line x1="15" y1="15" x2="43" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                    <line x1="43" y1="15" x2="15" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                  </svg>
                `:Ce==="O"&&(fe=`
                  <svg class="ttt-svg-symbol o" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <circle cx="29" cy="29" r="16" stroke="#FF2A5F" stroke-width="8" fill="none"/>
                  </svg>
                `),`
                <div class="ttt-cell ttt-modern-tile ${Ce?"filled":"empty"} ${ce?"win-cell":""}" data-cell-idx="${de}">
                  ${fe}
                </div>
              `}).join("")}
          </div>
        </div>
      `}function ue(te,Ee,Ce){const de=t.gameState||{},ce=de.activeColors||["red","green"],fe=de.players||[{...t.player1,color:"red",assignedRole:"red",isBot:!1},{...t.player2,color:"green",assignedRole:"green",isBot:!1}],Be=de.tokens||{},Oe=l=>{const v=Be[l]||(l==="red"?de.p1Tokens:l==="green"?de.p2Tokens:[])||[];return Array.from({length:4},(K,ne)=>v[ne]||{id:ne,step:-1})},be=Oe("red"),je=Oe("green"),Re=Oe("yellow"),Te=Oe("blue"),Ae=e?._id||e?.id,D=(fe.find(l=>l.userId&&l.userId.toString()===Ae?.toString())||fe[0])?.color||(te?"red":"green"),N=de.turnColor||t.turn||"red",b=D===N&&t.status==="active",le=!!de.rolled,re=de.dice,Fe=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]],H=[[7,1],[7,2],[7,3],[7,4],[7,5]],ve=[[1,7],[2,7],[3,7],[4,7],[5,7]],he=[[7,13],[7,12],[7,11],[7,10],[7,9]],Pe=[[13,7],[12,7],[11,7],[10,7],[9,7]],bt=[0,8,13,21,26,34,39,47];function Ie(l,v){return v<0?null:v>=56?l==="red"?[7,6]:l==="green"?[6,7]:l==="yellow"?[7,8]:[8,7]:l==="red"?v<=50?Fe[v]:H[v-51]:l==="green"?v<=50?Fe[(13+v)%52]:ve[v-51]:l==="yellow"?v<=50?Fe[(26+v)%52]:he[v-51]:v<=50?Fe[(39+v)%52]:Pe[v-51]}function De(l,v){return l!==D||!b||!le||!re||t.status!=="active"?!1:v.step===-1?re===6:v.step>=0&&v.step+re<=56}const we={},Y=(l,v)=>{v.forEach(K=>{if(K.step>=0&&K.step<56){const ne=Ie(l,K.step);if(ne){const xe=ne[0]+","+ne[1];(we[xe]=we[xe]||[]).push({color:l,id:K.id,step:K.step,movable:De(l,K)})}}})};ce.includes("red")&&Y("red",be),ce.includes("green")&&Y("green",je),ce.includes("yellow")&&Y("yellow",Re),ce.includes("blue")&&Y("blue",Te);const Ue={};Fe.forEach(([l,v],K)=>{Ue[l+","+v]=K});const _e={};H.forEach(([l,v],K)=>{_e[l+","+v]=K+1});const Qe={};ve.forEach(([l,v],K)=>{Qe[l+","+v]=K+1});const xt={};he.forEach(([l,v],K)=>{xt[l+","+v]=K+1});const Ut={};Pe.forEach(([l,v],K)=>{Ut[l+","+v]=K+1});const Ht=[];for(let l=0;l<15;l++)for(let v=0;v<15;v++){if(l<6&&v<6||l<6&&v>8||l>8&&v<6||l>8&&v>8||l>=6&&l<=8&&v>=6&&v<=8)continue;const K=l+","+v,ne=Ue[K],xe=ne!==void 0&&bt.includes(ne),st=l===6&&v===1,ft=l===1&&v===8,it=l===8&&v===13,Wt=l===13&&v===6,Ia=_e[K],Aa=Qe[K],Da=xt[K],_a=Ut[K];let vt="ludo-cell";st?vt+=" cell-red-start":ft?vt+=" cell-green-start":it?vt+=" cell-yellow-start":Wt?vt+=" cell-blue-start":Ia?vt+=" cell-red-stretch":Aa?vt+=" cell-green-stretch":Da?vt+=" cell-yellow-stretch":_a?vt+=" cell-blue-stretch":xe&&(vt+=" cell-safe-star");const Ea=we[K]||[];Ht.push(`
            <div class="${vt}" style="grid-row:${l+1};grid-column:${v+1}" data-pos="${K}">
              ${xe?'<span class="cell-star-glyph">⭐</span>':""}
              ${st||ft||it||Wt?'<span class="cell-arrow-glyph">➔</span>':""}
              ${Ea.map(At=>`
                <div class="ludo-token token-${At.color} ${At.movable?"movable":""}" data-token-id="${At.id}" data-color="${At.color}" title="${At.color.toUpperCase()} Pawn ${At.id+1}">
                  <span>${At.id+1}</span>
                </div>
              `).join("")}
            </div>
          `)}function ea(l,v=!1){if(v||!l)return`
            <div class="ludo-direct-number-box num-prompt" role="img" aria-label="Dice ready">
              <span class="ludo-direct-num prompt-icon" style="font-size:30px;line-height:1;">🎲</span>
            </div>
          `;const K=Math.max(1,Math.min(6,Number(l)||1));return`
          <div class="ludo-direct-number-box num-${K}" role="img" aria-label="Number ${K}">
            <span class="ludo-direct-num">${K}</span>
          </div>
        `}function It(l,v,K,ne,xe){const st=`${l}-yard`;if(!K)return`
            <div class="ludo-yard ${st}">
              <div class="yard-box decorative">
                <div class="yard-title">${v} (Inactive)</div>
              </div>
            </div>
          `;const ft=xe.filter(it=>it.step===56).length;return`
          <div class="ludo-yard ${st} ${N===l?"yard-active-turn":""}">
            <div class="yard-box">
              <div class="yard-title">
                <span>${v}</span>
                ${ft>0?`<span class="yard-home-badge" title="${ft} of 4 pawns reached Home!">👑 ${ft}/4 Home</span>`:""}
                ${ne?`<small class="yard-player-lbl">${y(ne.name)}${ne.isBot?" 🤖":""}</small>`:""}
              </div>
              <div class="yard-slots">
                ${xe.map((it,Wt)=>`
                  <div class="yard-token-slot ${it.step===56?"slot-home":""}">
                    ${it.step===-1?`
                      <div class="ludo-token token-${l} ${De(l,it)?"movable":""}" data-token-id="${it.id}" data-color="${l}" title="${l.toUpperCase()} Pawn ${it.id+1}">
                        <span>${it.id+1}</span>
                      </div>
                    `:it.step===56?`
                      <div class="ludo-token token-reached-home token-${l}" title="${l.toUpperCase()} Pawn ${it.id+1} Reached Home! 👑">
                        <span class="home-crown-mini">👑</span>
                        <span>${it.id+1}</span>
                      </div>
                    `:`<span class="slot-empty">${Wt+1}</span>`}
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `}const Mt=fe.find(l=>l.color==="red"),Gt=fe.find(l=>l.color==="green"),ta=fe.find(l=>l.color==="yellow"),aa=fe.find(l=>l.color==="blue"),qt=fe.find(l=>l.color===N)||(N==="red"?Mt:Gt),yt=qt?y(qt.name):N.toUpperCase(),na={red:"🔴",green:"🟢",yellow:"🟡",blue:"🔵"}[N]||"🔴",mt=!!(le&&(re||de.lastRoll&&de.lastRollColor===N)),kt=re||(mt?de.lastRoll:null),Pt=b&&!mt&&t.status==="active",S=Oe(D).filter(l=>De(D,l));return`
        <div class="ludo-arena-layout">
          <div class="ludo-board-grid">
            <!-- 1. Red Base Yard (Top-Left 6x6) -->
            ${It("red","🔴 Red Base",ce.includes("red"),Mt,be)}

            <!-- 2. Green Base Yard (Top-Right 6x6) -->
            ${It("green","🟢 Green Base",ce.includes("green"),Gt,je)}

            <!-- 3. Blue Base Yard (Bottom-Left 6x6) -->
            ${It("blue","🔵 Blue Base",ce.includes("blue"),aa,Te)}

            <!-- 4. Yellow Base Yard (Bottom-Right 6x6) -->
            ${It("yellow","🟡 Yellow Base",ce.includes("yellow"),ta,Re)}

            <!-- 5. Center Home Victory Zone (3x3) with celebratory crowned pawns -->
            <div class="ludo-center-home">
              <div class="home-triangle red-tri">
                ${be.filter(l=>l.step===56).map(l=>`<div class="home-tri-pawn red" title="Red Pawn ${l.id+1} Home! 👑">👑${l.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle green-tri">
                ${je.filter(l=>l.step===56).map(l=>`<div class="home-tri-pawn green" title="Green Pawn ${l.id+1} Home! 👑">👑${l.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle yellow-tri">
                ${Re.filter(l=>l.step===56).map(l=>`<div class="home-tri-pawn yellow" title="Yellow Pawn ${l.id+1} Home! 👑">👑${l.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle blue-tri">
                ${Te.filter(l=>l.step===56).map(l=>`<div class="home-tri-pawn blue" title="Blue Pawn ${l.id+1} Home! 👑">👑${l.id+1}</div>`).join("")}
              </div>
              <div class="home-center-core">
                <span class="home-crown">🏆</span>
                <div class="home-finished-tokens">
                  ${[...be.filter(l=>l.step===56).map(l=>({col:"red",id:l.id})),...je.filter(l=>l.step===56).map(l=>({col:"green",id:l.id})),...Re.filter(l=>l.step===56).map(l=>({col:"yellow",id:l.id})),...Te.filter(l=>l.step===56).map(l=>({col:"blue",id:l.id}))].map(l=>`
                    <div class="tok-home-champion ${l.col}" title="${l.col.toUpperCase()} Pawn ${l.id+1} Reached Home! 👑">
                      <span class="champ-crown">👑</span>
                      <span class="champ-num">${l.id+1}</span>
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
                class="ludo-3d-dice ${Pt?"clickable":""} ${mt?"just-rolled":""} border-${N}"
                id="btn-interactive-ludo-dice"
                role="button"
                tabindex="${Pt?"0":"-1"}"
                title="${Pt?"Tap dice to roll!":b?"Choose a pawn to move":mt?`${yt} rolled ${kt}`:`Waiting for ${yt} to roll`}"
                style="${Pt?"cursor:pointer;touch-action:manipulation;":""}"
              >
                ${ea(kt,!mt)}
              </div>
            </div>

            <div class="ludo-console-status-pane">
              <div class="ludo-turn-indicator-bar">
                <span class="ludo-turn-dot ${N}"></span>
                <span class="ludo-turn-player-tag">
                  <strong>${yt}</strong> (${N.toUpperCase()})
                </span>
                ${b?'<span class="badge green" style="font-size:10px;padding:2px 6px;">YOUR TURN</span>':`<span class="badge blue" style="font-size:10px;padding:2px 6px;">OPPONENT'S TURN</span>`}
              </div>

              <div class="ludo-guidance-message ${b&&mt?"highlight":""}">
                ${b&&!mt&&t.status==="active"?"👉 It is your turn! <strong>Click the dice</strong> to roll!":b&&mt&&t.status==="active"?S.length>0?S.length===1?`🎲 Rolled <strong>${kt}</strong>! Auto-advancing single pawn...`:`🎲 Rolled <strong>${kt}</strong>! Tap your <strong>glowing pawn</strong> to move!`:`🎲 Rolled <strong>${kt}</strong>. No legal moves possible — turn passing...`:t.status==="active"?mt?`🎲 ${na} <strong>${yt}</strong> rolled <strong>${kt}</strong>!`:`⏳ Waiting for <strong>${yt}</strong> to roll the dice...`:"🏁 Match Concluded"}
              </div>

              <div class="ludo-last-action-caption">
                ${y(de.lastActionText||"Match live!")}
              </div>
            </div>
          </div>
        </div>
      `}function Se(te,Ee,Ce){const de=o.querySelector("#btn-close-arena");de&&(de.onclick=X);const ce=o.querySelector("#btn-sidebar-leave");ce&&(ce.onclick=X);const fe=o.querySelector("#btn-arena-settings");fe&&(fe.onclick=()=>{C(`🎮 ${t.gameTitle} • Code ${(t._id||"7370").slice(-4).toUpperCase()} • Audio & Visual cues enabled`,"info")});const Be=o.querySelector("#btn-arena-resign");Be&&(Be.onclick=async()=>{if(confirm("Are you sure you want to resign this match?"))try{Be.disabled=!0,await ke(`/bonding/matches/${i}/action`,{action:"resign"}),await G(),Z()}catch(D){C(D.message||"Resign failed","error"),Be.disabled=!1}});const Oe=o.querySelector("#btn-arena-draw");Oe&&(Oe.onclick=async()=>{try{await ke(`/bonding/matches/${i}/action`,{action:"offer_draw"}),C("Draw offer sent to opponent","info"),await G(),Z()}catch(D){C(D.message||"Draw offer failed","error")}});const be=o.querySelector("#btn-confirm-accept-draw");be&&(be.onclick=async()=>{try{await ke(`/bonding/matches/${i}/action`,{action:"accept_draw"}),C("Draw agreed!","info"),await G(),Z()}catch(D){C(D.message,"error")}});const je=o.querySelector("#btn-confirm-decline-draw");je&&(je.onclick=async()=>{try{await ke(`/bonding/matches/${i}/action`,{action:"decline_draw"}),await G(),Z()}catch(D){C(D.message,"error")}}),[o.querySelector("#btn-arena-delete-match"),o.querySelector("#btn-arena-delete-match-ended")].filter(Boolean).forEach(D=>{D.onclick=async()=>{if(confirm("Are you sure you want to permanently delete this match?"))try{D.disabled=!0,await at(`/bonding/matches/${i}`),C("Match deleted","success"),X(),w==="lounge_games"&&await x()}catch(N){C(N.message||"Failed to delete match","error"),D.disabled=!1}}});const Te=o.querySelector("#btn-arena-rematch-action");Te&&(Te.onclick=async()=>{try{Te.disabled=!0,Te.textContent="Requesting...";const D=await ke(`/bonding/matches/${i}/action`,{action:"rematch_request"});D.match&&(t=D.match,q=h(D.match),Z(),C("Rematch request sent! Waiting for opponent ⚔️","info"))}catch(D){C(D.message||"Rematch request failed","error"),Te.disabled=!1,Te.textContent="🔄 Request Rematch"}});const Ae=o.querySelector("#btn-arena-accept-rematch");Ae&&(Ae.onclick=async()=>{try{Ae.disabled=!0,Ae.textContent="Starting...";const D=await ke(`/bonding/matches/${i}/action`,{action:"rematch_accept"});D.match&&(t=D.match,q=h(D.match),C("Rematch started! Same game is live ⚔️","success"),Z())}catch(D){C(D.message||"Could not accept rematch","error"),Ae.disabled=!1}});const Le=o.querySelector("#btn-arena-decline-rematch");if(Le&&(Le.onclick=async()=>{try{await ke(`/bonding/matches/${i}/action`,{action:"rematch_decline"}),C("Rematch declined","info"),X()}catch{X()}}),t.gameType==="dotsboxes"&&te&&t.status==="active"&&o.querySelectorAll(".dots-line.clickable").forEach(D=>{D.onclick=async()=>{const N=D.dataset.type,b=D.dataset.r,le=D.dataset.c;try{D.style.opacity="0.5";const re=await ke(`/bonding/matches/${i}/move`,{type:N,r:b,c:le});t=re,q=h(re),Z()}catch(re){D.style.opacity="1",C(re.message||"Failed to draw line","error")}}}),t.gameType==="chess"&&te&&t.status==="active"){const D=t.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",N=new Sa(D),b=Ce.assignedRole==="white"?"w":"b";o.querySelectorAll(".chess-sq").forEach(le=>{le.onclick=async()=>{const re=le.dataset.square;if(c){if(c===re){c=null,I=[],Z();return}if(I.includes(re)){const H=N.get(c);let ve;H&&H.type==="p"&&(re.endsWith("8")||re.endsWith("1"))&&(ve=prompt("Pawn Promotion! Choose: q (Queen), r (Rook), b (Bishop), n (Knight)","q")||"q");try{const he={from:c,to:re,promotion:ve?ve.toLowerCase():void 0};c=null,I=[],t=await ke(`/bonding/matches/${i}/move`,{move:he}),Z()}catch(he){C(he.message||"Illegal chess move","error"),c=null,I=[],Z()}return}}const Fe=N.get(re);Fe&&Fe.color===b?(c=re,I=N.moves({square:re,verbose:!0}).map(ve=>ve.to),Z()):(c=null,I=[],Z())}})}if(t.gameType==="tictactoe"&&te&&t.status==="active"&&o.querySelectorAll(".ttt-cell.empty").forEach(D=>{D.onclick=async()=>{const N=D.dataset.cellIdx;try{D.style.opacity="0.5",t=await ke(`/bonding/matches/${i}/move`,{cellIndex:Number(N)}),Z()}catch(b){C(b.message||"Invalid move","error")}}}),t.gameType==="ludo"&&t.status==="active"){const D=t.gameState||{},N=!!D.rolled,b=D.turnColor||t.turn||"red",le=!!(N&&(D.dice||D.lastRoll&&D.lastRollColor===b)),re=e?._id||e?.id,Fe=D.players||[{...t.player1,color:"red",assignedRole:"red",isBot:!1},{...t.player2,color:"green",assignedRole:"green",isBot:!1}],H=re&&t.player1.userId.toString()===re.toString(),he=(Fe.find(we=>we.userId&&we.userId.toString()===re?.toString())||(H?Fe[0]:Fe[1]))?.color||(H?"red":"green"),Pe=he===b&&t.status==="active",bt=Fe.find(we=>we.color===b)||(b==="red"?t.player1:t.player2),Ie=y(bt?.name||(b==="red"?"Player 1":"Player 2")),De=o.querySelector("#btn-interactive-ludo-dice");if(De){const we=async Y=>{if(Y&&(Y.preventDefault(),Y.stopPropagation()),!Pe){C(`${Ie}'s turn right now`,"info");return}if(le){C("Dice already rolled! Tap your glowing pawn to move.","info");return}if(t.status!=="active"){C("Match has ended","info");return}if(Q||De.dataset.rolling==="true")return;Q=!0,O=Date.now(),De.dataset.rolling="true",De.classList.add("rolling");let Ue=0;const _e=setInterval(()=>{Ue++;const Qe=Math.floor(Math.random()*6)+1;De.innerHTML=renderNumberDisplay(Qe),Ue>=4&&clearInterval(_e)},50);try{const Qe=await ke(`/bonding/matches/${i}/move`,{action:"roll"});clearInterval(_e),t=Qe,q=h(Qe),Z()}catch(Qe){clearInterval(_e),C(Qe.message||"Failed to roll dice","error"),De&&(delete De.dataset.rolling,De.classList.remove("rolling"))}finally{Q=!1}};De.onclick=we,De.onkeydown=Y=>{(Y.key==="Enter"||Y.key===" ")&&(Y.preventDefault(),we(Y))}}if(Pe&&le){const Y=(D.tokens||{})[he]||[],Ue=D.dice||D.lastRoll||0,_e=Y.filter(Qe=>Qe.step===-1&&Ue===6||Qe.step>=0&&Qe.step+Ue<=56);if(_e.length===1&&!U){U=!0;const Qe=_e[0];T&&clearTimeout(T),T=setTimeout(async()=>{try{const xt=await ke(`/bonding/matches/${i}/move`,{action:"move",tokenId:Number(Qe.id)});t=xt,q=h(xt),U=!1,Z()}catch(xt){U=!1,C(xt.message||"Auto-move failed","error")}},400)}}Pe&&N&&o.querySelectorAll(".ludo-token.movable").forEach(we=>{we.onclick=async Y=>{Y.stopPropagation();const Ue=we.dataset.tokenId;try{we.style.opacity="0.5";const _e=await ke(`/bonding/matches/${i}/move`,{action:"move",tokenId:Number(Ue)});t=_e,q=h(_e),Z()}catch(_e){C(_e.message||"Invalid token move","error"),we.style.opacity="1"}}})}}Z()}function E(){if(!g||g.type==="direct")return;const i=r.querySelector("#bonding-modals-root"),o=O=>O==="employee"||O==="admin"||O==="superadmin",t=g.members||[],c=new Set(t.map(O=>O.userId?.toString())),I=A.filter(O=>o(O.role)&&!c.has(O._id.toString()));i.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>👥 Group Members · ${y(g.name)}</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>

          <div class="bonding-modal-body">
            <!-- Add New Member Section -->
            <div class="bonding-form-section">
              <label class="bonding-form-label">Add Colleague to this Group (Employees & Admins only):</label>
              <div class="bonding-add-member-row">
                <select id="sel-add-colleague" class="bonding-select">
                  <option value="">Select an employee or admin to add...</option>
                  ${I.map(O=>`
                    <option value="${O._id}">${y(O.name)} (${y(O.role==="superadmin"?"Superadmin":O.role==="admin"?"Admin":"Employee")})</option>
                  `).join("")}
                </select>
                <button class="bonding-btn-primary" id="btn-submit-add-member" ${I.length===0?"disabled":""}>
                  Add to Group
                </button>
              </div>
              ${I.length===0?'<div class="bonding-hint-text">All active employees and administrators are already members of this group!</div>':""}
            </div>

            <!-- Current Members List -->
            <div class="bonding-form-section" style="margin-top: 20px;">
              <label class="bonding-form-label">Current Members (${t.length}):</label>
              <div class="bonding-members-list">
                ${t.map(O=>{const h=e?._id||e?.id,G=h&&O.userId&&O.userId.toString()===h.toString(),X=g.createdBy&&g.createdBy.userId&&String(g.createdBy.userId)===String(h),Z=d==="superadmin"||e?.role==="superadmin",V=X||Z;return`
                    <div class="bonding-member-item">
                      <div class="bonding-member-left">
                        <div class="bonding-member-avatar">${(O.name||"U").slice(0,1).toUpperCase()}</div>
                        <div class="bonding-member-info">
                          <span class="bonding-member-name">${y(O.name)} ${G?'<span class="you-badge">(You)</span>':""}</span>
                          <span class="bonding-member-role">${y(O.role||"Member")}</span>
                        </div>
                      </div>
                      <div class="bonding-member-actions">
                        ${G?`
                          <button class="bonding-btn-danger btn-leave-group-action" data-user-id="${O.userId}">
                            🚪 Leave Group
                          </button>
                        `:V?`
                          <button class="bonding-btn-danger btn-remove-member" data-user-id="${O.userId}" data-name="${y(O.name)}">
                            Remove
                          </button>
                        `:""}
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>

            ${(()=>{const O=e?._id||e?.id,h=g.createdBy&&g.createdBy.userId&&String(g.createdBy.userId)===String(O),G=d==="superadmin"||e?.role==="superadmin";return h||G?`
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
    `,i.querySelector(".bonding-modal-close").onclick=()=>{i.innerHTML=""};const q=i.querySelector("#btn-modal-delete-group");q&&(q.onclick=()=>{i.innerHTML="",L()});const T=i.querySelector("#btn-modal-leave-group");T&&(T.onclick=()=>{i.innerHTML="",z()}),i.querySelectorAll(".btn-leave-group-action").forEach(O=>{O.onclick=()=>{i.innerHTML="",z()}});const U=i.querySelector("#btn-submit-add-member");U&&(U.onclick=async()=>{const h=i.querySelector("#sel-add-colleague").value;if(!h){C("Please select a colleague to add","warning");return}try{U.disabled=!0,U.textContent="Adding...";const G=await Jt(`/bonding/channels/${g._id}/members`,{action:"add",userIds:[h]});C("Colleague added to group! 🎉","success"),g=G.channel,i.innerHTML="",await qe(g._id),Ne()}catch(G){C(G.message||"Failed to add member","error"),U.disabled=!1,U.textContent="Add to Group"}}),i.querySelectorAll(".btn-remove-member").forEach(O=>{O.onclick=async()=>{const h=O.dataset.userId,G=O.dataset.name;if(confirm(`Are you sure you want to remove ${G} from this group?`))try{O.disabled=!0;const X=await Jt(`/bonding/channels/${g._id}/members`,{action:"remove",userId:h});C(`${G} removed from group`,"info"),g=X.channel,i.innerHTML="",await qe(g._id),Ne()}catch(X){C(X.message||"Failed to remove member","error"),O.disabled=!1}}})}async function z(){if(!g||g.type==="direct")return;const i=g.name;if(confirm(`Are you sure you want to leave the group "${i}"?`))try{await ke(`/bonding/channels/${g._id}/leave`,{}),C(`You left "${i}"`,"info"),m=await Me("/bonding/channels").catch(()=>[]),g=m.find(t=>t.type==="group")||m[0]||null,Ve(),Ne(),g&&await qe(g._id)}catch(t){C(t.message||"Failed to leave group","error")}}async function L(){if(!g||g.type==="direct")return;const i=g.name;if(confirm(`Are you sure you want to delete the group "${i}"?

All messages in this lounge will be deleted.`))try{await at(`/bonding/channels/${g._id}`),C(`Group "${i}" deleted successfully`,"success"),m=await Me("/bonding/channels").catch(()=>[]),g=m.find(t=>t.type==="group")||m[0]||null,Ve(),Ne(),g&&await qe(g._id)}catch(t){C(t.message||"Failed to delete group","error")}}function u(){const i=r.querySelector("#bonding-modals-root"),o=I=>I==="employee"||I==="admin"||I==="superadmin",t=A.filter(I=>!I.isSelf&&o(I.role));i.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>💬 Start a Personal Direct Chat</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>
          <div class="bonding-modal-body">
            <p class="bonding-hint-text">Choose any employee or administrator to start a 1-on-1 private conversation.</p>
            <div class="bonding-user-pick-list">
              ${t.map(I=>`
                <div class="bonding-user-pick-item" data-user-id="${I._id}" data-name="${y(I.name)}">
                  <div class="bonding-member-avatar">${I.name.slice(0,1).toUpperCase()}</div>
                  <div class="bonding-user-pick-info">
                    <span class="user-pick-name">${y(I.name)}</span>
                    <span class="user-pick-role">${y(I.role==="superadmin"?"Superadmin":I.role==="admin"?"Admin":"Employee")} · ${y(I.email||"")}</span>
                  </div>
                  <button class="bonding-btn-primary">Chat Now</button>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `,i.querySelector(".bonding-modal-close").onclick=()=>{i.innerHTML=""},i.querySelectorAll(".bonding-user-pick-item").forEach(I=>{I.onclick=async()=>{const q=I.dataset.userId;try{const T=await ke("/bonding/channels",{type:"direct",targetUserId:q});i.innerHTML="",m=await Me("/bonding/channels"),g=m.find(U=>U._id===T._id)||T,Ve(),Ne(),await qe(g._id)}catch(T){C(T.message||"Failed to open personal chat","error")}}})}function B(){const i=r.querySelector("#bonding-modals-root"),o=T=>T==="employee"||T==="admin"||T==="superadmin",t=A.filter(T=>!T.isSelf&&o(T.role));i.innerHTML=`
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
                ${t.map(T=>`
                  <label class="bonding-check-label">
                    <input type="checkbox" class="new-group-member-chk" value="${T._id}" />
                    <span>${y(T.name)} (${y(T.role==="superadmin"?"Superadmin":T.role==="admin"?"Admin":"Employee")})</span>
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
    `,i.querySelector(".bonding-modal-close").onclick=()=>{i.innerHTML=""},i.querySelector("#btn-cancel-create-grp").onclick=()=>{i.innerHTML=""};let c="👥";const I=i.querySelectorAll(".avatar-opt");I.forEach(T=>{T.onclick=()=>{I.forEach(U=>U.classList.remove("active")),T.classList.add("active"),c=T.textContent.trim()}});const q=i.querySelector("#btn-confirm-create-grp");q.onclick=async()=>{const T=i.querySelector("#new-group-name"),U=i.querySelector("#new-group-desc"),Q=T.value.trim();if(!Q){C("Please enter a group name","warning"),T.focus();return}const O=i.querySelectorAll(".new-group-member-chk:checked"),h=Array.from(O).map(G=>G.value);try{q.disabled=!0,q.textContent="Creating...";const G=await ke("/bonding/channels",{type:"group",name:Q,description:U.value.trim(),avatar:c,memberIds:h});C(`Group "${Q}" created! 🎉`,"success"),i.innerHTML="",m=await Me("/bonding/channels"),g=m.find(X=>X._id===G._id)||G,Ve(),Ne(),await qe(g._id)}catch(G){C(G.message||"Failed to create group","error"),q.disabled=!1,q.textContent="Create Group 🎉"}}}function k(i,o){const t=document.querySelector(".bonding-chat-emoji-palette");if(t){t.remove();return}const c=[{name:"Smileys & Faces",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","😊","😇","🙂","😉","😍","🥰","😘","😋","😎","🤔","🤨","😐","😴","🤯","🥳","🥺"]},{name:"Hands & People",icon:"👍",emojis:["👍","👎","👏","🙌","👐","🤝","✌️","🤞","🤟","🤘","🤙","👈","👉","👆","👇","💪","🫡","🙏","🙋","🙆"]},{name:"Celebration & Work",icon:"🎉",emojis:["🎉","🎊","🔥","✨","💯","🚀","🎯","🏆","🥇","⭐","🌟","💡","📌","💼","📊","📈","⏱️","⏳","✅","❌","⚡"]},{name:"Break & Fun",icon:"☕",emojis:["☕","🍵","🍕","🍔","🍟","🎂","🍰","🍩","🍿","🍺","🍻","🎮","🎲","🎯","🧩","🎵","🏖️","⚽","❤️","💖","💙"]}];let I=0;const q=document.createElement("div");q.className="bonding-chat-emoji-palette";function T(){const O=c[I];q.innerHTML=`
        <div class="emoji-palette-tabs">
          ${c.map((h,G)=>`
            <button class="emoji-tab-btn ${G===I?"active":""}" data-cat-idx="${G}" title="${h.name}">
              ${h.icon}
            </button>
          `).join("")}
        </div>
        <div class="emoji-palette-header">
          <span>${O.name}</span>
          <button class="emoji-palette-close" type="button">&times;</button>
        </div>
        <div class="emoji-palette-grid">
          ${O.emojis.map(h=>`
            <button class="chat-emoji-cell" data-e="${h}" type="button">${h}</button>
          `).join("")}
        </div>
      `,q.querySelectorAll(".emoji-tab-btn").forEach(h=>{h.onclick=G=>{G.stopPropagation(),I=Number(h.dataset.catIdx),T()}}),q.querySelector(".emoji-palette-close").onclick=h=>{h.stopPropagation(),q.remove()},q.querySelectorAll(".chat-emoji-cell").forEach(h=>{h.onclick=G=>{G.stopPropagation(),o(h.dataset.e),q.remove()}})}T();const U=i.getBoundingClientRect();q.style.position="fixed",q.style.bottom=`${window.innerHeight-U.top+8}px`,q.style.left=`${Math.max(12,Math.min(window.innerWidth-300,U.left-40))}px`,document.body.appendChild(q);const Q=O=>{!q.contains(O.target)&&O.target!==i&&!i.contains(O.target)&&(q.remove(),document.removeEventListener("click",Q))};setTimeout(()=>document.addEventListener("click",Q),10)}function F(i,o){const t=document.querySelector(".bonding-emoji-popup");t&&t.remove();const c=["👍","❤️","🔥","😂","🎉","👏","🎯","✨","🙌","💯","🚀","💡"],I=document.createElement("div");I.className="bonding-emoji-popup",I.innerHTML=c.map(U=>`<button class="emoji-opt-btn" data-e="${U}">${U}</button>`).join("");const q=i.getBoundingClientRect();I.style.top=`${q.bottom+window.scrollY+6}px`,I.style.left=`${q.left+window.scrollX}px`,document.body.appendChild(I),I.querySelectorAll(".emoji-opt-btn").forEach(U=>{U.onclick=Q=>{Q.stopPropagation(),o(U.dataset.e),I.remove()}});const T=U=>{I.contains(U.target)||(I.remove(),document.removeEventListener("click",T))};setTimeout(()=>document.addEventListener("click",T),10)}function ee(i){if(!i)return"";try{return new Date(i).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch{return""}}}function pn(){const r=document.getElementById("ci360-bonding-styles");r&&r.remove();const n=document.createElement("style");n.id="ci360-bonding-styles",n.textContent=`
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

    `,document.head.appendChild(n)}function $a(r){if(!r)return"";const n=y(r),e=/(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;return n.replace(e,d=>`<a href="${d}" target="_blank" rel="noopener noreferrer" class="ci-360-inline-link">${d} ↗</a>`)}const ga=[{key:"To Do",label:"To Do",badgeClass:"todo"},{key:"Content",label:"Content",badgeClass:"content"},{key:"Design",label:"Design",badgeClass:"design"},{key:"Under Review",label:"Under Review",badgeClass:"review"},{key:"Ready to Leave",label:"Ready to Leave",badgeClass:"ready"}],Et=[{key:"Task",label:"Task",icon:"📝",slug:"task"},{key:"Bug",label:"Bug",icon:"🐛",slug:"bug"},{key:"Feature",label:"Feature",icon:"✨",slug:"feature"},{key:"Internal",label:"Internal",icon:"🏢",slug:"internal"},{key:"Infrastructure",label:"Infrastructure",icon:"⚙️",slug:"infrastructure"},{key:"Client Request",label:"Client Request",icon:"💼",slug:"client-request"},{key:"General",label:"General",icon:"📌",slug:"general"}],Rt=[{key:"Critical",label:"Critical",icon:"🔴 ⬆⬆",color:"#ef4444"},{key:"High",label:"High",icon:"🟠 ⬆",color:"#f97316"},{key:"Medium",label:"Medium",icon:"🟡 〓",color:"#eab308"},{key:"Low",label:"Low",icon:"🟢 ⬇",color:"#22c55e"}];async function mn(r,n={}){const{userRole:e="employee",currentUser:d=null,initialTicketId:w=null}=n,m=e==="superadmin"||e==="admin";if(e==="client"||d&&d.role==="client"){r.innerHTML=`
      <div style="padding:40px;text-align:center;color:#ef4444;font-size:16px;font-weight:700;">
        ⛔ Access Denied: Support Tickets are internal to company staff only.
      </div>
    `;return}let g=[],A={},s=[],J=[],M={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:n.initialJobId||"all",myIssuesOnly:!1},j=null,W="comments",ae=!1;r.innerHTML=`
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
            ${Et.map(f=>`<option value="${f.key}">${f.icon} ${f.label}</option>`).join("")}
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
  `,await Promise.all([ot(),Je(),dt(),Ft()]),ct(),pt(),qe(),Ne(),w&&rt(w);const ie=setInterval(()=>{if(!document.contains(r)){clearInterval(ie);return}!(r.querySelector(".dragging")||r.querySelector("input:focus")||r.querySelector("textarea:focus"))&&!j&&me()},12e3),$e=()=>{document.contains(r)&&!j&&me()};window.addEventListener("focus",$e);async function Je(){try{const f=new URLSearchParams;M.search&&f.set("search",M.search),M.priority!=="all"&&f.set("priority",M.priority),M.category!=="all"&&f.set("category",M.category),M.assigneeId!=="all"&&f.set("assigneeId",M.assigneeId),M.jobId&&M.jobId!=="all"&&f.set("jobId",M.jobId),M.reporterId&&M.reporterId!=="all"&&f.set("reporterId",M.reporterId),M.scope==="created"&&f.set("reporterId",d?._id||d?.id),M.scope==="assigned"&&f.set("assigneeId",d?._id||d?.id),M.myIssuesOnly&&f.set("myIssuesOnly","true");const a=await Me("/tickets?"+f.toString());g=Array.isArray(a)?a:[]}catch(f){C(f.message||"Failed to load tickets",!0),g=[]}}async function ot(){try{A=await Me("/tickets/stats")}catch(f){console.warn("Could not fetch ticket stats:",f)}}async function dt(){try{let f;try{f=await Me("/tickets/staff")}catch{f=await Me("/users")}s=(f||[]).filter(a=>a.active!==!1&&a.role!=="client")}catch(f){console.warn("Could not fetch employees:",f),s=[]}}async function Ft(){try{const f=await Me("/jobs?limit=250");J=Array.isArray(f)?f:f?.jobs||[]}catch(f){console.warn("Could not fetch jobs:",f)}}function ct(){const f=r.querySelector("#ci-360-stats-root");f&&(f.innerHTML=`
      <div class="ci-360-stat-card ${M.status==="all"&&!M.myIssuesOnly?"active":""}" data-stat-filter="all">
        <span class="ci-360-stat-val">${A.total||0}</span>
        <span class="ci-360-stat-lbl">Total Tickets</span>
      </div>
      <div class="ci-360-stat-card ${M.status==="To Do"?"active":""}" data-stat-filter="To Do">
        <span class="ci-360-stat-val">${A.toDo||0}</span>
        <span class="ci-360-stat-lbl">To Do</span>
      </div>
      <div class="ci-360-stat-card content ${M.status==="Content"?"active":""}" data-stat-filter="Content">
        <span class="ci-360-stat-val">${A.content??(A.inProgress||0)}</span>
        <span class="ci-360-stat-lbl">Content</span>
      </div>
      <div class="ci-360-stat-card design ${M.status==="Design"?"active":""}" data-stat-filter="Design">
        <span class="ci-360-stat-val">${A.design||0}</span>
        <span class="ci-360-stat-lbl">Design</span>
      </div>
      <div class="ci-360-stat-card review ${M.status==="Under Review"?"active":""}" data-stat-filter="Under Review">
        <span class="ci-360-stat-val">${A.underReview||0}</span>
        <span class="ci-360-stat-lbl">Under Review</span>
      </div>
      <div class="ci-360-stat-card ready ${M.status==="Ready to Leave"?"active":""}" data-stat-filter="Ready to Leave">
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
    `,f.querySelectorAll(".ci-360-stat-card").forEach(a=>{a.onclick=async()=>{const p=a.dataset.statFilter;p==="all"?(M.status="all",M.priority="all"):p==="critical"?(M.priority="Critical",M.status="all"):(M.status=p,M.priority="all"),await me()}}))}function qe(){const f=r.querySelector("#ci-360-filter-assignee");f&&(f.innerHTML=`
        <option value="all">Assignee: All</option>
        <option value="unassigned">Unassigned</option>
        ${s.map(p=>`
          <option value="${p._id}" ${M.assigneeId===p._id.toString()?"selected":""}>
            ${y(p.name)} (${y(p.role)})
          </option>
        `).join("")}
      `);const a=r.querySelector("#ci-360-filter-job");a&&(a.innerHTML=`
        <option value="all">Linked Job: All</option>
        ${J.map(p=>`
          <option value="${p._id}" ${M.jobId===p._id.toString()?"selected":""}>
            📁 ${y(p.title||"Untitled Job")}
          </option>
        `).join("")}
      `)}function pt(){const f=r.querySelector("#ci-360-board-columns-root");if(!f)return;const a={};ga.forEach(p=>{a[p.key]=[]}),g.forEach(p=>{let x=p.status||"To Do";x==="In Progress"?x="Content":x==="Resolved"?x="Under Review":x==="Closed"&&(x="Ready to Leave"),a[x]||(a[x]=[]),a[x].push(p)}),f.innerHTML=ga.map(p=>{const x=a[p.key]||[];return`
        <div class="ci-360-board-column" data-status="${p.key}">
          <div class="ci-360-column-header">
            <div class="ci-360-col-title-wrap">
              <span class="ci-360-col-title">${y(p.label)}</span>
              <span class="ci-360-col-badge">${x.length}</span>
            </div>
          </div>
          <div class="ci-360-cards-list" data-column-status="${p.key}">
            ${x.length===0?`
              <div style="padding:18px 6px;text-align:center;color:#475569;font-size:11px;font-style:italic;">
                No tickets
              </div>
            `:x.map(_=>Ct(_)).join("")}
          </div>
        </div>
      `}).join(""),Ve(),nt()}function Ct(f){const a=Et.find(B=>B.key===f.category)||Et[0],p=Rt.find(B=>B.key===f.priority)||Rt[2],x=f.dueDate&&new Date(f.dueDate)<new Date&&f.status!=="Ready to Leave"&&f.status!=="Closed",_=(f.subtasks||[]).filter(B=>B.completed).length,$=(f.subtasks||[]).length,P=Array.isArray(f.assignees)&&f.assignees.length>0?f.assignees:f.assignee&&f.assignee.userId?[f.assignee]:[],R=d?._id||d?.id,E=f.reporter&&f.reporter.userId&&String(f.reporter.userId)===String(R)||f.userId&&String(f.userId)===String(R),z=e==="superadmin"||d?.role==="superadmin",L=E||z;let u="";if(P.length===0)u='<div class="ci-360-avatar unassigned" title="Unassigned">?</div>';else{const B=P.slice(0,3),k=P.length-3;u=`
        <div class="ci-360-avatar-group">
          ${B.map(F=>`
            <div class="ci-360-avatar" title="Assignee: ${y(F.name||"Member")} (${y(F.role||"")})">
              ${(F.avatar||F.name?.slice(0,1)||"U").toUpperCase()}
            </div>
          `).join("")}
          ${k>0?`
            <div class="ci-360-avatar extra-count" title="${k} more assignees: ${y(P.slice(3).map(F=>F.name).join(", "))}">
              +${k}
            </div>
          `:""}
        </div>
      `}return`
      <div class="ci-360-card" draggable="true" data-ticket-id="${f._id}">
        <div class="ci-360-card-top">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="ci-360-category-pill ${a.slug}">
              ${a.icon} ${a.label}
            </span>
            ${E?`
              <span class="ci-360-reporter-tag" title="You created this ticket">
                ✍️ By You
              </span>
            `:""}
            ${f.dueDate?`
              <span class="ci-360-due-pill ${x?"overdue":""}" title="Due Date">
                ${x?"⚠️ ":"📅 "}
                ${new Date(f.dueDate).toISOString().slice(0,10)}
              </span>
            `:""}
          </div>
          ${L?`
            <button type="button" class="ci-360-card-quick-del btn-delete-card-ticket" data-ticket-id="${f._id}" data-ticket-num="${y(f.ticketId)}" title="Delete Ticket (${z?"Superadmin":"Creator"})">
              🗑️
            </button>
          `:""}
        </div>

        <div class="ci-360-card-title" title="${y(f.title)}">
          ${y(f.title)}
        </div>

        ${f.jobTitle||f.jobId&&f.jobId.title?`
          <div class="ci-360-card-job-link" title="Linked Internal Job: ${y(f.jobTitle||f.jobId.title)}">
            📁 ${y(f.jobTitle||f.jobId.title)}
          </div>
        `:""}

        ${f.linkUrl||f.links&&f.links.length>0?`
          <div style="margin: 4px 0 2px 0;">
            <a href="${y(f.linkUrl||f.links[0]?.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-card-link-badge" onclick="event.stopPropagation();" title="Open URL: ${y(f.linkUrl||f.links[0]?.url)}">
              🔗 ${f.links&&f.links[0]?.title?y(f.links[0].title):"External Link"} ↗
            </a>
          </div>
        `:""}

        <div class="ci-360-card-bottom">
          <div class="ci-360-card-id-row">
            <span class="ci-360-pri-icon" title="Priority: ${p.label}">${p.icon}</span>
            <span class="ci-360-ticket-id">${y(f.ticketId)}</span>
          </div>

          <div class="ci-360-card-assignee-row">
            ${$>0?`
              <span class="ci-360-subtask-badge" title="${_} of ${$} subtasks completed">
                ☑ ${_}/${$}
              </span>
            `:""}
            ${u}
          </div>
        </div>
      </div>
    `}function Ve(){const f=r.querySelectorAll(".ci-360-card"),a=r.querySelectorAll(".ci-360-board-column");f.forEach(p=>{p.ondragstart=x=>{x.dataTransfer.setData("text/plain",p.dataset.ticketId),p.classList.add("dragging")},p.ondragend=()=>{p.classList.remove("dragging")}}),a.forEach(p=>{p.ondragover=x=>{x.preventDefault(),p.classList.add("drag-over")},p.ondragleave=()=>{p.classList.remove("drag-over")},p.ondrop=async x=>{x.preventDefault(),p.classList.remove("drag-over");const _=x.dataTransfer.getData("text/plain"),$=p.dataset.status;if(!_||!$)return;const P=g.find(L=>L._id.toString()===_);if(!P||P.status===$)return;const R=P.status,E=P.assignees?[...P.assignees]:[],z=P.assignee?{...P.assignee}:null;if(P.status=$,$==="Under Review"){const L={name:"John",role:"Staff",email:"john@ci360.local",avatar:"J"};P.assignee=L,P.assignees=[L]}pt();try{const L=await tt(`/tickets/${_}/status`,{status:$}),u=$==="Under Review"?`Moved ${L.ticketId} to Under Review (Default assigned to John)`:`Moved ${L.ticketId} to ${$}`;C(u,!1),await me()}catch(L){C(L.message||"Status update failed",!0),P.status=R,P.assignees=E,P.assignee=z,await me()}}})}function nt(){r.querySelectorAll(".btn-delete-card-ticket").forEach(f=>{f.onclick=async a=>{a.stopPropagation(),a.preventDefault();const p=f.dataset.ticketId,x=f.dataset.ticketNum||"ticket";if(confirm(`Are you sure you want to permanently delete ticket ${x}?`)){f.disabled=!0;try{await at(`/tickets/${p}`),C(`Ticket ${x} deleted`,!1),await me()}catch(_){C(_.message||"Failed to delete ticket",!0),f.disabled=!1}}}}),r.querySelectorAll(".ci-360-card").forEach(f=>{f.onclick=a=>{if(a.target.tagName==="A"||a.target.closest(".btn-delete-card-ticket"))return;const p=f.dataset.ticketId;rt(p)}})}function Ne(){const f=r.querySelector("#btn-ci-360-refresh");f&&(f.onclick=async()=>{await me(),C("Board updated",!1)});const a=r.querySelector("#btn-ci-360-create-ticket");a&&(a.onclick=()=>{ht()});const p=r.querySelector("#ci-360-search-input");let x=null;p&&(p.oninput=F=>{clearTimeout(x),x=setTimeout(async()=>{M.search=F.target.value.trim(),We(),await me()},300)});const _=r.querySelector("#ci-360-filter-priority");_&&(_.onchange=async F=>{M.priority=F.target.value,We(),await me()});const $=r.querySelector("#ci-360-filter-category");$&&($.onchange=async F=>{M.category=F.target.value,We(),await me()});const P=r.querySelector("#ci-360-filter-job");P&&(P.onchange=async F=>{M.jobId=F.target.value,We(),await me()});const R=r.querySelector("#ci-360-filter-assignee");R&&(R.onchange=async F=>{M.assigneeId=F.target.value,We(),await me()});const E=r.querySelector("#ci-360-pill-my-issues");E&&(E.onclick=async()=>{M.myIssuesOnly=!M.myIssuesOnly,E.classList.toggle("active",M.myIssuesOnly),We(),await me()});const z=r.querySelector("#ci-360-pill-scope-all"),L=r.querySelector("#ci-360-pill-scope-assigned"),u=r.querySelector("#ci-360-pill-scope-created"),B=async F=>{M.scope=F,z&&z.classList.toggle("active",F==="all"),L&&L.classList.toggle("active",F==="assigned"),u&&u.classList.toggle("active",F==="created"),We(),await me()};z&&(z.onclick=()=>B("all")),L&&(L.onclick=()=>B("assigned")),u&&(u.onclick=()=>B("created"));const k=r.querySelector("#ci-360-clear-filters");k&&(k.onclick=async()=>{M={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:"all",myIssuesOnly:!1},p&&(p.value=""),_&&(_.value="all"),$&&($.value="all");const F=r.querySelector("#ci-360-filter-job");F&&(F.value="all"),R&&(R.value="all"),E&&E.classList.remove("active"),z&&z.classList.add("active"),L&&L.classList.remove("active"),u&&u.classList.remove("active"),We(),await me()})}function We(){const f=r.querySelector("#ci-360-clear-filters");if(!f)return;const a=M.search||M.priority!=="all"||M.category!=="all"||M.jobId&&M.jobId!=="all"||M.assigneeId!=="all"||M.myIssuesOnly||M.scope&&M.scope!=="all";f.style.display=a?"inline":"none"}async function me(){await Je(),pt()}async function rt(f){const a=r.querySelector("#ci-360-modals-root");if(a){a.innerHTML=`
      <div class="ci-360-modal-backdrop">
        <div class="ci-360-modal-card" style="align-items:center;justify-content:center;">
          <div style="color:#94a3b8;font-size:15px;font-weight:600;">Loading Issue Details...</div>
        </div>
      </div>
    `;try{j=await Me(`/tickets/${f}`)}catch(p){C(p.message||"Could not load ticket",!0),a.innerHTML="";return}ye()}}function ye(){const f=r.querySelector("#ci-360-modals-root");if(!f||!j)return;const a=j,p=Et.find(t=>t.key===a.category)||Et[0];Rt.find(t=>t.key===a.priority)||Rt[2];const x=a.subtasks||[],_=x.filter(t=>t.completed).length,$=x.length>0?Math.round(_/x.length*100):0,P=a.attachments||[],R=a.comments||[],E=(a.history||[]).slice().reverse(),z=a.workLogs||[],L=a.linkedTickets||[],u=d?._id||d?.id,B=a.reporter&&a.reporter.userId&&String(a.reporter.userId)===String(u)||a.userId&&String(a.userId)===String(u),k=e==="superadmin"||d?.role==="superadmin",F=B||k,ee=Array.isArray(a.assignees)&&a.assignees.length>0?a.assignees:a.assignee&&a.assignee.userId?[a.assignee]:[];ee.some(t=>t&&t.userId&&String(t.userId)===String(u));const i=a.jobId?._id?a.jobId._id.toString():a.jobId?a.jobId.toString():"",o=a.jobTitle||a.jobId&&a.jobId.title||"";f.innerHTML=`
      <div class="ci-360-modal-backdrop" id="ci-360-detail-backdrop">
        <div class="ci-360-modal-card">
          <!-- Top Bar -->
          <div class="ci-360-modal-header">
            <div class="ci-360-modal-title-row">
              <span class="ci-360-category-pill ${p.slug}">${p.icon} ${p.label}</span>
              <span class="ci-360-ticket-id" style="font-size:13px;color:#38bdf8;">${y(a.ticketId)}</span>
            </div>
            <button class="ci-360-modal-close" id="btn-close-ci-360-modal" title="Close (Esc)">&times;</button>
          </div>

          <!-- 2-Column Body -->
          <div class="ci-360-detail-body">
            <!-- Left Main Column (68%) -->
            <div class="ci-360-detail-main">
              <!-- Issue Title Header -->
              <div class="ci-360-issue-header-wrap">
                <input type="text" class="ci-360-editable-title" id="inp-detail-title" value="${y(a.title)}" title="Click to edit title" />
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
                  <textarea id="inp-detail-desc" class="ci-360-desc-editor" rows="6">${y(a.description||"")}</textarea>
                  <div style="display:flex;gap:8px;margin-top:6px;">
                    <button class="btn-ci-360-primary" id="btn-save-desc">Save Description</button>
                    <button class="btn-ci-360-secondary" id="btn-cancel-desc">Cancel</button>
                  </div>
                `:`
                  <div class="ci-360-desc-wrap" id="view-detail-desc">
                    ${a.description?$a(a.description):'<span style="color:#64748b;font-style:italic;">No description provided. Click "Edit" to add details.</span>'}
                  </div>
                `}
              </div>

              <!-- Reference & External URLs (Figma, Loom, Live App, Docs) -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>🔗 Reference &amp; External Links (${(a.links||[]).length+(a.linkUrl&&!(a.links||[]).some(t=>t.url===a.linkUrl)?1:0)})</span>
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

                ${a.links&&a.links.length>0||a.linkUrl?`
                  <div class="ci-360-links-list" style="display:flex;flex-direction:column;gap:8px;">
                    ${a.linkUrl&&!(a.links||[]).some(t=>t.url===a.linkUrl)?`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${y(a.linkUrl)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${y(a.linkUrl)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">Primary Reference Link</div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${y(a.linkUrl)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${y(a.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                        </div>
                      </div>
                    `:""}
                    ${(a.links||[]).map(t=>`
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
                  <span>Attachments (${P.length})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-trigger-detail-upload" style="font-size:11px;padding:4px 9px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
                    <span>📎 Upload Any File / Video (Up to 1GB)</span>
                  </button>
                  <input type="file" id="inp-detail-att-upload" multiple style="display:none;" />
                </div>

                <div id="detail-att-upload-progress" style="display:none;margin-top:8px;"></div>

                ${P.length===0?`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No attachments yet. Upload MP4 videos (up to 1GB), screen recordings, screenshots, or logs.</div>
                `:`
                  <div class="ci-360-attachments-grid">
                    ${P.map(t=>{const c=t.type&&t.type.includes("video")||t.name&&t.name.match(/\.(mp4|mov|webm|avi|mkv)$/i)||t.url&&t.url.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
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
                  <span>Subtasks (${_}/${x.length})</span>
                  <span style="font-size:11px;color:#10b981;font-weight:700;">${$}% Done</span>
                </div>

                <div class="ci-360-subtask-progress">
                  <div class="ci-360-subtask-bar" style="width:${$}%"></div>
                </div>

                <div class="ci-360-subtask-list">
                  ${x.map(t=>`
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
                  <span>Linked Work Items (${L.length})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-open-link-dialog" style="font-size:11px;padding:4px 8px;">
                    🔗 Link Issue
                  </button>
                </div>

                ${L.length===0?`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No linked issues.</div>
                `:`
                  <div style="display:flex;flex-direction:column;gap:6px;">
                    ${L.map(t=>`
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
                    ${o?"✏️ Change Job":"+ Link a Job"}
                  </button>
                </div>
                ${o?`
                  <div class="ci-360-linked-job-card">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span style="font-size:22px;">📁</span>
                      <div>
                        <div class="ci-360-job-card-title" style="font-weight:700;font-size:13px;">${y(o)}</div>
                        <div style="font-size:11px;color:#38bdf8;">CI360 Job ID: ${y(i)}</div>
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
                      ${J.map(t=>`
                        <option value="${t._id}" ${i===t._id.toString()?"selected":""}>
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
                  <button type="button" class="ci-360-act-tab ${W==="comments"?"active":""}" data-act-tab="comments">
                    Comments (${R.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${W==="history"?"active":""}" data-act-tab="history">
                    History (${E.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${W==="worklog"?"active":""}" data-act-tab="worklog">
                    Work Log (${z.length})
                  </button>
                </div>

                <!-- A. Comments Tab -->
                ${W==="comments"?`
                  <div class="ci-360-comments-feed">
                    ${R.map(t=>`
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
                ${W==="history"?`
                  <div class="ci-360-history-feed">
                    ${E.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No recorded history.</div>
                    `:E.map(t=>`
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
                ${W==="worklog"?`
                  <div class="ci-360-worklog-feed">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:12px;color:#94a3b8;">Total Logged: <strong>${a.loggedHours||0} hrs</strong></span>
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

                    ${z.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No work logged yet.</div>
                    `:z.map(t=>`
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
                  ${ga.map(t=>{let c=a.status||"To Do";return c==="In Progress"?c="Content":c==="Resolved"?c="Under Review":c==="Closed"&&(c="Ready to Leave"),`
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
                    <option value="${t.key}" ${a.priority===t.key?"selected":""}>
                      ${t.icon} ${t.label}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Assignees (Multi-Employee Team Assignment) -->
              <div class="ci-360-side-field">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                  <span class="ci-360-side-lbl" style="margin-bottom:0;">Assigned Personnel (${ee.length})</span>
                  
                    <button type="button" class="ci-360-tool-btn" id="btn-toggle-assignee-picker" style="font-size:11px;padding:2px 7px;">
                      ✏️ Assign / Change
                    </button>
                  
                </div>

                <div class="ci-360-assigned-chips-wrap">
                  ${ee.length===0?`
                    <span style="font-size:12px;color:#64748b;font-style:italic;">Unassigned</span>
                  `:ee.map(t=>`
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
                    ${s.map(t=>{const c=ee.some(I=>I&&I.userId&&String(I.userId)===String(t._id));return`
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
                    ${(a.reporter?.name||"U").slice(0,1).toUpperCase()}
                  </div>
                  <div>
                    <div style="font-size:12.5px;font-weight:600;color:#f8fafc;">${y(a.reporter?.name||"Staff")}</div>
                    <div style="font-size:11px;color:#94a3b8;">${y(a.reporter?.role||"employee")}</div>
                  </div>
                </div>
              </div>

              <!-- Category -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Category</span>
                <select id="sel-detail-category" class="ci-360-select-field">
                  ${Et.map(t=>`
                    <option value="${t.key}" ${a.category===t.key?"selected":""}>
                      ${t.icon} ${t.label}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Due Date -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Due Date</span>
                <input type="date" id="inp-detail-duedate" class="ci-360-date-field" value="${a.dueDate?new Date(a.dueDate).toISOString().slice(0,10):""}" />
              </div>

              <!-- Linked Job / Project -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Linked Internal Project / Job</span>
                <select id="sel-detail-job" class="ci-360-select-field">
                  <option value="">None (Workspace General)</option>
                  ${J.map(t=>`
                    <option value="${t._id}" ${i===t._id.toString()?"selected":""}>
                      📁 ${y(t.title||"Untitled Job")}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Estimated & Logged Time -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Time Tracking</span>
                <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#cbd5e1;">
                  <span>Logged: <strong>${a.loggedHours||0}h</strong></span>
                  <span>/ Est: <input type="number" id="inp-detail-esthours" class="ci-360-est-input" value="${a.estimatedHours||0}" />h</span>
                </div>
              </div>

              <!-- Timestamps -->
              <div style="padding-top:14px;border-top:1px solid #243248;display:flex;flex-direction:column;gap:4px;font-size:11px;color:#64748b;">
                <div>Created: ${new Date(a.createdAt).toLocaleString()}</div>
                <div>Updated: ${new Date(a.updatedAt).toLocaleString()}</div>
                ${a.resolvedAt?`<div style="color:#10b981;">Resolved: ${new Date(a.resolvedAt).toLocaleString()}</div>`:""}
              </div>

              <!-- Actions (Delete - Creator or Superadmin) -->
              ${F?`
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
    `,gt()}function gt(){const f=r.querySelector("#ci-360-modals-root");if(!f||!j)return;const a=f.querySelector("#btn-close-ci-360-modal");a&&(a.onclick=ut);const p=f.querySelector("#ci-360-detail-backdrop");p&&(p.onclick=D=>{D.target===p&&ut()});const x=f.querySelector("#inp-detail-title");x&&(x.onchange=async()=>{const D=x.value.trim();if(D)try{j=await tt(`/tickets/${j._id}`,{title:D}),await me()}catch(N){C(N.message||"Failed to update title",!0)}});const _=f.querySelector("#btn-toggle-desc-edit");_&&(_.onclick=()=>{ae=!ae,ye()});const $=f.querySelector("#btn-cancel-desc");$&&($.onclick=()=>{ae=!1,ye()});const P=f.querySelector("#btn-save-desc");P&&(P.onclick=async()=>{const D=f.querySelector("#inp-detail-desc")?.value;try{j=await tt(`/tickets/${j._id}`,{description:D}),ae=!1,ye(),await me(),C("Description saved",!1)}catch(N){C(N.message||"Failed to save description",!0)}});const R=f.querySelector("#sel-detail-status");R&&(R.onchange=async D=>{try{const N=await tt(`/tickets/${j._id}/status`,{status:D.target.value});j=N,ye(),await ot(),ct(),await me();const b=N.status==="Under Review"?"Status changed to Under Review (Default assigned to John)":`Status changed to ${N.status}`;C(b,!1)}catch(N){C(N.message||"Status change failed",!0)}});const E=f.querySelector("#sel-detail-priority");E&&(E.onchange=async D=>{try{j=await tt(`/tickets/${j._id}`,{priority:D.target.value}),ye(),await me()}catch(N){C(N.message,!0)}});const z=f.querySelector("#btn-toggle-assignee-picker"),L=f.querySelector("#ci-360-detail-assignee-box"),u=f.querySelector("#btn-close-detail-assignee-box"),B=f.querySelector("#btn-save-detail-assignees");z&&L&&(z.onclick=()=>{const D=L.style.display==="none";L.style.display=D?"block":"none"}),u&&L&&(u.onclick=()=>{L.style.display="none"}),f.querySelectorAll(".chk-detail-emp").forEach(D=>{D.onchange=()=>{D.closest(".ci-360-emp-check-item")?.classList.toggle("selected",D.checked)}}),B&&(B.onclick=async()=>{const D=Array.from(f.querySelectorAll(".chk-detail-emp:checked")).map(N=>N.value);try{B.disabled=!0,j=await tt(`/tickets/${j._id}`,{assigneeIds:D}),ye(),await me(),C("Assignees updated!",!1)}catch(N){C(N.message,!0),B.disabled=!1}}),f.querySelectorAll(".btn-remove-assignee").forEach(D=>{D.onclick=async()=>{const N=D.dataset.userId,le=(Array.isArray(j.assignees)&&j.assignees.length>0?j.assignees:j.assignee?.userId?[j.assignee]:[]).filter(re=>re&&re.userId&&String(re.userId)!==String(N)).map(re=>String(re.userId));try{j=await tt(`/tickets/${j._id}`,{assigneeIds:le}),ye(),await me(),C("Assignee removed",!1)}catch(re){C(re.message,!0)}}});const k=f.querySelector("#sel-detail-category");k&&(k.onchange=async D=>{try{j=await tt(`/tickets/${j._id}`,{category:D.target.value}),ye(),await me()}catch(N){C(N.message,!0)}});const F=f.querySelector("#inp-detail-duedate");F&&(F.onchange=async D=>{try{j=await tt(`/tickets/${j._id}`,{dueDate:D.target.value||null}),ye(),await me()}catch(N){C(N.message,!0)}});const ee=f.querySelector("#sel-detail-job");ee&&(ee.onchange=async D=>{try{j=await tt(`/tickets/${j._id}`,{jobId:D.target.value||null}),ye(),await me(),C(D.target.value?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(N){C(N.message,!0)}});const i=f.querySelector("#btn-toggle-job-link"),o=f.querySelector("#ci-360-job-link-box");i&&o&&(i.onclick=()=>{o.style.display=o.style.display==="none"?"block":"none"});const t=f.querySelector("#btn-cancel-job-link");t&&o&&(t.onclick=()=>{o.style.display="none"});const c=f.querySelector("#btn-save-job-link");c&&(c.onclick=async()=>{const D=f.querySelector("#inp-modal-job-select")?.value||null;try{j=await tt(`/tickets/${j._id}`,{jobId:D}),ye(),await me(),C(D?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(N){C(N.message,!0)}});const I=f.querySelector("#btn-unlink-job");I&&(I.onclick=async()=>{if(confirm("Unlink this job from the support ticket?"))try{j=await tt(`/tickets/${j._id}`,{jobId:null}),ye(),await me(),C("Job unlinked",!1)}catch(D){C(D.message,!0)}});const q=f.querySelector("#inp-detail-esthours");q&&(q.onchange=async D=>{try{j=await tt(`/tickets/${j._id}`,{estimatedHours:Number(D.target.value)||0})}catch(N){C(N.message,!0)}}),f.querySelectorAll(".cb-subtask-toggle").forEach(D=>{D.onchange=async()=>{const N=D.dataset.subtaskId;try{j=await tt(`/tickets/${j._id}/subtasks/${N}`,{completed:D.checked}),ye(),await me()}catch(b){C(b.message,!0)}}}),f.querySelectorAll(".btn-del-subtask").forEach(D=>{D.onclick=async()=>{const N=D.dataset.subtaskId;try{j=await at(`/tickets/${j._id}/subtasks/${N}`),ye(),await me()}catch(b){C(b.message,!0)}}});const T=f.querySelector("#inp-new-subtask"),U=f.querySelector("#btn-add-subtask"),Q=async()=>{const D=T?.value.trim();if(D)try{j=await ke(`/tickets/${j._id}/subtasks`,{title:D}),ye(),await me()}catch(N){C(N.message,!0)}};U&&(U.onclick=Q),T&&(T.onkeydown=D=>{D.key==="Enter"&&(D.preventDefault(),Q())});const O=f.querySelector("#btn-toggle-add-link"),h=f.querySelector("#add-link-form"),G=f.querySelector("#btn-cancel-new-link"),X=f.querySelector("#btn-save-new-link"),Z=f.querySelector("#inp-new-link-url"),V=f.querySelector("#inp-new-link-title");O&&h&&(O.onclick=()=>{const D=h.style.display==="none";h.style.display=D?"block":"none",D&&Z&&Z.focus()}),G&&h&&(G.onclick=()=>{h.style.display="none",Z&&(Z.value=""),V&&(V.value="")}),X&&Z&&(X.onclick=async()=>{const D=Z.value.trim(),N=V?.value.trim()||"";if(!D){C("Please enter a valid URL link",!0);return}try{X.disabled=!0,X.textContent="Saving...",j=await ke(`/tickets/${j._id}/links`,{url:D,title:N}),ye(),await me(),C("Reference link added! 🔗",!1)}catch(b){C(b.message||"Failed to save link",!0),X.disabled=!1,X.textContent="Save Link 🔗"}}),f.querySelectorAll(".btn-copy-link").forEach(D=>{D.onclick=()=>{const N=D.dataset.url;N&&(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(N).then(()=>{C("Link copied to clipboard! 📋")}).catch(()=>{C("Link: "+N)}):C("Link: "+N))}}),f.querySelectorAll(".btn-del-link").forEach(D=>{D.onclick=async()=>{const N=D.dataset.linkId;try{j=await at(`/tickets/${j._id}/links/${N}`),ye(),await me(),C("Link removed")}catch(b){C(b.message||"Failed to remove link",!0)}}});const oe=f.querySelector("#btn-trigger-detail-upload"),se=f.querySelector("#inp-detail-att-upload"),ue=f.querySelector("#detail-att-upload-progress");oe&&se&&(oe.onclick=D=>{D.preventDefault(),se.click()}),se&&(se.onchange=async()=>{const D=Array.from(se.files||[]);if(se.value="",!!D.length){ue&&(ue.style.display="block",ue.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${D.length} file(s)</strong> in parallel...</span>
              <span id="att-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="att-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{const b=(await ha(D,le=>{const re=f.querySelector("#att-prog-pct"),Fe=f.querySelector("#att-prog-bar");re&&(re.textContent=`${le}%`),Fe&&(Fe.style.width=`${le}%`)})).map(le=>({name:le.name,url:le.url,size:le.size||0,type:le.type||"application/octet-stream"}));b.length&&(j=await ke(`/tickets/${j._id}/attachments`,{attachments:b}),ye(),C(`Successfully attached ${b.length} file(s)! 📎`,!1))}catch(N){console.error("Upload error:",N),C(`Upload failed: ${N.message}`,!0)}finally{ue&&(ue.style.display="none")}}}),f.querySelectorAll(".btn-play-att-video").forEach(D=>{D.onclick=()=>{const N=D.dataset.slot,b=f.querySelector("#"+N);if(b){const le=b.style.display==="none";b.style.display=le?"block":"none",D.textContent=le?"⏸ Close Video":"▶ Play Video";const re=b.querySelector("video");re&&le?re.play().catch(()=>{}):re&&re.pause()}}}),f.querySelectorAll(".btn-del-att").forEach(D=>{D.onclick=async()=>{const N=D.dataset.attId;try{j=await at(`/tickets/${j._id}/attachments/${N}`),ye()}catch(b){C(b.message,!0)}}}),f.querySelectorAll(".ci-360-act-tab").forEach(D=>{D.onclick=()=>{W=D.dataset.actTab,ye()}});const Se=f.querySelector("#inp-new-comment"),te=f.querySelector("#btn-submit-comment");te&&Se&&(te.onclick=async()=>{const D=Se.value.trim();if(D)try{te.disabled=!0,te.textContent="Saving...",j=await ke(`/tickets/${j._id}/comments`,{content:D}),ye(),C("Comment added",!1)}catch(N){C(N.message||"Failed to add comment",!0)}finally{te.disabled=!1}});const Ee=f.querySelector("#btn-open-link-dialog"),Ce=f.querySelector("#ci-360-link-box"),de=f.querySelector("#btn-cancel-link"),ce=f.querySelector("#btn-submit-link"),fe=f.querySelector("#inp-link-target"),Be=f.querySelector("#sel-link-rel");Ee&&Ce&&(Ee.onclick=()=>{Ce.style.display="block"}),de&&Ce&&(de.onclick=()=>{Ce.style.display="none"}),ce&&Ce&&(ce.onclick=async()=>{const D=fe?.value.trim(),N=Be?.value||"relates to";if(D)try{ce.disabled=!0,j=await ke(`/tickets/${j._id}/links`,{targetTicketId:D,relationship:N}),ye(),C(`Linked with ${D}`,!1)}catch(b){C(b.message||"Failed to link ticket",!0)}finally{ce.disabled=!1}}),f.querySelectorAll(".btn-del-link").forEach(D=>{D.onclick=async()=>{const N=D.dataset.linkId;try{j=await at(`/tickets/${j._id}/links/${N}`),ye()}catch(b){C(b.message,!0)}}});const Oe=f.querySelector("#btn-open-worklog-dialog"),be=f.querySelector("#ci-360-worklog-box"),je=f.querySelector("#btn-cancel-worklog"),Re=f.querySelector("#btn-submit-worklog"),Te=f.querySelector("#inp-worklog-time"),Ae=f.querySelector("#inp-worklog-desc");Oe&&be&&(Oe.onclick=()=>{be.style.display="block"}),je&&be&&(je.onclick=()=>{be.style.display="none"}),Re&&be&&(Re.onclick=async()=>{const D=Te?.value.trim(),N=Ae?.value.trim();if(!D){C("Enter time spent (e.g. 2h 30m)",!0);return}try{Re.disabled=!0,j=await ke(`/tickets/${j._id}/worklogs`,{timeSpent:D,description:N}),ye(),C("Work logged",!1)}catch(b){C(b.message||"Failed to log work",!0)}finally{Re.disabled=!1}});const Le=f.querySelector("#btn-delete-ticket");Le&&(Le.onclick=async()=>{if(confirm(`Are you sure you want to permanently delete ticket ${j.ticketId}?`))try{Le.disabled=!0,await at(`/tickets/${j._id}`),C(`Ticket ${j.ticketId} deleted`,!1),ut(),await ot(),ct(),await me()}catch(D){C(D.message||"Failed to delete ticket",!0),Le.disabled=!1}})}function ut(){j=null,ae=!1;const f=r.querySelector("#ci-360-modals-root");f&&(f.innerHTML="")}function ht(f=null){const a=r.querySelector("#ci-360-modals-root");if(!a)return;const p=f||(M.jobId&&M.jobId!=="all"?M.jobId:null);a.innerHTML=`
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
                  ${Et.map(o=>`<option value="${o.key}">${o.icon} ${o.label}</option>`).join("")}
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
                  ${s.map(o=>{const t=d&&String(d._id||d.id)===String(o._id);return`
                      <label class="ci-360-emp-check-item ${t?"selected":""}">
                        <input type="checkbox" class="chk-create-emp" value="${o._id}" ${t?"checked":""} />
                        <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                          ${(o.name||"U").slice(0,1).toUpperCase()}
                        </div>
                        <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                          ${y(o.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${y(o.role)})${t?" — (You)":""}</span>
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
                  ${J.map(o=>`
                    <option value="${o._id}" ${p&&String(p)===String(o._id)?"selected":""}>
                      📁 ${y(o.title||"Untitled Job")}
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
    `;const x=()=>{a.querySelectorAll(".ci-360-emp-check-item").forEach(o=>{const t=o.querySelector(".chk-create-emp");o.classList.toggle("selected",!!t?.checked)})};a.querySelectorAll(".chk-create-emp").forEach(o=>{o.onchange=x});const _=a.querySelector("#btn-create-assign-self");_&&d&&(_.onclick=()=>{const o=String(d._id||d.id);a.querySelectorAll(".chk-create-emp").forEach(t=>{t.value===o&&(t.checked=!0)}),x()});const $=a.querySelector("#btn-create-clear-assign");$&&($.onclick=()=>{a.querySelectorAll(".chk-create-emp").forEach(o=>{o.checked=!1}),x()});const P=[],R=a.querySelector("#inp-create-ticket-att"),E=a.querySelector("#create-att-list"),z=a.querySelector("#create-att-count"),L=a.querySelector("#create-att-progress"),u=()=>{z&&(z.textContent=`${P.length} file(s) attached`),E&&(E.innerHTML=P.map((o,t)=>{const c=o.type&&o.type.includes("video")||o.name&&o.name.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
          <div class="ci-360-att-card">
            <div class="ci-360-att-left">
              <span>${c?"🎬":"📎"}</span>
              <div style="display:flex;flex-direction:column;min-width:0;">
                <span class="ci-360-att-name" title="${y(o.name)}">${y(o.name)}</span>
                <span style="font-size:10px;color:#94a3b8;">${fa(o.size)} ${c?"• MP4":""}</span>
              </div>
            </div>
            <button type="button" class="ci-360-att-del btn-del-pending-att" data-idx="${t}" title="Remove">&times;</button>
          </div>
        `}).join(""),E.querySelectorAll(".btn-del-pending-att").forEach(o=>{o.onclick=()=>{P.splice(Number(o.dataset.idx),1),u()}}))};R&&(R.onchange=async()=>{const o=Array.from(R.files||[]);if(R.value="",!!o.length){L&&(L.style.display="block",L.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${o.length} file(s)</strong> in parallel...</span>
              <span id="create-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="create-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{(await ha(o,c=>{const I=a.querySelector("#create-prog-pct"),q=a.querySelector("#create-prog-bar");I&&(I.textContent=`${c}%`),q&&(q.style.width=`${c}%`)})).forEach(c=>{P.push({name:c.name,url:c.url,size:c.size||0,type:c.type||"application/octet-stream"})}),u()}catch(t){C(`Failed to upload files: ${t.message}`,!0)}finally{L&&(L.style.display="none"),R.value=""}}});const B=()=>{a.innerHTML=""},k=a.querySelector("#btn-close-create-modal");k&&(k.onclick=B);const F=a.querySelector("#btn-cancel-create-ticket");F&&(F.onclick=B);const ee=a.querySelector("#ci-360-create-backdrop");ee&&(ee.onclick=o=>{o.target===ee&&B()});const i=a.querySelector("#btn-submit-create-ticket");i&&(i.onclick=async()=>{const o=a.querySelector("#create-ticket-title")?.value.trim(),t=a.querySelector("#create-ticket-desc")?.value.trim(),c=a.querySelector("#create-ticket-cat")?.value||"Task",I=a.querySelector("#create-ticket-pri")?.value||"Medium",T=Array.from(a.querySelectorAll(".chk-create-emp:checked")).map(h=>h.value),U=a.querySelector("#create-ticket-duedate")?.value||null,Q=a.querySelector("#create-ticket-job")?.value||null,O=a.querySelector("#create-ticket-url")?.value.trim()||"";if(!o){C("Ticket summary / title is required",!0);return}try{i.disabled=!0,i.textContent="Creating...";const h=await ke("/tickets",{title:o,description:t,category:c,priority:I,assigneeIds:T,assigneeId:T[0]||null,dueDate:U,jobId:Q,linkUrl:O,attachments:P});C(`Ticket ${h.ticketId} created! 🎫`,!1),B(),await ot(),ct(),await me(),rt(h._id)}catch(h){C(h.message||"Could not create ticket",!0),i.disabled=!1,i.textContent="Create Ticket 🚀"}})}r._openCreateTicketModal=ht,r._openTicketDetailModal=rt,r._setJobFilter=async f=>{M.jobId=f||"all";const a=r.querySelector("#ci-360-filter-job");a&&(a.value=M.jobId),We(),await me()}}export{mn as a,bn as b,un as i};
