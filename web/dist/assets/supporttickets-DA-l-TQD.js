import{c as Je,k as A,e as u,A as Ma,B as bt,l as ut,x as qa,p as Ht,y as Ba,z as ka,m as oa,j as Ae,C as Ra,E as Na,F as wa,G as ca,H as Sa}from"./api-Dmem12zc.js";const $a={displayName:"Daily Planner",weekStartsOn:1,timezone:"Asia/Kolkata",defaultPriority:"Medium",density:"comfortable",soundEnabled:!0};function Oa(){try{const r=localStorage.getItem("ci360_planner_settings");if(r)return Object.assign({},$a,JSON.parse(r))}catch{}return Object.assign({},$a)}function Ua(r){try{localStorage.setItem("ci360_planner_settings",JSON.stringify(r))}catch{}}function tt(){const r=new Date,a=r.getFullYear(),t=String(r.getMonth()+1).padStart(2,"0"),d=String(r.getDate()).padStart(2,"0");return`${a}-${t}-${d}`}function aa(r,a){const t=new Date(r+"T00:00:00");t.setDate(t.getDate()+a);const d=t.getFullYear(),k=String(t.getMonth()+1).padStart(2,"0"),m=String(t.getDate()).padStart(2,"0");return`${d}-${k}-${m}`}function Mt(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}):"—"}function Ye(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}):"—"}function Ha(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short"}):""}function Kt(r,a=1){const t=new Date(r+"T00:00:00"),d=t.getDay(),k=(d<a?7:0)+d-a,m=new Date(t);m.setDate(t.getDate()-k);const p=[];for(let D=0;D<7;D++){const l=new Date(m);l.setDate(m.getDate()+D);const J=l.getFullYear(),B=String(l.getMonth()+1).padStart(2,"0"),U=String(l.getDate()).padStart(2,"0");p.push(`${J}-${B}-${U}`)}return p}function Ga(){try{const r=window.AudioContext||window.webkitAudioContext;if(!r)return;const a=new r,t=a.currentTime,d=a.createOscillator(),k=a.createGain();d.type="sine",d.frequency.setValueAtTime(523.25,t),d.frequency.exponentialRampToValueAtTime(783.99,t+.15),k.gain.setValueAtTime(.2,t),k.gain.exponentialRampToValueAtTime(.001,t+.35),d.connect(k),k.connect(a.destination),d.start(t),d.stop(t+.35)}catch{}}function xi(r,a={}){const{userRole:t="employee",currentUser:d=null,onNavigate:k=null}=a,m=t==="superadmin"||t==="admin",p=String(t||d?.role||"").toLowerCase()==="superadmin";let D=Oa(),l={selectedDate:tt(),viewMode:"daily",filterStatus:"all",searchQuery:"",groupByEmployee:m,collapsedEmployees:{},selectedCategory:"all",selectedPersonnelId:"all",reportPersonnelId:"all",tasks:[],personnelList:[],clientList:[],loading:!1};Wa(),J();async function J(){l.loading=!0,B();try{const i=[Je("/tasks"),Je("/personnel").catch(()=>[]),Je("/clients").catch(()=>[])],[f,w,S]=await Promise.all(i);l.tasks=Array.isArray(f)?f:[],w&&(l.personnelList=Array.isArray(w)?w:[]),S&&(l.clientList=Array.isArray(S)?S:[])}catch(i){A("Failed to load planner tasks: "+i.message,!0)}finally{l.loading=!1,ne()}}function B(){r.innerHTML=`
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
    `}function U(i){return l.tasks.filter(f=>{if(f.isDeleted===!0)return!1;if(m&&l.selectedPersonnelId!=="all"){const I=f.personnelId?._id||f.personnelId,j=String(I)===String(l.selectedPersonnelId),N=Array.isArray(f.coOwners)&&f.coOwners.some(y=>{const M=y.personnelId?._id||y.personnelId||y.userId?._id||y.userId;return String(M)===String(l.selectedPersonnelId)});if(!j&&!N)return!1}const w=f.completionDateStr||f.dateStr||(f.dueDate?new Date(f.dueDate).toISOString().slice(0,10):""),S=f.assignedDateStr||(f.assignedDate?new Date(f.assignedDate).toISOString().slice(0,10):"")||(f.createdAt?new Date(f.createdAt).toISOString().slice(0,10):"")||w;if(f.status==="In Progress"){const I=S&&w&&S<=w?S:w||S,j=S&&w&&S<=w?w:S||w;if(I&&j){if(i>=I&&i<=j)return!0}else{if(w&&w===i)return!0;if(S&&S===i)return!0}}return w&&w===i||f.status!=="Completed"&&S&&S===i?!0:!w&&!S?i===tt():!1})}function V(i,f){if(i.status==="Completed")return!1;const w=i.completionDateStr||i.dateStr||(i.dueDate?new Date(i.dueDate).toISOString().slice(0,10):"");return w?w<f:!1}function X(i,f){const w=i.length,S=i.filter(M=>M.status==="Completed").length,I=i.filter(M=>M.status==="In Progress").length,j=i.filter(M=>M.status==="Pending"||M.status==="Todo").length,N=i.filter(M=>V(M,f)).length,y=w>0?Math.round(S/w*100):0;return{total:w,completed:S,inProgress:I,pending:j,overdue:N,percent:y}}function ne(){const i=tt(),f=l.selectedDate===i,w=U(l.selectedDate),S=X(w,i);r.innerHTML=`
      <div class="ci360-planner-wrap ${D.density==="compact"?"is-compact":""}">
        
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
              <h1 class="ci360-planner-heading">${u(D.displayName||"Daily Planner")}</h1>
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
            <button type="button" class="ci360-btn-primary ${!p&&l.selectedDate<i?"is-locked-past":""}" id="btnOpenAddTaskModal" title="${!p&&l.selectedDate<i?"Cannot add tasks on previous dates (switch to today or later)":"Add Task"}">
              ${!p&&l.selectedDate<i?`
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
              <span class="date-text" id="displayDateLabel">${Mt(l.selectedDate)}</span>
              <input type="date" class="ci360-hidden-date-input" id="hiddenDateInput" value="${l.selectedDate}">
            </div>

            <button type="button" class="ci360-nav-arrow" id="btnNextDay" title="Next Day">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>
            </button>

            <button type="button" class="ci360-today-btn ${f?"is-current":""}" id="btnJumpToday">
              Today
            </button>
          </div>

          <!-- Superadmin Team Filter -->
          ${m?`
            <div class="ci360-team-filter-wrap">
              <label for="admTeamSelect" class="ci360-label-inline">Team:</label>
              <select id="admTeamSelect" class="ci360-select-inline">
                <option value="all" ${l.selectedPersonnelId==="all"?"selected":""}>All Team Members</option>
                ${l.personnelList.map(I=>`
                  <option value="${I._id}" ${l.selectedPersonnelId===String(I._id)?"selected":""}>
                    ${u(I.name)} (${u(I.department||I.role||"Team")})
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
              <div class="ci360-circular-progress" style="--val: ${S.percent};">
                <svg viewBox="0 0 36 36" class="ci360-circular-svg">
                  <path class="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path class="circle-fill" stroke-dasharray="${S.percent}, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div class="ring-text">
                  <span class="ring-num">${S.percent}%</span>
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
                  <span class="kpi-num">${S.total}</span>
                  <span class="kpi-label">Total Tasks</span>
                </div>
              </div>
              <div class="kpi-box completed">
                <div class="kpi-icon-wrap completed">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${S.completed}</span>
                  <span class="kpi-label">Completed</span>
                </div>
              </div>
              <div class="kpi-box in-progress">
                <div class="kpi-icon-wrap in-prog">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${S.inProgress}</span>
                  <span class="kpi-label">In Progress</span>
                </div>
              </div>
              <div class="kpi-box pending">
                <div class="kpi-icon-wrap pending">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 22h14M5 2h14m-2 20v-5a5 5 0 0 0-2.83-4.5A5 5 0 0 0 17 7V2M7 22v-5a5 5 0 0 1 2.83-4.5A5 5 0 0 1 7 7V2"/></svg>
                </div>
                <div class="kpi-text-wrap">
                  <span class="kpi-num">${S.pending}</span>
                  <span class="kpi-label">Pending</span>
                </div>
              </div>
              ${S.overdue>0?`
                <div class="kpi-box overdue">
                  <div class="kpi-icon-wrap overdue">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  </div>
                  <div class="kpi-text-wrap">
                    <span class="kpi-num">${S.overdue}</span>
                    <span class="kpi-label">Overdue</span>
                  </div>
                </div>
              `:""}
            </div>
          </div>

          <!-- Progress Bar Ribbon -->
          <div class="ci360-linear-progress-wrap">
            <div class="ci360-linear-bar" style="width: ${S.percent}%"></div>
          </div>
        </section>

        <!-- View Content Area (Daily, Weekly, or Report) -->
        <main class="ci360-planner-content" id="plannerContentArea">
          ${qe(w,S)}
        </main>

      </div>
    `,St(),Lt()}function qe(i,f){return l.viewMode==="weekly"?wt():l.viewMode==="report"?Qe():st(i,f)}function st(i,f){const w=tt(),S=l.selectedDate<w;let I=i;if(l.filterStatus==="pending"?I=I.filter(y=>y.status==="Pending"||y.status==="Todo"):l.filterStatus==="in_progress"?I=I.filter(y=>y.status==="In Progress"):l.filterStatus==="completed"?I=I.filter(y=>y.status==="Completed"):l.filterStatus==="overdue"?I=I.filter(y=>V(y,w)):l.filterStatus==="recent"&&(I=[...i].sort((y,M)=>new Date(M.updatedAt||M.createdAt||0)-new Date(y.updatedAt||y.createdAt||0))),l.searchQuery){const y=l.searchQuery.toLowerCase().trim();I=I.filter(M=>{const R=(M.title||"").toLowerCase(),b=(M.description||"").toLowerCase(),q=(M.category||"").toLowerCase(),C=(M.clientName||"").toLowerCase(),o=(M.personnelId?.name||M.userId?.name||"").toLowerCase(),n=(M.createdByName||M.createdBy?.name||(M.createdBy?.email?M.createdBy.email.split("@")[0]:"")).toLowerCase(),e=Array.isArray(M.coOwners)?M.coOwners.map(g=>(g.name||"").toLowerCase()).join(" "):"",s=(M.clientId?.name||M.jobId?.clientId?.name||"").toLowerCase();return R.includes(y)||b.includes(y)||q.includes(y)||C.includes(y)||o.includes(y)||n.includes(y)||e.includes(y)||s.includes(y)})}l.filterStatus!=="recent"&&I.sort((y,M)=>{if(y.status==="Completed"&&M.status!=="Completed")return 1;if(y.status!=="Completed"&&M.status==="Completed")return-1;const R={Urgent:0,High:1,Medium:2,Low:3};return(R[y.priority]||2)-(R[M.priority]||2)});const j=new Map;I.forEach(y=>{let M="unassigned",R="Unassigned / Team",b="",q="";y.personnelId&&typeof y.personnelId=="object"&&y.personnelId._id?(M=String(y.personnelId._id),R=y.personnelId.name||"Team Member",q=y.personnelId.role||"Personnel",b=y.personnelId.department||""):y.userId&&typeof y.userId=="object"&&y.userId._id?(M=String(y.userId._id),R=y.userId.name||"User",q=y.userId.role||"Member"):(y.createdByName||y.createdBy&&y.createdBy.name)&&(R=y.createdByName||y.createdBy.name,M="creator_"+R.toLowerCase().replace(/[^a-z0-9]/g,"_"),q="Creator"),j.has(M)||j.set(M,{key:M,name:R,department:b,role:q,tasks:[]}),j.get(M).tasks.push(y)});const N=Array.from(j.values()).sort((y,M)=>y.key==="unassigned"?1:M.key==="unassigned"?-1:y.name.localeCompare(M.name));return`
      <div class="ci360-today-focus-section">
        
        <!-- Section Header with Search & Filter Chips -->
        <div class="ci360-focus-header">
          <div class="ci360-focus-title-wrap" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <h2 class="ci360-focus-title" style="margin:0;">
              <span class="accent-dot"></span>
              ${S?"Focus Archive":"Today's Focus"}
            </h2>
            <span class="ci360-task-count-badge">${I.length} ${I.length===1?"task":"tasks"}</span>
            ${p||!S?`
              <button type="button" class="ci360-btn-primary" id="btnFocusAddTask" style="padding:6px 14px;font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:6px;border-radius:var(--r-md);margin-left:4px;cursor:pointer;box-shadow:0 2px 6px rgba(0,112,243,0.25);">
                <span style="font-size:15px;line-height:1;font-weight:800;">+</span> Add Task
              </button>
            `:""}
          </div>

          <div class="ci360-focus-controls">
            <!-- Filter Pills -->
            <div class="ci360-filter-pills">
              <button type="button" class="filter-pill ${l.filterStatus==="all"?"active":""}" data-f="all">All (${f.total})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="pending"?"active":""}" data-f="pending">Pending (${f.pending})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="in_progress"?"active":""}" data-f="in_progress">In Progress (${f.inProgress})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="completed"?"active":""}" data-f="completed">Completed (${f.completed})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="recent"?"active":""}" data-f="recent" title="Latest added, completed, or changed tasks">🕒 Recent</button>
              ${f.overdue>0?`
                <button type="button" class="filter-pill overdue ${l.filterStatus==="overdue"?"active":""}" data-f="overdue">Overdue (${f.overdue})</button>
              `:""}
            </div>

            <!-- Admin Employee Grouping Controls -->
            ${m?`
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
              <input type="text" id="plannerTaskSearchInp" placeholder="Search tasks, client name, employee or co-owner..." value="${u(l.searchQuery)}">
              ${l.searchQuery?'<button type="button" id="btnClearSearch" class="clear-search-btn">×</button>':""}
            </div>
          </div>
        </div>

        <!-- Past Date Banner (Only for Previous Dates when restricted) -->
        ${S&&!p?`
          <div class="ci360-past-date-banner">
            <div class="past-banner-icon">🔒</div>
            <div class="past-banner-body">
              <div class="past-banner-title">Previous Date (${Ye(l.selectedDate)})</div>
              <div class="past-banner-desc">
                Adding new tasks on previous dates is restricted. You can edit existing tasks, adjust completion dates, or mark tasks as completed.
              </div>
            </div>
          </div>
        `:""}

        <!-- Task List or Empty State -->
        <div class="ci360-tasks-container">
          ${I.length===0?ft(S):m&&l.groupByEmployee?`
              <div class="ci360-emp-groups-container">
                ${N.map(y=>{const M=!!l.collapsedEmployees[y.key],R=y.tasks.filter(o=>o.status==="Completed").length,b=y.tasks.filter(o=>o.status==="In Progress").length,q=y.tasks.filter(o=>o.status==="Pending"||o.status==="Todo").length,C=y.tasks.length>0?Math.round(R/y.tasks.length*100):0;return`
                    <div class="ci360-emp-group-card ${M?"is-collapsed":""}" data-emp-key="${y.key}">
                      <div class="ci360-emp-group-header" data-action="toggle-emp-group" data-emp-key="${y.key}" role="button" tabindex="0">
                        <div class="emp-group-left">
                          <span class="emp-collapse-icon">${M?"▶":"▼"}</span>
                          <div class="emp-avatar">${u((y.name||"U").charAt(0).toUpperCase())}</div>
                          <div class="emp-info">
                            <span class="emp-name">${u(y.name)}</span>
                            ${y.department||y.role?`<span class="emp-subtitle">${u(y.department?y.department+" · "+y.role:y.role)}</span>`:""}
                          </div>
                        </div>

                        <div class="emp-group-right">
                          <span class="emp-stat-pill total">${y.tasks.length} ${y.tasks.length===1?"task":"tasks"}</span>
                          <span class="emp-stat-pill done">${R} done</span>
                          ${b>0?`<span class="emp-stat-pill in-prog">${b} in progress</span>`:""}
                          ${q>0?`<span class="emp-stat-pill pending">${q} pending</span>`:""}
                          <div class="emp-mini-bar-wrap" title="${C}% completed">
                            <div class="emp-mini-bar-fill" style="width:${C}%;"></div>
                          </div>
                        </div>
                      </div>

                      ${M?"":`
                        <div class="ci360-emp-group-body">
                          <div class="ci360-task-list">
                            ${y.tasks.map(o=>zt(o,w)).join("")}
                          </div>
                        </div>
                      `}
                    </div>
                  `}).join("")}
              </div>
            `:`
              <div class="ci360-task-list">
                ${I.map(y=>zt(y,w)).join("")}
              </div>
            `}
        </div>

      </div>
    `}function ft(i=!1){return`
      <div class="ci360-empty-focus-state">
        <div class="empty-icon-wrap">${i?"📜":"✨"}</div>
        <h3>No tasks found for ${Ye(l.selectedDate)}</h3>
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
    `}function kt(i,f=""){const w=(i.personnelId?.name||i.userId?.name||"").trim(),S=(i.createdByName||i.createdBy?.name||(i.createdBy?.email?i.createdBy.email.split("@")[0]:"")).trim(),I=String(i.createdBy?.role||"").toLowerCase(),j=I==="superadmin"||I==="admin"||/^super\s*admin$/i.test(S);return w&&j?w:S||w||f}function zt(i,f){const w=i.status==="Completed",S=V(i,f),I=i.completionDateStr||i.dateStr||(i.dueDate?new Date(i.dueDate).toISOString().slice(0,10):f),j=i.assignedDateStr||(i.assignedDate?new Date(i.assignedDate).toISOString().slice(0,10):"")||(i.createdAt?new Date(i.createdAt).toISOString().slice(0,10):""),N=i.status==="In Progress"&&j&&I&&j!==I,y=`pri-${(i.priority||"medium").toLowerCase()}`,M=`status-${(i.status||"pending").toLowerCase().replace(/\s+/g,"-")}`,R=kt(i);return`
      <div class="ci360-task-card ${w?"is-completed":""} ${S?"is-overdue":""}" data-id="${i._id}">
        
        <!-- Completion Checkbox -->
        <button type="button" class="ci360-task-check ${w?"checked":""}" data-action="toggle" data-id="${i._id}" title="${w?"Reopen task":"Mark as done"}">
          <svg class="check-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </button>

        <!-- Main Task Info -->
        <div class="ci360-task-body">
          <div class="ci360-task-title-row">
            <span class="ci360-task-title">${u(i.title)}</span>
          </div>

          ${i.description?`
            <div class="ci360-task-desc">${u(i.description)}</div>
          `:""}

          <!-- Metadata Badges -->
          <div class="ci360-task-badges">
            <!-- Priority Badge -->
            <span class="ci360-badge ${y}">
              <span class="badge-dot"></span>
              ${u(i.priority||"Medium")}
            </span>

            <!-- Status Badge -->
            <span class="ci360-badge ${M}">
              ${u(i.status||"Pending")}
            </span>

            <!-- Completion Date / Date Span Badge (Always Visible & Prominent) -->
            ${N?`
              <span class="ci360-badge completion-badge" style="background:rgba(59,130,246,0.15);color:#3b82f6;border-color:rgba(59,130,246,0.3);" title="In Progress from ${Ye(j)} to ${Ye(I)}">
                📅 ${Ye(j)} ➔ Due: ${Ye(I)}
              </span>
            `:`
              <span class="ci360-badge completion-badge" title="Target Completion Date: ${I}">
                📅 Due: ${Ye(I)}
              </span>
            `}

            <!-- Date Changed / Rescheduled Badge (prominently shown when date is changed) -->
            ${i.rescheduledFrom&&i.rescheduledFrom!==I?`
              <span class="ci360-badge date-changed-badge" title="Rescheduled from ${Ye(i.rescheduledFrom)} to ${Ye(I)} (${i.dateChangeCount||1} change${(i.dateChangeCount||1)>1?"s":""})">
                🔄 Date Changed: ${Ye(i.rescheduledFrom)} ➔ ${Ye(I)}
              </span>
            `:""}

            <!-- Added By Badge (Shows Who Created the Task) -->
            ${R?`
              <span class="ci360-badge creator-badge" title="Created / Added by: ${u(R)}">
                ✍️ Added by: ${u(R)}
              </span>
            `:""}

            <!-- Category (Hide if empty or General) -->
            ${i.category&&i.category.trim()&&!["general","#general"].includes(i.category.trim().toLowerCase())?`
              <span class="ci360-badge category-badge">
                #${u(i.category.replace(/^#/,""))}
              </span>
            `:""}

            <!-- Overdue Warning -->
            ${S?`
              <span class="ci360-badge overdue-badge">
                ⚠️ Past Due
              </span>
            `:""}

            <!-- Superadmin assigned employee name (if different from addedByName) -->
            ${m&&(i.personnelId?.name||i.userId?.name)&&(i.personnelId?.name||i.userId?.name)!==R?`
              <span class="ci360-badge personnel-badge" title="Assigned Employee">
                👤 Assigned: ${u(i.personnelId?.name||i.userId?.name)}
              </span>
            `:""}

            <!-- Co-Owners Badge (Multiple People) -->
            ${Array.isArray(i.coOwners)&&i.coOwners.length>0?`
              <span class="ci360-badge coowner-badge" style="background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);" title="Co-Owners: ${i.coOwners.map(b=>b.name).filter(Boolean).join(", ")}">
                👥 Co-Owners: ${u(i.coOwners.map(b=>b.name).filter(Boolean).join(", "))}
              </span>
            `:""}

            <!-- Client Badge -->
            ${i.clientName||i.clientId?.name||i.jobId?.clientId?.name?`
              <span class="ci360-badge client-badge" style="background:rgba(16,185,129,0.1);color:#10b981;border:1px solid rgba(16,185,129,0.25);" title="Client: ${u(i.clientName||i.clientId?.name||i.jobId?.clientId?.name)}">
                🏢 ${u(i.clientName||i.clientId?.name||i.jobId?.clientId?.name)}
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
          ${Array.isArray(i.attachments)&&i.attachments.some(b=>b.type&&b.type.startsWith("image/")||b.name&&b.name.match(/\.(png|jpe?g|gif|webp|svg)$/i))?`
            <div class="ci360-task-thumb-strip">
              ${i.attachments.filter(b=>b.type&&b.type.startsWith("image/")||b.name&&b.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).slice(0,6).map(b=>`
                <div class="ci360-att-thumb-box btn-preview-task-att" data-url="${u(b.url)}" data-name="${u(b.name)}" title="${u(b.name)}">
                  <img src="${u(b.url)}" alt="${u(b.name)}" loading="lazy" />
                </div>
              `).join("")}
              ${i.attachments.filter(b=>b.type&&b.type.startsWith("image/")||b.name&&b.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length>6?`
                <span class="att-more-count">+${i.attachments.filter(b=>b.type&&b.type.startsWith("image/")||b.name&&b.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length-6} more</span>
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
    `}function wt(){const i=Kt(l.selectedDate,D.weekStartsOn),f=Ye(i[0]),w=Ye(i[6]),S=tt(),I=i.flatMap(M=>U(M)),j=new Map;I.forEach(M=>{const R=M._id?String(M._id):JSON.stringify(M);j.set(R,M)});const N=Array.from(j.values()),y=X(N,S);return`
      <div class="ci360-weekly-planner-section">
        
        <!-- Week Navigator Banner -->
        <div class="ci360-week-banner">
          <div class="week-title-wrap">
            <h2 class="week-title">Weekly Schedule</h2>
            <span class="week-range-text">${f} – ${w}</span>
          </div>

          <div class="week-controls">
            <button type="button" class="ci360-btn-secondary" id="btnPrevWeek">‹ Prev Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnThisWeek">This Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnNextWeek">Next Week ›</button>
          </div>
        </div>

        <!-- 8-Card Modern Weekly Grid (7 Days + Week at a Glance) -->
        <div class="ci360-week-grid modern-grid">
          ${i.map(M=>{const R=M===S,b=M===l.selectedDate,q=U(M),C=X(q,S),o=new Date(M+"T00:00:00"),n=o.toLocaleDateString("en-US",{weekday:"short"}),e=o.toLocaleDateString("en-US",{weekday:"long"}),s=o.toLocaleDateString("en-US",{month:"short"}),g=o.getDate();return`
              <div class="ci360-weekly-day-card ${R?"is-today":""} ${b?"is-selected":""}" data-date="${M}">
                
                <!-- Day Card Header -->
                <div class="weekly-day-header ${R?"today-banner":""}">
                  <div class="day-badge-box">
                    <span class="day-badge-name">${n}</span>
                    <span class="day-badge-num">${g}</span>
                  </div>
                  <div class="day-header-meta">
                    <div class="day-full-name">${e}, ${s} ${g}</div>
                    <div class="day-header-stats-row">
                      <span class="day-done-label">${C.completed}/${C.total} Done</span>
                      <div class="day-progress-track">
                        <div class="day-progress-bar" style="width: ${C.percent}%"></div>
                      </div>
                    </div>
                  </div>
                  <button type="button" class="day-action-clipboard-btn" data-action="add-day" data-date="${M}" title="Add/Manage tasks for ${e}">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                      <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                    </svg>
                  </button>
                </div>

                <!-- Day Card Tasks List -->
                <div class="weekly-day-tasks">
                  ${q.length===0?`
                    <div class="weekly-empty-state">
                      <span>No tasks scheduled</span>
                    </div>
                  `:q.map(h=>{const c=h.status==="Completed",G=(h.priority||"medium").toLowerCase(),W=h.priority?h.priority.charAt(0).toUpperCase()+h.priority.slice(1).toLowerCase():"Medium";return`
                      <div class="weekly-task-item ${c?"done":""}" data-id="${h._id}">
                        <button type="button" class="weekly-check-btn ${c?"checked":""}" data-action="toggle" data-id="${h._id}" title="Mark ${c?"Incomplete":"Complete"}">
                          ${c?`
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          `:""}
                        </button>
                        <span class="weekly-task-title ${c?"strike":""}" data-action="edit" data-id="${h._id}" title="${u(h.title)}">
                          ${u(h.title)}
                        </span>
                        <span class="weekly-pri-badge pri-${G}">
                          ${W}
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
                  <div class="glance-m-val">${y.total}</div>
                  <div class="glance-m-lbl">Total Tasks</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon completed">✅</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${y.completed}</div>
                  <div class="glance-m-lbl">Completed</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon in-progress">🔄</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${y.inProgress}</div>
                  <div class="glance-m-lbl">In Progress</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon pending">⏳</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${y.pending}</div>
                  <div class="glance-m-lbl">Pending</div>
                </div>
              </div>
            </div>

            <div class="glance-footer">
              <div class="glance-progress-track">
                <div class="glance-progress-bar" style="width: ${y.percent}%"></div>
              </div>
              <div class="glance-progress-caption">
                ${y.completed} / ${y.total} Tasks (${y.percent}% Complete)
              </div>
            </div>
          </div>

        </div>

      </div>
    `}function Qe(){const i=Kt(l.selectedDate,D.weekStartsOn),f=Mt(i[0]),w=Mt(i[6]),S=tt(),I=l.reportPersonnelId||"all",j=l.personnelList.find(o=>String(o._id)===String(I)),N=j?j.name:"",y=l.tasks.filter(o=>{if(o.isDeleted===!0)return!1;const n=o.completionDateStr||o.dateStr||(o.dueDate?new Date(o.dueDate).toISOString().slice(0,10):""),e=o.assignedDateStr||(o.assignedDate?new Date(o.assignedDate).toISOString().slice(0,10):"")||n;if(!(o.status==="In Progress"&&e&&n?i.some(g=>g>=e&&g<=n):i.includes(n)||i.includes(e)))return!1;if(I!=="all"){const g=String(o.personnelId?._id||o.personnelId||""),h=Array.isArray(o.coOwners)&&o.coOwners.some(c=>String(c.personnelId?._id||c.personnelId||c.userId?._id||c.userId||"")===String(I));return g===String(I)||h}return!0}),M=y.length,R=y.filter(o=>o.status==="Completed").length,b=y.filter(o=>o.status==="In Progress").length,q=M>0?Math.round(R/M*100):0,C={Urgent:0,High:0,Medium:0,Low:0};return y.forEach(o=>{const n=o.priority||"Medium";C[n]!==void 0&&C[n]++}),`
      <div class="ci360-report-section">
        
        <div class="ci360-report-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <h2 style="font-size:22px;margin:0 0 4px">Weekly Productivity Report</h2>
            <div style="font-size:13px;color:var(--text-3);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>Week Period: ${f} – ${w}</span>
              ${I!=="all"&&N?`
                <span class="badge blue" style="font-size:11.5px;padding:2px 8px;font-weight:700;">👤 Employee: ${u(N)}</span>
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
                  <option value="all" ${I==="all"?"selected":""}>👥 All Team Members</option>
                  ${l.personnelList.map(o=>`
                    <option value="${o._id}" ${String(o._id)===String(I)?"selected":""}>
                      👤 ${u(o.name)} (${u(o.department||o.role||"Member")})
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
            <span class="value" style="font-size:28px">${M}</span>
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
            <span class="value" style="font-size:28px;color:var(--brand-600)">${q}%</span>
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
                ${i.map(o=>{const n=U(o),e=X(n,S);return`
                    <tr>
                      <td><strong>${Ha(o)}</strong></td>
                      <td>${Ye(o)}</td>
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
              <div style="font-size:22px;font-weight:700">${C.Urgent}</div>
            </div>
            <div class="kpi-box pri-high" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--amber-600)">High</div>
              <div style="font-size:22px;font-weight:700">${C.High}</div>
            </div>
            <div class="kpi-box pri-medium" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--blue-600)">Medium</div>
              <div style="font-size:22px;font-weight:700">${C.Medium}</div>
            </div>
            <div class="kpi-box pri-low" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--green-600)">Low</div>
              <div style="font-size:22px;font-weight:700">${C.Low}</div>
            </div>
          </div>
        </div>

      </div>
    `}function St(){const i=document.getElementById("btnViewDaily"),f=document.getElementById("btnViewWeekly"),w=document.getElementById("btnViewReport");i&&(i.onclick=()=>{l.viewMode="daily",ne()}),f&&(f.onclick=()=>{l.viewMode="weekly",ne()}),w&&(w.onclick=()=>{l.viewMode="report",ne()});const S=document.getElementById("btnPrevDay"),I=document.getElementById("btnNextDay"),j=document.getElementById("btnJumpToday"),N=document.getElementById("hiddenDateInput"),y=document.getElementById("datePickerBadge");S&&(S.onclick=()=>{l.selectedDate=aa(l.selectedDate,-1),ne()}),I&&(I.onclick=()=>{l.selectedDate=aa(l.selectedDate,1),ne()}),j&&(j.onclick=()=>{l.selectedDate=tt(),ne()}),y&&N&&(y.onclick=()=>{try{typeof N.showPicker=="function"?N.showPicker():N.focus()}catch{N.focus()}},N.onchange=c=>{c.target.value&&(l.selectedDate=c.target.value,ne())});const M=document.getElementById("admTeamSelect");M&&(M.onchange=c=>{l.selectedPersonnelId=c.target.value,ne()});const R=document.getElementById("btnOpenAddTaskModal");R&&(R.onclick=()=>{if(!p&&l.selectedDate<tt()){A("Cannot add tasks on previous dates. Please select Today or a future date to schedule a new task.",!0);return}Ve()});const b=document.getElementById("btnOpenRecentModal");b&&(b.onclick=()=>{Ce()});const q=document.getElementById("btnPlannerActionsMenu"),C=document.getElementById("plannerActionsDropdown");q&&C&&(q.onclick=c=>{c.stopPropagation(),C.classList.toggle("hidden")},document.addEventListener("click",c=>{!C.contains(c.target)&&c.target!==q&&C.classList.add("hidden")}));const o=document.getElementById("btnActionImport");o&&(o.onclick=()=>{C?.classList.add("hidden"),$t()});const n=document.getElementById("btnActionExportPng");n&&(n.onclick=()=>{C?.classList.add("hidden"),Le()});const e=document.getElementById("btnActionExportPdf");e&&(e.onclick=()=>{C?.classList.add("hidden"),xt()});const s=document.getElementById("btnActionAdminReport");s&&(s.onclick=()=>{C?.classList.add("hidden"),Ct()});const g=document.getElementById("btnActionBackup");g&&(g.onclick=()=>{C?.classList.add("hidden"),T()});const h=document.getElementById("btnActionSettings");h&&(h.onclick=()=>{C?.classList.add("hidden"),ae()})}function Lt(i){if(l.viewMode==="daily"){document.querySelectorAll(".filter-pill").forEach(e=>{e.onclick=()=>{l.filterStatus=e.dataset.f,ne()}});const f=document.getElementById("plannerTaskSearchInp");f&&(f.oninput=e=>{const s=e.target.value;l.searchQuery=s;const g=e.target.selectionStart;ne();const h=document.getElementById("plannerTaskSearchInp");if(h&&(h.focus(),g!==null))try{h.setSelectionRange(g,g)}catch{}});const w=document.getElementById("btnClearSearch");w&&(w.onclick=()=>{l.searchQuery="",ne()});const S=document.getElementById("btnFocusAddTask");S&&(S.onclick=()=>{Ve(null,l.selectedDate)});const I=document.getElementById("btnEmptyStateAddTask");I&&(I.onclick=()=>{Ve(null,l.selectedDate)});const j=document.getElementById("quickAddTitleInp"),N=document.getElementById("quickAddCompletionDate"),y=document.getElementById("quickAddPriority"),M=document.getElementById("quickAddCategory"),R=document.getElementById("btnQuickAddSubmit"),b=async()=>{const e=tt();if(!p&&l.selectedDate<e){A("Cannot add tasks on previous dates. You can only view, edit, or mark existing tasks complete.",!0);return}const s=(j?.value||"").trim();if(!s){A("Please enter a task title",!0),j?.focus();return}const g=(N?.value||"").trim()||l.selectedDate;if(!p&&g<e){A("Cannot set completion date on a previous date.",!0);return}try{const h={title:s,assignedDate:l.selectedDate,assignedDateStr:l.selectedDate,dateStr:g,completionDate:g,completionDateStr:g,dueDate:g,priority:y?.value||D.defaultPriority,category:M?.value&&!["general","#general"].includes(M.value.toLowerCase())?M.value:"",status:"Pending"};if(m){const G=document.getElementById("quickAddAssignee")?.value;G==="all"?(h.assignAll=!0,h.personnelId="all"):G==="me"||!G?h.personnelId=null:G?h.personnelId=G:l.selectedPersonnelId!=="all"&&(h.personnelId=l.selectedPersonnelId)}const c=await Ae("/tasks",h);l.tasks.unshift(c),A("Task added to today's focus! ✨"),j&&(j.value="",j.focus()),ne()}catch(h){A(h.message,!0)}};R&&(R.onclick=b),j&&(j.onkeydown=e=>{e.key==="Enter"&&b()}),document.querySelectorAll('[data-action="toggle-emp-group"]').forEach(e=>{e.onclick=()=>{const s=e.dataset.empKey;l.collapsedEmployees[s]=!l.collapsedEmployees[s],ne()}});const q=document.getElementById("btnToggleEmpGrouping");q&&(q.onclick=()=>{l.groupByEmployee=!l.groupByEmployee,ne()});const C=document.getElementById("btnExpandAllEmp");C&&(C.onclick=()=>{l.collapsedEmployees={},ne()});const o=document.getElementById("btnCollapseAllEmp");o&&(o.onclick=()=>{document.querySelectorAll(".ci360-emp-group-card").forEach(e=>{const s=e.dataset.empKey;s&&(l.collapsedEmployees[s]=!0)}),ne()});const n=document.getElementById("btnEmptyStateImport");n&&(n.onclick=()=>$t())}if(l.viewMode==="weekly"){const f=document.getElementById("btnPrevWeek"),w=document.getElementById("btnNextWeek"),S=document.getElementById("btnThisWeek");f&&(f.onclick=()=>{l.selectedDate=aa(l.selectedDate,-7),ne()}),w&&(w.onclick=()=>{l.selectedDate=aa(l.selectedDate,7),ne()}),S&&(S.onclick=()=>{l.selectedDate=tt(),ne()}),document.querySelectorAll(".day-col-header").forEach(I=>{I.onclick=()=>{l.selectedDate=I.dataset.date,l.viewMode="daily",ne()}}),document.querySelectorAll('[data-action="add-day"]').forEach(I=>{I.onclick=()=>{Ve(null,I.dataset.date)}})}if(l.viewMode==="report"){const f=document.getElementById("selectWeeklyReportEmployee");f&&(f.onchange=I=>{l.reportPersonnelId=I.target.value,ne()});const w=document.getElementById("btnDownloadWeeklyPdf");w&&(w.onclick=()=>xt({personnelId:l.reportPersonnelId||"all"}));const S=document.getElementById("btnOpenAdminReportModal");S&&(S.onclick=()=>Ct())}r.querySelectorAll('[data-action="toggle"]').forEach(f=>{f.onclick=async w=>{w.stopPropagation();const S=f.dataset.id;await lt(S)}}),r.querySelectorAll('[data-action="edit"]').forEach(f=>{f.onclick=w=>{w.stopPropagation();const S=f.dataset.id,I=l.tasks.find(j=>j._id===S);I&&Ve(I)}}),r.querySelectorAll('[data-action="delete"]').forEach(f=>{f.onclick=async w=>{w.stopPropagation();const S=f.dataset.id;await Dt(S)}}),r.querySelectorAll(".btn-preview-task-att").forEach(f=>{f.onclick=w=>{w.stopPropagation();const S=f.dataset.url,I=f.dataset.name;S&&Ma({url:S,name:I})}}),r.querySelectorAll(".btn-view-task-atts").forEach(f=>{f.onclick=w=>{w.stopPropagation();const S=f.dataset.id,I=l.tasks.find(j=>j._id===S);I&&Ve(I)}})}async function lt(i){const f=l.tasks.find(S=>S._id===i);if(!f)return;const w=f.status!=="Completed";try{const S=await bt(`/tasks/${i}/toggle`,{}),I=l.tasks.findIndex(j=>j._id===i);I!==-1&&(l.tasks[I]=S),w?(D.soundEnabled&&Ga(),A("Task marked as completed! 🎉")):A("Task reopened as pending."),ne()}catch(S){A(S.message,!0)}}async function Dt(i){const f=l.tasks.find(w=>w._id===i);if(f&&confirm(`Are you sure you want to remove "${f.title}" from your planner?
(It will be safely retained in the database archive.)`))try{await ut(`/tasks/${i}`),l.tasks=l.tasks.filter(w=>w._id!==i),A("Task removed from planner (safely stored in database archive)"),ne()}catch(w){A(w.message,!0)}}function Ke(i,f){const w=document.querySelector(".ci360-emoji-palette");if(w){const g=w._ownerBtn===i;if(w.remove(),g)return}const S=[{name:"Smileys & Emotions",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","🥲","🥹","😊","😇","🙂","🙃","😉","😌","😍","🥰","😘","😗","😙","😚","😋","😛","😝","😜","🤪","🤨","🧐","🤓","😎","🥸","🤩","🥳","😏","😒","😞","😔","😟","😕","🙁","☹️","😣","😖","😫","😩","🥺","😢","😭","😤","😠","😡","🤬","🤯","😳","🥵","🥶","😱","😨","😰","😥","😓","🤗","🤔","🫣","🤭","🫢","🫡","🤫","🤥","😶","🫥","😐","😑","😬","🙄","😯","😦","😧","😮","😲","🥱","😴","🤤","😪","😵","😵‍💫","🤐","🥴","🤢","🤮","🤧","😷","🤒","🤕","🤑","🤠","😈","👿","👹","👺","🤡","💩","👻","💀","☠️","👽","👾","🤖","🎃"]},{name:"Hands & People",icon:"👋",emojis:["👋","🤚","🖐️","✋","🖖","🫱","🫲","🫳","🫴","👌","🤌","🤏","✌️","🤞","🫰","🤟","🤘","🤙","👈","👉","👆","🖕","👇","☝️","🫵","👍","👎","✊","👊","🤛","🤜","👏","🙌","🫶","👐","🤲","🤝","🙏","✍️","💅","🤳","💪","🦾","🦵","🦶","👂","🦻","👃","🧠","🫀","🫁","🦷","🦴","👀","👁️","👅","👄","🫦","👶","🧒","👦","👧","🧑","👨","👩","🧓","👴","👵","🙋","💁","🙅","🙆","🙇","🤦","🤷","👮","🕵️","💂","🥷","👷","🤴","👸","👳","👲","🧕","🤵","👰","🤰","🤱","👼","🎅","🤶","🦸","🦹","🧙","🧚","🧛","🧜","🧝","🧞","🧟"]},{name:"Hearts & Expressions",icon:"❤️",emojis:["❤️","🩷","🧡","💛","💚","💙","🩵","💜","🤎","🖤","🩶","🤍","💔","❤️‍🔥","❤️‍🩹","❣️","💕","💞","💓","💗","💖","💘","💝","💟","💋","💌","💯","💢","💥","💫","💦","💨","🕳️","💣","💬","👁️‍🗨️","🗨️","🗯️","💭","💤"]},{name:"Animals & Nature",icon:"🐶",emojis:["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐻‍❄️","🐨","🐯","🦁","🐮","🐷","🐽","🐸","🐵","🙈","🙉","🙊","🐒","🐔","🐧","🐦","🐤","🐣","🐥","🦆","🦅","🦉","🦇","🐺","🐗","🐴","🦄","🐝","🪱","🐛","🦋","🐌","🐞","🐜","🪰","🪲","🪳","🦟","🦗","🕷️","🕸️","🐢","🐍","🦎","🦖","🦕","🐙","🦑","🦐","🦞","🦀","🐡","🐠","🐟","🐬","🐳","🐋","🦈","🦭","🐊","🐅","🐆","🦓","🦍","🦧","🐘","🦛","🦏","🐪","🐫","🦒","🦘","🦬","🐃","🐂","🐄","🐎","🐖","🐏","🐑","🦙","🐐","🦌","🐕","🐩","🦮","🐈","🪶","🐓","🦃","🦤","🦚","🦜","🦢","🦩","🕊️","🐇","🦝","🦨","🦡","🦫","🦦","🦥","🐁","🐀","🐿️","🦔","🐾","🌲","🌳","🌴","🌵","🌾","🌿","☘️","🍀","🍁","🍂","🍃","🌸","🌺","🌻","🌹","🥀","🌷","🌼","💐","🍄","🌍","🌎","🌏","🌑","🌒","🌓","🌔","🌕","🌖","🌗","🌘","🌙","🌚","🌛","🌜","☀️","🌞","⭐","🌟","🌠","☁️","⛅","⛈️","🌧️","🌩️","🌈","⚡","❄️","🔥","💧","🌊"]},{name:"Food & Drink",icon:"🍔",emojis:["🍏","🍎","🍐","🍊","🍋","🍌","🍉","🍇","🍓","🫐","🍈","🍒","🍑","🥭","🍍","🥥","🥝","🍅","🍆","🥑","🥦","🥬","🥒","🌶️","🫑","🌽","🥕","🫒","🧄","🧅","🥔","🍠","🥐","🥯","🍞","🥖","🥨","🧀","🥚","🍳","🧈","🥞","🧇","🥓","🥩","🍗","🍖","🦴","🌭","🍔","🍟","🍕","🫓","🥪","🥙","🧆","🌮","🌯","🫔","🥗","🥘","🫕","🥫","🍝","🍜","🍲","🍛","🍣","🍱","🥟","🦪","🍤","🍙","🍚","🍘","🍥","🥠","🥮","🍢","🍡","🍧","🍨","🍦","🥧","🧁","🍰","🎂","🍮","🍭","🍬","🍫","🍿","🍩","🍪","🌰","🥜","🍯","🥛","🍼","🫖","☕","🍵","🧃","🥤","🧋","🍶","🍺","🍻","🥂","🍷","🥃","🍸","🍹","🧉","🍾","🧊"]},{name:"Activities & Celebration",icon:"🎉",emojis:["⚽","🏀","🏈","⚾","🥎","🎾","🏐","🏉","🥏","🎱","🪀","🏓","🏸","🏒","🏑","🥍","🏏","🪃","🥅","⛳","🪁","🏹","🎣","🤿","🥊","🥋","🎽","🛹","🛼","🛷","⛸️","🥌","🎿","⛷️","🏂","🪂","🏋️","🤼","🤸","⛹️","🤺","🏇","🧘","🏄","🏊","🤽","🚣","🧗","🚴","🏆","🥇","🥈","🥉","🏅","🎖️","🏵️","🎗️","🎫","🎟️","🎪","🤹","🎭","🩰","🎨","🎬","🎤","🎧","🎼","🎹","🥁","🪘","🎷","🎺","🎸","🪕","🎻","🎲","♟️","🎯","🎳","🎮","🎰","🧩","🎉","🎊","🎈","🎁","🎀","🪅","🪩"]},{name:"Work & Objects",icon:"🚀",emojis:["🚀","✈️","🚗","🚕","🚌","🏠","🏢","⌚","📱","💻","⌨️","🖥️","🖨️","🖱️","💾","📷","📹","🎥","📞","📺","🎙️","⏱️","⏰","🕰️","⌛","⏳","🔋","🔌","💡","🔦","🕯️","💸","💵","🪙","💰","💳","💎","⚖️","🧰","🔧","🔨","🛠️","⚙️","🧲","🔑","🗝️","🚪","🛍️","🛒","✉️","📧","📨","📩","📤","📥","📦","📮","✏️","✒️","🖋️","🖊️","🖌️","🖍️","📝","💼","📁","📂","🗂️","📅","📆","🗒️","🗓️","📇","📈","📉","📊","📋","📌","📍","📎","🖇️","📏","📐","✂️","🗃️","🗄️","🗑️","🔒","🔓","🔐"]},{name:"Symbols & Flags",icon:"✅",emojis:["✅","☑️","✔️","❌","❎","⚠️","❗","❕","❓","❔","‼️","⁉️","➕","➖","➗","✖️","♾️","💲","💱","™️","©️","®️","〰️","➰","➿","🔚","🔙","🔛","🔝","🔜","🔴","🟠","🟡","🟢","🔵","🟣","⚫","⚪","🟤","🔺","🔻","🔸","🔹","🔶","🔷","🔳","🔲","▪️","▫️","◼️","◻️","🟥","🟧","🟨","🟩","🟦","🟪","⬛","⬜","🟫","🔊","🔇","🔉","📢","📣","🔔","🔕","♠️","♣️","♥️","♦️","🃏","🕐","🕑","🕒","🕓","🕔","🕕","🕖","🕗","🕘","🕙","🕚","🕛","🏳️","🏴","🏁","🚩","🏳️‍🌈","🏳️‍⚧️","🇮🇳","🇺🇸","🇬🇧","🇦🇪","🇸🇬","🇨🇦","🇦🇺","🇩🇪","🇫🇷","🇯🇵"]}],I={"😢":"cry sad tear","😭":"cry sobbing crying loud tears","🥹":"cry happy tear holding back","😿":"cry cat sad","😥":"sad sweat relieved","😰":"anxious sweat","😔":"sad pensive","😞":"disappointed sad","💔":"broken heart sad","🖕":"middle finger fuck rude hand","👍":"thumbs up ok good yes","👎":"thumbs down bad no","🙏":"pray please thanks namaste","👏":"clap applause","🙌":"hands celebrate","💪":"muscle strong gym","😂":"laugh joy funny lol","🤣":"rofl laugh funny","😀":"smile happy grin","😍":"love heart eyes","🥰":"love hearts","😘":"kiss love","😎":"cool sunglasses","😡":"angry mad rage","🤬":"swear angry curse","😠":"angry","🤯":"mind blown","🥳":"party celebrate birthday","🔥":"fire hot lit","🚀":"rocket launch fast","✅":"check done yes complete","❌":"cross no wrong cancel","⚠️":"warning alert","❤️":"heart love red","💯":"100 hundred perfect","🎉":"party celebrate","☕":"coffee tea break","💼":"work briefcase office","📌":"pin note","📝":"note write memo","📅":"calendar date schedule","⏰":"alarm clock time","💰":"money bag cash","🇮🇳":"india flag","🇺🇸":"usa flag"};let j=0,N="";const y=document.createElement("div");y.className="ci360-emoji-palette",y._ownerBtn=i;function M(){const g=N.trim().toLowerCase();return g?Array.from(new Set(S.flatMap(c=>c.emojis))).filter(c=>{const G=I[c]||"",W=S.some(L=>L.emojis.includes(c)&&L.name.toLowerCase().includes(g));return G.includes(g)||W||c===g}):S[j].emojis}function R(){const g=y.querySelector(".ci360-emoji-grid");if(!g)return;const h=M();g.innerHTML=h.length?h.map(c=>`<button type="button" class="ci360-emoji-cell" data-emoji="${c}">${c}</button>`).join(""):'<div style="grid-column:1/-1;text-align:center;padding:16px;font-size:12px;color:var(--text-3);">No matching emoji</div>',g.querySelectorAll(".ci360-emoji-cell").forEach(c=>{c.onclick=G=>{G.stopPropagation();const W=c.dataset.emoji;if(f&&W){const L=f.value||"",_=typeof f.selectionStart=="number"?f.selectionStart:L.length,oe=typeof f.selectionEnd=="number"?f.selectionEnd:L.length;f.value=L.slice(0,_)+W+L.slice(oe);const ye=_+W.length;f.focus(),typeof f.setSelectionRange=="function"&&f.setSelectionRange(ye,ye)}y.remove(),document.removeEventListener("mousedown",s)}})}function b(){y.innerHTML=`
        <div style="margin-bottom:6px;">
          <input type="text" class="ci360-emoji-search input" placeholder="Search emoji (e.g. cry, middle, fire)..." value="${u(N)}" style="width:100%;padding:5px 8px;font-size:12px;" />
        </div>
        <div class="ci360-emoji-tabs">
          ${S.map((h,c)=>`
            <button type="button" class="ci360-emoji-tab ${!N&&c===j?"active":""}" data-cat="${c}" title="${h.name}">${h.icon}</button>
          `).join("")}
        </div>
        <div class="ci360-emoji-grid"></div>
      `;const g=y.querySelector(".ci360-emoji-search");g&&(g.oninput=h=>{N=h.target.value,y.querySelectorAll(".ci360-emoji-tab").forEach((c,G)=>{c.classList.toggle("active",!N.trim()&&G===j)}),R()}),y.querySelectorAll(".ci360-emoji-tab").forEach(h=>{h.onclick=c=>{c.stopPropagation(),N="",g&&(g.value=""),j=Number(h.dataset.cat)||0,y.querySelectorAll(".ci360-emoji-tab").forEach((G,W)=>{G.classList.toggle("active",W===j)}),R()}}),R()}b(),document.body.appendChild(y);const q=i.getBoundingClientRect(),C=310,o=290;let n=q.right-C;n<10&&(n=10),n+C>window.innerWidth-10&&(n=window.innerWidth-C-10);let e=q.bottom+6;e+o>window.innerHeight-10&&(e=Math.max(10,q.top-o-6)),y.style.left=`${n}px`,y.style.top=`${e}px`;function s(g){!y.contains(g.target)&&g.target!==i&&!i.contains(g.target)&&(y.remove(),document.removeEventListener("mousedown",s))}setTimeout(()=>document.addEventListener("mousedown",s),0)}function Ve(i=null,f=null){const w=!!i,S=tt(),I=i?i.assignedDateStr||(i.assignedDate?new Date(i.assignedDate).toISOString().slice(0,10):"")||i.dateStr||(i.createdAt?new Date(i.createdAt).toISOString().slice(0,10):l.selectedDate):f&&f>=S?f:l.selectedDate>=S?l.selectedDate:S;i?i.completionDateStr||i.dueDate&&new Date(i.dueDate).toISOString().slice(0,10):f&&f>=S||l.selectedDate>=S&&l.selectedDate;const j=`
      <div class="ci360-planner-modal">
        <div class="ci360-modal-header">
          <h3>${w?"Edit Task":"Add New Task"}</h3>
          <button type="button" class="ci360-modal-close" id="btnModalClose">×</button>
        </div>

        <form id="taskForm" class="ci360-modal-form">
          <!-- Title -->
          <div class="form-group">
            <label for="taskTitle" class="required">Task Title</label>
            <div class="ci360-emoji-input-wrap">
              <input type="text" id="taskTitle" class="input" placeholder="e.g. Prepare client deck for review" value="${u(i?.title||"")}" style="padding-right:40px;" required autofocus>
              <button type="button" id="btnTaskTitleEmoji" class="ci360-emoji-btn" title="Add Emoji to Task Title">😀</button>
            </div>
          </div>

          <!-- Description -->
          <div class="form-group">
            <label for="taskDesc">Description / Notes</label>
            <div class="ci360-emoji-input-wrap">
              <textarea id="taskDesc" class="input" rows="3" placeholder="Key deliverables, context, or checklist details..." style="padding-right:40px;">${u(i?.description||"")}</textarea>
              <button type="button" id="btnTaskDescEmoji" class="ci360-emoji-btn is-textarea" title="Add Emoji to Description">😀</button>
            </div>
          </div>

          <!-- Date Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskDate">Assigned Date</label>
              <input type="date" id="taskDate" class="input" value="${I}" ${w||p?"":`min="${S}"`}>
            </div>
            <div class="form-group flex-1">
              <label for="taskCompletionDate">Completion Date</label>
              <input type="date" id="taskCompletionDate" class="input" value="${i?.completionDateStr||(i?.dueDate?new Date(i.dueDate).toISOString().slice(0,10):"")}" ${w||p?"":`min="${S}"`} placeholder="Defaults to that day">
              <small style="color:var(--text-3);font-size:11px;">If left blank, will default to that day (${I})</small>
            </div>
          </div>

          <!-- Priority, Status, Category Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskPriority">Priority</label>
              <select id="taskPriority" class="input">
                <option value="Low" ${i?.priority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${!i&&D.defaultPriority==="Medium"||i?.priority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${!i&&D.defaultPriority==="High"||i?.priority==="High"?"selected":""}>High</option>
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
              <input type="text" id="taskClientName" class="input" list="clientOptions" placeholder="Enter or select client name..." value="${u(i?.clientName||(i?.category&&i.category!=="General"?i.category:""))}">
              <datalist id="clientOptions">
                ${(l.clientList||[]).map(P=>`<option value="${u(P.name)}">`).join("")}
                <option value="Internal CI">
              </datalist>
            </div>
          </div>

          <!-- Superadmin Assign To -->
          ${m?`
            <div class="form-group">
              <label for="taskAssignee">Primary Assignee / Owner</label>
              <select id="taskAssignee" class="input" data-searchable="true">
                <option value="me" ${!i||!i?.personnelId&&!i?.assignAll?"selected":""}>Myself (Admin)</option>
                <option value="all" ${i?.assignAll?"selected":""}>Assign to All Active Team Members</option>
                ${l.personnelList.map(P=>{const Q=i?.personnelId?._id===P._id||i?.personnelId===P._id;return`<option value="${P._id}" ${Q?"selected":""}>👤 ${u(P.name)} (${u(P.department||P.role||"Member")})</option>`}).join("")}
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
              ${l.personnelList.map(P=>`
                <option value="${P._id}">+ 👤 ${u(P.name)} (${u(P.department||P.role||"Member")})</option>
              `).join("")}
            </select>
          </div>

          <!-- Attachments & Paste Screenshot Section -->
          <div class="form-group" style="margin-top:14px;">
            ${qa({id:"task-attachments-uploader",label:"Attachments & Screenshots",subtitle:"Drag & drop files, browse local files, or paste screenshot anywhere with Ctrl+V"})}
            <div class="task-paste-notice">
              <span style="font-size:14px;">📋</span>
              <span><strong>Paste anywhere:</strong> Press <strong>Ctrl + V</strong> in this window to immediately attach a screenshot or image from your clipboard.</span>
            </div>
          </div>

          <div class="ci360-modal-footer" style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              ${w?`
                <button type="button" class="btn danger small" id="btnModalDeleteTask" style="padding:6px 12px;background:#ef4444;color:#fff;border-radius:var(--r-sm);border:none;cursor:pointer;font-weight:700;font-size:12px;">🗑️ Delete Task</button>
              `:""}
            </div>
            <div style="display:flex;gap:8px;">
              <button type="button" class="ci360-btn-secondary" id="btnCancelModal">Cancel</button>
              <button type="submit" class="ci360-btn-primary" id="btnSaveTask">
                ${w?"Save Changes":"Create Task"}
              </button>
            </div>
          </div>
        </form>
      </div>
    `,N=Ht(j),y=N.querySelector("#taskForm"),M=N.querySelector("#btnModalClose"),R=N.querySelector("#btnCancelModal"),b=N.querySelector("#btnModalDeleteTask"),q=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(P=>P.remove()),N.remove()};M&&(M.onclick=q),R&&(R.onclick=q);const C=N.querySelector("#taskTitle"),o=N.querySelector("#taskDesc"),n=N.querySelector("#btnTaskTitleEmoji"),e=N.querySelector("#btnTaskDescEmoji");n&&C&&(n.onclick=P=>{P.preventDefault(),P.stopPropagation(),Ke(n,C)}),e&&o&&(e.onclick=P=>{P.preventDefault(),P.stopPropagation(),Ke(e,o)}),b&&i&&(b.onclick=async()=>{q(),await Dt(i._id)});let s=[];i&&Array.isArray(i.coOwners)&&(s=i.coOwners.map(P=>({personnelId:P.personnelId?._id||P.personnelId||null,userId:P.userId?._id||P.userId||null,name:P.name||P.personnelId?.name||"",role:P.role||P.personnelId?.role||"",department:P.department||P.personnelId?.department||""})).filter(P=>P.personnelId||P.name));const g=N.querySelector("#coOwnersSelectedContainer"),h=N.querySelector("#taskCoOwnerSelect"),c=N.querySelector("#taskCoOwnerSearchInput"),G=N.querySelector("#taskCoOwnerClearBtn"),W=N.querySelector("#taskCoOwnerDropdownResults"),L=N.querySelector("#coOwnersCountBadge"),_=()=>{L&&(s.length>0?(L.textContent=String(s.length),L.style.display="inline-block"):L.style.display="none")},oe=P=>{if(!P||!P._id)return;s.some(re=>String(re.personnelId)===String(P._id))||(s.push({personnelId:P._id,name:P.name,role:P.role||"",department:P.department||""}),ye()),c&&(c.value="",G&&(G.style.display="none"),ke(""),c.focus())},ye=()=>{if(g){if(_(),s.length===0){g.innerHTML='<span style="font-size:11.5px;color:var(--text-4);font-style:italic;">No co-owners added yet</span>';return}g.innerHTML=s.map((P,Q)=>`
        <span class="co-owner-chip" style="display:inline-flex;align-items:center;gap:6px;background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);border-radius:16px;padding:3px 10px;font-size:12px;font-weight:600;">
          👤 ${u(P.name)}
          <button type="button" class="btn-remove-co" data-idx="${Q}" style="background:transparent;border:none;color:var(--accent);cursor:pointer;font-size:14px;line-height:1;padding:0;margin-left:2px;font-weight:bold;" title="Remove co-owner">×</button>
        </span>
      `).join(""),g.querySelectorAll(".btn-remove-co").forEach(P=>{P.onclick=()=>{const Q=parseInt(P.dataset.idx,10);s.splice(Q,1),ye(),W&&W.style.display!=="none"&&ke(c?c.value:"")}})}},ke=(P="")=>{if(!W)return;const Q=(P||"").toLowerCase().trim(),re=Array.isArray(l.personnelList)?l.personnelList:[],De=re.filter(Ie=>{if(!Q)return!0;const je=(Ie.name||"").toLowerCase(),Ze=(Ie.department||"").toLowerCase(),Xe=(Ie.role||"").toLowerCase(),et=(Ie.email||"").toLowerCase();return je.includes(Q)||Ze.includes(Q)||Xe.includes(Q)||et.includes(Q)});if(De.length===0){W.innerHTML=`
          <div style="padding:14px 16px;font-size:12px;color:var(--text-3);text-align:center;">
            🔍 No team members found matching "<strong>${u(Q)}</strong>"
          </div>
        `,W.style.display="block";return}W.innerHTML=De.map(Ie=>{const je=s.some(Xe=>String(Xe.personnelId)===String(Ie._id)),Ze=(Ie.name||"U").charAt(0).toUpperCase();return`
          <div class="co-owner-result-item ${je?"already-added":""}" data-id="${Ie._id}">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <span style="width:26px;height:26px;border-radius:50%;background:rgba(0,112,243,0.12);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;">
                ${Ze}
              </span>
              <div style="min-width:0;flex:1;">
                <div style="font-weight:600;font-size:12.5px;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  ${u(Ie.name)}
                </div>
                <div style="font-size:11px;color:var(--text-3);">
                  ${u(Ie.department||Ie.role||"Member")}
                </div>
              </div>
            </div>
            <div style="flex-shrink:0;">
              ${je?`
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
        `}).join(""),W.querySelectorAll(".co-owner-result-item:not(.already-added)").forEach(Ie=>{Ie.onclick=je=>{je.stopPropagation();const Ze=Ie.dataset.id,Xe=re.find(et=>String(et._id)===String(Ze));Xe&&oe(Xe)}}),W.style.display="block"};ye(),c&&(c.onfocus=()=>{ke(c.value)},c.oninput=P=>{const Q=P.target.value;G&&(G.style.display=Q?"block":"none"),ke(Q)},c.onkeydown=P=>{if(P.key==="Escape")W&&(W.style.display="none");else if(P.key==="Enter"){P.preventDefault();const Q=Array.isArray(l.personnelList)?l.personnelList:[],re=(c.value||"").toLowerCase().trim(),De=Q.find(Ie=>s.some(Ze=>String(Ze.personnelId)===String(Ie._id))?!1:re?(Ie.name||"").toLowerCase().includes(re)||(Ie.department||"").toLowerCase().includes(re):!0);De&&oe(De)}}),G&&(G.onclick=P=>{P.stopPropagation(),c&&(c.value="",c.focus()),G.style.display="none",ke("")});const Z=P=>{const Q=N.querySelector(".co-owner-search-box-wrap");Q&&!Q.contains(P.target)&&W&&(W.style.display="none")};N.addEventListener("click",Z),h&&(h.onchange=()=>{const P=h.value;if(!P)return;const Q=l.personnelList.find(re=>String(re._id)===String(P));Q&&oe(Q),h.value=""}),Ba("task-attachments-uploader",{existing:Array.isArray(i?.attachments)?i.attachments:[]});const de=async P=>{const Q=P.clipboardData?.items;if(!Q||!Q.length)return;const re=[];for(let De=0;De<Q.length;De++)if(Q[De].type&&Q[De].type.startsWith("image/")){const Ie=Q[De].getAsFile();if(Ie){const je=Ie.type.split("/")[1]||"png",Xe=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),et=new File([Ie],`screenshot-${Xe}.${je}`,{type:Ie.type});re.push(et)}}if(re.length>0){P.preventDefault(),A(`Pasting ${re.length} screenshot(s)... 📸`);for(const De of re)try{const Ie=await Ra(De);if(Ie){const je=ka("task-attachments-uploader");Na("task-attachments-uploader",[...je,Ie]),A("Screenshot attached successfully! 📸")}}catch(Ie){A("Failed to paste screenshot: "+(Ie.message||"Error"),!0)}}};N.addEventListener("paste",de),y.onsubmit=async P=>{P.preventDefault();const Q=N.querySelector("#taskTitle").value.trim(),re=N.querySelector("#taskDesc").value.trim(),De=N.querySelector("#taskDate").value||I,je=N.querySelector("#taskCompletionDate")?.value?.trim()||De||l.selectedDate,Ze=N.querySelector("#taskPriority").value,Xe=N.querySelector("#taskStatus").value,et=(N.querySelector("#taskClientName")?.value||N.querySelector("#taskCategory")?.value||"").trim(),ie=et||"",me=ka("task-attachments-uploader");if(!Q){A("Task title is required",!0);return}if(!w&&!p&&(je<S||De<S)){A("Cannot add tasks on previous dates. New tasks can only be scheduled for today or future dates.",!0);return}const Re={title:Q,description:re,assignedDate:De,assignedDateStr:De,dateStr:je,completionDate:je,completionDateStr:je,dueDate:je,startTime:"",dueTime:"",priority:Ze,status:Xe,category:ie,clientName:et,attachments:me,coOwners:s};if(m){const ge=N.querySelector("#taskAssignee")?.value;ge==="all"?(Re.assignAll=!0,Re.personnelId="all"):!ge||ge==="me"||ge==="myself"||ge==="self"?Re.personnelId=null:ge&&(Re.personnelId=ge)}else Re.personnelId=null;const xe=N.querySelector("#btnSaveTask");xe.disabled=!0,xe.textContent="Saving...";try{if(w){const ge=await oa(`/tasks/${i._id}`,Re),we=l.tasks.findIndex(He=>He._id===i._id);we!==-1&&(l.tasks[we]=ge),A("Task updated successfully! ✍️")}else{const ge=await Ae("/tasks",Re);Array.isArray(ge.tasks)?ge.tasks.forEach(we=>l.tasks.unshift(we)):l.tasks.unshift(ge),A("Task created successfully! ✨")}q(),ne()}catch(ge){A(ge.message,!0),xe.disabled=!1,xe.textContent=w?"Save Changes":"Create Task"}}}async function Ce(){let i=[],f="all",w="";const I=Ht(`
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
    `),j=I.querySelector("#btnRecentModalClose");j&&(j.onclick=()=>I.remove());const N=I.querySelector("#recentTasksListContainer"),y=I.querySelector("#recentTaskSearch");try{const R=await Je("/tasks/recent");i=Array.isArray(R)?R:l.tasks||[]}catch(R){console.warn("Fallback to local state tasks for recent:",R),i=[...l.tasks||[]].sort((b,q)=>new Date(q.updatedAt||q.createdAt||0)-new Date(b.updatedAt||b.createdAt||0))}const M=()=>{if(!N)return;let R=[...i];if(f==="completed"?(R=R.filter(b=>b.status==="Completed"||b.completedAt),R.sort((b,q)=>new Date(q.completedAt||q.updatedAt||0)-new Date(b.completedAt||b.updatedAt||0))):f==="changed"?(R=R.filter(b=>b.rescheduledFrom||b.dateChangeCount&&b.dateChangeCount>0||b.updatedAt&&b.createdAt&&new Date(b.updatedAt).getTime()-new Date(b.createdAt).getTime()>1e4),R.sort((b,q)=>new Date(q.updatedAt||0)-new Date(b.updatedAt||0))):f==="added"&&R.sort((b,q)=>new Date(q.createdAt||0)-new Date(b.createdAt||0)),w){const b=w.toLowerCase();R=R.filter(q=>q.title&&q.title.toLowerCase().includes(b)||q.description&&q.description.toLowerCase().includes(b)||q.clientName&&q.clientName.toLowerCase().includes(b)||q.personnelId?.name&&q.personnelId.name.toLowerCase().includes(b)||q.createdBy?.name&&q.createdBy.name.toLowerCase().includes(b))}if(!R.length){N.innerHTML=`
          <div style="text-align:center;padding:48px 20px;color:var(--text-4);">
            <div style="font-size:32px;margin-bottom:8px;">🔍</div>
            <div style="font-size:14px;font-weight:600;color:var(--text-2);">No matching recent tasks found</div>
            <div style="font-size:12px;margin-top:4px;">Try selecting another filter or adjusting your search term.</div>
          </div>
        `;return}N.innerHTML=R.map(b=>{const q=b.status==="Completed",C=Ye(b.assignedDateStr||b.assignedDate||(b.createdAt?new Date(b.createdAt).toISOString().slice(0,10):"")),o=Ye(b.completionDateStr||b.completionDate||b.dueDate||""),n=b.updatedAt?new Date(b.updatedAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";b.createdAt&&new Date(b.createdAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});const e=b.createdBy?.name||(typeof b.createdBy=="string"?b.createdBy:""),s=b.personnelId?.name||b.userId?.name||"",g=Array.isArray(b.attachments)&&b.attachments.length>0;return`
          <div class="recent-task-row">
            <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
              <span class="status-dot" style="width:10px;height:10px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${q?"#10b981":b.status==="In Progress"?"#3b82f6":"#f59e0b"};box-shadow:0 0 6px ${q?"rgba(16,185,129,0.5)":b.status==="In Progress"?"rgba(59,130,246,0.5)":"rgba(245,158,11,0.5)"};"></span>
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <span style="font-size:13.5px;font-weight:700;color:var(--text-1);${q?"text-decoration:line-through;color:var(--text-3);":""}">${u(b.title)}</span>
                  <span class="ci360-badge priority-${(b.priority||"medium").toLowerCase()}" style="font-size:10px;padding:2px 6px;">${u(b.priority||"Medium")}</span>
                  <span class="ci360-badge" style="font-size:10px;padding:2px 6px;background:${q?"rgba(16,185,129,0.1)":"rgba(59,130,246,0.1)"};color:${q?"#10b981":"#3b82f6"};">${q?"Completed":u(b.status)||"Pending"}</span>
                  ${b.clientName?`<span class="ci360-badge" style="background:rgba(16,185,129,0.1);color:#10b981;font-size:10px;padding:2px 6px;">🏢 ${u(b.clientName)}</span>`:""}
                  ${g?`<span class="ci360-badge" style="background:rgba(59,130,246,0.12);color:#2563eb;font-size:10px;padding:2px 6px;">📎 ${b.attachments.length} file(s)</span>`:""}
                </div>

                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--text-3);">
                  ${b.rescheduledFrom?`
                    <span style="color:#d97706;font-weight:600;">🔄 Rescheduled: ${Ye(b.rescheduledFrom)} ➔ ${o}</span>
                  `:`
                    <span>📅 Due: ${o||C}</span>
                  `}
                  ${e?`<span>✍️ By: <strong>${u(e)}</strong></span>`:""}
                  ${s?`<span>👤 Assigned: <strong>${u(s)}</strong></span>`:""}
                  ${n?`<span style="color:var(--text-4);">🕒 Updated ${n}</span>`:""}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <button type="button" class="btn secondary small btn-open-recent-task" data-id="${b._id}" style="padding:5px 12px;font-size:11.5px;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                <span>✏️ Edit</span>
              </button>
            </div>
          </div>
        `}).join(""),N.querySelectorAll(".btn-open-recent-task").forEach(b=>{b.onclick=()=>{const q=b.dataset.id,C=i.find(o=>String(o._id)===String(q))||l.tasks.find(o=>String(o._id)===String(q));C&&(I.remove(),Ve(C))}})};M(),I.querySelectorAll(".recent-tab-btn").forEach(R=>{R.onclick=()=>{I.querySelectorAll(".recent-tab-btn").forEach(b=>b.classList.remove("active")),R.classList.add("active"),f=R.dataset.tab,M()}}),y&&(y.oninput=R=>{w=R.target.value.trim(),M()})}function $t(){let i=[];const f=`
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
              <input type="date" id="importTargetDate" class="input" value="${!p&&l.selectedDate<tt()?tt():l.selectedDate}" ${p?"":`min="${tt()}"`}>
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
    `,w=Ht(f),S=()=>w.remove();w.querySelector("#btnImportClose").onclick=S,w.querySelector("#btnCancelImport").onclick=S;const I=w.querySelector("#importTextarea"),j=w.querySelector("#importFileInput"),N=w.querySelector("#importDropzone"),y=w.querySelector("#previewListArea"),M=w.querySelector("#previewCountLabel"),R=w.querySelector("#btnConfirmImport"),b=w.querySelector("#importFileInfo");function q(o){if(!o)return[];const n=o.split(/\r?\n/),e=[];for(let s of n)s=s.trim(),s&&(s=s.replace(/^-\s*\[\s*[xX ]?\s*\]\s*/,""),s=s.replace(/^[-*•]\s+/,""),s=s.replace(/^\d+[\.\)]\s+/,""),s=s.trim(),s&&e.push(s));return e}function C(){const o=I.value,n=q(o),e=w.querySelector("#importTargetDate").value,s=U(e),g=new Set(s.map(h=>(h.title||"").trim().toLowerCase()));i=[];for(const h of n){const c=g.has(h.toLowerCase());i.push({title:h,isDuplicate:c})}if(M.textContent=`Preview (${i.length} ${i.length===1?"task":"tasks"} found)`,R.disabled=i.length===0,R.textContent=`Import ${i.length} ${i.length===1?"Task":"Tasks"}`,i.length===0){y.innerHTML='<div style="padding:16px;text-align:center;color:var(--text-4);font-size:12px">No tasks found. Paste text above to preview.</div>';return}y.innerHTML=i.map((h,c)=>`
        <div class="preview-item ${h.isDuplicate?"is-duplicate":""}">
          <span class="preview-index">${c+1}.</span>
          <span class="preview-title">${u(h.title)}</span>
          ${h.isDuplicate?'<span class="badge overdue-badge" style="font-size:10px">Already on this date</span>':""}
        </div>
      `).join("")}I.oninput=C,N.onclick=()=>j.click(),j.onchange=o=>{const n=o.target.files[0];if(!n)return;b.textContent=`File selected: ${n.name} (${Math.round(n.size/1024)} KB)`;const e=new FileReader;e.onload=s=>{I.value=s.target.result,C()},e.readAsText(n)},N.ondragover=o=>{o.preventDefault(),N.classList.add("dragover")},N.ondragleave=()=>N.classList.remove("dragover"),N.ondrop=o=>{o.preventDefault(),N.classList.remove("dragover");const n=o.dataTransfer.files[0];if(n&&(n.type==="text/plain"||n.name.endsWith(".txt"))){b.textContent=`File dropped: ${n.name}`;const e=new FileReader;e.onload=s=>{I.value=s.target.result,C()},e.readAsText(n)}else A("Please drop a valid .txt plain-text file",!0)},R.onclick=async()=>{if(i.length===0)return;R.disabled=!0,R.textContent="Importing...";const o=w.querySelector("#importTargetDate").value;if(!p&&o<tt()){A("Cannot import tasks for previous dates. Target date must be today or later.",!0),R.disabled=!1,R.textContent=`Import ${i.length} ${i.length===1?"Task":"Tasks"}`;return}const n=w.querySelector("#importPriority").value,e=w.querySelector("#importCategory").value.trim()||"General",s={date:o,tasks:i.map(g=>({title:g.title,priority:n,category:e,status:"Pending"}))};m&&l.selectedPersonnelId!=="all"&&(s.personnelId=l.selectedPersonnelId);try{const g=await Ae("/tasks/bulk-import",s);Array.isArray(g.tasks)&&g.tasks.forEach(h=>l.tasks.unshift(h)),A(`Imported ${g.importedCount} tasks successfully! (${g.skippedCount} skipped duplicates)`),S(),l.selectedDate=o,ne()}catch(g){A(g.message,!0),R.disabled=!1,R.textContent="Retry Import"}}}async function Le(){const i=U(l.selectedDate),f=X(i,tt()),w=Mt(l.selectedDate),S=2,I=800,j=160,N=90,y=74,M=70,R=Math.max(120,i.length*y),b=j+N+R+M,q=document.createElement("canvas");q.width=I*S,q.height=b*S;const C=q.getContext("2d");C.scale(S,S);const o=document.documentElement.getAttribute("data-theme")==="dark",n=o?"#020713":"#F0F6FF",e=o?"#081226":"#FFFFFF",s=o?"rgba(56, 189, 248, 0.16)":"#E2E8F0",g=o?"#F8FAFC":"#0F172A",h=o?"#8EA4C8":"#475569",c="#0070F3",G="#10B981",W="#F59E0B";C.fillStyle=n,C.fillRect(0,0,I,b),C.fillStyle=e,ht(C,24,20,I-48,j-30,16),C.fill(),C.strokeStyle=s,C.lineWidth=1,C.stroke(),C.fillStyle=c,C.font="bold 12px Inter, sans-serif",C.fillText("CI360 INTELLIGENCE SUITE · DAILY PLANNER",44,52),C.fillStyle=g,C.font='bold 22px "Plus Jakarta Sans", Inter, sans-serif',C.fillText(w,44,86),C.fillStyle=h,C.font="13px Inter, sans-serif",C.fillText(`Planned focus list · ${f.completed} of ${f.total} tasks completed (${f.percent}%)`,44,114);const L=j+6;C.fillStyle=e,ht(C,24,L,I-48,N-16,12),C.fill(),C.stroke();const _=[{label:"TOTAL TASKS",val:String(f.total),color:g},{label:"COMPLETED",val:String(f.completed),color:G},{label:"IN PROGRESS",val:String(f.inProgress),color:W},{label:"PENDING",val:String(f.pending),color:h},{label:"PROGRESS",val:`${f.percent}%`,color:c}],oe=(I-48)/_.length;_.forEach((Z,de)=>{const P=24+de*oe+20;C.fillStyle=Z.color,C.font="bold 20px Inter, sans-serif",C.fillText(Z.val,P,L+36),C.fillStyle=h,C.font="10px Inter, sans-serif",C.fillText(Z.label,P,L+54)});const ye=L+N;C.fillStyle=e,ht(C,24,ye,I-48,R+10,16),C.fill(),C.stroke(),i.length===0?(C.fillStyle=h,C.font="14px Inter, sans-serif",C.textAlign="center",C.fillText("No scheduled tasks recorded for this date.",I/2,ye+60),C.textAlign="left"):i.forEach((Z,de)=>{const P=ye+16+de*y,Q=Z.status==="Completed";C.beginPath(),C.arc(48,P+14,10,0,Math.PI*2),Q?(C.fillStyle=G,C.fill(),C.strokeStyle="#FFFFFF",C.lineWidth=2,C.beginPath(),C.moveTo(44,P+14),C.lineTo(47,P+17),C.lineTo(52,P+11),C.stroke()):(C.strokeStyle=s,C.lineWidth=2,C.stroke()),C.fillStyle=Q?h:g,C.font=`${Q?"normal":"500"} 14px Inter, sans-serif`;const re=Z.title.length>55?Z.title.slice(0,52)+"...":Z.title;if(C.fillText(re,70,P+18),Q){const me=C.measureText(re);C.strokeStyle=h,C.lineWidth=1.2,C.beginPath(),C.moveTo(70,P+14),C.lineTo(70+me.width,P+14),C.stroke()}const De=Z.priority||"Medium";let Ie="#E2E8F0",je="#334155";De==="Urgent"?(Ie="#FEE2E2",je="#DC2626"):De==="High"?(Ie="#FEF3C7",je="#D97706"):De==="Low"&&(Ie="#ECFDF5",je="#059669"),C.fillStyle=Ie,ht(C,I-150,P+4,60,20,10),C.fill(),C.fillStyle=je,C.font="bold 10px Inter, sans-serif",C.fillText(De,I-138,P+18);const Ze=kt(Z,"Member"),Xe=Z.completionDateStr||Z.dateStr||"",et=[];Ze&&et.push(`✍️ Added by: ${Ze}`),Xe&&et.push(`📅 Due: ${Ye(Xe)}`),Z.dueTime&&et.push(`🕒 ${Z.dueTime}`),Z.category&&Z.category!=="General"&&et.push(`#${Z.category}`);const ie=et.join("   ·   ");C.fillStyle=h,C.font="11px Inter, sans-serif",C.fillText(ie,70,P+36),de<i.length-1&&(C.strokeStyle=s,C.lineWidth=.6,C.beginPath(),C.moveTo(40,P+54),C.lineTo(I-40,P+54),C.stroke())});const ke=b-35;C.fillStyle=h,C.font="11px Inter, sans-serif",C.fillText(`Generated by CI360 Productivity Suite · Dayfolio Native Module · ${new Date().toLocaleDateString()}`,44,ke);try{const Z=q.toDataURL("image/png"),de=document.createElement("a");de.href=Z,de.download=`ci360-daily-planner-${l.selectedDate}.png`,document.body.appendChild(de),de.click(),de.remove(),A("Daily Planner image exported! 🖼️")}catch(Z){A("Failed to export image: "+Z.message,!0)}}function ht(i,f,w,S,I,j){i.beginPath(),i.moveTo(f+j,w),i.lineTo(f+S-j,w),i.quadraticCurveTo(f+S,w,f+S,w+j),i.lineTo(f+S,w+I-j),i.quadraticCurveTo(f+S,w+I,f+S-j,w+I),i.lineTo(f+j,w+I),i.quadraticCurveTo(f,w+I,f,w+I-j),i.lineTo(f,w+j),i.quadraticCurveTo(f,w,f+j,w),i.closePath()}function xt(i={}){const f=Kt(l.selectedDate,D.weekStartsOn),w=Mt(f[0]),S=Mt(f[6]),I=tt();let j=l.tasks.filter(e=>{if(e.isDeleted===!0)return!1;const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):""),g=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):"")||s;return i.scope==="today"?s===I||g===I:i.scope==="all"?!0:e.status==="In Progress"&&g&&s?f.some(h=>h>=g&&h<=s):f.includes(s)||f.includes(g)});i.personnelId&&i.personnelId!=="all"&&(j=j.filter(e=>{const s=String(e.personnelId?._id||e.personnelId||""),g=Array.isArray(e.coOwners)&&e.coOwners.some(h=>String(h.personnelId?._id||h.personnelId||h.userId?._id||h.userId||"")===String(i.personnelId));return s===String(i.personnelId)||g})),i.status&&i.status!=="all"&&(j=j.filter(e=>e.status===i.status));const N=j.length,y=j.filter(e=>e.status==="Completed").length,M=j.filter(e=>e.status==="In Progress").length,R=N>0?Math.round(y/N*100):0,b=window.open("","_blank");if(!b){A("Pop-up blocked. Please allow pop-ups to print the PDF report.",!0);return}const q=i.title||(i.isAdminReport?"CI360 Admin Detailed Executive Report":"Weekly Productivity Report"),C=i.scope==="today"?`Date: ${Mt(I)}`:i.scope==="all"?"All Active & Historical Tasks":`${w} – ${S}`;let o="";if(i.personnelId&&i.personnelId!=="all"){const e=l.personnelList.find(s=>String(s._id)===String(i.personnelId));e&&(o=`👤 Employee: ${e.name} (${e.department||e.role||"Member"})`)}const n=`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${u(q)} — ${C}</title>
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
            <h1>${u(q)}</h1>
            <div class="period">
              ${C}
              ${o?`<span class="filter-tag" style="background:#dbeafe;color:#1e40af;font-weight:700;">${u(o)}</span>`:""}
              ${i.filterSummary?`<span class="filter-tag">${u(i.filterSummary)}</span>`:""}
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
            <div class="kpi-num" style="color:#10b981">${y}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">In Progress</div>
            <div class="kpi-num" style="color:#f59e0b">${M}</div>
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
            ${j.length===0?`
              <tr><td colspan="7" style="text-align:center;padding:30px;color:#94a3b8;font-weight:600">No scheduled tasks match the selected criteria.</td></tr>
            `:j.map(e=>{const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):"—"),g=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):""),h=e.status==="In Progress"&&g&&s&&g!==s?`${Ye(g)} ➔ ${Ye(s)}`:Ye(s),c=e.jobId?.preferredPersonName||e.jobId?.assignments&&e.jobId.assignments[0]?.personId?.name||e.personnelId?.name||e.userId?.name||e.createdByName||"—",G=e.clientId?.name||e.jobId?.clientId?.name||e.clientId?.company||""||"—",W=e.description?u(e.description):'<span style="color:#cbd5e1">—</span>',L=Array.isArray(e.coOwners)&&e.coOwners.length>0?e.coOwners.map(ke=>ke.name).filter(Boolean).join(", "):"",_=(e.priority||"medium").toLowerCase(),oe=_==="urgent"?"badge-urgent":_==="high"?"badge-high":_==="low"?"badge-low":"badge-med",ye=(e.status||"pending").toLowerCase().replace(/\s+/g,"-");return`
                <tr>
                  <td><strong>${h}</strong></td>
                  <td><span class="client-tag">${u(G)}</span></td>
                  <td>
                    <span class="owner-tag">${u(c)}</span>
                    ${L?`<span class="co-owner-sub">👥 Co: ${u(L)}</span>`:""}
                  </td>
                  <td><strong>${u(e.title)}</strong></td>
                  <td><div class="desc-text">${W}</div></td>
                  <td><span class="badge ${oe}">${u(e.priority||"Medium")}</span></td>
                  <td><span class="status-tag status-${ye}">${u(e.status||"Pending")}</span></td>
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
    `;b.document.write(n),b.document.close(),A("Report generated for printing & PDF download! 📄")}function Ct(){const i=tt(),f=Kt(l.selectedDate,D.weekStartsOn),w=Ye(f[0]),S=Ye(f[6]),I=`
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
              <option value="week" selected>Current Week (${w} – ${S})</option>
              <option value="today">Today Only (${Ye(i)})</option>
              <option value="all">All Available Tasks</option>
            </select>
          </div>

          <!-- Employee Filter -->
          <div class="form-group">
            <label for="admRepPersonnel">Filter by Employee / Person</label>
            <select id="admRepPersonnel" class="input">
              <option value="all" ${!l.reportPersonnelId||l.reportPersonnelId==="all"?"selected":""}>👥 All Team Members</option>
              ${l.personnelList.map(s=>`
                <option value="${s._id}" ${String(s._id)===String(l.reportPersonnelId)?"selected":""}>👤 ${u(s.name)} (${u(s.department||s.role||"Member")})</option>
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
    `,j=Ht(I),N=j.querySelector("#btnAdminRepClose"),y=j.querySelector("#btnAdminRepCancel"),M=j.querySelector("#btnAdminRepPdf"),R=j.querySelector("#btnAdminRepCsv"),b=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(s=>s.remove()),j.remove()};N&&(N.onclick=b),y&&(y.onclick=b);const q=j.querySelector("#taskTitle"),C=j.querySelector("#taskDesc"),o=j.querySelector("#btnTaskTitleEmoji"),n=j.querySelector("#btnTaskDescEmoji");o&&q&&(o.onclick=s=>{s.preventDefault(),s.stopPropagation(),Ke(o,q)}),n&&C&&(n.onclick=s=>{s.preventDefault(),s.stopPropagation(),Ke(n,C)});const e=()=>{const s=j.querySelector("#admRepScope")?.value||"week",g=j.querySelector("#admRepPersonnel")?.value||"all",h=j.querySelector("#admRepStatus")?.value||"all";let c="";if(g!=="all"){const G=l.personnelList.find(W=>String(W._id)===String(g));G&&(c+=`Person: ${G.name} · `)}return h!=="all"&&(c+=`Status: ${h}`),{scope:s,personnelId:g,status:h,filterSummary:c.replace(/\s*·\s*$/,"")}};M&&(M.onclick=()=>{const s=e();b(),xt({...s,isAdminReport:!0,title:"CI360 Admin Detailed Executive Task Report"})}),R&&(R.onclick=()=>{const s=e();b(),v(s)})}function v(i={}){const f=Kt(l.selectedDate,D.weekStartsOn),w=tt();let S=l.tasks.filter(b=>{if(b.isDeleted===!0)return!1;const q=b.completionDateStr||b.dateStr||(b.dueDate?new Date(b.dueDate).toISOString().slice(0,10):""),C=b.assignedDateStr||(b.assignedDate?new Date(b.assignedDate).toISOString().slice(0,10):"")||q;return i.scope==="today"?q===w||C===w:i.scope==="all"?!0:b.status==="In Progress"&&C&&q?f.some(o=>o>=C&&o<=q):f.includes(q)||f.includes(C)});i.personnelId&&i.personnelId!=="all"&&(S=S.filter(b=>{const q=String(b.personnelId?._id||b.personnelId||""),C=Array.isArray(b.coOwners)&&b.coOwners.some(o=>String(o.personnelId?._id||o.personnelId||"")===String(i.personnelId));return q===String(i.personnelId)||C})),i.status&&i.status!=="all"&&(S=S.filter(b=>b.status===i.status));const I=["Date","Client Name","Job Owner","Primary Assignee","Co-Owners","Task Title","Description","Priority","Category","Status","Created By"],j=S.map(b=>{const q=b.completionDateStr||b.dateStr||(b.dueDate?new Date(b.dueDate).toISOString().slice(0,10):""),C=b.jobId?.preferredPersonName||b.jobId?.assignments&&b.jobId.assignments[0]?.personId?.name||b.personnelId?.name||b.userId?.name||b.createdByName||"",o=b.clientId?.name||b.jobId?.clientId?.name||b.clientId?.company||"",n=b.personnelId?.name||b.userId?.name||"",e=Array.isArray(b.coOwners)?b.coOwners.map(_=>_.name).filter(Boolean).join("; "):"",s=b.title||"",g=b.description||"",h=b.priority||"Medium",c=b.category||"General",G=b.status||"Pending",W=b.createdByName||b.createdBy?.name||"",L=_=>`"${String(_||"").replace(/"/g,'""').replace(/\r?\n/g," ")}"`;return[L(q),L(o),L(C),L(n),L(e),L(s),L(g),L(h),L(c),L(G),L(W)].join(",")}),N="\uFEFF"+[I.join(","),...j].join(`\r
`),y=new Blob([N],{type:"text/csv;charset=utf-8;"}),M=URL.createObjectURL(y),R=document.createElement("a");R.href=M,R.download=`ci360-admin-report-${w}.csv`,document.body.appendChild(R),R.click(),document.body.removeChild(R),URL.revokeObjectURL(M),A("Admin CSV report downloaded! 📊")}function T(){const f=Ht(`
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
    `),w=()=>f.remove();f.querySelector("#btnBackupClose").onclick=w;const S=f.querySelector("#btnDownloadBackupJson");S.onclick=async()=>{S.disabled=!0,S.textContent="Generating backup...";try{const R=await Je("/tasks/backup"),b=new Blob([JSON.stringify(R,null,2)],{type:"application/json"}),q=URL.createObjectURL(b),C=document.createElement("a");C.href=q,C.download=`ci360-planner-backup-${tt()}.json`,document.body.appendChild(C),C.click(),C.remove(),A("Planner backup downloaded successfully! 💾")}catch(R){A("Backup export failed: "+R.message,!0)}finally{S.disabled=!1,S.textContent="Download JSON Backup"}};const I=f.querySelector("#restoreFileInput"),j=f.querySelector("#restorePreviewArea"),N=f.querySelector("#restoreCountText"),y=f.querySelector("#btnExecuteRestore");let M=null;I.onchange=R=>{const b=R.target.files[0];if(!b)return;const q=new FileReader;q.onload=C=>{try{const o=JSON.parse(C.target.result),n=Array.isArray(o.tasks)?o.tasks:Array.isArray(o)?o:null;if(!n||n.length===0){A("Invalid backup file: No tasks found",!0);return}M=n,j.style.display="block",N.textContent=`Valid backup: ${n.length} tasks ready to restore.`,y.disabled=!1}catch(o){A("Error parsing JSON backup file: "+o.message,!0),j.style.display="none",y.disabled=!0}},q.readAsText(b)},y.onclick=async()=>{if(!M||M.length===0)return;y.disabled=!0,y.textContent="Restoring...";const R=f.querySelector('input[name="restoreMode"]:checked')?.value||"merge";try{const b=await Ae("/tasks/restore",{tasks:M,mode:R});A(`Restored ${b.restoredCount} tasks! (${b.skippedCount} skipped) ✨`),w(),await J()}catch(b){A("Restore failed: "+b.message,!0),y.disabled=!1,y.textContent="Retry Restore"}}}function ae(){const i=`
      <div class="ci360-planner-modal" style="max-width:520px">
        <div class="ci360-modal-header">
          <h3>Planner Preferences</h3>
          <button type="button" class="ci360-modal-close" id="btnSettingsClose">×</button>
        </div>

        <form id="settingsForm" class="ci360-modal-form">
          <div class="form-group">
            <label for="setDisplayName">Planner Display Title</label>
            <input type="text" id="setDisplayName" class="input" value="${u(D.displayName||"Daily Planner")}">
          </div>

          <div class="form-row">
            <div class="form-group flex-1">
              <label for="setWeekStart">Week Starts On</label>
              <select id="setWeekStart" class="input">
                <option value="1" ${D.weekStartsOn===1?"selected":""}>Monday</option>
                <option value="0" ${D.weekStartsOn===0?"selected":""}>Sunday</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="setTimezone">Timezone</label>
              <input type="text" id="setTimezone" class="input" value="${u(D.timezone||"Asia/Kolkata")}" readonly>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group flex-1">
              <label for="setDefaultPriority">Default Task Priority</label>
              <select id="setDefaultPriority" class="input">
                <option value="Low" ${D.defaultPriority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${D.defaultPriority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${D.defaultPriority==="High"?"selected":""}>High</option>
                <option value="Urgent" ${D.defaultPriority==="Urgent"?"selected":""}>Urgent</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="setDensity">Card Density</label>
              <select id="setDensity" class="input">
                <option value="comfortable" ${D.density==="comfortable"?"selected":""}>Comfortable</option>
                <option value="compact" ${D.density==="compact"?"selected":""}>Compact</option>
              </select>
            </div>
          </div>

          <div class="form-group" style="margin-top:8px">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
              <input type="checkbox" id="setSound" ${D.soundEnabled?"checked":""}>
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
    `,f=Ht(i),w=()=>f.remove();f.querySelector("#btnSettingsClose").onclick=w,f.querySelector("#btnCancelSettings").onclick=w;const S=f.querySelector("#btnPlannerTestNotif");S&&(S.onclick=async()=>{if("Notification"in window&&Notification.permission!=="granted"&&!await requestNotificationPermission()){Notification.permission==="denied"?alert(`Notifications are blocked by your browser.

In Brave or Chrome, click the lock or shield icon on the left of the address bar, set Notifications to "Allow", and reload.`):A("Please grant notification permission in your browser.",!0);return}localStorage.setItem("ci360_notif_enabled","true");const I=f.querySelector("#setNotifEnabled");I&&(I.checked=!0);const j=f.querySelector("#plannerNotifStatusLabel");j&&(j.textContent="🟢 Active on this laptop"),await triggerSystemNotification({title:"CI360 Planner Alert 🔔",message:"Laptop & browser notifications are active and ready!",id:"ci360-planner-test-"+Date.now()}),A("Test notification sent to your laptop/browser! 🔔")}),f.querySelector("#settingsForm").onsubmit=I=>{I.preventDefault(),D.displayName=f.querySelector("#setDisplayName").value.trim()||"Daily Planner",D.weekStartsOn=Number(f.querySelector("#setWeekStart").value),D.defaultPriority=f.querySelector("#setDefaultPriority").value,D.density=f.querySelector("#setDensity").value,D.soundEnabled=f.querySelector("#setSound").checked;const j=f.querySelector("#setNotifEnabled")?.checked;localStorage.setItem("ci360_notif_enabled",j?"true":"false"),j&&"Notification"in window&&Notification.permission==="default"&&requestNotificationPermission(),Ua(D),A("Planner preferences saved! ⚙️"),w(),ne()}}}function Wa(){if(document.getElementById("ci360-planner-styles"))return;const r=document.createElement("style");r.id="ci360-planner-styles",r.textContent=`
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
  `,document.head.appendChild(r)}function Ka(r){return r!==null?{comment:r,variations:[]}:{variations:[]}}function Va(r,a,t,d,k){const m={move:r,variations:k};return a&&(m.suffix=a),t&&(m.nag=t),d!==null&&(m.comment=d),m}function Ya(...r){const[a,...t]=r;let d=a;for(const k of t)k!==null&&(d.variations=[k,...k.variations],k.variations=[],d=k);return a}function Ja(r,a){if(a.marker&&a.marker.comment){let t=a.root;for(;;){const d=t.variations[0];if(!d){t.comment=a.marker.comment;break}t=d}}return{headers:r,root:a.root,result:(a.marker&&a.marker.result)??void 0}}function Qa(r,a){function t(){this.constructor=r}t.prototype=a.prototype,r.prototype=new t}function Gt(r,a,t,d){var k=Error.call(this,r);return Object.setPrototypeOf&&Object.setPrototypeOf(k,Gt.prototype),k.expected=a,k.found=t,k.location=d,k.name="SyntaxError",k}Qa(Gt,Error);function pa(r,a,t){return t=t||" ",r.length>a?r:(a-=r.length,t+=t.repeat(a),r+t.slice(0,a))}Gt.prototype.format=function(r){var a="Error: "+this.message;if(this.location){var t=null,d;for(d=0;d<r.length;d++)if(r[d].source===this.location.source){t=r[d].text.split(/\r\n|\n|\r/g);break}var k=this.location.start,m=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(k):k,p=this.location.source+":"+m.line+":"+m.column;if(t){var D=this.location.end,l=pa("",m.line.toString().length," "),J=t[k.line-1],B=k.line===D.line?D.column:J.length+1,U=B-k.column||1;a+=`
 --> `+p+`
`+l+` |
`+m.line+" | "+J+`
`+l+" | "+pa("",k.column-1," ")+pa("",U,"^")}else a+=`
 at `+p}return a};Gt.buildMessage=function(r,a){var t={literal:function(J){return'"'+k(J.text)+'"'},class:function(J){var B=J.parts.map(function(U){return Array.isArray(U)?m(U[0])+"-"+m(U[1]):m(U)});return"["+(J.inverted?"^":"")+B.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(J){return J.description}};function d(J){return J.charCodeAt(0).toString(16).toUpperCase()}function k(J){return J.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(B){return"\\x0"+d(B)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(B){return"\\x"+d(B)})}function m(J){return J.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(B){return"\\x0"+d(B)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(B){return"\\x"+d(B)})}function p(J){return t[J.type](J)}function D(J){var B=J.map(p),U,V;if(B.sort(),B.length>0){for(U=1,V=1;U<B.length;U++)B[U-1]!==B[U]&&(B[V]=B[U],V++);B.length=V}switch(B.length){case 1:return B[0];case 2:return B[0]+" or "+B[1];default:return B.slice(0,-1).join(", ")+", or "+B[B.length-1]}}function l(J){return J?'"'+k(J)+'"':"end of input"}return"Expected "+D(r)+" but "+l(a)+" found."};function Xa(r,a){a=a!==void 0?a:{};var t={},d=a.grammarSource,k={pgn:ct},m=ct,p="[",D='"',l="]",J=".",B="O-O-O",U="O-O",V="0-0-0",X="0-0",ne="$",qe="{",st="}",ft=";",kt="(",zt=")",wt="1-0",Qe="0-1",St="1/2-1/2",Lt="*",lt=/^[a-zA-Z]/,Dt=/^[^"]/,Ke=/^[0-9]/,Ve=/^[.]/,Ce=/^[a-zA-Z1-8\-=]/,$t=/^[+#]/,Le=/^[!?]/,ht=/^[^}]/,xt=/^[^\r\n]/,Ct=/^[ \t\r\n]/,v=ze("tag pair"),T=pe("[",!1),ae=pe('"',!1),i=pe("]",!1),f=ze("tag name"),w=_e([["a","z"],["A","Z"]],!1,!1),S=ze("tag value"),I=_e(['"'],!0,!1),j=ze("move number"),N=_e([["0","9"]],!1,!1),y=pe(".",!1),M=_e(["."],!1,!1),R=ze("standard algebraic notation"),b=pe("O-O-O",!1),q=pe("O-O",!1),C=pe("0-0-0",!1),o=pe("0-0",!1),n=_e([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),e=_e(["+","#"],!1,!1),s=ze("suffix annotation"),g=_e(["!","?"],!1,!1),h=ze("NAG"),c=pe("$",!1),G=ze("brace comment"),W=pe("{",!1),L=_e(["}"],!0,!1),_=pe("}",!1),oe=ze("rest of line comment"),ye=pe(";",!1),ke=_e(["\r",`
`],!0,!1),Z=ze("variation"),de=pe("(",!1),P=pe(")",!1),Q=ze("game termination marker"),re=pe("1-0",!1),De=pe("0-1",!1),Ie=pe("1/2-1/2",!1),je=pe("*",!1),Ze=ze("whitespace"),Xe=_e([" ","	","\r",`
`],!1,!1),et=function($,z){return Ja($,z)},ie=function($){return Object.fromEntries($)},me=function($,z){return[$,z]},Re=function($,z){return{root:$,marker:z}},xe=function($,z){return Ya(Ka($),...z.flat())},ge=function($,z,F,se,ce){return Va($,z,F,se,ce)},we=function($){return $},He=function($){return $.replace(/[\r\n]+/g," ")},Ue=function($){return $.trim()},O=function($){return $},K=function($,z){return{result:$,comment:z}},x=a.peg$currPos|0,ee=[{line:1,column:1}],te=x,Ge=a.peg$maxFailExpected||[],E=a.peg$silentFails|0,Se;if(a.startRule){if(!(a.startRule in k))throw new Error(`Can't start parsing from rule "`+a.startRule+'".');m=k[a.startRule]}function pe($,z){return{type:"literal",text:$,ignoreCase:z}}function _e($,z,F){return{type:"class",parts:$,inverted:z,ignoreCase:F}}function ve(){return{type:"end"}}function ze($){return{type:"other",description:$}}function Me($){var z=ee[$],F;if(z)return z;if($>=ee.length)F=ee.length-1;else for(F=$;!ee[--F];);for(z=ee[F],z={line:z.line,column:z.column};F<$;)r.charCodeAt(F)===10?(z.line++,z.column=1):z.column++,F++;return ee[$]=z,z}function Ee($,z,F){var se=Me($),ce=Me(z),Ne={source:d,start:{offset:$,line:se.line,column:se.column},end:{offset:z,line:ce.line,column:ce.column}};return Ne}function Y($){x<te||(x>te&&(te=x,Ge=[]),Ge.push($))}function it($,z,F){return new Gt(Gt.buildMessage($,z),$,z,F)}function ct(){var $,z,F;return $=x,z=le(),F=Pe(),$=et(z,F),$}function le(){var $,z,F;for($=x,z=[],F=fe();F!==t;)z.push(F),F=fe();return F=ot(),$=ie(z),$}function fe(){var $,z,F,se,ce,Ne,At;return E++,$=x,ot(),r.charCodeAt(x)===91?(z=p,x++):(z=t,E===0&&Y(T)),z!==t?(ot(),F=ue(),F!==t?(ot(),r.charCodeAt(x)===34?(se=D,x++):(se=t,E===0&&Y(ae)),se!==t?(ce=Te(),r.charCodeAt(x)===34?(Ne=D,x++):(Ne=t,E===0&&Y(ae)),Ne!==t?(ot(),r.charCodeAt(x)===93?(At=l,x++):(At=t,E===0&&Y(i)),At!==t?$=me(F,ce):(x=$,$=t)):(x=$,$=t)):(x=$,$=t)):(x=$,$=t)):(x=$,$=t),E--,$===t&&E===0&&Y(v),$}function ue(){var $,z,F;if(E++,$=x,z=[],F=r.charAt(x),lt.test(F)?x++:(F=t,E===0&&Y(w)),F!==t)for(;F!==t;)z.push(F),F=r.charAt(x),lt.test(F)?x++:(F=t,E===0&&Y(w));else z=t;return z!==t?$=r.substring($,x):$=z,E--,$===t&&(z=t,E===0&&Y(f)),$}function Te(){var $,z,F;for(E++,$=x,z=[],F=r.charAt(x),Dt.test(F)?x++:(F=t,E===0&&Y(I));F!==t;)z.push(F),F=r.charAt(x),Dt.test(F)?x++:(F=t,E===0&&Y(I));return $=r.substring($,x),E--,z=t,E===0&&Y(S),$}function Pe(){var $,z,F;return $=x,z=Fe(),ot(),F=da(),F===t&&(F=null),ot(),$=Re(z,F),$}function Fe(){var $,z,F,se;for($=x,z=_t(),z===t&&(z=null),F=[],se=We();se!==t;)F.push(se),se=We();return $=xe(z,F),$}function We(){var $,z,F,se,ce,Ne,At,H;if($=x,ot(),Oe(),ot(),z=pt(),z!==t){for(F=Nt(),F===t&&(F=null),se=[],ce=Ot();ce!==t;)se.push(ce),ce=Ot();for(ce=ot(),Ne=_t(),Ne===t&&(Ne=null),At=[],H=ea();H!==t;)At.push(H),H=ea();$=ge(z,F,se,Ne,At)}else x=$,$=t;return $}function Oe(){var $,z,F,se,ce,Ne;for(E++,$=x,z=[],F=r.charAt(x),Ke.test(F)?x++:(F=t,E===0&&Y(N));F!==t;)z.push(F),F=r.charAt(x),Ke.test(F)?x++:(F=t,E===0&&Y(N));if(r.charCodeAt(x)===46?(F=J,x++):(F=t,E===0&&Y(y)),F!==t){for(se=ot(),ce=[],Ne=r.charAt(x),Ve.test(Ne)?x++:(Ne=t,E===0&&Y(M));Ne!==t;)ce.push(Ne),Ne=r.charAt(x),Ve.test(Ne)?x++:(Ne=t,E===0&&Y(M));z=[z,F,se,ce],$=z}else x=$,$=t;return E--,$===t&&(z=t,E===0&&Y(j)),$}function pt(){var $,z,F,se,ce,Ne;if(E++,$=x,z=x,r.substr(x,5)===B?(F=B,x+=5):(F=t,E===0&&Y(b)),F===t&&(r.substr(x,3)===U?(F=U,x+=3):(F=t,E===0&&Y(q)),F===t&&(r.substr(x,5)===V?(F=V,x+=5):(F=t,E===0&&Y(C)),F===t&&(r.substr(x,3)===X?(F=X,x+=3):(F=t,E===0&&Y(o)),F===t))))if(F=x,se=r.charAt(x),lt.test(se)?x++:(se=t,E===0&&Y(w)),se!==t){if(ce=[],Ne=r.charAt(x),Ce.test(Ne)?x++:(Ne=t,E===0&&Y(n)),Ne!==t)for(;Ne!==t;)ce.push(Ne),Ne=r.charAt(x),Ce.test(Ne)?x++:(Ne=t,E===0&&Y(n));else ce=t;ce!==t?(se=[se,ce],F=se):(x=F,F=t)}else x=F,F=t;return F!==t?(se=r.charAt(x),$t.test(se)?x++:(se=t,E===0&&Y(e)),se===t&&(se=null),F=[F,se],z=F):(x=z,z=t),z!==t?$=r.substring($,x):$=z,E--,$===t&&(z=t,E===0&&Y(R)),$}function Nt(){var $,z,F;for(E++,$=x,z=[],F=r.charAt(x),Le.test(F)?x++:(F=t,E===0&&Y(g));F!==t;)z.push(F),z.length>=2?F=t:(F=r.charAt(x),Le.test(F)?x++:(F=t,E===0&&Y(g)));return z.length<1?(x=$,$=t):$=z,E--,$===t&&(z=t,E===0&&Y(s)),$}function Ot(){var $,z,F,se,ce;if(E++,$=x,ot(),r.charCodeAt(x)===36?(z=ne,x++):(z=t,E===0&&Y(c)),z!==t){if(F=x,se=[],ce=r.charAt(x),Ke.test(ce)?x++:(ce=t,E===0&&Y(N)),ce!==t)for(;ce!==t;)se.push(ce),ce=r.charAt(x),Ke.test(ce)?x++:(ce=t,E===0&&Y(N));else se=t;se!==t?F=r.substring(F,x):F=se,F!==t?$=we(F):(x=$,$=t)}else x=$,$=t;return E--,$===t&&E===0&&Y(h),$}function _t(){var $;return $=Xt(),$===t&&($=Zt()),$}function Xt(){var $,z,F,se,ce;if(E++,$=x,r.charCodeAt(x)===123?(z=qe,x++):(z=t,E===0&&Y(W)),z!==t){for(F=x,se=[],ce=r.charAt(x),ht.test(ce)?x++:(ce=t,E===0&&Y(L));ce!==t;)se.push(ce),ce=r.charAt(x),ht.test(ce)?x++:(ce=t,E===0&&Y(L));F=r.substring(F,x),r.charCodeAt(x)===125?(se=st,x++):(se=t,E===0&&Y(_)),se!==t?$=He(F):(x=$,$=t)}else x=$,$=t;return E--,$===t&&(z=t,E===0&&Y(G)),$}function Zt(){var $,z,F,se,ce;if(E++,$=x,r.charCodeAt(x)===59?(z=ft,x++):(z=t,E===0&&Y(ye)),z!==t){for(F=x,se=[],ce=r.charAt(x),xt.test(ce)?x++:(ce=t,E===0&&Y(ke));ce!==t;)se.push(ce),ce=r.charAt(x),xt.test(ce)?x++:(ce=t,E===0&&Y(ke));F=r.substring(F,x),$=Ue(F)}else x=$,$=t;return E--,$===t&&(z=t,E===0&&Y(oe)),$}function ea(){var $,z,F,se;return E++,$=x,ot(),r.charCodeAt(x)===40?(z=kt,x++):(z=t,E===0&&Y(de)),z!==t?(F=Fe(),F!==t?(ot(),r.charCodeAt(x)===41?(se=zt,x++):(se=t,E===0&&Y(P)),se!==t?$=O(F):(x=$,$=t)):(x=$,$=t)):(x=$,$=t),E--,$===t&&E===0&&Y(Z),$}function da(){var $,z,F;return E++,$=x,r.substr(x,3)===wt?(z=wt,x+=3):(z=t,E===0&&Y(re)),z===t&&(r.substr(x,3)===Qe?(z=Qe,x+=3):(z=t,E===0&&Y(De)),z===t&&(r.substr(x,7)===St?(z=St,x+=7):(z=t,E===0&&Y(Ie)),z===t&&(r.charCodeAt(x)===42?(z=Lt,x++):(z=t,E===0&&Y(je))))),z!==t?(ot(),F=_t(),F===t&&(F=null),$=K(z,F)):(x=$,$=t),E--,$===t&&(z=t,E===0&&Y(Q)),$}function ot(){var $,z;for(E++,$=[],z=r.charAt(x),Ct.test(z)?x++:(z=t,E===0&&Y(Xe));z!==t;)$.push(z),z=r.charAt(x),Ct.test(z)?x++:(z=t,E===0&&Y(Xe));return E--,z=t,E===0&&Y(Ze),$}if(Se=m(),a.peg$library)return{peg$result:Se,peg$currPos:x,peg$FAILED:t,peg$maxFailExpected:Ge,peg$maxFailPos:te};if(Se!==t&&x===r.length)return Se;throw Se!==t&&x<r.length&&Y(ve()),it(Ge,te<r.length?r.charAt(te):null,te<r.length?Ee(te,te+1):Ee(te,te))}/**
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
 */const ra=0xffffffffffffffffn;function ga(r,a){return(r<<a|r>>64n-a)&0xffffffffffffffffn}function Ca(r,a){return r*a&ra}function Za(r){return function(){let a=BigInt(r&ra),t=BigInt(r>>64n&ra);const d=Ca(ga(Ca(a,5n),7n),9n);return t^=a,a=(ga(a,24n)^t^t<<16n)&ra,t=ga(t,37n),r=t<<64n|a,d}}const la=Za(0xa187eb39cdcaed8f31c4b365b102e01en),ei=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>la()))),ti=Array.from({length:8},()=>la()),ai=Array.from({length:16},()=>la()),ba=la(),gt="w",yt="b",at="p",va="n",sa="b",Jt="r",Pt="q",nt="k",ua="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class ia{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(a,t){const{color:d,piece:k,from:m,to:p,flags:D,captured:l,promotion:J}=t,B=rt(m),U=rt(p);this.color=d,this.piece=k,this.from=B,this.to=U,this.san=a._moveToSan(t,a._moves({legal:!0})),this.lan=B+U,this.before=a.fen(),a._makeMove(t),this.after=a.fen(),a._undoMove(),this.flags="";for(const V in $e)$e[V]&D&&(this.flags+=qt[V]);l&&(this.captured=l),J&&(this.promotion=J,this.lan+=J)}isCapture(){return this.flags.indexOf(qt.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(qt.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(qt.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(qt.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(qt.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(qt.BIG_PAWN)>-1}}const dt=-1,qt={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},$e={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ya={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},ii={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},ni={...ya,...ii},he={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},ma={b:[16,32,17,15],w:[-16,-32,-17,-15]},Aa={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},oi=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],ri=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],si={p:1,n:2,b:4,r:8,q:16,k:32},li="pnbrqkPNBRQK",Ia=[va,sa,Jt,Pt],di=7,ci=6,pi=1,gi=0,na={[nt]:$e.KSIDE_CASTLE,[Pt]:$e.QSIDE_CASTLE},Tt={w:[{square:he.a1,flag:$e.QSIDE_CASTLE},{square:he.h1,flag:$e.KSIDE_CASTLE}],b:[{square:he.a8,flag:$e.QSIDE_CASTLE},{square:he.h8,flag:$e.KSIDE_CASTLE}]},bi={b:pi,w:ci},fa="--";function Rt(r){return r>>4}function Qt(r){return r&15}function Ta(r){return"0123456789".indexOf(r)!==-1}function rt(r){const a=Qt(r),t=Rt(r);return"abcdefgh".substring(a,a+1)+"87654321".substring(t,t+1)}function Vt(r){return r===gt?yt:gt}function ui(r){const a=r.split(/\s+/);if(a.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(a[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const d=parseInt(a[4],10);if(isNaN(d)||d<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(a[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(a[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(a[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const k=a[0].split("/");if(k.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let p=0;p<k.length;p++){let D=0,l=!1;for(let J=0;J<k[p].length;J++)if(Ta(k[p][J])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};D+=parseInt(k[p][J],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(k[p][J]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};D+=1,l=!1}if(D!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(a[3][1]=="3"&&a[1]=="w"||a[3][1]=="6"&&a[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const m=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:p,regex:D}of m){if(!D.test(a[0]))return{ok:!1,error:`Invalid FEN: missing ${p} king`};if((a[0].match(D)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${p} kings`}}return Array.from(k[0]+k[7]).some(p=>p.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function mi(r,a){const t=r.from,d=r.to,k=r.piece;let m=0,p=0,D=0;for(let l=0,J=a.length;l<J;l++){const B=a[l].from,U=a[l].to,V=a[l].piece;k===V&&t!==B&&d===U&&(m++,Rt(t)===Rt(B)&&p++,Qt(t)===Qt(B)&&D++)}return m>0?p>0&&D>0?rt(t):D>0?rt(t).charAt(1):rt(t).charAt(0):""}function Ft(r,a,t,d,k,m=void 0,p=$e.NORMAL){const D=Rt(d);if(k===at&&(D===di||D===gi))for(let l=0;l<Ia.length;l++){const J=Ia[l];r.push({color:a,from:t,to:d,piece:k,captured:m,promotion:J,flags:p|$e.PROMOTION})}else r.push({color:a,from:t,to:d,piece:k,captured:m,flags:p})}function Da(r){let a=r.charAt(0);return a>="a"&&a<="h"?r.match(/[a-h]\d.*[a-h]\d/)?void 0:at:(a=a.toLowerCase(),a==="o"?nt:a)}function ha(r){return r.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class _a{_board=new Array(128);_turn=gt;_header={};_kings={w:dt,b:dt};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(a=ua,{skipValidation:t=!1}={}){this.load(a,{skipValidation:t})}clear({preserveHeaders:a=!1}={}){this._board=new Array(128),this._kings={w:dt,b:dt},this._turn=gt,this._castling={w:0,b:0},this._epSquare=dt,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=a?this._header:{...ni},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(a,{skipValidation:t=!1,preserveHeaders:d=!1}={}){let k=a.split(/\s+/);if(k.length>=2&&k.length<6){const D=["-","-","0","1"];a=k.concat(D.slice(-(6-k.length))).join(" ")}if(k=a.split(/\s+/),!t){const{ok:D,error:l}=ui(a);if(!D)throw new Error(l)}const m=k[0];let p=0;this.clear({preserveHeaders:d});for(let D=0;D<m.length;D++){const l=m.charAt(D);if(l==="/")p+=8;else if(Ta(l))p+=parseInt(l,10);else{const J=l<"a"?gt:yt;this._put({type:l.toLowerCase(),color:J},rt(p)),p++}}this._turn=k[1],k[2].indexOf("K")>-1&&(this._castling.w|=$e.KSIDE_CASTLE),k[2].indexOf("Q")>-1&&(this._castling.w|=$e.QSIDE_CASTLE),k[2].indexOf("k")>-1&&(this._castling.b|=$e.KSIDE_CASTLE),k[2].indexOf("q")>-1&&(this._castling.b|=$e.QSIDE_CASTLE),this._epSquare=k[3]==="-"?dt:he[k[3]],this._halfMoves=parseInt(k[4],10),this._moveNumber=parseInt(k[5],10),this._hash=this._computeHash(),this._updateSetup(a),this._incPositionCount()}fen({forceEnpassantSquare:a=!1}={}){let t=0,d="";for(let p=he.a8;p<=he.h1;p++){if(this._board[p]){t>0&&(d+=t,t=0);const{color:D,type:l}=this._board[p];d+=D===gt?l.toUpperCase():l.toLowerCase()}else t++;p+1&136&&(t>0&&(d+=t),p!==he.h1&&(d+="/"),t=0,p+=8)}let k="";this._castling[gt]&$e.KSIDE_CASTLE&&(k+="K"),this._castling[gt]&$e.QSIDE_CASTLE&&(k+="Q"),this._castling[yt]&$e.KSIDE_CASTLE&&(k+="k"),this._castling[yt]&$e.QSIDE_CASTLE&&(k+="q"),k=k||"-";let m="-";if(this._epSquare!==dt)if(a)m=rt(this._epSquare);else{const p=this._epSquare+(this._turn===gt?16:-16),D=[p+1,p-1];for(const l of D){if(l&136)continue;const J=this._turn;if(this._board[l]?.color===J&&this._board[l]?.type===at){this._makeMove({color:J,from:l,to:this._epSquare,piece:at,captured:at,flags:$e.EP_CAPTURE});const B=!this._isKingAttacked(J);if(this._undoMove(),B){m=rt(this._epSquare);break}}}}return[d,this._turn,k,m,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(a){if(!this._board[a])return 0n;const{color:t,type:d}=this._board[a],k={w:0,b:1}[t],m={p:0,n:1,b:2,r:3,q:4,k:5}[d];return ei[k][m][a]}_epKey(){return this._epSquare===dt?0n:ti[this._epSquare&7]}_castlingKey(){const a=this._castling.w>>5|this._castling.b>>3;return ai[a]}_computeHash(){let a=0n;for(let t=he.a8;t<=he.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(a^=this._pieceKey(t))}return a^=this._epKey(),a^=this._castlingKey(),this._turn==="b"&&(a^=ba),a}_updateSetup(a){this._history.length>0||(a!==ua?(this._header.SetUp="1",this._header.FEN=a):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(ua)}get(a){return this._board[he[a]]}findPiece(a){const t=[];for(let d=he.a8;d<=he.h1;d++){if(d&136){d+=7;continue}!this._board[d]||this._board[d]?.color!==a.color||this._board[d].color===a.color&&this._board[d].type===a.type&&t.push(rt(d))}return t}put({type:a,color:t},d){return this._put({type:a,color:t},d)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(a,t){this._hash^=this._pieceKey(a),this._board[a]=t,this._hash^=this._pieceKey(a)}_put({type:a,color:t},d){if(li.indexOf(a.toLowerCase())===-1||!(d in he))return!1;const k=he[d];if(a==nt&&!(this._kings[t]==dt||this._kings[t]==k))return!1;const m=this._board[k];return m&&m.type===nt&&(this._kings[m.color]=dt),this._set(k,{type:a,color:t}),a===nt&&(this._kings[t]=k),!0}_clear(a){this._hash^=this._pieceKey(a),delete this._board[a]}remove(a){const t=this.get(a);return this._clear(he[a]),t&&t.type===nt&&(this._kings[t.color]=dt),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const a=this._board[he.e1]?.type===nt&&this._board[he.e1]?.color===gt,t=this._board[he.e8]?.type===nt&&this._board[he.e8]?.color===yt;(!a||this._board[he.a1]?.type!==Jt||this._board[he.a1]?.color!==gt)&&(this._castling.w&=-65),(!a||this._board[he.h1]?.type!==Jt||this._board[he.h1]?.color!==gt)&&(this._castling.w&=-33),(!t||this._board[he.a8]?.type!==Jt||this._board[he.a8]?.color!==yt)&&(this._castling.b&=-65),(!t||this._board[he.h8]?.type!==Jt||this._board[he.h8]?.color!==yt)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===dt)return;const a=this._epSquare+(this._turn===gt?-16:16),t=this._epSquare+(this._turn===gt?16:-16),d=[t+1,t-1];if(this._board[a]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==Vt(this._turn)||this._board[t]?.type!==at){this._hash^=this._epKey(),this._epSquare=dt;return}const k=m=>!(m&136)&&this._board[m]?.color===this._turn&&this._board[m]?.type===at;d.some(k)||(this._hash^=this._epKey(),this._epSquare=dt)}_attacked(a,t,d){const k=[];for(let m=he.a8;m<=he.h1;m++){if(m&136){m+=7;continue}if(this._board[m]===void 0||this._board[m].color!==a)continue;const p=this._board[m],D=m-t;if(D===0)continue;const l=D+119;if(oi[l]&si[p.type]){if(p.type===at){if(D>0&&p.color===gt||D<=0&&p.color===yt)if(d)k.push(rt(m));else return!0;continue}if(p.type==="n"||p.type==="k")if(d){k.push(rt(m));continue}else return!0;const J=ri[l];let B=m+J,U=!1;for(;B!==t;){if(this._board[B]!=null){U=!0;break}B+=J}if(!U)if(d){k.push(rt(m));continue}else return!0}}return d?k:!1}attackers(a,t){return t?this._attacked(t,he[a],!0):this._attacked(this._turn,he[a],!0)}_isKingAttacked(a){const t=this._kings[a];return t===-1?!1:this._attacked(Vt(a),t)}hash(){return this._hash.toString(16)}isAttacked(a,t){return this._attacked(t,he[a])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const a={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let d=0,k=0;for(let m=he.a8;m<=he.h1;m++){if(k=(k+1)%2,m&136){m+=7;continue}const p=this._board[m];p&&(a[p.type]=p.type in a?a[p.type]+1:1,p.type===sa&&t.push(k),d++)}if(d===2)return!0;if(d===3&&(a[sa]===1||a[va]===1))return!0;if(d===a[sa]+2){let m=0;const p=t.length;for(let D=0;D<p;D++)m+=t[D];if(m===0||m===p)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:a=!1,square:t=void 0,piece:d=void 0}={}){const k=this._moves({square:t,piece:d});return a?k.map(m=>new ia(this,m)):k.map(m=>this._moveToSan(m,k))}_moves({legal:a=!0,piece:t=void 0,square:d=void 0}={}){const k=d?d.toLowerCase():void 0,m=t?.toLowerCase(),p=[],D=this._turn,l=Vt(D);let J=he.a8,B=he.h1,U=!1;if(k)if(k in he)J=B=he[k],U=!0;else return[];for(let X=J;X<=B;X++){if(X&136){X+=7;continue}if(!this._board[X]||this._board[X].color===l)continue;const{type:ne}=this._board[X];let qe;if(ne===at){if(m&&m!==ne)continue;qe=X+ma[D][0],this._board[qe]||(Ft(p,D,X,qe,at),qe=X+ma[D][1],bi[D]===Rt(X)&&!this._board[qe]&&Ft(p,D,X,qe,at,void 0,$e.BIG_PAWN));for(let st=2;st<4;st++)qe=X+ma[D][st],!(qe&136)&&(this._board[qe]?.color===l?Ft(p,D,X,qe,at,this._board[qe].type,$e.CAPTURE):qe===this._epSquare&&Ft(p,D,X,qe,at,at,$e.EP_CAPTURE))}else{if(m&&m!==ne)continue;for(let st=0,ft=Aa[ne].length;st<ft;st++){const kt=Aa[ne][st];for(qe=X;qe+=kt,!(qe&136);){if(!this._board[qe])Ft(p,D,X,qe,ne);else{if(this._board[qe].color===D)break;Ft(p,D,X,qe,ne,this._board[qe].type,$e.CAPTURE);break}if(ne===va||ne===nt)break}}}}if((m===void 0||m===nt)&&(!U||B===this._kings[D])){if(this._castling[D]&$e.KSIDE_CASTLE){const X=this._kings[D],ne=X+2;!this._board[X+1]&&!this._board[ne]&&!this._attacked(l,this._kings[D])&&!this._attacked(l,X+1)&&!this._attacked(l,ne)&&Ft(p,D,this._kings[D],ne,nt,void 0,$e.KSIDE_CASTLE)}if(this._castling[D]&$e.QSIDE_CASTLE){const X=this._kings[D],ne=X-2;!this._board[X-1]&&!this._board[X-2]&&!this._board[X-3]&&!this._attacked(l,this._kings[D])&&!this._attacked(l,X-1)&&!this._attacked(l,ne)&&Ft(p,D,this._kings[D],ne,nt,void 0,$e.QSIDE_CASTLE)}}if(!a||this._kings[D]===-1)return p;const V=[];for(let X=0,ne=p.length;X<ne;X++)this._makeMove(p[X]),this._isKingAttacked(D)||V.push(p[X]),this._undoMove();return V}move(a,{strict:t=!1}={}){let d=null;if(typeof a=="string")d=this._moveFromSan(a,t);else if(a===null)d=this._moveFromSan(fa,t);else if(typeof a=="object"){const m=this._moves();for(let p=0,D=m.length;p<D;p++)if(a.from===rt(m[p].from)&&a.to===rt(m[p].to)&&(!("promotion"in m[p])||a.promotion===m[p].promotion)){d=m[p];break}}if(!d)throw typeof a=="string"?new Error(`Invalid move: ${a}`):new Error(`Invalid move: ${JSON.stringify(a)}`);if(this.isCheck()&&d.flags&$e.NULL_MOVE)throw new Error("Null move not allowed when in check");const k=new ia(this,d);return this._makeMove(d),this._incPositionCount(),k}_push(a){this._history.push({move:a,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(a,t){this._hash^=this._pieceKey(a),this._board[t]=this._board[a],delete this._board[a],this._hash^=this._pieceKey(t)}_makeMove(a){const t=this._turn,d=Vt(t);if(this._push(a),a.flags&$e.NULL_MOVE){t===yt&&this._moveNumber++,this._halfMoves++,this._turn=d,this._epSquare=dt;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),a.captured&&(this._hash^=this._pieceKey(a.to)),this._movePiece(a.from,a.to),a.flags&$e.EP_CAPTURE&&(this._turn===yt?this._clear(a.to-16):this._clear(a.to+16)),a.promotion&&(this._clear(a.to),this._set(a.to,{type:a.promotion,color:t})),this._board[a.to].type===nt){if(this._kings[t]=a.to,a.flags&$e.KSIDE_CASTLE){const k=a.to-1,m=a.to+1;this._movePiece(m,k)}else if(a.flags&$e.QSIDE_CASTLE){const k=a.to+1,m=a.to-2;this._movePiece(m,k)}this._castling[t]=0}if(this._castling[t]){for(let k=0,m=Tt[t].length;k<m;k++)if(a.from===Tt[t][k].square&&this._castling[t]&Tt[t][k].flag){this._castling[t]^=Tt[t][k].flag;break}}if(this._castling[d]){for(let k=0,m=Tt[d].length;k<m;k++)if(a.to===Tt[d][k].square&&this._castling[d]&Tt[d][k].flag){this._castling[d]^=Tt[d][k].flag;break}}if(this._hash^=this._castlingKey(),a.flags&$e.BIG_PAWN){let k;t===yt?k=a.to-16:k=a.to+16,!(a.to-1&136)&&this._board[a.to-1]?.type===at&&this._board[a.to-1]?.color===d||!(a.to+1&136)&&this._board[a.to+1]?.type===at&&this._board[a.to+1]?.color===d?(this._epSquare=k,this._hash^=this._epKey()):this._epSquare=dt}else this._epSquare=dt;a.piece===at?this._halfMoves=0:a.flags&($e.CAPTURE|$e.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===yt&&this._moveNumber++,this._turn=d,this._hash^=ba}undo(){const a=this._hash,t=this._undoMove();if(t){const d=new ia(this,t);return this._decPositionCount(a),d}return null}_undoMove(){const a=this._history.pop();if(a===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=a.move;this._kings=a.kings,this._turn=a.turn,this._castling=a.castling,this._epSquare=a.epSquare,this._halfMoves=a.halfMoves,this._moveNumber=a.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ba;const d=this._turn,k=Vt(d);if(t.flags&$e.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:d})),t.captured)if(t.flags&$e.EP_CAPTURE){let m;d===yt?m=t.to-16:m=t.to+16,this._set(m,{type:at,color:k})}else this._set(t.to,{type:t.captured,color:k});if(t.flags&($e.KSIDE_CASTLE|$e.QSIDE_CASTLE)){let m,p;t.flags&$e.KSIDE_CASTLE?(m=t.to+1,p=t.to-1):(m=t.to-2,p=t.to+1),this._movePiece(p,m)}return t}pgn({newline:a=`
`,maxWidth:t=0}={}){const d=[];let k=!1;for(const V in this._header)this._header[V]&&d.push(`[${V} "${this._header[V]}"]`+a),k=!0;k&&this._history.length&&d.push(a);const m=V=>{const X=this._comments[this.fen()];if(typeof X<"u"){const ne=V.length>0?" ":"";V=`${V}${ne}{${X}}`}return V},p=[];for(;this._history.length>0;)p.push(this._undoMove());const D=[];let l="";for(p.length===0&&D.push(m(""));p.length>0;){l=m(l);const V=p.pop();if(!V)break;if(!this._history.length&&V.color==="b"){const X=`${this._moveNumber}. ...`;l=l?`${l} ${X}`:X}else V.color==="w"&&(l.length&&D.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(V,this._moves({legal:!0})),this._makeMove(V)}if(l.length&&D.push(m(l)),D.push(this._header.Result||"*"),t===0)return d.join("")+D.join(" ");const J=function(){return d.length>0&&d[d.length-1]===" "?(d.pop(),!0):!1},B=function(V,X){for(const ne of X.split(" "))if(ne){if(V+ne.length>t){for(;J();)V--;d.push(a),V=0}d.push(ne),V+=ne.length,d.push(" "),V++}return J()&&V--,V};let U=0;for(let V=0;V<D.length;V++){if(U+D[V].length>t&&D[V].includes("{")){U=B(U,D[V]);continue}U+D[V].length>t&&V!==0?(d[d.length-1]===" "&&d.pop(),d.push(a),U=0):V!==0&&(d.push(" "),U++),d.push(D[V]),U+=D[V].length}return d.join("")}header(...a){for(let t=0;t<a.length;t+=2)typeof a[t]=="string"&&typeof a[t+1]=="string"&&(this._header[a[t]]=a[t+1]);return this._header}setHeader(a,t){return this._header[a]=t??ya[a]??null,this.getHeaders()}removeHeader(a){return a in this._header?(this._header[a]=ya[a]||null,!0):!1}getHeaders(){const a={};for(const[t,d]of Object.entries(this._header))d!==null&&(a[t]=d);return a}loadPgn(a,{strict:t=!1,newlineChar:d=`\r?
`}={}){d!==`\r?
`&&(a=a.replace(new RegExp(d,"g"),`
`));const k=Xa(a);this.reset();const m=k.headers;let p="";for(const J in m)J.toLowerCase()==="fen"&&(p=m[J]),this.header(J,m[J]);if(!t)p&&this.load(p,{preserveHeaders:!0});else if(m.SetUp==="1"){if(!("FEN"in m))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(m.FEN,{preserveHeaders:!0})}let D=k.root;for(;D;){if(D.move){const J=this._moveFromSan(D.move,t);if(J==null)throw new Error(`Invalid move in PGN: ${D.move}`);this._makeMove(J),this._incPositionCount()}D.comment!==void 0&&(this._comments[this.fen()]=D.comment),D=D.variations[0]}const l=k.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(a,t){let d="";if(a.flags&$e.KSIDE_CASTLE)d="O-O";else if(a.flags&$e.QSIDE_CASTLE)d="O-O-O";else{if(a.flags&$e.NULL_MOVE)return fa;if(a.piece!==at){const k=mi(a,t);d+=a.piece.toUpperCase()+k}a.flags&($e.CAPTURE|$e.EP_CAPTURE)&&(a.piece===at&&(d+=rt(a.from)[0]),d+="x"),d+=rt(a.to),a.promotion&&(d+="="+a.promotion.toUpperCase())}return this._makeMove(a),this.isCheck()&&(this.isCheckmate()?d+="#":d+="+"),this._undoMove(),d}_moveFromSan(a,t=!1){let d=ha(a);if(t||(d==="0-0"?d="O-O":d==="0-0-0"&&(d="O-O-O")),d==fa)return{color:this._turn,from:0,to:0,piece:"k",flags:$e.NULL_MOVE};let k=Da(d),m=this._moves({legal:!0,piece:k});for(let V=0,X=m.length;V<X;V++)if(d===ha(this._moveToSan(m[V],m)))return m[V];if(t)return null;let p,D,l,J,B,U=!1;if(D=d.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),D?(p=D[1],l=D[2],J=D[3],B=D[4],l.length==1&&(U=!0)):(D=d.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),D&&(p=D[1],l=D[2],J=D[3],B=D[4],l.length==1&&(U=!0))),k=Da(d),m=this._moves({legal:!0,piece:p||k}),!J)return null;for(let V=0,X=m.length;V<X;V++)if(l){if((!p||p.toLowerCase()==m[V].piece)&&he[l]==m[V].from&&he[J]==m[V].to&&(!B||B.toLowerCase()==m[V].promotion))return m[V];if(U){const ne=rt(m[V].from);if((!p||p.toLowerCase()==m[V].piece)&&he[J]==m[V].to&&(l==ne[0]||l==ne[1])&&(!B||B.toLowerCase()==m[V].promotion))return m[V]}}else if(d===ha(this._moveToSan(m[V],m)).replace("x",""))return m[V];return null}ascii(){let a=`   +------------------------+
`;for(let t=he.a8;t<=he.h1;t++){if(Qt(t)===0&&(a+=" "+"87654321"[Rt(t)]+" |"),this._board[t]){const d=this._board[t].type,m=this._board[t].color===gt?d.toUpperCase():d.toLowerCase();a+=" "+m+" "}else a+=" . ";t+1&136&&(a+=`|
`,t+=8)}return a+=`   +------------------------+
`,a+="     a  b  c  d  e  f  g  h",a}perft(a){const t=this._moves({legal:!1});let d=0;const k=this._turn;for(let m=0,p=t.length;m<p;m++)this._makeMove(t[m]),this._isKingAttacked(k)||(a-1>0?d+=this.perft(a-1):d++),this._undoMove();return d}setTurn(a){return this._turn==a?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const a=[];let t=[];for(let d=he.a8;d<=he.h1;d++)this._board[d]==null?t.push(null):t.push({square:rt(d),type:this._board[d].type,color:this._board[d].color}),d+1&136&&(a.push(t),t=[],d+=8);return a}squareColor(a){if(a in he){const t=he[a];return(Rt(t)+Qt(t))%2===0?"light":"dark"}return null}history({verbose:a=!1}={}){const t=[],d=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const k=t.pop();if(!k)break;a?d.push(new ia(this,k)):d.push(this._moveToSan(k,this._moves())),this._makeMove(k)}return d}_getPositionCount(a){return this._positionCount.get(a)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(a){const t=this._positionCount.get(a)??0;t===1?this._positionCount.delete(a):this._positionCount.set(a,t-1)}_pruneComments(){const a=[],t={},d=k=>{k in this._comments&&(t[k]=this._comments[k])};for(;this._history.length>0;)a.push(this._undoMove());for(d(this.fen());;){const k=a.pop();if(!k)break;this._makeMove(k),d(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(a){this._comments[this.fen()]=a.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const a=this._comments[this.fen()];return delete this._comments[this.fen()],a}getComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>({fen:a,comment:this._comments[a]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>{const t=this._comments[a];return delete this._comments[a],{fen:a,comment:t}})}setCastlingRights(a,t){for(const k of[nt,Pt])t[k]!==void 0&&(t[k]?this._castling[a]|=na[k]:this._castling[a]&=~na[k]);this._updateCastlingRights();const d=this.getCastlingRights(a);return(t[nt]===void 0||t[nt]===d[nt])&&(t[Pt]===void 0||t[Pt]===d[Pt])}getCastlingRights(a){return{[nt]:(this._castling[a]&na[nt])!==0,[Pt]:(this._castling[a]&na[Pt])!==0}}moveNumber(){return this._moveNumber}}async function vi(r,a={}){const t=a.currentUser||{},d=a.userRole||t?.role||"employee";let k="chat",m=[],p=null,D=[],l=[],J=null,B=null,U=!1,V=null,X=null;r.innerHTML=`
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
  `,fi(),await wt(),Ke();const ne=r.querySelector("#tab-nav-chat"),qe=r.querySelector("#tab-nav-lounge"),st=r.querySelector("#bonding-chat-main-wrap"),ft=r.querySelector("#bonding-lounge-main-wrap");ne?.addEventListener("click",async()=>{k="chat",ne.classList.add("active"),qe.classList.remove("active"),st.style.display="grid",ft.style.display="none",Ke(),p&&await Qe(p._id)}),qe?.addEventListener("click",async()=>{k="lounge_games",qe.classList.add("active"),ne.classList.remove("active"),st.style.display="none",ft.style.display="block",await i()}),r.querySelector("#btn-top-new-chat")?.addEventListener("click",M),r.querySelector("#btn-top-new-group")?.addEventListener("click",R),r.querySelector("#btn-top-challenge")?.addEventListener("click",()=>w());const kt=r.querySelector("#bonding-search-input");kt&&kt.addEventListener("input",o=>{const n=o.target.value.toLowerCase().trim();r.querySelectorAll(".bonding-channel-item").forEach(s=>{const g=s.textContent.toLowerCase();s.style.display=g.includes(n)?"flex":"none"})}),Lt(),new MutationObserver((o,n)=>{document.body.contains(r)||(B&&clearInterval(B),X&&clearInterval(X),n.disconnect())}).observe(document.body,{childList:!0,subtree:!0});async function wt(){try{const[o,n]=await Promise.all([Je("/bonding/channels").catch(()=>[]),Je("/bonding/colleagues").catch(()=>[])]);if(m=o,D=n,m.length>0){const e=localStorage.getItem("ci360_bonding_active_channel");e&&m.some(s=>s._id===e)?p=m.find(s=>s._id===e):p||(p=m.find(s=>s.name.includes("Lounge"))||m[0])}lt(),p&&await Qe(p._id)}catch(o){console.error("Failed to load bonding data",o)}}async function Qe(o,n=!1){if(o)try{localStorage.setItem("ci360_bonding_active_channel",o),l=await Je(`/bonding/channels/${o}/messages`),n?T():ae()}catch(e){console.error("Failed to load messages",e)}}let St=0;function Lt(){B&&clearInterval(B),B=setInterval(async()=>{try{if(!document.body.contains(r)){clearInterval(B);return}if(St++,St%2===0){const o=await Je("/bonding/channels").catch(()=>null);o&&JSON.stringify(o.map(n=>n._id+n.lastMessage?.sentAt))!==JSON.stringify(m.map(n=>n._id+n.lastMessage?.sentAt))&&(m=o,lt())}k==="chat"&&p?await Qe(p._id,!0):k==="lounge_games"&&await i(!0)}catch{}},3e3)}function lt(){const o=r.querySelector("#bonding-group-list"),n=r.querySelector("#bonding-direct-list");if(!o||!n)return;const e=m.filter(g=>g.type==="group"),s=m.filter(g=>g.type==="direct");if(e.length===0)o.innerHTML='<div class="bonding-empty-text">No group lounges yet. Click + New Group to start one!</div>';else{const g=t?._id||t?.id,h=d==="superadmin"||t?.role==="superadmin";o.innerHTML=e.map(c=>{const G=p&&p._id===c._id,L=c.createdBy&&c.createdBy.userId&&String(c.createdBy.userId)===String(g)||h;return`
          <div class="bonding-channel-item ${G?"active":""}" data-channel-id="${c._id}">
            <div class="bonding-channel-icon">${c.avatar||"👥"}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${u(c.name)}</div>
              <div class="bonding-channel-preview">${u(c.lastMessage?.content||"No messages yet")}</div>
            </div>
            
            ${L?`
              <button class="bonding-channel-del-btn" data-channel-id="${c._id}" title="Delete Group (Creator only)">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            `:`
              <button class="bonding-channel-leave-btn" data-channel-id="${c._id}" title="Leave Group">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
              </button>
            `}
          </div>
        `}).join("")}s.length===0?n.innerHTML='<div class="bonding-empty-text">No direct messages yet. Click + New Chat to start a conversation!</div>':n.innerHTML=s.map(g=>{const h=p&&p._id===g._id,c=g.displayName||g.name||"Colleague",G=c.slice(0,1).toUpperCase();return`
          <div class="bonding-channel-item ${h?"active":""}" data-channel-id="${g._id}">
            <div class="bonding-channel-avatar">${G}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${u(c)}</div>
              <div class="bonding-channel-preview">${u(g.lastMessage?.content||"Say hello...")}</div>
            </div>
            <button class="bonding-channel-del-btn" data-channel-id="${g._id}" title="Delete 1-on-1 Chat">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        `}).join(""),Dt()}function Dt(){const o=r.querySelectorAll(".bonding-channel-item");o.forEach(n=>{n.onclick=async e=>{if(e.target.closest(".bonding-channel-del-btn")||e.target.closest(".bonding-channel-leave-btn"))return;const s=n.dataset.channelId,g=m.find(h=>h._id===s);if(g){p=g,o.forEach(c=>c.classList.remove("active")),n.classList.add("active");const h=r.querySelector("#bonding-chat-main-wrap");h&&(h.classList.remove("mobile-view-sidebar"),h.classList.add("mobile-view-chat")),Ke(),await Qe(g._id)}}}),r.querySelectorAll(".bonding-channel-leave-btn").forEach(n=>{n.onclick=async e=>{e.stopPropagation();const s=n.dataset.channelId,h=m.find(c=>c._id===s)?.name||"this group";if(confirm(`Are you sure you want to leave the group "${h}"?`))try{n.disabled=!0,await Ae(`/bonding/channels/${s}/leave`,{}),A(`You left "${h}"`,"info"),m=m.filter(c=>c._id!==s),p&&p._id===s&&(p=m.find(c=>c.type==="group")||m[0]||null,Ke(),p&&await Qe(p._id)),lt()}catch(c){A(c.message||"Failed to leave group","error"),n.disabled=!1}}}),r.querySelectorAll(".bonding-channel-del-btn").forEach(n=>{n.onclick=async e=>{e.stopPropagation();const s=n.dataset.channelId,g=m.find(G=>G._id===s),h=g&&g.type==="direct",c=h?"this 1-on-1 chat":`the group "${g?.name||""}"`;if(confirm(`Are you sure you want to delete ${c}? All messages will be permanently removed.`))try{n.disabled=!0,await ut(`/bonding/channels/${s}`),A(h?"1-on-1 chat deleted":"Group deleted","success"),m=m.filter(G=>G._id!==s),p&&p._id===s&&(p=m[0]||null,Ke(),p&&await Qe(p._id)),lt()}catch(G){A(G.message||"Failed to delete conversation","error"),n.disabled=!1}}}),r.querySelector("#btn-create-group")?.addEventListener("click",R),r.querySelector("#btn-new-direct-chat")?.addEventListener("click",M)}function Ke(){const o=r.querySelector("#bonding-chat-panel");if(!o)return;if(!p){o.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">💬</div>
          <h4>Select a Conversation</h4>
          <p>Choose a group lounge or direct message on the left to start chatting with your colleagues.</p>
        </div>
      `;return}const n=u(p.displayName||p.name),e=(p.members||[]).length,s=p.type==="group",g=t?._id||t?.id,h=s?null:(p.members||[]).find(L=>L.userId?.toString()!==g?.toString()),c=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(g),G=d==="superadmin"||t?.role==="superadmin",W=c||G;o.innerHTML=`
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
            <div class="bonding-chat-title">${n}</div>
            <div class="bonding-chat-sub">
              ${s?`<span>${e} members</span> · <span>${u(p.description||"Public Lounge")}</span>`:'<span>Direct Chat</span> · <span class="status-online">🟢 Active</span>'}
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
        ${Ve()}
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
    `,$t(h),Le(h),ht(),v()}function Ve(){if(!l||l.length===0)return`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">👋</div>
          <h4>No messages yet</h4>
          <p>Be the first to say hello or challenge a colleague to a multiplayer game!</p>
        </div>
      `;const o=t?._id||t?.id;return l.map(n=>{const e=n.sender&&n.sender.userId&&o&&n.sender.userId.toString()===o.toString();if(n.type==="system")return`
          <div class="bonding-msg-system" data-msg-id="${n._id}">
            <span>ℹ️</span> <span>${u(n.content)}</span>
            <button class="bonding-msg-del-btn mini" data-msg-id="${n._id}" title="Delete Message">&times;</button>
          </div>
        `;if(n.type==="challenge"&&n.challengeData){const c=n.challengeData,G=c.gameTitle||"Game Challenge",W=c.gameType||"dotsboxes",L=W==="dotsboxes"?"🎮":W==="scribble"?"🎨":W==="ludo"?"🎲":W==="chess"?"♟️":"❌",_=c.gameState?.invitationId,oe=c.targetUserId?.toString(),ye=n.sender?.userId?.toString(),ke=o&&oe===o.toString(),Z=o&&ye===o.toString();return`
          <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${n._id}">
            <div class="bonding-msg-avatar" title="${u(n.sender?.name||"Teammate")}">
              ${(n.sender?.name||"U").slice(0,1).toUpperCase()}
            </div>
            <div class="bonding-msg-bubble-wrap">
              <div class="bonding-msg-meta">
                <span class="bonding-msg-time">${C(n.createdAt)}</span>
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
                  <div class="game-bubble-icon">${L}</div>
                  <div class="game-bubble-details">
                    <h4 class="game-bubble-title">${u(G)}</h4>
                    <p class="game-bubble-desc">${u(n.content)}</p>
                  </div>
                </div>

                <div class="game-bubble-status">
                  ${c.status==="pending"?'<span class="badge amber">⏳ Awaiting Response</span>':c.status==="active"||c.status==="accepted"?'<span class="badge green">🟢 Match Active</span>':c.status==="declined"?'<span class="badge red">❌ Challenge Declined</span>':c.status==="cancelled"?'<span class="badge gray">🚫 Challenge Cancelled</span>':`<span class="badge gray">${u(c.status?.toUpperCase()||"COMPLETED")}</span>`}
                </div>

                <div class="game-bubble-actions">
                  ${c.status==="pending"&&ke?`
                      <button class="game-btn-accept btn-respond-invite" data-invite-id="${_}" data-action="accept">
                        ⚔️ Accept Challenge
                      </button>
                      <button class="game-btn-decline btn-respond-invite" data-invite-id="${_}" data-action="decline">
                        Decline
                      </button>
                    `:c.status==="pending"&&Z?`
                        <div class="game-pending-text">Waiting for opponent to accept...</div>
                        <button class="game-btn-cancel btn-respond-invite" data-invite-id="${_}" data-action="cancel">
                          Cancel
                        </button>
                      `:c.status==="declined"||c.status==="cancelled"?`
                        <div class="game-pending-text" style="font-size:11.5px;color:var(--text-3);font-style:italic;">
                          ${c.status==="declined"?"Challenge was declined":"Challenge was cancelled"}
                        </div>
                      `:`
                        <button class="game-btn-play btn-launch-match-from-card" data-match-id="${c.gameState?.matchId||""}" data-invite-id="${_||""}">
                          🎮 Enter Match Arena
                        </button>
                      `}
                </div>
              </div>

              ${Ce(n)}
            </div>
          </div>
        `}const s=u(n.sender?.name||"Teammate"),g=C(n.createdAt),h=Ce(n);return`
        <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${n._id}">
          <div class="bonding-msg-avatar" title="${s}">${s.slice(0,1).toUpperCase()}</div>
          <div class="bonding-msg-bubble-wrap">
            <div class="bonding-msg-meta">
              <span class="bonding-msg-time">${g}</span>
              <button class="bonding-msg-del-btn" data-msg-id="${n._id}" title="Delete Message">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
            <div class="bonding-msg-bubble">
              ${u(n.content).replace(/\n/g,"<br/>")}
            </div>
            ${h}
          </div>
        </div>
      `}).join("")}function Ce(o){const n=o.reactions||[];return!n||n.length===0?"":`
      <div class="bonding-reactions-row">
        ${n.map(s=>{const g=t?._id||t?.id;return`
        <button class="bonding-rxn-tag ${(s.users||[]).some(c=>c.toString()===g?.toString())?"active":""}" data-msg-id="${o._id}" data-emoji="${s.emoji}">
          <span>${s.emoji}</span> <span>${s.users?s.users.length:1}</span>
        </button>
      `}).join("")}
      </div>
    `}function $t(o){const n=r.querySelector("#btn-mobile-back-channels");n&&(n.onclick=W=>{W.stopPropagation();const L=r.querySelector("#bonding-chat-main-wrap");L&&(L.classList.remove("mobile-view-chat"),L.classList.add("mobile-view-sidebar"))});const e=r.querySelector("#btn-chat-challenge");e&&(e.onclick=()=>{o?w(null,o.userId||o._id):w()});const s=r.querySelector("#btn-manage-members");s&&(s.onclick=j);const g=r.querySelector("#btn-delete-group");g&&(g.onclick=y);const h=r.querySelector("#btn-leave-group");h&&(h.onclick=N);const c=r.querySelector("#btn-delete-direct");c&&(c.onclick=async()=>{if(p&&confirm("Are you sure you want to delete this 1-on-1 chat? All messages will be permanently removed."))try{c.disabled=!0,await ut(`/bonding/channels/${p._id}`),A("1-on-1 chat deleted successfully","success");const W=p._id;m=m.filter(L=>L._id!==W),p=m[0]||null,lt(),Ke(),p&&await Qe(p._id)}catch(W){A(W.message||"Could not delete 1-on-1 chat","error"),c.disabled=!1}});const G=r.querySelector("#btn-clear-chat");G&&(G.onclick=async()=>{if(p&&confirm("Are you sure you want to clear all messages in this conversation?"))try{G.disabled=!0,await ut(`/bonding/channels/${p._id}/messages`),A("Chat messages cleared","success"),l=[],ae()}catch(W){A(W.message||"Could not clear chat messages","error")}finally{G.disabled=!1}})}function Le(o){const n=r.querySelector("#bonding-message-input"),e=r.querySelector("#btn-send-message"),s=r.querySelector("#btn-quick-emoji"),g=r.querySelector("#btn-input-challenge");n&&n.addEventListener("keydown",h=>{h.key==="Enter"&&!h.shiftKey&&(h.preventDefault(),xt())}),e&&(e.onclick=xt),g&&(g.onclick=()=>{o?w(null,o.userId||o._id):w()}),s&&(s.onclick=h=>{h.stopPropagation(),n&&b(s,c=>{const G=n.selectionStart??n.value.length,W=n.selectionEnd??n.value.length,L=n.value;n.value=L.substring(0,G)+c+L.substring(W),n.focus();const _=G+c.length;try{n.setSelectionRange(_,_)}catch{}})})}function ht(){r.querySelectorAll(".btn-respond-invite").forEach(s=>{s.onclick=async()=>{const g=s.dataset.inviteId,h=s.dataset.action;await S(g,h)}}),r.querySelectorAll(".btn-launch-match-from-card").forEach(s=>{s.onclick=async()=>{const g=s.dataset.matchId,h=s.dataset.inviteId;if(g){I(g);return}try{s.disabled=!0;const c=await Je("/bonding/invitations"),W=(c.incoming||[]).concat(c.sent||[]).find(oe=>oe._id===h||oe.matchId&&oe.matchId.toString()===h);if(W&&W.matchId){I(W.matchId);return}const _=(await Je("/bonding/matches").catch(()=>[])||[]).find(oe=>oe.invitationId===h||oe._id===h);if(_){I(_._id);return}A("Match has not started yet or has finished","warning")}catch(c){A(c.message||"Could not load match","error")}finally{s.disabled=!1}}}),r.querySelectorAll(".bonding-msg-del-btn").forEach(s=>{s.onclick=async g=>{g.stopPropagation();const h=s.dataset.msgId;if(confirm("Are you sure you want to delete this message?"))try{s.disabled=!0,await ut(`/bonding/messages/${h}`),l=l.filter(c=>c._id!==h),T(),A("Message deleted","success")}catch(c){A(c.message||"Failed to delete message","error"),s.disabled=!1}}}),r.querySelectorAll(".bonding-rxn-tag").forEach(s=>{s.onclick=async()=>{const g=s.dataset.msgId,h=s.dataset.emoji;await Ct(g,h)}}),r.querySelectorAll(".bonding-add-rxn-btn").forEach(s=>{s.onclick=g=>{const h=s.dataset.msgId;q(g.currentTarget,async c=>{await Ct(h,c)})}})}async function xt(){const o=r.querySelector("#bonding-message-input");if(!o||!p||U)return;const n=o.value.trim();if(n)try{U=!0,o.value="";const e=await Ae(`/bonding/channels/${p._id}/messages`,{content:n,type:"text"});l.push(e),ae(),v()}catch(e){A(e.message||"Failed to send message","error")}finally{U=!1,o.focus()}}async function Ct(o,n){try{const e=await Ae(`/bonding/messages/${o}/react`,{emoji:n}),s=l.find(g=>g._id===o);s&&(s.reactions=e,T())}catch(e){A(e.message||"Failed to react","error")}}function v(){const o=r.querySelector("#bonding-messages-feed");o&&(o.scrollTop=o.scrollHeight)}function T(){const o=r.querySelector("#bonding-messages-feed");if(!o)return;const n=o.scrollHeight-o.scrollTop<=o.clientHeight+80;o.innerHTML=Ve(),ht(),n&&v()}function ae(){const o=r.querySelector("#bonding-messages-feed");o&&(o.innerHTML=Ve(),ht())}async function i(o=!1){const n=r.querySelector("#bonding-lounge-main-wrap");if(n){o||(n.innerHTML='<div class="bonding-loading-text" style="padding:40px;text-align:center">Loading Games Arena & Live Matches...</div>');try{const e=await Je("/bonding/games/overview");J=e;const s=e.myStats||{},g=e.availableGames||[],h=e.incomingChallenges||[],c=e.sentChallenges||[],G=e.activeMatches||[],W=e.recentMatches||[],L=t?._id||t?.id;n.innerHTML=`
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
              ${g.map(_=>`
                <div class="lounge-game-card" data-game-id="${_.id}">
                  <div class="game-card-icon">${_.icon}</div>
                  <div class="game-card-content">
                    <h4 class="game-card-title">${u(_.name)}</h4>
                    <p class="game-card-desc">${u(_.desc)}</p>
                    <div class="game-card-meta">
                      <span class="meta-pill">⏱️ ${_.duration}</span>
                      ${_.id==="ludo"||_.id==="dotsboxes"||_.id==="scribble"?`<span class="meta-pill">👥 Up to 4 Players</span><span class="meta-pill">${_.id==="dotsboxes"?"🎮 16 Boxes Grid":_.id==="scribble"?"🎨 Draw & Guess":"🎯 4 Pawns / Base"}</span>`:'<span class="meta-pill">👥 2 Players</span>'}
                    </div>
                  </div>
                  <button class="lounge-card-challenge-btn btn-challenge-game" data-game-id="${_.id}" data-game-title="${u(_.name)}">
                    ${_.id==="dotsboxes"?"⚔️ Play Dots & Boxes (2P–4P)":_.id==="scribble"?"🎨 Play Scribble (2P–4P)":_.id==="ludo"?"⚔️ Play Ludo (2P–4P)":"⚔️ Challenge Employee"}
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
                <span class="badge blue">${h.length+c.length} Total</span>
              </div>

              <!-- Incoming -->
              <h5 class="sub-box-title">Incoming Challenges (${h.length})</h5>
              ${h.length===0?'<div class="box-empty-text">No incoming challenges waiting. Start one with a teammate!</div>':`
                  <div class="lounge-invites-list">
                    ${h.map(_=>`
                      <div class="lounge-invite-item incoming">
                        <div class="invite-left">
                          <div class="invite-avatar">${(_.sender.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${u(_.gameTitle)}</span>
                            <span class="invite-sender">from <strong>${u(_.sender.name)}</strong> (${u(_.sender.role)})</span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <button class="btn-invite-accept btn-respond-invite" data-invite-id="${_._id}" data-action="accept">
                            Accept ⚔️
                          </button>
                          <button class="btn-invite-decline btn-respond-invite" data-invite-id="${_._id}" data-action="decline">
                            Decline
                          </button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `}

              <!-- Sent -->
              <h5 class="sub-box-title" style="margin-top: 18px;">Sent Challenges (${c.length})</h5>
              ${c.length===0?'<div class="box-empty-text">No pending outgoing invitations.</div>':`
                  <div class="lounge-invites-list">
                    ${c.map(_=>`
                      <div class="lounge-invite-item outgoing">
                        <div class="invite-left">
                          <div class="invite-avatar">${(_.recipient.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${u(_.gameTitle)}</span>
                            <span class="invite-sender">sent to <strong>${u(_.recipient.name)}</strong></span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <span class="badge amber">Pending</span>
                          <button class="btn-invite-cancel btn-respond-invite" data-invite-id="${_._id}" data-action="cancel">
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
                <span class="badge green">${G.length} Live</span>
              </div>

              ${G.length===0?'<div class="box-empty-text" style="padding: 24px 0">No active matches in progress right now. Accept an invitation or challenge a teammate to begin!</div>':`
                  <div class="lounge-active-matches-list">
                    ${G.map(_=>{const ye=(_.players||_.gameState?.players||[_.player1,_.player2].filter(Boolean)).filter(P=>P.userId&&P.userId.toString()!==L?.toString()),ke=_.player1?.userId?.toString()===L?.toString()?_.player2:_.player1,Z=ye.length>0?ye.map(P=>u(P.name)).join(", "):ke?.name?u(ke.name):"Colleagues",de=L&&_.currentTurnUserId&&_.currentTurnUserId.toString()===L.toString();return`
                        <div class="lounge-active-match-card ${de?"turn-active":""}">
                          <div class="active-match-left">
                            <span class="match-game-icon">${_.gameType==="dotsboxes"?"🎮":_.gameType==="scribble"?"🎨":_.gameType==="ludo"?"🎲":_.gameType==="chess"?"♟️":"❌"}</span>
                            <div>
                              <div class="match-game-title">${u(_.gameTitle)}</div>
                              <div class="match-opp-text">Opponent(s): <strong>${Z}</strong></div>
                            </div>
                          </div>

                          <div class="active-match-right">
                            <span class="match-turn-tag ${de?"my-turn":"wait"}">
                              ${de?"⚡ Your Turn!":"⏳ Opponent Turn"}
                            </span>
                            <button class="btn-resume-match" data-match-id="${_._id}">
                              Resume Match 🎮
                            </button>
                            <button class="btn-delete-match" data-match-id="${_._id}" title="Delete Match">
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
                  ${W.map(_=>{const ye=L&&_.player1.userId.toString()===L.toString()?_.player2:_.player1,ke=L&&_.winnerId&&_.winnerId.toString()===L.toString(),Z=_.status==="draw";return`
                      <div class="recent-match-card">
                        <div class="recent-card-head">
                          <span class="recent-game-title">${u(_.gameTitle)}</span>
                          <span class="recent-date">${C(_.completedAt||_.updatedAt)}</span>
                          <button class="btn-delete-match mini" data-match-id="${_._id}" title="Delete Match Record">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                        <div class="recent-card-body">
                          <div>Opponent: <strong>${u(ye.name)}</strong></div>
                          <div class="recent-outcome ${ke?"win":Z?"draw":"loss"}">
                            ${ke?"🏆 VICTORY":Z?"🤝 DRAW":"DEFEAT"}
                            <span style="font-size:11px;font-weight:normal;color:var(--text-3)">(${u(_.winningReason||_.status)})</span>
                          </div>
                        </div>
                        <div style="display:flex;gap:8px;margin-top:4px;">
                          <button class="btn-recent-rematch" data-match-id="${_._id}" style="flex:1;">
                            🔄 Rematch
                          </button>
                          <button class="btn-delete-match text-btn" data-match-id="${_._id}" title="Delete Match Record">
                            Delete
                          </button>
                        </div>
                      </div>
                    `}).join("")}
                </div>
              `}
          </div>
        </div>
      `,f()}catch(e){n.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">⚠️</div>
          <h4>Failed to load Games Arena</h4>
          <p>${u(e.message)}</p>
        </div>
      `}}}function f(){r.querySelectorAll(".btn-challenge-game").forEach(n=>{n.onclick=()=>{const e=n.dataset.gameId;w(e)}}),r.querySelectorAll(".btn-respond-invite").forEach(n=>{n.onclick=async()=>{const e=n.dataset.inviteId,s=n.dataset.action;await S(e,s),await i()}}),r.querySelectorAll(".btn-resume-match").forEach(n=>{n.onclick=()=>{const e=n.dataset.matchId;I(e)}}),r.querySelectorAll(".btn-recent-rematch").forEach(n=>{n.onclick=async()=>{const e=n.dataset.matchId;try{n.disabled=!0;const s=await Ae(`/bonding/matches/${e}/action`,{action:"rematch"});s.match&&(A("Rematch created! Opening arena ⚔️","success"),I(s.match._id))}catch(s){A(s.message||"Could not start rematch","error")}finally{n.disabled=!1}}}),r.querySelectorAll(".btn-delete-match").forEach(n=>{n.onclick=async e=>{e.stopPropagation();const s=n.dataset.matchId;if(confirm("Are you sure you want to delete this match record?"))try{n.disabled=!0,await ut(`/bonding/matches/${s}`),A("Match deleted successfully","success"),await i()}catch(g){A(g.message||"Failed to delete match","error")}finally{n.disabled=!1}}});const o=r.querySelector("#btn-clear-matches");o&&(o.onclick=async()=>{if(confirm("Are you sure you want to delete all completed matches in history?"))try{o.disabled=!0,await ut("/bonding/matches?filter=completed"),A("Completed matches history cleared","success"),await i()}catch(n){A(n.message||"Failed to clear matches","error")}finally{o.disabled=!1}})}function w(o=null,n=null){const e=r.querySelector("#bonding-modals-root"),s=t?._id||t?.id,g=new Set(["employee","admin","superadmin"]),h=D.filter(ke=>!ke.isSelf&&ke._id.toString()!==s?.toString()&&g.has(ke.role));let c=o||"dotsboxes",G=n?n.toString():null,W=2,L=G?[G]:[],_="none";function oe(){const ke=h.find(Q=>Q._id.toString()===G),Z=c==="dotsboxes"||c==="ludo"||c==="scribble",de=W-1,P=L.length===de;e.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card challenge-flow-modal">
            <div class="bonding-modal-header">
              <h3>⚔️ ${c==="dotsboxes"?"Play Dots & Boxes (2P, 3P, 4P)":c==="scribble"?"Play Scribble Draw & Guess (2P, 3P, 4P)":c==="ludo"?"Play Ludo (2P, 3P, 4P)":"Multiplayer Game Challenge"}</h3>
              <button class="bonding-modal-close">&times;</button>
            </div>

            <div class="bonding-modal-body">
              <!-- Step 1: Select Game -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">Step 1 — Choose Game</div>
                <div class="game-select-pills">
                  <button class="game-pill-btn ${c==="dotsboxes"?"active":""}" data-game="dotsboxes">
                    <span>🎮</span> <span>Dots & Boxes</span>
                  </button>
                  <button class="game-pill-btn ${c==="ludo"?"active":""}" data-game="ludo">
                    <span>🎲</span> <span>Ludo Royale</span>
                  </button>
                  <button class="game-pill-btn ${c==="tictactoe"?"active":""}" data-game="tictactoe">
                    <span>❌</span> <span>Tic-Tac-Toe</span>
                  </button>
                  <button class="game-pill-btn ${c==="scribble"?"active":""}" data-game="scribble">
                    <span>🎨</span> <span>Scribble</span>
                  </button>
                </div>
              </div>

              <!-- MULTIPLAYER: Step 2 Player Count Selector (2P, 3P, 4P) -->
              ${Z?`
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
                  ${Z?`Step ${Z?3:2} — Select Colleagues to Play With (${L.length}/${de} Selected) *`:"Step 2 — Select Employee to Challenge *"}
                </div>
                <div class="emp-search-wrap">
                  <input type="text" id="flow-emp-search" placeholder="🔍 Search employee by name or role..." class="bonding-input" />
                </div>

                <div class="eligible-emp-list" id="eligible-emp-list-wrap">
                  ${h.map(Q=>{const re=Z?L.includes(Q._id.toString()):G===Q._id.toString();return`
                      <div class="eligible-emp-item ${re?"selected":""}" data-user-id="${Q._id}">
                        <div class="emp-item-avatar">${Q.name.slice(0,1).toUpperCase()}</div>
                        <div class="emp-item-info">
                          <span class="emp-item-name">${u(Q.name)}</span>
                          <span class="emp-item-role">${u(Q.role==="superadmin"?"Superadmin":Q.role==="admin"?"Admin":"Employee")} · ${u(Q.email||"")}</span>
                        </div>
                        <button class="btn-select-opponent ${re?"active":""}">
                          ${re?"Selected ✓":"Select"}
                        </button>
                      </div>
                    `}).join("")}
                </div>
              </div>

              <!-- Confirmation Card -->
              <div class="flow-confirmation-card">
                <div class="confirm-head">Match Summary:</div>
                <div class="confirm-body">
                  <div><strong>Game:</strong> ${c==="dotsboxes"?`🎮 Dots & Boxes (${W} Players)`:c==="scribble"?`🎨 Scribble Draw & Guess (${W} Players)`:c==="ludo"?`🎲 Ludo (${W} Players · 4 Pawns)`:"❌ Tic-Tac-Toe Challenge"}</div>
                  ${Z?`
                    <div><strong>Opponents:</strong> ${L.length>0?L.map(Q=>{const re=h.find(De=>De._id.toString()===Q);return re?`<strong>${u(re.name)}</strong>`:"Colleague"}).join(", "):'<span style="color:#ef4444">⚠️ Please select '+de+" colleague(s)</span>"}</div>
                  `:`
                    <div><strong>Opponent:</strong> ${ke?`<strong>${u(ke.name)}</strong> (${u(ke.role)})`:'<span style="color:#ef4444">⚠️ No employee selected yet</span>'}</div>
                  `}
                </div>
              </div>
            </div>

            <div class="bonding-modal-footer">
              <button class="bonding-btn-secondary" id="btn-cancel-challenge-flow">Cancel</button>
              <button class="bonding-btn-primary" id="btn-submit-challenge-flow" ${(Z?!P:!G)?"disabled":""}>
                ${c==="dotsboxes"?`Start ${W}P Dots & Boxes 🎮`:c==="scribble"?`Start ${W}P Scribble 🎨`:c==="ludo"?`Start ${W}P Ludo Match 🎲`:"Send Challenge 🚀"}
              </button>
            </div>
          </div>
        </div>
      `,ye()}function ye(){e.querySelector(".bonding-modal-close").onclick=()=>{e.innerHTML=""},e.querySelector("#btn-cancel-challenge-flow").onclick=()=>{e.innerHTML=""},e.querySelectorAll(".game-pill-btn").forEach(de=>{de.onclick=()=>{c=de.dataset.game,oe()}}),e.querySelectorAll(".ludo-mode-btn").forEach(de=>{de.onclick=()=>{W=Number(de.dataset.count),L=L.slice(0,W-1),oe()}});const ke=e.querySelector("#flow-emp-search");ke&&(ke.oninput=de=>{const P=de.target.value.toLowerCase().trim();e.querySelectorAll(".eligible-emp-item").forEach(Q=>{const re=Q.textContent.toLowerCase();Q.style.display=re.includes(P)?"flex":"none"})}),e.querySelectorAll(".eligible-emp-item").forEach(de=>{de.onclick=()=>{const P=de.dataset.userId;if(c==="dotsboxes"||c==="ludo"||c==="scribble"){const re=W-1;L.includes(P)?L=L.filter(De=>De!==P):L.length<re?L.push(P):L[re-1]=P}else G=P;oe()}});const Z=e.querySelector("#btn-submit-challenge-flow");Z&&(Z.onclick=async()=>{if(c==="scribble"){const de=W-1;if(L.length<de){A(`Please select ${de} colleague(s) to play Scribble with`,"warning");return}try{Z.disabled=!0,Z.textContent="Launching Scribble...";const P=await Ae("/bonding/matches/instant-scribble",{playerCount:W,targetUserIds:L});e.innerHTML="",P&&P.match&&openMatchModal(P.match._id);return}catch(P){A(P.message||"Failed to launch Scribble","error"),Z.disabled=!1,Z.textContent=`Start ${W}P Scribble 🎨`;return}}if(c==="dotsboxes"){const de=W-1;if(L.length<de){A(`Please select ${de} colleague(s) to play with`,"warning");return}try{Z.disabled=!0,Z.textContent="Launching Dots & Boxes...";const P=await Ae("/bonding/matches/instant-dotsboxes",{playerCount:W,targetUserIds:L});e.innerHTML="",A(`Dots & Boxes match started (${W} Players)! 🎮`,"success"),P&&P._id&&I(P._id)}catch(P){A(P.message||"Failed to start Dots & Boxes match","error"),Z.disabled=!1,Z.textContent=`Start ${W}P Dots & Boxes 🎮`}return}if(c==="ludo"){const de=W-1;if(L.length<de){A(`Please select ${de} colleague(s) to play with`,"warning");return}try{Z.disabled=!0,Z.textContent="Launching Match...";const P=await Ae("/bonding/matches/instant-ludo",{playerCount:W,targetUserIds:L});e.innerHTML="",A(`Ludo match started (${W} Players)! 🎲`,"success"),P&&P._id&&I(P._id)}catch(P){A(P.message||"Failed to start Ludo match","error"),Z.disabled=!1,Z.textContent=`Start ${W}P Ludo Match 🎲`}return}if(!G){A("Please select an employee to challenge","warning");return}try{Z.disabled=!0,Z.textContent="Sending Challenge...",await Ae("/bonding/invitations",{gameType:c,targetUserId:G,matchSettings:{timerMode:_},channelId:null}),A("Game challenge delivered to personal chat! Awaiting acceptance ⚔️","success"),e.innerHTML="",await loadChannels();const de=m.find(P=>P.type==="direct"&&P.members?.some(Q=>(Q.userId||Q._id)?.toString()===G));de?selectChannel(de):p&&await Qe(p._id),k==="lounge_games"&&await i()}catch(de){A(de.message||"Could not send challenge","error"),Z.disabled=!1,Z.textContent="Send Challenge 🚀"}})}oe()}async function S(o,n){if(!(!o||!n))try{const e=await oa(`/bonding/invitations/${o}/respond`,{action:n});n==="accept"?(A("Challenge accepted! Entering match arena ⚔️","success"),e.match&&I(e.match._id)):n==="decline"?(A("Challenge declined","info"),r.querySelectorAll(`[data-invite-id="${o}"]`).forEach(s=>{const g=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");g&&g.remove()})):n==="cancel"&&(A("Challenge cancelled","info"),r.querySelectorAll(`[data-invite-id="${o}"]`).forEach(s=>{const g=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");g&&g.remove()})),p&&await Qe(p._id),k==="lounge_games"&&await i()}catch(e){A(e.message||"Action failed","error")}}async function I(o){if(!o)return;V=o,X&&clearInterval(X);const n=r.querySelector("#bonding-modals-root");let e=null,s=null,g=[],h="",c=null,G=!1,W=!1,L=0;function _(ie){return ie?JSON.stringify({status:ie.status,turn:ie.currentTurnUserId?.toString(),turnColor:ie.turn,movesCount:ie.moves?.length,dice:ie.gameState?.dice,rolled:ie.gameState?.rolled,lastRoll:ie.gameState?.lastRoll,lastRollColor:ie.gameState?.lastRollColor,lastRollBy:ie.gameState?.lastRollBy,lastActionText:ie.gameState?.lastActionText,tokens:ie.gameState?.tokens,board:ie.gameState?.board,grid:ie.gameState?.grid,fen:ie.gameState?.fen,hLines:ie.gameState?.hLines,vLines:ie.gameState?.vLines,boxes:ie.gameState?.boxes,scores:ie.gameState?.scores,phase:ie.gameState?.phase,turnNumber:ie.gameState?.turnNumber,strokesCount:ie.gameState?.strokes?.length,guessesCount:ie.gameState?.guesses?.length,guessedCount:ie.gameState?.guessedUserIds?.length,draw:ie.drawOfferedBy?.toString(),rematchOfferedBy:ie.rematchOfferedBy?.toString(),rematchDeclined:!!ie.rematchDeclined}):""}async function oe(){try{return e=await Je(`/bonding/matches/${o}`),e}catch(ie){return A(ie.message||"Could not load match","error"),Q(),null}}if(e=await oe(),!e)return;h=_(e);let ye=!1,ke="#111827",Z=4,de=null,P=!1;function Q(){X&&clearInterval(X),de&&clearInterval(de),c&&clearTimeout(c),G=!1,V=null,n.innerHTML="",k==="lounge_games"&&i(!0),p&&Qe(p._id,!0)}X=setInterval(async()=>{if(!V||V!==o){clearInterval(X);return}if(!(W&&Date.now()-L<2500)&&!ye)try{const ie=await Je(`/bonding/matches/${o}`);if(!ie)return;const me=_(ie);if(me!==h){if(h=me,e=ie,ie.rematchDeclined){A("Rematch was declined","info"),Q();return}re()}}catch{}},800);function re(){if(!e)return;const ie=t?._id||t?.id,me=ie&&e.player1?.userId?.toString()===ie.toString(),Re=me?e.player1:e.player2||e.player1,xe=me&&e.player2||e.player1,ge=ie&&e.currentTurnUserId&&e.currentTurnUserId.toString()===ie.toString(),we=e.status!=="active",He=n.querySelector("#scribble-guess-input"),Ue=He?He.value:"",O=He&&document.activeElement===He;let K=[];e.gameState?.players&&Array.isArray(e.gameState.players)&&e.gameState.players.length>0?K=e.gameState.players:K=[e.player1,e.player2].filter(Boolean);const x=[{emoji:"🐻",name:"Gentle Bear"},{emoji:"🦌",name:"Clever Deer"},{emoji:"🦊",name:"Swift Fox"},{emoji:"🦁",name:"Mighty Lion"}];if(n.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card game-arena-modal arena-split-layout">
            <!-- Dedicated Top-Right Close Button -->
            <button class="arena-close-btn" id="btn-close-arena" title="Exit Match">&times;</button>

            <!-- Left Sidebar Panel with Players & Controls -->
            <aside class="arena-sidebar-panel">
              <div class="arena-sidebar-players">
                ${K.map((ee,te)=>{const Ge=x[te]||{emoji:"🎮",name:"Challenger"},E=ee.userId&&ie&&ee.userId.toString()===ie.toString();let Se=!1,pe="✕";if(e.gameType==="tictactoe"){const Me=ee.assignedRole||(te===0?"X":"O");Se=(e.turn===Me||e.currentTurnUserId&&ee.userId&&e.currentTurnUserId.toString()===ee.userId.toString())&&!we,pe=Me==="O"?"◯":"✕"}else if(e.gameType==="dotsboxes"){const Me=e.turn||e.gameState?.turnColor;Se=(ee.color&&ee.color===Me||e.gameState?.turnIndex!==void 0&&e.gameState.turnIndex===te||e.currentTurnUserId&&ee.userId&&e.currentTurnUserId.toString()===ee.userId.toString())&&!we,pe="⏹"}else if(e.gameType==="ludo"){const Me=e.turn||e.gameState?.turnColor;Se=(ee.color&&ee.color===Me||e.currentTurnUserId&&ee.userId&&e.currentTurnUserId.toString()===ee.userId.toString())&&!we,pe="🎲"}else{const Me=ee.assignedRole||(te===0?"white":"black");Se=(e.turn===Me||e.currentTurnUserId&&ee.userId&&e.currentTurnUserId.toString()===ee.userId.toString())&&!we,pe="♟"}let _e="";e.gameType==="dotsboxes"&&e.gameState?.scores?_e=` · ${e.gameState.scores[ee.color]||0} pts`:e.gameType==="ludo"&&e.gameState?.tokens&&(_e=` · ${(e.gameState.tokens[ee.color]||[]).filter(Y=>Y.step>=57).length}/4 Home`);const ve=ee.name?ee.name:Ge.name,ze=E?"You":"Opponent";return`
                    <div class="game-sidebar-player-row ${Se?"active-turn":""}">
                      <div class="turn-indicator-slot">
                        ${Se?`
                          <div class="turn-pointer-pill">
                            <span class="pill-sym">${pe}</span>
                            <span class="pill-txt">Turn</span>
                          </div>
                        `:""}
                      </div>
                      <div class="game-player-avatar-circle p-color-${te}">
                        <span class="avatar-emoji">${Ge.emoji}</span>
                      </div>
                      <div class="game-player-meta">
                        <div class="game-player-name" title="${u(ve)}">${u(ve)}</div>
                        <div class="game-player-role">${ze}${_e}</div>
                      </div>
                    </div>
                  `}).join("")}
              </div>

              <!-- Sidebar Bottom Footer -->
              <div class="arena-sidebar-footer">
                <div class="game-code-display">Game code: <strong>${(e._id||"7370").slice(-4).toUpperCase()}</strong></div>
                <div class="arena-sidebar-divider"></div>
                <div class="arena-sidebar-actions">
                  ${we?`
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
              ${e.drawOfferedBy&&e.drawOfferedBy.toString()!==ie?.toString()&&!we?`
                <div class="arena-draw-offer-banner">
                  <span>🤝 ${u(xe?.name||"Opponent")} has offered a draw. Accept?</span>
                  <div style="display:flex;gap:8px;">
                    <button class="btn-accept-draw" id="btn-confirm-accept-draw">Accept Draw</button>
                    <button class="btn-decline-draw" id="btn-confirm-decline-draw">Decline</button>
                  </div>
                </div>
              `:""}

              <!-- Main Playing Board -->
              <div class="arena-board-wrap">
                ${e.gameType==="dotsboxes"?De(me):""}
                ${e.gameType==="scribble"?Xe():""}
                ${e.gameType==="chess"?Ie(me):""}
                ${e.gameType==="tictactoe"?je():""}
                ${e.gameType==="ludo"?Ze(me):""}
              </div>

              <!-- Match Result Banner (When finished) -->
              ${we?`
                <div class="arena-game-over-banner">
                  <div class="game-over-icon">${e.winnerId&&e.winnerId.toString()===ie?.toString()?"🏆":e.status==="draw"?"🤝":"🎖️"}</div>
                  <div class="game-over-text">
                    <h4>${e.winnerId&&e.winnerId.toString()===ie?.toString()?"VICTORY!":e.status==="draw"?"STALEMATE / DRAW":`${u(e.winnerName)} Wins!`}</h4>
                    <p>Reason: ${u(e.winningReason||"Match concluded")}</p>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    ${e.rematchOfferedBy&&e.rematchOfferedBy.toString()===ie?.toString()?`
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
      `,et(ge,me,Re),e.gameType==="scribble"){const ee=n.querySelector("#scribble-guess-input");if(ee&&Ue&&(ee.value=Ue),ee&&O){ee.focus();const te=ee.value.length;typeof ee.setSelectionRange=="function"&&ee.setSelectionRange(te,te)}}}function De(ie,me,Re){const xe=e.gameState||{},ge=xe.rows||4,we=xe.cols||4,He=xe.players||[{...e.player1,color:"red",assignedRole:"red"},{...e.player2,color:"blue",assignedRole:"blue"}],Ue=xe.activeColors||["red","blue"],O=e.turn||xe.turnColor||"red",K=t?._id||t?.id,ee=(He.find(Ee=>Ee.userId&&Ee.userId.toString()===K?.toString())||He[0])?.color||(ie?"red":"blue"),te=ee===O&&e.status==="active",Ge=xe.scores||{red:0,blue:0,green:0,amber:0},E=xe.hLines||Array(ge+1).fill(null).map(()=>Array(we).fill(null)),Se=xe.vLines||Array(ge).fill(null).map(()=>Array(we+1).fill(null)),pe=xe.boxes||Array(ge).fill(null).map(()=>Array(we).fill(null)),_e={red:{name:"Red",hex:"#ef4444",light:"rgba(239,68,68,0.18)",border:"#f87171"},blue:{name:"Blue",hex:"#3b82f6",light:"rgba(59,130,246,0.18)",border:"#60a5fa"},green:{name:"Green",hex:"#10b981",light:"rgba(16,185,129,0.18)",border:"#34d399"},amber:{name:"Amber",hex:"#f59e0b",light:"rgba(245,158,11,0.18)",border:"#fbbf24"}},ve=He.find(Ee=>Ee.color===O),ze=ve?u(ve.name):O.toUpperCase();let Me=[];for(let Ee=0;Ee<=ge*2;Ee++)for(let Y=0;Y<=we*2;Y++){const it=Ee%2===0,ct=Y%2===0;if(it&&ct)Me.push(`
              <div class="dots-cell dot-intersection" data-r="${Ee/2}" data-c="${Y/2}">
                <span class="dots-dot"></span>
              </div>
            `);else if(it&&!ct){const le=Ee/2,fe=Math.floor(Y/2),ue=E[le]&&E[le][fe],Te=!!ue,Pe=ue?.color||"",Fe=te&&!Te&&e.status==="active";Me.push(`
              <div 
                class="dots-cell dots-line h-line ${Te?"drawn color-"+Pe:""} ${Fe?"clickable my-color-"+ee:""}"
                data-type="h" 
                data-r="${le}" 
                data-c="${fe}"
                role="button"
                tabindex="${Fe?"0":"-1"}"
                title="${Te?`Drawn by ${u(ue.player||Pe)}`:Fe?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else if(!it&&ct){const le=Math.floor(Ee/2),fe=Y/2,ue=Se[le]&&Se[le][fe],Te=!!ue,Pe=ue?.color||"",Fe=te&&!Te&&e.status==="active";Me.push(`
              <div 
                class="dots-cell dots-line v-line ${Te?"drawn color-"+Pe:""} ${Fe?"clickable my-color-"+ee:""}"
                data-type="v" 
                data-r="${le}" 
                data-c="${fe}"
                role="button"
                tabindex="${Fe?"0":"-1"}"
                title="${Te?`Drawn by ${u(ue.player||Pe)}`:Fe?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else{const le=Math.floor(Ee/2),fe=Math.floor(Y/2),ue=pe[le]&&pe[le][fe],Te=!!ue,Pe=ue?.owner||"",Fe=ue?.ownerName?ue.ownerName.charAt(0).toUpperCase():Pe.charAt(0).toUpperCase();Me.push(`
              <div class="dots-cell dots-box ${Te?"claimed color-"+Pe:""}" data-br="${le}" data-bc="${fe}">
                ${Te?`
                  <div class="dots-box-claim-badge">
                    <span class="box-owner-initial">${Fe}</span>
                    <span class="box-score-tag">+1</span>
                  </div>
                `:""}
              </div>
            `)}}return`
        <div class="dotsboxes-arena-layout">
          <!-- Scoreboard Header for up to 4 Players -->
          <div class="dotsboxes-scoreboard">
            ${Ue.map(Ee=>{const Y=He.find(fe=>fe.color===Ee)||{name:_e[Ee].name},it=O===Ee&&e.status==="active",ct=Y.userId&&Y.userId.toString()===K?.toString(),le=Ge[Ee]||0;return`
                <div class="dots-player-card ${Ee} ${it?"is-turn-active":""}">
                  <div class="dots-player-header">
                    <span class="dots-player-dot" style="background:${_e[Ee].hex}"></span>
                    <span class="dots-player-name">${u(Y.name)} ${ct?"(You)":""}</span>
                    ${it?'<span class="dots-turn-pill">TURN</span>':""}
                  </div>
                  <div class="dots-player-score">
                    <span class="score-val" style="color:${_e[Ee].hex}">${le}</span>
                    <span class="score-lbl">boxes</span>
                  </div>
                </div>
              `}).join("")}
          </div>

          <!-- Board Grid Container (9x9) -->
          <div class="dotsboxes-board-wrapper">
            <div class="dotsboxes-grid">
              ${Me.join("")}
            </div>
          </div>

          <!-- Console & Status Bar -->
          <div class="dotsboxes-console-bar">
            <div class="dots-guidance ${te?"highlight":""}">
              ${te?`👉 It is your turn (<strong>${_e[ee].name}</strong>)! Click any open line between two dots to draw.`:`⏳ Waiting for <strong>${ze}</strong> (<strong>${_e[O]?.name||O}</strong>) to draw a line...`}
            </div>
            <div class="dots-caption">
              ${u(xe.lastActionText||"Connect 4 sides to claim a box and earn a bonus turn!")}
            </div>
          </div>
        </div>
      `}function Ie(ie){const me=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Re=new _a(me),xe=ie?e.player1.assignedRole==="white":e.player2.assignedRole==="white",ge={p:"♟",r:"♜",n:"♞",b:"♝",q:"♛",k:"♚",P:"♙",R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔"},we=xe?["a","b","c","d","e","f","g","h"]:["h","g","f","e","d","c","b","a"],He=xe?[8,7,6,5,4,3,2,1]:[1,2,3,4,5,6,7,8];let Ue='<div class="chess-board-grid">';for(const x of He)for(const ee of we){const te=`${ee}${x}`,Ge=Re.get(te),E=(ee.charCodeAt(0)-97+x)%2!==0,Se=s===te,pe=g.includes(te),_e=Ge?Ge.color==="w"?ge[Ge.type.toUpperCase()]:ge[Ge.type]:"";Ue+=`
            <div class="chess-sq ${E?"light":"dark"} ${Se?"selected":""} ${pe?"legal-dot":""}" data-square="${te}">
              ${_e?`<span class="chess-piece ${Ge.color==="w"?"white-piece":"black-piece"}">${_e}</span>`:""}
            </div>
          `}Ue+="</div>";const K=(e.moves||[]).map(x=>`
        <span class="chess-move-token">${x.moveNum}. ${x.moveData?.san||""}</span>
      `).join(" ");return`
        <div class="chess-arena-layout">
          ${Ue}
          <div class="chess-sidebar-notation">
            <div class="notation-head">Move Notation</div>
            <div class="notation-feed">${K||'<span class="muted">No moves yet</span>'}</div>
          </div>
        </div>
      `}function je(){const ie=e.gameState?.board||Array(9).fill(null),me=e.winningCells||[];return`
        <div class="ttt-modern-court">
          <div class="ttt-modern-grid">
            ${ie.map((Re,xe)=>{const ge=me.includes(xe);let we="";return Re==="X"?we=`
                  <svg class="ttt-svg-symbol x" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <line x1="15" y1="15" x2="43" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                    <line x1="43" y1="15" x2="15" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                  </svg>
                `:Re==="O"&&(we=`
                  <svg class="ttt-svg-symbol o" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <circle cx="29" cy="29" r="16" stroke="#FF2A5F" stroke-width="8" fill="none"/>
                  </svg>
                `),`
                <div class="ttt-cell ttt-modern-tile ${Re?"filled":"empty"} ${ge?"win-cell":""}" data-cell-idx="${xe}">
                  ${we}
                </div>
              `}).join("")}
          </div>
        </div>
      `}function Ze(ie,me,Re){const xe=e.gameState||{},ge=xe.activeColors||["red","green"],we=xe.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],He=xe.tokens||{},Ue=H=>{const be=He[H]||(H==="red"?xe.p1Tokens:H==="green"?xe.p2Tokens:[])||[];return Array.from({length:4},(Be,vt)=>be[vt]||{id:vt,step:-1})},O=Ue("red"),K=Ue("green"),x=Ue("yellow"),ee=Ue("blue"),te=t?._id||t?.id,E=(we.find(H=>H.userId&&H.userId.toString()===te?.toString())||we[0])?.color||(ie?"red":"green"),Se=xe.turnColor||e.turn||"red",pe=E===Se&&e.status==="active",_e=!!xe.rolled,ve=xe.dice,ze=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]],Me=[[7,1],[7,2],[7,3],[7,4],[7,5]],Ee=[[1,7],[2,7],[3,7],[4,7],[5,7]],Y=[[7,13],[7,12],[7,11],[7,10],[7,9]],it=[[13,7],[12,7],[11,7],[10,7],[9,7]],ct=[0,8,13,21,26,34,39,47];function le(H,be){return be<0?null:be>=56?H==="red"?[7,6]:H==="green"?[6,7]:H==="yellow"?[7,8]:[8,7]:H==="red"?be<=50?ze[be]:Me[be-51]:H==="green"?be<=50?ze[(13+be)%52]:Ee[be-51]:H==="yellow"?be<=50?ze[(26+be)%52]:Y[be-51]:be<=50?ze[(39+be)%52]:it[be-51]}function fe(H,be){return H!==E||!pe||!_e||!ve||e.status!=="active"?!1:be.step===-1?ve===6:be.step>=0&&be.step+ve<=56}const ue={},Te=(H,be)=>{be.forEach(Be=>{if(Be.step>=0&&Be.step<56){const vt=le(H,Be.step);if(vt){const Et=vt[0]+","+vt[1];(ue[Et]=ue[Et]||[]).push({color:H,id:Be.id,step:Be.step,movable:fe(H,Be)})}}})};ge.includes("red")&&Te("red",O),ge.includes("green")&&Te("green",K),ge.includes("yellow")&&Te("yellow",x),ge.includes("blue")&&Te("blue",ee);const Pe={};ze.forEach(([H,be],Be)=>{Pe[H+","+be]=Be});const Fe={};Me.forEach(([H,be],Be)=>{Fe[H+","+be]=Be+1});const We={};Ee.forEach(([H,be],Be)=>{We[H+","+be]=Be+1});const Oe={};Y.forEach(([H,be],Be)=>{Oe[H+","+be]=Be+1});const pt={};it.forEach(([H,be],Be)=>{pt[H+","+be]=Be+1});const Nt=[];for(let H=0;H<15;H++)for(let be=0;be<15;be++){if(H<6&&be<6||H<6&&be>8||H>8&&be<6||H>8&&be>8||H>=6&&H<=8&&be>=6&&be<=8)continue;const Be=H+","+be,vt=Pe[Be],Et=vt!==void 0&&ct.includes(vt),Wt=H===6&&be===1,Ut=H===1&&be===8,mt=H===8&&be===13,ta=H===13&&be===6,Fa=Fe[Be],Pa=We[Be],za=Oe[Be],La=pt[Be];let It="ludo-cell";Wt?It+=" cell-red-start":Ut?It+=" cell-green-start":mt?It+=" cell-yellow-start":ta?It+=" cell-blue-start":Fa?It+=" cell-red-stretch":Pa?It+=" cell-green-stretch":za?It+=" cell-yellow-stretch":La?It+=" cell-blue-stretch":Et&&(It+=" cell-safe-star");const ja=ue[Be]||[];Nt.push(`
            <div class="${It}" style="grid-row:${H+1};grid-column:${be+1}" data-pos="${Be}">
              ${Et?'<span class="cell-star-glyph">⭐</span>':""}
              ${Wt||Ut||mt||ta?'<span class="cell-arrow-glyph">➔</span>':""}
              ${ja.map(jt=>`
                <div class="ludo-token token-${jt.color} ${jt.movable?"movable":""}" data-token-id="${jt.id}" data-color="${jt.color}" title="${jt.color.toUpperCase()} Pawn ${jt.id+1}">
                  <span>${jt.id+1}</span>
                </div>
              `).join("")}
            </div>
          `)}function Ot(H,be=!1){if(be||!H)return`
            <div class="ludo-direct-number-box num-prompt" role="img" aria-label="Dice ready">
              <span class="ludo-direct-num prompt-icon" style="font-size:30px;line-height:1;">🎲</span>
            </div>
          `;const Be=Math.max(1,Math.min(6,Number(H)||1));return`
          <div class="ludo-direct-number-box num-${Be}" role="img" aria-label="Number ${Be}">
            <span class="ludo-direct-num">${Be}</span>
          </div>
        `}function _t(H,be,Be,vt,Et){const Wt=`${H}-yard`;if(!Be)return`
            <div class="ludo-yard ${Wt}">
              <div class="yard-box decorative">
                <div class="yard-title">${be} (Inactive)</div>
              </div>
            </div>
          `;const Ut=Et.filter(mt=>mt.step===56).length;return`
          <div class="ludo-yard ${Wt} ${Se===H?"yard-active-turn":""}">
            <div class="yard-box">
              <div class="yard-title">
                <span>${be}</span>
                ${Ut>0?`<span class="yard-home-badge" title="${Ut} of 4 pawns reached Home!">👑 ${Ut}/4 Home</span>`:""}
                ${vt?`<small class="yard-player-lbl">${u(vt.name)}${vt.isBot?" 🤖":""}</small>`:""}
              </div>
              <div class="yard-slots">
                ${Et.map((mt,ta)=>`
                  <div class="yard-token-slot ${mt.step===56?"slot-home":""}">
                    ${mt.step===-1?`
                      <div class="ludo-token token-${H} ${fe(H,mt)?"movable":""}" data-token-id="${mt.id}" data-color="${H}" title="${H.toUpperCase()} Pawn ${mt.id+1}">
                        <span>${mt.id+1}</span>
                      </div>
                    `:mt.step===56?`
                      <div class="ludo-token token-reached-home token-${H}" title="${H.toUpperCase()} Pawn ${mt.id+1} Reached Home! 👑">
                        <span class="home-crown-mini">👑</span>
                        <span>${mt.id+1}</span>
                      </div>
                    `:`<span class="slot-empty">${ta+1}</span>`}
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `}const Xt=we.find(H=>H.color==="red"),Zt=we.find(H=>H.color==="green"),ea=we.find(H=>H.color==="yellow"),da=we.find(H=>H.color==="blue"),ot=we.find(H=>H.color===Se)||(Se==="red"?Xt:Zt),$=ot?u(ot.name):Se.toUpperCase(),z={red:"🔴",green:"🟢",yellow:"🟡",blue:"🔵"}[Se]||"🔴",F=!!(_e&&(ve||xe.lastRoll&&xe.lastRollColor===Se)),se=ve||(F?xe.lastRoll:null),ce=pe&&!F&&e.status==="active",At=Ue(E).filter(H=>fe(E,H));return`
        <div class="ludo-arena-layout">
          <div class="ludo-board-grid">
            <!-- 1. Red Base Yard (Top-Left 6x6) -->
            ${_t("red","🔴 Red Base",ge.includes("red"),Xt,O)}

            <!-- 2. Green Base Yard (Top-Right 6x6) -->
            ${_t("green","🟢 Green Base",ge.includes("green"),Zt,K)}

            <!-- 3. Blue Base Yard (Bottom-Left 6x6) -->
            ${_t("blue","🔵 Blue Base",ge.includes("blue"),da,ee)}

            <!-- 4. Yellow Base Yard (Bottom-Right 6x6) -->
            ${_t("yellow","🟡 Yellow Base",ge.includes("yellow"),ea,x)}

            <!-- 5. Center Home Victory Zone (3x3) with celebratory crowned pawns -->
            <div class="ludo-center-home">
              <div class="home-triangle red-tri">
                ${O.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn red" title="Red Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle green-tri">
                ${K.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn green" title="Green Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle yellow-tri">
                ${x.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn yellow" title="Yellow Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle blue-tri">
                ${ee.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn blue" title="Blue Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-center-core">
                <span class="home-crown">🏆</span>
                <div class="home-finished-tokens">
                  ${[...O.filter(H=>H.step===56).map(H=>({col:"red",id:H.id})),...K.filter(H=>H.step===56).map(H=>({col:"green",id:H.id})),...x.filter(H=>H.step===56).map(H=>({col:"yellow",id:H.id})),...ee.filter(H=>H.step===56).map(H=>({col:"blue",id:H.id}))].map(H=>`
                    <div class="tok-home-champion ${H.col}" title="${H.col.toUpperCase()} Pawn ${H.id+1} Reached Home! 👑">
                      <span class="champ-crown">👑</span>
                      <span class="champ-num">${H.id+1}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            </div>

            <!-- 6. All Track Cells -->
            ${Nt.join("")}
          </div>

          <!-- Ludo Action & Interactive Dice Console -->
          <div class="ludo-interactive-console">
            <div class="ludo-dice-interactive-box">
              <div 
                class="ludo-3d-dice ${ce?"clickable":""} ${F?"just-rolled":""} border-${Se}"
                id="btn-interactive-ludo-dice"
                role="button"
                tabindex="${ce?"0":"-1"}"
                title="${ce?"Tap dice to roll!":pe?"Choose a pawn to move":F?`${$} rolled ${se}`:`Waiting for ${$} to roll`}"
                style="${ce?"cursor:pointer;touch-action:manipulation;":""}"
              >
                ${Ot(se,!F)}
              </div>
            </div>

            <div class="ludo-console-status-pane">
              <div class="ludo-turn-indicator-bar">
                <span class="ludo-turn-dot ${Se}"></span>
                <span class="ludo-turn-player-tag">
                  <strong>${$}</strong> (${Se.toUpperCase()})
                </span>
                ${pe?'<span class="badge green" style="font-size:10px;padding:2px 6px;">YOUR TURN</span>':`<span class="badge blue" style="font-size:10px;padding:2px 6px;">OPPONENT'S TURN</span>`}
              </div>

              <div class="ludo-guidance-message ${pe&&F?"highlight":""}">
                ${pe&&!F&&e.status==="active"?"👉 It is your turn! <strong>Click the dice</strong> to roll!":pe&&F&&e.status==="active"?At.length>0?At.length===1?`🎲 Rolled <strong>${se}</strong>! Auto-advancing single pawn...`:`🎲 Rolled <strong>${se}</strong>! Tap your <strong>glowing pawn</strong> to move!`:`🎲 Rolled <strong>${se}</strong>. No legal moves possible — turn passing...`:e.status==="active"?F?`🎲 ${z} <strong>${$}</strong> rolled <strong>${se}</strong>!`:`⏳ Waiting for <strong>${$}</strong> to roll the dice...`:"🏁 Match Concluded"}
              </div>

              <div class="ludo-last-action-caption">
                ${u(xe.lastActionText||"Match live!")}
              </div>
            </div>
          </div>
        </div>
      `}function Xe(ie){const me=e.gameState||{},Re=me.players||e.players||[],xe=(t?._id||t?.id||"").toString(),ge=String(me.drawerUserId||"")===xe,we=me.phase||"choosing",He=me.scores||{},Ue=Array.isArray(me.guessedUserIds)?me.guessedUserIds:[],O=Ue.includes(xe),K=we==="drawing"&&me.roundEndsAt?Math.max(0,Math.ceil((me.roundEndsAt-Date.now())/1e3)):0,x=["#111827","#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#ec4899","#92400e","#ffffff"],ee=ge?me.secretWord?`Draw: <strong style="color:#60a5fa;letter-spacing:1px;">${u(me.secretWord.toUpperCase())}</strong>`:"Choose a word":O&&me.secretWord?`Guessed: <strong style="color:#10b981;letter-spacing:1px;">${u(me.secretWord.toUpperCase())}</strong>`:me.maskedWord?`<span style="letter-spacing:3px;font-weight:800;font-family:monospace;">${u(me.maskedWord)}</span> <small style="opacity:0.7;">(${me.wordLength||0})</small>`:"Waiting for drawer...";return`
        <div class="scribble-arena-wrap">
          <div class="scribble-top-bar">
            <div class="scribble-round-pill">Turn ${me.turnNumber||1}/${me.totalTurns||Re.length*2}</div>
            <div class="scribble-word-pill">${ee}</div>
            <div class="scribble-timer-pill" id="scribble-timer-display">${we==="drawing"?`⏱️ ${K}s`:we==="choosing"?"🤔 Choosing...":"🏁 Done"}</div>
          </div>

          <div class="scribble-players-strip">
            ${Re.map(te=>{const Ge=String(te.userId||""),E=Ge===String(me.drawerUserId||""),Se=Ue.includes(Ge),pe=Number(He[Ge]||0);return`
                <div class="scribble-player-chip ${E?"is-drawing":""} ${Se?"is-guessed":""}">
                  <span class="scribble-p-name">${E?"✏️ ":Se?"✅ ":""}${u(te.name)}</span>
                  <span class="scribble-p-score">${pe} pts</span>
                </div>
              `}).join("")}
          </div>

          <div class="scribble-main-grid">
            <div class="scribble-canvas-col">
              <div class="scribble-canvas-box">
                <canvas id="scribble-canvas" width="640" height="400"></canvas>
                ${we==="choosing"&&e.status==="active"?`
                  <div class="scribble-overlay">
                    ${ge?`
                      <div class="scribble-choice-card">
                        <h4>🎨 Pick a word to draw</h4>
                        <div class="scribble-choice-btns">
                          ${(me.wordChoices||[]).map(te=>`
                            <button type="button" class="scribble-word-choice-btn" data-word="${u(te)}">${u(te)}</button>
                          `).join("")}
                        </div>
                      </div>
                    `:`
                      <div class="scribble-choice-card">
                        <h4>⏳ ${u(me.drawerName||"Drawer")} is choosing a word...</h4>
                        <p style="margin:6px 0 0;font-size:12.5px;opacity:0.8;">Get ready to guess in the chat!</p>
                      </div>
                    `}
                  </div>
                `:""}
              </div>

              ${ge&&we==="drawing"&&e.status==="active"?`
                <div class="scribble-tools-bar">
                  <div class="scribble-color-row">
                    ${x.map(te=>`
                      <button type="button" class="scribble-color-btn ${ke===te?"active":""}" data-color="${te}" style="background:${te};${te==="#ffffff"?"border:1px solid #94a3b8;":""}" title="${te==="#ffffff"?"Eraser":te}"></button>
                    `).join("")}
                  </div>
                  <div class="scribble-action-row">
                    <button type="button" class="scribble-tool-btn ${Z===3?"active":""}" data-size="3">S</button>
                    <button type="button" class="scribble-tool-btn ${Z===6?"active":""}" data-size="6">M</button>
                    <button type="button" class="scribble-tool-btn ${Z===12?"active":""}" data-size="12">L</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-undo">↩️ Undo</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-clear">🗑️ Clear</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-skip">⏭️ Skip</button>
                  </div>
                </div>
              `:`
                <div class="scribble-status-note">${u(me.lastActionText||"Draw & guess live!")}</div>
              `}
            </div>

            <div class="scribble-chat-col">
              <div class="scribble-chat-header">💬 Live Guesses</div>
              <div class="scribble-chat-feed" id="scribble-chat-feed">
                ${(me.guesses||[]).length===0?'<div class="scribble-chat-empty">Type your guess below when drawing starts!</div>':(me.guesses||[]).map(te=>`
                    <div class="scribble-guess-msg ${te.isCorrect?"is-correct":""}">
                      <strong>${u(te.name)}:</strong> ${u(te.text)}
                    </div>
                  `).join("")}
              </div>
              <form id="scribble-guess-form" class="scribble-guess-form">
                <input type="text" id="scribble-guess-input" class="bonding-input" placeholder="${ge?"You are drawing...":O?"You guessed it! ✅":"Type your guess..."}" ${ge||O||we!=="drawing"||e.status!=="active"?"disabled":""} autocomplete="off" />
                <button type="submit" class="bonding-btn-primary" ${ge||O||we!=="drawing"||e.status!=="active"?"disabled":""} style="padding:8px 12px;">Send</button>
              </form>
            </div>
          </div>
        </div>
      `}function et(ie,me,Re){const xe=n.querySelector("#btn-close-arena");xe&&(xe.onclick=Q);const ge=n.querySelector("#btn-sidebar-leave");ge&&(ge.onclick=Q);const we=n.querySelector("#btn-arena-settings");we&&(we.onclick=()=>{A(`🎮 ${e.gameTitle} • Code ${(e._id||"7370").slice(-4).toUpperCase()} • Audio & Visual cues enabled`,"info")});const He=n.querySelector("#btn-arena-resign");He&&(He.onclick=async()=>{if(confirm("Are you sure you want to resign this match?"))try{He.disabled=!0,await Ae(`/bonding/matches/${o}/action`,{action:"resign"}),await oe(),re()}catch(E){A(E.message||"Resign failed","error"),He.disabled=!1}});const Ue=n.querySelector("#btn-arena-draw");Ue&&(Ue.onclick=async()=>{try{await Ae(`/bonding/matches/${o}/action`,{action:"offer_draw"}),A("Draw offer sent to opponent","info"),await oe(),re()}catch(E){A(E.message||"Draw offer failed","error")}});const O=n.querySelector("#btn-confirm-accept-draw");O&&(O.onclick=async()=>{try{await Ae(`/bonding/matches/${o}/action`,{action:"accept_draw"}),A("Draw agreed!","info"),await oe(),re()}catch(E){A(E.message,"error")}});const K=n.querySelector("#btn-confirm-decline-draw");K&&(K.onclick=async()=>{try{await Ae(`/bonding/matches/${o}/action`,{action:"decline_draw"}),await oe(),re()}catch(E){A(E.message,"error")}}),[n.querySelector("#btn-arena-delete-match"),n.querySelector("#btn-arena-delete-match-ended")].filter(Boolean).forEach(E=>{E.onclick=async()=>{if(confirm("Are you sure you want to permanently delete this match?"))try{E.disabled=!0,await ut(`/bonding/matches/${o}`),A("Match deleted","success"),Q(),k==="lounge_games"&&await i()}catch(Se){A(Se.message||"Failed to delete match","error"),E.disabled=!1}}});const ee=n.querySelector("#btn-arena-rematch-action");ee&&(ee.onclick=async()=>{try{ee.disabled=!0,ee.textContent="Requesting...";const E=await Ae(`/bonding/matches/${o}/action`,{action:"rematch_request"});E.match&&(e=E.match,h=_(E.match),re(),A("Rematch request sent! Waiting for opponent ⚔️","info"))}catch(E){A(E.message||"Rematch request failed","error"),ee.disabled=!1,ee.textContent="🔄 Request Rematch"}});const te=n.querySelector("#btn-arena-accept-rematch");te&&(te.onclick=async()=>{try{te.disabled=!0,te.textContent="Starting...";const E=await Ae(`/bonding/matches/${o}/action`,{action:"rematch_accept"});E.match&&(e=E.match,h=_(E.match),A("Rematch started! Same game is live ⚔️","success"),re())}catch(E){A(E.message||"Could not accept rematch","error"),te.disabled=!1}});const Ge=n.querySelector("#btn-arena-decline-rematch");if(Ge&&(Ge.onclick=async()=>{try{await Ae(`/bonding/matches/${o}/action`,{action:"rematch_decline"}),A("Rematch declined","info"),Q()}catch{Q()}}),e.gameType==="dotsboxes"&&ie&&e.status==="active"&&n.querySelectorAll(".dots-line.clickable").forEach(E=>{E.onclick=async()=>{const Se=E.dataset.type,pe=E.dataset.r,_e=E.dataset.c;try{E.style.opacity="0.5";const ve=await Ae(`/bonding/matches/${o}/move`,{type:Se,r:pe,c:_e});e=ve,h=_(ve),re()}catch(ve){E.style.opacity="1",A(ve.message||"Failed to draw line","error")}}}),e.gameType==="chess"&&ie&&e.status==="active"){const E=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Se=new _a(E),pe=Re.assignedRole==="white"?"w":"b";n.querySelectorAll(".chess-sq").forEach(_e=>{_e.onclick=async()=>{const ve=_e.dataset.square;if(s){if(s===ve){s=null,g=[],re();return}if(g.includes(ve)){const Me=Se.get(s);let Ee;Me&&Me.type==="p"&&(ve.endsWith("8")||ve.endsWith("1"))&&(Ee=prompt("Pawn Promotion! Choose: q (Queen), r (Rook), b (Bishop), n (Knight)","q")||"q");try{const Y={from:s,to:ve,promotion:Ee?Ee.toLowerCase():void 0};s=null,g=[],e=await Ae(`/bonding/matches/${o}/move`,{move:Y}),re()}catch(Y){A(Y.message||"Illegal chess move","error"),s=null,g=[],re()}return}}const ze=Se.get(ve);ze&&ze.color===pe?(s=ve,g=Se.moves({square:ve,verbose:!0}).map(Ee=>Ee.to),re()):(s=null,g=[],re())}})}if(e.gameType==="tictactoe"&&ie&&e.status==="active"&&n.querySelectorAll(".ttt-cell.empty").forEach(E=>{E.onclick=async()=>{const Se=E.dataset.cellIdx;try{E.style.opacity="0.5",e=await Ae(`/bonding/matches/${o}/move`,{cellIndex:Number(Se)}),re()}catch(pe){A(pe.message||"Invalid move","error")}}}),e.gameType==="ludo"&&e.status==="active"){const E=e.gameState||{},Se=!!E.rolled,pe=E.turnColor||e.turn||"red",_e=!!(Se&&(E.dice||E.lastRoll&&E.lastRollColor===pe)),ve=t?._id||t?.id,ze=E.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],Me=ve&&e.player1.userId.toString()===ve.toString(),Y=(ze.find(ue=>ue.userId&&ue.userId.toString()===ve?.toString())||(Me?ze[0]:ze[1]))?.color||(Me?"red":"green"),it=Y===pe&&e.status==="active",ct=ze.find(ue=>ue.color===pe)||(pe==="red"?e.player1:e.player2),le=u(ct?.name||(pe==="red"?"Player 1":"Player 2")),fe=n.querySelector("#btn-interactive-ludo-dice");if(fe){const ue=async Te=>{if(Te&&(Te.preventDefault(),Te.stopPropagation()),!it){A(`${le}'s turn right now`,"info");return}if(_e){A("Dice already rolled! Tap your glowing pawn to move.","info");return}if(e.status!=="active"){A("Match has ended","info");return}if(W||fe.dataset.rolling==="true")return;W=!0,L=Date.now(),fe.dataset.rolling="true",fe.classList.add("rolling");let Pe=0;const Fe=setInterval(()=>{Pe++;const We=Math.floor(Math.random()*6)+1;fe.innerHTML=renderNumberDisplay(We),Pe>=4&&clearInterval(Fe)},50);try{const We=await Ae(`/bonding/matches/${o}/move`,{action:"roll"});clearInterval(Fe),e=We,h=_(We),re()}catch(We){clearInterval(Fe),A(We.message||"Failed to roll dice","error"),fe&&(delete fe.dataset.rolling,fe.classList.remove("rolling"))}finally{W=!1}};fe.onclick=ue,fe.onkeydown=Te=>{(Te.key==="Enter"||Te.key===" ")&&(Te.preventDefault(),ue(Te))}}if(it&&_e){const Te=(E.tokens||{})[Y]||[],Pe=E.dice||E.lastRoll||0,Fe=Te.filter(We=>We.step===-1&&Pe===6||We.step>=0&&We.step+Pe<=56);if(Fe.length===1&&!G){G=!0;const We=Fe[0];c&&clearTimeout(c),c=setTimeout(async()=>{try{const Oe=await Ae(`/bonding/matches/${o}/move`,{action:"move",tokenId:Number(We.id)});e=Oe,h=_(Oe),G=!1,re()}catch(Oe){G=!1,A(Oe.message||"Auto-move failed","error")}},400)}}it&&Se&&n.querySelectorAll(".ludo-token.movable").forEach(ue=>{ue.onclick=async Te=>{Te.stopPropagation();const Pe=ue.dataset.tokenId;try{ue.style.opacity="0.5";const Fe=await Ae(`/bonding/matches/${o}/move`,{action:"move",tokenId:Number(Pe)});e=Fe,h=_(Fe),re()}catch(Fe){A(Fe.message||"Invalid token move","error"),ue.style.opacity="1"}}})}if(e.gameType==="scribble"){const E=e.gameState||{},Se=(t?._id||t?.id||"").toString(),pe=String(E.drawerUserId||"")===Se,_e=E.phase||"choosing";n.querySelectorAll(".scribble-word-choice-btn").forEach(le=>{le.onclick=async()=>{try{le.disabled=!0;const fe=await Ae(`/bonding/matches/${o}/move`,{action:"choose_word",word:le.dataset.word});e=fe,h=_(fe),P=!1,re()}catch(fe){A(fe.message||"Failed to choose word","error"),le.disabled=!1}}});const ve=n.querySelector("#scribble-canvas");if(ve){let fe=function(ue=null){le.fillStyle="#ffffff",le.fillRect(0,0,ve.width,ve.height);const Te=[...E.strokes||[],...ue?[ue]:[]];for(const Pe of Te)if(!(!Pe||!Array.isArray(Pe.points)||Pe.points.length===0)){if(le.strokeStyle=Pe.color||"#111827",le.lineWidth=Number(Pe.size)||4,le.lineCap="round",le.lineJoin="round",le.beginPath(),Pe.points.forEach((Fe,We)=>{const Oe=(Number(Fe[0])||0)*ve.width,pt=(Number(Fe[1])||0)*ve.height;We===0?le.moveTo(Oe,pt):le.lineTo(Oe,pt)}),Pe.points.length===1){const Fe=(Number(Pe.points[0][0])||0)*ve.width,We=(Number(Pe.points[0][1])||0)*ve.height;le.lineTo(Fe+.1,We+.1)}le.stroke()}};const le=ve.getContext("2d");if(fe(),pe&&_e==="drawing"&&e.status==="active"){let Te=function(Oe){const pt=ve.getBoundingClientRect(),Nt=Oe.touches?Oe.touches[0].clientX:Oe.clientX,Ot=Oe.touches?Oe.touches[0].clientY:Oe.clientY;return[Math.min(1,Math.max(0,(Nt-pt.left)/pt.width)),Math.min(1,Math.max(0,(Ot-pt.top)/pt.height))]},Pe=function(Oe){Oe.preventDefault(),ye=!0,ue=[Te(Oe)],fe({color:ke,size:Z,points:ue})},Fe=function(Oe){ye&&(Oe.preventDefault(),ue.push(Te(Oe)),fe({color:ke,size:Z,points:ue}))},ue=[];async function We(){if(!ye)return;ye=!1;const Oe=ue.slice();if(ue=[],Oe.length>0)try{const pt=await Ae(`/bonding/matches/${o}/move`,{action:"stroke",stroke:{color:ke,size:Z,points:Oe}});e=pt,h=_(pt)}catch{}}ve.onmousedown=Pe,ve.onmousemove=Fe,window.addEventListener("mouseup",We,{once:!0}),ve.onmouseleave=()=>{ye&&We()},ve.ontouchstart=Pe,ve.ontouchmove=Fe,ve.ontouchend=We}}n.querySelectorAll(".scribble-color-btn").forEach(le=>{le.onclick=()=>{ke=le.dataset.color||"#111827",n.querySelectorAll(".scribble-color-btn").forEach(fe=>fe.classList.toggle("active",fe===le))}}),n.querySelectorAll(".scribble-tool-btn[data-size]").forEach(le=>{le.onclick=()=>{Z=Number(le.dataset.size)||4,n.querySelectorAll(".scribble-tool-btn[data-size]").forEach(fe=>fe.classList.toggle("active",fe===le))}});const ze=n.querySelector("#btn-scribble-undo");ze&&(ze.onclick=async()=>{const le=await Ae(`/bonding/matches/${o}/move`,{action:"undo"});e=le,h=_(le),re()});const Me=n.querySelector("#btn-scribble-clear");Me&&(Me.onclick=async()=>{const le=await Ae(`/bonding/matches/${o}/move`,{action:"clear"});e=le,h=_(le),re()});const Ee=n.querySelector("#btn-scribble-skip");Ee&&(Ee.onclick=async()=>{const le=await Ae(`/bonding/matches/${o}/move`,{action:"skip_turn"});e=le,h=_(le),re()});const Y=n.querySelector("#scribble-chat-feed");Y&&(Y.scrollTop=Y.scrollHeight);const it=n.querySelector("#scribble-guess-form"),ct=n.querySelector("#scribble-guess-input");it&&ct&&(it.onsubmit=async le=>{le.preventDefault();const fe=ct.value.trim();if(fe){ct.value="";try{const ue=await Ae(`/bonding/matches/${o}/move`,{action:"guess",text:fe});e=ue,h=_(ue),re()}catch(ue){A(ue.message||"Guess failed","error")}}}),de&&clearInterval(de),_e==="drawing"&&E.roundEndsAt&&e.status==="active"&&(de=setInterval(async()=>{const le=n.querySelector("#scribble-timer-display"),fe=Math.max(0,Math.ceil((E.roundEndsAt-Date.now())/1e3));if(le&&(le.textContent=`⏱️ ${fe}s`),fe<=0&&!P){P=!0,clearInterval(de);try{const ue=await Ae(`/bonding/matches/${o}/move`,{action:"tick_timeout"});e=ue,h=_(ue),P=!1,re()}catch{P=!1}}},1e3))}}re()}function j(){if(!p||p.type==="direct")return;const o=r.querySelector("#bonding-modals-root"),n=L=>L==="employee"||L==="admin"||L==="superadmin",e=p.members||[],s=new Set(e.map(L=>L.userId?.toString())),g=D.filter(L=>n(L.role)&&!s.has(L._id.toString()));o.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>👥 Group Members · ${u(p.name)}</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>

          <div class="bonding-modal-body">
            <!-- Add New Member Section -->
            <div class="bonding-form-section">
              <label class="bonding-form-label">Add Colleague to this Group (Employees & Admins only):</label>
              <div class="bonding-add-member-row">
                <select id="sel-add-colleague" class="bonding-select">
                  <option value="">Select an employee or admin to add...</option>
                  ${g.map(L=>`
                    <option value="${L._id}">${u(L.name)} (${u(L.role==="superadmin"?"Superadmin":L.role==="admin"?"Admin":"Employee")})</option>
                  `).join("")}
                </select>
                <button class="bonding-btn-primary" id="btn-submit-add-member" ${g.length===0?"disabled":""}>
                  Add to Group
                </button>
              </div>
              ${g.length===0?'<div class="bonding-hint-text">All active employees and administrators are already members of this group!</div>':""}
            </div>

            <!-- Current Members List -->
            <div class="bonding-form-section" style="margin-top: 20px;">
              <label class="bonding-form-label">Current Members (${e.length}):</label>
              <div class="bonding-members-list">
                ${e.map(L=>{const _=t?._id||t?.id,oe=_&&L.userId&&L.userId.toString()===_.toString(),ye=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(_),ke=d==="superadmin"||t?.role==="superadmin",Z=ye||ke;return`
                    <div class="bonding-member-item">
                      <div class="bonding-member-left">
                        <div class="bonding-member-avatar">${(L.name||"U").slice(0,1).toUpperCase()}</div>
                        <div class="bonding-member-info">
                          <span class="bonding-member-name">${u(L.name)} ${oe?'<span class="you-badge">(You)</span>':""}</span>
                          <span class="bonding-member-role">${u(L.role||"Member")}</span>
                        </div>
                      </div>
                      <div class="bonding-member-actions">
                        ${oe?`
                          <button class="bonding-btn-danger btn-leave-group-action" data-user-id="${L.userId}">
                            🚪 Leave Group
                          </button>
                        `:Z?`
                          <button class="bonding-btn-danger btn-remove-member" data-user-id="${L.userId}" data-name="${u(L.name)}">
                            Remove
                          </button>
                        `:""}
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>

            ${(()=>{const L=t?._id||t?.id,_=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(L),oe=d==="superadmin"||t?.role==="superadmin";return _||oe?`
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""};const h=o.querySelector("#btn-modal-delete-group");h&&(h.onclick=()=>{o.innerHTML="",y()});const c=o.querySelector("#btn-modal-leave-group");c&&(c.onclick=()=>{o.innerHTML="",N()}),o.querySelectorAll(".btn-leave-group-action").forEach(L=>{L.onclick=()=>{o.innerHTML="",N()}});const G=o.querySelector("#btn-submit-add-member");G&&(G.onclick=async()=>{const _=o.querySelector("#sel-add-colleague").value;if(!_){A("Please select a colleague to add","warning");return}try{G.disabled=!0,G.textContent="Adding...";const oe=await oa(`/bonding/channels/${p._id}/members`,{action:"add",userIds:[_]});A("Colleague added to group! 🎉","success"),p=oe.channel,o.innerHTML="",await Qe(p._id),Ke()}catch(oe){A(oe.message||"Failed to add member","error"),G.disabled=!1,G.textContent="Add to Group"}}),o.querySelectorAll(".btn-remove-member").forEach(L=>{L.onclick=async()=>{const _=L.dataset.userId,oe=L.dataset.name;if(confirm(`Are you sure you want to remove ${oe} from this group?`))try{L.disabled=!0;const ye=await oa(`/bonding/channels/${p._id}/members`,{action:"remove",userId:_});A(`${oe} removed from group`,"info"),p=ye.channel,o.innerHTML="",await Qe(p._id),Ke()}catch(ye){A(ye.message||"Failed to remove member","error"),L.disabled=!1}}})}async function N(){if(!p||p.type==="direct")return;const o=p.name;if(confirm(`Are you sure you want to leave the group "${o}"?`))try{await Ae(`/bonding/channels/${p._id}/leave`,{}),A(`You left "${o}"`,"info"),m=await Je("/bonding/channels").catch(()=>[]),p=m.find(e=>e.type==="group")||m[0]||null,lt(),Ke(),p&&await Qe(p._id)}catch(e){A(e.message||"Failed to leave group","error")}}async function y(){if(!p||p.type==="direct")return;const o=p.name;if(confirm(`Are you sure you want to delete the group "${o}"?

All messages in this lounge will be deleted.`))try{await ut(`/bonding/channels/${p._id}`),A(`Group "${o}" deleted successfully`,"success"),m=await Je("/bonding/channels").catch(()=>[]),p=m.find(e=>e.type==="group")||m[0]||null,lt(),Ke(),p&&await Qe(p._id)}catch(e){A(e.message||"Failed to delete group","error")}}function M(){const o=r.querySelector("#bonding-modals-root"),n=g=>g==="employee"||g==="admin"||g==="superadmin",e=D.filter(g=>!g.isSelf&&n(g.role));o.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>💬 Start a Personal Direct Chat</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>
          <div class="bonding-modal-body">
            <p class="bonding-hint-text">Choose any employee or administrator to start a 1-on-1 private conversation.</p>
            <div class="bonding-user-pick-list">
              ${e.map(g=>`
                <div class="bonding-user-pick-item" data-user-id="${g._id}" data-name="${u(g.name)}">
                  <div class="bonding-member-avatar">${g.name.slice(0,1).toUpperCase()}</div>
                  <div class="bonding-user-pick-info">
                    <span class="user-pick-name">${u(g.name)}</span>
                    <span class="user-pick-role">${u(g.role==="superadmin"?"Superadmin":g.role==="admin"?"Admin":"Employee")} · ${u(g.email||"")}</span>
                  </div>
                  <button class="bonding-btn-primary">Chat Now</button>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""},o.querySelectorAll(".bonding-user-pick-item").forEach(g=>{g.onclick=async()=>{const h=g.dataset.userId;try{const c=await Ae("/bonding/channels",{type:"direct",targetUserId:h});o.innerHTML="",m=await Je("/bonding/channels"),p=m.find(G=>G._id===c._id)||c,lt(),Ke(),await Qe(p._id)}catch(c){A(c.message||"Failed to open personal chat","error")}}})}function R(){const o=r.querySelector("#bonding-modals-root"),n=c=>c==="employee"||c==="admin"||c==="superadmin",e=D.filter(c=>!c.isSelf&&n(c.role));o.innerHTML=`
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
                ${e.map(c=>`
                  <label class="bonding-check-label">
                    <input type="checkbox" class="new-group-member-chk" value="${c._id}" />
                    <span>${u(c.name)} (${u(c.role==="superadmin"?"Superadmin":c.role==="admin"?"Admin":"Employee")})</span>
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""},o.querySelector("#btn-cancel-create-grp").onclick=()=>{o.innerHTML=""};let s="👥";const g=o.querySelectorAll(".avatar-opt");g.forEach(c=>{c.onclick=()=>{g.forEach(G=>G.classList.remove("active")),c.classList.add("active"),s=c.textContent.trim()}});const h=o.querySelector("#btn-confirm-create-grp");h.onclick=async()=>{const c=o.querySelector("#new-group-name"),G=o.querySelector("#new-group-desc"),W=c.value.trim();if(!W){A("Please enter a group name","warning"),c.focus();return}const L=o.querySelectorAll(".new-group-member-chk:checked"),_=Array.from(L).map(oe=>oe.value);try{h.disabled=!0,h.textContent="Creating...";const oe=await Ae("/bonding/channels",{type:"group",name:W,description:G.value.trim(),avatar:s,memberIds:_});A(`Group "${W}" created! 🎉`,"success"),o.innerHTML="",m=await Je("/bonding/channels"),p=m.find(ye=>ye._id===oe._id)||oe,lt(),Ke(),await Qe(p._id)}catch(oe){A(oe.message||"Failed to create group","error"),h.disabled=!1,h.textContent="Create Group 🎉"}}}function b(o,n){const e=document.querySelector(".bonding-chat-emoji-palette");if(e){e.remove();return}const s=[{name:"Smileys & Faces",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","😊","😇","🙂","😉","😍","🥰","😘","😋","😎","🤔","🤨","😐","😴","🤯","🥳","🥺"]},{name:"Hands & People",icon:"👍",emojis:["👍","👎","👏","🙌","👐","🤝","✌️","🤞","🤟","🤘","🤙","👈","👉","👆","👇","💪","🫡","🙏","🙋","🙆"]},{name:"Celebration & Work",icon:"🎉",emojis:["🎉","🎊","🔥","✨","💯","🚀","🎯","🏆","🥇","⭐","🌟","💡","📌","💼","📊","📈","⏱️","⏳","✅","❌","⚡"]},{name:"Break & Fun",icon:"☕",emojis:["☕","🍵","🍕","🍔","🍟","🎂","🍰","🍩","🍿","🍺","🍻","🎮","🎲","🎯","🧩","🎵","🏖️","⚽","❤️","💖","💙"]}];let g=0;const h=document.createElement("div");h.className="bonding-chat-emoji-palette";function c(){const L=s[g];h.innerHTML=`
        <div class="emoji-palette-tabs">
          ${s.map((_,oe)=>`
            <button class="emoji-tab-btn ${oe===g?"active":""}" data-cat-idx="${oe}" title="${_.name}">
              ${_.icon}
            </button>
          `).join("")}
        </div>
        <div class="emoji-palette-header">
          <span>${L.name}</span>
          <button class="emoji-palette-close" type="button">&times;</button>
        </div>
        <div class="emoji-palette-grid">
          ${L.emojis.map(_=>`
            <button class="chat-emoji-cell" data-e="${_}" type="button">${_}</button>
          `).join("")}
        </div>
      `,h.querySelectorAll(".emoji-tab-btn").forEach(_=>{_.onclick=oe=>{oe.stopPropagation(),g=Number(_.dataset.catIdx),c()}}),h.querySelector(".emoji-palette-close").onclick=_=>{_.stopPropagation(),h.remove()},h.querySelectorAll(".chat-emoji-cell").forEach(_=>{_.onclick=oe=>{oe.stopPropagation(),n(_.dataset.e),h.remove()}})}c();const G=o.getBoundingClientRect();h.style.position="fixed",h.style.bottom=`${window.innerHeight-G.top+8}px`,h.style.left=`${Math.max(12,Math.min(window.innerWidth-300,G.left-40))}px`,document.body.appendChild(h);const W=L=>{!h.contains(L.target)&&L.target!==o&&!o.contains(L.target)&&(h.remove(),document.removeEventListener("click",W))};setTimeout(()=>document.addEventListener("click",W),10)}function q(o,n){const e=document.querySelector(".bonding-emoji-popup");e&&e.remove();const s=["👍","❤️","🔥","😂","🎉","👏","🎯","✨","🙌","💯","🚀","💡"],g=document.createElement("div");g.className="bonding-emoji-popup",g.innerHTML=s.map(G=>`<button class="emoji-opt-btn" data-e="${G}">${G}</button>`).join("");const h=o.getBoundingClientRect();g.style.top=`${h.bottom+window.scrollY+6}px`,g.style.left=`${h.left+window.scrollX}px`,document.body.appendChild(g),g.querySelectorAll(".emoji-opt-btn").forEach(G=>{G.onclick=W=>{W.stopPropagation(),n(G.dataset.e),g.remove()}});const c=G=>{g.contains(G.target)||(g.remove(),document.removeEventListener("click",c))};setTimeout(()=>document.addEventListener("click",c),10)}function C(o){if(!o)return"";try{return new Date(o).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch{return""}}}function fi(){const r=document.getElementById("ci360-bonding-styles");r&&r.remove();const a=document.createElement("style");a.id="ci360-bonding-styles",a.textContent=`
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

    /* Scribble Draw & Guess Arena */
    .scribble-arena-wrap { display: flex; flex-direction: column; gap: 10px; width: 100%; }
    .scribble-top-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; background: rgba(255,255,255,0.05); padding: 8px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); }
    .scribble-round-pill, .scribble-timer-pill { font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: rgba(59,130,246,0.16); color: #93c5fd; }
    .scribble-word-pill { font-size: 14px; font-weight: 600; color: #f8fafc; }
    .scribble-players-strip { display: flex; flex-wrap: wrap; gap: 8px; }
    .scribble-player-chip { display: flex; align-items: center; gap: 8px; padding: 5px 10px; border-radius: 8px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); font-size: 12px; }
    .scribble-player-chip.is-drawing { border-color: #3b82f6; background: rgba(59,130,246,0.15); }
    .scribble-player-chip.is-guessed { border-color: #10b981; background: rgba(16,185,129,0.15); }
    .scribble-p-score { font-weight: 800; color: #fbbf24; }
    .scribble-main-grid { display: grid; grid-template-columns: 1fr 240px; gap: 12px; align-items: stretch; }
    .scribble-canvas-col { display: flex; flex-direction: column; gap: 8px; }
    .scribble-canvas-box { position: relative; background: #ffffff; border-radius: 10px; overflow: hidden; border: 2px solid rgba(255,255,255,0.18); }
    #scribble-canvas { width: 100%; height: auto; display: block; cursor: crosshair; touch-action: none; }
    .scribble-overlay { position: absolute; inset: 0; background: rgba(15,23,42,0.86); display: flex; align-items: center; justify-content: center; padding: 16px; }
    .scribble-choice-card { text-align: center; color: #f8fafc; max-width: 360px; }
    .scribble-choice-card h4 { margin: 0 0 12px; font-size: 16px; }
    .scribble-choice-btns { display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; }
    .scribble-word-choice-btn { padding: 8px 16px; border-radius: 8px; border: 1px solid #3b82f6; background: rgba(59,130,246,0.2); color: #fff; font-weight: 700; cursor: pointer; font-size: 13.5px; }
    .scribble-word-choice-btn:hover { background: #3b82f6; }
    .scribble-tools-bar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; background: rgba(255,255,255,0.04); padding: 6px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); }
    .scribble-color-row, .scribble-action-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
    .scribble-color-btn { width: 22px; height: 22px; border-radius: 50%; border: 2px solid transparent; cursor: pointer; }
    .scribble-color-btn.active { border-color: #60a5fa; transform: scale(1.15); }
    .scribble-tool-btn { padding: 4px 8px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.06); color: #f8fafc; font-size: 11.5px; font-weight: 700; cursor: pointer; }
    .scribble-tool-btn.active { background: #3b82f6; border-color: #3b82f6; }
    .scribble-status-note { font-size: 12px; color: var(--text-3); padding: 4px 2px; }
    .scribble-chat-col { display: flex; flex-direction: column; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; overflow: hidden; max-height: 410px; }
    .scribble-chat-header { padding: 8px 10px; font-size: 12.5px; font-weight: 700; border-bottom: 1px solid rgba(255,255,255,0.08); }
    .scribble-chat-feed { flex: 1; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 5px; font-size: 12px; min-height: 160px; }
    .scribble-chat-empty { color: var(--text-3); text-align: center; padding: 20px 8px; }
    .scribble-guess-msg { padding: 4px 7px; border-radius: 6px; background: rgba(255,255,255,0.04); word-break: break-word; }
    .scribble-guess-msg.is-correct { background: rgba(16,185,129,0.2); color: #6ee7b7; font-weight: 700; }
    .scribble-guess-form { display: flex; gap: 6px; padding: 8px; border-top: 1px solid rgba(255,255,255,0.08); }
    .scribble-guess-form .bonding-input { flex: 1; min-width: 0; font-size: 12.5px; padding: 7px 10px; }
    @media (max-width: 780px) {
      .scribble-main-grid { grid-template-columns: 1fr; }
      .scribble-chat-col { max-height: 220px; }
    }

    `,document.head.appendChild(a)}function Ea(r){if(!r)return"";const a=u(r),t=/(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;return a.replace(t,d=>`<a href="${d}" target="_blank" rel="noopener noreferrer" class="ci-360-inline-link">${d} ↗</a>`)}const xa=[{key:"To Do",label:"To Do",badgeClass:"todo"},{key:"Content",label:"Content",badgeClass:"content"},{key:"Design",label:"Design",badgeClass:"design"},{key:"Under Review",label:"Under Review",badgeClass:"review"},{key:"Ready to Leave",label:"Ready to Leave",badgeClass:"ready"}],Bt=[{key:"Task",label:"Task",icon:"📝",slug:"task"},{key:"Bug",label:"Bug",icon:"🐛",slug:"bug"},{key:"Feature",label:"Feature",icon:"✨",slug:"feature"},{key:"Internal",label:"Internal",icon:"🏢",slug:"internal"},{key:"Infrastructure",label:"Infrastructure",icon:"⚙️",slug:"infrastructure"},{key:"Client Request",label:"Client Request",icon:"💼",slug:"client-request"},{key:"General",label:"General",icon:"📌",slug:"general"}],Yt=[{key:"Critical",label:"Critical",icon:"🔴 ⬆⬆",color:"#ef4444"},{key:"High",label:"High",icon:"🟠 ⬆",color:"#f97316"},{key:"Medium",label:"Medium",icon:"🟡 〓",color:"#eab308"},{key:"Low",label:"Low",icon:"🟢 ⬇",color:"#22c55e"}];async function yi(r,a={}){const{userRole:t="employee",currentUser:d=null,initialTicketId:k=null}=a,m=t==="superadmin"||t==="admin";if(t==="client"||d&&d.role==="client"){r.innerHTML=`
      <div style="padding:40px;text-align:center;color:#ef4444;font-size:16px;font-weight:700;">
        ⛔ Access Denied: Support Tickets are internal to company staff only.
      </div>
    `;return}let p=[],D={},l=[],J=[],B={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:a.initialJobId||"all",myIssuesOnly:!1},U=null,V="comments",X=!1;r.innerHTML=`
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
            ${Bt.map(v=>`<option value="${v.key}">${v.icon} ${v.label}</option>`).join("")}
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
  `,await Promise.all([ft(),st(),kt(),zt()]),wt(),St(),Qe(),Ke(),k&&$t(k);const ne=setInterval(()=>{if(!document.contains(r)){clearInterval(ne);return}!(r.querySelector(".dragging")||r.querySelector("input:focus")||r.querySelector("textarea:focus"))&&!U&&Ce()},12e3),qe=()=>{document.contains(r)&&!U&&Ce()};window.addEventListener("focus",qe);async function st(){try{const v=new URLSearchParams;B.search&&v.set("search",B.search),B.priority!=="all"&&v.set("priority",B.priority),B.category!=="all"&&v.set("category",B.category),B.assigneeId!=="all"&&v.set("assigneeId",B.assigneeId),B.jobId&&B.jobId!=="all"&&v.set("jobId",B.jobId),B.reporterId&&B.reporterId!=="all"&&v.set("reporterId",B.reporterId),B.scope==="created"&&v.set("reporterId",d?._id||d?.id),B.scope==="assigned"&&v.set("assigneeId",d?._id||d?.id),B.myIssuesOnly&&v.set("myIssuesOnly","true");const T=await Je("/tickets?"+v.toString());p=Array.isArray(T)?T:[]}catch(v){A(v.message||"Failed to load tickets",!0),p=[]}}async function ft(){try{D=await Je("/tickets/stats")}catch(v){console.warn("Could not fetch ticket stats:",v)}}async function kt(){try{let v;try{v=await Je("/tickets/staff")}catch{v=await Je("/users")}l=(v||[]).filter(T=>T.active!==!1&&T.role!=="client")}catch(v){console.warn("Could not fetch employees:",v),l=[]}}async function zt(){try{const v=await Je("/jobs?limit=250");J=Array.isArray(v)?v:v?.jobs||[]}catch(v){console.warn("Could not fetch jobs:",v)}}function wt(){const v=r.querySelector("#ci-360-stats-root");v&&(v.innerHTML=`
      <div class="ci-360-stat-card ${B.status==="all"&&!B.myIssuesOnly?"active":""}" data-stat-filter="all">
        <span class="ci-360-stat-val">${D.total||0}</span>
        <span class="ci-360-stat-lbl">Total Tickets</span>
      </div>
      <div class="ci-360-stat-card ${B.status==="To Do"?"active":""}" data-stat-filter="To Do">
        <span class="ci-360-stat-val">${D.toDo||0}</span>
        <span class="ci-360-stat-lbl">To Do</span>
      </div>
      <div class="ci-360-stat-card content ${B.status==="Content"?"active":""}" data-stat-filter="Content">
        <span class="ci-360-stat-val">${D.content??(D.inProgress||0)}</span>
        <span class="ci-360-stat-lbl">Content</span>
      </div>
      <div class="ci-360-stat-card design ${B.status==="Design"?"active":""}" data-stat-filter="Design">
        <span class="ci-360-stat-val">${D.design||0}</span>
        <span class="ci-360-stat-lbl">Design</span>
      </div>
      <div class="ci-360-stat-card review ${B.status==="Under Review"?"active":""}" data-stat-filter="Under Review">
        <span class="ci-360-stat-val">${D.underReview||0}</span>
        <span class="ci-360-stat-lbl">Under Review</span>
      </div>
      <div class="ci-360-stat-card ready ${B.status==="Ready to Leave"?"active":""}" data-stat-filter="Ready to Leave">
        <span class="ci-360-stat-val">${D.readyToLeave??(D.resolved||D.closed||0)}</span>
        <span class="ci-360-stat-lbl">Ready to Leave</span>
      </div>
      <div class="ci-360-stat-card critical" data-stat-filter="critical">
        <span class="ci-360-stat-val">${D.critical||0}</span>
        <span class="ci-360-stat-lbl">Critical 🔴</span>
      </div>
      <div class="ci-360-stat-card overdue" data-stat-filter="overdue">
        <span class="ci-360-stat-val">${D.overdue||0}</span>
        <span class="ci-360-stat-lbl">Overdue ⚠️</span>
      </div>
    `,v.querySelectorAll(".ci-360-stat-card").forEach(T=>{T.onclick=async()=>{const ae=T.dataset.statFilter;ae==="all"?(B.status="all",B.priority="all"):ae==="critical"?(B.priority="Critical",B.status="all"):(B.status=ae,B.priority="all"),await Ce()}}))}function Qe(){const v=r.querySelector("#ci-360-filter-assignee");v&&(v.innerHTML=`
        <option value="all">Assignee: All</option>
        <option value="unassigned">Unassigned</option>
        ${l.map(ae=>`
          <option value="${ae._id}" ${B.assigneeId===ae._id.toString()?"selected":""}>
            ${u(ae.name)} (${u(ae.role)})
          </option>
        `).join("")}
      `);const T=r.querySelector("#ci-360-filter-job");T&&(T.innerHTML=`
        <option value="all">Linked Job: All</option>
        ${J.map(ae=>`
          <option value="${ae._id}" ${B.jobId===ae._id.toString()?"selected":""}>
            📁 ${u(ae.title||"Untitled Job")}
          </option>
        `).join("")}
      `)}function St(){const v=r.querySelector("#ci-360-board-columns-root");if(!v)return;const T={};xa.forEach(ae=>{T[ae.key]=[]}),p.forEach(ae=>{let i=ae.status||"To Do";i==="In Progress"?i="Content":i==="Resolved"?i="Under Review":i==="Closed"&&(i="Ready to Leave"),T[i]||(T[i]=[]),T[i].push(ae)}),v.innerHTML=xa.map(ae=>{const i=T[ae.key]||[];return`
        <div class="ci-360-board-column" data-status="${ae.key}">
          <div class="ci-360-column-header">
            <div class="ci-360-col-title-wrap">
              <span class="ci-360-col-title">${u(ae.label)}</span>
              <span class="ci-360-col-badge">${i.length}</span>
            </div>
          </div>
          <div class="ci-360-cards-list" data-column-status="${ae.key}">
            ${i.length===0?`
              <div style="padding:18px 6px;text-align:center;color:#475569;font-size:11px;font-style:italic;">
                No tickets
              </div>
            `:i.map(f=>Lt(f)).join("")}
          </div>
        </div>
      `}).join(""),lt(),Dt()}function Lt(v){const T=Bt.find(R=>R.key===v.category)||Bt[0],ae=Yt.find(R=>R.key===v.priority)||Yt[2],i=v.dueDate&&new Date(v.dueDate)<new Date&&v.status!=="Ready to Leave"&&v.status!=="Closed",f=(v.subtasks||[]).filter(R=>R.completed).length,w=(v.subtasks||[]).length,S=Array.isArray(v.assignees)&&v.assignees.length>0?v.assignees:v.assignee&&v.assignee.userId?[v.assignee]:[],I=d?._id||d?.id,j=v.reporter&&v.reporter.userId&&String(v.reporter.userId)===String(I)||v.userId&&String(v.userId)===String(I),N=t==="superadmin"||d?.role==="superadmin",y=j||N;let M="";if(S.length===0)M='<div class="ci-360-avatar unassigned" title="Unassigned">?</div>';else{const R=S.slice(0,3),b=S.length-3;M=`
        <div class="ci-360-avatar-group">
          ${R.map(q=>`
            <div class="ci-360-avatar" title="Assignee: ${u(q.name||"Member")} (${u(q.role||"")})">
              ${(q.avatar||q.name?.slice(0,1)||"U").toUpperCase()}
            </div>
          `).join("")}
          ${b>0?`
            <div class="ci-360-avatar extra-count" title="${b} more assignees: ${u(S.slice(3).map(q=>q.name).join(", "))}">
              +${b}
            </div>
          `:""}
        </div>
      `}return`
      <div class="ci-360-card" draggable="true" data-ticket-id="${v._id}">
        <div class="ci-360-card-top">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="ci-360-category-pill ${T.slug}">
              ${T.icon} ${T.label}
            </span>
            ${j?`
              <span class="ci-360-reporter-tag" title="You created this ticket">
                ✍️ By You
              </span>
            `:""}
            ${v.dueDate?`
              <span class="ci-360-due-pill ${i?"overdue":""}" title="Due Date">
                ${i?"⚠️ ":"📅 "}
                ${new Date(v.dueDate).toISOString().slice(0,10)}
              </span>
            `:""}
          </div>
          ${y?`
            <button type="button" class="ci-360-card-quick-del btn-delete-card-ticket" data-ticket-id="${v._id}" data-ticket-num="${u(v.ticketId)}" title="Delete Ticket (${N?"Superadmin":"Creator"})">
              🗑️
            </button>
          `:""}
        </div>

        <div class="ci-360-card-title" title="${u(v.title)}">
          ${u(v.title)}
        </div>

        ${v.jobTitle||v.jobId&&v.jobId.title?`
          <div class="ci-360-card-job-link" title="Linked Internal Job: ${u(v.jobTitle||v.jobId.title)}">
            📁 ${u(v.jobTitle||v.jobId.title)}
          </div>
        `:""}

        ${v.linkUrl||v.links&&v.links.length>0?`
          <div style="margin: 4px 0 2px 0;">
            <a href="${u(v.linkUrl||v.links[0]?.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-card-link-badge" onclick="event.stopPropagation();" title="Open URL: ${u(v.linkUrl||v.links[0]?.url)}">
              🔗 ${v.links&&v.links[0]?.title?u(v.links[0].title):"External Link"} ↗
            </a>
          </div>
        `:""}

        <div class="ci-360-card-bottom">
          <div class="ci-360-card-id-row">
            <span class="ci-360-pri-icon" title="Priority: ${ae.label}">${ae.icon}</span>
            <span class="ci-360-ticket-id">${u(v.ticketId)}</span>
          </div>

          <div class="ci-360-card-assignee-row">
            ${w>0?`
              <span class="ci-360-subtask-badge" title="${f} of ${w} subtasks completed">
                ☑ ${f}/${w}
              </span>
            `:""}
            ${M}
          </div>
        </div>
      </div>
    `}function lt(){const v=r.querySelectorAll(".ci-360-card"),T=r.querySelectorAll(".ci-360-board-column");v.forEach(ae=>{ae.ondragstart=i=>{i.dataTransfer.setData("text/plain",ae.dataset.ticketId),ae.classList.add("dragging")},ae.ondragend=()=>{ae.classList.remove("dragging")}}),T.forEach(ae=>{ae.ondragover=i=>{i.preventDefault(),ae.classList.add("drag-over")},ae.ondragleave=()=>{ae.classList.remove("drag-over")},ae.ondrop=async i=>{i.preventDefault(),ae.classList.remove("drag-over");const f=i.dataTransfer.getData("text/plain"),w=ae.dataset.status;if(!f||!w)return;const S=p.find(y=>y._id.toString()===f);if(!S||S.status===w)return;const I=S.status,j=S.assignees?[...S.assignees]:[],N=S.assignee?{...S.assignee}:null;if(S.status=w,w==="Under Review"){const y={name:"John",role:"Staff",email:"john@ci360.local",avatar:"J"};S.assignee=y,S.assignees=[y]}St();try{const y=await bt(`/tickets/${f}/status`,{status:w}),M=w==="Under Review"?`Moved ${y.ticketId} to Under Review (Default assigned to John)`:`Moved ${y.ticketId} to ${w}`;A(M,!1),await Ce()}catch(y){A(y.message||"Status update failed",!0),S.status=I,S.assignees=j,S.assignee=N,await Ce()}}})}function Dt(){r.querySelectorAll(".btn-delete-card-ticket").forEach(v=>{v.onclick=async T=>{T.stopPropagation(),T.preventDefault();const ae=v.dataset.ticketId,i=v.dataset.ticketNum||"ticket";if(confirm(`Are you sure you want to permanently delete ticket ${i}?`)){v.disabled=!0;try{await ut(`/tickets/${ae}`),A(`Ticket ${i} deleted`,!1),await Ce()}catch(f){A(f.message||"Failed to delete ticket",!0),v.disabled=!1}}}}),r.querySelectorAll(".ci-360-card").forEach(v=>{v.onclick=T=>{if(T.target.tagName==="A"||T.target.closest(".btn-delete-card-ticket"))return;const ae=v.dataset.ticketId;$t(ae)}})}function Ke(){const v=r.querySelector("#btn-ci-360-refresh");v&&(v.onclick=async()=>{await Ce(),A("Board updated",!1)});const T=r.querySelector("#btn-ci-360-create-ticket");T&&(T.onclick=()=>{Ct()});const ae=r.querySelector("#ci-360-search-input");let i=null;ae&&(ae.oninput=q=>{clearTimeout(i),i=setTimeout(async()=>{B.search=q.target.value.trim(),Ve(),await Ce()},300)});const f=r.querySelector("#ci-360-filter-priority");f&&(f.onchange=async q=>{B.priority=q.target.value,Ve(),await Ce()});const w=r.querySelector("#ci-360-filter-category");w&&(w.onchange=async q=>{B.category=q.target.value,Ve(),await Ce()});const S=r.querySelector("#ci-360-filter-job");S&&(S.onchange=async q=>{B.jobId=q.target.value,Ve(),await Ce()});const I=r.querySelector("#ci-360-filter-assignee");I&&(I.onchange=async q=>{B.assigneeId=q.target.value,Ve(),await Ce()});const j=r.querySelector("#ci-360-pill-my-issues");j&&(j.onclick=async()=>{B.myIssuesOnly=!B.myIssuesOnly,j.classList.toggle("active",B.myIssuesOnly),Ve(),await Ce()});const N=r.querySelector("#ci-360-pill-scope-all"),y=r.querySelector("#ci-360-pill-scope-assigned"),M=r.querySelector("#ci-360-pill-scope-created"),R=async q=>{B.scope=q,N&&N.classList.toggle("active",q==="all"),y&&y.classList.toggle("active",q==="assigned"),M&&M.classList.toggle("active",q==="created"),Ve(),await Ce()};N&&(N.onclick=()=>R("all")),y&&(y.onclick=()=>R("assigned")),M&&(M.onclick=()=>R("created"));const b=r.querySelector("#ci-360-clear-filters");b&&(b.onclick=async()=>{B={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:"all",myIssuesOnly:!1},ae&&(ae.value=""),f&&(f.value="all"),w&&(w.value="all");const q=r.querySelector("#ci-360-filter-job");q&&(q.value="all"),I&&(I.value="all"),j&&j.classList.remove("active"),N&&N.classList.add("active"),y&&y.classList.remove("active"),M&&M.classList.remove("active"),Ve(),await Ce()})}function Ve(){const v=r.querySelector("#ci-360-clear-filters");if(!v)return;const T=B.search||B.priority!=="all"||B.category!=="all"||B.jobId&&B.jobId!=="all"||B.assigneeId!=="all"||B.myIssuesOnly||B.scope&&B.scope!=="all";v.style.display=T?"inline":"none"}async function Ce(){await st(),St()}async function $t(v){const T=r.querySelector("#ci-360-modals-root");if(T){T.innerHTML=`
      <div class="ci-360-modal-backdrop">
        <div class="ci-360-modal-card" style="align-items:center;justify-content:center;">
          <div style="color:#94a3b8;font-size:15px;font-weight:600;">Loading Issue Details...</div>
        </div>
      </div>
    `;try{U=await Je(`/tickets/${v}`)}catch(ae){A(ae.message||"Could not load ticket",!0),T.innerHTML="";return}Le()}}function Le(){const v=r.querySelector("#ci-360-modals-root");if(!v||!U)return;const T=U,ae=Bt.find(e=>e.key===T.category)||Bt[0];Yt.find(e=>e.key===T.priority)||Yt[2];const i=T.subtasks||[],f=i.filter(e=>e.completed).length,w=i.length>0?Math.round(f/i.length*100):0,S=T.attachments||[],I=T.comments||[],j=(T.history||[]).slice().reverse(),N=T.workLogs||[],y=T.linkedTickets||[],M=d?._id||d?.id,R=T.reporter&&T.reporter.userId&&String(T.reporter.userId)===String(M)||T.userId&&String(T.userId)===String(M),b=t==="superadmin"||d?.role==="superadmin",q=R||b,C=Array.isArray(T.assignees)&&T.assignees.length>0?T.assignees:T.assignee&&T.assignee.userId?[T.assignee]:[];C.some(e=>e&&e.userId&&String(e.userId)===String(M));const o=T.jobId?._id?T.jobId._id.toString():T.jobId?T.jobId.toString():"",n=T.jobTitle||T.jobId&&T.jobId.title||"";v.innerHTML=`
      <div class="ci-360-modal-backdrop" id="ci-360-detail-backdrop">
        <div class="ci-360-modal-card">
          <!-- Top Bar -->
          <div class="ci-360-modal-header">
            <div class="ci-360-modal-title-row">
              <span class="ci-360-category-pill ${ae.slug}">${ae.icon} ${ae.label}</span>
              <span class="ci-360-ticket-id" style="font-size:13px;color:#38bdf8;">${u(T.ticketId)}</span>
            </div>
            <button class="ci-360-modal-close" id="btn-close-ci-360-modal" title="Close (Esc)">&times;</button>
          </div>

          <!-- 2-Column Body -->
          <div class="ci-360-detail-body">
            <!-- Left Main Column (68%) -->
            <div class="ci-360-detail-main">
              <!-- Issue Title Header -->
              <div class="ci-360-issue-header-wrap">
                <input type="text" class="ci-360-editable-title" id="inp-detail-title" value="${u(T.title)}" title="Click to edit title" />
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
                  <textarea id="inp-detail-desc" class="ci-360-desc-editor" rows="6">${u(T.description||"")}</textarea>
                  <div style="display:flex;gap:8px;margin-top:6px;">
                    <button class="btn-ci-360-primary" id="btn-save-desc">Save Description</button>
                    <button class="btn-ci-360-secondary" id="btn-cancel-desc">Cancel</button>
                  </div>
                `:`
                  <div class="ci-360-desc-wrap" id="view-detail-desc">
                    ${T.description?Ea(T.description):'<span style="color:#64748b;font-style:italic;">No description provided. Click "Edit" to add details.</span>'}
                  </div>
                `}
              </div>

              <!-- Reference & External URLs (Figma, Loom, Live App, Docs) -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>🔗 Reference &amp; External Links (${(T.links||[]).length+(T.linkUrl&&!(T.links||[]).some(e=>e.url===T.linkUrl)?1:0)})</span>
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
                    ${T.linkUrl&&!(T.links||[]).some(e=>e.url===T.linkUrl)?`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${u(T.linkUrl)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${u(T.linkUrl)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">Primary Reference Link</div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${u(T.linkUrl)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${u(T.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                        </div>
                      </div>
                    `:""}
                    ${(T.links||[]).map(e=>`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${u(e.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${u(e.title||e.url)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">
                              ${e.title?`<span style="word-break:break-all;">${u(e.url)}</span> · `:""}Added by ${u(e.addedBy||"Staff")}
                            </div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${u(e.url)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${u(e.url)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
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
                  <span>Attachments (${S.length})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-trigger-detail-upload" style="font-size:11px;padding:4px 9px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;">
                    <span>📎 Upload Any File / Video (Up to 1GB)</span>
                  </button>
                  <input type="file" id="inp-detail-att-upload" multiple style="display:none;" />
                </div>

                <div id="detail-att-upload-progress" style="display:none;margin-top:8px;"></div>

                ${S.length===0?`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No attachments yet. Upload MP4 videos (up to 1GB), screen recordings, screenshots, or logs.</div>
                `:`
                  <div class="ci-360-attachments-grid">
                    ${S.map(e=>{const s=e.type&&e.type.includes("video")||e.name&&e.name.match(/\.(mp4|mov|webm|avi|mkv)$/i)||e.url&&e.url.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
                        <div class="ci-360-att-card ${s?"is-video":""}" style="${s?"grid-column: 1 / -1; display:flex; flex-direction:column; gap:6px;":""}">
                          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:8px;">
                            <div class="ci-360-att-left">
                              <span style="font-size:${s?"16px":"13px"};">${s?"🎬":"📎"}</span>
                              <div style="display:flex;flex-direction:column;min-width:0;">
                                <a href="${e.url}" target="_blank" rel="noopener noreferrer" class="ci-360-att-name" title="${u(e.name)}">
                                  ${u(e.name)}
                                </a>
                                <span style="font-size:10.5px;color:#94a3b8;">${wa(e.size)} ${s?"• MP4 Video":""}</span>
                              </div>
                            </div>
                            <div style="display:flex;align-items:center;gap:6px;">
                              ${s?`
                                <button type="button" class="btn-play-att-video" data-slot="video-slot-${e.id}" style="background:#0284c7;color:#fff;border:none;border-radius:4px;padding:3px 9px;font-size:11px;font-weight:600;cursor:pointer;">
                                  ▶ Play Video
                                </button>
                              `:""}
                              <a href="${e.url}" download="${u(e.name)}" class="btn-ci-360-secondary" style="font-size:11px;padding:3px 7px;text-decoration:none;" title="Download">⬇</a>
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
                  <span>Subtasks (${f}/${i.length})</span>
                  <span style="font-size:11px;color:#10b981;font-weight:700;">${w}% Done</span>
                </div>

                <div class="ci-360-subtask-progress">
                  <div class="ci-360-subtask-bar" style="width:${w}%"></div>
                </div>

                <div class="ci-360-subtask-list">
                  ${i.map(e=>`
                    <div class="ci-360-subtask-item">
                      <div class="ci-360-subtask-left">
                        <input type="checkbox" class="ci-360-subtask-cb cb-subtask-toggle" data-subtask-id="${e.id}" ${e.completed?"checked":""} />
                        <span class="ci-360-subtask-title ${e.completed?"done":""}">${u(e.title)}</span>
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
                  <span>Linked Work Items (${y.length})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-open-link-dialog" style="font-size:11px;padding:4px 8px;">
                    🔗 Link Issue
                  </button>
                </div>

                ${y.length===0?`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No linked issues.</div>
                `:`
                  <div style="display:flex;flex-direction:column;gap:6px;">
                    ${y.map(e=>`
                      <div class="ci-360-subtask-item">
                        <div style="display:flex;align-items:center;gap:8px;">
                          <span style="font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase;">${u(e.relationship)}</span>
                          <span class="ci-360-ticket-id" style="color:#38bdf8;">${u(e.ticketId)}</span>
                          <span class="ci-360-linked-title" style="font-size:12.5px;">${u(e.title)}</span>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <span class="ci-360-col-badge">${u(e.status||"Open")}</span>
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
                    ${n?"✏️ Change Job":"+ Link a Job"}
                  </button>
                </div>
                ${n?`
                  <div class="ci-360-linked-job-card">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span style="font-size:22px;">📁</span>
                      <div>
                        <div class="ci-360-job-card-title" style="font-weight:700;font-size:13px;">${u(n)}</div>
                        <div style="font-size:11px;color:#38bdf8;">CI360 Job ID: ${u(o)}</div>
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
                      ${J.map(e=>`
                        <option value="${e._id}" ${o===e._id.toString()?"selected":""}>
                          📁 ${u(e.title||"Untitled Job")}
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
                    Comments (${I.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${V==="history"?"active":""}" data-act-tab="history">
                    History (${j.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${V==="worklog"?"active":""}" data-act-tab="worklog">
                    Work Log (${N.length})
                  </button>
                </div>

                <!-- A. Comments Tab -->
                ${V==="comments"?`
                  <div class="ci-360-comments-feed">
                    ${I.map(e=>`
                      <div class="ci-360-comment-item">
                        <div class="ci-360-avatar" style="background:#2563eb;">
                          ${(e.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-comment-main">
                          <div class="ci-360-comment-head">
                            <span class="ci-360-comment-author">${u(e.userName)} <span style="font-size:10px;color:#94a3b8;font-weight:400;">(${u(e.userRole)})</span></span>
                            <span class="ci-360-comment-time">${ca(e.createdAt)}</span>
                          </div>
                          <div class="ci-360-comment-body">${Ea(e.content)}</div>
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
                    ${j.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No recorded history.</div>
                    `:j.map(e=>`
                      <div class="ci-360-history-item">
                        <div class="ci-360-avatar unassigned" style="width:20px;height:20px;font-size:9px;">
                          ${(e.userName||"S").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-history-main">
                          <div class="ci-360-history-head">
                            <span class="ci-360-comment-author" style="font-size:12px;">${u(e.userName)}</span>
                            <span class="ci-360-comment-time">${ca(e.timestamp)}</span>
                          </div>
                          <div style="font-size:12px;color:#94a3b8;">
                            Changed <strong class="ci-360-history-field">${u(e.field)}</strong>:
                            ${e.from?`<span style="text-decoration:line-through;color:#ef4444;">${u(e.from)}</span> ➔ `:""}
                            <span style="color:#10b981;font-weight:600;">${u(e.to)}</span>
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

                    ${N.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No work logged yet.</div>
                    `:N.map(e=>`
                      <div class="ci-360-worklog-item">
                        <div class="ci-360-avatar" style="background:#10b981;width:20px;height:20px;font-size:9px;">
                          ${(e.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-worklog-main">
                          <div class="ci-360-worklog-head">
                            <span class="ci-360-comment-author" style="font-size:12px;">${u(e.userName)} logged <strong style="color:#38bdf8;">${u(e.timeSpent)}</strong></span>
                            <span class="ci-360-comment-time">${ca(e.loggedAt)}</span>
                          </div>
                          ${e.description?`<div class="ci-360-comment-body" style="font-size:12px;">${u(e.description)}</div>`:""}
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
                  ${xa.map(e=>{let s=T.status||"To Do";return s==="In Progress"?s="Content":s==="Resolved"?s="Under Review":s==="Closed"&&(s="Ready to Leave"),`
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
                  ${Yt.map(e=>`
                    <option value="${e.key}" ${T.priority===e.key?"selected":""}>
                      ${e.icon} ${e.label}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Assignees (Multi-Employee Team Assignment) -->
              <div class="ci-360-side-field">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                  <span class="ci-360-side-lbl" style="margin-bottom:0;">Assigned Personnel (${C.length})</span>
                  
                    <button type="button" class="ci-360-tool-btn" id="btn-toggle-assignee-picker" style="font-size:11px;padding:2px 7px;">
                      ✏️ Assign / Change
                    </button>
                  
                </div>

                <div class="ci-360-assigned-chips-wrap">
                  ${C.length===0?`
                    <span style="font-size:12px;color:#64748b;font-style:italic;">Unassigned</span>
                  `:C.map(e=>`
                    <div class="ci-360-assignee-chip">
                      <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                        ${(e.avatar||e.name?.slice(0,1)||"U").toUpperCase()}
                      </div>
                      <span class="ci-360-assignee-chip-name" title="${u(e.name)}">${u(e.name)}</span>
                      ${`
                        <button type="button" class="ci-360-assignee-chip-remove btn-remove-assignee" data-user-id="${e.userId}" title="Remove ${u(e.name)}">&times;</button>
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
                    ${l.map(e=>{const s=C.some(g=>g&&g.userId&&String(g.userId)===String(e._id));return`
                        <label class="ci-360-emp-check-item ${s?"selected":""}">
                          <input type="checkbox" class="chk-detail-emp" value="${e._id}" ${s?"checked":""} />
                          <div class="ci-360-avatar" style="width:18px;height:18px;font-size:9px;">${(e.name||"U").slice(0,1).toUpperCase()}</div>
                          <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                            ${u(e.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${u(e.role)})</span>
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
                    <div style="font-size:12.5px;font-weight:600;color:#f8fafc;">${u(T.reporter?.name||"Staff")}</div>
                    <div style="font-size:11px;color:#94a3b8;">${u(T.reporter?.role||"employee")}</div>
                  </div>
                </div>
              </div>

              <!-- Category -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Category</span>
                <select id="sel-detail-category" class="ci-360-select-field">
                  ${Bt.map(e=>`
                    <option value="${e.key}" ${T.category===e.key?"selected":""}>
                      ${e.icon} ${e.label}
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
                  ${J.map(e=>`
                    <option value="${e._id}" ${o===e._id.toString()?"selected":""}>
                      📁 ${u(e.title||"Untitled Job")}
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
              ${q?`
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
    `,ht()}function ht(){const v=r.querySelector("#ci-360-modals-root");if(!v||!U)return;const T=v.querySelector("#btn-close-ci-360-modal");T&&(T.onclick=xt);const ae=v.querySelector("#ci-360-detail-backdrop");ae&&(ae.onclick=O=>{O.target===ae&&xt()});const i=v.querySelector("#inp-detail-title");i&&(i.onchange=async()=>{const O=i.value.trim();if(O)try{U=await bt(`/tickets/${U._id}`,{title:O}),await Ce()}catch(K){A(K.message||"Failed to update title",!0)}});const f=v.querySelector("#btn-toggle-desc-edit");f&&(f.onclick=()=>{X=!X,Le()});const w=v.querySelector("#btn-cancel-desc");w&&(w.onclick=()=>{X=!1,Le()});const S=v.querySelector("#btn-save-desc");S&&(S.onclick=async()=>{const O=v.querySelector("#inp-detail-desc")?.value;try{U=await bt(`/tickets/${U._id}`,{description:O}),X=!1,Le(),await Ce(),A("Description saved",!1)}catch(K){A(K.message||"Failed to save description",!0)}});const I=v.querySelector("#sel-detail-status");I&&(I.onchange=async O=>{try{const K=await bt(`/tickets/${U._id}/status`,{status:O.target.value});U=K,Le(),await ft(),wt(),await Ce();const x=K.status==="Under Review"?"Status changed to Under Review (Default assigned to John)":`Status changed to ${K.status}`;A(x,!1)}catch(K){A(K.message||"Status change failed",!0)}});const j=v.querySelector("#sel-detail-priority");j&&(j.onchange=async O=>{try{U=await bt(`/tickets/${U._id}`,{priority:O.target.value}),Le(),await Ce()}catch(K){A(K.message,!0)}});const N=v.querySelector("#btn-toggle-assignee-picker"),y=v.querySelector("#ci-360-detail-assignee-box"),M=v.querySelector("#btn-close-detail-assignee-box"),R=v.querySelector("#btn-save-detail-assignees");N&&y&&(N.onclick=()=>{const O=y.style.display==="none";y.style.display=O?"block":"none"}),M&&y&&(M.onclick=()=>{y.style.display="none"}),v.querySelectorAll(".chk-detail-emp").forEach(O=>{O.onchange=()=>{O.closest(".ci-360-emp-check-item")?.classList.toggle("selected",O.checked)}}),R&&(R.onclick=async()=>{const O=Array.from(v.querySelectorAll(".chk-detail-emp:checked")).map(K=>K.value);try{R.disabled=!0,U=await bt(`/tickets/${U._id}`,{assigneeIds:O}),Le(),await Ce(),A("Assignees updated!",!1)}catch(K){A(K.message,!0),R.disabled=!1}}),v.querySelectorAll(".btn-remove-assignee").forEach(O=>{O.onclick=async()=>{const K=O.dataset.userId,ee=(Array.isArray(U.assignees)&&U.assignees.length>0?U.assignees:U.assignee?.userId?[U.assignee]:[]).filter(te=>te&&te.userId&&String(te.userId)!==String(K)).map(te=>String(te.userId));try{U=await bt(`/tickets/${U._id}`,{assigneeIds:ee}),Le(),await Ce(),A("Assignee removed",!1)}catch(te){A(te.message,!0)}}});const b=v.querySelector("#sel-detail-category");b&&(b.onchange=async O=>{try{U=await bt(`/tickets/${U._id}`,{category:O.target.value}),Le(),await Ce()}catch(K){A(K.message,!0)}});const q=v.querySelector("#inp-detail-duedate");q&&(q.onchange=async O=>{try{U=await bt(`/tickets/${U._id}`,{dueDate:O.target.value||null}),Le(),await Ce()}catch(K){A(K.message,!0)}});const C=v.querySelector("#sel-detail-job");C&&(C.onchange=async O=>{try{U=await bt(`/tickets/${U._id}`,{jobId:O.target.value||null}),Le(),await Ce(),A(O.target.value?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(K){A(K.message,!0)}});const o=v.querySelector("#btn-toggle-job-link"),n=v.querySelector("#ci-360-job-link-box");o&&n&&(o.onclick=()=>{n.style.display=n.style.display==="none"?"block":"none"});const e=v.querySelector("#btn-cancel-job-link");e&&n&&(e.onclick=()=>{n.style.display="none"});const s=v.querySelector("#btn-save-job-link");s&&(s.onclick=async()=>{const O=v.querySelector("#inp-modal-job-select")?.value||null;try{U=await bt(`/tickets/${U._id}`,{jobId:O}),Le(),await Ce(),A(O?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(K){A(K.message,!0)}});const g=v.querySelector("#btn-unlink-job");g&&(g.onclick=async()=>{if(confirm("Unlink this job from the support ticket?"))try{U=await bt(`/tickets/${U._id}`,{jobId:null}),Le(),await Ce(),A("Job unlinked",!1)}catch(O){A(O.message,!0)}});const h=v.querySelector("#inp-detail-esthours");h&&(h.onchange=async O=>{try{U=await bt(`/tickets/${U._id}`,{estimatedHours:Number(O.target.value)||0})}catch(K){A(K.message,!0)}}),v.querySelectorAll(".cb-subtask-toggle").forEach(O=>{O.onchange=async()=>{const K=O.dataset.subtaskId;try{U=await bt(`/tickets/${U._id}/subtasks/${K}`,{completed:O.checked}),Le(),await Ce()}catch(x){A(x.message,!0)}}}),v.querySelectorAll(".btn-del-subtask").forEach(O=>{O.onclick=async()=>{const K=O.dataset.subtaskId;try{U=await ut(`/tickets/${U._id}/subtasks/${K}`),Le(),await Ce()}catch(x){A(x.message,!0)}}});const c=v.querySelector("#inp-new-subtask"),G=v.querySelector("#btn-add-subtask"),W=async()=>{const O=c?.value.trim();if(O)try{U=await Ae(`/tickets/${U._id}/subtasks`,{title:O}),Le(),await Ce()}catch(K){A(K.message,!0)}};G&&(G.onclick=W),c&&(c.onkeydown=O=>{O.key==="Enter"&&(O.preventDefault(),W())});const L=v.querySelector("#btn-toggle-add-link"),_=v.querySelector("#add-link-form"),oe=v.querySelector("#btn-cancel-new-link"),ye=v.querySelector("#btn-save-new-link"),ke=v.querySelector("#inp-new-link-url"),Z=v.querySelector("#inp-new-link-title");L&&_&&(L.onclick=()=>{const O=_.style.display==="none";_.style.display=O?"block":"none",O&&ke&&ke.focus()}),oe&&_&&(oe.onclick=()=>{_.style.display="none",ke&&(ke.value=""),Z&&(Z.value="")}),ye&&ke&&(ye.onclick=async()=>{const O=ke.value.trim(),K=Z?.value.trim()||"";if(!O){A("Please enter a valid URL link",!0);return}try{ye.disabled=!0,ye.textContent="Saving...",U=await Ae(`/tickets/${U._id}/links`,{url:O,title:K}),Le(),await Ce(),A("Reference link added! 🔗",!1)}catch(x){A(x.message||"Failed to save link",!0),ye.disabled=!1,ye.textContent="Save Link 🔗"}}),v.querySelectorAll(".btn-copy-link").forEach(O=>{O.onclick=()=>{const K=O.dataset.url;K&&(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(K).then(()=>{A("Link copied to clipboard! 📋")}).catch(()=>{A("Link: "+K)}):A("Link: "+K))}}),v.querySelectorAll(".btn-del-link").forEach(O=>{O.onclick=async()=>{const K=O.dataset.linkId;try{U=await ut(`/tickets/${U._id}/links/${K}`),Le(),await Ce(),A("Link removed")}catch(x){A(x.message||"Failed to remove link",!0)}}});const de=v.querySelector("#btn-trigger-detail-upload"),P=v.querySelector("#inp-detail-att-upload"),Q=v.querySelector("#detail-att-upload-progress");de&&P&&(de.onclick=O=>{O.preventDefault(),P.click()}),P&&(P.onchange=async()=>{const O=Array.from(P.files||[]);if(P.value="",!!O.length){Q&&(Q.style.display="block",Q.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${O.length} file(s)</strong> in parallel...</span>
              <span id="att-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="att-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{const x=(await Sa(O,ee=>{const te=v.querySelector("#att-prog-pct"),Ge=v.querySelector("#att-prog-bar");te&&(te.textContent=`${ee}%`),Ge&&(Ge.style.width=`${ee}%`)})).map(ee=>({name:ee.name,url:ee.url,size:ee.size||0,type:ee.type||"application/octet-stream"}));x.length&&(U=await Ae(`/tickets/${U._id}/attachments`,{attachments:x}),Le(),A(`Successfully attached ${x.length} file(s)! 📎`,!1))}catch(K){console.error("Upload error:",K),A(`Upload failed: ${K.message}`,!0)}finally{Q&&(Q.style.display="none")}}}),v.querySelectorAll(".btn-play-att-video").forEach(O=>{O.onclick=()=>{const K=O.dataset.slot,x=v.querySelector("#"+K);if(x){const ee=x.style.display==="none";x.style.display=ee?"block":"none",O.textContent=ee?"⏸ Close Video":"▶ Play Video";const te=x.querySelector("video");te&&ee?te.play().catch(()=>{}):te&&te.pause()}}}),v.querySelectorAll(".btn-del-att").forEach(O=>{O.onclick=async()=>{const K=O.dataset.attId;try{U=await ut(`/tickets/${U._id}/attachments/${K}`),Le()}catch(x){A(x.message,!0)}}}),v.querySelectorAll(".ci-360-act-tab").forEach(O=>{O.onclick=()=>{V=O.dataset.actTab,Le()}});const re=v.querySelector("#inp-new-comment"),De=v.querySelector("#btn-submit-comment");De&&re&&(De.onclick=async()=>{const O=re.value.trim();if(O)try{De.disabled=!0,De.textContent="Saving...",U=await Ae(`/tickets/${U._id}/comments`,{content:O}),Le(),A("Comment added",!1)}catch(K){A(K.message||"Failed to add comment",!0)}finally{De.disabled=!1}});const Ie=v.querySelector("#btn-open-link-dialog"),je=v.querySelector("#ci-360-link-box"),Ze=v.querySelector("#btn-cancel-link"),Xe=v.querySelector("#btn-submit-link"),et=v.querySelector("#inp-link-target"),ie=v.querySelector("#sel-link-rel");Ie&&je&&(Ie.onclick=()=>{je.style.display="block"}),Ze&&je&&(Ze.onclick=()=>{je.style.display="none"}),Xe&&je&&(Xe.onclick=async()=>{const O=et?.value.trim(),K=ie?.value||"relates to";if(O)try{Xe.disabled=!0,U=await Ae(`/tickets/${U._id}/links`,{targetTicketId:O,relationship:K}),Le(),A(`Linked with ${O}`,!1)}catch(x){A(x.message||"Failed to link ticket",!0)}finally{Xe.disabled=!1}}),v.querySelectorAll(".btn-del-link").forEach(O=>{O.onclick=async()=>{const K=O.dataset.linkId;try{U=await ut(`/tickets/${U._id}/links/${K}`),Le()}catch(x){A(x.message,!0)}}});const me=v.querySelector("#btn-open-worklog-dialog"),Re=v.querySelector("#ci-360-worklog-box"),xe=v.querySelector("#btn-cancel-worklog"),ge=v.querySelector("#btn-submit-worklog"),we=v.querySelector("#inp-worklog-time"),He=v.querySelector("#inp-worklog-desc");me&&Re&&(me.onclick=()=>{Re.style.display="block"}),xe&&Re&&(xe.onclick=()=>{Re.style.display="none"}),ge&&Re&&(ge.onclick=async()=>{const O=we?.value.trim(),K=He?.value.trim();if(!O){A("Enter time spent (e.g. 2h 30m)",!0);return}try{ge.disabled=!0,U=await Ae(`/tickets/${U._id}/worklogs`,{timeSpent:O,description:K}),Le(),A("Work logged",!1)}catch(x){A(x.message||"Failed to log work",!0)}finally{ge.disabled=!1}});const Ue=v.querySelector("#btn-delete-ticket");Ue&&(Ue.onclick=async()=>{if(confirm(`Are you sure you want to permanently delete ticket ${U.ticketId}?`))try{Ue.disabled=!0,await ut(`/tickets/${U._id}`),A(`Ticket ${U.ticketId} deleted`,!1),xt(),await ft(),wt(),await Ce()}catch(O){A(O.message||"Failed to delete ticket",!0),Ue.disabled=!1}})}function xt(){U=null,X=!1;const v=r.querySelector("#ci-360-modals-root");v&&(v.innerHTML="")}function Ct(v=null){const T=r.querySelector("#ci-360-modals-root");if(!T)return;const ae=v||(B.jobId&&B.jobId!=="all"?B.jobId:null);T.innerHTML=`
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
                  ${Bt.map(n=>`<option value="${n.key}">${n.icon} ${n.label}</option>`).join("")}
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
                  ${l.map(n=>{const e=d&&String(d._id||d.id)===String(n._id);return`
                      <label class="ci-360-emp-check-item ${e?"selected":""}">
                        <input type="checkbox" class="chk-create-emp" value="${n._id}" ${e?"checked":""} />
                        <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                          ${(n.name||"U").slice(0,1).toUpperCase()}
                        </div>
                        <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                          ${u(n.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${u(n.role)})${e?" — (You)":""}</span>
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
                  ${J.map(n=>`
                    <option value="${n._id}" ${ae&&String(ae)===String(n._id)?"selected":""}>
                      📁 ${u(n.title||"Untitled Job")}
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
    `;const i=()=>{T.querySelectorAll(".ci-360-emp-check-item").forEach(n=>{const e=n.querySelector(".chk-create-emp");n.classList.toggle("selected",!!e?.checked)})};T.querySelectorAll(".chk-create-emp").forEach(n=>{n.onchange=i});const f=T.querySelector("#btn-create-assign-self");f&&d&&(f.onclick=()=>{const n=String(d._id||d.id);T.querySelectorAll(".chk-create-emp").forEach(e=>{e.value===n&&(e.checked=!0)}),i()});const w=T.querySelector("#btn-create-clear-assign");w&&(w.onclick=()=>{T.querySelectorAll(".chk-create-emp").forEach(n=>{n.checked=!1}),i()});const S=[],I=T.querySelector("#inp-create-ticket-att"),j=T.querySelector("#create-att-list"),N=T.querySelector("#create-att-count"),y=T.querySelector("#create-att-progress"),M=()=>{N&&(N.textContent=`${S.length} file(s) attached`),j&&(j.innerHTML=S.map((n,e)=>{const s=n.type&&n.type.includes("video")||n.name&&n.name.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
          <div class="ci-360-att-card">
            <div class="ci-360-att-left">
              <span>${s?"🎬":"📎"}</span>
              <div style="display:flex;flex-direction:column;min-width:0;">
                <span class="ci-360-att-name" title="${u(n.name)}">${u(n.name)}</span>
                <span style="font-size:10px;color:#94a3b8;">${wa(n.size)} ${s?"• MP4":""}</span>
              </div>
            </div>
            <button type="button" class="ci-360-att-del btn-del-pending-att" data-idx="${e}" title="Remove">&times;</button>
          </div>
        `}).join(""),j.querySelectorAll(".btn-del-pending-att").forEach(n=>{n.onclick=()=>{S.splice(Number(n.dataset.idx),1),M()}}))};I&&(I.onchange=async()=>{const n=Array.from(I.files||[]);if(I.value="",!!n.length){y&&(y.style.display="block",y.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${n.length} file(s)</strong> in parallel...</span>
              <span id="create-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="create-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{(await Sa(n,s=>{const g=T.querySelector("#create-prog-pct"),h=T.querySelector("#create-prog-bar");g&&(g.textContent=`${s}%`),h&&(h.style.width=`${s}%`)})).forEach(s=>{S.push({name:s.name,url:s.url,size:s.size||0,type:s.type||"application/octet-stream"})}),M()}catch(e){A(`Failed to upload files: ${e.message}`,!0)}finally{y&&(y.style.display="none"),I.value=""}}});const R=()=>{T.innerHTML=""},b=T.querySelector("#btn-close-create-modal");b&&(b.onclick=R);const q=T.querySelector("#btn-cancel-create-ticket");q&&(q.onclick=R);const C=T.querySelector("#ci-360-create-backdrop");C&&(C.onclick=n=>{n.target===C&&R()});const o=T.querySelector("#btn-submit-create-ticket");o&&(o.onclick=async()=>{const n=T.querySelector("#create-ticket-title")?.value.trim(),e=T.querySelector("#create-ticket-desc")?.value.trim(),s=T.querySelector("#create-ticket-cat")?.value||"Task",g=T.querySelector("#create-ticket-pri")?.value||"Medium",c=Array.from(T.querySelectorAll(".chk-create-emp:checked")).map(_=>_.value),G=T.querySelector("#create-ticket-duedate")?.value||null,W=T.querySelector("#create-ticket-job")?.value||null,L=T.querySelector("#create-ticket-url")?.value.trim()||"";if(!n){A("Ticket summary / title is required",!0);return}try{o.disabled=!0,o.textContent="Creating...";const _=await Ae("/tickets",{title:n,description:e,category:s,priority:g,assigneeIds:c,assigneeId:c[0]||null,dueDate:G,jobId:W,linkUrl:L,attachments:S});A(`Ticket ${_.ticketId} created! 🎫`,!1),R(),await ft(),wt(),await Ce(),$t(_._id)}catch(_){A(_.message||"Could not create ticket",!0),o.disabled=!1,o.textContent="Create Ticket 🚀"}})}r._openCreateTicketModal=Ct,r._openTicketDetailModal=$t,r._setJobFilter=async v=>{B.jobId=v||"all";const T=r.querySelector("#ci-360-filter-job");T&&(T.value=B.jobId),Ve(),await Ce()}}export{yi as a,vi as b,xi as i};
