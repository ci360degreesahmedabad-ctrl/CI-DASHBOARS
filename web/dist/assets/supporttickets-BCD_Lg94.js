import{c as at,k as $,e as b,A as Oa,B as ht,l as xt,x as Ua,p as Qt,y as Ha,z as Ia,m as ca,j as Ce,C as Ga,E as Wa,F as Aa,G as ua,H as _a}from"./api-Dmem12zc.js";const Da={displayName:"Daily Planner",weekStartsOn:1,timezone:"Asia/Kolkata",defaultPriority:"Medium",density:"comfortable",soundEnabled:!0};function Ka(){try{const r=localStorage.getItem("ci360_planner_settings");if(r)return Object.assign({},Da,JSON.parse(r))}catch{}return Object.assign({},Da)}function Va(r){try{localStorage.setItem("ci360_planner_settings",JSON.stringify(r))}catch{}}function st(){const r=new Date,a=r.getFullYear(),t=String(r.getMonth()+1).padStart(2,"0"),d=String(r.getDate()).padStart(2,"0");return`${a}-${t}-${d}`}function sa(r,a){const t=new Date(r+"T00:00:00");t.setDate(t.getDate()+a);const d=t.getFullYear(),k=String(t.getMonth()+1).padStart(2,"0"),f=String(t.getDate()).padStart(2,"0");return`${d}-${k}-${f}`}function Ht(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}):"—"}function tt(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}):"—"}function Ya(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short"}):""}function ea(r,a=1){const t=new Date(r+"T00:00:00"),d=t.getDay(),k=(d<a?7:0)+d-a,f=new Date(t);f.setDate(t.getDate()-k);const p=[];for(let _=0;_<7;_++){const l=new Date(f);l.setDate(f.getDate()+_);const ae=l.getFullYear(),j=String(l.getMonth()+1).padStart(2,"0"),O=String(l.getDate()).padStart(2,"0");p.push(`${ae}-${j}-${O}`)}return p}function Ja(){try{const r=window.AudioContext||window.webkitAudioContext;if(!r)return;const a=new r,t=a.currentTime,d=a.createOscillator(),k=a.createGain();d.type="sine",d.frequency.setValueAtTime(523.25,t),d.frequency.exponentialRampToValueAtTime(783.99,t+.15),k.gain.setValueAtTime(.2,t),k.gain.exponentialRampToValueAtTime(.001,t+.35),d.connect(k),k.connect(a.destination),d.start(t),d.stop(t+.35)}catch{}}function Cn(r,a={}){const{userRole:t="employee",currentUser:d=null,onNavigate:k=null}=a,f=t==="superadmin"||t==="admin",p=String(t||d?.role||"").toLowerCase()==="superadmin";let _=Ka(),l={selectedDate:st(),viewMode:"daily",filterStatus:"all",searchQuery:"",groupByEmployee:f,collapsedEmployees:{},selectedCategory:"all",selectedPersonnelId:"all",reportPersonnelId:"all",tasks:[],personnelList:[],clientList:[],loading:!1};Qa(),ae();async function ae(){l.loading=!0,j();try{const n=[at("/tasks"),at("/personnel").catch(()=>[]),at("/clients").catch(()=>[])],[x,w,C]=await Promise.all(n);l.tasks=Array.isArray(x)?x:[],w&&(l.personnelList=Array.isArray(w)?w:[]),C&&(l.clientList=Array.isArray(C)?C:[])}catch(n){$("Failed to load planner tasks: "+n.message,!0)}finally{l.loading=!1,de()}}function j(){r.innerHTML=`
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
    `}function O(n){return l.tasks.filter(x=>{if(x.isDeleted===!0)return!1;if(f&&l.selectedPersonnelId!=="all"){const A=x.personnelId?._id||x.personnelId,L=String(A)===String(l.selectedPersonnelId),R=Array.isArray(x.coOwners)&&x.coOwners.some(y=>{const M=y.personnelId?._id||y.personnelId||y.userId?._id||y.userId;return String(M)===String(l.selectedPersonnelId)});if(!L&&!R)return!1}const w=x.completionDateStr||x.dateStr||(x.dueDate?new Date(x.dueDate).toISOString().slice(0,10):""),C=x.assignedDateStr||(x.assignedDate?new Date(x.assignedDate).toISOString().slice(0,10):"")||(x.createdAt?new Date(x.createdAt).toISOString().slice(0,10):"")||w;if(x.status==="In Progress"){const A=C&&w&&C<=w?C:w||C,L=C&&w&&C<=w?w:C||w;if(A&&L){if(n>=A&&n<=L)return!0}else{if(w&&w===n)return!0;if(C&&C===n)return!0}}return w&&w===n||x.status!=="Completed"&&C&&C===n?!0:!w&&!C?n===st():!1})}function Q(n,x){if(n.status==="Completed")return!1;const w=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):"");return w?w<x:!1}function ie(n,x){const w=n.length,C=n.filter(M=>M.status==="Completed").length,A=n.filter(M=>M.status==="In Progress").length,L=n.filter(M=>M.status==="Pending"||M.status==="Todo").length,R=n.filter(M=>Q(M,x)).length,y=w>0?Math.round(C/w*100):0;return{total:w,completed:C,inProgress:A,pending:L,overdue:R,percent:y}}function de(){const n=st(),x=l.selectedDate===n,w=O(l.selectedDate),C=ie(w,n);r.innerHTML=`
      <div class="ci360-planner-wrap ${_.density==="compact"?"is-compact":""}">
        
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
              <h1 class="ci360-planner-heading">${b(_.displayName||"Daily Planner")}</h1>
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
              <span class="date-text" id="displayDateLabel">${Ht(l.selectedDate)}</span>
              <input type="date" class="ci360-hidden-date-input" id="hiddenDateInput" value="${l.selectedDate}">
            </div>

            <button type="button" class="ci360-nav-arrow" id="btnNextDay" title="Next Day">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 18 15 12 9 6"/></svg>
            </button>

            <button type="button" class="ci360-today-btn ${x?"is-current":""}" id="btnJumpToday">
              Today
            </button>
          </div>

          <!-- Superadmin Team Filter -->
          ${f?`
            <div class="ci360-team-filter-wrap">
              <label for="admTeamSelect" class="ci360-label-inline">Team:</label>
              <select id="admTeamSelect" class="ci360-select-inline">
                <option value="all" ${l.selectedPersonnelId==="all"?"selected":""}>All Team Members</option>
                ${l.personnelList.map(A=>`
                  <option value="${A._id}" ${l.selectedPersonnelId===String(A._id)?"selected":""}>
                    ${b(A.name)} (${b(A.department||A.role||"Team")})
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
          ${Oe(w,C)}
        </main>

      </div>
    `,At(),Ot()}function Oe(n,x){return l.viewMode==="weekly"?It():l.viewMode==="report"?nt():gt(n,x)}function gt(n,x){const w=st(),C=l.selectedDate<w;let A=n;if(l.filterStatus==="pending"?A=A.filter(y=>y.status==="Pending"||y.status==="Todo"):l.filterStatus==="in_progress"?A=A.filter(y=>y.status==="In Progress"):l.filterStatus==="completed"?A=A.filter(y=>y.status==="Completed"):l.filterStatus==="overdue"?A=A.filter(y=>Q(y,w)):l.filterStatus==="recent"&&(A=[...n].sort((y,M)=>new Date(M.updatedAt||M.createdAt||0)-new Date(y.updatedAt||y.createdAt||0))),l.searchQuery){const y=l.searchQuery.toLowerCase().trim();A=A.filter(M=>{const B=(M.title||"").toLowerCase(),m=(M.description||"").toLowerCase(),q=(M.category||"").toLowerCase(),I=(M.clientName||"").toLowerCase(),o=(M.personnelId?.name||M.userId?.name||"").toLowerCase(),i=(M.createdByName||M.createdBy?.name||(M.createdBy?.email?M.createdBy.email.split("@")[0]:"")).toLowerCase(),e=Array.isArray(M.coOwners)?M.coOwners.map(u=>(u.name||"").toLowerCase()).join(" "):"",s=(M.clientId?.name||M.jobId?.clientId?.name||"").toLowerCase();return B.includes(y)||m.includes(y)||q.includes(y)||I.includes(y)||o.includes(y)||i.includes(y)||e.includes(y)||s.includes(y)})}l.filterStatus!=="recent"&&A.sort((y,M)=>{if(y.status==="Completed"&&M.status!=="Completed")return 1;if(y.status!=="Completed"&&M.status==="Completed")return-1;const B={Urgent:0,High:1,Medium:2,Low:3};return(B[y.priority]||2)-(B[M.priority]||2)});const L=new Map;A.forEach(y=>{let M="unassigned",B="Unassigned / Team",m="",q="";y.personnelId&&typeof y.personnelId=="object"&&y.personnelId._id?(M=String(y.personnelId._id),B=y.personnelId.name||"Team Member",q=y.personnelId.role||"Personnel",m=y.personnelId.department||""):y.userId&&typeof y.userId=="object"&&y.userId._id?(M=String(y.userId._id),B=y.userId.name||"User",q=y.userId.role||"Member"):(y.createdByName||y.createdBy&&y.createdBy.name)&&(B=y.createdByName||y.createdBy.name,M="creator_"+B.toLowerCase().replace(/[^a-z0-9]/g,"_"),q="Creator"),L.has(M)||L.set(M,{key:M,name:B,department:m,role:q,tasks:[]}),L.get(M).tasks.push(y)});const R=Array.from(L.values()).sort((y,M)=>y.key==="unassigned"?1:M.key==="unassigned"?-1:y.name.localeCompare(M.name));return`
      <div class="ci360-today-focus-section">
        
        <!-- Section Header with Search & Filter Chips -->
        <div class="ci360-focus-header">
          <div class="ci360-focus-title-wrap" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <h2 class="ci360-focus-title" style="margin:0;">
              <span class="accent-dot"></span>
              ${C?"Focus Archive":"Today's Focus"}
            </h2>
            <span class="ci360-task-count-badge">${A.length} ${A.length===1?"task":"tasks"}</span>
            ${p||!C?`
              <button type="button" class="ci360-btn-primary" id="btnFocusAddTask" style="padding:6px 14px;font-size:12.5px;font-weight:700;display:inline-flex;align-items:center;gap:6px;border-radius:var(--r-md);margin-left:4px;cursor:pointer;box-shadow:0 2px 6px rgba(0,112,243,0.25);">
                <span style="font-size:15px;line-height:1;font-weight:800;">+</span> Add Task
              </button>
            `:""}
          </div>

          <div class="ci360-focus-controls">
            <!-- Filter Pills -->
            <div class="ci360-filter-pills">
              <button type="button" class="filter-pill ${l.filterStatus==="all"?"active":""}" data-f="all">All (${x.total})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="pending"?"active":""}" data-f="pending">Pending (${x.pending})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="in_progress"?"active":""}" data-f="in_progress">In Progress (${x.inProgress})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="completed"?"active":""}" data-f="completed">Completed (${x.completed})</button>
              <button type="button" class="filter-pill ${l.filterStatus==="recent"?"active":""}" data-f="recent" title="Latest added, completed, or changed tasks">🕒 Recent</button>
              ${x.overdue>0?`
                <button type="button" class="filter-pill overdue ${l.filterStatus==="overdue"?"active":""}" data-f="overdue">Overdue (${x.overdue})</button>
              `:""}
            </div>

            <!-- Admin Employee Grouping Controls -->
            ${f?`
              <div class="ci360-admin-emp-controls" style="display:flex;align-items:center;gap:6px;">
                <button type="button" class="filter-pill ${l.groupByEmployee?"active":""}" id="btnToggleEmpGrouping" title="Group and collapse tasks by employee">
                  👥 ${l.groupByEmployee?"By Employee":"Flat List"}
                </button>
                ${l.groupByEmployee&&R.length>0?`
                  <button type="button" class="filter-pill" id="btnExpandAllEmp" title="Expand all employee tasks">⊞ Expand</button>
                  <button type="button" class="filter-pill" id="btnCollapseAllEmp" title="Collapse all employee tasks">⊟ Collapse</button>
                `:""}
              </div>
            `:""}

            <!-- Search Bar with employee search support -->
            <div class="ci360-search-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" id="plannerTaskSearchInp" placeholder="Search tasks, client name, employee or co-owner..." value="${b(l.searchQuery)}">
              ${l.searchQuery?'<button type="button" id="btnClearSearch" class="clear-search-btn">×</button>':""}
            </div>
          </div>
        </div>

        <!-- Past Date Banner (Only for Previous Dates when restricted) -->
        ${C&&!p?`
          <div class="ci360-past-date-banner">
            <div class="past-banner-icon">🔒</div>
            <div class="past-banner-body">
              <div class="past-banner-title">Previous Date (${tt(l.selectedDate)})</div>
              <div class="past-banner-desc">
                Adding new tasks on previous dates is restricted. You can edit existing tasks, adjust completion dates, or mark tasks as completed.
              </div>
            </div>
          </div>
        `:""}

        <!-- Task List or Empty State -->
        <div class="ci360-tasks-container">
          ${A.length===0?yt(C):f&&l.groupByEmployee?`
              <div class="ci360-emp-groups-container">
                ${R.map(y=>{const M=!!l.collapsedEmployees[y.key],B=y.tasks.filter(o=>o.status==="Completed").length,m=y.tasks.filter(o=>o.status==="In Progress").length,q=y.tasks.filter(o=>o.status==="Pending"||o.status==="Todo").length,I=y.tasks.length>0?Math.round(B/y.tasks.length*100):0;return`
                    <div class="ci360-emp-group-card ${M?"is-collapsed":""}" data-emp-key="${y.key}">
                      <div class="ci360-emp-group-header" data-action="toggle-emp-group" data-emp-key="${y.key}" role="button" tabindex="0">
                        <div class="emp-group-left">
                          <span class="emp-collapse-icon">${M?"▶":"▼"}</span>
                          <div class="emp-avatar">${b((y.name||"U").charAt(0).toUpperCase())}</div>
                          <div class="emp-info">
                            <span class="emp-name">${b(y.name)}</span>
                            ${y.department||y.role?`<span class="emp-subtitle">${b(y.department?y.department+" · "+y.role:y.role)}</span>`:""}
                          </div>
                        </div>

                        <div class="emp-group-right">
                          <span class="emp-stat-pill total">${y.tasks.length} ${y.tasks.length===1?"task":"tasks"}</span>
                          <span class="emp-stat-pill done">${B} done</span>
                          ${m>0?`<span class="emp-stat-pill in-prog">${m} in progress</span>`:""}
                          ${q>0?`<span class="emp-stat-pill pending">${q} pending</span>`:""}
                          <div class="emp-mini-bar-wrap" title="${I}% completed">
                            <div class="emp-mini-bar-fill" style="width:${I}%;"></div>
                          </div>
                        </div>
                      </div>

                      ${M?"":`
                        <div class="ci360-emp-group-body">
                          <div class="ci360-task-list">
                            ${y.tasks.map(o=>Nt(o,w)).join("")}
                          </div>
                        </div>
                      `}
                    </div>
                  `}).join("")}
              </div>
            `:`
              <div class="ci360-task-list">
                ${A.map(y=>Nt(y,w)).join("")}
              </div>
            `}
        </div>

      </div>
    `}function yt(n=!1){return`
      <div class="ci360-empty-focus-state">
        <div class="empty-icon-wrap">${n?"📜":"✨"}</div>
        <h3>No tasks found for ${tt(l.selectedDate)}</h3>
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
    `}function Ct(n,x=""){const w=(n.personnelId?.name||n.userId?.name||"").trim(),C=(n.createdByName||n.createdBy?.name||(n.createdBy?.email?n.createdBy.email.split("@")[0]:"")).trim(),A=String(n.createdBy?.role||"").toLowerCase(),L=A==="superadmin"||A==="admin"||/^super\s*admin$/i.test(C);return w&&L?w:C||w||x}function Nt(n,x){const w=n.status==="Completed",C=Q(n,x),A=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):x),L=n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):"")||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):""),R=n.status==="In Progress"&&L&&A&&L!==A,y=`pri-${(n.priority||"medium").toLowerCase()}`,M=`status-${(n.status||"pending").toLowerCase().replace(/\s+/g,"-")}`,B=Ct(n);return`
      <div class="ci360-task-card ${w?"is-completed":""} ${C?"is-overdue":""}" data-id="${n._id}">
        
        <!-- Completion Checkbox -->
        <button type="button" class="ci360-task-check ${w?"checked":""}" data-action="toggle" data-id="${n._id}" title="${w?"Reopen task":"Mark as done"}">
          <svg class="check-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </button>

        <!-- Main Task Info -->
        <div class="ci360-task-body">
          <div class="ci360-task-title-row">
            <span class="ci360-task-title">${b(n.title)}</span>
          </div>

          ${n.description?`
            <div class="ci360-task-desc">${b(n.description)}</div>
          `:""}

          <!-- Metadata Badges -->
          <div class="ci360-task-badges">
            <!-- Priority Badge -->
            <span class="ci360-badge ${y}">
              <span class="badge-dot"></span>
              ${b(n.priority||"Medium")}
            </span>

            <!-- Status Badge -->
            <span class="ci360-badge ${M}">
              ${b(n.status||"Pending")}
            </span>

            <!-- Completion Date / Date Span Badge (Always Visible & Prominent) -->
            ${R?`
              <span class="ci360-badge completion-badge" style="background:rgba(59,130,246,0.15);color:#3b82f6;border-color:rgba(59,130,246,0.3);" title="In Progress from ${tt(L)} to ${tt(A)}">
                📅 ${tt(L)} ➔ Due: ${tt(A)}
              </span>
            `:`
              <span class="ci360-badge completion-badge" title="Target Completion Date: ${A}">
                📅 Due: ${tt(A)}
              </span>
            `}

            <!-- Date Changed / Rescheduled Badge (prominently shown when date is changed) -->
            ${n.rescheduledFrom&&n.rescheduledFrom!==A?`
              <span class="ci360-badge date-changed-badge" title="Rescheduled from ${tt(n.rescheduledFrom)} to ${tt(A)} (${n.dateChangeCount||1} change${(n.dateChangeCount||1)>1?"s":""})">
                🔄 Date Changed: ${tt(n.rescheduledFrom)} ➔ ${tt(A)}
              </span>
            `:""}

            <!-- Added By Badge (Shows Who Created the Task) -->
            ${B?`
              <span class="ci360-badge creator-badge" title="Created / Added by: ${b(B)}">
                ✍️ Added by: ${b(B)}
              </span>
            `:""}

            <!-- Category (Hide if empty or General) -->
            ${n.category&&n.category.trim()&&!["general","#general"].includes(n.category.trim().toLowerCase())?`
              <span class="ci360-badge category-badge">
                #${b(n.category.replace(/^#/,""))}
              </span>
            `:""}

            <!-- Overdue Warning -->
            ${C?`
              <span class="ci360-badge overdue-badge">
                ⚠️ Past Due
              </span>
            `:""}

            <!-- Superadmin assigned employee name (if different from addedByName) -->
            ${f&&(n.personnelId?.name||n.userId?.name)&&(n.personnelId?.name||n.userId?.name)!==B?`
              <span class="ci360-badge personnel-badge" title="Assigned Employee">
                👤 Assigned: ${b(n.personnelId?.name||n.userId?.name)}
              </span>
            `:""}

            <!-- Co-Owners Badge (Multiple People) -->
            ${Array.isArray(n.coOwners)&&n.coOwners.length>0?`
              <span class="ci360-badge coowner-badge" style="background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);" title="Co-Owners: ${n.coOwners.map(m=>m.name).filter(Boolean).join(", ")}">
                👥 Co-Owners: ${b(n.coOwners.map(m=>m.name).filter(Boolean).join(", "))}
              </span>
            `:""}

            <!-- Client Badge -->
            ${n.clientName||n.clientId?.name||n.jobId?.clientId?.name?`
              <span class="ci360-badge client-badge" style="background:rgba(16,185,129,0.1);color:#10b981;border:1px solid rgba(16,185,129,0.25);" title="Client: ${b(n.clientName||n.clientId?.name||n.jobId?.clientId?.name)}">
                🏢 ${b(n.clientName||n.clientId?.name||n.jobId?.clientId?.name)}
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
          ${Array.isArray(n.attachments)&&n.attachments.some(m=>m.type&&m.type.startsWith("image/")||m.name&&m.name.match(/\.(png|jpe?g|gif|webp|svg)$/i))?`
            <div class="ci360-task-thumb-strip">
              ${n.attachments.filter(m=>m.type&&m.type.startsWith("image/")||m.name&&m.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).slice(0,6).map(m=>`
                <div class="ci360-att-thumb-box btn-preview-task-att" data-url="${b(m.url)}" data-name="${b(m.name)}" title="${b(m.name)}">
                  <img src="${b(m.url)}" alt="${b(m.name)}" loading="lazy" />
                </div>
              `).join("")}
              ${n.attachments.filter(m=>m.type&&m.type.startsWith("image/")||m.name&&m.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length>6?`
                <span class="att-more-count">+${n.attachments.filter(m=>m.type&&m.type.startsWith("image/")||m.name&&m.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length-6} more</span>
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
    `}function It(){const n=ea(l.selectedDate,_.weekStartsOn),x=tt(n[0]),w=tt(n[6]),C=st(),A=n.flatMap(M=>O(M)),L=new Map;A.forEach(M=>{const B=M._id?String(M._id):JSON.stringify(M);L.set(B,M)});const R=Array.from(L.values()),y=ie(R,C);return`
      <div class="ci360-weekly-planner-section">
        
        <!-- Week Navigator Banner -->
        <div class="ci360-week-banner">
          <div class="week-title-wrap">
            <h2 class="week-title">Weekly Schedule</h2>
            <span class="week-range-text">${x} – ${w}</span>
          </div>

          <div class="week-controls">
            <button type="button" class="ci360-btn-secondary" id="btnPrevWeek">‹ Prev Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnThisWeek">This Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnNextWeek">Next Week ›</button>
          </div>
        </div>

        <!-- 8-Card Modern Weekly Grid (7 Days + Week at a Glance) -->
        <div class="ci360-week-grid modern-grid">
          ${n.map(M=>{const B=M===C,m=M===l.selectedDate,q=O(M),I=ie(q,C),o=new Date(M+"T00:00:00"),i=o.toLocaleDateString("en-US",{weekday:"short"}),e=o.toLocaleDateString("en-US",{weekday:"long"}),s=o.toLocaleDateString("en-US",{month:"short"}),u=o.getDate();return`
              <div class="ci360-weekly-day-card ${B?"is-today":""} ${m?"is-selected":""}" data-date="${M}">
                
                <!-- Day Card Header -->
                <div class="weekly-day-header ${B?"today-banner":""}">
                  <div class="day-badge-box">
                    <span class="day-badge-name">${i}</span>
                    <span class="day-badge-num">${u}</span>
                  </div>
                  <div class="day-header-meta">
                    <div class="day-full-name">${e}, ${s} ${u}</div>
                    <div class="day-header-stats-row">
                      <span class="day-done-label">${I.completed}/${I.total} Done</span>
                      <div class="day-progress-track">
                        <div class="day-progress-bar" style="width: ${I.percent}%"></div>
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
                  `:q.map(h=>{const c=h.status==="Completed",W=(h.priority||"medium").toLowerCase(),Y=h.priority?h.priority.charAt(0).toUpperCase()+h.priority.slice(1).toLowerCase():"Medium";return`
                      <div class="weekly-task-item ${c?"done":""}" data-id="${h._id}">
                        <button type="button" class="weekly-check-btn ${c?"checked":""}" data-action="toggle" data-id="${h._id}" title="Mark ${c?"Incomplete":"Complete"}">
                          ${c?`
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          `:""}
                        </button>
                        <span class="weekly-task-title ${c?"strike":""}" data-action="edit" data-id="${h._id}" title="${b(h.title)}">
                          ${b(h.title)}
                        </span>
                        <span class="weekly-pri-badge pri-${W}">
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
    `}function nt(){const n=ea(l.selectedDate,_.weekStartsOn),x=Ht(n[0]),w=Ht(n[6]),C=st(),A=l.reportPersonnelId||"all",L=l.personnelList.find(o=>String(o._id)===String(A)),R=L?L.name:"",y=l.tasks.filter(o=>{if(o.isDeleted===!0)return!1;const i=o.completionDateStr||o.dateStr||(o.dueDate?new Date(o.dueDate).toISOString().slice(0,10):""),e=o.assignedDateStr||(o.assignedDate?new Date(o.assignedDate).toISOString().slice(0,10):"")||i;if(!(o.status==="In Progress"&&e&&i?n.some(u=>u>=e&&u<=i):n.includes(i)||n.includes(e)))return!1;if(A!=="all"){const u=String(o.personnelId?._id||o.personnelId||""),h=Array.isArray(o.coOwners)&&o.coOwners.some(c=>String(c.personnelId?._id||c.personnelId||c.userId?._id||c.userId||"")===String(A));return u===String(A)||h}return!0}),M=y.length,B=y.filter(o=>o.status==="Completed").length,m=y.filter(o=>o.status==="In Progress").length,q=M>0?Math.round(B/M*100):0,I={Urgent:0,High:0,Medium:0,Low:0};return y.forEach(o=>{const i=o.priority||"Medium";I[i]!==void 0&&I[i]++}),`
      <div class="ci360-report-section">
        
        <div class="ci360-report-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <h2 style="font-size:22px;margin:0 0 4px">Weekly Productivity Report</h2>
            <div style="font-size:13px;color:var(--text-3);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>Week Period: ${x} – ${w}</span>
              ${A!=="all"&&R?`
                <span class="badge blue" style="font-size:11.5px;padding:2px 8px;font-weight:700;">👤 Employee: ${b(R)}</span>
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
                  <option value="all" ${A==="all"?"selected":""}>👥 All Team Members</option>
                  ${l.personnelList.map(o=>`
                    <option value="${o._id}" ${String(o._id)===String(A)?"selected":""}>
                      👤 ${b(o.name)} (${b(o.department||o.role||"Member")})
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
            <span class="value" style="font-size:28px;color:var(--green-500)">${B}</span>
          </div>
          <div class="card kpi">
            <span class="label">In Progress</span>
            <span class="value" style="font-size:28px;color:var(--amber-500)">${m}</span>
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
                ${n.map(o=>{const i=O(o),e=ie(i,C);return`
                    <tr>
                      <td><strong>${Ya(o)}</strong></td>
                      <td>${tt(o)}</td>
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
              <div style="font-size:22px;font-weight:700">${I.Urgent}</div>
            </div>
            <div class="kpi-box pri-high" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--amber-600)">High</div>
              <div style="font-size:22px;font-weight:700">${I.High}</div>
            </div>
            <div class="kpi-box pri-medium" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--blue-600)">Medium</div>
              <div style="font-size:22px;font-weight:700">${I.Medium}</div>
            </div>
            <div class="kpi-box pri-low" style="padding:14px;border-radius:8px">
              <div style="font-size:12px;color:var(--green-600)">Low</div>
              <div style="font-size:22px;font-weight:700">${I.Low}</div>
            </div>
          </div>
        </div>

      </div>
    `}function At(){const n=document.getElementById("btnViewDaily"),x=document.getElementById("btnViewWeekly"),w=document.getElementById("btnViewReport");n&&(n.onclick=()=>{l.viewMode="daily",de()}),x&&(x.onclick=()=>{l.viewMode="weekly",de()}),w&&(w.onclick=()=>{l.viewMode="report",de()});const C=document.getElementById("btnPrevDay"),A=document.getElementById("btnNextDay"),L=document.getElementById("btnJumpToday"),R=document.getElementById("hiddenDateInput"),y=document.getElementById("datePickerBadge");C&&(C.onclick=()=>{l.selectedDate=sa(l.selectedDate,-1),de()}),A&&(A.onclick=()=>{l.selectedDate=sa(l.selectedDate,1),de()}),L&&(L.onclick=()=>{l.selectedDate=st(),de()}),y&&R&&(y.onclick=()=>{try{typeof R.showPicker=="function"?R.showPicker():R.focus()}catch{R.focus()}},R.onchange=c=>{c.target.value&&(l.selectedDate=c.target.value,de())});const M=document.getElementById("admTeamSelect");M&&(M.onchange=c=>{l.selectedPersonnelId=c.target.value,de()});const B=document.getElementById("btnOpenAddTaskModal");B&&(B.onclick=()=>{if(!p&&l.selectedDate<st()){$("Cannot add tasks on previous dates. Please select Today or a future date to schedule a new task.",!0);return}Xe()});const m=document.getElementById("btnOpenRecentModal");m&&(m.onclick=()=>{De()});const q=document.getElementById("btnPlannerActionsMenu"),I=document.getElementById("plannerActionsDropdown");q&&I&&(q.onclick=c=>{c.stopPropagation(),I.classList.toggle("hidden")},document.addEventListener("click",c=>{!I.contains(c.target)&&c.target!==q&&I.classList.add("hidden")}));const o=document.getElementById("btnActionImport");o&&(o.onclick=()=>{I?.classList.add("hidden"),_t()});const i=document.getElementById("btnActionExportPng");i&&(i.onclick=()=>{I?.classList.add("hidden"),Be()});const e=document.getElementById("btnActionExportPdf");e&&(e.onclick=()=>{I?.classList.add("hidden"),wt()});const s=document.getElementById("btnActionAdminReport");s&&(s.onclick=()=>{I?.classList.add("hidden"),Dt()});const u=document.getElementById("btnActionBackup");u&&(u.onclick=()=>{I?.classList.add("hidden"),T()});const h=document.getElementById("btnActionSettings");h&&(h.onclick=()=>{I?.classList.add("hidden"),re()})}function Ot(n){if(l.viewMode==="daily"){document.querySelectorAll(".filter-pill").forEach(e=>{e.onclick=()=>{l.filterStatus=e.dataset.f,de()}});const x=document.getElementById("plannerTaskSearchInp");x&&(x.oninput=e=>{const s=e.target.value;l.searchQuery=s;const u=e.target.selectionStart;de();const h=document.getElementById("plannerTaskSearchInp");if(h&&(h.focus(),u!==null))try{h.setSelectionRange(u,u)}catch{}});const w=document.getElementById("btnClearSearch");w&&(w.onclick=()=>{l.searchQuery="",de()});const C=document.getElementById("btnFocusAddTask");C&&(C.onclick=()=>{Xe(null,l.selectedDate)});const A=document.getElementById("btnEmptyStateAddTask");A&&(A.onclick=()=>{Xe(null,l.selectedDate)});const L=document.getElementById("quickAddTitleInp"),R=document.getElementById("quickAddCompletionDate"),y=document.getElementById("quickAddPriority"),M=document.getElementById("quickAddCategory"),B=document.getElementById("btnQuickAddSubmit"),m=async()=>{const e=st();if(!p&&l.selectedDate<e){$("Cannot add tasks on previous dates. You can only view, edit, or mark existing tasks complete.",!0);return}const s=(L?.value||"").trim();if(!s){$("Please enter a task title",!0),L?.focus();return}const u=(R?.value||"").trim()||l.selectedDate;if(!p&&u<e){$("Cannot set completion date on a previous date.",!0);return}try{const h={title:s,assignedDate:l.selectedDate,assignedDateStr:l.selectedDate,dateStr:u,completionDate:u,completionDateStr:u,dueDate:u,priority:y?.value||_.defaultPriority,category:M?.value&&!["general","#general"].includes(M.value.toLowerCase())?M.value:"",status:"Pending"};if(f){const W=document.getElementById("quickAddAssignee")?.value;W==="all"?(h.assignAll=!0,h.personnelId="all"):W==="me"||!W?h.personnelId=null:W?h.personnelId=W:l.selectedPersonnelId!=="all"&&(h.personnelId=l.selectedPersonnelId)}const c=await Ce("/tasks",h);l.tasks.unshift(c),$("Task added to today's focus! ✨"),L&&(L.value="",L.focus()),de()}catch(h){$(h.message,!0)}};B&&(B.onclick=m),L&&(L.onkeydown=e=>{e.key==="Enter"&&m()}),document.querySelectorAll('[data-action="toggle-emp-group"]').forEach(e=>{e.onclick=()=>{const s=e.dataset.empKey;l.collapsedEmployees[s]=!l.collapsedEmployees[s],de()}});const q=document.getElementById("btnToggleEmpGrouping");q&&(q.onclick=()=>{l.groupByEmployee=!l.groupByEmployee,de()});const I=document.getElementById("btnExpandAllEmp");I&&(I.onclick=()=>{l.collapsedEmployees={},de()});const o=document.getElementById("btnCollapseAllEmp");o&&(o.onclick=()=>{document.querySelectorAll(".ci360-emp-group-card").forEach(e=>{const s=e.dataset.empKey;s&&(l.collapsedEmployees[s]=!0)}),de()});const i=document.getElementById("btnEmptyStateImport");i&&(i.onclick=()=>_t())}if(l.viewMode==="weekly"){const x=document.getElementById("btnPrevWeek"),w=document.getElementById("btnNextWeek"),C=document.getElementById("btnThisWeek");x&&(x.onclick=()=>{l.selectedDate=sa(l.selectedDate,-7),de()}),w&&(w.onclick=()=>{l.selectedDate=sa(l.selectedDate,7),de()}),C&&(C.onclick=()=>{l.selectedDate=st(),de()}),document.querySelectorAll(".day-col-header").forEach(A=>{A.onclick=()=>{l.selectedDate=A.dataset.date,l.viewMode="daily",de()}}),document.querySelectorAll('[data-action="add-day"]').forEach(A=>{A.onclick=()=>{Xe(null,A.dataset.date)}})}if(l.viewMode==="report"){const x=document.getElementById("selectWeeklyReportEmployee");x&&(x.onchange=A=>{l.reportPersonnelId=A.target.value,de()});const w=document.getElementById("btnDownloadWeeklyPdf");w&&(w.onclick=()=>wt({personnelId:l.reportPersonnelId||"all"}));const C=document.getElementById("btnOpenAdminReportModal");C&&(C.onclick=()=>Dt())}r.querySelectorAll('[data-action="toggle"]').forEach(x=>{x.onclick=async w=>{w.stopPropagation();const C=x.dataset.id;await bt(C)}}),r.querySelectorAll('[data-action="edit"]').forEach(x=>{x.onclick=w=>{w.stopPropagation();const C=x.dataset.id,A=l.tasks.find(L=>L._id===C);A&&Xe(A)}}),r.querySelectorAll('[data-action="delete"]').forEach(x=>{x.onclick=async w=>{w.stopPropagation();const C=x.dataset.id;await zt(C)}}),r.querySelectorAll(".btn-preview-task-att").forEach(x=>{x.onclick=w=>{w.stopPropagation();const C=x.dataset.url,A=x.dataset.name;C&&Oa({url:C,name:A})}}),r.querySelectorAll(".btn-view-task-atts").forEach(x=>{x.onclick=w=>{w.stopPropagation();const C=x.dataset.id,A=l.tasks.find(L=>L._id===C);A&&Xe(A)}})}async function bt(n){const x=l.tasks.find(C=>C._id===n);if(!x)return;const w=x.status!=="Completed";try{const C=await ht(`/tasks/${n}/toggle`,{}),A=l.tasks.findIndex(L=>L._id===n);A!==-1&&(l.tasks[A]=C),w?(_.soundEnabled&&Ja(),$("Task marked as completed! 🎉")):$("Task reopened as pending."),de()}catch(C){$(C.message,!0)}}async function zt(n){const x=l.tasks.find(w=>w._id===n);if(x&&confirm(`Are you sure you want to remove "${x.title}" from your planner?
(It will be safely retained in the database archive.)`))try{await xt(`/tasks/${n}`),l.tasks=l.tasks.filter(w=>w._id!==n),$("Task removed from planner (safely stored in database archive)"),de()}catch(w){$(w.message,!0)}}function Qe(n,x){const w=document.querySelector(".ci360-emoji-palette");if(w){const u=w._ownerBtn===n;if(w.remove(),u)return}const C=[{name:"Smileys & Emotions",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","🥲","🥹","😊","😇","🙂","🙃","😉","😌","😍","🥰","😘","😗","😙","😚","😋","😛","😝","😜","🤪","🤨","🧐","🤓","😎","🥸","🤩","🥳","😏","😒","😞","😔","😟","😕","🙁","☹️","😣","😖","😫","😩","🥺","😢","😭","😤","😠","😡","🤬","🤯","😳","🥵","🥶","😱","😨","😰","😥","😓","🤗","🤔","🫣","🤭","🫢","🫡","🤫","🤥","😶","🫥","😐","😑","😬","🙄","😯","😦","😧","😮","😲","🥱","😴","🤤","😪","😵","😵‍💫","🤐","🥴","🤢","🤮","🤧","😷","🤒","🤕","🤑","🤠","😈","👿","👹","👺","🤡","💩","👻","💀","☠️","👽","👾","🤖","🎃"]},{name:"Hands & People",icon:"👋",emojis:["👋","🤚","🖐️","✋","🖖","🫱","🫲","🫳","🫴","👌","🤌","🤏","✌️","🤞","🫰","🤟","🤘","🤙","👈","👉","👆","🖕","👇","☝️","🫵","👍","👎","✊","👊","🤛","🤜","👏","🙌","🫶","👐","🤲","🤝","🙏","✍️","💅","🤳","💪","🦾","🦵","🦶","👂","🦻","👃","🧠","🫀","🫁","🦷","🦴","👀","👁️","👅","👄","🫦","👶","🧒","👦","👧","🧑","👨","👩","🧓","👴","👵","🙋","💁","🙅","🙆","🙇","🤦","🤷","👮","🕵️","💂","🥷","👷","🤴","👸","👳","👲","🧕","🤵","👰","🤰","🤱","👼","🎅","🤶","🦸","🦹","🧙","🧚","🧛","🧜","🧝","🧞","🧟"]},{name:"Hearts & Expressions",icon:"❤️",emojis:["❤️","🩷","🧡","💛","💚","💙","🩵","💜","🤎","🖤","🩶","🤍","💔","❤️‍🔥","❤️‍🩹","❣️","💕","💞","💓","💗","💖","💘","💝","💟","💋","💌","💯","💢","💥","💫","💦","💨","🕳️","💣","💬","👁️‍🗨️","🗨️","🗯️","💭","💤"]},{name:"Animals & Nature",icon:"🐶",emojis:["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐻‍❄️","🐨","🐯","🦁","🐮","🐷","🐽","🐸","🐵","🙈","🙉","🙊","🐒","🐔","🐧","🐦","🐤","🐣","🐥","🦆","🦅","🦉","🦇","🐺","🐗","🐴","🦄","🐝","🪱","🐛","🦋","🐌","🐞","🐜","🪰","🪲","🪳","🦟","🦗","🕷️","🕸️","🐢","🐍","🦎","🦖","🦕","🐙","🦑","🦐","🦞","🦀","🐡","🐠","🐟","🐬","🐳","🐋","🦈","🦭","🐊","🐅","🐆","🦓","🦍","🦧","🐘","🦛","🦏","🐪","🐫","🦒","🦘","🦬","🐃","🐂","🐄","🐎","🐖","🐏","🐑","🦙","🐐","🦌","🐕","🐩","🦮","🐈","🪶","🐓","🦃","🦤","🦚","🦜","🦢","🦩","🕊️","🐇","🦝","🦨","🦡","🦫","🦦","🦥","🐁","🐀","🐿️","🦔","🐾","🌲","🌳","🌴","🌵","🌾","🌿","☘️","🍀","🍁","🍂","🍃","🌸","🌺","🌻","🌹","🥀","🌷","🌼","💐","🍄","🌍","🌎","🌏","🌑","🌒","🌓","🌔","🌕","🌖","🌗","🌘","🌙","🌚","🌛","🌜","☀️","🌞","⭐","🌟","🌠","☁️","⛅","⛈️","🌧️","🌩️","🌈","⚡","❄️","🔥","💧","🌊"]},{name:"Food & Drink",icon:"🍔",emojis:["🍏","🍎","🍐","🍊","🍋","🍌","🍉","🍇","🍓","🫐","🍈","🍒","🍑","🥭","🍍","🥥","🥝","🍅","🍆","🥑","🥦","🥬","🥒","🌶️","🫑","🌽","🥕","🫒","🧄","🧅","🥔","🍠","🥐","🥯","🍞","🥖","🥨","🧀","🥚","🍳","🧈","🥞","🧇","🥓","🥩","🍗","🍖","🦴","🌭","🍔","🍟","🍕","🫓","🥪","🥙","🧆","🌮","🌯","🫔","🥗","🥘","🫕","🥫","🍝","🍜","🍲","🍛","🍣","🍱","🥟","🦪","🍤","🍙","🍚","🍘","🍥","🥠","🥮","🍢","🍡","🍧","🍨","🍦","🥧","🧁","🍰","🎂","🍮","🍭","🍬","🍫","🍿","🍩","🍪","🌰","🥜","🍯","🥛","🍼","🫖","☕","🍵","🧃","🥤","🧋","🍶","🍺","🍻","🥂","🍷","🥃","🍸","🍹","🧉","🍾","🧊"]},{name:"Activities & Celebration",icon:"🎉",emojis:["⚽","🏀","🏈","⚾","🥎","🎾","🏐","🏉","🥏","🎱","🪀","🏓","🏸","🏒","🏑","🥍","🏏","🪃","🥅","⛳","🪁","🏹","🎣","🤿","🥊","🥋","🎽","🛹","🛼","🛷","⛸️","🥌","🎿","⛷️","🏂","🪂","🏋️","🤼","🤸","⛹️","🤺","🏇","🧘","🏄","🏊","🤽","🚣","🧗","🚴","🏆","🥇","🥈","🥉","🏅","🎖️","🏵️","🎗️","🎫","🎟️","🎪","🤹","🎭","🩰","🎨","🎬","🎤","🎧","🎼","🎹","🥁","🪘","🎷","🎺","🎸","🪕","🎻","🎲","♟️","🎯","🎳","🎮","🎰","🧩","🎉","🎊","🎈","🎁","🎀","🪅","🪩"]},{name:"Work & Objects",icon:"🚀",emojis:["🚀","✈️","🚗","🚕","🚌","🏠","🏢","⌚","📱","💻","⌨️","🖥️","🖨️","🖱️","💾","📷","📹","🎥","📞","📺","🎙️","⏱️","⏰","🕰️","⌛","⏳","🔋","🔌","💡","🔦","🕯️","💸","💵","🪙","💰","💳","💎","⚖️","🧰","🔧","🔨","🛠️","⚙️","🧲","🔑","🗝️","🚪","🛍️","🛒","✉️","📧","📨","📩","📤","📥","📦","📮","✏️","✒️","🖋️","🖊️","🖌️","🖍️","📝","💼","📁","📂","🗂️","📅","📆","🗒️","🗓️","📇","📈","📉","📊","📋","📌","📍","📎","🖇️","📏","📐","✂️","🗃️","🗄️","🗑️","🔒","🔓","🔐"]},{name:"Symbols & Flags",icon:"✅",emojis:["✅","☑️","✔️","❌","❎","⚠️","❗","❕","❓","❔","‼️","⁉️","➕","➖","➗","✖️","♾️","💲","💱","™️","©️","®️","〰️","➰","➿","🔚","🔙","🔛","🔝","🔜","🔴","🟠","🟡","🟢","🔵","🟣","⚫","⚪","🟤","🔺","🔻","🔸","🔹","🔶","🔷","🔳","🔲","▪️","▫️","◼️","◻️","🟥","🟧","🟨","🟩","🟦","🟪","⬛","⬜","🟫","🔊","🔇","🔉","📢","📣","🔔","🔕","♠️","♣️","♥️","♦️","🃏","🕐","🕑","🕒","🕓","🕔","🕕","🕖","🕗","🕘","🕙","🕚","🕛","🏳️","🏴","🏁","🚩","🏳️‍🌈","🏳️‍⚧️","🇮🇳","🇺🇸","🇬🇧","🇦🇪","🇸🇬","🇨🇦","🇦🇺","🇩🇪","🇫🇷","🇯🇵"]}],A={"😢":"cry sad tear","😭":"cry sobbing crying loud tears","🥹":"cry happy tear holding back","😿":"cry cat sad","😥":"sad sweat relieved","😰":"anxious sweat","😔":"sad pensive","😞":"disappointed sad","💔":"broken heart sad","🖕":"middle finger fuck rude hand","👍":"thumbs up ok good yes","👎":"thumbs down bad no","🙏":"pray please thanks namaste","👏":"clap applause","🙌":"hands celebrate","💪":"muscle strong gym","😂":"laugh joy funny lol","🤣":"rofl laugh funny","😀":"smile happy grin","😍":"love heart eyes","🥰":"love hearts","😘":"kiss love","😎":"cool sunglasses","😡":"angry mad rage","🤬":"swear angry curse","😠":"angry","🤯":"mind blown","🥳":"party celebrate birthday","🔥":"fire hot lit","🚀":"rocket launch fast","✅":"check done yes complete","❌":"cross no wrong cancel","⚠️":"warning alert","❤️":"heart love red","💯":"100 hundred perfect","🎉":"party celebrate","☕":"coffee tea break","💼":"work briefcase office","📌":"pin note","📝":"note write memo","📅":"calendar date schedule","⏰":"alarm clock time","💰":"money bag cash","🇮🇳":"india flag","🇺🇸":"usa flag"};let L=0,R="";const y=document.createElement("div");y.className="ci360-emoji-palette",y._ownerBtn=n;function M(){const u=R.trim().toLowerCase();return u?Array.from(new Set(C.flatMap(c=>c.emojis))).filter(c=>{const W=A[c]||"",Y=C.some(z=>z.emojis.includes(c)&&z.name.toLowerCase().includes(u));return W.includes(u)||Y||c===u}):C[L].emojis}function B(){const u=y.querySelector(".ci360-emoji-grid");if(!u)return;const h=M();u.innerHTML=h.length?h.map(c=>`<button type="button" class="ci360-emoji-cell" data-emoji="${c}">${c}</button>`).join(""):'<div style="grid-column:1/-1;text-align:center;padding:16px;font-size:12px;color:var(--text-3);">No matching emoji</div>',u.querySelectorAll(".ci360-emoji-cell").forEach(c=>{c.onclick=W=>{W.stopPropagation();const Y=c.dataset.emoji;if(x&&Y){const z=x.value||"",D=typeof x.selectionStart=="number"?x.selectionStart:z.length,ce=typeof x.selectionEnd=="number"?x.selectionEnd:z.length;x.value=z.slice(0,D)+Y+z.slice(ce);const ye=D+Y.length;x.focus(),typeof x.setSelectionRange=="function"&&x.setSelectionRange(ye,ye)}y.remove(),document.removeEventListener("mousedown",s)}})}function m(){y.innerHTML=`
        <div style="margin-bottom:6px;">
          <input type="text" class="ci360-emoji-search input" placeholder="Search emoji (e.g. cry, middle, fire)..." value="${b(R)}" style="width:100%;padding:5px 8px;font-size:12px;" />
        </div>
        <div class="ci360-emoji-tabs">
          ${C.map((h,c)=>`
            <button type="button" class="ci360-emoji-tab ${!R&&c===L?"active":""}" data-cat="${c}" title="${h.name}">${h.icon}</button>
          `).join("")}
        </div>
        <div class="ci360-emoji-grid"></div>
      `;const u=y.querySelector(".ci360-emoji-search");u&&(u.oninput=h=>{R=h.target.value,y.querySelectorAll(".ci360-emoji-tab").forEach((c,W)=>{c.classList.toggle("active",!R.trim()&&W===L)}),B()}),y.querySelectorAll(".ci360-emoji-tab").forEach(h=>{h.onclick=c=>{c.stopPropagation(),R="",u&&(u.value=""),L=Number(h.dataset.cat)||0,y.querySelectorAll(".ci360-emoji-tab").forEach((W,Y)=>{W.classList.toggle("active",Y===L)}),B()}}),B()}m(),document.body.appendChild(y);const q=n.getBoundingClientRect(),I=310,o=290;let i=q.right-I;i<10&&(i=10),i+I>window.innerWidth-10&&(i=window.innerWidth-I-10);let e=q.bottom+6;e+o>window.innerHeight-10&&(e=Math.max(10,q.top-o-6)),y.style.left=`${i}px`,y.style.top=`${e}px`;function s(u){!y.contains(u.target)&&u.target!==n&&!n.contains(u.target)&&(y.remove(),document.removeEventListener("mousedown",s))}setTimeout(()=>document.addEventListener("mousedown",s),0)}function Xe(n=null,x=null){const w=!!n,C=st(),A=n?n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):"")||n.dateStr||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):l.selectedDate):x&&x>=C?x:l.selectedDate>=C?l.selectedDate:C;n?n.completionDateStr||n.dueDate&&new Date(n.dueDate).toISOString().slice(0,10):x&&x>=C||l.selectedDate>=C&&l.selectedDate;const L=`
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
              <input type="text" id="taskTitle" class="input" placeholder="e.g. Prepare client deck for review" value="${b(n?.title||"")}" style="padding-right:40px;" required autofocus>
              <button type="button" id="btnTaskTitleEmoji" class="ci360-emoji-btn" title="Add Emoji to Task Title">😀</button>
            </div>
          </div>

          <!-- Description -->
          <div class="form-group">
            <label for="taskDesc">Description / Notes</label>
            <div class="ci360-emoji-input-wrap">
              <textarea id="taskDesc" class="input" rows="3" placeholder="Key deliverables, context, or checklist details..." style="padding-right:40px;">${b(n?.description||"")}</textarea>
              <button type="button" id="btnTaskDescEmoji" class="ci360-emoji-btn is-textarea" title="Add Emoji to Description">😀</button>
            </div>
          </div>

          <!-- Date Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskDate">Assigned Date</label>
              <input type="date" id="taskDate" class="input" value="${A}" ${w||p?"":`min="${C}"`}>
            </div>
            <div class="form-group flex-1">
              <label for="taskCompletionDate">Completion Date</label>
              <input type="date" id="taskCompletionDate" class="input" value="${n?.completionDateStr||(n?.dueDate?new Date(n.dueDate).toISOString().slice(0,10):"")}" ${w||p?"":`min="${C}"`} placeholder="Defaults to that day">
              <small style="color:var(--text-3);font-size:11px;">If left blank, will default to that day (${A})</small>
            </div>
          </div>

          <!-- Priority, Status, Category Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskPriority">Priority</label>
              <select id="taskPriority" class="input">
                <option value="Low" ${n?.priority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${!n&&_.defaultPriority==="Medium"||n?.priority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${!n&&_.defaultPriority==="High"||n?.priority==="High"?"selected":""}>High</option>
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
              <input type="text" id="taskClientName" class="input" list="clientOptions" placeholder="Enter or select client name..." value="${b(n?.clientName||(n?.category&&n.category!=="General"?n.category:""))}">
              <datalist id="clientOptions">
                ${(l.clientList||[]).map(N=>`<option value="${b(N.name)}">`).join("")}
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
                ${l.personnelList.map(N=>{const pe=n?.personnelId?._id===N._id||n?.personnelId===N._id;return`<option value="${N._id}" ${pe?"selected":""}>👤 ${b(N.name)} (${b(N.department||N.role||"Member")})</option>`}).join("")}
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
              ${l.personnelList.map(N=>`
                <option value="${N._id}">+ 👤 ${b(N.name)} (${b(N.department||N.role||"Member")})</option>
              `).join("")}
            </select>
          </div>

          <!-- Attachments & Paste Screenshot Section -->
          <div class="form-group" style="margin-top:14px;">
            ${Ua({id:"task-attachments-uploader",label:"Attachments & Screenshots",subtitle:"Drag & drop files, browse local files, or paste screenshot anywhere with Ctrl+V"})}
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
    `,R=Qt(L),y=R.querySelector("#taskForm"),M=R.querySelector("#btnModalClose"),B=R.querySelector("#btnCancelModal"),m=R.querySelector("#btnModalDeleteTask"),q=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(N=>N.remove()),R.remove()};M&&(M.onclick=q),B&&(B.onclick=q);const I=R.querySelector("#taskTitle"),o=R.querySelector("#taskDesc"),i=R.querySelector("#btnTaskTitleEmoji"),e=R.querySelector("#btnTaskDescEmoji");i&&I&&(i.onclick=N=>{N.preventDefault(),N.stopPropagation(),Qe(i,I)}),e&&o&&(e.onclick=N=>{N.preventDefault(),N.stopPropagation(),Qe(e,o)}),m&&n&&(m.onclick=async()=>{q(),await zt(n._id)});let s=[];n&&Array.isArray(n.coOwners)&&(s=n.coOwners.map(N=>({personnelId:N.personnelId?._id||N.personnelId||null,userId:N.userId?._id||N.userId||null,name:N.name||N.personnelId?.name||"",role:N.role||N.personnelId?.role||"",department:N.department||N.personnelId?.department||""})).filter(N=>N.personnelId||N.name));const u=R.querySelector("#coOwnersSelectedContainer"),h=R.querySelector("#taskCoOwnerSelect"),c=R.querySelector("#taskCoOwnerSearchInput"),W=R.querySelector("#taskCoOwnerClearBtn"),Y=R.querySelector("#taskCoOwnerDropdownResults"),z=R.querySelector("#coOwnersCountBadge"),D=()=>{z&&(s.length>0?(z.textContent=String(s.length),z.style.display="inline-block"):z.style.display="none")},ce=N=>{if(!N||!N._id)return;s.some(be=>String(be.personnelId)===String(N._id))||(s.push({personnelId:N._id,name:N.name,role:N.role||"",department:N.department||""}),ye()),c&&(c.value="",W&&(W.style.display="none"),Pe(""),c.focus())},ye=()=>{if(u){if(D(),s.length===0){u.innerHTML='<span style="font-size:11.5px;color:var(--text-4);font-style:italic;">No co-owners added yet</span>';return}u.innerHTML=s.map((N,pe)=>`
        <span class="co-owner-chip" style="display:inline-flex;align-items:center;gap:6px;background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);border-radius:16px;padding:3px 10px;font-size:12px;font-weight:600;">
          👤 ${b(N.name)}
          <button type="button" class="btn-remove-co" data-idx="${pe}" style="background:transparent;border:none;color:var(--accent);cursor:pointer;font-size:14px;line-height:1;padding:0;margin-left:2px;font-weight:bold;" title="Remove co-owner">×</button>
        </span>
      `).join(""),u.querySelectorAll(".btn-remove-co").forEach(N=>{N.onclick=()=>{const pe=parseInt(N.dataset.idx,10);s.splice(pe,1),ye(),Y&&Y.style.display!=="none"&&Pe(c?c.value:"")}})}},Pe=(N="")=>{if(!Y)return;const pe=(N||"").toLowerCase().trim(),be=Array.isArray(l.personnelList)?l.personnelList:[],X=be.filter(Z=>{if(!pe)return!0;const fe=(Z.name||"").toLowerCase(),Le=(Z.department||"").toLowerCase(),Ye=(Z.role||"").toLowerCase(),Ae=(Z.email||"").toLowerCase();return fe.includes(pe)||Le.includes(pe)||Ye.includes(pe)||Ae.includes(pe)});if(X.length===0){Y.innerHTML=`
          <div style="padding:14px 16px;font-size:12px;color:var(--text-3);text-align:center;">
            🔍 No team members found matching "<strong>${b(pe)}</strong>"
          </div>
        `,Y.style.display="block";return}Y.innerHTML=X.map(Z=>{const fe=s.some(Ye=>String(Ye.personnelId)===String(Z._id)),Le=(Z.name||"U").charAt(0).toUpperCase();return`
          <div class="co-owner-result-item ${fe?"already-added":""}" data-id="${Z._id}">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <span style="width:26px;height:26px;border-radius:50%;background:rgba(0,112,243,0.12);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;">
                ${Le}
              </span>
              <div style="min-width:0;flex:1;">
                <div style="font-weight:600;font-size:12.5px;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  ${b(Z.name)}
                </div>
                <div style="font-size:11px;color:var(--text-3);">
                  ${b(Z.department||Z.role||"Member")}
                </div>
              </div>
            </div>
            <div style="flex-shrink:0;">
              ${fe?`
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
        `}).join(""),Y.querySelectorAll(".co-owner-result-item:not(.already-added)").forEach(Z=>{Z.onclick=fe=>{fe.stopPropagation();const Le=Z.dataset.id,Ye=be.find(Ae=>String(Ae._id)===String(Le));Ye&&ce(Ye)}}),Y.style.display="block"};ye(),c&&(c.onfocus=()=>{Pe(c.value)},c.oninput=N=>{const pe=N.target.value;W&&(W.style.display=pe?"block":"none"),Pe(pe)},c.onkeydown=N=>{if(N.key==="Escape")Y&&(Y.style.display="none");else if(N.key==="Enter"){N.preventDefault();const pe=Array.isArray(l.personnelList)?l.personnelList:[],be=(c.value||"").toLowerCase().trim(),X=pe.find(Z=>s.some(Le=>String(Le.personnelId)===String(Z._id))?!1:be?(Z.name||"").toLowerCase().includes(be)||(Z.department||"").toLowerCase().includes(be):!0);X&&ce(X)}}),W&&(W.onclick=N=>{N.stopPropagation(),c&&(c.value="",c.focus()),W.style.display="none",Pe("")});const ke=N=>{const pe=R.querySelector(".co-owner-search-box-wrap");pe&&!pe.contains(N.target)&&Y&&(Y.style.display="none")};R.addEventListener("click",ke),h&&(h.onchange=()=>{const N=h.value;if(!N)return;const pe=l.personnelList.find(be=>String(be._id)===String(N));pe&&ce(pe),h.value=""}),Ha("task-attachments-uploader",{existing:Array.isArray(n?.attachments)?n.attachments:[]});const Ie=async N=>{const pe=N.clipboardData?.items;if(!pe||!pe.length)return;const be=[];for(let X=0;X<pe.length;X++)if(pe[X].type&&pe[X].type.startsWith("image/")){const Z=pe[X].getAsFile();if(Z){const fe=Z.type.split("/")[1]||"png",Ye=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),Ae=new File([Z],`screenshot-${Ye}.${fe}`,{type:Z.type});be.push(Ae)}}if(be.length>0){N.preventDefault(),$(`Pasting ${be.length} screenshot(s)... 📸`);for(const X of be)try{const Z=await Ga(X);if(Z){const fe=Ia("task-attachments-uploader");Wa("task-attachments-uploader",[...fe,Z]),$("Screenshot attached successfully! 📸")}}catch(Z){$("Failed to paste screenshot: "+(Z.message||"Error"),!0)}}};R.addEventListener("paste",Ie),y.onsubmit=async N=>{N.preventDefault();const pe=R.querySelector("#taskTitle").value.trim(),be=R.querySelector("#taskDesc").value.trim(),X=R.querySelector("#taskDate").value||A,fe=R.querySelector("#taskCompletionDate")?.value?.trim()||X||l.selectedDate,Le=R.querySelector("#taskPriority").value,Ye=R.querySelector("#taskStatus").value,Ae=(R.querySelector("#taskClientName")?.value||R.querySelector("#taskCategory")?.value||"").trim(),Lt=Ae||"",Et=Ia("task-attachments-uploader");if(!pe){$("Task title is required",!0);return}if(!w&&!p&&(fe<C||X<C)){$("Cannot add tasks on previous dates. New tasks can only be scheduled for today or future dates.",!0);return}const ut={title:pe,description:be,assignedDate:X,assignedDateStr:X,dateStr:fe,completionDate:fe,completionDateStr:fe,dueDate:fe,startTime:"",dueTime:"",priority:Le,status:Ye,category:Lt,clientName:Ae,attachments:Et,coOwners:s};if(f){const Ze=R.querySelector("#taskAssignee")?.value;Ze==="all"?(ut.assignAll=!0,ut.personnelId="all"):!Ze||Ze==="me"||Ze==="myself"||Ze==="self"?ut.personnelId=null:Ze&&(ut.personnelId=Ze)}else ut.personnelId=null;const Tt=R.querySelector("#btnSaveTask");Tt.disabled=!0,Tt.textContent="Saving...";try{if(w){const Ze=await ca(`/tasks/${n._id}`,ut),Ft=l.tasks.findIndex(ee=>ee._id===n._id);Ft!==-1&&(l.tasks[Ft]=Ze),$("Task updated successfully! ✍️")}else{const Ze=await Ce("/tasks",ut);Array.isArray(Ze.tasks)?Ze.tasks.forEach(Ft=>l.tasks.unshift(Ft)):l.tasks.unshift(Ze),$("Task created successfully! ✨")}q(),de()}catch(Ze){$(Ze.message,!0),Tt.disabled=!1,Tt.textContent=w?"Save Changes":"Create Task"}}}async function De(){let n=[],x="all",w="";const A=Qt(`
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
    `),L=A.querySelector("#btnRecentModalClose");L&&(L.onclick=()=>A.remove());const R=A.querySelector("#recentTasksListContainer"),y=A.querySelector("#recentTaskSearch");try{const B=await at("/tasks/recent");n=Array.isArray(B)?B:l.tasks||[]}catch(B){console.warn("Fallback to local state tasks for recent:",B),n=[...l.tasks||[]].sort((m,q)=>new Date(q.updatedAt||q.createdAt||0)-new Date(m.updatedAt||m.createdAt||0))}const M=()=>{if(!R)return;let B=[...n];if(x==="completed"?(B=B.filter(m=>m.status==="Completed"||m.completedAt),B.sort((m,q)=>new Date(q.completedAt||q.updatedAt||0)-new Date(m.completedAt||m.updatedAt||0))):x==="changed"?(B=B.filter(m=>m.rescheduledFrom||m.dateChangeCount&&m.dateChangeCount>0||m.updatedAt&&m.createdAt&&new Date(m.updatedAt).getTime()-new Date(m.createdAt).getTime()>1e4),B.sort((m,q)=>new Date(q.updatedAt||0)-new Date(m.updatedAt||0))):x==="added"&&B.sort((m,q)=>new Date(q.createdAt||0)-new Date(m.createdAt||0)),w){const m=w.toLowerCase();B=B.filter(q=>q.title&&q.title.toLowerCase().includes(m)||q.description&&q.description.toLowerCase().includes(m)||q.clientName&&q.clientName.toLowerCase().includes(m)||q.personnelId?.name&&q.personnelId.name.toLowerCase().includes(m)||q.createdBy?.name&&q.createdBy.name.toLowerCase().includes(m))}if(!B.length){R.innerHTML=`
          <div style="text-align:center;padding:48px 20px;color:var(--text-4);">
            <div style="font-size:32px;margin-bottom:8px;">🔍</div>
            <div style="font-size:14px;font-weight:600;color:var(--text-2);">No matching recent tasks found</div>
            <div style="font-size:12px;margin-top:4px;">Try selecting another filter or adjusting your search term.</div>
          </div>
        `;return}R.innerHTML=B.map(m=>{const q=m.status==="Completed",I=tt(m.assignedDateStr||m.assignedDate||(m.createdAt?new Date(m.createdAt).toISOString().slice(0,10):"")),o=tt(m.completionDateStr||m.completionDate||m.dueDate||""),i=m.updatedAt?new Date(m.updatedAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";m.createdAt&&new Date(m.createdAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});const e=m.createdBy?.name||(typeof m.createdBy=="string"?m.createdBy:""),s=m.personnelId?.name||m.userId?.name||"",u=Array.isArray(m.attachments)&&m.attachments.length>0;return`
          <div class="recent-task-row">
            <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
              <span class="status-dot" style="width:10px;height:10px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${q?"#10b981":m.status==="In Progress"?"#3b82f6":"#f59e0b"};box-shadow:0 0 6px ${q?"rgba(16,185,129,0.5)":m.status==="In Progress"?"rgba(59,130,246,0.5)":"rgba(245,158,11,0.5)"};"></span>
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <span style="font-size:13.5px;font-weight:700;color:var(--text-1);${q?"text-decoration:line-through;color:var(--text-3);":""}">${b(m.title)}</span>
                  <span class="ci360-badge priority-${(m.priority||"medium").toLowerCase()}" style="font-size:10px;padding:2px 6px;">${b(m.priority||"Medium")}</span>
                  <span class="ci360-badge" style="font-size:10px;padding:2px 6px;background:${q?"rgba(16,185,129,0.1)":"rgba(59,130,246,0.1)"};color:${q?"#10b981":"#3b82f6"};">${q?"Completed":b(m.status)||"Pending"}</span>
                  ${m.clientName?`<span class="ci360-badge" style="background:rgba(16,185,129,0.1);color:#10b981;font-size:10px;padding:2px 6px;">🏢 ${b(m.clientName)}</span>`:""}
                  ${u?`<span class="ci360-badge" style="background:rgba(59,130,246,0.12);color:#2563eb;font-size:10px;padding:2px 6px;">📎 ${m.attachments.length} file(s)</span>`:""}
                </div>

                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--text-3);">
                  ${m.rescheduledFrom?`
                    <span style="color:#d97706;font-weight:600;">🔄 Rescheduled: ${tt(m.rescheduledFrom)} ➔ ${o}</span>
                  `:`
                    <span>📅 Due: ${o||I}</span>
                  `}
                  ${e?`<span>✍️ By: <strong>${b(e)}</strong></span>`:""}
                  ${s?`<span>👤 Assigned: <strong>${b(s)}</strong></span>`:""}
                  ${i?`<span style="color:var(--text-4);">🕒 Updated ${i}</span>`:""}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <button type="button" class="btn secondary small btn-open-recent-task" data-id="${m._id}" style="padding:5px 12px;font-size:11.5px;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                <span>✏️ Edit</span>
              </button>
            </div>
          </div>
        `}).join(""),R.querySelectorAll(".btn-open-recent-task").forEach(m=>{m.onclick=()=>{const q=m.dataset.id,I=n.find(o=>String(o._id)===String(q))||l.tasks.find(o=>String(o._id)===String(q));I&&(A.remove(),Xe(I))}})};M(),A.querySelectorAll(".recent-tab-btn").forEach(B=>{B.onclick=()=>{A.querySelectorAll(".recent-tab-btn").forEach(m=>m.classList.remove("active")),B.classList.add("active"),x=B.dataset.tab,M()}}),y&&(y.oninput=B=>{w=B.target.value.trim(),M()})}function _t(){let n=[];const x=`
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
              <input type="date" id="importTargetDate" class="input" value="${!p&&l.selectedDate<st()?st():l.selectedDate}" ${p?"":`min="${st()}"`}>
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
    `,w=Qt(x),C=()=>w.remove();w.querySelector("#btnImportClose").onclick=C,w.querySelector("#btnCancelImport").onclick=C;const A=w.querySelector("#importTextarea"),L=w.querySelector("#importFileInput"),R=w.querySelector("#importDropzone"),y=w.querySelector("#previewListArea"),M=w.querySelector("#previewCountLabel"),B=w.querySelector("#btnConfirmImport"),m=w.querySelector("#importFileInfo");function q(o){if(!o)return[];const i=o.split(/\r?\n/),e=[];for(let s of i)s=s.trim(),s&&(s=s.replace(/^-\s*\[\s*[xX ]?\s*\]\s*/,""),s=s.replace(/^[-*•]\s+/,""),s=s.replace(/^\d+[\.\)]\s+/,""),s=s.trim(),s&&e.push(s));return e}function I(){const o=A.value,i=q(o),e=w.querySelector("#importTargetDate").value,s=O(e),u=new Set(s.map(h=>(h.title||"").trim().toLowerCase()));n=[];for(const h of i){const c=u.has(h.toLowerCase());n.push({title:h,isDuplicate:c})}if(M.textContent=`Preview (${n.length} ${n.length===1?"task":"tasks"} found)`,B.disabled=n.length===0,B.textContent=`Import ${n.length} ${n.length===1?"Task":"Tasks"}`,n.length===0){y.innerHTML='<div style="padding:16px;text-align:center;color:var(--text-4);font-size:12px">No tasks found. Paste text above to preview.</div>';return}y.innerHTML=n.map((h,c)=>`
        <div class="preview-item ${h.isDuplicate?"is-duplicate":""}">
          <span class="preview-index">${c+1}.</span>
          <span class="preview-title">${b(h.title)}</span>
          ${h.isDuplicate?'<span class="badge overdue-badge" style="font-size:10px">Already on this date</span>':""}
        </div>
      `).join("")}A.oninput=I,R.onclick=()=>L.click(),L.onchange=o=>{const i=o.target.files[0];if(!i)return;m.textContent=`File selected: ${i.name} (${Math.round(i.size/1024)} KB)`;const e=new FileReader;e.onload=s=>{A.value=s.target.result,I()},e.readAsText(i)},R.ondragover=o=>{o.preventDefault(),R.classList.add("dragover")},R.ondragleave=()=>R.classList.remove("dragover"),R.ondrop=o=>{o.preventDefault(),R.classList.remove("dragover");const i=o.dataTransfer.files[0];if(i&&(i.type==="text/plain"||i.name.endsWith(".txt"))){m.textContent=`File dropped: ${i.name}`;const e=new FileReader;e.onload=s=>{A.value=s.target.result,I()},e.readAsText(i)}else $("Please drop a valid .txt plain-text file",!0)},B.onclick=async()=>{if(n.length===0)return;B.disabled=!0,B.textContent="Importing...";const o=w.querySelector("#importTargetDate").value;if(!p&&o<st()){$("Cannot import tasks for previous dates. Target date must be today or later.",!0),B.disabled=!1,B.textContent=`Import ${n.length} ${n.length===1?"Task":"Tasks"}`;return}const i=w.querySelector("#importPriority").value,e=w.querySelector("#importCategory").value.trim()||"General",s={date:o,tasks:n.map(u=>({title:u.title,priority:i,category:e,status:"Pending"}))};f&&l.selectedPersonnelId!=="all"&&(s.personnelId=l.selectedPersonnelId);try{const u=await Ce("/tasks/bulk-import",s);Array.isArray(u.tasks)&&u.tasks.forEach(h=>l.tasks.unshift(h)),$(`Imported ${u.importedCount} tasks successfully! (${u.skippedCount} skipped duplicates)`),C(),l.selectedDate=o,de()}catch(u){$(u.message,!0),B.disabled=!1,B.textContent="Retry Import"}}}async function Be(){const n=O(l.selectedDate),x=ie(n,st()),w=Ht(l.selectedDate),C=2,A=800,L=160,R=90,y=74,M=70,B=Math.max(120,n.length*y),m=L+R+B+M,q=document.createElement("canvas");q.width=A*C,q.height=m*C;const I=q.getContext("2d");I.scale(C,C);const o=document.documentElement.getAttribute("data-theme")==="dark",i=o?"#020713":"#F0F6FF",e=o?"#081226":"#FFFFFF",s=o?"rgba(56, 189, 248, 0.16)":"#E2E8F0",u=o?"#F8FAFC":"#0F172A",h=o?"#8EA4C8":"#475569",c="#0070F3",W="#10B981",Y="#F59E0B";I.fillStyle=i,I.fillRect(0,0,A,m),I.fillStyle=e,kt(I,24,20,A-48,L-30,16),I.fill(),I.strokeStyle=s,I.lineWidth=1,I.stroke(),I.fillStyle=c,I.font="bold 12px Inter, sans-serif",I.fillText("CI360 INTELLIGENCE SUITE · DAILY PLANNER",44,52),I.fillStyle=u,I.font='bold 22px "Plus Jakarta Sans", Inter, sans-serif',I.fillText(w,44,86),I.fillStyle=h,I.font="13px Inter, sans-serif",I.fillText(`Planned focus list · ${x.completed} of ${x.total} tasks completed (${x.percent}%)`,44,114);const z=L+6;I.fillStyle=e,kt(I,24,z,A-48,R-16,12),I.fill(),I.stroke();const D=[{label:"TOTAL TASKS",val:String(x.total),color:u},{label:"COMPLETED",val:String(x.completed),color:W},{label:"IN PROGRESS",val:String(x.inProgress),color:Y},{label:"PENDING",val:String(x.pending),color:h},{label:"PROGRESS",val:`${x.percent}%`,color:c}],ce=(A-48)/D.length;D.forEach((ke,Ie)=>{const N=24+Ie*ce+20;I.fillStyle=ke.color,I.font="bold 20px Inter, sans-serif",I.fillText(ke.val,N,z+36),I.fillStyle=h,I.font="10px Inter, sans-serif",I.fillText(ke.label,N,z+54)});const ye=z+R;I.fillStyle=e,kt(I,24,ye,A-48,B+10,16),I.fill(),I.stroke(),n.length===0?(I.fillStyle=h,I.font="14px Inter, sans-serif",I.textAlign="center",I.fillText("No scheduled tasks recorded for this date.",A/2,ye+60),I.textAlign="left"):n.forEach((ke,Ie)=>{const N=ye+16+Ie*y,pe=ke.status==="Completed";I.beginPath(),I.arc(48,N+14,10,0,Math.PI*2),pe?(I.fillStyle=W,I.fill(),I.strokeStyle="#FFFFFF",I.lineWidth=2,I.beginPath(),I.moveTo(44,N+14),I.lineTo(47,N+17),I.lineTo(52,N+11),I.stroke()):(I.strokeStyle=s,I.lineWidth=2,I.stroke()),I.fillStyle=pe?h:u,I.font=`${pe?"normal":"500"} 14px Inter, sans-serif`;const be=ke.title.length>55?ke.title.slice(0,52)+"...":ke.title;if(I.fillText(be,70,N+18),pe){const Et=I.measureText(be);I.strokeStyle=h,I.lineWidth=1.2,I.beginPath(),I.moveTo(70,N+14),I.lineTo(70+Et.width,N+14),I.stroke()}const X=ke.priority||"Medium";let Z="#E2E8F0",fe="#334155";X==="Urgent"?(Z="#FEE2E2",fe="#DC2626"):X==="High"?(Z="#FEF3C7",fe="#D97706"):X==="Low"&&(Z="#ECFDF5",fe="#059669"),I.fillStyle=Z,kt(I,A-150,N+4,60,20,10),I.fill(),I.fillStyle=fe,I.font="bold 10px Inter, sans-serif",I.fillText(X,A-138,N+18);const Le=Ct(ke,"Member"),Ye=ke.completionDateStr||ke.dateStr||"",Ae=[];Le&&Ae.push(`✍️ Added by: ${Le}`),Ye&&Ae.push(`📅 Due: ${tt(Ye)}`),ke.dueTime&&Ae.push(`🕒 ${ke.dueTime}`),ke.category&&ke.category!=="General"&&Ae.push(`#${ke.category}`);const Lt=Ae.join("   ·   ");I.fillStyle=h,I.font="11px Inter, sans-serif",I.fillText(Lt,70,N+36),Ie<n.length-1&&(I.strokeStyle=s,I.lineWidth=.6,I.beginPath(),I.moveTo(40,N+54),I.lineTo(A-40,N+54),I.stroke())});const Pe=m-35;I.fillStyle=h,I.font="11px Inter, sans-serif",I.fillText(`Generated by CI360 Productivity Suite · Dayfolio Native Module · ${new Date().toLocaleDateString()}`,44,Pe);try{const ke=q.toDataURL("image/png"),Ie=document.createElement("a");Ie.href=ke,Ie.download=`ci360-daily-planner-${l.selectedDate}.png`,document.body.appendChild(Ie),Ie.click(),Ie.remove(),$("Daily Planner image exported! 🖼️")}catch(ke){$("Failed to export image: "+ke.message,!0)}}function kt(n,x,w,C,A,L){n.beginPath(),n.moveTo(x+L,w),n.lineTo(x+C-L,w),n.quadraticCurveTo(x+C,w,x+C,w+L),n.lineTo(x+C,w+A-L),n.quadraticCurveTo(x+C,w+A,x+C-L,w+A),n.lineTo(x+L,w+A),n.quadraticCurveTo(x,w+A,x,w+A-L),n.lineTo(x,w+L),n.quadraticCurveTo(x,w,x+L,w),n.closePath()}function wt(n={}){const x=ea(l.selectedDate,_.weekStartsOn),w=Ht(x[0]),C=Ht(x[6]),A=st();let L=l.tasks.filter(e=>{if(e.isDeleted===!0)return!1;const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):""),u=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):"")||s;return n.scope==="today"?s===A||u===A:n.scope==="all"?!0:e.status==="In Progress"&&u&&s?x.some(h=>h>=u&&h<=s):x.includes(s)||x.includes(u)});n.personnelId&&n.personnelId!=="all"&&(L=L.filter(e=>{const s=String(e.personnelId?._id||e.personnelId||""),u=Array.isArray(e.coOwners)&&e.coOwners.some(h=>String(h.personnelId?._id||h.personnelId||h.userId?._id||h.userId||"")===String(n.personnelId));return s===String(n.personnelId)||u})),n.status&&n.status!=="all"&&(L=L.filter(e=>e.status===n.status));const R=L.length,y=L.filter(e=>e.status==="Completed").length,M=L.filter(e=>e.status==="In Progress").length,B=R>0?Math.round(y/R*100):0,m=window.open("","_blank");if(!m){$("Pop-up blocked. Please allow pop-ups to print the PDF report.",!0);return}const q=n.title||(n.isAdminReport?"CI360 Admin Detailed Executive Report":"Weekly Productivity Report"),I=n.scope==="today"?`Date: ${Ht(A)}`:n.scope==="all"?"All Active & Historical Tasks":`${w} – ${C}`;let o="";if(n.personnelId&&n.personnelId!=="all"){const e=l.personnelList.find(s=>String(s._id)===String(n.personnelId));e&&(o=`👤 Employee: ${e.name} (${e.department||e.role||"Member"})`)}const i=`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${b(q)} — ${I}</title>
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
            <h1>${b(q)}</h1>
            <div class="period">
              ${I}
              ${o?`<span class="filter-tag" style="background:#dbeafe;color:#1e40af;font-weight:700;">${b(o)}</span>`:""}
              ${n.filterSummary?`<span class="filter-tag">${b(n.filterSummary)}</span>`:""}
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
            <div class="kpi-num" style="color:#10b981">${y}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">In Progress</div>
            <div class="kpi-num" style="color:#f59e0b">${M}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Completion Rate</div>
            <div class="kpi-num" style="color:#0070F3">${B}%</div>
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
            `:L.map(e=>{const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):"—"),u=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):""),h=e.status==="In Progress"&&u&&s&&u!==s?`${tt(u)} ➔ ${tt(s)}`:tt(s),c=e.jobId?.preferredPersonName||e.jobId?.assignments&&e.jobId.assignments[0]?.personId?.name||e.personnelId?.name||e.userId?.name||e.createdByName||"—",W=e.clientId?.name||e.jobId?.clientId?.name||e.clientId?.company||""||"—",Y=e.description?b(e.description):'<span style="color:#cbd5e1">—</span>',z=Array.isArray(e.coOwners)&&e.coOwners.length>0?e.coOwners.map(Pe=>Pe.name).filter(Boolean).join(", "):"",D=(e.priority||"medium").toLowerCase(),ce=D==="urgent"?"badge-urgent":D==="high"?"badge-high":D==="low"?"badge-low":"badge-med",ye=(e.status||"pending").toLowerCase().replace(/\s+/g,"-");return`
                <tr>
                  <td><strong>${h}</strong></td>
                  <td><span class="client-tag">${b(W)}</span></td>
                  <td>
                    <span class="owner-tag">${b(c)}</span>
                    ${z?`<span class="co-owner-sub">👥 Co: ${b(z)}</span>`:""}
                  </td>
                  <td><strong>${b(e.title)}</strong></td>
                  <td><div class="desc-text">${Y}</div></td>
                  <td><span class="badge ${ce}">${b(e.priority||"Medium")}</span></td>
                  <td><span class="status-tag status-${ye}">${b(e.status||"Pending")}</span></td>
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
    `;m.document.write(i),m.document.close(),$("Report generated for printing & PDF download! 📄")}function Dt(){const n=st(),x=ea(l.selectedDate,_.weekStartsOn),w=tt(x[0]),C=tt(x[6]),A=`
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
              <option value="week" selected>Current Week (${w} – ${C})</option>
              <option value="today">Today Only (${tt(n)})</option>
              <option value="all">All Available Tasks</option>
            </select>
          </div>

          <!-- Employee Filter -->
          <div class="form-group">
            <label for="admRepPersonnel">Filter by Employee / Person</label>
            <select id="admRepPersonnel" class="input">
              <option value="all" ${!l.reportPersonnelId||l.reportPersonnelId==="all"?"selected":""}>👥 All Team Members</option>
              ${l.personnelList.map(s=>`
                <option value="${s._id}" ${String(s._id)===String(l.reportPersonnelId)?"selected":""}>👤 ${b(s.name)} (${b(s.department||s.role||"Member")})</option>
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
    `,L=Qt(A),R=L.querySelector("#btnAdminRepClose"),y=L.querySelector("#btnAdminRepCancel"),M=L.querySelector("#btnAdminRepPdf"),B=L.querySelector("#btnAdminRepCsv"),m=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(s=>s.remove()),L.remove()};R&&(R.onclick=m),y&&(y.onclick=m);const q=L.querySelector("#taskTitle"),I=L.querySelector("#taskDesc"),o=L.querySelector("#btnTaskTitleEmoji"),i=L.querySelector("#btnTaskDescEmoji");o&&q&&(o.onclick=s=>{s.preventDefault(),s.stopPropagation(),Qe(o,q)}),i&&I&&(i.onclick=s=>{s.preventDefault(),s.stopPropagation(),Qe(i,I)});const e=()=>{const s=L.querySelector("#admRepScope")?.value||"week",u=L.querySelector("#admRepPersonnel")?.value||"all",h=L.querySelector("#admRepStatus")?.value||"all";let c="";if(u!=="all"){const W=l.personnelList.find(Y=>String(Y._id)===String(u));W&&(c+=`Person: ${W.name} · `)}return h!=="all"&&(c+=`Status: ${h}`),{scope:s,personnelId:u,status:h,filterSummary:c.replace(/\s*·\s*$/,"")}};M&&(M.onclick=()=>{const s=e();m(),wt({...s,isAdminReport:!0,title:"CI360 Admin Detailed Executive Task Report"})}),B&&(B.onclick=()=>{const s=e();m(),v(s)})}function v(n={}){const x=ea(l.selectedDate,_.weekStartsOn),w=st();let C=l.tasks.filter(m=>{if(m.isDeleted===!0)return!1;const q=m.completionDateStr||m.dateStr||(m.dueDate?new Date(m.dueDate).toISOString().slice(0,10):""),I=m.assignedDateStr||(m.assignedDate?new Date(m.assignedDate).toISOString().slice(0,10):"")||q;return n.scope==="today"?q===w||I===w:n.scope==="all"?!0:m.status==="In Progress"&&I&&q?x.some(o=>o>=I&&o<=q):x.includes(q)||x.includes(I)});n.personnelId&&n.personnelId!=="all"&&(C=C.filter(m=>{const q=String(m.personnelId?._id||m.personnelId||""),I=Array.isArray(m.coOwners)&&m.coOwners.some(o=>String(o.personnelId?._id||o.personnelId||"")===String(n.personnelId));return q===String(n.personnelId)||I})),n.status&&n.status!=="all"&&(C=C.filter(m=>m.status===n.status));const A=["Date","Client Name","Job Owner","Primary Assignee","Co-Owners","Task Title","Description","Priority","Category","Status","Created By"],L=C.map(m=>{const q=m.completionDateStr||m.dateStr||(m.dueDate?new Date(m.dueDate).toISOString().slice(0,10):""),I=m.jobId?.preferredPersonName||m.jobId?.assignments&&m.jobId.assignments[0]?.personId?.name||m.personnelId?.name||m.userId?.name||m.createdByName||"",o=m.clientId?.name||m.jobId?.clientId?.name||m.clientId?.company||"",i=m.personnelId?.name||m.userId?.name||"",e=Array.isArray(m.coOwners)?m.coOwners.map(D=>D.name).filter(Boolean).join("; "):"",s=m.title||"",u=m.description||"",h=m.priority||"Medium",c=m.category||"General",W=m.status||"Pending",Y=m.createdByName||m.createdBy?.name||"",z=D=>`"${String(D||"").replace(/"/g,'""').replace(/\r?\n/g," ")}"`;return[z(q),z(o),z(I),z(i),z(e),z(s),z(u),z(h),z(c),z(W),z(Y)].join(",")}),R="\uFEFF"+[A.join(","),...L].join(`\r
`),y=new Blob([R],{type:"text/csv;charset=utf-8;"}),M=URL.createObjectURL(y),B=document.createElement("a");B.href=M,B.download=`ci360-admin-report-${w}.csv`,document.body.appendChild(B),B.click(),document.body.removeChild(B),URL.revokeObjectURL(M),$("Admin CSV report downloaded! 📊")}function T(){const x=Qt(`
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
    `),w=()=>x.remove();x.querySelector("#btnBackupClose").onclick=w;const C=x.querySelector("#btnDownloadBackupJson");C.onclick=async()=>{C.disabled=!0,C.textContent="Generating backup...";try{const B=await at("/tasks/backup"),m=new Blob([JSON.stringify(B,null,2)],{type:"application/json"}),q=URL.createObjectURL(m),I=document.createElement("a");I.href=q,I.download=`ci360-planner-backup-${st()}.json`,document.body.appendChild(I),I.click(),I.remove(),$("Planner backup downloaded successfully! 💾")}catch(B){$("Backup export failed: "+B.message,!0)}finally{C.disabled=!1,C.textContent="Download JSON Backup"}};const A=x.querySelector("#restoreFileInput"),L=x.querySelector("#restorePreviewArea"),R=x.querySelector("#restoreCountText"),y=x.querySelector("#btnExecuteRestore");let M=null;A.onchange=B=>{const m=B.target.files[0];if(!m)return;const q=new FileReader;q.onload=I=>{try{const o=JSON.parse(I.target.result),i=Array.isArray(o.tasks)?o.tasks:Array.isArray(o)?o:null;if(!i||i.length===0){$("Invalid backup file: No tasks found",!0);return}M=i,L.style.display="block",R.textContent=`Valid backup: ${i.length} tasks ready to restore.`,y.disabled=!1}catch(o){$("Error parsing JSON backup file: "+o.message,!0),L.style.display="none",y.disabled=!0}},q.readAsText(m)},y.onclick=async()=>{if(!M||M.length===0)return;y.disabled=!0,y.textContent="Restoring...";const B=x.querySelector('input[name="restoreMode"]:checked')?.value||"merge";try{const m=await Ce("/tasks/restore",{tasks:M,mode:B});$(`Restored ${m.restoredCount} tasks! (${m.skippedCount} skipped) ✨`),w(),await ae()}catch(m){$("Restore failed: "+m.message,!0),y.disabled=!1,y.textContent="Retry Restore"}}}function re(){const n=`
      <div class="ci360-planner-modal" style="max-width:520px">
        <div class="ci360-modal-header">
          <h3>Planner Preferences</h3>
          <button type="button" class="ci360-modal-close" id="btnSettingsClose">×</button>
        </div>

        <form id="settingsForm" class="ci360-modal-form">
          <div class="form-group">
            <label for="setDisplayName">Planner Display Title</label>
            <input type="text" id="setDisplayName" class="input" value="${b(_.displayName||"Daily Planner")}">
          </div>

          <div class="form-row">
            <div class="form-group flex-1">
              <label for="setWeekStart">Week Starts On</label>
              <select id="setWeekStart" class="input">
                <option value="1" ${_.weekStartsOn===1?"selected":""}>Monday</option>
                <option value="0" ${_.weekStartsOn===0?"selected":""}>Sunday</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="setTimezone">Timezone</label>
              <input type="text" id="setTimezone" class="input" value="${b(_.timezone||"Asia/Kolkata")}" readonly>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group flex-1">
              <label for="setDefaultPriority">Default Task Priority</label>
              <select id="setDefaultPriority" class="input">
                <option value="Low" ${_.defaultPriority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${_.defaultPriority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${_.defaultPriority==="High"?"selected":""}>High</option>
                <option value="Urgent" ${_.defaultPriority==="Urgent"?"selected":""}>Urgent</option>
              </select>
            </div>

            <div class="form-group flex-1">
              <label for="setDensity">Card Density</label>
              <select id="setDensity" class="input">
                <option value="comfortable" ${_.density==="comfortable"?"selected":""}>Comfortable</option>
                <option value="compact" ${_.density==="compact"?"selected":""}>Compact</option>
              </select>
            </div>
          </div>

          <div class="form-group" style="margin-top:8px">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer">
              <input type="checkbox" id="setSound" ${_.soundEnabled?"checked":""}>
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
    `,x=Qt(n),w=()=>x.remove();x.querySelector("#btnSettingsClose").onclick=w,x.querySelector("#btnCancelSettings").onclick=w;const C=x.querySelector("#btnPlannerTestNotif");C&&(C.onclick=async()=>{if("Notification"in window&&Notification.permission!=="granted"&&!await requestNotificationPermission()){Notification.permission==="denied"?alert(`Notifications are blocked by your browser.

In Brave or Chrome, click the lock or shield icon on the left of the address bar, set Notifications to "Allow", and reload.`):$("Please grant notification permission in your browser.",!0);return}localStorage.setItem("ci360_notif_enabled","true");const A=x.querySelector("#setNotifEnabled");A&&(A.checked=!0);const L=x.querySelector("#plannerNotifStatusLabel");L&&(L.textContent="🟢 Active on this laptop"),await triggerSystemNotification({title:"CI360 Planner Alert 🔔",message:"Laptop & browser notifications are active and ready!",id:"ci360-planner-test-"+Date.now()}),$("Test notification sent to your laptop/browser! 🔔")}),x.querySelector("#settingsForm").onsubmit=A=>{A.preventDefault(),_.displayName=x.querySelector("#setDisplayName").value.trim()||"Daily Planner",_.weekStartsOn=Number(x.querySelector("#setWeekStart").value),_.defaultPriority=x.querySelector("#setDefaultPriority").value,_.density=x.querySelector("#setDensity").value,_.soundEnabled=x.querySelector("#setSound").checked;const L=x.querySelector("#setNotifEnabled")?.checked;localStorage.setItem("ci360_notif_enabled",L?"true":"false"),L&&"Notification"in window&&Notification.permission==="default"&&requestNotificationPermission(),Va(_),$("Planner preferences saved! ⚙️"),w(),de()}}}function Qa(){if(document.getElementById("ci360-planner-styles"))return;const r=document.createElement("style");r.id="ci360-planner-styles",r.textContent=`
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
  `,document.head.appendChild(r)}function Xa(r){return r!==null?{comment:r,variations:[]}:{variations:[]}}function Za(r,a,t,d,k){const f={move:r,variations:k};return a&&(f.suffix=a),t&&(f.nag=t),d!==null&&(f.comment=d),f}function en(...r){const[a,...t]=r;let d=a;for(const k of t)k!==null&&(d.variations=[k,...k.variations],k.variations=[],d=k);return a}function tn(r,a){if(a.marker&&a.marker.comment){let t=a.root;for(;;){const d=t.variations[0];if(!d){t.comment=a.marker.comment;break}t=d}}return{headers:r,root:a.root,result:(a.marker&&a.marker.result)??void 0}}function an(r,a){function t(){this.constructor=r}t.prototype=a.prototype,r.prototype=new t}function Xt(r,a,t,d){var k=Error.call(this,r);return Object.setPrototypeOf&&Object.setPrototypeOf(k,Xt.prototype),k.expected=a,k.found=t,k.location=d,k.name="SyntaxError",k}an(Xt,Error);function ma(r,a,t){return t=t||" ",r.length>a?r:(a-=r.length,t+=t.repeat(a),r+t.slice(0,a))}Xt.prototype.format=function(r){var a="Error: "+this.message;if(this.location){var t=null,d;for(d=0;d<r.length;d++)if(r[d].source===this.location.source){t=r[d].text.split(/\r\n|\n|\r/g);break}var k=this.location.start,f=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(k):k,p=this.location.source+":"+f.line+":"+f.column;if(t){var _=this.location.end,l=ma("",f.line.toString().length," "),ae=t[k.line-1],j=k.line===_.line?_.column:ae.length+1,O=j-k.column||1;a+=`
 --> `+p+`
`+l+` |
`+f.line+" | "+ae+`
`+l+" | "+ma("",k.column-1," ")+ma("",O,"^")}else a+=`
 at `+p}return a};Xt.buildMessage=function(r,a){var t={literal:function(ae){return'"'+k(ae.text)+'"'},class:function(ae){var j=ae.parts.map(function(O){return Array.isArray(O)?f(O[0])+"-"+f(O[1]):f(O)});return"["+(ae.inverted?"^":"")+j.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(ae){return ae.description}};function d(ae){return ae.charCodeAt(0).toString(16).toUpperCase()}function k(ae){return ae.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(j){return"\\x0"+d(j)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(j){return"\\x"+d(j)})}function f(ae){return ae.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(j){return"\\x0"+d(j)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(j){return"\\x"+d(j)})}function p(ae){return t[ae.type](ae)}function _(ae){var j=ae.map(p),O,Q;if(j.sort(),j.length>0){for(O=1,Q=1;O<j.length;O++)j[O-1]!==j[O]&&(j[Q]=j[O],Q++);j.length=Q}switch(j.length){case 1:return j[0];case 2:return j[0]+" or "+j[1];default:return j.slice(0,-1).join(", ")+", or "+j[j.length-1]}}function l(ae){return ae?'"'+k(ae)+'"':"end of input"}return"Expected "+_(r)+" but "+l(a)+" found."};function nn(r,a){a=a!==void 0?a:{};var t={},d=a.grammarSource,k={pgn:Re},f=Re,p="[",_='"',l="]",ae=".",j="O-O-O",O="O-O",Q="0-0-0",ie="0-0",de="$",Oe="{",gt="}",yt=";",Ct="(",Nt=")",It="1-0",nt="0-1",At="1/2-1/2",Ot="*",bt=/^[a-zA-Z]/,zt=/^[^"]/,Qe=/^[0-9]/,Xe=/^[.]/,De=/^[a-zA-Z1-8\-=]/,_t=/^[+#]/,Be=/^[!?]/,kt=/^[^}]/,wt=/^[^\r\n]/,Dt=/^[ \t\r\n]/,v=_e("tag pair"),T=Te("[",!1),re=Te('"',!1),n=Te("]",!1),x=_e("tag name"),w=se([["a","z"],["A","Z"]],!1,!1),C=_e("tag value"),A=se(['"'],!0,!1),L=_e("move number"),R=se([["0","9"]],!1,!1),y=Te(".",!1),M=se(["."],!1,!1),B=_e("standard algebraic notation"),m=Te("O-O-O",!1),q=Te("O-O",!1),I=Te("0-0-0",!1),o=Te("0-0",!1),i=se([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),e=se(["+","#"],!1,!1),s=_e("suffix annotation"),u=se(["!","?"],!1,!1),h=_e("NAG"),c=Te("$",!1),W=_e("brace comment"),Y=Te("{",!1),z=se(["}"],!0,!1),D=Te("}",!1),ce=_e("rest of line comment"),ye=Te(";",!1),Pe=se(["\r",`
`],!0,!1),ke=_e("variation"),Ie=Te("(",!1),N=Te(")",!1),pe=_e("game termination marker"),be=Te("1-0",!1),X=Te("0-1",!1),Z=Te("1/2-1/2",!1),fe=Te("*",!1),Le=_e("whitespace"),Ye=se([" ","	","\r",`
`],!1,!1),Ae=function(S,F){return tn(S,F)},Lt=function(S){return Object.fromEntries(S)},Et=function(S,F){return[S,F]},ut=function(S,F){return{root:S,marker:F}},Tt=function(S,F){return en(Xa(S),...F.flat())},Ze=function(S,F,E,te,le){return Za(S,F,E,te,le)},Ft=function(S){return S},ee=function(S){return S.replace(/[\r\n]+/g," ")},J=function(S){return S.trim()},U=function(S){return S},H=function(S,F){return{result:S,comment:F}},g=a.peg$currPos|0,oe=[{line:1,column:1}],he=g,Ue=a.peg$maxFailExpected||[],V=a.peg$silentFails|0,Ke;if(a.startRule){if(!(a.startRule in k))throw new Error(`Can't start parsing from rule "`+a.startRule+'".');f=k[a.startRule]}function Te(S,F){return{type:"literal",text:S,ignoreCase:F}}function se(S,F,E){return{type:"class",parts:S,inverted:F,ignoreCase:E}}function we(){return{type:"end"}}function _e(S){return{type:"other",description:S}}function Ve(S){var F=oe[S],E;if(F)return F;if(S>=oe.length)E=oe.length-1;else for(E=S;!oe[--E];);for(F=oe[E],F={line:F.line,column:F.column};E<S;)r.charCodeAt(E)===10?(F.line++,F.column=1):F.column++,E++;return oe[S]=F,F}function qe(S,F,E){var te=Ve(S),le=Ve(F),Fe={source:d,start:{offset:S,line:te.line,column:te.column},end:{offset:F,line:le.line,column:le.column}};return Fe}function P(S){g<he||(g>he&&(he=g,Ue=[]),Ue.push(S))}function Me(S,F,E){return new Xt(Xt.buildMessage(S,F),S,F,E)}function Re(){var S,F,E;return S=g,F=Je(),E=Ne(),S=Ae(F,E),S}function Je(){var S,F,E;for(S=g,F=[],E=K();E!==t;)F.push(E),E=K();return E=it(),S=Lt(F),S}function K(){var S,F,E,te,le,Fe,dt;return V++,S=g,it(),r.charCodeAt(g)===91?(F=p,g++):(F=t,V===0&&P(T)),F!==t?(it(),E=ue(),E!==t?(it(),r.charCodeAt(g)===34?(te=_,g++):(te=t,V===0&&P(re)),te!==t?(le=Ee(),r.charCodeAt(g)===34?(Fe=_,g++):(Fe=t,V===0&&P(re)),Fe!==t?(it(),r.charCodeAt(g)===93?(dt=l,g++):(dt=t,V===0&&P(n)),dt!==t?S=Et(E,le):(g=S,S=t)):(g=S,S=t)):(g=S,S=t)):(g=S,S=t)):(g=S,S=t),V--,S===t&&V===0&&P(v),S}function ue(){var S,F,E;if(V++,S=g,F=[],E=r.charAt(g),bt.test(E)?g++:(E=t,V===0&&P(w)),E!==t)for(;E!==t;)F.push(E),E=r.charAt(g),bt.test(E)?g++:(E=t,V===0&&P(w));else F=t;return F!==t?S=r.substring(S,g):S=F,V--,S===t&&(F=t,V===0&&P(x)),S}function Ee(){var S,F,E;for(V++,S=g,F=[],E=r.charAt(g),zt.test(E)?g++:(E=t,V===0&&P(A));E!==t;)F.push(E),E=r.charAt(g),zt.test(E)?g++:(E=t,V===0&&P(A));return S=r.substring(S,g),V--,F=t,V===0&&P(C),S}function Ne(){var S,F,E;return S=g,F=We(),it(),E=rt(),E===t&&(E=null),it(),S=ut(F,E),S}function We(){var S,F,E,te;for(S=g,F=$e(),F===t&&(F=null),E=[],te=je();te!==t;)E.push(te),te=je();return S=Tt(F,E),S}function je(){var S,F,E,te,le,Fe,dt,Vt;if(S=g,it(),ot(),it(),F=et(),F!==t){for(E=ne(),E===t&&(E=null),te=[],le=ge();le!==t;)te.push(le),le=ge();for(le=it(),Fe=$e(),Fe===t&&(Fe=null),dt=[],Vt=ze();Vt!==t;)dt.push(Vt),Vt=ze();S=Ze(F,E,te,Fe,dt)}else g=S,S=t;return S}function ot(){var S,F,E,te,le,Fe;for(V++,S=g,F=[],E=r.charAt(g),Qe.test(E)?g++:(E=t,V===0&&P(R));E!==t;)F.push(E),E=r.charAt(g),Qe.test(E)?g++:(E=t,V===0&&P(R));if(r.charCodeAt(g)===46?(E=ae,g++):(E=t,V===0&&P(y)),E!==t){for(te=it(),le=[],Fe=r.charAt(g),Xe.test(Fe)?g++:(Fe=t,V===0&&P(M));Fe!==t;)le.push(Fe),Fe=r.charAt(g),Xe.test(Fe)?g++:(Fe=t,V===0&&P(M));F=[F,E,te,le],S=F}else g=S,S=t;return V--,S===t&&(F=t,V===0&&P(L)),S}function et(){var S,F,E,te,le,Fe;if(V++,S=g,F=g,r.substr(g,5)===j?(E=j,g+=5):(E=t,V===0&&P(m)),E===t&&(r.substr(g,3)===O?(E=O,g+=3):(E=t,V===0&&P(q)),E===t&&(r.substr(g,5)===Q?(E=Q,g+=5):(E=t,V===0&&P(I)),E===t&&(r.substr(g,3)===ie?(E=ie,g+=3):(E=t,V===0&&P(o)),E===t))))if(E=g,te=r.charAt(g),bt.test(te)?g++:(te=t,V===0&&P(w)),te!==t){if(le=[],Fe=r.charAt(g),De.test(Fe)?g++:(Fe=t,V===0&&P(i)),Fe!==t)for(;Fe!==t;)le.push(Fe),Fe=r.charAt(g),De.test(Fe)?g++:(Fe=t,V===0&&P(i));else le=t;le!==t?(te=[te,le],E=te):(g=E,E=t)}else g=E,E=t;return E!==t?(te=r.charAt(g),_t.test(te)?g++:(te=t,V===0&&P(e)),te===t&&(te=null),E=[E,te],F=E):(g=F,F=t),F!==t?S=r.substring(S,g):S=F,V--,S===t&&(F=t,V===0&&P(B)),S}function ne(){var S,F,E;for(V++,S=g,F=[],E=r.charAt(g),Be.test(E)?g++:(E=t,V===0&&P(u));E!==t;)F.push(E),F.length>=2?E=t:(E=r.charAt(g),Be.test(E)?g++:(E=t,V===0&&P(u)));return F.length<1?(g=S,S=t):S=F,V--,S===t&&(F=t,V===0&&P(s)),S}function ge(){var S,F,E,te,le;if(V++,S=g,it(),r.charCodeAt(g)===36?(F=de,g++):(F=t,V===0&&P(c)),F!==t){if(E=g,te=[],le=r.charAt(g),Qe.test(le)?g++:(le=t,V===0&&P(R)),le!==t)for(;le!==t;)te.push(le),le=r.charAt(g),Qe.test(le)?g++:(le=t,V===0&&P(R));else te=t;te!==t?E=r.substring(E,g):E=te,E!==t?S=Ft(E):(g=S,S=t)}else g=S,S=t;return V--,S===t&&V===0&&P(h),S}function $e(){var S;return S=xe(),S===t&&(S=He()),S}function xe(){var S,F,E,te,le;if(V++,S=g,r.charCodeAt(g)===123?(F=Oe,g++):(F=t,V===0&&P(Y)),F!==t){for(E=g,te=[],le=r.charAt(g),kt.test(le)?g++:(le=t,V===0&&P(z));le!==t;)te.push(le),le=r.charAt(g),kt.test(le)?g++:(le=t,V===0&&P(z));E=r.substring(E,g),r.charCodeAt(g)===125?(te=gt,g++):(te=t,V===0&&P(D)),te!==t?S=ee(E):(g=S,S=t)}else g=S,S=t;return V--,S===t&&(F=t,V===0&&P(W)),S}function He(){var S,F,E,te,le;if(V++,S=g,r.charCodeAt(g)===59?(F=yt,g++):(F=t,V===0&&P(ye)),F!==t){for(E=g,te=[],le=r.charAt(g),wt.test(le)?g++:(le=t,V===0&&P(Pe));le!==t;)te.push(le),le=r.charAt(g),wt.test(le)?g++:(le=t,V===0&&P(Pe));E=r.substring(E,g),S=J(E)}else g=S,S=t;return V--,S===t&&(F=t,V===0&&P(ce)),S}function ze(){var S,F,E,te;return V++,S=g,it(),r.charCodeAt(g)===40?(F=Ct,g++):(F=t,V===0&&P(Ie)),F!==t?(E=We(),E!==t?(it(),r.charCodeAt(g)===41?(te=Nt,g++):(te=t,V===0&&P(N)),te!==t?S=U(E):(g=S,S=t)):(g=S,S=t)):(g=S,S=t),V--,S===t&&V===0&&P(ke),S}function rt(){var S,F,E;return V++,S=g,r.substr(g,3)===It?(F=It,g+=3):(F=t,V===0&&P(be)),F===t&&(r.substr(g,3)===nt?(F=nt,g+=3):(F=t,V===0&&P(X)),F===t&&(r.substr(g,7)===At?(F=At,g+=7):(F=t,V===0&&P(Z)),F===t&&(r.charCodeAt(g)===42?(F=Ot,g++):(F=t,V===0&&P(fe))))),F!==t?(it(),E=$e(),E===t&&(E=null),S=H(F,E)):(g=S,S=t),V--,S===t&&(F=t,V===0&&P(pe)),S}function it(){var S,F;for(V++,S=[],F=r.charAt(g),Dt.test(F)?g++:(F=t,V===0&&P(Ye));F!==t;)S.push(F),F=r.charAt(g),Dt.test(F)?g++:(F=t,V===0&&P(Ye));return V--,F=t,V===0&&P(Le),S}if(Ke=f(),a.peg$library)return{peg$result:Ke,peg$currPos:g,peg$FAILED:t,peg$maxFailExpected:Ue,peg$maxFailPos:he};if(Ke!==t&&g===r.length)return Ke;throw Ke!==t&&g<r.length&&P(we()),Me(Ue,he<r.length?r.charAt(he):null,he<r.length?qe(he,he+1):qe(he,he))}/**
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
 */const pa=0xffffffffffffffffn;function fa(r,a){return(r<<a|r>>64n-a)&0xffffffffffffffffn}function Ta(r,a){return r*a&pa}function on(r){return function(){let a=BigInt(r&pa),t=BigInt(r>>64n&pa);const d=Ta(fa(Ta(a,5n),7n),9n);return t^=a,a=(fa(a,24n)^t^t<<16n)&pa,t=fa(t,37n),r=t<<64n|a,d}}const ba=on(0xa187eb39cdcaed8f31c4b365b102e01en),rn=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>ba()))),sn=Array.from({length:8},()=>ba()),ln=Array.from({length:16},()=>ba()),ha=ba(),ft="w",$t="b",lt="p",Sa="n",ga="b",na="r",Rt="q",ct="k",xa="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class la{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(a,t){const{color:d,piece:k,from:f,to:p,flags:_,captured:l,promotion:ae}=t,j=pt(f),O=pt(p);this.color=d,this.piece=k,this.from=j,this.to=O,this.san=a._moveToSan(t,a._moves({legal:!0})),this.lan=j+O,this.before=a.fen(),a._makeMove(t),this.after=a.fen(),a._undoMove(),this.flags="";for(const Q in Se)Se[Q]&_&&(this.flags+=Gt[Q]);l&&(this.captured=l),ae&&(this.promotion=ae,this.lan+=ae)}isCapture(){return this.flags.indexOf(Gt.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Gt.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Gt.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Gt.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Gt.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Gt.BIG_PAWN)>-1}}const mt=-1,Gt={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},Se={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},$a={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},dn={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},cn={...$a,...dn},ve={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},va={b:[16,32,17,15],w:[-16,-32,-17,-15]},Ea={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},pn=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],gn=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],bn={p:1,n:2,b:4,r:8,q:16,k:32},un="pnbrqkPNBRQK",Fa=[Sa,ga,na,Rt],mn=7,fn=6,hn=1,xn=0,da={[ct]:Se.KSIDE_CASTLE,[Rt]:Se.QSIDE_CASTLE},jt={w:[{square:ve.a1,flag:Se.QSIDE_CASTLE},{square:ve.h1,flag:Se.KSIDE_CASTLE}],b:[{square:ve.a8,flag:Se.QSIDE_CASTLE},{square:ve.h8,flag:Se.KSIDE_CASTLE}]},vn={b:hn,w:fn},ya="--";function Kt(r){return r>>4}function ia(r){return r&15}function Ma(r){return"0123456789".indexOf(r)!==-1}function pt(r){const a=ia(r),t=Kt(r);return"abcdefgh".substring(a,a+1)+"87654321".substring(t,t+1)}function ta(r){return r===ft?$t:ft}function yn(r){const a=r.split(/\s+/);if(a.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(a[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const d=parseInt(a[4],10);if(isNaN(d)||d<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(a[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(a[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(a[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const k=a[0].split("/");if(k.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let p=0;p<k.length;p++){let _=0,l=!1;for(let ae=0;ae<k[p].length;ae++)if(Ma(k[p][ae])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};_+=parseInt(k[p][ae],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(k[p][ae]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};_+=1,l=!1}if(_!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(a[3][1]=="3"&&a[1]=="w"||a[3][1]=="6"&&a[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const f=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:p,regex:_}of f){if(!_.test(a[0]))return{ok:!1,error:`Invalid FEN: missing ${p} king`};if((a[0].match(_)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${p} kings`}}return Array.from(k[0]+k[7]).some(p=>p.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function kn(r,a){const t=r.from,d=r.to,k=r.piece;let f=0,p=0,_=0;for(let l=0,ae=a.length;l<ae;l++){const j=a[l].from,O=a[l].to,Q=a[l].piece;k===Q&&t!==j&&d===O&&(f++,Kt(t)===Kt(j)&&p++,ia(t)===ia(j)&&_++)}return f>0?p>0&&_>0?pt(t):_>0?pt(t).charAt(1):pt(t).charAt(0):""}function Bt(r,a,t,d,k,f=void 0,p=Se.NORMAL){const _=Kt(d);if(k===lt&&(_===mn||_===xn))for(let l=0;l<Fa.length;l++){const ae=Fa[l];r.push({color:a,from:t,to:d,piece:k,captured:f,promotion:ae,flags:p|Se.PROMOTION})}else r.push({color:a,from:t,to:d,piece:k,captured:f,flags:p})}function Pa(r){let a=r.charAt(0);return a>="a"&&a<="h"?r.match(/[a-h]\d.*[a-h]\d/)?void 0:lt:(a=a.toLowerCase(),a==="o"?ct:a)}function ka(r){return r.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class za{_board=new Array(128);_turn=ft;_header={};_kings={w:mt,b:mt};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(a=xa,{skipValidation:t=!1}={}){this.load(a,{skipValidation:t})}clear({preserveHeaders:a=!1}={}){this._board=new Array(128),this._kings={w:mt,b:mt},this._turn=ft,this._castling={w:0,b:0},this._epSquare=mt,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=a?this._header:{...cn},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(a,{skipValidation:t=!1,preserveHeaders:d=!1}={}){let k=a.split(/\s+/);if(k.length>=2&&k.length<6){const _=["-","-","0","1"];a=k.concat(_.slice(-(6-k.length))).join(" ")}if(k=a.split(/\s+/),!t){const{ok:_,error:l}=yn(a);if(!_)throw new Error(l)}const f=k[0];let p=0;this.clear({preserveHeaders:d});for(let _=0;_<f.length;_++){const l=f.charAt(_);if(l==="/")p+=8;else if(Ma(l))p+=parseInt(l,10);else{const ae=l<"a"?ft:$t;this._put({type:l.toLowerCase(),color:ae},pt(p)),p++}}this._turn=k[1],k[2].indexOf("K")>-1&&(this._castling.w|=Se.KSIDE_CASTLE),k[2].indexOf("Q")>-1&&(this._castling.w|=Se.QSIDE_CASTLE),k[2].indexOf("k")>-1&&(this._castling.b|=Se.KSIDE_CASTLE),k[2].indexOf("q")>-1&&(this._castling.b|=Se.QSIDE_CASTLE),this._epSquare=k[3]==="-"?mt:ve[k[3]],this._halfMoves=parseInt(k[4],10),this._moveNumber=parseInt(k[5],10),this._hash=this._computeHash(),this._updateSetup(a),this._incPositionCount()}fen({forceEnpassantSquare:a=!1}={}){let t=0,d="";for(let p=ve.a8;p<=ve.h1;p++){if(this._board[p]){t>0&&(d+=t,t=0);const{color:_,type:l}=this._board[p];d+=_===ft?l.toUpperCase():l.toLowerCase()}else t++;p+1&136&&(t>0&&(d+=t),p!==ve.h1&&(d+="/"),t=0,p+=8)}let k="";this._castling[ft]&Se.KSIDE_CASTLE&&(k+="K"),this._castling[ft]&Se.QSIDE_CASTLE&&(k+="Q"),this._castling[$t]&Se.KSIDE_CASTLE&&(k+="k"),this._castling[$t]&Se.QSIDE_CASTLE&&(k+="q"),k=k||"-";let f="-";if(this._epSquare!==mt)if(a)f=pt(this._epSquare);else{const p=this._epSquare+(this._turn===ft?16:-16),_=[p+1,p-1];for(const l of _){if(l&136)continue;const ae=this._turn;if(this._board[l]?.color===ae&&this._board[l]?.type===lt){this._makeMove({color:ae,from:l,to:this._epSquare,piece:lt,captured:lt,flags:Se.EP_CAPTURE});const j=!this._isKingAttacked(ae);if(this._undoMove(),j){f=pt(this._epSquare);break}}}}return[d,this._turn,k,f,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(a){if(!this._board[a])return 0n;const{color:t,type:d}=this._board[a],k={w:0,b:1}[t],f={p:0,n:1,b:2,r:3,q:4,k:5}[d];return rn[k][f][a]}_epKey(){return this._epSquare===mt?0n:sn[this._epSquare&7]}_castlingKey(){const a=this._castling.w>>5|this._castling.b>>3;return ln[a]}_computeHash(){let a=0n;for(let t=ve.a8;t<=ve.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(a^=this._pieceKey(t))}return a^=this._epKey(),a^=this._castlingKey(),this._turn==="b"&&(a^=ha),a}_updateSetup(a){this._history.length>0||(a!==xa?(this._header.SetUp="1",this._header.FEN=a):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(xa)}get(a){return this._board[ve[a]]}findPiece(a){const t=[];for(let d=ve.a8;d<=ve.h1;d++){if(d&136){d+=7;continue}!this._board[d]||this._board[d]?.color!==a.color||this._board[d].color===a.color&&this._board[d].type===a.type&&t.push(pt(d))}return t}put({type:a,color:t},d){return this._put({type:a,color:t},d)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(a,t){this._hash^=this._pieceKey(a),this._board[a]=t,this._hash^=this._pieceKey(a)}_put({type:a,color:t},d){if(un.indexOf(a.toLowerCase())===-1||!(d in ve))return!1;const k=ve[d];if(a==ct&&!(this._kings[t]==mt||this._kings[t]==k))return!1;const f=this._board[k];return f&&f.type===ct&&(this._kings[f.color]=mt),this._set(k,{type:a,color:t}),a===ct&&(this._kings[t]=k),!0}_clear(a){this._hash^=this._pieceKey(a),delete this._board[a]}remove(a){const t=this.get(a);return this._clear(ve[a]),t&&t.type===ct&&(this._kings[t.color]=mt),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const a=this._board[ve.e1]?.type===ct&&this._board[ve.e1]?.color===ft,t=this._board[ve.e8]?.type===ct&&this._board[ve.e8]?.color===$t;(!a||this._board[ve.a1]?.type!==na||this._board[ve.a1]?.color!==ft)&&(this._castling.w&=-65),(!a||this._board[ve.h1]?.type!==na||this._board[ve.h1]?.color!==ft)&&(this._castling.w&=-33),(!t||this._board[ve.a8]?.type!==na||this._board[ve.a8]?.color!==$t)&&(this._castling.b&=-65),(!t||this._board[ve.h8]?.type!==na||this._board[ve.h8]?.color!==$t)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===mt)return;const a=this._epSquare+(this._turn===ft?-16:16),t=this._epSquare+(this._turn===ft?16:-16),d=[t+1,t-1];if(this._board[a]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==ta(this._turn)||this._board[t]?.type!==lt){this._hash^=this._epKey(),this._epSquare=mt;return}const k=f=>!(f&136)&&this._board[f]?.color===this._turn&&this._board[f]?.type===lt;d.some(k)||(this._hash^=this._epKey(),this._epSquare=mt)}_attacked(a,t,d){const k=[];for(let f=ve.a8;f<=ve.h1;f++){if(f&136){f+=7;continue}if(this._board[f]===void 0||this._board[f].color!==a)continue;const p=this._board[f],_=f-t;if(_===0)continue;const l=_+119;if(pn[l]&bn[p.type]){if(p.type===lt){if(_>0&&p.color===ft||_<=0&&p.color===$t)if(d)k.push(pt(f));else return!0;continue}if(p.type==="n"||p.type==="k")if(d){k.push(pt(f));continue}else return!0;const ae=gn[l];let j=f+ae,O=!1;for(;j!==t;){if(this._board[j]!=null){O=!0;break}j+=ae}if(!O)if(d){k.push(pt(f));continue}else return!0}}return d?k:!1}attackers(a,t){return t?this._attacked(t,ve[a],!0):this._attacked(this._turn,ve[a],!0)}_isKingAttacked(a){const t=this._kings[a];return t===-1?!1:this._attacked(ta(a),t)}hash(){return this._hash.toString(16)}isAttacked(a,t){return this._attacked(t,ve[a])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const a={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let d=0,k=0;for(let f=ve.a8;f<=ve.h1;f++){if(k=(k+1)%2,f&136){f+=7;continue}const p=this._board[f];p&&(a[p.type]=p.type in a?a[p.type]+1:1,p.type===ga&&t.push(k),d++)}if(d===2)return!0;if(d===3&&(a[ga]===1||a[Sa]===1))return!0;if(d===a[ga]+2){let f=0;const p=t.length;for(let _=0;_<p;_++)f+=t[_];if(f===0||f===p)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:a=!1,square:t=void 0,piece:d=void 0}={}){const k=this._moves({square:t,piece:d});return a?k.map(f=>new la(this,f)):k.map(f=>this._moveToSan(f,k))}_moves({legal:a=!0,piece:t=void 0,square:d=void 0}={}){const k=d?d.toLowerCase():void 0,f=t?.toLowerCase(),p=[],_=this._turn,l=ta(_);let ae=ve.a8,j=ve.h1,O=!1;if(k)if(k in ve)ae=j=ve[k],O=!0;else return[];for(let ie=ae;ie<=j;ie++){if(ie&136){ie+=7;continue}if(!this._board[ie]||this._board[ie].color===l)continue;const{type:de}=this._board[ie];let Oe;if(de===lt){if(f&&f!==de)continue;Oe=ie+va[_][0],this._board[Oe]||(Bt(p,_,ie,Oe,lt),Oe=ie+va[_][1],vn[_]===Kt(ie)&&!this._board[Oe]&&Bt(p,_,ie,Oe,lt,void 0,Se.BIG_PAWN));for(let gt=2;gt<4;gt++)Oe=ie+va[_][gt],!(Oe&136)&&(this._board[Oe]?.color===l?Bt(p,_,ie,Oe,lt,this._board[Oe].type,Se.CAPTURE):Oe===this._epSquare&&Bt(p,_,ie,Oe,lt,lt,Se.EP_CAPTURE))}else{if(f&&f!==de)continue;for(let gt=0,yt=Ea[de].length;gt<yt;gt++){const Ct=Ea[de][gt];for(Oe=ie;Oe+=Ct,!(Oe&136);){if(!this._board[Oe])Bt(p,_,ie,Oe,de);else{if(this._board[Oe].color===_)break;Bt(p,_,ie,Oe,de,this._board[Oe].type,Se.CAPTURE);break}if(de===Sa||de===ct)break}}}}if((f===void 0||f===ct)&&(!O||j===this._kings[_])){if(this._castling[_]&Se.KSIDE_CASTLE){const ie=this._kings[_],de=ie+2;!this._board[ie+1]&&!this._board[de]&&!this._attacked(l,this._kings[_])&&!this._attacked(l,ie+1)&&!this._attacked(l,de)&&Bt(p,_,this._kings[_],de,ct,void 0,Se.KSIDE_CASTLE)}if(this._castling[_]&Se.QSIDE_CASTLE){const ie=this._kings[_],de=ie-2;!this._board[ie-1]&&!this._board[ie-2]&&!this._board[ie-3]&&!this._attacked(l,this._kings[_])&&!this._attacked(l,ie-1)&&!this._attacked(l,de)&&Bt(p,_,this._kings[_],de,ct,void 0,Se.QSIDE_CASTLE)}}if(!a||this._kings[_]===-1)return p;const Q=[];for(let ie=0,de=p.length;ie<de;ie++)this._makeMove(p[ie]),this._isKingAttacked(_)||Q.push(p[ie]),this._undoMove();return Q}move(a,{strict:t=!1}={}){let d=null;if(typeof a=="string")d=this._moveFromSan(a,t);else if(a===null)d=this._moveFromSan(ya,t);else if(typeof a=="object"){const f=this._moves();for(let p=0,_=f.length;p<_;p++)if(a.from===pt(f[p].from)&&a.to===pt(f[p].to)&&(!("promotion"in f[p])||a.promotion===f[p].promotion)){d=f[p];break}}if(!d)throw typeof a=="string"?new Error(`Invalid move: ${a}`):new Error(`Invalid move: ${JSON.stringify(a)}`);if(this.isCheck()&&d.flags&Se.NULL_MOVE)throw new Error("Null move not allowed when in check");const k=new la(this,d);return this._makeMove(d),this._incPositionCount(),k}_push(a){this._history.push({move:a,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(a,t){this._hash^=this._pieceKey(a),this._board[t]=this._board[a],delete this._board[a],this._hash^=this._pieceKey(t)}_makeMove(a){const t=this._turn,d=ta(t);if(this._push(a),a.flags&Se.NULL_MOVE){t===$t&&this._moveNumber++,this._halfMoves++,this._turn=d,this._epSquare=mt;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),a.captured&&(this._hash^=this._pieceKey(a.to)),this._movePiece(a.from,a.to),a.flags&Se.EP_CAPTURE&&(this._turn===$t?this._clear(a.to-16):this._clear(a.to+16)),a.promotion&&(this._clear(a.to),this._set(a.to,{type:a.promotion,color:t})),this._board[a.to].type===ct){if(this._kings[t]=a.to,a.flags&Se.KSIDE_CASTLE){const k=a.to-1,f=a.to+1;this._movePiece(f,k)}else if(a.flags&Se.QSIDE_CASTLE){const k=a.to+1,f=a.to-2;this._movePiece(f,k)}this._castling[t]=0}if(this._castling[t]){for(let k=0,f=jt[t].length;k<f;k++)if(a.from===jt[t][k].square&&this._castling[t]&jt[t][k].flag){this._castling[t]^=jt[t][k].flag;break}}if(this._castling[d]){for(let k=0,f=jt[d].length;k<f;k++)if(a.to===jt[d][k].square&&this._castling[d]&jt[d][k].flag){this._castling[d]^=jt[d][k].flag;break}}if(this._hash^=this._castlingKey(),a.flags&Se.BIG_PAWN){let k;t===$t?k=a.to-16:k=a.to+16,!(a.to-1&136)&&this._board[a.to-1]?.type===lt&&this._board[a.to-1]?.color===d||!(a.to+1&136)&&this._board[a.to+1]?.type===lt&&this._board[a.to+1]?.color===d?(this._epSquare=k,this._hash^=this._epKey()):this._epSquare=mt}else this._epSquare=mt;a.piece===lt?this._halfMoves=0:a.flags&(Se.CAPTURE|Se.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===$t&&this._moveNumber++,this._turn=d,this._hash^=ha}undo(){const a=this._hash,t=this._undoMove();if(t){const d=new la(this,t);return this._decPositionCount(a),d}return null}_undoMove(){const a=this._history.pop();if(a===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=a.move;this._kings=a.kings,this._turn=a.turn,this._castling=a.castling,this._epSquare=a.epSquare,this._halfMoves=a.halfMoves,this._moveNumber=a.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ha;const d=this._turn,k=ta(d);if(t.flags&Se.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:d})),t.captured)if(t.flags&Se.EP_CAPTURE){let f;d===$t?f=t.to-16:f=t.to+16,this._set(f,{type:lt,color:k})}else this._set(t.to,{type:t.captured,color:k});if(t.flags&(Se.KSIDE_CASTLE|Se.QSIDE_CASTLE)){let f,p;t.flags&Se.KSIDE_CASTLE?(f=t.to+1,p=t.to-1):(f=t.to-2,p=t.to+1),this._movePiece(p,f)}return t}pgn({newline:a=`
`,maxWidth:t=0}={}){const d=[];let k=!1;for(const Q in this._header)this._header[Q]&&d.push(`[${Q} "${this._header[Q]}"]`+a),k=!0;k&&this._history.length&&d.push(a);const f=Q=>{const ie=this._comments[this.fen()];if(typeof ie<"u"){const de=Q.length>0?" ":"";Q=`${Q}${de}{${ie}}`}return Q},p=[];for(;this._history.length>0;)p.push(this._undoMove());const _=[];let l="";for(p.length===0&&_.push(f(""));p.length>0;){l=f(l);const Q=p.pop();if(!Q)break;if(!this._history.length&&Q.color==="b"){const ie=`${this._moveNumber}. ...`;l=l?`${l} ${ie}`:ie}else Q.color==="w"&&(l.length&&_.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(Q,this._moves({legal:!0})),this._makeMove(Q)}if(l.length&&_.push(f(l)),_.push(this._header.Result||"*"),t===0)return d.join("")+_.join(" ");const ae=function(){return d.length>0&&d[d.length-1]===" "?(d.pop(),!0):!1},j=function(Q,ie){for(const de of ie.split(" "))if(de){if(Q+de.length>t){for(;ae();)Q--;d.push(a),Q=0}d.push(de),Q+=de.length,d.push(" "),Q++}return ae()&&Q--,Q};let O=0;for(let Q=0;Q<_.length;Q++){if(O+_[Q].length>t&&_[Q].includes("{")){O=j(O,_[Q]);continue}O+_[Q].length>t&&Q!==0?(d[d.length-1]===" "&&d.pop(),d.push(a),O=0):Q!==0&&(d.push(" "),O++),d.push(_[Q]),O+=_[Q].length}return d.join("")}header(...a){for(let t=0;t<a.length;t+=2)typeof a[t]=="string"&&typeof a[t+1]=="string"&&(this._header[a[t]]=a[t+1]);return this._header}setHeader(a,t){return this._header[a]=t??$a[a]??null,this.getHeaders()}removeHeader(a){return a in this._header?(this._header[a]=$a[a]||null,!0):!1}getHeaders(){const a={};for(const[t,d]of Object.entries(this._header))d!==null&&(a[t]=d);return a}loadPgn(a,{strict:t=!1,newlineChar:d=`\r?
`}={}){d!==`\r?
`&&(a=a.replace(new RegExp(d,"g"),`
`));const k=nn(a);this.reset();const f=k.headers;let p="";for(const ae in f)ae.toLowerCase()==="fen"&&(p=f[ae]),this.header(ae,f[ae]);if(!t)p&&this.load(p,{preserveHeaders:!0});else if(f.SetUp==="1"){if(!("FEN"in f))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(f.FEN,{preserveHeaders:!0})}let _=k.root;for(;_;){if(_.move){const ae=this._moveFromSan(_.move,t);if(ae==null)throw new Error(`Invalid move in PGN: ${_.move}`);this._makeMove(ae),this._incPositionCount()}_.comment!==void 0&&(this._comments[this.fen()]=_.comment),_=_.variations[0]}const l=k.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(a,t){let d="";if(a.flags&Se.KSIDE_CASTLE)d="O-O";else if(a.flags&Se.QSIDE_CASTLE)d="O-O-O";else{if(a.flags&Se.NULL_MOVE)return ya;if(a.piece!==lt){const k=kn(a,t);d+=a.piece.toUpperCase()+k}a.flags&(Se.CAPTURE|Se.EP_CAPTURE)&&(a.piece===lt&&(d+=pt(a.from)[0]),d+="x"),d+=pt(a.to),a.promotion&&(d+="="+a.promotion.toUpperCase())}return this._makeMove(a),this.isCheck()&&(this.isCheckmate()?d+="#":d+="+"),this._undoMove(),d}_moveFromSan(a,t=!1){let d=ka(a);if(t||(d==="0-0"?d="O-O":d==="0-0-0"&&(d="O-O-O")),d==ya)return{color:this._turn,from:0,to:0,piece:"k",flags:Se.NULL_MOVE};let k=Pa(d),f=this._moves({legal:!0,piece:k});for(let Q=0,ie=f.length;Q<ie;Q++)if(d===ka(this._moveToSan(f[Q],f)))return f[Q];if(t)return null;let p,_,l,ae,j,O=!1;if(_=d.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),_?(p=_[1],l=_[2],ae=_[3],j=_[4],l.length==1&&(O=!0)):(_=d.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),_&&(p=_[1],l=_[2],ae=_[3],j=_[4],l.length==1&&(O=!0))),k=Pa(d),f=this._moves({legal:!0,piece:p||k}),!ae)return null;for(let Q=0,ie=f.length;Q<ie;Q++)if(l){if((!p||p.toLowerCase()==f[Q].piece)&&ve[l]==f[Q].from&&ve[ae]==f[Q].to&&(!j||j.toLowerCase()==f[Q].promotion))return f[Q];if(O){const de=pt(f[Q].from);if((!p||p.toLowerCase()==f[Q].piece)&&ve[ae]==f[Q].to&&(l==de[0]||l==de[1])&&(!j||j.toLowerCase()==f[Q].promotion))return f[Q]}}else if(d===ka(this._moveToSan(f[Q],f)).replace("x",""))return f[Q];return null}ascii(){let a=`   +------------------------+
`;for(let t=ve.a8;t<=ve.h1;t++){if(ia(t)===0&&(a+=" "+"87654321"[Kt(t)]+" |"),this._board[t]){const d=this._board[t].type,f=this._board[t].color===ft?d.toUpperCase():d.toLowerCase();a+=" "+f+" "}else a+=" . ";t+1&136&&(a+=`|
`,t+=8)}return a+=`   +------------------------+
`,a+="     a  b  c  d  e  f  g  h",a}perft(a){const t=this._moves({legal:!1});let d=0;const k=this._turn;for(let f=0,p=t.length;f<p;f++)this._makeMove(t[f]),this._isKingAttacked(k)||(a-1>0?d+=this.perft(a-1):d++),this._undoMove();return d}setTurn(a){return this._turn==a?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const a=[];let t=[];for(let d=ve.a8;d<=ve.h1;d++)this._board[d]==null?t.push(null):t.push({square:pt(d),type:this._board[d].type,color:this._board[d].color}),d+1&136&&(a.push(t),t=[],d+=8);return a}squareColor(a){if(a in ve){const t=ve[a];return(Kt(t)+ia(t))%2===0?"light":"dark"}return null}history({verbose:a=!1}={}){const t=[],d=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const k=t.pop();if(!k)break;a?d.push(new la(this,k)):d.push(this._moveToSan(k,this._moves())),this._makeMove(k)}return d}_getPositionCount(a){return this._positionCount.get(a)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(a){const t=this._positionCount.get(a)??0;t===1?this._positionCount.delete(a):this._positionCount.set(a,t-1)}_pruneComments(){const a=[],t={},d=k=>{k in this._comments&&(t[k]=this._comments[k])};for(;this._history.length>0;)a.push(this._undoMove());for(d(this.fen());;){const k=a.pop();if(!k)break;this._makeMove(k),d(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(a){this._comments[this.fen()]=a.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const a=this._comments[this.fen()];return delete this._comments[this.fen()],a}getComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>({fen:a,comment:this._comments[a]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>{const t=this._comments[a];return delete this._comments[a],{fen:a,comment:t}})}setCastlingRights(a,t){for(const k of[ct,Rt])t[k]!==void 0&&(t[k]?this._castling[a]|=da[k]:this._castling[a]&=~da[k]);this._updateCastlingRights();const d=this.getCastlingRights(a);return(t[ct]===void 0||t[ct]===d[ct])&&(t[Rt]===void 0||t[Rt]===d[Rt])}getCastlingRights(a){return{[ct]:(this._castling[a]&da[ct])!==0,[Rt]:(this._castling[a]&da[Rt])!==0}}moveNumber(){return this._moveNumber}}async function In(r,a={}){const t=a.currentUser||{},d=a.userRole||t?.role||"employee";let k="chat",f=[],p=null,_=[],l=[],ae=null,j=null,O=!1,Q=null,ie=null;r.innerHTML=`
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
  `,wn(),await It(),Qe();const de=r.querySelector("#tab-nav-chat"),Oe=r.querySelector("#tab-nav-lounge"),gt=r.querySelector("#bonding-chat-main-wrap"),yt=r.querySelector("#bonding-lounge-main-wrap");de?.addEventListener("click",async()=>{k="chat",de.classList.add("active"),Oe.classList.remove("active"),gt.style.display="grid",yt.style.display="none",Qe(),p&&await nt(p._id)}),Oe?.addEventListener("click",async()=>{k="lounge_games",Oe.classList.add("active"),de.classList.remove("active"),gt.style.display="none",yt.style.display="block",await n()}),r.querySelector("#btn-top-new-chat")?.addEventListener("click",M),r.querySelector("#btn-top-new-group")?.addEventListener("click",B),r.querySelector("#btn-top-challenge")?.addEventListener("click",()=>w());const Ct=r.querySelector("#bonding-search-input");Ct&&Ct.addEventListener("input",o=>{const i=o.target.value.toLowerCase().trim();r.querySelectorAll(".bonding-channel-item").forEach(s=>{const u=s.textContent.toLowerCase();s.style.display=u.includes(i)?"flex":"none"})}),Ot(),new MutationObserver((o,i)=>{document.body.contains(r)||(j&&clearInterval(j),ie&&clearInterval(ie),i.disconnect())}).observe(document.body,{childList:!0,subtree:!0});async function It(){try{const[o,i]=await Promise.all([at("/bonding/channels").catch(()=>[]),at("/bonding/colleagues").catch(()=>[])]);if(f=o,_=i,f.length>0){const e=localStorage.getItem("ci360_bonding_active_channel");e&&f.some(s=>s._id===e)?p=f.find(s=>s._id===e):p||(p=f.find(s=>s.name.includes("Lounge"))||f[0])}bt(),p&&await nt(p._id)}catch(o){console.error("Failed to load bonding data",o)}}async function nt(o,i=!1){if(o)try{localStorage.setItem("ci360_bonding_active_channel",o),l=await at(`/bonding/channels/${o}/messages`),i?T():re()}catch(e){console.error("Failed to load messages",e)}}let At=0;function Ot(){j&&clearInterval(j),j=setInterval(async()=>{try{if(!document.body.contains(r)){clearInterval(j);return}if(At++,At%2===0){const o=await at("/bonding/channels").catch(()=>null);o&&JSON.stringify(o.map(i=>i._id+i.lastMessage?.sentAt))!==JSON.stringify(f.map(i=>i._id+i.lastMessage?.sentAt))&&(f=o,bt())}k==="chat"&&p?await nt(p._id,!0):k==="lounge_games"&&!Q&&await n(!0)}catch{}},3e3)}function bt(){const o=r.querySelector("#bonding-group-list"),i=r.querySelector("#bonding-direct-list");if(!o||!i)return;const e=f.filter(u=>u.type==="group"),s=f.filter(u=>u.type==="direct");if(e.length===0)o.innerHTML='<div class="bonding-empty-text">No group lounges yet. Click + New Group to start one!</div>';else{const u=t?._id||t?.id,h=d==="superadmin"||t?.role==="superadmin";o.innerHTML=e.map(c=>{const W=p&&p._id===c._id,z=c.createdBy&&c.createdBy.userId&&String(c.createdBy.userId)===String(u)||h;return`
          <div class="bonding-channel-item ${W?"active":""}" data-channel-id="${c._id}">
            <div class="bonding-channel-icon">${c.avatar||"👥"}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${b(c.name)}</div>
              <div class="bonding-channel-preview">${b(c.lastMessage?.content||"No messages yet")}</div>
            </div>
            
            ${z?`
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
        `}).join("")}s.length===0?i.innerHTML='<div class="bonding-empty-text">No direct messages yet. Click + New Chat to start a conversation!</div>':i.innerHTML=s.map(u=>{const h=p&&p._id===u._id,c=u.displayName||u.name||"Colleague",W=c.slice(0,1).toUpperCase();return`
          <div class="bonding-channel-item ${h?"active":""}" data-channel-id="${u._id}">
            <div class="bonding-channel-avatar">${W}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${b(c)}</div>
              <div class="bonding-channel-preview">${b(u.lastMessage?.content||"Say hello...")}</div>
            </div>
            <button class="bonding-channel-del-btn" data-channel-id="${u._id}" title="Delete 1-on-1 Chat">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        `}).join(""),zt()}function zt(){const o=r.querySelectorAll(".bonding-channel-item");o.forEach(i=>{i.onclick=async e=>{if(e.target.closest(".bonding-channel-del-btn")||e.target.closest(".bonding-channel-leave-btn"))return;const s=i.dataset.channelId,u=f.find(h=>h._id===s);if(u){p=u,o.forEach(c=>c.classList.remove("active")),i.classList.add("active");const h=r.querySelector("#bonding-chat-main-wrap");h&&(h.classList.remove("mobile-view-sidebar"),h.classList.add("mobile-view-chat")),Qe(),await nt(u._id)}}}),r.querySelectorAll(".bonding-channel-leave-btn").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.channelId,h=f.find(c=>c._id===s)?.name||"this group";if(confirm(`Are you sure you want to leave the group "${h}"?`))try{i.disabled=!0,await Ce(`/bonding/channels/${s}/leave`,{}),$(`You left "${h}"`,"info"),f=f.filter(c=>c._id!==s),p&&p._id===s&&(p=f.find(c=>c.type==="group")||f[0]||null,Qe(),p&&await nt(p._id)),bt()}catch(c){$(c.message||"Failed to leave group","error"),i.disabled=!1}}}),r.querySelectorAll(".bonding-channel-del-btn").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.channelId,u=f.find(W=>W._id===s),h=u&&u.type==="direct",c=h?"this 1-on-1 chat":`the group "${u?.name||""}"`;if(confirm(`Are you sure you want to delete ${c}? All messages will be permanently removed.`))try{i.disabled=!0,await xt(`/bonding/channels/${s}`),$(h?"1-on-1 chat deleted":"Group deleted","success"),f=f.filter(W=>W._id!==s),p&&p._id===s&&(p=f[0]||null,Qe(),p&&await nt(p._id)),bt()}catch(W){$(W.message||"Failed to delete conversation","error"),i.disabled=!1}}}),r.querySelector("#btn-create-group")?.addEventListener("click",B),r.querySelector("#btn-new-direct-chat")?.addEventListener("click",M)}function Qe(){const o=r.querySelector("#bonding-chat-panel");if(!o)return;if(!p){o.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">💬</div>
          <h4>Select a Conversation</h4>
          <p>Choose a group lounge or direct message on the left to start chatting with your colleagues.</p>
        </div>
      `;return}const i=b(p.displayName||p.name),e=(p.members||[]).length,s=p.type==="group",u=t?._id||t?.id,h=s?null:(p.members||[]).find(z=>z.userId?.toString()!==u?.toString()),c=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(u),W=d==="superadmin"||t?.role==="superadmin",Y=c||W;o.innerHTML=`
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
            <div class="bonding-chat-title">${i}</div>
            <div class="bonding-chat-sub">
              ${s?`<span>${e} members</span> · <span>${b(p.description||"Public Lounge")}</span>`:'<span>Direct Chat</span> · <span class="status-online">🟢 Active</span>'}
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
            ${Y?`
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
    `,_t(h),Be(h),kt(),v()}function Xe(){if(!l||l.length===0)return`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">👋</div>
          <h4>No messages yet</h4>
          <p>Be the first to say hello or challenge a colleague to a multiplayer game!</p>
        </div>
      `;const o=t?._id||t?.id;return l.map(i=>{const e=i.sender&&i.sender.userId&&o&&i.sender.userId.toString()===o.toString();if(i.type==="system")return`
          <div class="bonding-msg-system" data-msg-id="${i._id}">
            <span>ℹ️</span> <span>${b(i.content)}</span>
            <button class="bonding-msg-del-btn mini" data-msg-id="${i._id}" title="Delete Message">&times;</button>
          </div>
        `;if(i.type==="challenge"&&i.challengeData){const c=i.challengeData,W=c.gameTitle||"Game Challenge",Y=c.gameType||"dotsboxes",z=Y==="dotsboxes"?"🎮":Y==="scribble"?"🎨":Y==="ludo"?"🎲":Y==="chess"?"♟️":"❌",D=c.gameState?.invitationId,ce=c.targetUserId?.toString(),ye=i.sender?.userId?.toString(),Pe=o&&ce===o.toString(),ke=o&&ye===o.toString();return`
          <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${i._id}">
            <div class="bonding-msg-avatar" title="${b(i.sender?.name||"Teammate")}">
              ${(i.sender?.name||"U").slice(0,1).toUpperCase()}
            </div>
            <div class="bonding-msg-bubble-wrap">
              <div class="bonding-msg-meta">
                <span class="bonding-msg-time">${I(i.createdAt)}</span>
                <button class="bonding-msg-del-btn" data-msg-id="${i._id}" title="Delete Challenge Message">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                </button>
              </div>

              <!-- Interactive Game Card -->
              <div class="bonding-game-card-bubble">
                <div class="game-bubble-top">
                  <div class="game-bubble-icon">${z}</div>
                  <div class="game-bubble-details">
                    <h4 class="game-bubble-title">${b(W)}</h4>
                    <p class="game-bubble-desc">${b(i.content)}</p>
                  </div>
                </div>

                <div class="game-bubble-status">
                  ${c.status==="pending"?'<span class="badge amber">⏳ Awaiting Response</span>':c.status==="active"||c.status==="accepted"?'<span class="badge green">🟢 Match Active</span>':c.status==="declined"?'<span class="badge red">❌ Challenge Declined</span>':c.status==="cancelled"?'<span class="badge gray">🚫 Challenge Cancelled</span>':`<span class="badge gray">${b(c.status?.toUpperCase()||"COMPLETED")}</span>`}
                </div>

                <div class="game-bubble-actions">
                  ${c.status==="pending"&&Pe?`
                      <button class="game-btn-accept btn-respond-invite" data-invite-id="${D}" data-action="accept">
                        ⚔️ Accept Challenge
                      </button>
                      <button class="game-btn-decline btn-respond-invite" data-invite-id="${D}" data-action="decline">
                        Decline
                      </button>
                    `:c.status==="pending"&&ke?`
                        <div class="game-pending-text">Waiting for opponent to accept...</div>
                        <button class="game-btn-cancel btn-respond-invite" data-invite-id="${D}" data-action="cancel">
                          Cancel
                        </button>
                      `:c.status==="declined"||c.status==="cancelled"?`
                        <div class="game-pending-text" style="font-size:11.5px;color:var(--text-3);font-style:italic;">
                          ${c.status==="declined"?"Challenge was declined":"Challenge was cancelled"}
                        </div>
                      `:`
                        <button class="game-btn-play btn-launch-match-from-card" data-match-id="${c.gameState?.matchId||""}" data-invite-id="${D||""}">
                          🎮 Enter Match Arena
                        </button>
                      `}
                </div>
              </div>

              ${De(i)}
            </div>
          </div>
        `}const s=b(i.sender?.name||"Teammate"),u=I(i.createdAt),h=De(i);return`
        <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${i._id}">
          <div class="bonding-msg-avatar" title="${s}">${s.slice(0,1).toUpperCase()}</div>
          <div class="bonding-msg-bubble-wrap">
            <div class="bonding-msg-meta">
              <span class="bonding-msg-time">${u}</span>
              <button class="bonding-msg-del-btn" data-msg-id="${i._id}" title="Delete Message">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
            <div class="bonding-msg-bubble">
              ${b(i.content).replace(/\n/g,"<br/>")}
            </div>
            ${h}
          </div>
        </div>
      `}).join("")}function De(o){const i=o.reactions||[];return!i||i.length===0?"":`
      <div class="bonding-reactions-row">
        ${i.map(s=>{const u=t?._id||t?.id;return`
        <button class="bonding-rxn-tag ${(s.users||[]).some(c=>c.toString()===u?.toString())?"active":""}" data-msg-id="${o._id}" data-emoji="${s.emoji}">
          <span>${s.emoji}</span> <span>${s.users?s.users.length:1}</span>
        </button>
      `}).join("")}
      </div>
    `}function _t(o){const i=r.querySelector("#btn-mobile-back-channels");i&&(i.onclick=Y=>{Y.stopPropagation();const z=r.querySelector("#bonding-chat-main-wrap");z&&(z.classList.remove("mobile-view-chat"),z.classList.add("mobile-view-sidebar"))});const e=r.querySelector("#btn-chat-challenge");e&&(e.onclick=()=>{o?w(null,o.userId||o._id):w()});const s=r.querySelector("#btn-manage-members");s&&(s.onclick=L);const u=r.querySelector("#btn-delete-group");u&&(u.onclick=y);const h=r.querySelector("#btn-leave-group");h&&(h.onclick=R);const c=r.querySelector("#btn-delete-direct");c&&(c.onclick=async()=>{if(p&&confirm("Are you sure you want to delete this 1-on-1 chat? All messages will be permanently removed."))try{c.disabled=!0,await xt(`/bonding/channels/${p._id}`),$("1-on-1 chat deleted successfully","success");const Y=p._id;f=f.filter(z=>z._id!==Y),p=f[0]||null,bt(),Qe(),p&&await nt(p._id)}catch(Y){$(Y.message||"Could not delete 1-on-1 chat","error"),c.disabled=!1}});const W=r.querySelector("#btn-clear-chat");W&&(W.onclick=async()=>{if(p&&confirm("Are you sure you want to clear all messages in this conversation?"))try{W.disabled=!0,await xt(`/bonding/channels/${p._id}/messages`),$("Chat messages cleared","success"),l=[],re()}catch(Y){$(Y.message||"Could not clear chat messages","error")}finally{W.disabled=!1}})}function Be(o){const i=r.querySelector("#bonding-message-input"),e=r.querySelector("#btn-send-message"),s=r.querySelector("#btn-quick-emoji"),u=r.querySelector("#btn-input-challenge");i&&i.addEventListener("keydown",h=>{h.key==="Enter"&&!h.shiftKey&&(h.preventDefault(),wt())}),e&&(e.onclick=wt),u&&(u.onclick=()=>{o?w(null,o.userId||o._id):w()}),s&&(s.onclick=h=>{h.stopPropagation(),i&&m(s,c=>{const W=i.selectionStart??i.value.length,Y=i.selectionEnd??i.value.length,z=i.value;i.value=z.substring(0,W)+c+z.substring(Y),i.focus();const D=W+c.length;try{i.setSelectionRange(D,D)}catch{}})})}function kt(){r.querySelectorAll(".btn-respond-invite").forEach(s=>{s.onclick=async()=>{const u=s.dataset.inviteId,h=s.dataset.action;await C(u,h)}}),r.querySelectorAll(".btn-launch-match-from-card").forEach(s=>{s.onclick=async()=>{const u=s.dataset.matchId,h=s.dataset.inviteId;if(u){A(u);return}try{s.disabled=!0;const c=await at("/bonding/invitations"),Y=(c.incoming||[]).concat(c.sent||[]).find(ce=>ce._id===h||ce.matchId&&ce.matchId.toString()===h);if(Y&&Y.matchId){A(Y.matchId);return}const D=(await at("/bonding/matches").catch(()=>[])||[]).find(ce=>ce.invitationId===h||ce._id===h);if(D){A(D._id);return}$("Match has not started yet or has finished","warning")}catch(c){$(c.message||"Could not load match","error")}finally{s.disabled=!1}}}),r.querySelectorAll(".bonding-msg-del-btn").forEach(s=>{s.onclick=async u=>{u.stopPropagation();const h=s.dataset.msgId;if(confirm("Are you sure you want to delete this message?"))try{s.disabled=!0,await xt(`/bonding/messages/${h}`),l=l.filter(c=>c._id!==h),T(),$("Message deleted","success")}catch(c){$(c.message||"Failed to delete message","error"),s.disabled=!1}}}),r.querySelectorAll(".bonding-rxn-tag").forEach(s=>{s.onclick=async()=>{const u=s.dataset.msgId,h=s.dataset.emoji;await Dt(u,h)}}),r.querySelectorAll(".bonding-add-rxn-btn").forEach(s=>{s.onclick=u=>{const h=s.dataset.msgId;q(u.currentTarget,async c=>{await Dt(h,c)})}})}async function wt(){const o=r.querySelector("#bonding-message-input");if(!o||!p||O)return;const i=o.value.trim();if(i)try{O=!0,o.value="";const e=await Ce(`/bonding/channels/${p._id}/messages`,{content:i,type:"text"});l.push(e),re(),v()}catch(e){$(e.message||"Failed to send message","error")}finally{O=!1,o.focus()}}async function Dt(o,i){try{const e=await Ce(`/bonding/messages/${o}/react`,{emoji:i}),s=l.find(u=>u._id===o);s&&(s.reactions=e,T())}catch(e){$(e.message||"Failed to react","error")}}function v(){const o=r.querySelector("#bonding-messages-feed");o&&(o.scrollTop=o.scrollHeight)}function T(){const o=r.querySelector("#bonding-messages-feed");if(!o)return;const i=o.scrollHeight-o.scrollTop<=o.clientHeight+80;o.innerHTML=Xe(),kt(),i&&v()}function re(){const o=r.querySelector("#bonding-messages-feed");o&&(o.innerHTML=Xe(),kt())}async function n(o=!1){const i=r.querySelector("#bonding-lounge-main-wrap");if(i){o||(i.innerHTML='<div class="bonding-loading-text" style="padding:40px;text-align:center">Loading Games Arena & Live Matches...</div>');try{const e=await at("/bonding/games/overview");ae=e;const s=e.myStats||{},u=e.availableGames||[],h=e.incomingChallenges||[],c=e.sentChallenges||[],W=e.activeMatches||[],Y=e.recentMatches||[],z=t?._id||t?.id;i.innerHTML=`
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
              ${u.map(D=>`
                <div class="lounge-game-card" data-game-id="${D.id}">
                  <div class="game-card-icon">${D.icon}</div>
                  <div class="game-card-content">
                    <h4 class="game-card-title">${b(D.name)}</h4>
                    <p class="game-card-desc">${b(D.desc)}</p>
                    <div class="game-card-meta">
                      <span class="meta-pill">⏱️ ${D.duration}</span>
                      ${D.id==="ludo"||D.id==="dotsboxes"||D.id==="scribble"?`<span class="meta-pill">👥 Up to 4 Players</span><span class="meta-pill">${D.id==="dotsboxes"?"🎮 16 Boxes Grid":D.id==="scribble"?"🎨 Draw & Guess":"🎯 4 Pawns / Base"}</span>`:'<span class="meta-pill">👥 2 Players</span>'}
                    </div>
                  </div>
                  <button class="lounge-card-challenge-btn btn-challenge-game" data-game-id="${D.id}" data-game-title="${b(D.name)}">
                    ${D.id==="dotsboxes"?"⚔️ Play Dots & Boxes (2P–4P)":D.id==="scribble"?"🎨 Play Scribble (2P–4P)":D.id==="ludo"?"⚔️ Play Ludo (2P–4P)":"⚔️ Challenge Employee"}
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
                    ${h.map(D=>`
                      <div class="lounge-invite-item incoming">
                        <div class="invite-left">
                          <div class="invite-avatar">${(D.sender.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${b(D.gameTitle)}</span>
                            <span class="invite-sender">from <strong>${b(D.sender.name)}</strong> (${b(D.sender.role)})</span>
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
              <h5 class="sub-box-title" style="margin-top: 18px;">Sent Challenges (${c.length})</h5>
              ${c.length===0?'<div class="box-empty-text">No pending outgoing invitations.</div>':`
                  <div class="lounge-invites-list">
                    ${c.map(D=>`
                      <div class="lounge-invite-item outgoing">
                        <div class="invite-left">
                          <div class="invite-avatar">${(D.recipient.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${b(D.gameTitle)}</span>
                            <span class="invite-sender">sent to <strong>${b(D.recipient.name)}</strong></span>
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
                <span class="badge green">${W.length} Live</span>
              </div>

              ${W.length===0?'<div class="box-empty-text" style="padding: 24px 0">No active matches in progress right now. Accept an invitation or challenge a teammate to begin!</div>':`
                  <div class="lounge-active-matches-list">
                    ${W.map(D=>{const ye=(D.players||D.gameState?.players||[D.player1,D.player2].filter(Boolean)).filter(N=>N.userId&&N.userId.toString()!==z?.toString()),Pe=D.player1?.userId?.toString()===z?.toString()?D.player2:D.player1,ke=ye.length>0?ye.map(N=>b(N.name)).join(", "):Pe?.name?b(Pe.name):"Colleagues",Ie=z&&D.currentTurnUserId&&D.currentTurnUserId.toString()===z.toString();return`
                        <div class="lounge-active-match-card ${Ie?"turn-active":""}">
                          <div class="active-match-left">
                            <span class="match-game-icon">${D.gameType==="dotsboxes"?"🎮":D.gameType==="scribble"?"🎨":D.gameType==="ludo"?"🎲":D.gameType==="chess"?"♟️":"❌"}</span>
                            <div>
                              <div class="match-game-title">${b(D.gameTitle)}</div>
                              <div class="match-opp-text">Opponent(s): <strong>${ke}</strong></div>
                            </div>
                          </div>

                          <div class="active-match-right">
                            <span class="match-turn-tag ${Ie?"my-turn":"wait"}">
                              ${Ie?"⚡ Your Turn!":"⏳ Opponent Turn"}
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
              ${Y.length>0?`
                <button class="btn-clear-matches" id="btn-clear-matches" title="Clear all completed matches">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  <span>Clear History</span>
                </button>
              `:""}
            </div>

            ${Y.length===0?'<div class="box-empty-text">No recently completed matches found.</div>':`
                <div class="lounge-recent-matches-grid">
                  ${Y.map(D=>{const ye=z&&D.player1.userId.toString()===z.toString()?D.player2:D.player1,Pe=z&&D.winnerId&&D.winnerId.toString()===z.toString(),ke=D.status==="draw";return`
                      <div class="recent-match-card">
                        <div class="recent-card-head">
                          <span class="recent-game-title">${b(D.gameTitle)}</span>
                          <span class="recent-date">${I(D.completedAt||D.updatedAt)}</span>
                          <button class="btn-delete-match mini" data-match-id="${D._id}" title="Delete Match Record">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                        <div class="recent-card-body">
                          <div>Opponent: <strong>${b(ye.name)}</strong></div>
                          <div class="recent-outcome ${Pe?"win":ke?"draw":"loss"}">
                            ${Pe?"🏆 VICTORY":ke?"🤝 DRAW":"DEFEAT"}
                            <span style="font-size:11px;font-weight:normal;color:var(--text-3)">(${b(D.winningReason||D.status)})</span>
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
      `,x()}catch(e){i.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">⚠️</div>
          <h4>Failed to load Games Arena</h4>
          <p>${b(e.message)}</p>
        </div>
      `}}}function x(){r.querySelectorAll(".btn-challenge-game").forEach(i=>{i.onclick=()=>{const e=i.dataset.gameId;w(e)}}),r.querySelectorAll(".btn-respond-invite").forEach(i=>{i.onclick=async()=>{const e=i.dataset.inviteId,s=i.dataset.action;await C(e,s),await n()}}),r.querySelectorAll(".btn-resume-match").forEach(i=>{i.onclick=()=>{const e=i.dataset.matchId;A(e)}}),r.querySelectorAll(".btn-recent-rematch").forEach(i=>{i.onclick=async()=>{const e=i.dataset.matchId;try{i.disabled=!0;const s=await Ce(`/bonding/matches/${e}/action`,{action:"rematch"});s.match&&($("Rematch created! Opening arena ⚔️","success"),A(s.match._id))}catch(s){$(s.message||"Could not start rematch","error")}finally{i.disabled=!1}}}),r.querySelectorAll(".btn-delete-match").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.matchId;if(confirm("Are you sure you want to delete this match record?"))try{i.disabled=!0,await xt(`/bonding/matches/${s}`),$("Match deleted successfully","success"),await n()}catch(u){$(u.message||"Failed to delete match","error")}finally{i.disabled=!1}}});const o=r.querySelector("#btn-clear-matches");o&&(o.onclick=async()=>{if(confirm("Are you sure you want to delete all completed matches in history?"))try{o.disabled=!0,await xt("/bonding/matches?filter=completed"),$("Completed matches history cleared","success"),await n()}catch(i){$(i.message||"Failed to clear matches","error")}finally{o.disabled=!1}})}function w(o=null,i=null){const e=r.querySelector("#bonding-modals-root"),s=t?._id||t?.id,u=new Set(["employee","admin","superadmin"]),h=_.filter(Ie=>!Ie.isSelf&&Ie._id.toString()!==s?.toString()&&u.has(Ie.role));let c=o||"dotsboxes",W=i?i.toString():null,Y=2,z=W?[W]:[],D="none",ce=2,ye=75;function Pe(){const Ie=h.find(X=>X._id.toString()===W),N=c==="dotsboxes"||c==="ludo"||c==="scribble",pe=Y-1,be=z.length===pe;e.innerHTML=`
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
              ${N?`
                <div class="flow-step-box">
                  <div class="flow-step-lbl">Step 2 — Select Player Mode</div>
                  <div class="ludo-mode-pills">
                    <button class="ludo-mode-btn ${Y===2?"active":""}" data-count="2">
                      👥 2P Duel (1v1)
                    </button>
                    <button class="ludo-mode-btn ${Y===3?"active":""}" data-count="3">
                      ⚔️ 3P Battle (3 Players)
                    </button>
                    <button class="ludo-mode-btn ${Y===4?"active":""}" data-count="4">
                      👑 4P Royale (4 Players)
                    </button>
                  </div>
                </div>
              `:""}

              ${c==="scribble"?`
                <div class="flow-step-box">
                  <div class="flow-step-lbl">Scribble Settings — Rounds & Draw Time</div>
                  <div style="display:flex;gap:12px;flex-wrap:wrap;">
                    <div style="flex:1;min-width:140px;">
                      <label style="display:block;font-size:11.5px;color:var(--text-3);margin-bottom:4px;">Rounds</label>
                      <select id="flow-scribble-rounds" class="bonding-input" style="width:100%;padding:8px 10px;">
                        ${[1,2,3,4,5].map(X=>`<option value="${X}" ${ce===X?"selected":""}>${X} ${X===1?"Round":"Rounds"}</option>`).join("")}
                      </select>
                    </div>
                    <div style="flex:1;min-width:140px;">
                      <label style="display:block;font-size:11.5px;color:var(--text-3);margin-bottom:4px;">Draw Time per Turn</label>
                      <select id="flow-scribble-time" class="bonding-input" style="width:100%;padding:8px 10px;">
                        ${[45,60,75,90,120].map(X=>`<option value="${X}" ${ye===X?"selected":""}>${X} Seconds</option>`).join("")}
                      </select>
                    </div>
                  </div>
                </div>
              `:""}

              <!-- Step: Opponent Selection -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">
                  ${N?`Step ${N?3:2} — Select Colleagues to Play With (${z.length}/${pe} Selected) *`:"Step 2 — Select Employee to Challenge *"}
                </div>
                <div class="emp-search-wrap">
                  <input type="text" id="flow-emp-search" placeholder="🔍 Search employee by name or role..." class="bonding-input" />
                </div>

                <div class="eligible-emp-list" id="eligible-emp-list-wrap">
                  ${h.map(X=>{const Z=N?z.includes(X._id.toString()):W===X._id.toString();return`
                      <div class="eligible-emp-item ${Z?"selected":""}" data-user-id="${X._id}">
                        <div class="emp-item-avatar">${X.name.slice(0,1).toUpperCase()}</div>
                        <div class="emp-item-info">
                          <span class="emp-item-name">${b(X.name)}</span>
                          <span class="emp-item-role">${b(X.role==="superadmin"?"Superadmin":X.role==="admin"?"Admin":"Employee")} · ${b(X.email||"")}</span>
                        </div>
                        <button class="btn-select-opponent ${Z?"active":""}">
                          ${Z?"Selected ✓":"Select"}
                        </button>
                      </div>
                    `}).join("")}
                </div>
              </div>

              <!-- Confirmation Card -->
              <div class="flow-confirmation-card">
                <div class="confirm-head">Match Summary:</div>
                <div class="confirm-body">
                  <div><strong>Game:</strong> ${c==="dotsboxes"?`🎮 Dots & Boxes (${Y} Players)`:c==="scribble"?`🎨 Scribble Draw & Guess (${Y} Players)`:c==="ludo"?`🎲 Ludo (${Y} Players · 4 Pawns)`:"❌ Tic-Tac-Toe Challenge"}</div>
                  ${N?`
                    <div><strong>Opponents:</strong> ${z.length>0?z.map(X=>{const Z=h.find(fe=>fe._id.toString()===X);return Z?`<strong>${b(Z.name)}</strong>`:"Colleague"}).join(", "):'<span style="color:#ef4444">⚠️ Please select '+pe+" colleague(s)</span>"}</div>
                  `:`
                    <div><strong>Opponent:</strong> ${Ie?`<strong>${b(Ie.name)}</strong> (${b(Ie.role)})`:'<span style="color:#ef4444">⚠️ No employee selected yet</span>'}</div>
                  `}
                </div>
              </div>
            </div>

            <div class="bonding-modal-footer">
              <button class="bonding-btn-secondary" id="btn-cancel-challenge-flow">Cancel</button>
              <button class="bonding-btn-primary" id="btn-submit-challenge-flow" ${(N?!be:!W)?"disabled":""}>
                ${c==="dotsboxes"?`Start ${Y}P Dots & Boxes 🎮`:c==="scribble"?`Start ${Y}P Scribble 🎨`:c==="ludo"?`Start ${Y}P Ludo Match 🎲`:"Send Challenge 🚀"}
              </button>
            </div>
          </div>
        </div>
      `,ke()}function ke(){e.querySelector(".bonding-modal-close").onclick=()=>{e.innerHTML=""},e.querySelector("#btn-cancel-challenge-flow").onclick=()=>{e.innerHTML=""},e.querySelectorAll(".game-pill-btn").forEach(X=>{X.onclick=()=>{c=X.dataset.game,Pe()}}),e.querySelectorAll(".ludo-mode-btn").forEach(X=>{X.onclick=()=>{Y=Number(X.dataset.count),z=z.slice(0,Y-1),Pe()}});const Ie=e.querySelector("#flow-scribble-rounds");Ie&&(Ie.onchange=X=>{ce=Number(X.target.value)||2});const N=e.querySelector("#flow-scribble-time");N&&(N.onchange=X=>{ye=Number(X.target.value)||75});const pe=e.querySelector("#flow-emp-search");pe&&(pe.oninput=X=>{const Z=X.target.value.toLowerCase().trim();e.querySelectorAll(".eligible-emp-item").forEach(fe=>{const Le=fe.textContent.toLowerCase();fe.style.display=Le.includes(Z)?"flex":"none"})}),e.querySelectorAll(".eligible-emp-item").forEach(X=>{X.onclick=()=>{const Z=X.dataset.userId;if(c==="dotsboxes"||c==="ludo"||c==="scribble"){const Le=Y-1;z.includes(Z)?z=z.filter(Ye=>Ye!==Z):z.length<Le?z.push(Z):z[Le-1]=Z}else W=Z;Pe()}});const be=e.querySelector("#btn-submit-challenge-flow");be&&(be.onclick=async()=>{if(c==="scribble"){const X=Y-1;if(z.length<X){$(`Please select ${X} colleague(s) to play Scribble with`,"warning");return}try{be.disabled=!0,be.textContent="Launching Scribble...";const Z=await Ce("/bonding/matches/instant-scribble",{playerCount:Y,targetUserIds:z,rounds:ce,drawTime:ye});e.innerHTML="",$(`Scribble match started (${Y} Players)! 🎨`,"success"),Z&&Z.match&&Z.match._id&&A(Z.match._id);return}catch(Z){$(Z.message||"Failed to launch Scribble","error"),be.disabled=!1,be.textContent=`Start ${Y}P Scribble 🎨`;return}}if(c==="dotsboxes"){const X=Y-1;if(z.length<X){$(`Please select ${X} colleague(s) to play with`,"warning");return}try{be.disabled=!0,be.textContent="Launching Dots & Boxes...";const Z=await Ce("/bonding/matches/instant-dotsboxes",{playerCount:Y,targetUserIds:z});e.innerHTML="",$(`Dots & Boxes match started (${Y} Players)! 🎮`,"success"),Z&&Z._id&&A(Z._id)}catch(Z){$(Z.message||"Failed to start Dots & Boxes match","error"),be.disabled=!1,be.textContent=`Start ${Y}P Dots & Boxes 🎮`}return}if(c==="ludo"){const X=Y-1;if(z.length<X){$(`Please select ${X} colleague(s) to play with`,"warning");return}try{be.disabled=!0,be.textContent="Launching Match...";const Z=await Ce("/bonding/matches/instant-ludo",{playerCount:Y,targetUserIds:z});e.innerHTML="",$(`Ludo match started (${Y} Players)! 🎲`,"success"),Z&&Z._id&&A(Z._id)}catch(Z){$(Z.message||"Failed to start Ludo match","error"),be.disabled=!1,be.textContent=`Start ${Y}P Ludo Match 🎲`}return}if(!W){$("Please select an employee to challenge","warning");return}try{be.disabled=!0,be.textContent="Sending Challenge...",await Ce("/bonding/invitations",{gameType:c,targetUserId:W,matchSettings:{timerMode:D},channelId:null}),$("Game challenge delivered to personal chat! Awaiting acceptance ⚔️","success"),e.innerHTML="",await loadChannels();const X=f.find(Z=>Z.type==="direct"&&Z.members?.some(fe=>(fe.userId||fe._id)?.toString()===W));X?selectChannel(X):p&&await nt(p._id),k==="lounge_games"&&await n()}catch(X){$(X.message||"Could not send challenge","error"),be.disabled=!1,be.textContent="Send Challenge 🚀"}})}Pe()}async function C(o,i){if(!(!o||!i))try{const e=await ca(`/bonding/invitations/${o}/respond`,{action:i});i==="accept"?($("Challenge accepted! Entering match arena ⚔️","success"),e.match&&A(e.match._id)):i==="decline"?($("Challenge declined","info"),r.querySelectorAll(`[data-invite-id="${o}"]`).forEach(s=>{const u=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");u&&u.remove()})):i==="cancel"&&($("Challenge cancelled","info"),r.querySelectorAll(`[data-invite-id="${o}"]`).forEach(s=>{const u=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");u&&u.remove()})),p&&await nt(p._id),k==="lounge_games"&&await n()}catch(e){$(e.message||"Action failed","error")}}async function A(o){if(!o)return;Q=o,ie&&clearInterval(ie),window.__ci360MatchPollInterval&&clearInterval(window.__ci360MatchPollInterval),window.__ci360ScribbleTimerInterval&&clearInterval(window.__ci360ScribbleTimerInterval);const i=r.querySelector("#bonding-modals-root");let e=null,s=null,u=[],h="",c=null,W=!1,Y=!1,z=0;function D(ee){return ee?JSON.stringify({status:ee.status,turn:ee.currentTurnUserId?.toString(),turnColor:ee.turn,movesCount:ee.moves?.length,dice:ee.gameState?.dice,rolled:ee.gameState?.rolled,lastRoll:ee.gameState?.lastRoll,lastRollColor:ee.gameState?.lastRollColor,lastRollBy:ee.gameState?.lastRollBy,lastActionText:ee.gameState?.lastActionText,tokens:ee.gameState?.tokens,board:ee.gameState?.board,grid:ee.gameState?.grid,fen:ee.gameState?.fen,hLines:ee.gameState?.hLines,vLines:ee.gameState?.vLines,boxes:ee.gameState?.boxes,scores:ee.gameState?.scores,version:ee.gameState?.version,phase:ee.gameState?.phase,turnNumber:ee.gameState?.turnNumber,strokesCount:ee.gameState?.strokes?.length,guessesCount:ee.gameState?.guesses?.length,guessedCount:ee.gameState?.guessedUserIds?.length,hintCount:ee.gameState?.hintCount,maskedWord:ee.gameState?.maskedWord,draw:ee.drawOfferedBy?.toString(),rematchOfferedBy:ee.rematchOfferedBy?.toString(),rematchDeclined:!!ee.rematchDeclined}):""}async function ce(){try{return e=await at(`/bonding/matches/${o}`),e}catch(ee){return $(ee.message||"Could not load match","error"),Z(),null}}if(e=await ce(),!e)return;h=D(e);let ye=!1,Pe=!1,ke="#111827",Ie=4,N=null,pe=!1,be=!0,X=!1;function Z(){ie&&clearInterval(ie),window.__ci360MatchPollInterval&&(clearInterval(window.__ci360MatchPollInterval),window.__ci360MatchPollInterval=null),N&&clearInterval(N),window.__ci360ScribbleTimerInterval&&(clearInterval(window.__ci360ScribbleTimerInterval),window.__ci360ScribbleTimerInterval=null),c&&clearTimeout(c),window.__ci360ScribbleMouseUp&&(window.removeEventListener("mouseup",window.__ci360ScribbleMouseUp),window.__ci360ScribbleMouseUp=null),W=!1,Q=null,i.innerHTML="",k==="lounge_games"&&n(!0),p&&nt(p._id,!0)}function fe(ee){const J=ee.gameState||{},U=J.players||ee.players||[],H=(t?._id||t?.id||"").toString(),g=String(J.drawerUserId||"")===H,oe=J.phase||"choosing",he=J.scores||{},Ue=Array.isArray(J.guessedUserIds)?J.guessedUserIds:[],V=Ue.includes(H),Ke=i.querySelector(".scribble-round-pill");Ke&&(Ke.textContent=`Turn ${J.turnNumber||1}/${J.totalTurns||U.length*(J.rounds||2)} · ${J.rounds||2}R`);const Te=i.querySelector("#scribble-timer-display");if(Te){const K=oe==="drawing"&&J.roundEndsAt?Math.max(0,Math.ceil((J.roundEndsAt-Date.now())/1e3)):0;Te.textContent=oe==="drawing"?`⏱️ ${K}s`:oe==="choosing"?`🤔 Choosing (${J.drawTime||75}s)`:"🏁 Done",Te.classList.toggle("is-urgent",oe==="drawing"&&K<=10),Te.classList.toggle("is-warn",oe==="drawing"&&K>10&&K<=20)}const se=i.querySelector("#scribble-canvas");if(se&&typeof se._drawStrokes=="function"){const K=J.strokes||[],ue=K.length===0||se._lastTurnNumber!==void 0&&se._lastTurnNumber!==J.turnNumber;se._lastTurnNumber=J.turnNumber,se._drawStrokes(K,null,!ue)}const we=i.querySelector(".scribble-canvas-box");if(we){let K=we.querySelector(".scribble-overlay");if(oe==="choosing"&&ee.status==="active"){const ue=g?`drawer_${J.turnNumber}`:`guesser_${J.turnNumber}`;(!K||K.dataset.mode!==ue)&&(K||(K=document.createElement("div"),K.className="scribble-overlay",we.appendChild(K)),K.dataset.mode=ue,K.innerHTML=g?`
              <div class="scribble-choice-card">
                <h4>🎨 Pick a word to draw</h4>
                <div class="scribble-choice-btns">
                  ${(J.wordChoices||[]).map(Ee=>`<button type="button" class="scribble-word-choice-btn" data-word="${b(Ee)}">${b(Ee)}</button>`).join("")}
                </div>
              </div>
            `:`
              <div class="scribble-choice-card">
                <h4>⏳ ${b(J.drawerName||"Drawer")} is choosing a word...</h4>
                <p style="margin:6px 0 0;font-size:12.5px;opacity:0.8;">Get ready to guess in the chat!</p>
              </div>
            `,K.querySelectorAll(".scribble-word-choice-btn").forEach(Ee=>{Ee.onclick=async()=>{try{Ee.disabled=!0;const Ne=await Ce(`/bonding/matches/${o}/move`,{action:"choose_word",word:Ee.dataset.word});e=Ne,h=D(Ne),pe=!1,fe(Ne),typeof Le=="function"&&Le()}catch(Ne){$(Ne.message||"Failed to choose word","error"),Ee.disabled=!1}}}))}else K&&K.remove()}const _e=i.querySelector(".scribble-canvas-col");if(_e){const K=g&&oe==="drawing"&&ee.status==="active"?`tools_${J.turnNumber}`:`note_${J.turnNumber}_${oe}`;if(_e.dataset.footerKey!==K){_e.dataset.footerKey=K;const ue=_e.querySelector(".scribble-tools-bar"),Ee=_e.querySelector(".scribble-status-note");ue&&ue.remove(),Ee&&Ee.remove();const Ne=["#111827","#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#ec4899","#92400e","#ffffff"];if(g&&oe==="drawing"&&ee.status==="active"){const We=document.createElement("div");We.className="scribble-tools-bar",We.innerHTML=`
              <div class="scribble-color-row">
                ${Ne.map(je=>`<button type="button" class="scribble-color-btn ${ke===je?"active":""}" data-color="${je}" style="background:${je};${je==="#ffffff"?"border:1px solid #94a3b8;":""}" title="${je==="#ffffff"?"Eraser":je}"></button>`).join("")}
              </div>
              <div class="scribble-action-row">
                <button type="button" class="scribble-tool-btn ${Ie===3?"active":""}" data-size="3">S</button>
                <button type="button" class="scribble-tool-btn ${Ie===6?"active":""}" data-size="6">M</button>
                <button type="button" class="scribble-tool-btn ${Ie===12?"active":""}" data-size="12">L</button>
                <button type="button" class="scribble-tool-btn" id="btn-scribble-hint" title="Reveal 1 letter hint to guessers">💡 Hint</button>
                <button type="button" class="scribble-tool-btn" id="btn-scribble-undo">↩️ Undo</button>
                <button type="button" class="scribble-tool-btn" id="btn-scribble-clear">🗑️ Clear</button>
                <button type="button" class="scribble-tool-btn" id="btn-scribble-skip">⏭️ Skip</button>
              </div>
            `,_e.appendChild(We),typeof Le=="function"&&Le()}else{const We=document.createElement("div");We.className="scribble-status-note",We.textContent=J.lastActionText||"Draw & guess live!",_e.appendChild(We),typeof Le=="function"&&Le()}}}const Ve=i.querySelector(".scribble-word-pill");Ve&&(Ve.innerHTML=g?J.secretWord?`Draw: <strong style="color:#60a5fa;letter-spacing:1px;">${b(J.secretWord.toUpperCase())}</strong>${J.wordHint?` <span class="scribble-cat-tag">💡 ${b(J.wordHint)}</span>`:""}`:"Choose a word":V&&J.secretWord?`Guessed: <strong style="color:#10b981;letter-spacing:1px;">${b(J.secretWord.toUpperCase())}</strong>`:J.maskedWord?`<span style="letter-spacing:4px;font-weight:800;font-family:monospace;font-size:16px;">${b(J.maskedWord)}</span> <small style="opacity:0.75;">(${J.wordLength||0})</small>${J.wordHint?` <span class="scribble-cat-tag">💡 ${b(J.wordHint)}</span>`:""}`:"Waiting for drawer...");const qe=i.querySelector(".scribble-players-strip");qe&&(qe.innerHTML=U.map(K=>{const ue=String(K.userId||""),Ee=ue===String(J.drawerUserId||""),Ne=Ue.includes(ue),We=Number(he[ue]||0);return`
            <div class="scribble-player-chip ${Ee?"is-drawing":""} ${Ne?"is-guessed":""}">
              <span class="scribble-p-name">${Ee?"✏️ ":Ne?"✅ ":""}${b(K.name)}</span>
              <span class="scribble-p-score">${We} pts</span>
            </div>
          `}).join(""));const P=i.querySelector("#scribble-chat-feed");if(P){const K=J.guesses||[];P.innerHTML=K.length===0?'<div class="scribble-chat-empty">Type your guess below when drawing starts!</div>':K.map(ue=>`
            <div class="scribble-guess-msg ${ue.isCorrect?"is-correct":""}">
              <strong>${b(ue.name)}:</strong> ${b(ue.text)}
            </div>
          `).join(""),P.scrollTop=P.scrollHeight}const Me=i.querySelector("#scribble-guess-input"),Re=i.querySelector('#scribble-guess-form button[type="submit"]');if(Me){const K=g||V||oe!=="drawing"||ee.status!=="active";Me.disabled=K,Me.placeholder=g?"You are drawing...":V?"You guessed it! ✅":oe!=="drawing"?"Wait for word...":"Type your guess...",Re&&(Re.disabled=K)}const Je=i.querySelector(".scribble-status-note");Je&&J.lastActionText&&(Je.textContent=J.lastActionText)}let Le=null;const Ye=e.gameType==="scribble"?400:800;ie=setInterval(async()=>{if(!Q||Q!==o){clearInterval(ie);return}if(!(Y&&Date.now()-z<2500)&&!(ye||Pe))try{const ee=await at(`/bonding/matches/${o}`);if(!ee||ee.gameType==="scribble"&&(ee.gameState?.version||0)<=(e.gameState?.version||0)&&ee.status===e.status)return;const J=D(ee);if(J!==h){const U=e?.status;if(h=J,e=ee,ee.rematchDeclined){$("Rematch was declined","info"),Z();return}ee.gameType==="scribble"&&!X&&i.querySelector("#scribble-canvas")&&ee.status==="active"&&U==="active"?fe(ee):Ae()}}catch{}},Ye),window.__ci360MatchPollInterval=ie;function Ae(){if(!e)return;const ee=t?._id||t?.id,J=ee&&e.player1?.userId?.toString()===ee.toString(),U=J?e.player1:e.player2||e.player1,H=J&&e.player2||e.player1,g=ee&&e.currentTurnUserId&&e.currentTurnUserId.toString()===ee.toString(),oe=e.status!=="active",he=i.querySelector("#scribble-guess-input"),Ue=he?he.value:"",V=he&&document.activeElement===he;let Ke=[];e.gameState?.players&&Array.isArray(e.gameState.players)&&e.gameState.players.length>0?Ke=e.gameState.players:Ke=[e.player1,e.player2].filter(Boolean);const Te=[{emoji:"🐻",name:"Gentle Bear"},{emoji:"🦌",name:"Clever Deer"},{emoji:"🦊",name:"Swift Fox"},{emoji:"🦁",name:"Mighty Lion"}];if(X){i.innerHTML=`
          <div class="arena-minimized-dock">
            <button type="button" class="arena-restore-pill" id="btn-restore-arena" title="Click to restore game">
              <span class="arena-min-pulse"></span>
              <span>${e.gameType==="scribble"?"🎨":e.gameType==="dotsboxes"?"🎮":e.gameType==="ludo"?"🎲":"❌"}</span>
              <strong>${b(e.gameTitle)}</strong>
              <span class="arena-min-sub">Click to Resume</span>
            </button>
            <button type="button" class="arena-min-close" id="btn-close-arena" title="Exit Match">&times;</button>
          </div>
        `;const se=i.querySelector("#btn-restore-arena");se&&(se.onclick=()=>{X=!1,Ae()});const we=i.querySelector("#btn-close-arena");we&&(we.onclick=Z);return}if(i.innerHTML=`
        <div class="bonding-modal-backdrop ${be?"is-fullscreen-backdrop":""}">
          <div class="bonding-modal-card game-arena-modal arena-split-layout ${be?"is-fullscreen":""}">
            <!-- Top-Right Window Controls: Minimize, Fullscreen Toggle, Close -->
            <div class="arena-window-controls">
              <button type="button" class="arena-win-btn" id="btn-minimize-arena" title="Minimize Game">—</button>
              <button type="button" class="arena-win-btn" id="btn-toggle-fullscreen-arena" title="${be?"Windowed Mode":"Full Screen"}">${be?"🗗":"⛶"}</button>
              <button type="button" class="arena-win-btn is-close" id="btn-close-arena" title="Exit Match">&times;</button>
            </div>

            <!-- Left Sidebar Panel with Players & Controls -->
            <aside class="arena-sidebar-panel">
              <div class="arena-sidebar-players">
                ${Ke.map((se,we)=>{const _e=Te[we]||{emoji:"🎮",name:"Challenger"},Ve=se.userId&&ee&&se.userId.toString()===ee.toString();let qe=!1,P="✕";if(e.gameType==="tictactoe"){const K=se.assignedRole||(we===0?"X":"O");qe=(e.turn===K||e.currentTurnUserId&&se.userId&&e.currentTurnUserId.toString()===se.userId.toString())&&!oe,P=K==="O"?"◯":"✕"}else if(e.gameType==="dotsboxes"){const K=e.turn||e.gameState?.turnColor;qe=(se.color&&se.color===K||e.gameState?.turnIndex!==void 0&&e.gameState.turnIndex===we||e.currentTurnUserId&&se.userId&&e.currentTurnUserId.toString()===se.userId.toString())&&!oe,P="⏹"}else if(e.gameType==="ludo"){const K=e.turn||e.gameState?.turnColor;qe=(se.color&&se.color===K||e.currentTurnUserId&&se.userId&&e.currentTurnUserId.toString()===se.userId.toString())&&!oe,P="🎲"}else{const K=se.assignedRole||(we===0?"white":"black");qe=(e.turn===K||e.currentTurnUserId&&se.userId&&e.currentTurnUserId.toString()===se.userId.toString())&&!oe,P="♟"}let Me="";e.gameType==="dotsboxes"&&e.gameState?.scores?Me=` · ${e.gameState.scores[se.color]||0} pts`:e.gameType==="ludo"&&e.gameState?.tokens&&(Me=` · ${(e.gameState.tokens[se.color]||[]).filter(Ee=>Ee.step>=57).length}/4 Home`);const Re=se.name?se.name:_e.name,Je=Ve?"You":"Opponent";return`
                    <div class="game-sidebar-player-row ${qe?"active-turn":""}">
                      <div class="turn-indicator-slot">
                        ${qe?`
                          <div class="turn-pointer-pill">
                            <span class="pill-sym">${P}</span>
                            <span class="pill-txt">Turn</span>
                          </div>
                        `:""}
                      </div>
                      <div class="game-player-avatar-circle p-color-${we}">
                        <span class="avatar-emoji">${_e.emoji}</span>
                      </div>
                      <div class="game-player-meta">
                        <div class="game-player-name" title="${b(Re)}">${b(Re)}</div>
                        <div class="game-player-role">${Je}${Me}</div>
                      </div>
                    </div>
                  `}).join("")}
              </div>

              <!-- Sidebar Bottom Footer -->
              <div class="arena-sidebar-footer">
                <div class="game-code-display">Game code: <strong>${(e._id||"7370").slice(-4).toUpperCase()}</strong></div>
                <div class="arena-sidebar-divider"></div>
                <div class="arena-sidebar-actions">
                  ${oe?`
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
              ${e.drawOfferedBy&&e.drawOfferedBy.toString()!==ee?.toString()&&!oe?`
                <div class="arena-draw-offer-banner">
                  <span>🤝 ${b(H?.name||"Opponent")} has offered a draw. Accept?</span>
                  <div style="display:flex;gap:8px;">
                    <button class="btn-accept-draw" id="btn-confirm-accept-draw">Accept Draw</button>
                    <button class="btn-decline-draw" id="btn-confirm-decline-draw">Decline</button>
                  </div>
                </div>
              `:""}

              <!-- Main Playing Board -->
              <div class="arena-board-wrap">
                ${e.gameType==="dotsboxes"?Lt(J):""}
                ${e.gameType==="scribble"?Ze():""}
                ${e.gameType==="chess"?Et(J):""}
                ${e.gameType==="tictactoe"?ut():""}
                ${e.gameType==="ludo"?Tt(J):""}
              </div>

              <!-- Match Result Banner (When finished) -->
              ${oe?`
                <div class="arena-game-over-banner">
                  <div class="game-over-icon">${e.winnerId&&e.winnerId.toString()===ee?.toString()?"🏆":e.status==="draw"?"🤝":"🎖️"}</div>
                  <div class="game-over-text">
                    <h4>${e.winnerId&&e.winnerId.toString()===ee?.toString()?"VICTORY!":e.status==="draw"?"STALEMATE / DRAW":`${b(e.winnerName)} Wins!`}</h4>
                    <p>Reason: ${b(e.winningReason||"Match concluded")}</p>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    ${e.rematchOfferedBy&&e.rematchOfferedBy.toString()===ee?.toString()?`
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
      `,Ft(g,J,U),e.gameType==="scribble"){const se=i.querySelector("#scribble-guess-input");if(se&&Ue&&(se.value=Ue),se&&V){se.focus();const we=se.value.length;typeof se.setSelectionRange=="function"&&se.setSelectionRange(we,we)}}}function Lt(ee,J,U){const H=e.gameState||{},g=H.rows||4,oe=H.cols||4,he=H.players||[{...e.player1,color:"red",assignedRole:"red"},{...e.player2,color:"blue",assignedRole:"blue"}],Ue=H.activeColors||["red","blue"],V=e.turn||H.turnColor||"red",Ke=t?._id||t?.id,se=(he.find(ue=>ue.userId&&ue.userId.toString()===Ke?.toString())||he[0])?.color||(ee?"red":"blue"),we=se===V&&e.status==="active",_e=H.scores||{red:0,blue:0,green:0,amber:0},Ve=H.hLines||Array(g+1).fill(null).map(()=>Array(oe).fill(null)),qe=H.vLines||Array(g).fill(null).map(()=>Array(oe+1).fill(null)),P=H.boxes||Array(g).fill(null).map(()=>Array(oe).fill(null)),Me={red:{name:"Red",hex:"#ef4444",light:"rgba(239,68,68,0.18)",border:"#f87171"},blue:{name:"Blue",hex:"#3b82f6",light:"rgba(59,130,246,0.18)",border:"#60a5fa"},green:{name:"Green",hex:"#10b981",light:"rgba(16,185,129,0.18)",border:"#34d399"},amber:{name:"Amber",hex:"#f59e0b",light:"rgba(245,158,11,0.18)",border:"#fbbf24"}},Re=he.find(ue=>ue.color===V),Je=Re?b(Re.name):V.toUpperCase();let K=[];for(let ue=0;ue<=g*2;ue++)for(let Ee=0;Ee<=oe*2;Ee++){const Ne=ue%2===0,We=Ee%2===0;if(Ne&&We)K.push(`
              <div class="dots-cell dot-intersection" data-r="${ue/2}" data-c="${Ee/2}">
                <span class="dots-dot"></span>
              </div>
            `);else if(Ne&&!We){const je=ue/2,ot=Math.floor(Ee/2),et=Ve[je]&&Ve[je][ot],ne=!!et,ge=et?.color||"",$e=we&&!ne&&e.status==="active";K.push(`
              <div 
                class="dots-cell dots-line h-line ${ne?"drawn color-"+ge:""} ${$e?"clickable my-color-"+se:""}"
                data-type="h" 
                data-r="${je}" 
                data-c="${ot}"
                role="button"
                tabindex="${$e?"0":"-1"}"
                title="${ne?`Drawn by ${b(et.player||ge)}`:$e?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else if(!Ne&&We){const je=Math.floor(ue/2),ot=Ee/2,et=qe[je]&&qe[je][ot],ne=!!et,ge=et?.color||"",$e=we&&!ne&&e.status==="active";K.push(`
              <div 
                class="dots-cell dots-line v-line ${ne?"drawn color-"+ge:""} ${$e?"clickable my-color-"+se:""}"
                data-type="v" 
                data-r="${je}" 
                data-c="${ot}"
                role="button"
                tabindex="${$e?"0":"-1"}"
                title="${ne?`Drawn by ${b(et.player||ge)}`:$e?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else{const je=Math.floor(ue/2),ot=Math.floor(Ee/2),et=P[je]&&P[je][ot],ne=!!et,ge=et?.owner||"",$e=et?.ownerName?et.ownerName.charAt(0).toUpperCase():ge.charAt(0).toUpperCase();K.push(`
              <div class="dots-cell dots-box ${ne?"claimed color-"+ge:""}" data-br="${je}" data-bc="${ot}">
                ${ne?`
                  <div class="dots-box-claim-badge">
                    <span class="box-owner-initial">${$e}</span>
                    <span class="box-score-tag">+1</span>
                  </div>
                `:""}
              </div>
            `)}}return`
        <div class="dotsboxes-arena-layout">
          <!-- Scoreboard Header for up to 4 Players -->
          <div class="dotsboxes-scoreboard">
            ${Ue.map(ue=>{const Ee=he.find(ot=>ot.color===ue)||{name:Me[ue].name},Ne=V===ue&&e.status==="active",We=Ee.userId&&Ee.userId.toString()===Ke?.toString(),je=_e[ue]||0;return`
                <div class="dots-player-card ${ue} ${Ne?"is-turn-active":""}">
                  <div class="dots-player-header">
                    <span class="dots-player-dot" style="background:${Me[ue].hex}"></span>
                    <span class="dots-player-name">${b(Ee.name)} ${We?"(You)":""}</span>
                    ${Ne?'<span class="dots-turn-pill">TURN</span>':""}
                  </div>
                  <div class="dots-player-score">
                    <span class="score-val" style="color:${Me[ue].hex}">${je}</span>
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
            <div class="dots-guidance ${we?"highlight":""}">
              ${we?`👉 It is your turn (<strong>${Me[se].name}</strong>)! Click any open line between two dots to draw.`:`⏳ Waiting for <strong>${Je}</strong> (<strong>${Me[V]?.name||V}</strong>) to draw a line...`}
            </div>
            <div class="dots-caption">
              ${b(H.lastActionText||"Connect 4 sides to claim a box and earn a bonus turn!")}
            </div>
          </div>
        </div>
      `}function Et(ee){const J=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",U=new za(J),H=ee?e.player1.assignedRole==="white":e.player2.assignedRole==="white",g={p:"♟",r:"♜",n:"♞",b:"♝",q:"♛",k:"♚",P:"♙",R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔"},oe=H?["a","b","c","d","e","f","g","h"]:["h","g","f","e","d","c","b","a"],he=H?[8,7,6,5,4,3,2,1]:[1,2,3,4,5,6,7,8];let Ue='<div class="chess-board-grid">';for(const Te of he)for(const se of oe){const we=`${se}${Te}`,_e=U.get(we),Ve=(se.charCodeAt(0)-97+Te)%2!==0,qe=s===we,P=u.includes(we),Me=_e?_e.color==="w"?g[_e.type.toUpperCase()]:g[_e.type]:"";Ue+=`
            <div class="chess-sq ${Ve?"light":"dark"} ${qe?"selected":""} ${P?"legal-dot":""}" data-square="${we}">
              ${Me?`<span class="chess-piece ${_e.color==="w"?"white-piece":"black-piece"}">${Me}</span>`:""}
            </div>
          `}Ue+="</div>";const Ke=(e.moves||[]).map(Te=>`
        <span class="chess-move-token">${Te.moveNum}. ${Te.moveData?.san||""}</span>
      `).join(" ");return`
        <div class="chess-arena-layout">
          ${Ue}
          <div class="chess-sidebar-notation">
            <div class="notation-head">Move Notation</div>
            <div class="notation-feed">${Ke||'<span class="muted">No moves yet</span>'}</div>
          </div>
        </div>
      `}function ut(){const ee=e.gameState?.board||Array(9).fill(null),J=e.winningCells||[];return`
        <div class="ttt-modern-court">
          <div class="ttt-modern-grid">
            ${ee.map((U,H)=>{const g=J.includes(H);let oe="";return U==="X"?oe=`
                  <svg class="ttt-svg-symbol x" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <line x1="15" y1="15" x2="43" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                    <line x1="43" y1="15" x2="15" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                  </svg>
                `:U==="O"&&(oe=`
                  <svg class="ttt-svg-symbol o" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <circle cx="29" cy="29" r="16" stroke="#FF2A5F" stroke-width="8" fill="none"/>
                  </svg>
                `),`
                <div class="ttt-cell ttt-modern-tile ${U?"filled":"empty"} ${g?"win-cell":""}" data-cell-idx="${H}">
                  ${oe}
                </div>
              `}).join("")}
          </div>
        </div>
      `}function Tt(ee,J,U){const H=e.gameState||{},g=H.activeColors||["red","green"],oe=H.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],he=H.tokens||{},Ue=G=>{const me=he[G]||(G==="red"?H.p1Tokens:G==="green"?H.p2Tokens:[])||[];return Array.from({length:4},(Ge,St)=>me[St]||{id:St,step:-1})},V=Ue("red"),Ke=Ue("green"),Te=Ue("yellow"),se=Ue("blue"),we=t?._id||t?.id,Ve=(oe.find(G=>G.userId&&G.userId.toString()===we?.toString())||oe[0])?.color||(ee?"red":"green"),qe=H.turnColor||e.turn||"red",P=Ve===qe&&e.status==="active",Me=!!H.rolled,Re=H.dice,Je=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]],K=[[7,1],[7,2],[7,3],[7,4],[7,5]],ue=[[1,7],[2,7],[3,7],[4,7],[5,7]],Ee=[[7,13],[7,12],[7,11],[7,10],[7,9]],Ne=[[13,7],[12,7],[11,7],[10,7],[9,7]],We=[0,8,13,21,26,34,39,47];function je(G,me){return me<0?null:me>=56?G==="red"?[7,6]:G==="green"?[6,7]:G==="yellow"?[7,8]:[8,7]:G==="red"?me<=50?Je[me]:K[me-51]:G==="green"?me<=50?Je[(13+me)%52]:ue[me-51]:G==="yellow"?me<=50?Je[(26+me)%52]:Ee[me-51]:me<=50?Je[(39+me)%52]:Ne[me-51]}function ot(G,me){return G!==Ve||!P||!Me||!Re||e.status!=="active"?!1:me.step===-1?Re===6:me.step>=0&&me.step+Re<=56}const et={},ne=(G,me)=>{me.forEach(Ge=>{if(Ge.step>=0&&Ge.step<56){const St=je(G,Ge.step);if(St){const qt=St[0]+","+St[1];(et[qt]=et[qt]||[]).push({color:G,id:Ge.id,step:Ge.step,movable:ot(G,Ge)})}}})};g.includes("red")&&ne("red",V),g.includes("green")&&ne("green",Ke),g.includes("yellow")&&ne("yellow",Te),g.includes("blue")&&ne("blue",se);const ge={};Je.forEach(([G,me],Ge)=>{ge[G+","+me]=Ge});const $e={};K.forEach(([G,me],Ge)=>{$e[G+","+me]=Ge+1});const xe={};ue.forEach(([G,me],Ge)=>{xe[G+","+me]=Ge+1});const He={};Ee.forEach(([G,me],Ge)=>{He[G+","+me]=Ge+1});const ze={};Ne.forEach(([G,me],Ge)=>{ze[G+","+me]=Ge+1});const rt=[];for(let G=0;G<15;G++)for(let me=0;me<15;me++){if(G<6&&me<6||G<6&&me>8||G>8&&me<6||G>8&&me>8||G>=6&&G<=8&&me>=6&&me<=8)continue;const Ge=G+","+me,St=ge[Ge],qt=St!==void 0&&We.includes(St),Zt=G===6&&me===1,Jt=G===1&&me===8,vt=G===8&&me===13,ra=G===13&&me===6,qa=$e[Ge],ja=xe[Ge],Ba=He[Ge],Ra=ze[Ge];let Pt="ludo-cell";Zt?Pt+=" cell-red-start":Jt?Pt+=" cell-green-start":vt?Pt+=" cell-yellow-start":ra?Pt+=" cell-blue-start":qa?Pt+=" cell-red-stretch":ja?Pt+=" cell-green-stretch":Ba?Pt+=" cell-yellow-stretch":Ra?Pt+=" cell-blue-stretch":qt&&(Pt+=" cell-safe-star");const Na=et[Ge]||[];rt.push(`
            <div class="${Pt}" style="grid-row:${G+1};grid-column:${me+1}" data-pos="${Ge}">
              ${qt?'<span class="cell-star-glyph">⭐</span>':""}
              ${Zt||Jt||vt||ra?'<span class="cell-arrow-glyph">➔</span>':""}
              ${Na.map(Ut=>`
                <div class="ludo-token token-${Ut.color} ${Ut.movable?"movable":""}" data-token-id="${Ut.id}" data-color="${Ut.color}" title="${Ut.color.toUpperCase()} Pawn ${Ut.id+1}">
                  <span>${Ut.id+1}</span>
                </div>
              `).join("")}
            </div>
          `)}function it(G,me=!1){if(me||!G)return`
            <div class="ludo-direct-number-box num-prompt" role="img" aria-label="Dice ready">
              <span class="ludo-direct-num prompt-icon" style="font-size:30px;line-height:1;">🎲</span>
            </div>
          `;const Ge=Math.max(1,Math.min(6,Number(G)||1));return`
          <div class="ludo-direct-number-box num-${Ge}" role="img" aria-label="Number ${Ge}">
            <span class="ludo-direct-num">${Ge}</span>
          </div>
        `}function S(G,me,Ge,St,qt){const Zt=`${G}-yard`;if(!Ge)return`
            <div class="ludo-yard ${Zt}">
              <div class="yard-box decorative">
                <div class="yard-title">${me} (Inactive)</div>
              </div>
            </div>
          `;const Jt=qt.filter(vt=>vt.step===56).length;return`
          <div class="ludo-yard ${Zt} ${qe===G?"yard-active-turn":""}">
            <div class="yard-box">
              <div class="yard-title">
                <span>${me}</span>
                ${Jt>0?`<span class="yard-home-badge" title="${Jt} of 4 pawns reached Home!">👑 ${Jt}/4 Home</span>`:""}
                ${St?`<small class="yard-player-lbl">${b(St.name)}${St.isBot?" 🤖":""}</small>`:""}
              </div>
              <div class="yard-slots">
                ${qt.map((vt,ra)=>`
                  <div class="yard-token-slot ${vt.step===56?"slot-home":""}">
                    ${vt.step===-1?`
                      <div class="ludo-token token-${G} ${ot(G,vt)?"movable":""}" data-token-id="${vt.id}" data-color="${G}" title="${G.toUpperCase()} Pawn ${vt.id+1}">
                        <span>${vt.id+1}</span>
                      </div>
                    `:vt.step===56?`
                      <div class="ludo-token token-reached-home token-${G}" title="${G.toUpperCase()} Pawn ${vt.id+1} Reached Home! 👑">
                        <span class="home-crown-mini">👑</span>
                        <span>${vt.id+1}</span>
                      </div>
                    `:`<span class="slot-empty">${ra+1}</span>`}
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `}const F=oe.find(G=>G.color==="red"),E=oe.find(G=>G.color==="green"),te=oe.find(G=>G.color==="yellow"),le=oe.find(G=>G.color==="blue"),Fe=oe.find(G=>G.color===qe)||(qe==="red"?F:E),dt=Fe?b(Fe.name):qe.toUpperCase(),Vt={red:"🔴",green:"🟢",yellow:"🟡",blue:"🔵"}[qe]||"🔴",Mt=!!(Me&&(Re||H.lastRoll&&H.lastRollColor===qe)),Yt=Re||(Mt?H.lastRoll:null),oa=P&&!Mt&&e.status==="active",Ca=Ue(Ve).filter(G=>ot(Ve,G));return`
        <div class="ludo-arena-layout">
          <div class="ludo-board-grid">
            <!-- 1. Red Base Yard (Top-Left 6x6) -->
            ${S("red","🔴 Red Base",g.includes("red"),F,V)}

            <!-- 2. Green Base Yard (Top-Right 6x6) -->
            ${S("green","🟢 Green Base",g.includes("green"),E,Ke)}

            <!-- 3. Blue Base Yard (Bottom-Left 6x6) -->
            ${S("blue","🔵 Blue Base",g.includes("blue"),le,se)}

            <!-- 4. Yellow Base Yard (Bottom-Right 6x6) -->
            ${S("yellow","🟡 Yellow Base",g.includes("yellow"),te,Te)}

            <!-- 5. Center Home Victory Zone (3x3) with celebratory crowned pawns -->
            <div class="ludo-center-home">
              <div class="home-triangle red-tri">
                ${V.filter(G=>G.step===56).map(G=>`<div class="home-tri-pawn red" title="Red Pawn ${G.id+1} Home! 👑">👑${G.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle green-tri">
                ${Ke.filter(G=>G.step===56).map(G=>`<div class="home-tri-pawn green" title="Green Pawn ${G.id+1} Home! 👑">👑${G.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle yellow-tri">
                ${Te.filter(G=>G.step===56).map(G=>`<div class="home-tri-pawn yellow" title="Yellow Pawn ${G.id+1} Home! 👑">👑${G.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle blue-tri">
                ${se.filter(G=>G.step===56).map(G=>`<div class="home-tri-pawn blue" title="Blue Pawn ${G.id+1} Home! 👑">👑${G.id+1}</div>`).join("")}
              </div>
              <div class="home-center-core">
                <span class="home-crown">🏆</span>
                <div class="home-finished-tokens">
                  ${[...V.filter(G=>G.step===56).map(G=>({col:"red",id:G.id})),...Ke.filter(G=>G.step===56).map(G=>({col:"green",id:G.id})),...Te.filter(G=>G.step===56).map(G=>({col:"yellow",id:G.id})),...se.filter(G=>G.step===56).map(G=>({col:"blue",id:G.id}))].map(G=>`
                    <div class="tok-home-champion ${G.col}" title="${G.col.toUpperCase()} Pawn ${G.id+1} Reached Home! 👑">
                      <span class="champ-crown">👑</span>
                      <span class="champ-num">${G.id+1}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            </div>

            <!-- 6. All Track Cells -->
            ${rt.join("")}
          </div>

          <!-- Ludo Action & Interactive Dice Console -->
          <div class="ludo-interactive-console">
            <div class="ludo-dice-interactive-box">
              <div 
                class="ludo-3d-dice ${oa?"clickable":""} ${Mt?"just-rolled":""} border-${qe}"
                id="btn-interactive-ludo-dice"
                role="button"
                tabindex="${oa?"0":"-1"}"
                title="${oa?"Tap dice to roll!":P?"Choose a pawn to move":Mt?`${dt} rolled ${Yt}`:`Waiting for ${dt} to roll`}"
                style="${oa?"cursor:pointer;touch-action:manipulation;":""}"
              >
                ${it(Yt,!Mt)}
              </div>
            </div>

            <div class="ludo-console-status-pane">
              <div class="ludo-turn-indicator-bar">
                <span class="ludo-turn-dot ${qe}"></span>
                <span class="ludo-turn-player-tag">
                  <strong>${dt}</strong> (${qe.toUpperCase()})
                </span>
                ${P?'<span class="badge green" style="font-size:10px;padding:2px 6px;">YOUR TURN</span>':`<span class="badge blue" style="font-size:10px;padding:2px 6px;">OPPONENT'S TURN</span>`}
              </div>

              <div class="ludo-guidance-message ${P&&Mt?"highlight":""}">
                ${P&&!Mt&&e.status==="active"?"👉 It is your turn! <strong>Click the dice</strong> to roll!":P&&Mt&&e.status==="active"?Ca.length>0?Ca.length===1?`🎲 Rolled <strong>${Yt}</strong>! Auto-advancing single pawn...`:`🎲 Rolled <strong>${Yt}</strong>! Tap your <strong>glowing pawn</strong> to move!`:`🎲 Rolled <strong>${Yt}</strong>. No legal moves possible — turn passing...`:e.status==="active"?Mt?`🎲 ${Vt} <strong>${dt}</strong> rolled <strong>${Yt}</strong>!`:`⏳ Waiting for <strong>${dt}</strong> to roll the dice...`:"🏁 Match Concluded"}
              </div>

              <div class="ludo-last-action-caption">
                ${b(H.lastActionText||"Match live!")}
              </div>
            </div>
          </div>
        </div>
      `}function Ze(ee){const J=e.gameState||{},U=J.players||e.players||[],H=(t?._id||t?.id||"").toString(),g=String(J.drawerUserId||"")===H,oe=J.phase||"choosing",he=J.scores||{},Ue=Array.isArray(J.guessedUserIds)?J.guessedUserIds:[],V=Ue.includes(H),Ke=oe==="drawing"&&J.roundEndsAt?Math.max(0,Math.ceil((J.roundEndsAt-Date.now())/1e3)):0,Te=["#111827","#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#ec4899","#92400e","#ffffff"],se=g?J.secretWord?`Draw: <strong style="color:#60a5fa;letter-spacing:1px;">${b(J.secretWord.toUpperCase())}</strong>${J.wordHint?` <span class="scribble-cat-tag">💡 ${b(J.wordHint)}</span>`:""}`:"Choose a word":V&&J.secretWord?`Guessed: <strong style="color:#10b981;letter-spacing:1px;">${b(J.secretWord.toUpperCase())}</strong>`:J.maskedWord?`<span style="letter-spacing:4px;font-weight:800;font-family:monospace;font-size:16px;">${b(J.maskedWord)}</span> <small style="opacity:0.75;">(${J.wordLength||0})</small>${J.wordHint?` <span class="scribble-cat-tag">💡 ${b(J.wordHint)}</span>`:""}`:"Waiting for drawer...";return`
        <div class="scribble-arena-wrap">
          <div class="scribble-top-bar">
            <div class="scribble-round-pill">Turn ${J.turnNumber||1}/${J.totalTurns||U.length*(J.rounds||2)} · ${J.rounds||2}R</div>
            <div class="scribble-word-pill">${se}</div>
            <div class="scribble-timer-pill ${oe==="drawing"&&Ke<=10?"is-urgent":oe==="drawing"&&Ke<=20?"is-warn":""}" id="scribble-timer-display">${oe==="drawing"?`⏱️ ${Ke}s`:oe==="choosing"?`🤔 Choosing (${J.drawTime||75}s)`:"🏁 Done"}</div>
          </div>

          <div class="scribble-players-strip">
            ${U.map(we=>{const _e=String(we.userId||""),Ve=_e===String(J.drawerUserId||""),qe=Ue.includes(_e),P=Number(he[_e]||0);return`
                <div class="scribble-player-chip ${Ve?"is-drawing":""} ${qe?"is-guessed":""}">
                  <span class="scribble-p-name">${Ve?"✏️ ":qe?"✅ ":""}${b(we.name)}</span>
                  <span class="scribble-p-score">${P} pts</span>
                </div>
              `}).join("")}
          </div>

          <div class="scribble-main-grid">
            <div class="scribble-canvas-col">
              <div class="scribble-canvas-box">
                <canvas id="scribble-canvas" width="800" height="500"></canvas>
                ${oe==="choosing"&&e.status==="active"?`
                  <div class="scribble-overlay">
                    ${g?`
                      <div class="scribble-choice-card">
                        <h4>🎨 Pick a word to draw</h4>
                        <div class="scribble-choice-btns">
                          ${(J.wordChoices||[]).map(we=>`
                            <button type="button" class="scribble-word-choice-btn" data-word="${b(we)}">${b(we)}</button>
                          `).join("")}
                        </div>
                      </div>
                    `:`
                      <div class="scribble-choice-card">
                        <h4>⏳ ${b(J.drawerName||"Drawer")} is choosing a word...</h4>
                        <p style="margin:6px 0 0;font-size:12.5px;opacity:0.8;">Get ready to guess in the chat!</p>
                      </div>
                    `}
                  </div>
                `:""}
              </div>

              ${g&&oe==="drawing"&&e.status==="active"?`
                <div class="scribble-tools-bar">
                  <div class="scribble-color-row">
                    ${Te.map(we=>`
                      <button type="button" class="scribble-color-btn ${ke===we?"active":""}" data-color="${we}" style="background:${we};${we==="#ffffff"?"border:1px solid #94a3b8;":""}" title="${we==="#ffffff"?"Eraser":we}"></button>
                    `).join("")}
                  </div>
                  <div class="scribble-action-row">
                    <button type="button" class="scribble-tool-btn ${Ie===3?"active":""}" data-size="3">S</button>
                    <button type="button" class="scribble-tool-btn ${Ie===6?"active":""}" data-size="6">M</button>
                    <button type="button" class="scribble-tool-btn ${Ie===12?"active":""}" data-size="12">L</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-hint" title="Reveal 1 letter hint to guessers">💡 Hint</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-undo">↩️ Undo</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-clear">🗑️ Clear</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-skip">⏭️ Skip</button>
                  </div>
                </div>
              `:`
                <div class="scribble-status-note">${b(J.lastActionText||"Draw & guess live!")}</div>
              `}
            </div>

            <div class="scribble-chat-col">
              <div class="scribble-chat-header">💬 Live Guesses</div>
              <div class="scribble-chat-feed" id="scribble-chat-feed">
                ${(J.guesses||[]).length===0?'<div class="scribble-chat-empty">Type your guess below when drawing starts!</div>':(J.guesses||[]).map(we=>`
                    <div class="scribble-guess-msg ${we.isCorrect?"is-correct":""}">
                      <strong>${b(we.name)}:</strong> ${b(we.text)}
                    </div>
                  `).join("")}
              </div>
              <form id="scribble-guess-form" class="scribble-guess-form">
                <input type="text" id="scribble-guess-input" class="bonding-input" placeholder="${g?"You are drawing...":V?"You guessed it! ✅":"Type your guess..."}" ${g||V||oe!=="drawing"||e.status!=="active"?"disabled":""} autocomplete="off" />
                <button type="submit" class="bonding-btn-primary" ${g||V||oe!=="drawing"||e.status!=="active"?"disabled":""} style="padding:8px 12px;">Send</button>
              </form>
            </div>
          </div>
        </div>
      `}function Ft(ee,J,U){const H=i.querySelector("#btn-close-arena");H&&(H.onclick=Z);const g=i.querySelector("#btn-minimize-arena");g&&(g.onclick=()=>{X=!0,Ae()});const oe=i.querySelector("#btn-toggle-fullscreen-arena");oe&&(oe.onclick=()=>{be=!be,Ae()});const he=i.querySelector("#btn-sidebar-leave");he&&(he.onclick=Z);const Ue=i.querySelector("#btn-arena-settings");Ue&&(Ue.onclick=()=>{$(`🎮 ${e.gameTitle} • Code ${(e._id||"7370").slice(-4).toUpperCase()} • Audio & Visual cues enabled`,"info")});const V=i.querySelector("#btn-arena-resign");V&&(V.onclick=async()=>{if(confirm("Are you sure you want to resign this match?"))try{V.disabled=!0,await Ce(`/bonding/matches/${o}/action`,{action:"resign"}),await ce(),Ae()}catch(P){$(P.message||"Resign failed","error"),V.disabled=!1}});const Ke=i.querySelector("#btn-arena-draw");Ke&&(Ke.onclick=async()=>{try{await Ce(`/bonding/matches/${o}/action`,{action:"offer_draw"}),$("Draw offer sent to opponent","info"),await ce(),Ae()}catch(P){$(P.message||"Draw offer failed","error")}});const Te=i.querySelector("#btn-confirm-accept-draw");Te&&(Te.onclick=async()=>{try{await Ce(`/bonding/matches/${o}/action`,{action:"accept_draw"}),$("Draw agreed!","info"),await ce(),Ae()}catch(P){$(P.message,"error")}});const se=i.querySelector("#btn-confirm-decline-draw");se&&(se.onclick=async()=>{try{await Ce(`/bonding/matches/${o}/action`,{action:"decline_draw"}),await ce(),Ae()}catch(P){$(P.message,"error")}}),[i.querySelector("#btn-arena-delete-match"),i.querySelector("#btn-arena-delete-match-ended")].filter(Boolean).forEach(P=>{P.onclick=async()=>{if(confirm("Are you sure you want to permanently delete this match?"))try{P.disabled=!0,await xt(`/bonding/matches/${o}`),$("Match deleted","success"),Z(),k==="lounge_games"&&await n()}catch(Me){$(Me.message||"Failed to delete match","error"),P.disabled=!1}}});const _e=i.querySelector("#btn-arena-rematch-action");_e&&(_e.onclick=async()=>{try{_e.disabled=!0,_e.textContent="Requesting...";const P=await Ce(`/bonding/matches/${o}/action`,{action:"rematch_request"});P.match&&(e=P.match,h=D(P.match),Ae(),$("Rematch request sent! Waiting for opponent ⚔️","info"))}catch(P){$(P.message||"Rematch request failed","error"),_e.disabled=!1,_e.textContent="🔄 Request Rematch"}});const Ve=i.querySelector("#btn-arena-accept-rematch");Ve&&(Ve.onclick=async()=>{try{Ve.disabled=!0,Ve.textContent="Starting...";const P=await Ce(`/bonding/matches/${o}/action`,{action:"rematch_accept"});P.match&&(e=P.match,h=D(P.match),$("Rematch started! Same game is live ⚔️","success"),Ae())}catch(P){$(P.message||"Could not accept rematch","error"),Ve.disabled=!1}});const qe=i.querySelector("#btn-arena-decline-rematch");if(qe&&(qe.onclick=async()=>{try{await Ce(`/bonding/matches/${o}/action`,{action:"rematch_decline"}),$("Rematch declined","info"),Z()}catch{Z()}}),e.gameType==="dotsboxes"&&ee&&e.status==="active"&&i.querySelectorAll(".dots-line.clickable").forEach(P=>{P.onclick=async()=>{const Me=P.dataset.type,Re=P.dataset.r,Je=P.dataset.c;try{P.style.opacity="0.5";const K=await Ce(`/bonding/matches/${o}/move`,{type:Me,r:Re,c:Je});e=K,h=D(K),Ae()}catch(K){P.style.opacity="1",$(K.message||"Failed to draw line","error")}}}),e.gameType==="chess"&&ee&&e.status==="active"){const P=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Me=new za(P),Re=U.assignedRole==="white"?"w":"b";i.querySelectorAll(".chess-sq").forEach(Je=>{Je.onclick=async()=>{const K=Je.dataset.square;if(s){if(s===K){s=null,u=[],Ae();return}if(u.includes(K)){const Ee=Me.get(s);let Ne;Ee&&Ee.type==="p"&&(K.endsWith("8")||K.endsWith("1"))&&(Ne=prompt("Pawn Promotion! Choose: q (Queen), r (Rook), b (Bishop), n (Knight)","q")||"q");try{const We={from:s,to:K,promotion:Ne?Ne.toLowerCase():void 0};s=null,u=[],e=await Ce(`/bonding/matches/${o}/move`,{move:We}),Ae()}catch(We){$(We.message||"Illegal chess move","error"),s=null,u=[],Ae()}return}}const ue=Me.get(K);ue&&ue.color===Re?(s=K,u=Me.moves({square:K,verbose:!0}).map(Ne=>Ne.to),Ae()):(s=null,u=[],Ae())}})}if(e.gameType==="tictactoe"&&ee&&e.status==="active"&&i.querySelectorAll(".ttt-cell.empty").forEach(P=>{P.onclick=async()=>{const Me=P.dataset.cellIdx;try{P.style.opacity="0.5",e=await Ce(`/bonding/matches/${o}/move`,{cellIndex:Number(Me)}),Ae()}catch(Re){$(Re.message||"Invalid move","error")}}}),e.gameType==="ludo"&&e.status==="active"){const P=e.gameState||{},Me=!!P.rolled,Re=P.turnColor||e.turn||"red",Je=!!(Me&&(P.dice||P.lastRoll&&P.lastRollColor===Re)),K=t?._id||t?.id,ue=P.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],Ee=K&&e.player1.userId.toString()===K.toString(),We=(ue.find(ge=>ge.userId&&ge.userId.toString()===K?.toString())||(Ee?ue[0]:ue[1]))?.color||(Ee?"red":"green"),je=We===Re&&e.status==="active",ot=ue.find(ge=>ge.color===Re)||(Re==="red"?e.player1:e.player2),et=b(ot?.name||(Re==="red"?"Player 1":"Player 2")),ne=i.querySelector("#btn-interactive-ludo-dice");if(ne){const ge=async $e=>{if($e&&($e.preventDefault(),$e.stopPropagation()),!je){$(`${et}'s turn right now`,"info");return}if(Je){$("Dice already rolled! Tap your glowing pawn to move.","info");return}if(e.status!=="active"){$("Match has ended","info");return}if(Y||ne.dataset.rolling==="true")return;Y=!0,z=Date.now(),ne.dataset.rolling="true",ne.classList.add("rolling");let xe=0;const He=setInterval(()=>{xe++;const ze=Math.floor(Math.random()*6)+1;ne.innerHTML=renderNumberDisplay(ze),xe>=4&&clearInterval(He)},50);try{const ze=await Ce(`/bonding/matches/${o}/move`,{action:"roll"});clearInterval(He),e=ze,h=D(ze),Ae()}catch(ze){clearInterval(He),$(ze.message||"Failed to roll dice","error"),ne&&(delete ne.dataset.rolling,ne.classList.remove("rolling"))}finally{Y=!1}};ne.onclick=ge,ne.onkeydown=$e=>{($e.key==="Enter"||$e.key===" ")&&($e.preventDefault(),ge($e))}}if(je&&Je){const $e=(P.tokens||{})[We]||[],xe=P.dice||P.lastRoll||0,He=$e.filter(ze=>ze.step===-1&&xe===6||ze.step>=0&&ze.step+xe<=56);if(He.length===1&&!W){W=!0;const ze=He[0];c&&clearTimeout(c),c=setTimeout(async()=>{try{const rt=await Ce(`/bonding/matches/${o}/move`,{action:"move",tokenId:Number(ze.id)});e=rt,h=D(rt),W=!1,Ae()}catch(rt){W=!1,$(rt.message||"Auto-move failed","error")}},400)}}je&&Me&&i.querySelectorAll(".ludo-token.movable").forEach(ge=>{ge.onclick=async $e=>{$e.stopPropagation();const xe=ge.dataset.tokenId;try{ge.style.opacity="0.5";const He=await Ce(`/bonding/matches/${o}/move`,{action:"move",tokenId:Number(xe)});e=He,h=D(He),Ae()}catch(He){$(He.message||"Invalid token move","error"),ge.style.opacity="1"}}})}e.gameType==="scribble"&&(Le=()=>{const P=e.gameState||{},Me=(t?._id||t?.id||"").toString(),Re=String(P.drawerUserId||"")===Me,Je=P.phase||"choosing";i.querySelectorAll(".scribble-word-choice-btn").forEach(ne=>{ne.onclick=async()=>{try{ne.disabled=!0;const ge=await Ce(`/bonding/matches/${o}/move`,{action:"choose_word",word:ne.dataset.word});e=ge,h=D(ge),pe=!1,fe(ge),Le()}catch(ge){$(ge.message||"Failed to choose word","error"),ne.disabled=!1}}});const K=i.querySelector("#scribble-canvas");if(K){let ge=function(xe){if(!(!xe||!Array.isArray(xe.points)||xe.points.length===0)){if(ne.strokeStyle=xe.color||"#111827",ne.lineWidth=Number(xe.size)||4,ne.lineCap="round",ne.lineJoin="round",ne.beginPath(),xe.points.forEach((He,ze)=>{const rt=(Number(He[0])||0)*K.width,it=(Number(He[1])||0)*K.height;ze===0?ne.moveTo(rt,it):ne.lineTo(rt,it)}),xe.points.length===1){const He=(Number(xe.points[0][0])||0)*K.width,ze=(Number(xe.points[0][1])||0)*K.height;ne.lineTo(He+.1,ze+.1)}ne.stroke()}},$e=function(xe=P.strokes||[],He=null,ze=!1){if(ze&&!He&&K._lastDrawnCount>=0&&xe.length>=K._lastDrawnCount){for(let rt=K._lastDrawnCount;rt<xe.length;rt++)ge(xe[rt]);K._lastDrawnCount=xe.length;return}ne.fillStyle="#ffffff",ne.fillRect(0,0,K.width,K.height);for(const rt of xe)ge(rt);He&&ge(He),K._lastDrawnCount=xe.length};const ne=K.getContext("2d");if(typeof K._lastDrawnCount!="number"&&(K._lastDrawnCount=-1),K._drawStrokes=(xe,He=null,ze=!1)=>$e(xe,He,ze),K._initializedOnce||(K._initializedOnce=!0,K._lastTurnNumber=P.turnNumber,$e(P.strokes||[],null,!1)),Re&&Je==="drawing"&&e.status==="active"){let rt=function(te){const le=K.getBoundingClientRect(),Fe=te.touches?te.touches[0].clientX:te.clientX,dt=te.touches?te.touches[0].clientY:te.clientY;return[Math.min(1,Math.max(0,(Fe-le.left)/le.width)),Math.min(1,Math.max(0,(dt-le.top)/le.height))]},S=function(te){if(!(te.button!==void 0&&te.button!==0&&te.pointerType==="mouse")){if(te.preventDefault(),ze=te.pointerId!==void 0?te.pointerId:null,ze!==null&&typeof K.setPointerCapture=="function")try{K.setPointerCapture(ze)}catch{}ye=!0,He=Date.now(),xe=[rt(te)],ge({color:ke,size:Ie,points:xe})}},F=function(te){if(!ye||ze!==null&&te.pointerId!==void 0&&te.pointerId!==ze)return;te.preventDefault();const le=rt(te),Fe=xe[xe.length-1];xe.push(le),Fe&&ge({color:ke,size:Ie,points:[Fe,le]}),!Pe&&Date.now()-He>=180&&xe.length>=2&&it(!1)},xe=[],He=0,ze=null;async function it(te=!1){if(xe.length===0||!te&&xe.length<2)return;const le=xe.slice();xe=te?[]:[le[le.length-1]],He=Date.now();const Fe={color:ke,size:Ie,points:le};e.gameState&&(e.gameState.strokes=[...e.gameState.strokes||[],Fe],e.gameState.version=(Number(e.gameState.version)||1)+1,K._lastDrawnCount=e.gameState.strokes.length),Pe=!0;try{const dt=await Ce(`/bonding/matches/${o}/move`,{action:"stroke",stroke:Fe});e=dt,h=D(dt)}catch{}finally{Pe=!1}}async function E(te){if(ye&&!(te&&ze!==null&&te.pointerId!==void 0&&te.pointerId!==ze)){if(ze!==null&&typeof K.releasePointerCapture=="function")try{K.releasePointerCapture(ze)}catch{}ze=null,ye=!1,await it(!0)}}window.__ci360ScribbleMouseUp&&(window.removeEventListener("pointerup",window.__ci360ScribbleMouseUp),window.removeEventListener("mouseup",window.__ci360ScribbleMouseUp)),window.__ci360ScribbleMouseUp=E,K.style.touchAction="none",K.onpointerdown=S,K.onpointermove=F,K.onpointerup=E,K.onpointercancel=E,window.addEventListener("pointerup",E)}else K.onpointerdown=null,K.onpointermove=null,K.onpointerup=null,K.onpointercancel=null}i.querySelectorAll(".scribble-color-btn").forEach(ne=>{ne.onclick=()=>{ke=ne.dataset.color||"#111827",i.querySelectorAll(".scribble-color-btn").forEach(ge=>ge.classList.toggle("active",ge===ne))}}),i.querySelectorAll(".scribble-tool-btn[data-size]").forEach(ne=>{ne.onclick=()=>{Ie=Number(ne.dataset.size)||4,i.querySelectorAll(".scribble-tool-btn[data-size]").forEach(ge=>ge.classList.toggle("active",ge===ne))}});const ue=i.querySelector("#btn-scribble-hint");ue&&(ue.onclick=async()=>{try{const ne=await Ce(`/bonding/matches/${o}/move`,{action:"hint"});e=ne,h=D(ne),fe(ne)}catch(ne){$(ne.message||"Hint limit reached","info")}});const Ee=i.querySelector("#btn-scribble-undo");Ee&&(Ee.onclick=async()=>{const ne=await Ce(`/bonding/matches/${o}/move`,{action:"undo"});e=ne,h=D(ne),fe(ne)});const Ne=i.querySelector("#btn-scribble-clear");Ne&&(Ne.onclick=async()=>{const ne=await Ce(`/bonding/matches/${o}/move`,{action:"clear"});e=ne,h=D(ne),fe(ne)});const We=i.querySelector("#btn-scribble-skip");We&&(We.onclick=async()=>{const ne=await Ce(`/bonding/matches/${o}/move`,{action:"skip_turn"});e=ne,h=D(ne),ne.status==="active"?(fe(ne),Le()):Ae()});const je=i.querySelector("#scribble-chat-feed");je&&(je.scrollTop=je.scrollHeight);const ot=i.querySelector("#scribble-guess-form"),et=i.querySelector("#scribble-guess-input");ot&&et&&(ot.onsubmit=async ne=>{ne.preventDefault();const ge=et.value.trim();if(ge){et.value="";try{const $e=await Ce(`/bonding/matches/${o}/move`,{action:"guess",text:ge});e=$e,h=D($e),$e.status==="active"?(fe($e),Le()):Ae()}catch($e){$($e.message||"Guess failed","error")}}}),N&&clearInterval(N),window.__ci360ScribbleTimerInterval&&clearInterval(window.__ci360ScribbleTimerInterval),Je==="drawing"&&P.roundEndsAt&&e.status==="active"&&(N=setInterval(async()=>{const ne=e?.gameState||{};if(ne.phase!=="drawing"||!ne.roundEndsAt||e?.status!=="active")return;const ge=i.querySelector("#scribble-timer-display"),$e=Math.max(0,Math.ceil((ne.roundEndsAt-Date.now())/1e3));if(ge&&(ge.textContent=`⏱️ ${$e}s`,ge.classList.toggle("is-urgent",$e<=10),ge.classList.toggle("is-warn",$e>10&&$e<=20)),$e<=0&&!pe){pe=!0,clearInterval(N);try{const xe=await Ce(`/bonding/matches/${o}/move`,{action:"tick_timeout"});e=xe,h=D(xe),pe=!1,xe.status==="active"?(fe(xe),Le()):Ae()}catch{pe=!1}}},1e3),window.__ci360ScribbleTimerInterval=N)},Le())}Ae()}function L(){if(!p||p.type==="direct")return;const o=r.querySelector("#bonding-modals-root"),i=z=>z==="employee"||z==="admin"||z==="superadmin",e=p.members||[],s=new Set(e.map(z=>z.userId?.toString())),u=_.filter(z=>i(z.role)&&!s.has(z._id.toString()));o.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>👥 Group Members · ${b(p.name)}</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>

          <div class="bonding-modal-body">
            <!-- Add New Member Section -->
            <div class="bonding-form-section">
              <label class="bonding-form-label">Add Colleague to this Group (Employees & Admins only):</label>
              <div class="bonding-add-member-row">
                <select id="sel-add-colleague" class="bonding-select">
                  <option value="">Select an employee or admin to add...</option>
                  ${u.map(z=>`
                    <option value="${z._id}">${b(z.name)} (${b(z.role==="superadmin"?"Superadmin":z.role==="admin"?"Admin":"Employee")})</option>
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
                ${e.map(z=>{const D=t?._id||t?.id,ce=D&&z.userId&&z.userId.toString()===D.toString(),ye=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(D),Pe=d==="superadmin"||t?.role==="superadmin",ke=ye||Pe;return`
                    <div class="bonding-member-item">
                      <div class="bonding-member-left">
                        <div class="bonding-member-avatar">${(z.name||"U").slice(0,1).toUpperCase()}</div>
                        <div class="bonding-member-info">
                          <span class="bonding-member-name">${b(z.name)} ${ce?'<span class="you-badge">(You)</span>':""}</span>
                          <span class="bonding-member-role">${b(z.role||"Member")}</span>
                        </div>
                      </div>
                      <div class="bonding-member-actions">
                        ${ce?`
                          <button class="bonding-btn-danger btn-leave-group-action" data-user-id="${z.userId}">
                            🚪 Leave Group
                          </button>
                        `:ke?`
                          <button class="bonding-btn-danger btn-remove-member" data-user-id="${z.userId}" data-name="${b(z.name)}">
                            Remove
                          </button>
                        `:""}
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>

            ${(()=>{const z=t?._id||t?.id,D=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(z),ce=d==="superadmin"||t?.role==="superadmin";return D||ce?`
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""};const h=o.querySelector("#btn-modal-delete-group");h&&(h.onclick=()=>{o.innerHTML="",y()});const c=o.querySelector("#btn-modal-leave-group");c&&(c.onclick=()=>{o.innerHTML="",R()}),o.querySelectorAll(".btn-leave-group-action").forEach(z=>{z.onclick=()=>{o.innerHTML="",R()}});const W=o.querySelector("#btn-submit-add-member");W&&(W.onclick=async()=>{const D=o.querySelector("#sel-add-colleague").value;if(!D){$("Please select a colleague to add","warning");return}try{W.disabled=!0,W.textContent="Adding...";const ce=await ca(`/bonding/channels/${p._id}/members`,{action:"add",userIds:[D]});$("Colleague added to group! 🎉","success"),p=ce.channel,o.innerHTML="",await nt(p._id),Qe()}catch(ce){$(ce.message||"Failed to add member","error"),W.disabled=!1,W.textContent="Add to Group"}}),o.querySelectorAll(".btn-remove-member").forEach(z=>{z.onclick=async()=>{const D=z.dataset.userId,ce=z.dataset.name;if(confirm(`Are you sure you want to remove ${ce} from this group?`))try{z.disabled=!0;const ye=await ca(`/bonding/channels/${p._id}/members`,{action:"remove",userId:D});$(`${ce} removed from group`,"info"),p=ye.channel,o.innerHTML="",await nt(p._id),Qe()}catch(ye){$(ye.message||"Failed to remove member","error"),z.disabled=!1}}})}async function R(){if(!p||p.type==="direct")return;const o=p.name;if(confirm(`Are you sure you want to leave the group "${o}"?`))try{await Ce(`/bonding/channels/${p._id}/leave`,{}),$(`You left "${o}"`,"info"),f=await at("/bonding/channels").catch(()=>[]),p=f.find(e=>e.type==="group")||f[0]||null,bt(),Qe(),p&&await nt(p._id)}catch(e){$(e.message||"Failed to leave group","error")}}async function y(){if(!p||p.type==="direct")return;const o=p.name;if(confirm(`Are you sure you want to delete the group "${o}"?

All messages in this lounge will be deleted.`))try{await xt(`/bonding/channels/${p._id}`),$(`Group "${o}" deleted successfully`,"success"),f=await at("/bonding/channels").catch(()=>[]),p=f.find(e=>e.type==="group")||f[0]||null,bt(),Qe(),p&&await nt(p._id)}catch(e){$(e.message||"Failed to delete group","error")}}function M(){const o=r.querySelector("#bonding-modals-root"),i=u=>u==="employee"||u==="admin"||u==="superadmin",e=_.filter(u=>!u.isSelf&&i(u.role));o.innerHTML=`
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
                <div class="bonding-user-pick-item" data-user-id="${u._id}" data-name="${b(u.name)}">
                  <div class="bonding-member-avatar">${u.name.slice(0,1).toUpperCase()}</div>
                  <div class="bonding-user-pick-info">
                    <span class="user-pick-name">${b(u.name)}</span>
                    <span class="user-pick-role">${b(u.role==="superadmin"?"Superadmin":u.role==="admin"?"Admin":"Employee")} · ${b(u.email||"")}</span>
                  </div>
                  <button class="bonding-btn-primary">Chat Now</button>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""},o.querySelectorAll(".bonding-user-pick-item").forEach(u=>{u.onclick=async()=>{const h=u.dataset.userId;try{const c=await Ce("/bonding/channels",{type:"direct",targetUserId:h});o.innerHTML="",f=await at("/bonding/channels"),p=f.find(W=>W._id===c._id)||c,bt(),Qe(),await nt(p._id)}catch(c){$(c.message||"Failed to open personal chat","error")}}})}function B(){const o=r.querySelector("#bonding-modals-root"),i=c=>c==="employee"||c==="admin"||c==="superadmin",e=_.filter(c=>!c.isSelf&&i(c.role));o.innerHTML=`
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
                    <span>${b(c.name)} (${b(c.role==="superadmin"?"Superadmin":c.role==="admin"?"Admin":"Employee")})</span>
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""},o.querySelector("#btn-cancel-create-grp").onclick=()=>{o.innerHTML=""};let s="👥";const u=o.querySelectorAll(".avatar-opt");u.forEach(c=>{c.onclick=()=>{u.forEach(W=>W.classList.remove("active")),c.classList.add("active"),s=c.textContent.trim()}});const h=o.querySelector("#btn-confirm-create-grp");h.onclick=async()=>{const c=o.querySelector("#new-group-name"),W=o.querySelector("#new-group-desc"),Y=c.value.trim();if(!Y){$("Please enter a group name","warning"),c.focus();return}const z=o.querySelectorAll(".new-group-member-chk:checked"),D=Array.from(z).map(ce=>ce.value);try{h.disabled=!0,h.textContent="Creating...";const ce=await Ce("/bonding/channels",{type:"group",name:Y,description:W.value.trim(),avatar:s,memberIds:D});$(`Group "${Y}" created! 🎉`,"success"),o.innerHTML="",f=await at("/bonding/channels"),p=f.find(ye=>ye._id===ce._id)||ce,bt(),Qe(),await nt(p._id)}catch(ce){$(ce.message||"Failed to create group","error"),h.disabled=!1,h.textContent="Create Group 🎉"}}}function m(o,i){const e=document.querySelector(".bonding-chat-emoji-palette");if(e){e.remove();return}const s=[{name:"Smileys & Faces",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","😊","😇","🙂","😉","😍","🥰","😘","😋","😎","🤔","🤨","😐","😴","🤯","🥳","🥺"]},{name:"Hands & People",icon:"👍",emojis:["👍","👎","👏","🙌","👐","🤝","✌️","🤞","🤟","🤘","🤙","👈","👉","👆","👇","💪","🫡","🙏","🙋","🙆"]},{name:"Celebration & Work",icon:"🎉",emojis:["🎉","🎊","🔥","✨","💯","🚀","🎯","🏆","🥇","⭐","🌟","💡","📌","💼","📊","📈","⏱️","⏳","✅","❌","⚡"]},{name:"Break & Fun",icon:"☕",emojis:["☕","🍵","🍕","🍔","🍟","🎂","🍰","🍩","🍿","🍺","🍻","🎮","🎲","🎯","🧩","🎵","🏖️","⚽","❤️","💖","💙"]}];let u=0;const h=document.createElement("div");h.className="bonding-chat-emoji-palette";function c(){const z=s[u];h.innerHTML=`
        <div class="emoji-palette-tabs">
          ${s.map((D,ce)=>`
            <button class="emoji-tab-btn ${ce===u?"active":""}" data-cat-idx="${ce}" title="${D.name}">
              ${D.icon}
            </button>
          `).join("")}
        </div>
        <div class="emoji-palette-header">
          <span>${z.name}</span>
          <button class="emoji-palette-close" type="button">&times;</button>
        </div>
        <div class="emoji-palette-grid">
          ${z.emojis.map(D=>`
            <button class="chat-emoji-cell" data-e="${D}" type="button">${D}</button>
          `).join("")}
        </div>
      `,h.querySelectorAll(".emoji-tab-btn").forEach(D=>{D.onclick=ce=>{ce.stopPropagation(),u=Number(D.dataset.catIdx),c()}}),h.querySelector(".emoji-palette-close").onclick=D=>{D.stopPropagation(),h.remove()},h.querySelectorAll(".chat-emoji-cell").forEach(D=>{D.onclick=ce=>{ce.stopPropagation(),i(D.dataset.e),h.remove()}})}c();const W=o.getBoundingClientRect();h.style.position="fixed",h.style.bottom=`${window.innerHeight-W.top+8}px`,h.style.left=`${Math.max(12,Math.min(window.innerWidth-300,W.left-40))}px`,document.body.appendChild(h);const Y=z=>{!h.contains(z.target)&&z.target!==o&&!o.contains(z.target)&&(h.remove(),document.removeEventListener("click",Y))};setTimeout(()=>document.addEventListener("click",Y),10)}function q(o,i){const e=document.querySelector(".bonding-emoji-popup");e&&e.remove();const s=["👍","❤️","🔥","😂","🎉","👏","🎯","✨","🙌","💯","🚀","💡"],u=document.createElement("div");u.className="bonding-emoji-popup",u.innerHTML=s.map(W=>`<button class="emoji-opt-btn" data-e="${W}">${W}</button>`).join("");const h=o.getBoundingClientRect();u.style.top=`${h.bottom+window.scrollY+6}px`,u.style.left=`${h.left+window.scrollX}px`,document.body.appendChild(u),u.querySelectorAll(".emoji-opt-btn").forEach(W=>{W.onclick=Y=>{Y.stopPropagation(),i(W.dataset.e),u.remove()}});const c=W=>{u.contains(W.target)||(u.remove(),document.removeEventListener("click",c))};setTimeout(()=>document.addEventListener("click",c),10)}function I(o){if(!o)return"";try{return new Date(o).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch{return""}}}function wn(){const r=document.getElementById("ci360-bonding-styles");r&&r.remove();const a=document.createElement("style");a.id="ci360-bonding-styles",a.textContent=`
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

    /* Fullscreen & Minimizable Game Arena Controls */
    .bonding-modal-backdrop.is-fullscreen-backdrop {
      padding: 0 !important;
      align-items: stretch !important;
      justify-content: stretch !important;
    }
    .game-arena-modal.is-fullscreen {
      width: 100vw !important;
      max-width: 100vw !important;
      height: 100vh !important;
      max-height: 100vh !important;
      border-radius: 0 !important;
      margin: 0 !important;
    }
    .game-arena-modal.is-fullscreen .arena-main-stage,
    .game-arena-modal.is-fullscreen .arena-board-wrap {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 0;
      overflow-y: auto;
    }
    .arena-window-controls {
      position: absolute;
      top: 12px;
      right: 14px;
      display: flex;
      align-items: center;
      gap: 6px;
      z-index: 30;
    }
    .arena-win-btn {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.16);
      background: rgba(15,23,42,0.85);
      color: #e2e8f0;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s, border-color 0.15s;
    }
    .arena-win-btn:hover {
      background: rgba(59,130,246,0.28);
      border-color: #60a5fa;
    }
    .arena-win-btn.is-close:hover {
      background: rgba(239,68,68,0.28);
      border-color: #f87171;
    }
    .arena-minimized-dock {
      position: fixed;
      bottom: 18px;
      right: 18px;
      z-index: 999999;
      display: flex;
      align-items: center;
      gap: 6px;
      background: #0f172a;
      border: 1px solid rgba(59,130,246,0.45);
      border-radius: 999px;
      padding: 6px 8px 6px 14px;
      box-shadow: 0 12px 32px rgba(0,0,0,0.5);
    }
    .arena-restore-pill {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: transparent;
      border: none;
      color: #f8fafc;
      font-size: 13px;
      cursor: pointer;
      padding: 2px 6px;
    }
    .arena-min-pulse {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #10b981;
      box-shadow: 0 0 8px #10b981;
    }
    .arena-min-sub {
      font-size: 11px;
      color: #60a5fa;
      font-weight: 600;
    }
    .arena-min-close {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: none;
      background: rgba(255,255,255,0.1);
      color: #cbd5e1;
      cursor: pointer;
      font-size: 14px;
      line-height: 1;
    }
    .arena-min-close:hover { background: rgba(239,68,68,0.35); color: #fff; }
    .scribble-cat-tag {
      display: inline-block;
      margin-left: 8px;
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(251,191,36,0.18);
      color: #fcd34d;
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0;
    }

    /* Scribble Draw & Guess Arena */
    .scribble-arena-wrap { display: flex; flex-direction: column; gap: 12px; width: 100%; flex: 1; padding-top: 26px; }
    .scribble-top-bar { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; background: rgba(255,255,255,0.05); padding: 10px 14px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); }
    .scribble-round-pill, .scribble-timer-pill { font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: rgba(59,130,246,0.16); color: #93c5fd; }
    .scribble-timer-pill { font-size: 14px; font-weight: 800; padding: 5px 12px; }
    .scribble-timer-pill.is-warn { background: rgba(245,158,11,0.22); color: #fcd34d; }
    .scribble-timer-pill.is-urgent { background: rgba(239,68,68,0.25); color: #fca5a5; }
    .scribble-word-pill { font-size: 14px; font-weight: 600; color: #f8fafc; }
    .scribble-players-strip { display: flex; flex-wrap: wrap; gap: 8px; }
    .scribble-player-chip { display: flex; align-items: center; gap: 8px; padding: 5px 10px; border-radius: 8px; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); font-size: 12px; }
    .scribble-player-chip.is-drawing { border-color: #3b82f6; background: rgba(59,130,246,0.15); }
    .scribble-player-chip.is-guessed { border-color: #10b981; background: rgba(16,185,129,0.15); }
    .scribble-p-score { font-weight: 800; color: #fbbf24; }
    .scribble-main-grid { display: grid; grid-template-columns: minmax(0, 1fr) 300px; gap: 14px; align-items: stretch; flex: 1; min-height: 0; }
    .scribble-canvas-col { display: flex; flex-direction: column; gap: 8px; min-width: 0; }
    .scribble-canvas-box { position: relative; background: #ffffff; border-radius: 12px; overflow: hidden; border: 2px solid rgba(255,255,255,0.18); width: 100%; aspect-ratio: 16 / 10; max-height: calc(100vh - 250px); }
    #scribble-canvas { width: 100%; height: 100%; display: block; cursor: crosshair; touch-action: none; }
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

    `,document.head.appendChild(a)}function La(r){if(!r)return"";const a=b(r),t=/(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;return a.replace(t,d=>`<a href="${d}" target="_blank" rel="noopener noreferrer" class="ci-360-inline-link">${d} ↗</a>`)}const wa=[{key:"To Do",label:"To Do",badgeClass:"todo"},{key:"Content",label:"Content",badgeClass:"content"},{key:"Design",label:"Design",badgeClass:"design"},{key:"Under Review",label:"Under Review",badgeClass:"review"},{key:"Ready to Leave",label:"Ready to Leave",badgeClass:"ready"}],Wt=[{key:"Task",label:"Task",icon:"📝",slug:"task"},{key:"Bug",label:"Bug",icon:"🐛",slug:"bug"},{key:"Feature",label:"Feature",icon:"✨",slug:"feature"},{key:"Internal",label:"Internal",icon:"🏢",slug:"internal"},{key:"Infrastructure",label:"Infrastructure",icon:"⚙️",slug:"infrastructure"},{key:"Client Request",label:"Client Request",icon:"💼",slug:"client-request"},{key:"General",label:"General",icon:"📌",slug:"general"}],aa=[{key:"Critical",label:"Critical",icon:"🔴 ⬆⬆",color:"#ef4444"},{key:"High",label:"High",icon:"🟠 ⬆",color:"#f97316"},{key:"Medium",label:"Medium",icon:"🟡 〓",color:"#eab308"},{key:"Low",label:"Low",icon:"🟢 ⬇",color:"#22c55e"}];async function An(r,a={}){const{userRole:t="employee",currentUser:d=null,initialTicketId:k=null}=a,f=t==="superadmin"||t==="admin";if(t==="client"||d&&d.role==="client"){r.innerHTML=`
      <div style="padding:40px;text-align:center;color:#ef4444;font-size:16px;font-weight:700;">
        ⛔ Access Denied: Support Tickets are internal to company staff only.
      </div>
    `;return}let p=[],_={},l=[],ae=[],j={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:a.initialJobId||"all",myIssuesOnly:!1},O=null,Q="comments",ie=!1;r.innerHTML=`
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
            ${Wt.map(v=>`<option value="${v.key}">${v.icon} ${v.label}</option>`).join("")}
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
  `,await Promise.all([yt(),gt(),Ct(),Nt()]),It(),At(),nt(),Qe(),k&&_t(k);const de=setInterval(()=>{if(!document.contains(r)){clearInterval(de);return}!(r.querySelector(".dragging")||r.querySelector("input:focus")||r.querySelector("textarea:focus"))&&!O&&De()},12e3),Oe=()=>{document.contains(r)&&!O&&De()};window.addEventListener("focus",Oe);async function gt(){try{const v=new URLSearchParams;j.search&&v.set("search",j.search),j.priority!=="all"&&v.set("priority",j.priority),j.category!=="all"&&v.set("category",j.category),j.assigneeId!=="all"&&v.set("assigneeId",j.assigneeId),j.jobId&&j.jobId!=="all"&&v.set("jobId",j.jobId),j.reporterId&&j.reporterId!=="all"&&v.set("reporterId",j.reporterId),j.scope==="created"&&v.set("reporterId",d?._id||d?.id),j.scope==="assigned"&&v.set("assigneeId",d?._id||d?.id),j.myIssuesOnly&&v.set("myIssuesOnly","true");const T=await at("/tickets?"+v.toString());p=Array.isArray(T)?T:[]}catch(v){$(v.message||"Failed to load tickets",!0),p=[]}}async function yt(){try{_=await at("/tickets/stats")}catch(v){console.warn("Could not fetch ticket stats:",v)}}async function Ct(){try{let v;try{v=await at("/tickets/staff")}catch{v=await at("/users")}l=(v||[]).filter(T=>T.active!==!1&&T.role!=="client")}catch(v){console.warn("Could not fetch employees:",v),l=[]}}async function Nt(){try{const v=await at("/jobs?limit=250");ae=Array.isArray(v)?v:v?.jobs||[]}catch(v){console.warn("Could not fetch jobs:",v)}}function It(){const v=r.querySelector("#ci-360-stats-root");v&&(v.innerHTML=`
      <div class="ci-360-stat-card ${j.status==="all"&&!j.myIssuesOnly?"active":""}" data-stat-filter="all">
        <span class="ci-360-stat-val">${_.total||0}</span>
        <span class="ci-360-stat-lbl">Total Tickets</span>
      </div>
      <div class="ci-360-stat-card ${j.status==="To Do"?"active":""}" data-stat-filter="To Do">
        <span class="ci-360-stat-val">${_.toDo||0}</span>
        <span class="ci-360-stat-lbl">To Do</span>
      </div>
      <div class="ci-360-stat-card content ${j.status==="Content"?"active":""}" data-stat-filter="Content">
        <span class="ci-360-stat-val">${_.content??(_.inProgress||0)}</span>
        <span class="ci-360-stat-lbl">Content</span>
      </div>
      <div class="ci-360-stat-card design ${j.status==="Design"?"active":""}" data-stat-filter="Design">
        <span class="ci-360-stat-val">${_.design||0}</span>
        <span class="ci-360-stat-lbl">Design</span>
      </div>
      <div class="ci-360-stat-card review ${j.status==="Under Review"?"active":""}" data-stat-filter="Under Review">
        <span class="ci-360-stat-val">${_.underReview||0}</span>
        <span class="ci-360-stat-lbl">Under Review</span>
      </div>
      <div class="ci-360-stat-card ready ${j.status==="Ready to Leave"?"active":""}" data-stat-filter="Ready to Leave">
        <span class="ci-360-stat-val">${_.readyToLeave??(_.resolved||_.closed||0)}</span>
        <span class="ci-360-stat-lbl">Ready to Leave</span>
      </div>
      <div class="ci-360-stat-card critical" data-stat-filter="critical">
        <span class="ci-360-stat-val">${_.critical||0}</span>
        <span class="ci-360-stat-lbl">Critical 🔴</span>
      </div>
      <div class="ci-360-stat-card overdue" data-stat-filter="overdue">
        <span class="ci-360-stat-val">${_.overdue||0}</span>
        <span class="ci-360-stat-lbl">Overdue ⚠️</span>
      </div>
    `,v.querySelectorAll(".ci-360-stat-card").forEach(T=>{T.onclick=async()=>{const re=T.dataset.statFilter;re==="all"?(j.status="all",j.priority="all"):re==="critical"?(j.priority="Critical",j.status="all"):(j.status=re,j.priority="all"),await De()}}))}function nt(){const v=r.querySelector("#ci-360-filter-assignee");v&&(v.innerHTML=`
        <option value="all">Assignee: All</option>
        <option value="unassigned">Unassigned</option>
        ${l.map(re=>`
          <option value="${re._id}" ${j.assigneeId===re._id.toString()?"selected":""}>
            ${b(re.name)} (${b(re.role)})
          </option>
        `).join("")}
      `);const T=r.querySelector("#ci-360-filter-job");T&&(T.innerHTML=`
        <option value="all">Linked Job: All</option>
        ${ae.map(re=>`
          <option value="${re._id}" ${j.jobId===re._id.toString()?"selected":""}>
            📁 ${b(re.title||"Untitled Job")}
          </option>
        `).join("")}
      `)}function At(){const v=r.querySelector("#ci-360-board-columns-root");if(!v)return;const T={};wa.forEach(re=>{T[re.key]=[]}),p.forEach(re=>{let n=re.status||"To Do";n==="In Progress"?n="Content":n==="Resolved"?n="Under Review":n==="Closed"&&(n="Ready to Leave"),T[n]||(T[n]=[]),T[n].push(re)}),v.innerHTML=wa.map(re=>{const n=T[re.key]||[];return`
        <div class="ci-360-board-column" data-status="${re.key}">
          <div class="ci-360-column-header">
            <div class="ci-360-col-title-wrap">
              <span class="ci-360-col-title">${b(re.label)}</span>
              <span class="ci-360-col-badge">${n.length}</span>
            </div>
          </div>
          <div class="ci-360-cards-list" data-column-status="${re.key}">
            ${n.length===0?`
              <div style="padding:18px 6px;text-align:center;color:#475569;font-size:11px;font-style:italic;">
                No tickets
              </div>
            `:n.map(x=>Ot(x)).join("")}
          </div>
        </div>
      `}).join(""),bt(),zt()}function Ot(v){const T=Wt.find(B=>B.key===v.category)||Wt[0],re=aa.find(B=>B.key===v.priority)||aa[2],n=v.dueDate&&new Date(v.dueDate)<new Date&&v.status!=="Ready to Leave"&&v.status!=="Closed",x=(v.subtasks||[]).filter(B=>B.completed).length,w=(v.subtasks||[]).length,C=Array.isArray(v.assignees)&&v.assignees.length>0?v.assignees:v.assignee&&v.assignee.userId?[v.assignee]:[],A=d?._id||d?.id,L=v.reporter&&v.reporter.userId&&String(v.reporter.userId)===String(A)||v.userId&&String(v.userId)===String(A),R=t==="superadmin"||d?.role==="superadmin",y=L||R;let M="";if(C.length===0)M='<div class="ci-360-avatar unassigned" title="Unassigned">?</div>';else{const B=C.slice(0,3),m=C.length-3;M=`
        <div class="ci-360-avatar-group">
          ${B.map(q=>`
            <div class="ci-360-avatar" title="Assignee: ${b(q.name||"Member")} (${b(q.role||"")})">
              ${(q.avatar||q.name?.slice(0,1)||"U").toUpperCase()}
            </div>
          `).join("")}
          ${m>0?`
            <div class="ci-360-avatar extra-count" title="${m} more assignees: ${b(C.slice(3).map(q=>q.name).join(", "))}">
              +${m}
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
            ${L?`
              <span class="ci-360-reporter-tag" title="You created this ticket">
                ✍️ By You
              </span>
            `:""}
            ${v.dueDate?`
              <span class="ci-360-due-pill ${n?"overdue":""}" title="Due Date">
                ${n?"⚠️ ":"📅 "}
                ${new Date(v.dueDate).toISOString().slice(0,10)}
              </span>
            `:""}
          </div>
          ${y?`
            <button type="button" class="ci-360-card-quick-del btn-delete-card-ticket" data-ticket-id="${v._id}" data-ticket-num="${b(v.ticketId)}" title="Delete Ticket (${R?"Superadmin":"Creator"})">
              🗑️
            </button>
          `:""}
        </div>

        <div class="ci-360-card-title" title="${b(v.title)}">
          ${b(v.title)}
        </div>

        ${v.jobTitle||v.jobId&&v.jobId.title?`
          <div class="ci-360-card-job-link" title="Linked Internal Job: ${b(v.jobTitle||v.jobId.title)}">
            📁 ${b(v.jobTitle||v.jobId.title)}
          </div>
        `:""}

        ${v.linkUrl||v.links&&v.links.length>0?`
          <div style="margin: 4px 0 2px 0;">
            <a href="${b(v.linkUrl||v.links[0]?.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-card-link-badge" onclick="event.stopPropagation();" title="Open URL: ${b(v.linkUrl||v.links[0]?.url)}">
              🔗 ${v.links&&v.links[0]?.title?b(v.links[0].title):"External Link"} ↗
            </a>
          </div>
        `:""}

        <div class="ci-360-card-bottom">
          <div class="ci-360-card-id-row">
            <span class="ci-360-pri-icon" title="Priority: ${re.label}">${re.icon}</span>
            <span class="ci-360-ticket-id">${b(v.ticketId)}</span>
          </div>

          <div class="ci-360-card-assignee-row">
            ${w>0?`
              <span class="ci-360-subtask-badge" title="${x} of ${w} subtasks completed">
                ☑ ${x}/${w}
              </span>
            `:""}
            ${M}
          </div>
        </div>
      </div>
    `}function bt(){const v=r.querySelectorAll(".ci-360-card"),T=r.querySelectorAll(".ci-360-board-column");v.forEach(re=>{re.ondragstart=n=>{n.dataTransfer.setData("text/plain",re.dataset.ticketId),re.classList.add("dragging")},re.ondragend=()=>{re.classList.remove("dragging")}}),T.forEach(re=>{re.ondragover=n=>{n.preventDefault(),re.classList.add("drag-over")},re.ondragleave=()=>{re.classList.remove("drag-over")},re.ondrop=async n=>{n.preventDefault(),re.classList.remove("drag-over");const x=n.dataTransfer.getData("text/plain"),w=re.dataset.status;if(!x||!w)return;const C=p.find(y=>y._id.toString()===x);if(!C||C.status===w)return;const A=C.status,L=C.assignees?[...C.assignees]:[],R=C.assignee?{...C.assignee}:null;if(C.status=w,w==="Under Review"){const y={name:"John",role:"Staff",email:"john@ci360.local",avatar:"J"};C.assignee=y,C.assignees=[y]}At();try{const y=await ht(`/tickets/${x}/status`,{status:w}),M=w==="Under Review"?`Moved ${y.ticketId} to Under Review (Default assigned to John)`:`Moved ${y.ticketId} to ${w}`;$(M,!1),await De()}catch(y){$(y.message||"Status update failed",!0),C.status=A,C.assignees=L,C.assignee=R,await De()}}})}function zt(){r.querySelectorAll(".btn-delete-card-ticket").forEach(v=>{v.onclick=async T=>{T.stopPropagation(),T.preventDefault();const re=v.dataset.ticketId,n=v.dataset.ticketNum||"ticket";if(confirm(`Are you sure you want to permanently delete ticket ${n}?`)){v.disabled=!0;try{await xt(`/tickets/${re}`),$(`Ticket ${n} deleted`,!1),await De()}catch(x){$(x.message||"Failed to delete ticket",!0),v.disabled=!1}}}}),r.querySelectorAll(".ci-360-card").forEach(v=>{v.onclick=T=>{if(T.target.tagName==="A"||T.target.closest(".btn-delete-card-ticket"))return;const re=v.dataset.ticketId;_t(re)}})}function Qe(){const v=r.querySelector("#btn-ci-360-refresh");v&&(v.onclick=async()=>{await De(),$("Board updated",!1)});const T=r.querySelector("#btn-ci-360-create-ticket");T&&(T.onclick=()=>{Dt()});const re=r.querySelector("#ci-360-search-input");let n=null;re&&(re.oninput=q=>{clearTimeout(n),n=setTimeout(async()=>{j.search=q.target.value.trim(),Xe(),await De()},300)});const x=r.querySelector("#ci-360-filter-priority");x&&(x.onchange=async q=>{j.priority=q.target.value,Xe(),await De()});const w=r.querySelector("#ci-360-filter-category");w&&(w.onchange=async q=>{j.category=q.target.value,Xe(),await De()});const C=r.querySelector("#ci-360-filter-job");C&&(C.onchange=async q=>{j.jobId=q.target.value,Xe(),await De()});const A=r.querySelector("#ci-360-filter-assignee");A&&(A.onchange=async q=>{j.assigneeId=q.target.value,Xe(),await De()});const L=r.querySelector("#ci-360-pill-my-issues");L&&(L.onclick=async()=>{j.myIssuesOnly=!j.myIssuesOnly,L.classList.toggle("active",j.myIssuesOnly),Xe(),await De()});const R=r.querySelector("#ci-360-pill-scope-all"),y=r.querySelector("#ci-360-pill-scope-assigned"),M=r.querySelector("#ci-360-pill-scope-created"),B=async q=>{j.scope=q,R&&R.classList.toggle("active",q==="all"),y&&y.classList.toggle("active",q==="assigned"),M&&M.classList.toggle("active",q==="created"),Xe(),await De()};R&&(R.onclick=()=>B("all")),y&&(y.onclick=()=>B("assigned")),M&&(M.onclick=()=>B("created"));const m=r.querySelector("#ci-360-clear-filters");m&&(m.onclick=async()=>{j={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:"all",myIssuesOnly:!1},re&&(re.value=""),x&&(x.value="all"),w&&(w.value="all");const q=r.querySelector("#ci-360-filter-job");q&&(q.value="all"),A&&(A.value="all"),L&&L.classList.remove("active"),R&&R.classList.add("active"),y&&y.classList.remove("active"),M&&M.classList.remove("active"),Xe(),await De()})}function Xe(){const v=r.querySelector("#ci-360-clear-filters");if(!v)return;const T=j.search||j.priority!=="all"||j.category!=="all"||j.jobId&&j.jobId!=="all"||j.assigneeId!=="all"||j.myIssuesOnly||j.scope&&j.scope!=="all";v.style.display=T?"inline":"none"}async function De(){await gt(),At()}async function _t(v){const T=r.querySelector("#ci-360-modals-root");if(T){T.innerHTML=`
      <div class="ci-360-modal-backdrop">
        <div class="ci-360-modal-card" style="align-items:center;justify-content:center;">
          <div style="color:#94a3b8;font-size:15px;font-weight:600;">Loading Issue Details...</div>
        </div>
      </div>
    `;try{O=await at(`/tickets/${v}`)}catch(re){$(re.message||"Could not load ticket",!0),T.innerHTML="";return}Be()}}function Be(){const v=r.querySelector("#ci-360-modals-root");if(!v||!O)return;const T=O,re=Wt.find(e=>e.key===T.category)||Wt[0];aa.find(e=>e.key===T.priority)||aa[2];const n=T.subtasks||[],x=n.filter(e=>e.completed).length,w=n.length>0?Math.round(x/n.length*100):0,C=T.attachments||[],A=T.comments||[],L=(T.history||[]).slice().reverse(),R=T.workLogs||[],y=T.linkedTickets||[],M=d?._id||d?.id,B=T.reporter&&T.reporter.userId&&String(T.reporter.userId)===String(M)||T.userId&&String(T.userId)===String(M),m=t==="superadmin"||d?.role==="superadmin",q=B||m,I=Array.isArray(T.assignees)&&T.assignees.length>0?T.assignees:T.assignee&&T.assignee.userId?[T.assignee]:[];I.some(e=>e&&e.userId&&String(e.userId)===String(M));const o=T.jobId?._id?T.jobId._id.toString():T.jobId?T.jobId.toString():"",i=T.jobTitle||T.jobId&&T.jobId.title||"";v.innerHTML=`
      <div class="ci-360-modal-backdrop" id="ci-360-detail-backdrop">
        <div class="ci-360-modal-card">
          <!-- Top Bar -->
          <div class="ci-360-modal-header">
            <div class="ci-360-modal-title-row">
              <span class="ci-360-category-pill ${re.slug}">${re.icon} ${re.label}</span>
              <span class="ci-360-ticket-id" style="font-size:13px;color:#38bdf8;">${b(T.ticketId)}</span>
            </div>
            <button class="ci-360-modal-close" id="btn-close-ci-360-modal" title="Close (Esc)">&times;</button>
          </div>

          <!-- 2-Column Body -->
          <div class="ci-360-detail-body">
            <!-- Left Main Column (68%) -->
            <div class="ci-360-detail-main">
              <!-- Issue Title Header -->
              <div class="ci-360-issue-header-wrap">
                <input type="text" class="ci-360-editable-title" id="inp-detail-title" value="${b(T.title)}" title="Click to edit title" />
              </div>

              <!-- Description Section -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>Description</span>
                  <button type="button" class="ci-360-tool-btn" id="btn-toggle-desc-edit">
                    ${ie?"Cancel":"✏️ Edit"}
                  </button>
                </div>

                ${ie?`
                  <div class="ci-360-editor-toolbar">
                    <button type="button" class="ci-360-tool-btn" data-fmt="bold"><strong>B</strong></button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="italic"><em>I</em></button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="bullet">• List</button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="code">&lt;/&gt;</button>
                  </div>
                  <textarea id="inp-detail-desc" class="ci-360-desc-editor" rows="6">${b(T.description||"")}</textarea>
                  <div style="display:flex;gap:8px;margin-top:6px;">
                    <button class="btn-ci-360-primary" id="btn-save-desc">Save Description</button>
                    <button class="btn-ci-360-secondary" id="btn-cancel-desc">Cancel</button>
                  </div>
                `:`
                  <div class="ci-360-desc-wrap" id="view-detail-desc">
                    ${T.description?La(T.description):'<span style="color:#64748b;font-style:italic;">No description provided. Click "Edit" to add details.</span>'}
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
                            <a href="${b(T.linkUrl)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${b(T.linkUrl)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">Primary Reference Link</div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${b(T.linkUrl)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${b(T.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                        </div>
                      </div>
                    `:""}
                    ${(T.links||[]).map(e=>`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${b(e.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${b(e.title||e.url)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">
                              ${e.title?`<span style="word-break:break-all;">${b(e.url)}</span> · `:""}Added by ${b(e.addedBy||"Staff")}
                            </div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${b(e.url)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${b(e.url)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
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
                                <a href="${e.url}" target="_blank" rel="noopener noreferrer" class="ci-360-att-name" title="${b(e.name)}">
                                  ${b(e.name)}
                                </a>
                                <span style="font-size:10.5px;color:#94a3b8;">${Aa(e.size)} ${s?"• MP4 Video":""}</span>
                              </div>
                            </div>
                            <div style="display:flex;align-items:center;gap:6px;">
                              ${s?`
                                <button type="button" class="btn-play-att-video" data-slot="video-slot-${e.id}" style="background:#0284c7;color:#fff;border:none;border-radius:4px;padding:3px 9px;font-size:11px;font-weight:600;cursor:pointer;">
                                  ▶ Play Video
                                </button>
                              `:""}
                              <a href="${e.url}" download="${b(e.name)}" class="btn-ci-360-secondary" style="font-size:11px;padding:3px 7px;text-decoration:none;" title="Download">⬇</a>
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
                  <span>Subtasks (${x}/${n.length})</span>
                  <span style="font-size:11px;color:#10b981;font-weight:700;">${w}% Done</span>
                </div>

                <div class="ci-360-subtask-progress">
                  <div class="ci-360-subtask-bar" style="width:${w}%"></div>
                </div>

                <div class="ci-360-subtask-list">
                  ${n.map(e=>`
                    <div class="ci-360-subtask-item">
                      <div class="ci-360-subtask-left">
                        <input type="checkbox" class="ci-360-subtask-cb cb-subtask-toggle" data-subtask-id="${e.id}" ${e.completed?"checked":""} />
                        <span class="ci-360-subtask-title ${e.completed?"done":""}">${b(e.title)}</span>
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
                          <span style="font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase;">${b(e.relationship)}</span>
                          <span class="ci-360-ticket-id" style="color:#38bdf8;">${b(e.ticketId)}</span>
                          <span class="ci-360-linked-title" style="font-size:12.5px;">${b(e.title)}</span>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <span class="ci-360-col-badge">${b(e.status||"Open")}</span>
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
                    ${i?"✏️ Change Job":"+ Link a Job"}
                  </button>
                </div>
                ${i?`
                  <div class="ci-360-linked-job-card">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span style="font-size:22px;">📁</span>
                      <div>
                        <div class="ci-360-job-card-title" style="font-weight:700;font-size:13px;">${b(i)}</div>
                        <div style="font-size:11px;color:#38bdf8;">CI360 Job ID: ${b(o)}</div>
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
                      ${ae.map(e=>`
                        <option value="${e._id}" ${o===e._id.toString()?"selected":""}>
                          📁 ${b(e.title||"Untitled Job")}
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
                  <button type="button" class="ci-360-act-tab ${Q==="comments"?"active":""}" data-act-tab="comments">
                    Comments (${A.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${Q==="history"?"active":""}" data-act-tab="history">
                    History (${L.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${Q==="worklog"?"active":""}" data-act-tab="worklog">
                    Work Log (${R.length})
                  </button>
                </div>

                <!-- A. Comments Tab -->
                ${Q==="comments"?`
                  <div class="ci-360-comments-feed">
                    ${A.map(e=>`
                      <div class="ci-360-comment-item">
                        <div class="ci-360-avatar" style="background:#2563eb;">
                          ${(e.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-comment-main">
                          <div class="ci-360-comment-head">
                            <span class="ci-360-comment-author">${b(e.userName)} <span style="font-size:10px;color:#94a3b8;font-weight:400;">(${b(e.userRole)})</span></span>
                            <span class="ci-360-comment-time">${ua(e.createdAt)}</span>
                          </div>
                          <div class="ci-360-comment-body">${La(e.content)}</div>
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
                ${Q==="history"?`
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
                            <span class="ci-360-comment-author" style="font-size:12px;">${b(e.userName)}</span>
                            <span class="ci-360-comment-time">${ua(e.timestamp)}</span>
                          </div>
                          <div style="font-size:12px;color:#94a3b8;">
                            Changed <strong class="ci-360-history-field">${b(e.field)}</strong>:
                            ${e.from?`<span style="text-decoration:line-through;color:#ef4444;">${b(e.from)}</span> ➔ `:""}
                            <span style="color:#10b981;font-weight:600;">${b(e.to)}</span>
                          </div>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `:""}

                <!-- C. Work Log Tab -->
                ${Q==="worklog"?`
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

                    ${R.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No work logged yet.</div>
                    `:R.map(e=>`
                      <div class="ci-360-worklog-item">
                        <div class="ci-360-avatar" style="background:#10b981;width:20px;height:20px;font-size:9px;">
                          ${(e.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-worklog-main">
                          <div class="ci-360-worklog-head">
                            <span class="ci-360-comment-author" style="font-size:12px;">${b(e.userName)} logged <strong style="color:#38bdf8;">${b(e.timeSpent)}</strong></span>
                            <span class="ci-360-comment-time">${ua(e.loggedAt)}</span>
                          </div>
                          ${e.description?`<div class="ci-360-comment-body" style="font-size:12px;">${b(e.description)}</div>`:""}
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
                  ${wa.map(e=>{let s=T.status||"To Do";return s==="In Progress"?s="Content":s==="Resolved"?s="Under Review":s==="Closed"&&(s="Ready to Leave"),`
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
                  ${aa.map(e=>`
                    <option value="${e.key}" ${T.priority===e.key?"selected":""}>
                      ${e.icon} ${e.label}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Assignees (Multi-Employee Team Assignment) -->
              <div class="ci-360-side-field">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                  <span class="ci-360-side-lbl" style="margin-bottom:0;">Assigned Personnel (${I.length})</span>
                  
                    <button type="button" class="ci-360-tool-btn" id="btn-toggle-assignee-picker" style="font-size:11px;padding:2px 7px;">
                      ✏️ Assign / Change
                    </button>
                  
                </div>

                <div class="ci-360-assigned-chips-wrap">
                  ${I.length===0?`
                    <span style="font-size:12px;color:#64748b;font-style:italic;">Unassigned</span>
                  `:I.map(e=>`
                    <div class="ci-360-assignee-chip">
                      <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                        ${(e.avatar||e.name?.slice(0,1)||"U").toUpperCase()}
                      </div>
                      <span class="ci-360-assignee-chip-name" title="${b(e.name)}">${b(e.name)}</span>
                      ${`
                        <button type="button" class="ci-360-assignee-chip-remove btn-remove-assignee" data-user-id="${e.userId}" title="Remove ${b(e.name)}">&times;</button>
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
                    ${l.map(e=>{const s=I.some(u=>u&&u.userId&&String(u.userId)===String(e._id));return`
                        <label class="ci-360-emp-check-item ${s?"selected":""}">
                          <input type="checkbox" class="chk-detail-emp" value="${e._id}" ${s?"checked":""} />
                          <div class="ci-360-avatar" style="width:18px;height:18px;font-size:9px;">${(e.name||"U").slice(0,1).toUpperCase()}</div>
                          <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                            ${b(e.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${b(e.role)})</span>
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
                    <div style="font-size:12.5px;font-weight:600;color:#f8fafc;">${b(T.reporter?.name||"Staff")}</div>
                    <div style="font-size:11px;color:#94a3b8;">${b(T.reporter?.role||"employee")}</div>
                  </div>
                </div>
              </div>

              <!-- Category -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Category</span>
                <select id="sel-detail-category" class="ci-360-select-field">
                  ${Wt.map(e=>`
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
                  ${ae.map(e=>`
                    <option value="${e._id}" ${o===e._id.toString()?"selected":""}>
                      📁 ${b(e.title||"Untitled Job")}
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
    `,kt()}function kt(){const v=r.querySelector("#ci-360-modals-root");if(!v||!O)return;const T=v.querySelector("#btn-close-ci-360-modal");T&&(T.onclick=wt);const re=v.querySelector("#ci-360-detail-backdrop");re&&(re.onclick=U=>{U.target===re&&wt()});const n=v.querySelector("#inp-detail-title");n&&(n.onchange=async()=>{const U=n.value.trim();if(U)try{O=await ht(`/tickets/${O._id}`,{title:U}),await De()}catch(H){$(H.message||"Failed to update title",!0)}});const x=v.querySelector("#btn-toggle-desc-edit");x&&(x.onclick=()=>{ie=!ie,Be()});const w=v.querySelector("#btn-cancel-desc");w&&(w.onclick=()=>{ie=!1,Be()});const C=v.querySelector("#btn-save-desc");C&&(C.onclick=async()=>{const U=v.querySelector("#inp-detail-desc")?.value;try{O=await ht(`/tickets/${O._id}`,{description:U}),ie=!1,Be(),await De(),$("Description saved",!1)}catch(H){$(H.message||"Failed to save description",!0)}});const A=v.querySelector("#sel-detail-status");A&&(A.onchange=async U=>{try{const H=await ht(`/tickets/${O._id}/status`,{status:U.target.value});O=H,Be(),await yt(),It(),await De();const g=H.status==="Under Review"?"Status changed to Under Review (Default assigned to John)":`Status changed to ${H.status}`;$(g,!1)}catch(H){$(H.message||"Status change failed",!0)}});const L=v.querySelector("#sel-detail-priority");L&&(L.onchange=async U=>{try{O=await ht(`/tickets/${O._id}`,{priority:U.target.value}),Be(),await De()}catch(H){$(H.message,!0)}});const R=v.querySelector("#btn-toggle-assignee-picker"),y=v.querySelector("#ci-360-detail-assignee-box"),M=v.querySelector("#btn-close-detail-assignee-box"),B=v.querySelector("#btn-save-detail-assignees");R&&y&&(R.onclick=()=>{const U=y.style.display==="none";y.style.display=U?"block":"none"}),M&&y&&(M.onclick=()=>{y.style.display="none"}),v.querySelectorAll(".chk-detail-emp").forEach(U=>{U.onchange=()=>{U.closest(".ci-360-emp-check-item")?.classList.toggle("selected",U.checked)}}),B&&(B.onclick=async()=>{const U=Array.from(v.querySelectorAll(".chk-detail-emp:checked")).map(H=>H.value);try{B.disabled=!0,O=await ht(`/tickets/${O._id}`,{assigneeIds:U}),Be(),await De(),$("Assignees updated!",!1)}catch(H){$(H.message,!0),B.disabled=!1}}),v.querySelectorAll(".btn-remove-assignee").forEach(U=>{U.onclick=async()=>{const H=U.dataset.userId,oe=(Array.isArray(O.assignees)&&O.assignees.length>0?O.assignees:O.assignee?.userId?[O.assignee]:[]).filter(he=>he&&he.userId&&String(he.userId)!==String(H)).map(he=>String(he.userId));try{O=await ht(`/tickets/${O._id}`,{assigneeIds:oe}),Be(),await De(),$("Assignee removed",!1)}catch(he){$(he.message,!0)}}});const m=v.querySelector("#sel-detail-category");m&&(m.onchange=async U=>{try{O=await ht(`/tickets/${O._id}`,{category:U.target.value}),Be(),await De()}catch(H){$(H.message,!0)}});const q=v.querySelector("#inp-detail-duedate");q&&(q.onchange=async U=>{try{O=await ht(`/tickets/${O._id}`,{dueDate:U.target.value||null}),Be(),await De()}catch(H){$(H.message,!0)}});const I=v.querySelector("#sel-detail-job");I&&(I.onchange=async U=>{try{O=await ht(`/tickets/${O._id}`,{jobId:U.target.value||null}),Be(),await De(),$(U.target.value?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(H){$(H.message,!0)}});const o=v.querySelector("#btn-toggle-job-link"),i=v.querySelector("#ci-360-job-link-box");o&&i&&(o.onclick=()=>{i.style.display=i.style.display==="none"?"block":"none"});const e=v.querySelector("#btn-cancel-job-link");e&&i&&(e.onclick=()=>{i.style.display="none"});const s=v.querySelector("#btn-save-job-link");s&&(s.onclick=async()=>{const U=v.querySelector("#inp-modal-job-select")?.value||null;try{O=await ht(`/tickets/${O._id}`,{jobId:U}),Be(),await De(),$(U?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(H){$(H.message,!0)}});const u=v.querySelector("#btn-unlink-job");u&&(u.onclick=async()=>{if(confirm("Unlink this job from the support ticket?"))try{O=await ht(`/tickets/${O._id}`,{jobId:null}),Be(),await De(),$("Job unlinked",!1)}catch(U){$(U.message,!0)}});const h=v.querySelector("#inp-detail-esthours");h&&(h.onchange=async U=>{try{O=await ht(`/tickets/${O._id}`,{estimatedHours:Number(U.target.value)||0})}catch(H){$(H.message,!0)}}),v.querySelectorAll(".cb-subtask-toggle").forEach(U=>{U.onchange=async()=>{const H=U.dataset.subtaskId;try{O=await ht(`/tickets/${O._id}/subtasks/${H}`,{completed:U.checked}),Be(),await De()}catch(g){$(g.message,!0)}}}),v.querySelectorAll(".btn-del-subtask").forEach(U=>{U.onclick=async()=>{const H=U.dataset.subtaskId;try{O=await xt(`/tickets/${O._id}/subtasks/${H}`),Be(),await De()}catch(g){$(g.message,!0)}}});const c=v.querySelector("#inp-new-subtask"),W=v.querySelector("#btn-add-subtask"),Y=async()=>{const U=c?.value.trim();if(U)try{O=await Ce(`/tickets/${O._id}/subtasks`,{title:U}),Be(),await De()}catch(H){$(H.message,!0)}};W&&(W.onclick=Y),c&&(c.onkeydown=U=>{U.key==="Enter"&&(U.preventDefault(),Y())});const z=v.querySelector("#btn-toggle-add-link"),D=v.querySelector("#add-link-form"),ce=v.querySelector("#btn-cancel-new-link"),ye=v.querySelector("#btn-save-new-link"),Pe=v.querySelector("#inp-new-link-url"),ke=v.querySelector("#inp-new-link-title");z&&D&&(z.onclick=()=>{const U=D.style.display==="none";D.style.display=U?"block":"none",U&&Pe&&Pe.focus()}),ce&&D&&(ce.onclick=()=>{D.style.display="none",Pe&&(Pe.value=""),ke&&(ke.value="")}),ye&&Pe&&(ye.onclick=async()=>{const U=Pe.value.trim(),H=ke?.value.trim()||"";if(!U){$("Please enter a valid URL link",!0);return}try{ye.disabled=!0,ye.textContent="Saving...",O=await Ce(`/tickets/${O._id}/links`,{url:U,title:H}),Be(),await De(),$("Reference link added! 🔗",!1)}catch(g){$(g.message||"Failed to save link",!0),ye.disabled=!1,ye.textContent="Save Link 🔗"}}),v.querySelectorAll(".btn-copy-link").forEach(U=>{U.onclick=()=>{const H=U.dataset.url;H&&(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(H).then(()=>{$("Link copied to clipboard! 📋")}).catch(()=>{$("Link: "+H)}):$("Link: "+H))}}),v.querySelectorAll(".btn-del-link").forEach(U=>{U.onclick=async()=>{const H=U.dataset.linkId;try{O=await xt(`/tickets/${O._id}/links/${H}`),Be(),await De(),$("Link removed")}catch(g){$(g.message||"Failed to remove link",!0)}}});const Ie=v.querySelector("#btn-trigger-detail-upload"),N=v.querySelector("#inp-detail-att-upload"),pe=v.querySelector("#detail-att-upload-progress");Ie&&N&&(Ie.onclick=U=>{U.preventDefault(),N.click()}),N&&(N.onchange=async()=>{const U=Array.from(N.files||[]);if(N.value="",!!U.length){pe&&(pe.style.display="block",pe.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${U.length} file(s)</strong> in parallel...</span>
              <span id="att-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="att-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{const g=(await _a(U,oe=>{const he=v.querySelector("#att-prog-pct"),Ue=v.querySelector("#att-prog-bar");he&&(he.textContent=`${oe}%`),Ue&&(Ue.style.width=`${oe}%`)})).map(oe=>({name:oe.name,url:oe.url,size:oe.size||0,type:oe.type||"application/octet-stream"}));g.length&&(O=await Ce(`/tickets/${O._id}/attachments`,{attachments:g}),Be(),$(`Successfully attached ${g.length} file(s)! 📎`,!1))}catch(H){console.error("Upload error:",H),$(`Upload failed: ${H.message}`,!0)}finally{pe&&(pe.style.display="none")}}}),v.querySelectorAll(".btn-play-att-video").forEach(U=>{U.onclick=()=>{const H=U.dataset.slot,g=v.querySelector("#"+H);if(g){const oe=g.style.display==="none";g.style.display=oe?"block":"none",U.textContent=oe?"⏸ Close Video":"▶ Play Video";const he=g.querySelector("video");he&&oe?he.play().catch(()=>{}):he&&he.pause()}}}),v.querySelectorAll(".btn-del-att").forEach(U=>{U.onclick=async()=>{const H=U.dataset.attId;try{O=await xt(`/tickets/${O._id}/attachments/${H}`),Be()}catch(g){$(g.message,!0)}}}),v.querySelectorAll(".ci-360-act-tab").forEach(U=>{U.onclick=()=>{Q=U.dataset.actTab,Be()}});const be=v.querySelector("#inp-new-comment"),X=v.querySelector("#btn-submit-comment");X&&be&&(X.onclick=async()=>{const U=be.value.trim();if(U)try{X.disabled=!0,X.textContent="Saving...",O=await Ce(`/tickets/${O._id}/comments`,{content:U}),Be(),$("Comment added",!1)}catch(H){$(H.message||"Failed to add comment",!0)}finally{X.disabled=!1}});const Z=v.querySelector("#btn-open-link-dialog"),fe=v.querySelector("#ci-360-link-box"),Le=v.querySelector("#btn-cancel-link"),Ye=v.querySelector("#btn-submit-link"),Ae=v.querySelector("#inp-link-target"),Lt=v.querySelector("#sel-link-rel");Z&&fe&&(Z.onclick=()=>{fe.style.display="block"}),Le&&fe&&(Le.onclick=()=>{fe.style.display="none"}),Ye&&fe&&(Ye.onclick=async()=>{const U=Ae?.value.trim(),H=Lt?.value||"relates to";if(U)try{Ye.disabled=!0,O=await Ce(`/tickets/${O._id}/links`,{targetTicketId:U,relationship:H}),Be(),$(`Linked with ${U}`,!1)}catch(g){$(g.message||"Failed to link ticket",!0)}finally{Ye.disabled=!1}}),v.querySelectorAll(".btn-del-link").forEach(U=>{U.onclick=async()=>{const H=U.dataset.linkId;try{O=await xt(`/tickets/${O._id}/links/${H}`),Be()}catch(g){$(g.message,!0)}}});const Et=v.querySelector("#btn-open-worklog-dialog"),ut=v.querySelector("#ci-360-worklog-box"),Tt=v.querySelector("#btn-cancel-worklog"),Ze=v.querySelector("#btn-submit-worklog"),Ft=v.querySelector("#inp-worklog-time"),ee=v.querySelector("#inp-worklog-desc");Et&&ut&&(Et.onclick=()=>{ut.style.display="block"}),Tt&&ut&&(Tt.onclick=()=>{ut.style.display="none"}),Ze&&ut&&(Ze.onclick=async()=>{const U=Ft?.value.trim(),H=ee?.value.trim();if(!U){$("Enter time spent (e.g. 2h 30m)",!0);return}try{Ze.disabled=!0,O=await Ce(`/tickets/${O._id}/worklogs`,{timeSpent:U,description:H}),Be(),$("Work logged",!1)}catch(g){$(g.message||"Failed to log work",!0)}finally{Ze.disabled=!1}});const J=v.querySelector("#btn-delete-ticket");J&&(J.onclick=async()=>{if(confirm(`Are you sure you want to permanently delete ticket ${O.ticketId}?`))try{J.disabled=!0,await xt(`/tickets/${O._id}`),$(`Ticket ${O.ticketId} deleted`,!1),wt(),await yt(),It(),await De()}catch(U){$(U.message||"Failed to delete ticket",!0),J.disabled=!1}})}function wt(){O=null,ie=!1;const v=r.querySelector("#ci-360-modals-root");v&&(v.innerHTML="")}function Dt(v=null){const T=r.querySelector("#ci-360-modals-root");if(!T)return;const re=v||(j.jobId&&j.jobId!=="all"?j.jobId:null);T.innerHTML=`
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
                  ${Wt.map(i=>`<option value="${i.key}">${i.icon} ${i.label}</option>`).join("")}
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
                  ${l.map(i=>{const e=d&&String(d._id||d.id)===String(i._id);return`
                      <label class="ci-360-emp-check-item ${e?"selected":""}">
                        <input type="checkbox" class="chk-create-emp" value="${i._id}" ${e?"checked":""} />
                        <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                          ${(i.name||"U").slice(0,1).toUpperCase()}
                        </div>
                        <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                          ${b(i.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${b(i.role)})${e?" — (You)":""}</span>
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
                  ${ae.map(i=>`
                    <option value="${i._id}" ${re&&String(re)===String(i._id)?"selected":""}>
                      📁 ${b(i.title||"Untitled Job")}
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
    `;const n=()=>{T.querySelectorAll(".ci-360-emp-check-item").forEach(i=>{const e=i.querySelector(".chk-create-emp");i.classList.toggle("selected",!!e?.checked)})};T.querySelectorAll(".chk-create-emp").forEach(i=>{i.onchange=n});const x=T.querySelector("#btn-create-assign-self");x&&d&&(x.onclick=()=>{const i=String(d._id||d.id);T.querySelectorAll(".chk-create-emp").forEach(e=>{e.value===i&&(e.checked=!0)}),n()});const w=T.querySelector("#btn-create-clear-assign");w&&(w.onclick=()=>{T.querySelectorAll(".chk-create-emp").forEach(i=>{i.checked=!1}),n()});const C=[],A=T.querySelector("#inp-create-ticket-att"),L=T.querySelector("#create-att-list"),R=T.querySelector("#create-att-count"),y=T.querySelector("#create-att-progress"),M=()=>{R&&(R.textContent=`${C.length} file(s) attached`),L&&(L.innerHTML=C.map((i,e)=>{const s=i.type&&i.type.includes("video")||i.name&&i.name.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
          <div class="ci-360-att-card">
            <div class="ci-360-att-left">
              <span>${s?"🎬":"📎"}</span>
              <div style="display:flex;flex-direction:column;min-width:0;">
                <span class="ci-360-att-name" title="${b(i.name)}">${b(i.name)}</span>
                <span style="font-size:10px;color:#94a3b8;">${Aa(i.size)} ${s?"• MP4":""}</span>
              </div>
            </div>
            <button type="button" class="ci-360-att-del btn-del-pending-att" data-idx="${e}" title="Remove">&times;</button>
          </div>
        `}).join(""),L.querySelectorAll(".btn-del-pending-att").forEach(i=>{i.onclick=()=>{C.splice(Number(i.dataset.idx),1),M()}}))};A&&(A.onchange=async()=>{const i=Array.from(A.files||[]);if(A.value="",!!i.length){y&&(y.style.display="block",y.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${i.length} file(s)</strong> in parallel...</span>
              <span id="create-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="create-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{(await _a(i,s=>{const u=T.querySelector("#create-prog-pct"),h=T.querySelector("#create-prog-bar");u&&(u.textContent=`${s}%`),h&&(h.style.width=`${s}%`)})).forEach(s=>{C.push({name:s.name,url:s.url,size:s.size||0,type:s.type||"application/octet-stream"})}),M()}catch(e){$(`Failed to upload files: ${e.message}`,!0)}finally{y&&(y.style.display="none"),A.value=""}}});const B=()=>{T.innerHTML=""},m=T.querySelector("#btn-close-create-modal");m&&(m.onclick=B);const q=T.querySelector("#btn-cancel-create-ticket");q&&(q.onclick=B);const I=T.querySelector("#ci-360-create-backdrop");I&&(I.onclick=i=>{i.target===I&&B()});const o=T.querySelector("#btn-submit-create-ticket");o&&(o.onclick=async()=>{const i=T.querySelector("#create-ticket-title")?.value.trim(),e=T.querySelector("#create-ticket-desc")?.value.trim(),s=T.querySelector("#create-ticket-cat")?.value||"Task",u=T.querySelector("#create-ticket-pri")?.value||"Medium",c=Array.from(T.querySelectorAll(".chk-create-emp:checked")).map(D=>D.value),W=T.querySelector("#create-ticket-duedate")?.value||null,Y=T.querySelector("#create-ticket-job")?.value||null,z=T.querySelector("#create-ticket-url")?.value.trim()||"";if(!i){$("Ticket summary / title is required",!0);return}try{o.disabled=!0,o.textContent="Creating...";const D=await Ce("/tickets",{title:i,description:e,category:s,priority:u,assigneeIds:c,assigneeId:c[0]||null,dueDate:W,jobId:Y,linkUrl:z,attachments:C});$(`Ticket ${D.ticketId} created! 🎫`,!1),B(),await yt(),It(),await De(),_t(D._id)}catch(D){$(D.message||"Could not create ticket",!0),o.disabled=!1,o.textContent="Create Ticket 🚀"}})}r._openCreateTicketModal=Dt,r._openTicketDetailModal=_t,r._setJobFilter=async v=>{j.jobId=v||"all";const T=r.querySelector("#ci-360-filter-job");T&&(T.value=j.jobId),Xe(),await De()}}export{An as a,In as b,Cn as i};
