import{c as Oe,k as _,e as y,A as Ta,B as tt,l as at,x as Fa,p as Lt,y as Pa,z as ma,m as Jt,j as $e,C as La,E as za,F as fa,G as ia,H as ha}from"./api-D6hmLVFE.js";const xa={displayName:"Daily Planner",weekStartsOn:1,timezone:"Asia/Kolkata",defaultPriority:"Medium",density:"comfortable",soundEnabled:!0};function Ma(){try{const r=localStorage.getItem("ci360_planner_settings");if(r)return Object.assign({},xa,JSON.parse(r))}catch{}return Object.assign({},xa)}function ja(r){try{localStorage.setItem("ci360_planner_settings",JSON.stringify(r))}catch{}}function Ge(){const r=new Date,a=r.getFullYear(),t=String(r.getMonth()+1).padStart(2,"0"),c=String(r.getDate()).padStart(2,"0");return`${a}-${t}-${c}`}function Kt(r,a){const t=new Date(r+"T00:00:00");t.setDate(t.getDate()+a);const c=t.getFullYear(),k=String(t.getMonth()+1).padStart(2,"0"),b=String(t.getDate()).padStart(2,"0");return`${c}-${k}-${b}`}function _t(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}):"—"}function Ne(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}):"—"}function qa(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short"}):""}function qt(r,a=1){const t=new Date(r+"T00:00:00"),c=t.getDay(),k=(c<a?7:0)+c-a,b=new Date(t);b.setDate(t.getDate()-k);const p=[];for(let E=0;E<7;E++){const l=new Date(b);l.setDate(b.getDate()+E);const Q=l.getFullYear(),q=String(l.getMonth()+1).padStart(2,"0"),N=String(l.getDate()).padStart(2,"0");p.push(`${Q}-${q}-${N}`)}return p}function Ba(){try{const r=window.AudioContext||window.webkitAudioContext;if(!r)return;const a=new r,t=a.currentTime,c=a.createOscillator(),k=a.createGain();c.type="sine",c.frequency.setValueAtTime(523.25,t),c.frequency.exponentialRampToValueAtTime(783.99,t+.15),k.gain.setValueAtTime(.2,t),k.gain.exponentialRampToValueAtTime(.001,t+.35),c.connect(k),k.connect(a.destination),c.start(t),c.stop(t+.35)}catch{}}function un(r,a={}){const{userRole:t="employee",currentUser:c=null,onNavigate:k=null}=a,b=t==="superadmin"||t==="admin",p=String(t||c?.role||"").toLowerCase()==="superadmin";let E=Ma(),l={selectedDate:Ge(),viewMode:"daily",filterStatus:"all",searchQuery:"",groupByEmployee:b,collapsedEmployees:{},selectedCategory:"all",selectedPersonnelId:"all",reportPersonnelId:"all",tasks:[],personnelList:[],clientList:[],loading:!1};Ra(),Q();async function Q(){l.loading=!0,q();try{const n=[Oe("/tasks"),Oe("/personnel").catch(()=>[]),Oe("/clients").catch(()=>[])],[f,w,C]=await Promise.all(n);l.tasks=Array.isArray(f)?f:[],w&&(l.personnelList=Array.isArray(w)?w:[]),C&&(l.clientList=Array.isArray(C)?C:[])}catch(n){_("Failed to load planner tasks: "+n.message,!0)}finally{l.loading=!1,ae()}}function q(){r.innerHTML=`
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
    `}function N(n){return l.tasks.filter(f=>{if(f.isDeleted===!0)return!1;if(b&&l.selectedPersonnelId!=="all"){const A=f.personnelId?._id||f.personnelId,P=String(A)===String(l.selectedPersonnelId),O=Array.isArray(f.coOwners)&&f.coOwners.some($=>{const z=$.personnelId?._id||$.personnelId||$.userId?._id||$.userId;return String(z)===String(l.selectedPersonnelId)});if(!P&&!O)return!1}const w=f.completionDateStr||f.dateStr||(f.dueDate?new Date(f.dueDate).toISOString().slice(0,10):""),C=f.assignedDateStr||(f.assignedDate?new Date(f.assignedDate).toISOString().slice(0,10):"")||(f.createdAt?new Date(f.createdAt).toISOString().slice(0,10):"")||w;if(f.status==="In Progress"){const A=C&&w&&C<=w?C:w||C,P=C&&w&&C<=w?w:C||w;if(A&&P){if(n>=A&&n<=P)return!0}else{if(w&&w===n)return!0;if(C&&C===n)return!0}}return w&&w===n||f.status!=="Completed"&&C&&C===n?!0:!w&&!C?n===Ge():!1})}function V(n,f){if(n.status==="Completed")return!1;const w=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):"");return w?w<f:!1}function X(n,f){const w=n.length,C=n.filter(z=>z.status==="Completed").length,A=n.filter(z=>z.status==="In Progress").length,P=n.filter(z=>z.status==="Pending"||z.status==="Todo").length,O=n.filter(z=>V(z,f)).length,$=w>0?Math.round(C/w*100):0;return{total:w,completed:C,inProgress:A,pending:P,overdue:O,percent:$}}function ae(){const n=Ge(),f=l.selectedDate===n,w=N(l.selectedDate),C=X(w,n);r.innerHTML=`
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
              <h1 class="ci360-planner-heading">${y(E.displayName||"Daily Planner")}</h1>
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

            <button type="button" class="ci360-today-btn ${f?"is-current":""}" id="btnJumpToday">
              Today
            </button>
          </div>

          <!-- Superadmin Team Filter -->
          ${b?`
            <div class="ci360-team-filter-wrap">
              <label for="admTeamSelect" class="ci360-label-inline">Team:</label>
              <select id="admTeamSelect" class="ci360-select-inline">
                <option value="all" ${l.selectedPersonnelId==="all"?"selected":""}>All Team Members</option>
                ${l.personnelList.map(A=>`
                  <option value="${A._id}" ${l.selectedPersonnelId===String(A._id)?"selected":""}>
                    ${y(A.name)} (${y(A.department||A.role||"Team")})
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
          ${Ie(w,C)}
        </main>

      </div>
    `,pt(),At()}function Ie(n,f){return l.viewMode==="weekly"?ct():l.viewMode==="report"?Ue():Ye(n,f)}function Ye(n,f){const w=Ge(),C=l.selectedDate<w;let A=n;if(l.filterStatus==="pending"?A=A.filter($=>$.status==="Pending"||$.status==="Todo"):l.filterStatus==="in_progress"?A=A.filter($=>$.status==="In Progress"):l.filterStatus==="completed"?A=A.filter($=>$.status==="Completed"):l.filterStatus==="overdue"?A=A.filter($=>V($,w)):l.filterStatus==="recent"&&(A=[...n].sort(($,z)=>new Date(z.updatedAt||z.createdAt||0)-new Date($.updatedAt||$.createdAt||0))),l.searchQuery){const $=l.searchQuery.toLowerCase().trim();A=A.filter(z=>{const B=(z.title||"").toLowerCase(),g=(z.description||"").toLowerCase(),M=(z.category||"").toLowerCase(),I=(z.clientName||"").toLowerCase(),o=(z.personnelId?.name||z.userId?.name||"").toLowerCase(),i=(z.createdByName||z.createdBy?.name||(z.createdBy?.email?z.createdBy.email.split("@")[0]:"")).toLowerCase(),e=Array.isArray(z.coOwners)?z.coOwners.map(h=>(h.name||"").toLowerCase()).join(" "):"",s=(z.clientId?.name||z.jobId?.clientId?.name||"").toLowerCase();return B.includes($)||g.includes($)||M.includes($)||I.includes($)||o.includes($)||i.includes($)||e.includes($)||s.includes($)})}l.filterStatus!=="recent"&&A.sort(($,z)=>{if($.status==="Completed"&&z.status!=="Completed")return 1;if($.status!=="Completed"&&z.status==="Completed")return-1;const B={Urgent:0,High:1,Medium:2,Low:3};return(B[$.priority]||2)-(B[z.priority]||2)});const P=new Map;A.forEach($=>{let z="unassigned",B="Unassigned / Team",g="",M="";$.personnelId&&typeof $.personnelId=="object"&&$.personnelId._id?(z=String($.personnelId._id),B=$.personnelId.name||"Team Member",M=$.personnelId.role||"Personnel",g=$.personnelId.department||""):$.userId&&typeof $.userId=="object"&&$.userId._id?(z=String($.userId._id),B=$.userId.name||"User",M=$.userId.role||"Member"):($.createdByName||$.createdBy&&$.createdBy.name)&&(B=$.createdByName||$.createdBy.name,z="creator_"+B.toLowerCase().replace(/[^a-z0-9]/g,"_"),M="Creator"),P.has(z)||P.set(z,{key:z,name:B,department:g,role:M,tasks:[]}),P.get(z).tasks.push($)});const O=Array.from(P.values()).sort(($,z)=>$.key==="unassigned"?1:z.key==="unassigned"?-1:$.name.localeCompare(z.name));return`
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
            ${b?`
              <div class="ci360-admin-emp-controls" style="display:flex;align-items:center;gap:6px;">
                <button type="button" class="filter-pill ${l.groupByEmployee?"active":""}" id="btnToggleEmpGrouping" title="Group and collapse tasks by employee">
                  👥 ${l.groupByEmployee?"By Employee":"Flat List"}
                </button>
                ${l.groupByEmployee&&O.length>0?`
                  <button type="button" class="filter-pill" id="btnExpandAllEmp" title="Expand all employee tasks">⊞ Expand</button>
                  <button type="button" class="filter-pill" id="btnCollapseAllEmp" title="Collapse all employee tasks">⊟ Collapse</button>
                `:""}
              </div>
            `:""}

            <!-- Search Bar with employee search support -->
            <div class="ci360-search-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" id="plannerTaskSearchInp" placeholder="Search tasks, client name, employee or co-owner..." value="${y(l.searchQuery)}">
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
          ${A.length===0?it(C):b&&l.groupByEmployee?`
              <div class="ci360-emp-groups-container">
                ${O.map($=>{const z=!!l.collapsedEmployees[$.key],B=$.tasks.filter(o=>o.status==="Completed").length,g=$.tasks.filter(o=>o.status==="In Progress").length,M=$.tasks.filter(o=>o.status==="Pending"||o.status==="Todo").length,I=$.tasks.length>0?Math.round(B/$.tasks.length*100):0;return`
                    <div class="ci360-emp-group-card ${z?"is-collapsed":""}" data-emp-key="${$.key}">
                      <div class="ci360-emp-group-header" data-action="toggle-emp-group" data-emp-key="${$.key}" role="button" tabindex="0">
                        <div class="emp-group-left">
                          <span class="emp-collapse-icon">${z?"▶":"▼"}</span>
                          <div class="emp-avatar">${y(($.name||"U").charAt(0).toUpperCase())}</div>
                          <div class="emp-info">
                            <span class="emp-name">${y($.name)}</span>
                            ${$.department||$.role?`<span class="emp-subtitle">${y($.department?$.department+" · "+$.role:$.role)}</span>`:""}
                          </div>
                        </div>

                        <div class="emp-group-right">
                          <span class="emp-stat-pill total">${$.tasks.length} ${$.tasks.length===1?"task":"tasks"}</span>
                          <span class="emp-stat-pill done">${B} done</span>
                          ${g>0?`<span class="emp-stat-pill in-prog">${g} in progress</span>`:""}
                          ${M>0?`<span class="emp-stat-pill pending">${M} pending</span>`:""}
                          <div class="emp-mini-bar-wrap" title="${I}% completed">
                            <div class="emp-mini-bar-fill" style="width:${I}%;"></div>
                          </div>
                        </div>
                      </div>

                      ${z?"":`
                        <div class="ci360-emp-group-body">
                          <div class="ci360-task-list">
                            ${$.tasks.map(o=>Ct(o,w)).join("")}
                          </div>
                        </div>
                      `}
                    </div>
                  `}).join("")}
              </div>
            `:`
              <div class="ci360-task-list">
                ${A.map($=>Ct($,w)).join("")}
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
    `}function dt(n,f=""){const w=(n.personnelId?.name||n.userId?.name||"").trim(),C=(n.createdByName||n.createdBy?.name||(n.createdBy?.email?n.createdBy.email.split("@")[0]:"")).trim(),A=String(n.createdBy?.role||"").toLowerCase(),P=A==="superadmin"||A==="admin"||/^super\s*admin$/i.test(C);return w&&P?w:C||w||f}function Ct(n,f){const w=n.status==="Completed",C=V(n,f),A=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):f),P=n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):"")||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):""),O=n.status==="In Progress"&&P&&A&&P!==A,$=`pri-${(n.priority||"medium").toLowerCase()}`,z=`status-${(n.status||"pending").toLowerCase().replace(/\s+/g,"-")}`,B=dt(n);return`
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
            <span class="ci360-task-title">${y(n.title)}</span>
          </div>

          ${n.description?`
            <div class="ci360-task-desc">${y(n.description)}</div>
          `:""}

          <!-- Metadata Badges -->
          <div class="ci360-task-badges">
            <!-- Priority Badge -->
            <span class="ci360-badge ${$}">
              <span class="badge-dot"></span>
              ${y(n.priority||"Medium")}
            </span>

            <!-- Status Badge -->
            <span class="ci360-badge ${z}">
              ${y(n.status||"Pending")}
            </span>

            <!-- Completion Date / Date Span Badge (Always Visible & Prominent) -->
            ${O?`
              <span class="ci360-badge completion-badge" style="background:rgba(59,130,246,0.15);color:#3b82f6;border-color:rgba(59,130,246,0.3);" title="In Progress from ${Ne(P)} to ${Ne(A)}">
                📅 ${Ne(P)} ➔ Due: ${Ne(A)}
              </span>
            `:`
              <span class="ci360-badge completion-badge" title="Target Completion Date: ${A}">
                📅 Due: ${Ne(A)}
              </span>
            `}

            <!-- Date Changed / Rescheduled Badge (prominently shown when date is changed) -->
            ${n.rescheduledFrom&&n.rescheduledFrom!==A?`
              <span class="ci360-badge date-changed-badge" title="Rescheduled from ${Ne(n.rescheduledFrom)} to ${Ne(A)} (${n.dateChangeCount||1} change${(n.dateChangeCount||1)>1?"s":""})">
                🔄 Date Changed: ${Ne(n.rescheduledFrom)} ➔ ${Ne(A)}
              </span>
            `:""}

            <!-- Added By Badge (Shows Who Created the Task) -->
            ${B?`
              <span class="ci360-badge creator-badge" title="Created / Added by: ${y(B)}">
                ✍️ Added by: ${y(B)}
              </span>
            `:""}

            <!-- Category (Hide if empty or General) -->
            ${n.category&&n.category.trim()&&!["general","#general"].includes(n.category.trim().toLowerCase())?`
              <span class="ci360-badge category-badge">
                #${y(n.category.replace(/^#/,""))}
              </span>
            `:""}

            <!-- Overdue Warning -->
            ${C?`
              <span class="ci360-badge overdue-badge">
                ⚠️ Past Due
              </span>
            `:""}

            <!-- Superadmin assigned employee name (if different from addedByName) -->
            ${b&&(n.personnelId?.name||n.userId?.name)&&(n.personnelId?.name||n.userId?.name)!==B?`
              <span class="ci360-badge personnel-badge" title="Assigned Employee">
                👤 Assigned: ${y(n.personnelId?.name||n.userId?.name)}
              </span>
            `:""}

            <!-- Co-Owners Badge (Multiple People) -->
            ${Array.isArray(n.coOwners)&&n.coOwners.length>0?`
              <span class="ci360-badge coowner-badge" style="background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);" title="Co-Owners: ${n.coOwners.map(g=>g.name).filter(Boolean).join(", ")}">
                👥 Co-Owners: ${y(n.coOwners.map(g=>g.name).filter(Boolean).join(", "))}
              </span>
            `:""}

            <!-- Client Badge -->
            ${n.clientName||n.clientId?.name||n.jobId?.clientId?.name?`
              <span class="ci360-badge client-badge" style="background:rgba(16,185,129,0.1);color:#10b981;border:1px solid rgba(16,185,129,0.25);" title="Client: ${y(n.clientName||n.clientId?.name||n.jobId?.clientId?.name)}">
                🏢 ${y(n.clientName||n.clientId?.name||n.jobId?.clientId?.name)}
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
          ${Array.isArray(n.attachments)&&n.attachments.some(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i))?`
            <div class="ci360-task-thumb-strip">
              ${n.attachments.filter(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).slice(0,6).map(g=>`
                <div class="ci360-att-thumb-box btn-preview-task-att" data-url="${y(g.url)}" data-name="${y(g.name)}" title="${y(g.name)}">
                  <img src="${y(g.url)}" alt="${y(g.name)}" loading="lazy" />
                </div>
              `).join("")}
              ${n.attachments.filter(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length>6?`
                <span class="att-more-count">+${n.attachments.filter(g=>g.type&&g.type.startsWith("image/")||g.name&&g.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length-6} more</span>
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
    `}function ct(){const n=qt(l.selectedDate,E.weekStartsOn),f=Ne(n[0]),w=Ne(n[6]),C=Ge(),A=n.flatMap(z=>N(z)),P=new Map;A.forEach(z=>{const B=z._id?String(z._id):JSON.stringify(z);P.set(B,z)});const O=Array.from(P.values()),$=X(O,C);return`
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
          ${n.map(z=>{const B=z===C,g=z===l.selectedDate,M=N(z),I=X(M,C),o=new Date(z+"T00:00:00"),i=o.toLocaleDateString("en-US",{weekday:"short"}),e=o.toLocaleDateString("en-US",{weekday:"long"}),s=o.toLocaleDateString("en-US",{month:"short"}),h=o.getDate();return`
              <div class="ci360-weekly-day-card ${B?"is-today":""} ${g?"is-selected":""}" data-date="${z}">
                
                <!-- Day Card Header -->
                <div class="weekly-day-header ${B?"today-banner":""}">
                  <div class="day-badge-box">
                    <span class="day-badge-name">${i}</span>
                    <span class="day-badge-num">${h}</span>
                  </div>
                  <div class="day-header-meta">
                    <div class="day-full-name">${e}, ${s} ${h}</div>
                    <div class="day-header-stats-row">
                      <span class="day-done-label">${I.completed}/${I.total} Done</span>
                      <div class="day-progress-track">
                        <div class="day-progress-bar" style="width: ${I.percent}%"></div>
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
                  `:M.map(S=>{const m=S.status==="Completed",H=(S.priority||"medium").toLowerCase(),K=S.priority?S.priority.charAt(0).toUpperCase()+S.priority.slice(1).toLowerCase():"Medium";return`
                      <div class="weekly-task-item ${m?"done":""}" data-id="${S._id}">
                        <button type="button" class="weekly-check-btn ${m?"checked":""}" data-action="toggle" data-id="${S._id}" title="Mark ${m?"Incomplete":"Complete"}">
                          ${m?`
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          `:""}
                        </button>
                        <span class="weekly-task-title ${m?"strike":""}" data-action="edit" data-id="${S._id}" title="${y(S.title)}">
                          ${y(S.title)}
                        </span>
                        <span class="weekly-pri-badge pri-${H}">
                          ${K}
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
                  <div class="glance-m-val">${$.total}</div>
                  <div class="glance-m-lbl">Total Tasks</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon completed">✅</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${$.completed}</div>
                  <div class="glance-m-lbl">Completed</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon in-progress">🔄</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${$.inProgress}</div>
                  <div class="glance-m-lbl">In Progress</div>
                </div>
              </div>
              <div class="glance-metric-item">
                <span class="glance-m-icon pending">⏳</span>
                <div class="glance-m-data">
                  <div class="glance-m-val">${$.pending}</div>
                  <div class="glance-m-lbl">Pending</div>
                </div>
              </div>
            </div>

            <div class="glance-footer">
              <div class="glance-progress-track">
                <div class="glance-progress-bar" style="width: ${$.percent}%"></div>
              </div>
              <div class="glance-progress-caption">
                ${$.completed} / ${$.total} Tasks (${$.percent}% Complete)
              </div>
            </div>
          </div>

        </div>

      </div>
    `}function Ue(){const n=qt(l.selectedDate,E.weekStartsOn),f=_t(n[0]),w=_t(n[6]),C=Ge(),A=l.reportPersonnelId||"all",P=l.personnelList.find(o=>String(o._id)===String(A)),O=P?P.name:"",$=l.tasks.filter(o=>{if(o.isDeleted===!0)return!1;const i=o.completionDateStr||o.dateStr||(o.dueDate?new Date(o.dueDate).toISOString().slice(0,10):""),e=o.assignedDateStr||(o.assignedDate?new Date(o.assignedDate).toISOString().slice(0,10):"")||i;if(!(o.status==="In Progress"&&e&&i?n.some(h=>h>=e&&h<=i):n.includes(i)||n.includes(e)))return!1;if(A!=="all"){const h=String(o.personnelId?._id||o.personnelId||""),S=Array.isArray(o.coOwners)&&o.coOwners.some(m=>String(m.personnelId?._id||m.personnelId||m.userId?._id||m.userId||"")===String(A));return h===String(A)||S}return!0}),z=$.length,B=$.filter(o=>o.status==="Completed").length,g=$.filter(o=>o.status==="In Progress").length,M=z>0?Math.round(B/z*100):0,I={Urgent:0,High:0,Medium:0,Low:0};return $.forEach(o=>{const i=o.priority||"Medium";I[i]!==void 0&&I[i]++}),`
      <div class="ci360-report-section">
        
        <div class="ci360-report-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <h2 style="font-size:22px;margin:0 0 4px">Weekly Productivity Report</h2>
            <div style="font-size:13px;color:var(--text-3);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>Week Period: ${f} – ${w}</span>
              ${A!=="all"&&O?`
                <span class="badge blue" style="font-size:11.5px;padding:2px 8px;font-weight:700;">👤 Employee: ${y(O)}</span>
              `:`
                <span class="badge gray" style="font-size:11.5px;padding:2px 8px;font-weight:600;">👥 All Team Members</span>
              `}
            </div>
          </div>

          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
            ${b?`
              <div style="display:inline-flex;align-items:center;gap:6px;">
                <label for="selectWeeklyReportEmployee" style="font-size:12px;font-weight:700;color:var(--text-2);white-space:nowrap;">Whose Report:</label>
                <select id="selectWeeklyReportEmployee" class="input" style="padding:6px 12px;font-size:12.5px;font-weight:600;min-width:180px;height:36px;border-radius:var(--r-md);background:var(--bg-surface);color:var(--text-1);border:1px solid var(--border-sm);">
                  <option value="all" ${A==="all"?"selected":""}>👥 All Team Members</option>
                  ${l.personnelList.map(o=>`
                    <option value="${o._id}" ${String(o._id)===String(A)?"selected":""}>
                      👤 ${y(o.name)} (${y(o.department||o.role||"Member")})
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
            <span class="value" style="font-size:28px;color:var(--green-500)">${B}</span>
          </div>
          <div class="card kpi">
            <span class="label">In Progress</span>
            <span class="value" style="font-size:28px;color:var(--amber-500)">${g}</span>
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
                ${n.map(o=>{const i=N(o),e=X(i,C);return`
                    <tr>
                      <td><strong>${qa(o)}</strong></td>
                      <td>${Ne(o)}</td>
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
    `}function pt(){const n=document.getElementById("btnViewDaily"),f=document.getElementById("btnViewWeekly"),w=document.getElementById("btnViewReport");n&&(n.onclick=()=>{l.viewMode="daily",ae()}),f&&(f.onclick=()=>{l.viewMode="weekly",ae()}),w&&(w.onclick=()=>{l.viewMode="report",ae()});const C=document.getElementById("btnPrevDay"),A=document.getElementById("btnNextDay"),P=document.getElementById("btnJumpToday"),O=document.getElementById("hiddenDateInput"),$=document.getElementById("datePickerBadge");C&&(C.onclick=()=>{l.selectedDate=Kt(l.selectedDate,-1),ae()}),A&&(A.onclick=()=>{l.selectedDate=Kt(l.selectedDate,1),ae()}),P&&(P.onclick=()=>{l.selectedDate=Ge(),ae()}),$&&O&&($.onclick=()=>{try{typeof O.showPicker=="function"?O.showPicker():O.focus()}catch{O.focus()}},O.onchange=m=>{m.target.value&&(l.selectedDate=m.target.value,ae())});const z=document.getElementById("admTeamSelect");z&&(z.onchange=m=>{l.selectedPersonnelId=m.target.value,ae()});const B=document.getElementById("btnOpenAddTaskModal");B&&(B.onclick=()=>{if(!p&&l.selectedDate<Ge()){_("Cannot add tasks on previous dates. Please select Today or a future date to schedule a new task.",!0);return}Be()});const g=document.getElementById("btnOpenRecentModal");g&&(g.onclick=()=>{he()});const M=document.getElementById("btnPlannerActionsMenu"),I=document.getElementById("plannerActionsDropdown");M&&I&&(M.onclick=m=>{m.stopPropagation(),I.classList.toggle("hidden")},document.addEventListener("click",m=>{!I.contains(m.target)&&m.target!==M&&I.classList.add("hidden")}));const o=document.getElementById("btnActionImport");o&&(o.onclick=()=>{I?.classList.add("hidden"),gt()});const i=document.getElementById("btnActionExportPng");i&&(i.onclick=()=>{I?.classList.add("hidden"),Ae()});const e=document.getElementById("btnActionExportPdf");e&&(e.onclick=()=>{I?.classList.add("hidden"),rt()});const s=document.getElementById("btnActionAdminReport");s&&(s.onclick=()=>{I?.classList.add("hidden"),ut()});const h=document.getElementById("btnActionBackup");h&&(h.onclick=()=>{I?.classList.add("hidden"),F()});const S=document.getElementById("btnActionSettings");S&&(S.onclick=()=>{I?.classList.add("hidden"),Z()})}function At(n){if(l.viewMode==="daily"){document.querySelectorAll(".filter-pill").forEach(e=>{e.onclick=()=>{l.filterStatus=e.dataset.f,ae()}});const f=document.getElementById("plannerTaskSearchInp");f&&(f.oninput=e=>{const s=e.target.value;l.searchQuery=s;const h=e.target.selectionStart;ae();const S=document.getElementById("plannerTaskSearchInp");if(S&&(S.focus(),h!==null))try{S.setSelectionRange(h,h)}catch{}});const w=document.getElementById("btnClearSearch");w&&(w.onclick=()=>{l.searchQuery="",ae()});const C=document.getElementById("btnFocusAddTask");C&&(C.onclick=()=>{Be(null,l.selectedDate)});const A=document.getElementById("btnEmptyStateAddTask");A&&(A.onclick=()=>{Be(null,l.selectedDate)});const P=document.getElementById("quickAddTitleInp"),O=document.getElementById("quickAddCompletionDate"),$=document.getElementById("quickAddPriority"),z=document.getElementById("quickAddCategory"),B=document.getElementById("btnQuickAddSubmit"),g=async()=>{const e=Ge();if(!p&&l.selectedDate<e){_("Cannot add tasks on previous dates. You can only view, edit, or mark existing tasks complete.",!0);return}const s=(P?.value||"").trim();if(!s){_("Please enter a task title",!0),P?.focus();return}const h=(O?.value||"").trim()||l.selectedDate;if(!p&&h<e){_("Cannot set completion date on a previous date.",!0);return}try{const S={title:s,assignedDate:l.selectedDate,assignedDateStr:l.selectedDate,dateStr:h,completionDate:h,completionDateStr:h,dueDate:h,priority:$?.value||E.defaultPriority,category:z?.value&&!["general","#general"].includes(z.value.toLowerCase())?z.value:"",status:"Pending"};if(b){const H=document.getElementById("quickAddAssignee")?.value;H==="all"?(S.assignAll=!0,S.personnelId="all"):H==="me"||!H?S.personnelId=null:H?S.personnelId=H:l.selectedPersonnelId!=="all"&&(S.personnelId=l.selectedPersonnelId)}const m=await $e("/tasks",S);l.tasks.unshift(m),_("Task added to today's focus! ✨"),P&&(P.value="",P.focus()),ae()}catch(S){_(S.message,!0)}};B&&(B.onclick=g),P&&(P.onkeydown=e=>{e.key==="Enter"&&g()}),document.querySelectorAll('[data-action="toggle-emp-group"]').forEach(e=>{e.onclick=()=>{const s=e.dataset.empKey;l.collapsedEmployees[s]=!l.collapsedEmployees[s],ae()}});const M=document.getElementById("btnToggleEmpGrouping");M&&(M.onclick=()=>{l.groupByEmployee=!l.groupByEmployee,ae()});const I=document.getElementById("btnExpandAllEmp");I&&(I.onclick=()=>{l.collapsedEmployees={},ae()});const o=document.getElementById("btnCollapseAllEmp");o&&(o.onclick=()=>{document.querySelectorAll(".ci360-emp-group-card").forEach(e=>{const s=e.dataset.empKey;s&&(l.collapsedEmployees[s]=!0)}),ae()});const i=document.getElementById("btnEmptyStateImport");i&&(i.onclick=()=>gt())}if(l.viewMode==="weekly"){const f=document.getElementById("btnPrevWeek"),w=document.getElementById("btnNextWeek"),C=document.getElementById("btnThisWeek");f&&(f.onclick=()=>{l.selectedDate=Kt(l.selectedDate,-7),ae()}),w&&(w.onclick=()=>{l.selectedDate=Kt(l.selectedDate,7),ae()}),C&&(C.onclick=()=>{l.selectedDate=Ge(),ae()}),document.querySelectorAll(".day-col-header").forEach(A=>{A.onclick=()=>{l.selectedDate=A.dataset.date,l.viewMode="daily",ae()}}),document.querySelectorAll('[data-action="add-day"]').forEach(A=>{A.onclick=()=>{Be(null,A.dataset.date)}})}if(l.viewMode==="report"){const f=document.getElementById("selectWeeklyReportEmployee");f&&(f.onchange=A=>{l.reportPersonnelId=A.target.value,ae()});const w=document.getElementById("btnDownloadWeeklyPdf");w&&(w.onclick=()=>rt({personnelId:l.reportPersonnelId||"all"}));const C=document.getElementById("btnOpenAdminReportModal");C&&(C.onclick=()=>ut())}r.querySelectorAll('[data-action="toggle"]').forEach(f=>{f.onclick=async w=>{w.stopPropagation();const C=f.dataset.id;await Je(C)}}),r.querySelectorAll('[data-action="edit"]').forEach(f=>{f.onclick=w=>{w.stopPropagation();const C=f.dataset.id,A=l.tasks.find(P=>P._id===C);A&&Be(A)}}),r.querySelectorAll('[data-action="delete"]').forEach(f=>{f.onclick=async w=>{w.stopPropagation();const C=f.dataset.id;await vt(C)}}),r.querySelectorAll(".btn-preview-task-att").forEach(f=>{f.onclick=w=>{w.stopPropagation();const C=f.dataset.url,A=f.dataset.name;C&&Ta({url:C,name:A})}}),r.querySelectorAll(".btn-view-task-atts").forEach(f=>{f.onclick=w=>{w.stopPropagation();const C=f.dataset.id,A=l.tasks.find(P=>P._id===C);A&&Be(A)}})}async function Je(n){const f=l.tasks.find(C=>C._id===n);if(!f)return;const w=f.status!=="Completed";try{const C=await tt(`/tasks/${n}/toggle`,{}),A=l.tasks.findIndex(P=>P._id===n);A!==-1&&(l.tasks[A]=C),w?(E.soundEnabled&&Ba(),_("Task marked as completed! 🎉")):_("Task reopened as pending."),ae()}catch(C){_(C.message,!0)}}async function vt(n){const f=l.tasks.find(w=>w._id===n);if(f&&confirm(`Are you sure you want to remove "${f.title}" from your planner?
(It will be safely retained in the database archive.)`))try{await at(`/tasks/${n}`),l.tasks=l.tasks.filter(w=>w._id!==n),_("Task removed from planner (safely stored in database archive)"),ae()}catch(w){_(w.message,!0)}}function qe(n,f){const w=document.querySelector(".ci360-emoji-palette");if(w){const o=w._ownerBtn===n;if(w.remove(),o)return}const C=[{name:"Work & Tasks",icon:"🚀",emojis:["✅","🔥","🚀","🎯","📌","💼","📊","📈","⚡","💡","⏰","📅","🏆","⭐","📝","📎","🔗","⚠️","❗","🔍","📣","🛠️","🎨","🎬"]},{name:"Smileys",icon:"😀",emojis:["😀","😃","😄","😁","😅","😂","😊","😇","🙂","😉","😍","🥰","😎","🤔","🥳","🤩","😴","🤯","🙏","👍","👎","👏","🙌","💪"]},{name:"Team & Break",icon:"☕",emojis:["🤝","👀","💬","🎉","🎊","💯","🌟","☕","🍕","🎂","❤️","💙","💚","💛","🧡","💜","✔️","❌","⏳","🔄","📍","🗂️","🧾","💰"]}];let A=0;const P=document.createElement("div");P.className="ci360-emoji-palette",P._ownerBtn=n;function O(){const o=C[A];P.innerHTML=`
        <div class="ci360-emoji-tabs">
          ${C.map((i,e)=>`
            <button type="button" class="ci360-emoji-tab ${e===A?"active":""}" data-cat="${e}" title="${i.name}">${i.icon}</button>
          `).join("")}
        </div>
        <div class="ci360-emoji-grid">
          ${o.emojis.map(i=>`
            <button type="button" class="ci360-emoji-cell" data-emoji="${i}">${i}</button>
          `).join("")}
        </div>
      `,P.querySelectorAll(".ci360-emoji-tab").forEach(i=>{i.onclick=e=>{e.stopPropagation(),A=Number(i.dataset.cat)||0,O()}}),P.querySelectorAll(".ci360-emoji-cell").forEach(i=>{i.onclick=e=>{e.stopPropagation();const s=i.dataset.emoji;if(f&&s){const h=f.value||"",S=typeof f.selectionStart=="number"?f.selectionStart:h.length,m=typeof f.selectionEnd=="number"?f.selectionEnd:h.length;f.value=h.slice(0,S)+s+h.slice(m);const H=S+s.length;f.focus(),typeof f.setSelectionRange=="function"&&f.setSelectionRange(H,H)}P.remove(),document.removeEventListener("mousedown",I)}})}O(),document.body.appendChild(P);const $=n.getBoundingClientRect(),z=264,B=215;let g=$.right-z;g<10&&(g=10),g+z>window.innerWidth-10&&(g=window.innerWidth-z-10);let M=$.bottom+6;M+B>window.innerHeight-10&&(M=Math.max(10,$.top-B-6)),P.style.left=`${g}px`,P.style.top=`${M}px`;function I(o){!P.contains(o.target)&&o.target!==n&&!n.contains(o.target)&&(P.remove(),document.removeEventListener("mousedown",I))}setTimeout(()=>document.addEventListener("mousedown",I),0)}function Be(n=null,f=null){const w=!!n,C=Ge(),A=n?n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):"")||n.dateStr||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):l.selectedDate):f&&f>=C?f:l.selectedDate>=C?l.selectedDate:C;n?n.completionDateStr||n.dueDate&&new Date(n.dueDate).toISOString().slice(0,10):f&&f>=C||l.selectedDate>=C&&l.selectedDate;const P=`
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
              <input type="text" id="taskTitle" class="input" placeholder="e.g. Prepare client deck for review" value="${y(n?.title||"")}" style="padding-right:40px;" required autofocus>
              <button type="button" id="btnTaskTitleEmoji" class="ci360-emoji-btn" title="Add Emoji to Task Title">😀</button>
            </div>
          </div>

          <!-- Description -->
          <div class="form-group">
            <label for="taskDesc">Description / Notes</label>
            <div class="ci360-emoji-input-wrap">
              <textarea id="taskDesc" class="input" rows="3" placeholder="Key deliverables, context, or checklist details..." style="padding-right:40px;">${y(n?.description||"")}</textarea>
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
              <input type="text" id="taskClientName" class="input" list="clientOptions" placeholder="Enter or select client name..." value="${y(n?.clientName||(n?.category&&n.category!=="General"?n.category:""))}">
              <datalist id="clientOptions">
                ${(l.clientList||[]).map(j=>`<option value="${y(j.name)}">`).join("")}
                <option value="Internal CI">
              </datalist>
            </div>
          </div>

          <!-- Superadmin Assign To -->
          ${b?`
            <div class="form-group">
              <label for="taskAssignee">Primary Assignee / Owner</label>
              <select id="taskAssignee" class="input">
                <option value="me" ${!n||!n?.personnelId&&!n?.assignAll?"selected":""}>Myself (Admin)</option>
                <option value="all" ${n?.assignAll?"selected":""}>Assign to All Active Team Members</option>
                ${l.personnelList.map(j=>{const ee=n?.personnelId?._id===j._id||n?.personnelId===j._id;return`<option value="${j._id}" ${ee?"selected":""}>👤 ${y(j.name)} (${y(j.department||j.role||"Member")})</option>`}).join("")}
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
              ${l.personnelList.map(j=>`
                <option value="${j._id}">+ 👤 ${y(j.name)} (${y(j.department||j.role||"Member")})</option>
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
    `,O=Lt(P),$=O.querySelector("#taskForm"),z=O.querySelector("#btnModalClose"),B=O.querySelector("#btnCancelModal"),g=O.querySelector("#btnModalDeleteTask"),M=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(j=>j.remove()),O.remove()};z&&(z.onclick=M),B&&(B.onclick=M);const I=O.querySelector("#taskTitle"),o=O.querySelector("#taskDesc"),i=O.querySelector("#btnTaskTitleEmoji"),e=O.querySelector("#btnTaskDescEmoji");i&&I&&(i.onclick=j=>{j.preventDefault(),j.stopPropagation(),qe(i,I)}),e&&o&&(e.onclick=j=>{j.preventDefault(),j.stopPropagation(),qe(e,o)}),g&&n&&(g.onclick=async()=>{M(),await vt(n._id)});let s=[];n&&Array.isArray(n.coOwners)&&(s=n.coOwners.map(j=>({personnelId:j.personnelId?._id||j.personnelId||null,userId:j.userId?._id||j.userId||null,name:j.name||j.personnelId?.name||"",role:j.role||j.personnelId?.role||"",department:j.department||j.personnelId?.department||""})).filter(j=>j.personnelId||j.name));const h=O.querySelector("#coOwnersSelectedContainer"),S=O.querySelector("#taskCoOwnerSelect"),m=O.querySelector("#taskCoOwnerSearchInput"),H=O.querySelector("#taskCoOwnerClearBtn"),K=O.querySelector("#taskCoOwnerDropdownResults"),R=O.querySelector("#coOwnersCountBadge"),L=()=>{R&&(s.length>0?(R.textContent=String(s.length),R.style.display="inline-block"):R.style.display="none")},ie=j=>{if(!j||!j._id)return;s.some(ye=>String(ye.personnelId)===String(j._id))||(s.push({personnelId:j._id,name:j.name,role:j.role||"",department:j.department||""}),fe()),m&&(m.value="",H&&(H.style.display="none"),oe(""),m.focus())},fe=()=>{if(h){if(L(),s.length===0){h.innerHTML='<span style="font-size:11.5px;color:var(--text-4);font-style:italic;">No co-owners added yet</span>';return}h.innerHTML=s.map((j,ee)=>`
        <span class="co-owner-chip" style="display:inline-flex;align-items:center;gap:6px;background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);border-radius:16px;padding:3px 10px;font-size:12px;font-weight:600;">
          👤 ${y(j.name)}
          <button type="button" class="btn-remove-co" data-idx="${ee}" style="background:transparent;border:none;color:var(--accent);cursor:pointer;font-size:14px;line-height:1;padding:0;margin-left:2px;font-weight:bold;" title="Remove co-owner">×</button>
        </span>
      `).join(""),h.querySelectorAll(".btn-remove-co").forEach(j=>{j.onclick=()=>{const ee=parseInt(j.dataset.idx,10);s.splice(ee,1),fe(),K&&K.style.display!=="none"&&oe(m?m.value:"")}})}},oe=(j="")=>{if(!K)return;const ee=(j||"").toLowerCase().trim(),ye=Array.isArray(l.personnelList)?l.personnelList:[],W=ye.filter(re=>{if(!ee)return!0;const xe=(re.name||"").toLowerCase(),le=(re.department||"").toLowerCase(),me=(re.role||"").toLowerCase(),ge=(re.email||"").toLowerCase();return xe.includes(ee)||le.includes(ee)||me.includes(ee)||ge.includes(ee)});if(W.length===0){K.innerHTML=`
          <div style="padding:14px 16px;font-size:12px;color:var(--text-3);text-align:center;">
            🔍 No team members found matching "<strong>${y(ee)}</strong>"
          </div>
        `,K.style.display="block";return}K.innerHTML=W.map(re=>{const xe=s.some(me=>String(me.personnelId)===String(re._id)),le=(re.name||"U").charAt(0).toUpperCase();return`
          <div class="co-owner-result-item ${xe?"already-added":""}" data-id="${re._id}">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <span style="width:26px;height:26px;border-radius:50%;background:rgba(0,112,243,0.12);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;">
                ${le}
              </span>
              <div style="min-width:0;flex:1;">
                <div style="font-weight:600;font-size:12.5px;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  ${y(re.name)}
                </div>
                <div style="font-size:11px;color:var(--text-3);">
                  ${y(re.department||re.role||"Member")}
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
        `}).join(""),K.querySelectorAll(".co-owner-result-item:not(.already-added)").forEach(re=>{re.onclick=xe=>{xe.stopPropagation();const le=re.dataset.id,me=ye.find(ge=>String(ge._id)===String(le));me&&ie(me)}}),K.style.display="block"};fe(),m&&(m.onfocus=()=>{oe(m.value)},m.oninput=j=>{const ee=j.target.value;H&&(H.style.display=ee?"block":"none"),oe(ee)},m.onkeydown=j=>{if(j.key==="Escape")K&&(K.style.display="none");else if(j.key==="Enter"){j.preventDefault();const ee=Array.isArray(l.personnelList)?l.personnelList:[],ye=(m.value||"").toLowerCase().trim(),W=ee.find(re=>s.some(le=>String(le.personnelId)===String(re._id))?!1:ye?(re.name||"").toLowerCase().includes(ye)||(re.department||"").toLowerCase().includes(ye):!0);W&&ie(W)}}),H&&(H.onclick=j=>{j.stopPropagation(),m&&(m.value="",m.focus()),H.style.display="none",oe("")});const ne=j=>{const ee=O.querySelector(".co-owner-search-box-wrap");ee&&!ee.contains(j.target)&&K&&(K.style.display="none")};O.addEventListener("click",ne),S&&(S.onchange=()=>{const j=S.value;if(!j)return;const ee=l.personnelList.find(ye=>String(ye._id)===String(j));ee&&ie(ee),S.value=""}),Pa("task-attachments-uploader",{existing:Array.isArray(n?.attachments)?n.attachments:[]});const pe=async j=>{const ee=j.clipboardData?.items;if(!ee||!ee.length)return;const ye=[];for(let W=0;W<ee.length;W++)if(ee[W].type&&ee[W].type.startsWith("image/")){const re=ee[W].getAsFile();if(re){const xe=re.type.split("/")[1]||"png",me=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),ge=new File([re],`screenshot-${me}.${xe}`,{type:re.type});ye.push(ge)}}if(ye.length>0){j.preventDefault(),_(`Pasting ${ye.length} screenshot(s)... 📸`);for(const W of ye)try{const re=await La(W);if(re){const xe=ma("task-attachments-uploader");za("task-attachments-uploader",[...xe,re]),_("Screenshot attached successfully! 📸")}}catch(re){_("Failed to paste screenshot: "+(re.message||"Error"),!0)}}};O.addEventListener("paste",pe),$.onsubmit=async j=>{j.preventDefault();const ee=O.querySelector("#taskTitle").value.trim(),ye=O.querySelector("#taskDesc").value.trim(),W=O.querySelector("#taskDate").value||A,xe=O.querySelector("#taskCompletionDate")?.value?.trim()||W||l.selectedDate,le=O.querySelector("#taskPriority").value,me=O.querySelector("#taskStatus").value,ge=(O.querySelector("#taskClientName")?.value||O.querySelector("#taskCategory")?.value||"").trim(),Le=ge||"",ze=ma("task-attachments-uploader");if(!ee){_("Task title is required",!0);return}if(!w&&!p&&(xe<C||W<C)){_("Cannot add tasks on previous dates. New tasks can only be scheduled for today or future dates.",!0);return}const de={title:ee,description:ye,assignedDate:W,assignedDateStr:W,dateStr:xe,completionDate:xe,completionDateStr:xe,dueDate:xe,startTime:"",dueTime:"",priority:le,status:me,category:Le,clientName:ge,attachments:ze,coOwners:s};if(b){const ke=O.querySelector("#taskAssignee")?.value;ke==="all"?(de.assignAll=!0,de.personnelId="all"):!ke||ke==="me"||ke==="myself"||ke==="self"?de.personnelId=null:ke&&(de.personnelId=ke)}else de.personnelId=null;const Te=O.querySelector("#btnSaveTask");Te.disabled=!0,Te.textContent="Saving...";try{if(w){const ke=await Jt(`/tasks/${n._id}`,de),De=l.tasks.findIndex(_e=>_e._id===n._id);De!==-1&&(l.tasks[De]=ke),_("Task updated successfully! ✍️")}else{const ke=await $e("/tasks",de);Array.isArray(ke.tasks)?ke.tasks.forEach(De=>l.tasks.unshift(De)):l.tasks.unshift(ke),_("Task created successfully! ✨")}M(),ae()}catch(ke){_(ke.message,!0),Te.disabled=!1,Te.textContent=w?"Save Changes":"Create Task"}}}async function he(){let n=[],f="all",w="";const A=Lt(`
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
    `),P=A.querySelector("#btnRecentModalClose");P&&(P.onclick=()=>A.remove());const O=A.querySelector("#recentTasksListContainer"),$=A.querySelector("#recentTaskSearch");try{const B=await Oe("/tasks/recent");n=Array.isArray(B)?B:l.tasks||[]}catch(B){console.warn("Fallback to local state tasks for recent:",B),n=[...l.tasks||[]].sort((g,M)=>new Date(M.updatedAt||M.createdAt||0)-new Date(g.updatedAt||g.createdAt||0))}const z=()=>{if(!O)return;let B=[...n];if(f==="completed"?(B=B.filter(g=>g.status==="Completed"||g.completedAt),B.sort((g,M)=>new Date(M.completedAt||M.updatedAt||0)-new Date(g.completedAt||g.updatedAt||0))):f==="changed"?(B=B.filter(g=>g.rescheduledFrom||g.dateChangeCount&&g.dateChangeCount>0||g.updatedAt&&g.createdAt&&new Date(g.updatedAt).getTime()-new Date(g.createdAt).getTime()>1e4),B.sort((g,M)=>new Date(M.updatedAt||0)-new Date(g.updatedAt||0))):f==="added"&&B.sort((g,M)=>new Date(M.createdAt||0)-new Date(g.createdAt||0)),w){const g=w.toLowerCase();B=B.filter(M=>M.title&&M.title.toLowerCase().includes(g)||M.description&&M.description.toLowerCase().includes(g)||M.clientName&&M.clientName.toLowerCase().includes(g)||M.personnelId?.name&&M.personnelId.name.toLowerCase().includes(g)||M.createdBy?.name&&M.createdBy.name.toLowerCase().includes(g))}if(!B.length){O.innerHTML=`
          <div style="text-align:center;padding:48px 20px;color:var(--text-4);">
            <div style="font-size:32px;margin-bottom:8px;">🔍</div>
            <div style="font-size:14px;font-weight:600;color:var(--text-2);">No matching recent tasks found</div>
            <div style="font-size:12px;margin-top:4px;">Try selecting another filter or adjusting your search term.</div>
          </div>
        `;return}O.innerHTML=B.map(g=>{const M=g.status==="Completed",I=Ne(g.assignedDateStr||g.assignedDate||(g.createdAt?new Date(g.createdAt).toISOString().slice(0,10):"")),o=Ne(g.completionDateStr||g.completionDate||g.dueDate||""),i=g.updatedAt?new Date(g.updatedAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";g.createdAt&&new Date(g.createdAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});const e=g.createdBy?.name||(typeof g.createdBy=="string"?g.createdBy:""),s=g.personnelId?.name||g.userId?.name||"",h=Array.isArray(g.attachments)&&g.attachments.length>0;return`
          <div class="recent-task-row">
            <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
              <span class="status-dot" style="width:10px;height:10px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${M?"#10b981":g.status==="In Progress"?"#3b82f6":"#f59e0b"};box-shadow:0 0 6px ${M?"rgba(16,185,129,0.5)":g.status==="In Progress"?"rgba(59,130,246,0.5)":"rgba(245,158,11,0.5)"};"></span>
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <span style="font-size:13.5px;font-weight:700;color:var(--text-1);${M?"text-decoration:line-through;color:var(--text-3);":""}">${y(g.title)}</span>
                  <span class="ci360-badge priority-${(g.priority||"medium").toLowerCase()}" style="font-size:10px;padding:2px 6px;">${y(g.priority||"Medium")}</span>
                  <span class="ci360-badge" style="font-size:10px;padding:2px 6px;background:${M?"rgba(16,185,129,0.1)":"rgba(59,130,246,0.1)"};color:${M?"#10b981":"#3b82f6"};">${M?"Completed":y(g.status)||"Pending"}</span>
                  ${g.clientName?`<span class="ci360-badge" style="background:rgba(16,185,129,0.1);color:#10b981;font-size:10px;padding:2px 6px;">🏢 ${y(g.clientName)}</span>`:""}
                  ${h?`<span class="ci360-badge" style="background:rgba(59,130,246,0.12);color:#2563eb;font-size:10px;padding:2px 6px;">📎 ${g.attachments.length} file(s)</span>`:""}
                </div>

                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--text-3);">
                  ${g.rescheduledFrom?`
                    <span style="color:#d97706;font-weight:600;">🔄 Rescheduled: ${Ne(g.rescheduledFrom)} ➔ ${o}</span>
                  `:`
                    <span>📅 Due: ${o||I}</span>
                  `}
                  ${e?`<span>✍️ By: <strong>${y(e)}</strong></span>`:""}
                  ${s?`<span>👤 Assigned: <strong>${y(s)}</strong></span>`:""}
                  ${i?`<span style="color:var(--text-4);">🕒 Updated ${i}</span>`:""}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <button type="button" class="btn secondary small btn-open-recent-task" data-id="${g._id}" style="padding:5px 12px;font-size:11.5px;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                <span>✏️ Edit</span>
              </button>
            </div>
          </div>
        `}).join(""),O.querySelectorAll(".btn-open-recent-task").forEach(g=>{g.onclick=()=>{const M=g.dataset.id,I=n.find(o=>String(o._id)===String(M))||l.tasks.find(o=>String(o._id)===String(M));I&&(A.remove(),Be(I))}})};z(),A.querySelectorAll(".recent-tab-btn").forEach(B=>{B.onclick=()=>{A.querySelectorAll(".recent-tab-btn").forEach(g=>g.classList.remove("active")),B.classList.add("active"),f=B.dataset.tab,z()}}),$&&($.oninput=B=>{w=B.target.value.trim(),z()})}function gt(){let n=[];const f=`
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
    `,w=Lt(f),C=()=>w.remove();w.querySelector("#btnImportClose").onclick=C,w.querySelector("#btnCancelImport").onclick=C;const A=w.querySelector("#importTextarea"),P=w.querySelector("#importFileInput"),O=w.querySelector("#importDropzone"),$=w.querySelector("#previewListArea"),z=w.querySelector("#previewCountLabel"),B=w.querySelector("#btnConfirmImport"),g=w.querySelector("#importFileInfo");function M(o){if(!o)return[];const i=o.split(/\r?\n/),e=[];for(let s of i)s=s.trim(),s&&(s=s.replace(/^-\s*\[\s*[xX ]?\s*\]\s*/,""),s=s.replace(/^[-*•]\s+/,""),s=s.replace(/^\d+[\.\)]\s+/,""),s=s.trim(),s&&e.push(s));return e}function I(){const o=A.value,i=M(o),e=w.querySelector("#importTargetDate").value,s=N(e),h=new Set(s.map(S=>(S.title||"").trim().toLowerCase()));n=[];for(const S of i){const m=h.has(S.toLowerCase());n.push({title:S,isDuplicate:m})}if(z.textContent=`Preview (${n.length} ${n.length===1?"task":"tasks"} found)`,B.disabled=n.length===0,B.textContent=`Import ${n.length} ${n.length===1?"Task":"Tasks"}`,n.length===0){$.innerHTML='<div style="padding:16px;text-align:center;color:var(--text-4);font-size:12px">No tasks found. Paste text above to preview.</div>';return}$.innerHTML=n.map((S,m)=>`
        <div class="preview-item ${S.isDuplicate?"is-duplicate":""}">
          <span class="preview-index">${m+1}.</span>
          <span class="preview-title">${y(S.title)}</span>
          ${S.isDuplicate?'<span class="badge overdue-badge" style="font-size:10px">Already on this date</span>':""}
        </div>
      `).join("")}A.oninput=I,O.onclick=()=>P.click(),P.onchange=o=>{const i=o.target.files[0];if(!i)return;g.textContent=`File selected: ${i.name} (${Math.round(i.size/1024)} KB)`;const e=new FileReader;e.onload=s=>{A.value=s.target.result,I()},e.readAsText(i)},O.ondragover=o=>{o.preventDefault(),O.classList.add("dragover")},O.ondragleave=()=>O.classList.remove("dragover"),O.ondrop=o=>{o.preventDefault(),O.classList.remove("dragover");const i=o.dataTransfer.files[0];if(i&&(i.type==="text/plain"||i.name.endsWith(".txt"))){g.textContent=`File dropped: ${i.name}`;const e=new FileReader;e.onload=s=>{A.value=s.target.result,I()},e.readAsText(i)}else _("Please drop a valid .txt plain-text file",!0)},B.onclick=async()=>{if(n.length===0)return;B.disabled=!0,B.textContent="Importing...";const o=w.querySelector("#importTargetDate").value;if(!p&&o<Ge()){_("Cannot import tasks for previous dates. Target date must be today or later.",!0),B.disabled=!1,B.textContent=`Import ${n.length} ${n.length===1?"Task":"Tasks"}`;return}const i=w.querySelector("#importPriority").value,e=w.querySelector("#importCategory").value.trim()||"General",s={date:o,tasks:n.map(h=>({title:h.title,priority:i,category:e,status:"Pending"}))};b&&l.selectedPersonnelId!=="all"&&(s.personnelId=l.selectedPersonnelId);try{const h=await $e("/tasks/bulk-import",s);Array.isArray(h.tasks)&&h.tasks.forEach(S=>l.tasks.unshift(S)),_(`Imported ${h.importedCount} tasks successfully! (${h.skippedCount} skipped duplicates)`),C(),l.selectedDate=o,ae()}catch(h){_(h.message,!0),B.disabled=!1,B.textContent="Retry Import"}}}async function Ae(){const n=N(l.selectedDate),f=X(n,Ge()),w=_t(l.selectedDate),C=2,A=800,P=160,O=90,$=74,z=70,B=Math.max(120,n.length*$),g=P+O+B+z,M=document.createElement("canvas");M.width=A*C,M.height=g*C;const I=M.getContext("2d");I.scale(C,C);const o=document.documentElement.getAttribute("data-theme")==="dark",i=o?"#020713":"#F0F6FF",e=o?"#081226":"#FFFFFF",s=o?"rgba(56, 189, 248, 0.16)":"#E2E8F0",h=o?"#F8FAFC":"#0F172A",S=o?"#8EA4C8":"#475569",m="#0070F3",H="#10B981",K="#F59E0B";I.fillStyle=i,I.fillRect(0,0,A,g),I.fillStyle=e,ot(I,24,20,A-48,P-30,16),I.fill(),I.strokeStyle=s,I.lineWidth=1,I.stroke(),I.fillStyle=m,I.font="bold 12px Inter, sans-serif",I.fillText("CI360 INTELLIGENCE SUITE · DAILY PLANNER",44,52),I.fillStyle=h,I.font='bold 22px "Plus Jakarta Sans", Inter, sans-serif',I.fillText(w,44,86),I.fillStyle=S,I.font="13px Inter, sans-serif",I.fillText(`Planned focus list · ${f.completed} of ${f.total} tasks completed (${f.percent}%)`,44,114);const R=P+6;I.fillStyle=e,ot(I,24,R,A-48,O-16,12),I.fill(),I.stroke();const L=[{label:"TOTAL TASKS",val:String(f.total),color:h},{label:"COMPLETED",val:String(f.completed),color:H},{label:"IN PROGRESS",val:String(f.inProgress),color:K},{label:"PENDING",val:String(f.pending),color:S},{label:"PROGRESS",val:`${f.percent}%`,color:m}],ie=(A-48)/L.length;L.forEach((ne,pe)=>{const j=24+pe*ie+20;I.fillStyle=ne.color,I.font="bold 20px Inter, sans-serif",I.fillText(ne.val,j,R+36),I.fillStyle=S,I.font="10px Inter, sans-serif",I.fillText(ne.label,j,R+54)});const fe=R+O;I.fillStyle=e,ot(I,24,fe,A-48,B+10,16),I.fill(),I.stroke(),n.length===0?(I.fillStyle=S,I.font="14px Inter, sans-serif",I.textAlign="center",I.fillText("No scheduled tasks recorded for this date.",A/2,fe+60),I.textAlign="left"):n.forEach((ne,pe)=>{const j=fe+16+pe*$,ee=ne.status==="Completed";I.beginPath(),I.arc(48,j+14,10,0,Math.PI*2),ee?(I.fillStyle=H,I.fill(),I.strokeStyle="#FFFFFF",I.lineWidth=2,I.beginPath(),I.moveTo(44,j+14),I.lineTo(47,j+17),I.lineTo(52,j+11),I.stroke()):(I.strokeStyle=s,I.lineWidth=2,I.stroke()),I.fillStyle=ee?S:h,I.font=`${ee?"normal":"500"} 14px Inter, sans-serif`;const ye=ne.title.length>55?ne.title.slice(0,52)+"...":ne.title;if(I.fillText(ye,70,j+18),ee){const ze=I.measureText(ye);I.strokeStyle=S,I.lineWidth=1.2,I.beginPath(),I.moveTo(70,j+14),I.lineTo(70+ze.width,j+14),I.stroke()}const W=ne.priority||"Medium";let re="#E2E8F0",xe="#334155";W==="Urgent"?(re="#FEE2E2",xe="#DC2626"):W==="High"?(re="#FEF3C7",xe="#D97706"):W==="Low"&&(re="#ECFDF5",xe="#059669"),I.fillStyle=re,ot(I,A-150,j+4,60,20,10),I.fill(),I.fillStyle=xe,I.font="bold 10px Inter, sans-serif",I.fillText(W,A-138,j+18);const le=dt(ne,"Member"),me=ne.completionDateStr||ne.dateStr||"",ge=[];le&&ge.push(`✍️ Added by: ${le}`),me&&ge.push(`📅 Due: ${Ne(me)}`),ne.dueTime&&ge.push(`🕒 ${ne.dueTime}`),ne.category&&ne.category!=="General"&&ge.push(`#${ne.category}`);const Le=ge.join("   ·   ");I.fillStyle=S,I.font="11px Inter, sans-serif",I.fillText(Le,70,j+36),pe<n.length-1&&(I.strokeStyle=s,I.lineWidth=.6,I.beginPath(),I.moveTo(40,j+54),I.lineTo(A-40,j+54),I.stroke())});const oe=g-35;I.fillStyle=S,I.font="11px Inter, sans-serif",I.fillText(`Generated by CI360 Productivity Suite · Dayfolio Native Module · ${new Date().toLocaleDateString()}`,44,oe);try{const ne=M.toDataURL("image/png"),pe=document.createElement("a");pe.href=ne,pe.download=`ci360-daily-planner-${l.selectedDate}.png`,document.body.appendChild(pe),pe.click(),pe.remove(),_("Daily Planner image exported! 🖼️")}catch(ne){_("Failed to export image: "+ne.message,!0)}}function ot(n,f,w,C,A,P){n.beginPath(),n.moveTo(f+P,w),n.lineTo(f+C-P,w),n.quadraticCurveTo(f+C,w,f+C,w+P),n.lineTo(f+C,w+A-P),n.quadraticCurveTo(f+C,w+A,f+C-P,w+A),n.lineTo(f+P,w+A),n.quadraticCurveTo(f,w+A,f,w+A-P),n.lineTo(f,w+P),n.quadraticCurveTo(f,w,f+P,w),n.closePath()}function rt(n={}){const f=qt(l.selectedDate,E.weekStartsOn),w=_t(f[0]),C=_t(f[6]),A=Ge();let P=l.tasks.filter(e=>{if(e.isDeleted===!0)return!1;const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):""),h=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):"")||s;return n.scope==="today"?s===A||h===A:n.scope==="all"?!0:e.status==="In Progress"&&h&&s?f.some(S=>S>=h&&S<=s):f.includes(s)||f.includes(h)});n.personnelId&&n.personnelId!=="all"&&(P=P.filter(e=>{const s=String(e.personnelId?._id||e.personnelId||""),h=Array.isArray(e.coOwners)&&e.coOwners.some(S=>String(S.personnelId?._id||S.personnelId||S.userId?._id||S.userId||"")===String(n.personnelId));return s===String(n.personnelId)||h})),n.status&&n.status!=="all"&&(P=P.filter(e=>e.status===n.status));const O=P.length,$=P.filter(e=>e.status==="Completed").length,z=P.filter(e=>e.status==="In Progress").length,B=O>0?Math.round($/O*100):0,g=window.open("","_blank");if(!g){_("Pop-up blocked. Please allow pop-ups to print the PDF report.",!0);return}const M=n.title||(n.isAdminReport?"CI360 Admin Detailed Executive Report":"Weekly Productivity Report"),I=n.scope==="today"?`Date: ${_t(A)}`:n.scope==="all"?"All Active & Historical Tasks":`${w} – ${C}`;let o="";if(n.personnelId&&n.personnelId!=="all"){const e=l.personnelList.find(s=>String(s._id)===String(n.personnelId));e&&(o=`👤 Employee: ${e.name} (${e.department||e.role||"Member"})`)}const i=`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${y(M)} — ${I}</title>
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
            <h1>${y(M)}</h1>
            <div class="period">
              ${I}
              ${o?`<span class="filter-tag" style="background:#dbeafe;color:#1e40af;font-weight:700;">${y(o)}</span>`:""}
              ${n.filterSummary?`<span class="filter-tag">${y(n.filterSummary)}</span>`:""}
            </div>
          </div>
          <div style="text-align:right" class="no-print">
            <button onclick="window.print()" style="padding:8px 16px;background:#0070F3;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:700;font-size:13px;box-shadow:0 2px 4px rgba(0,112,243,0.3);">🖨️ Print / Save as PDF</button>
          </div>
        </div>

        <div class="kpis">
          <div class="kpi">
            <div class="kpi-label">Total Tasks</div>
            <div class="kpi-num">${O}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Completed</div>
            <div class="kpi-num" style="color:#10b981">${$}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">In Progress</div>
            <div class="kpi-num" style="color:#f59e0b">${z}</div>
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
            ${P.length===0?`
              <tr><td colspan="7" style="text-align:center;padding:30px;color:#94a3b8;font-weight:600">No scheduled tasks match the selected criteria.</td></tr>
            `:P.map(e=>{const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):"—"),h=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):""),S=e.status==="In Progress"&&h&&s&&h!==s?`${Ne(h)} ➔ ${Ne(s)}`:Ne(s),m=e.jobId?.preferredPersonName||e.jobId?.assignments&&e.jobId.assignments[0]?.personId?.name||e.personnelId?.name||e.userId?.name||e.createdByName||"—",H=e.clientId?.name||e.jobId?.clientId?.name||e.clientId?.company||""||"—",K=e.description?y(e.description):'<span style="color:#cbd5e1">—</span>',R=Array.isArray(e.coOwners)&&e.coOwners.length>0?e.coOwners.map(oe=>oe.name).filter(Boolean).join(", "):"",L=(e.priority||"medium").toLowerCase(),ie=L==="urgent"?"badge-urgent":L==="high"?"badge-high":L==="low"?"badge-low":"badge-med",fe=(e.status||"pending").toLowerCase().replace(/\s+/g,"-");return`
                <tr>
                  <td><strong>${S}</strong></td>
                  <td><span class="client-tag">${y(H)}</span></td>
                  <td>
                    <span class="owner-tag">${y(m)}</span>
                    ${R?`<span class="co-owner-sub">👥 Co: ${y(R)}</span>`:""}
                  </td>
                  <td><strong>${y(e.title)}</strong></td>
                  <td><div class="desc-text">${K}</div></td>
                  <td><span class="badge ${ie}">${y(e.priority||"Medium")}</span></td>
                  <td><span class="status-tag status-${fe}">${y(e.status||"Pending")}</span></td>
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
    `;g.document.write(i),g.document.close(),_("Report generated for printing & PDF download! 📄")}function ut(){const n=Ge(),f=qt(l.selectedDate,E.weekStartsOn),w=Ne(f[0]),C=Ne(f[6]),A=`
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
                <option value="${s._id}" ${String(s._id)===String(l.reportPersonnelId)?"selected":""}>👤 ${y(s.name)} (${y(s.department||s.role||"Member")})</option>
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
    `,P=Lt(A),O=P.querySelector("#btnAdminRepClose"),$=P.querySelector("#btnAdminRepCancel"),z=P.querySelector("#btnAdminRepPdf"),B=P.querySelector("#btnAdminRepCsv"),g=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(s=>s.remove()),P.remove()};O&&(O.onclick=g),$&&($.onclick=g);const M=P.querySelector("#taskTitle"),I=P.querySelector("#taskDesc"),o=P.querySelector("#btnTaskTitleEmoji"),i=P.querySelector("#btnTaskDescEmoji");o&&M&&(o.onclick=s=>{s.preventDefault(),s.stopPropagation(),qe(o,M)}),i&&I&&(i.onclick=s=>{s.preventDefault(),s.stopPropagation(),qe(i,I)});const e=()=>{const s=P.querySelector("#admRepScope")?.value||"week",h=P.querySelector("#admRepPersonnel")?.value||"all",S=P.querySelector("#admRepStatus")?.value||"all";let m="";if(h!=="all"){const H=l.personnelList.find(K=>String(K._id)===String(h));H&&(m+=`Person: ${H.name} · `)}return S!=="all"&&(m+=`Status: ${S}`),{scope:s,personnelId:h,status:S,filterSummary:m.replace(/\s*·\s*$/,"")}};z&&(z.onclick=()=>{const s=e();g(),rt({...s,isAdminReport:!0,title:"CI360 Admin Detailed Executive Task Report"})}),B&&(B.onclick=()=>{const s=e();g(),x(s)})}function x(n={}){const f=qt(l.selectedDate,E.weekStartsOn),w=Ge();let C=l.tasks.filter(g=>{if(g.isDeleted===!0)return!1;const M=g.completionDateStr||g.dateStr||(g.dueDate?new Date(g.dueDate).toISOString().slice(0,10):""),I=g.assignedDateStr||(g.assignedDate?new Date(g.assignedDate).toISOString().slice(0,10):"")||M;return n.scope==="today"?M===w||I===w:n.scope==="all"?!0:g.status==="In Progress"&&I&&M?f.some(o=>o>=I&&o<=M):f.includes(M)||f.includes(I)});n.personnelId&&n.personnelId!=="all"&&(C=C.filter(g=>{const M=String(g.personnelId?._id||g.personnelId||""),I=Array.isArray(g.coOwners)&&g.coOwners.some(o=>String(o.personnelId?._id||o.personnelId||"")===String(n.personnelId));return M===String(n.personnelId)||I})),n.status&&n.status!=="all"&&(C=C.filter(g=>g.status===n.status));const A=["Date","Client Name","Job Owner","Primary Assignee","Co-Owners","Task Title","Description","Priority","Category","Status","Created By"],P=C.map(g=>{const M=g.completionDateStr||g.dateStr||(g.dueDate?new Date(g.dueDate).toISOString().slice(0,10):""),I=g.jobId?.preferredPersonName||g.jobId?.assignments&&g.jobId.assignments[0]?.personId?.name||g.personnelId?.name||g.userId?.name||g.createdByName||"",o=g.clientId?.name||g.jobId?.clientId?.name||g.clientId?.company||"",i=g.personnelId?.name||g.userId?.name||"",e=Array.isArray(g.coOwners)?g.coOwners.map(L=>L.name).filter(Boolean).join("; "):"",s=g.title||"",h=g.description||"",S=g.priority||"Medium",m=g.category||"General",H=g.status||"Pending",K=g.createdByName||g.createdBy?.name||"",R=L=>`"${String(L||"").replace(/"/g,'""').replace(/\r?\n/g," ")}"`;return[R(M),R(o),R(I),R(i),R(e),R(s),R(h),R(S),R(m),R(H),R(K)].join(",")}),O="\uFEFF"+[A.join(","),...P].join(`\r
`),$=new Blob([O],{type:"text/csv;charset=utf-8;"}),z=URL.createObjectURL($),B=document.createElement("a");B.href=z,B.download=`ci360-admin-report-${w}.csv`,document.body.appendChild(B),B.click(),document.body.removeChild(B),URL.revokeObjectURL(z),_("Admin CSV report downloaded! 📊")}function F(){const f=Lt(`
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
    `),w=()=>f.remove();f.querySelector("#btnBackupClose").onclick=w;const C=f.querySelector("#btnDownloadBackupJson");C.onclick=async()=>{C.disabled=!0,C.textContent="Generating backup...";try{const B=await Oe("/tasks/backup"),g=new Blob([JSON.stringify(B,null,2)],{type:"application/json"}),M=URL.createObjectURL(g),I=document.createElement("a");I.href=M,I.download=`ci360-planner-backup-${Ge()}.json`,document.body.appendChild(I),I.click(),I.remove(),_("Planner backup downloaded successfully! 💾")}catch(B){_("Backup export failed: "+B.message,!0)}finally{C.disabled=!1,C.textContent="Download JSON Backup"}};const A=f.querySelector("#restoreFileInput"),P=f.querySelector("#restorePreviewArea"),O=f.querySelector("#restoreCountText"),$=f.querySelector("#btnExecuteRestore");let z=null;A.onchange=B=>{const g=B.target.files[0];if(!g)return;const M=new FileReader;M.onload=I=>{try{const o=JSON.parse(I.target.result),i=Array.isArray(o.tasks)?o.tasks:Array.isArray(o)?o:null;if(!i||i.length===0){_("Invalid backup file: No tasks found",!0);return}z=i,P.style.display="block",O.textContent=`Valid backup: ${i.length} tasks ready to restore.`,$.disabled=!1}catch(o){_("Error parsing JSON backup file: "+o.message,!0),P.style.display="none",$.disabled=!0}},M.readAsText(g)},$.onclick=async()=>{if(!z||z.length===0)return;$.disabled=!0,$.textContent="Restoring...";const B=f.querySelector('input[name="restoreMode"]:checked')?.value||"merge";try{const g=await $e("/tasks/restore",{tasks:z,mode:B});_(`Restored ${g.restoredCount} tasks! (${g.skippedCount} skipped) ✨`),w(),await Q()}catch(g){_("Restore failed: "+g.message,!0),$.disabled=!1,$.textContent="Retry Restore"}}}function Z(){const n=`
      <div class="ci360-planner-modal" style="max-width:520px">
        <div class="ci360-modal-header">
          <h3>Planner Preferences</h3>
          <button type="button" class="ci360-modal-close" id="btnSettingsClose">×</button>
        </div>

        <form id="settingsForm" class="ci360-modal-form">
          <div class="form-group">
            <label for="setDisplayName">Planner Display Title</label>
            <input type="text" id="setDisplayName" class="input" value="${y(E.displayName||"Daily Planner")}">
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
              <input type="text" id="setTimezone" class="input" value="${y(E.timezone||"Asia/Kolkata")}" readonly>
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
    `,f=Lt(n),w=()=>f.remove();f.querySelector("#btnSettingsClose").onclick=w,f.querySelector("#btnCancelSettings").onclick=w;const C=f.querySelector("#btnPlannerTestNotif");C&&(C.onclick=async()=>{if("Notification"in window&&Notification.permission!=="granted"&&!await requestNotificationPermission()){Notification.permission==="denied"?alert(`Notifications are blocked by your browser.

In Brave or Chrome, click the lock or shield icon on the left of the address bar, set Notifications to "Allow", and reload.`):_("Please grant notification permission in your browser.",!0);return}localStorage.setItem("ci360_notif_enabled","true");const A=f.querySelector("#setNotifEnabled");A&&(A.checked=!0);const P=f.querySelector("#plannerNotifStatusLabel");P&&(P.textContent="🟢 Active on this laptop"),await triggerSystemNotification({title:"CI360 Planner Alert 🔔",message:"Laptop & browser notifications are active and ready!",id:"ci360-planner-test-"+Date.now()}),_("Test notification sent to your laptop/browser! 🔔")}),f.querySelector("#settingsForm").onsubmit=A=>{A.preventDefault(),E.displayName=f.querySelector("#setDisplayName").value.trim()||"Daily Planner",E.weekStartsOn=Number(f.querySelector("#setWeekStart").value),E.defaultPriority=f.querySelector("#setDefaultPriority").value,E.density=f.querySelector("#setDensity").value,E.soundEnabled=f.querySelector("#setSound").checked;const P=f.querySelector("#setNotifEnabled")?.checked;localStorage.setItem("ci360_notif_enabled",P?"true":"false"),P&&"Notification"in window&&Notification.permission==="default"&&requestNotificationPermission(),ja(E),_("Planner preferences saved! ⚙️"),w(),ae()}}}function Ra(){if(document.getElementById("ci360-planner-styles"))return;const r=document.createElement("style");r.id="ci360-planner-styles",r.textContent=`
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
      width: 264px;
      background: var(--bg-card, #111827);
      border: 1px solid var(--border-md, rgba(255,255,255,0.14));
      border-radius: 10px;
      box-shadow: 0 14px 36px rgba(0,0,0,0.45);
      padding: 8px;
      z-index: 1000000;
    }
    .ci360-emoji-tabs {
      display: flex;
      gap: 4px;
      border-bottom: 1px solid var(--border-sm, rgba(255,255,255,0.08));
      padding-bottom: 6px;
      margin-bottom: 6px;
    }
    .ci360-emoji-tab {
      flex: 1;
      background: transparent;
      border: none;
      border-radius: 6px;
      padding: 4px;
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
      grid-template-columns: repeat(6, 1fr);
      gap: 4px;
      max-height: 155px;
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
  `,document.head.appendChild(r)}function Na(r){return r!==null?{comment:r,variations:[]}:{variations:[]}}function Oa(r,a,t,c,k){const b={move:r,variations:k};return a&&(b.suffix=a),t&&(b.nag=t),c!==null&&(b.comment=c),b}function Ua(...r){const[a,...t]=r;let c=a;for(const k of t)k!==null&&(c.variations=[k,...k.variations],k.variations=[],c=k);return a}function Ha(r,a){if(a.marker&&a.marker.comment){let t=a.root;for(;;){const c=t.variations[0];if(!c){t.comment=a.marker.comment;break}t=c}}return{headers:r,root:a.root,result:(a.marker&&a.marker.result)??void 0}}function Ga(r,a){function t(){this.constructor=r}t.prototype=a.prototype,r.prototype=new t}function zt(r,a,t,c){var k=Error.call(this,r);return Object.setPrototypeOf&&Object.setPrototypeOf(k,zt.prototype),k.expected=a,k.found=t,k.location=c,k.name="SyntaxError",k}Ga(zt,Error);function oa(r,a,t){return t=t||" ",r.length>a?r:(a-=r.length,t+=t.repeat(a),r+t.slice(0,a))}zt.prototype.format=function(r){var a="Error: "+this.message;if(this.location){var t=null,c;for(c=0;c<r.length;c++)if(r[c].source===this.location.source){t=r[c].text.split(/\r\n|\n|\r/g);break}var k=this.location.start,b=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(k):k,p=this.location.source+":"+b.line+":"+b.column;if(t){var E=this.location.end,l=oa("",b.line.toString().length," "),Q=t[k.line-1],q=k.line===E.line?E.column:Q.length+1,N=q-k.column||1;a+=`
 --> `+p+`
`+l+` |
`+b.line+" | "+Q+`
`+l+" | "+oa("",k.column-1," ")+oa("",N,"^")}else a+=`
 at `+p}return a};zt.buildMessage=function(r,a){var t={literal:function(Q){return'"'+k(Q.text)+'"'},class:function(Q){var q=Q.parts.map(function(N){return Array.isArray(N)?b(N[0])+"-"+b(N[1]):b(N)});return"["+(Q.inverted?"^":"")+q.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(Q){return Q.description}};function c(Q){return Q.charCodeAt(0).toString(16).toUpperCase()}function k(Q){return Q.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(q){return"\\x0"+c(q)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(q){return"\\x"+c(q)})}function b(Q){return Q.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(q){return"\\x0"+c(q)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(q){return"\\x"+c(q)})}function p(Q){return t[Q.type](Q)}function E(Q){var q=Q.map(p),N,V;if(q.sort(),q.length>0){for(N=1,V=1;N<q.length;N++)q[N-1]!==q[N]&&(q[V]=q[N],V++);q.length=V}switch(q.length){case 1:return q[0];case 2:return q[0]+" or "+q[1];default:return q.slice(0,-1).join(", ")+", or "+q[q.length-1]}}function l(Q){return Q?'"'+k(Q)+'"':"end of input"}return"Expected "+E(r)+" but "+l(a)+" found."};function Wa(r,a){a=a!==void 0?a:{};var t={},c=a.grammarSource,k={pgn:Pe},b=Pe,p="[",E='"',l="]",Q=".",q="O-O-O",N="O-O",V="0-0-0",X="0-0",ae="$",Ie="{",Ye="}",it=";",dt="(",Ct=")",ct="1-0",Ue="0-1",pt="1/2-1/2",At="*",Je=/^[a-zA-Z]/,vt=/^[^"]/,qe=/^[0-9]/,Be=/^[.]/,he=/^[a-zA-Z1-8\-=]/,gt=/^[+#]/,Ae=/^[!?]/,ot=/^[^}]/,rt=/^[^\r\n]/,ut=/^[ \t\r\n]/,x=Ee("tag pair"),F=ve("[",!1),Z=ve('"',!1),n=ve("]",!1),f=Ee("tag name"),w=je([["a","z"],["A","Z"]],!1,!1),C=Ee("tag value"),A=je(['"'],!0,!1),P=Ee("move number"),O=je([["0","9"]],!1,!1),$=ve(".",!1),z=je(["."],!1,!1),B=Ee("standard algebraic notation"),g=ve("O-O-O",!1),M=ve("O-O",!1),I=ve("0-0-0",!1),o=ve("0-0",!1),i=je([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),e=je(["+","#"],!1,!1),s=Ee("suffix annotation"),h=je(["!","?"],!1,!1),S=Ee("NAG"),m=ve("$",!1),H=Ee("brace comment"),K=ve("{",!1),R=je(["}"],!0,!1),L=ve("}",!1),ie=Ee("rest of line comment"),fe=ve(";",!1),oe=je(["\r",`
`],!0,!1),ne=Ee("variation"),pe=ve("(",!1),j=ve(")",!1),ee=Ee("game termination marker"),ye=ve("1-0",!1),W=ve("0-1",!1),re=ve("1/2-1/2",!1),xe=ve("*",!1),le=Ee("whitespace"),me=je([" ","	","\r",`
`],!1,!1),ge=function(D,d){return Ha(D,d)},Le=function(D){return Object.fromEntries(D)},ze=function(D,d){return[D,d]},de=function(D,d){return{root:D,marker:d}},Te=function(D,d){return Ua(Na(D),...d.flat())},ke=function(D,d,v,Y,te){return Oa(D,d,v,Y,te)},De=function(D){return D},_e=function(D){return D.replace(/[\r\n]+/g," ")},Re=function(D){return D.trim()},T=function(D){return D},U=function(D,d){return{result:D,comment:d}},u=a.peg$currPos|0,ce=[{line:1,column:1}],se=u,Me=a.peg$maxFailExpected||[],G=a.peg$silentFails|0,Se;if(a.startRule){if(!(a.startRule in k))throw new Error(`Can't start parsing from rule "`+a.startRule+'".');b=k[a.startRule]}function ve(D,d){return{type:"literal",text:D,ignoreCase:d}}function je(D,d,v){return{type:"class",parts:D,inverted:d,ignoreCase:v}}function bt(){return{type:"end"}}function Ee(D){return{type:"other",description:D}}function Fe(D){var d=ce[D],v;if(d)return d;if(D>=ce.length)v=ce.length-1;else for(v=D;!ce[--v];);for(d=ce[v],d={line:d.line,column:d.column};v<D;)r.charCodeAt(v)===10?(d.line++,d.column=1):d.column++,v++;return ce[D]=d,d}function Ce(D,d,v){var Y=Fe(D),te=Fe(d),we={source:c,start:{offset:D,line:Y.line,column:Y.column},end:{offset:d,line:te.line,column:te.column}};return we}function J(D){u<se||(u>se&&(se=u,Me=[]),Me.push(D))}function He(D,d,v){return new zt(zt.buildMessage(D,d),D,d,v)}function Pe(){var D,d,v;return D=u,d=Qe(),v=ea(),D=ge(d,v),D}function Qe(){var D,d,v;for(D=u,d=[],v=ht();v!==t;)d.push(v),v=ht();return v=Ze(),D=Le(d),D}function ht(){var D,d,v,Y,te,we,st;return G++,D=u,Ze(),r.charCodeAt(u)===91?(d=p,u++):(d=t,G===0&&J(F)),d!==t?(Ze(),v=Ut(),v!==t?(Ze(),r.charCodeAt(u)===34?(Y=E,u++):(Y=t,G===0&&J(Z)),Y!==t?(te=Ht(),r.charCodeAt(u)===34?(we=E,u++):(we=t,G===0&&J(Z)),we!==t?(Ze(),r.charCodeAt(u)===93?(st=l,u++):(st=t,G===0&&J(n)),st!==t?D=ze(v,te):(u=D,D=t)):(u=D,D=t)):(u=D,D=t)):(u=D,D=t)):(u=D,D=t),G--,D===t&&G===0&&J(x),D}function Ut(){var D,d,v;if(G++,D=u,d=[],v=r.charAt(u),Je.test(v)?u++:(v=t,G===0&&J(w)),v!==t)for(;v!==t;)d.push(v),v=r.charAt(u),Je.test(v)?u++:(v=t,G===0&&J(w));else d=t;return d!==t?D=r.substring(D,u):D=d,G--,D===t&&(d=t,G===0&&J(f)),D}function Ht(){var D,d,v;for(G++,D=u,d=[],v=r.charAt(u),vt.test(v)?u++:(v=t,G===0&&J(A));v!==t;)d.push(v),v=r.charAt(u),vt.test(v)?u++:(v=t,G===0&&J(A));return D=r.substring(D,u),G--,d=t,G===0&&J(C),D}function ea(){var D,d,v;return D=u,d=It(),Ze(),v=Pt(),v===t&&(v=null),Ze(),D=de(d,v),D}function It(){var D,d,v,Y;for(D=u,d=yt(),d===t&&(d=null),v=[],Y=Mt();Y!==t;)v.push(Y),Y=Mt();return D=Te(d,v),D}function Mt(){var D,d,v,Y,te,we,st,ft;if(D=u,Ze(),Gt(),Ze(),d=ta(),d!==t){for(v=aa(),v===t&&(v=null),Y=[],te=jt();te!==t;)Y.push(te),te=jt();for(te=Ze(),we=yt(),we===t&&(we=null),st=[],ft=kt();ft!==t;)st.push(ft),ft=kt();D=ke(d,v,Y,we,st)}else u=D,D=t;return D}function Gt(){var D,d,v,Y,te,we;for(G++,D=u,d=[],v=r.charAt(u),qe.test(v)?u++:(v=t,G===0&&J(O));v!==t;)d.push(v),v=r.charAt(u),qe.test(v)?u++:(v=t,G===0&&J(O));if(r.charCodeAt(u)===46?(v=Q,u++):(v=t,G===0&&J($)),v!==t){for(Y=Ze(),te=[],we=r.charAt(u),Be.test(we)?u++:(we=t,G===0&&J(z));we!==t;)te.push(we),we=r.charAt(u),Be.test(we)?u++:(we=t,G===0&&J(z));d=[d,v,Y,te],D=d}else u=D,D=t;return G--,D===t&&(d=t,G===0&&J(P)),D}function ta(){var D,d,v,Y,te,we;if(G++,D=u,d=u,r.substr(u,5)===q?(v=q,u+=5):(v=t,G===0&&J(g)),v===t&&(r.substr(u,3)===N?(v=N,u+=3):(v=t,G===0&&J(M)),v===t&&(r.substr(u,5)===V?(v=V,u+=5):(v=t,G===0&&J(I)),v===t&&(r.substr(u,3)===X?(v=X,u+=3):(v=t,G===0&&J(o)),v===t))))if(v=u,Y=r.charAt(u),Je.test(Y)?u++:(Y=t,G===0&&J(w)),Y!==t){if(te=[],we=r.charAt(u),he.test(we)?u++:(we=t,G===0&&J(i)),we!==t)for(;we!==t;)te.push(we),we=r.charAt(u),he.test(we)?u++:(we=t,G===0&&J(i));else te=t;te!==t?(Y=[Y,te],v=Y):(u=v,v=t)}else u=v,v=t;return v!==t?(Y=r.charAt(u),gt.test(Y)?u++:(Y=t,G===0&&J(e)),Y===t&&(Y=null),v=[v,Y],d=v):(u=d,d=t),d!==t?D=r.substring(D,u):D=d,G--,D===t&&(d=t,G===0&&J(B)),D}function aa(){var D,d,v;for(G++,D=u,d=[],v=r.charAt(u),Ae.test(v)?u++:(v=t,G===0&&J(h));v!==t;)d.push(v),d.length>=2?v=t:(v=r.charAt(u),Ae.test(v)?u++:(v=t,G===0&&J(h)));return d.length<1?(u=D,D=t):D=d,G--,D===t&&(d=t,G===0&&J(s)),D}function jt(){var D,d,v,Y,te;if(G++,D=u,Ze(),r.charCodeAt(u)===36?(d=ae,u++):(d=t,G===0&&J(m)),d!==t){if(v=u,Y=[],te=r.charAt(u),qe.test(te)?u++:(te=t,G===0&&J(O)),te!==t)for(;te!==t;)Y.push(te),te=r.charAt(u),qe.test(te)?u++:(te=t,G===0&&J(O));else Y=t;Y!==t?v=r.substring(v,u):v=Y,v!==t?D=De(v):(u=D,D=t)}else u=D,D=t;return G--,D===t&&G===0&&J(S),D}function yt(){var D;return D=na(),D===t&&(D=mt()),D}function na(){var D,d,v,Y,te;if(G++,D=u,r.charCodeAt(u)===123?(d=Ie,u++):(d=t,G===0&&J(K)),d!==t){for(v=u,Y=[],te=r.charAt(u),ot.test(te)?u++:(te=t,G===0&&J(R));te!==t;)Y.push(te),te=r.charAt(u),ot.test(te)?u++:(te=t,G===0&&J(R));v=r.substring(v,u),r.charCodeAt(u)===125?(Y=Ye,u++):(Y=t,G===0&&J(L)),Y!==t?D=_e(v):(u=D,D=t)}else u=D,D=t;return G--,D===t&&(d=t,G===0&&J(H)),D}function mt(){var D,d,v,Y,te;if(G++,D=u,r.charCodeAt(u)===59?(d=it,u++):(d=t,G===0&&J(fe)),d!==t){for(v=u,Y=[],te=r.charAt(u),rt.test(te)?u++:(te=t,G===0&&J(oe));te!==t;)Y.push(te),te=r.charAt(u),rt.test(te)?u++:(te=t,G===0&&J(oe));v=r.substring(v,u),D=Re(v)}else u=D,D=t;return G--,D===t&&(d=t,G===0&&J(ie)),D}function kt(){var D,d,v,Y;return G++,D=u,Ze(),r.charCodeAt(u)===40?(d=dt,u++):(d=t,G===0&&J(pe)),d!==t?(v=It(),v!==t?(Ze(),r.charCodeAt(u)===41?(Y=Ct,u++):(Y=t,G===0&&J(j)),Y!==t?D=T(v):(u=D,D=t)):(u=D,D=t)):(u=D,D=t),G--,D===t&&G===0&&J(ne),D}function Pt(){var D,d,v;return G++,D=u,r.substr(u,3)===ct?(d=ct,u+=3):(d=t,G===0&&J(ye)),d===t&&(r.substr(u,3)===Ue?(d=Ue,u+=3):(d=t,G===0&&J(W)),d===t&&(r.substr(u,7)===pt?(d=pt,u+=7):(d=t,G===0&&J(re)),d===t&&(r.charCodeAt(u)===42?(d=At,u++):(d=t,G===0&&J(xe))))),d!==t?(Ze(),v=yt(),v===t&&(v=null),D=U(d,v)):(u=D,D=t),G--,D===t&&(d=t,G===0&&J(ee)),D}function Ze(){var D,d;for(G++,D=[],d=r.charAt(u),ut.test(d)?u++:(d=t,G===0&&J(me));d!==t;)D.push(d),d=r.charAt(u),ut.test(d)?u++:(d=t,G===0&&J(me));return G--,d=t,G===0&&J(le),D}if(Se=b(),a.peg$library)return{peg$result:Se,peg$currPos:u,peg$FAILED:t,peg$maxFailExpected:Me,peg$maxFailPos:se};if(Se!==t&&u===r.length)return Se;throw Se!==t&&u<r.length&&J(bt()),He(Me,se<r.length?r.charAt(se):null,se<r.length?Ce(se,se+1):Ce(se,se))}/**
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
 */const Qt=0xffffffffffffffffn;function ra(r,a){return(r<<a|r>>64n-a)&0xffffffffffffffffn}function va(r,a){return r*a&Qt}function Ka(r){return function(){let a=BigInt(r&Qt),t=BigInt(r>>64n&Qt);const c=va(ra(va(a,5n),7n),9n);return t^=a,a=(ra(a,24n)^t^t<<16n)&Qt,t=ra(t,37n),r=t<<64n|a,c}}const Zt=Ka(0xa187eb39cdcaed8f31c4b365b102e01en),Va=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Zt()))),Ya=Array.from({length:8},()=>Zt()),Ja=Array.from({length:16},()=>Zt()),sa=Zt(),et="w",lt="b",We="p",ua="n",Xt="b",Nt="r",$t="q",Ke="k",la="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class Vt{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(a,t){const{color:c,piece:k,from:b,to:p,flags:E,captured:l,promotion:Q}=t,q=Ve(b),N=Ve(p);this.color=c,this.piece=k,this.from=q,this.to=N,this.san=a._moveToSan(t,a._moves({legal:!0})),this.lan=q+N,this.before=a.fen(),a._makeMove(t),this.after=a.fen(),a._undoMove(),this.flags="";for(const V in be)be[V]&E&&(this.flags+=Et[V]);l&&(this.captured=l),Q&&(this.promotion=Q,this.lan+=Q)}isCapture(){return this.flags.indexOf(Et.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Et.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Et.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Et.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Et.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Et.BIG_PAWN)>-1}}const Xe=-1,Et={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},be={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ba={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Qa={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Xa={...ba,...Qa},ue={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},da={b:[16,32,17,15],w:[-16,-32,-17,-15]},ya={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Za=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],en=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],tn={p:1,n:2,b:4,r:8,q:16,k:32},an="pnbrqkPNBRQK",ka=[ua,Xt,Nt,$t],nn=7,on=6,rn=1,sn=0,Yt={[Ke]:be.KSIDE_CASTLE,[$t]:be.QSIDE_CASTLE},wt={w:[{square:ue.a1,flag:be.QSIDE_CASTLE},{square:ue.h1,flag:be.KSIDE_CASTLE}],b:[{square:ue.a8,flag:be.QSIDE_CASTLE},{square:ue.h8,flag:be.KSIDE_CASTLE}]},ln={b:rn,w:on},ca="--";function Ft(r){return r>>4}function Ot(r){return r&15}function Ca(r){return"0123456789".indexOf(r)!==-1}function Ve(r){const a=Ot(r),t=Ft(r);return"abcdefgh".substring(a,a+1)+"87654321".substring(t,t+1)}function Bt(r){return r===et?lt:et}function dn(r){const a=r.split(/\s+/);if(a.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(a[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const c=parseInt(a[4],10);if(isNaN(c)||c<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(a[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(a[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(a[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const k=a[0].split("/");if(k.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let p=0;p<k.length;p++){let E=0,l=!1;for(let Q=0;Q<k[p].length;Q++)if(Ca(k[p][Q])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};E+=parseInt(k[p][Q],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(k[p][Q]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};E+=1,l=!1}if(E!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(a[3][1]=="3"&&a[1]=="w"||a[3][1]=="6"&&a[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const b=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:p,regex:E}of b){if(!E.test(a[0]))return{ok:!1,error:`Invalid FEN: missing ${p} king`};if((a[0].match(E)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${p} kings`}}return Array.from(k[0]+k[7]).some(p=>p.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function cn(r,a){const t=r.from,c=r.to,k=r.piece;let b=0,p=0,E=0;for(let l=0,Q=a.length;l<Q;l++){const q=a[l].from,N=a[l].to,V=a[l].piece;k===V&&t!==q&&c===N&&(b++,Ft(t)===Ft(q)&&p++,Ot(t)===Ot(q)&&E++)}return b>0?p>0&&E>0?Ve(t):E>0?Ve(t).charAt(1):Ve(t).charAt(0):""}function St(r,a,t,c,k,b=void 0,p=be.NORMAL){const E=Ft(c);if(k===We&&(E===nn||E===sn))for(let l=0;l<ka.length;l++){const Q=ka[l];r.push({color:a,from:t,to:c,piece:k,captured:b,promotion:Q,flags:p|be.PROMOTION})}else r.push({color:a,from:t,to:c,piece:k,captured:b,flags:p})}function wa(r){let a=r.charAt(0);return a>="a"&&a<="h"?r.match(/[a-h]\d.*[a-h]\d/)?void 0:We:(a=a.toLowerCase(),a==="o"?Ke:a)}function pa(r){return r.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class Sa{_board=new Array(128);_turn=et;_header={};_kings={w:Xe,b:Xe};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(a=la,{skipValidation:t=!1}={}){this.load(a,{skipValidation:t})}clear({preserveHeaders:a=!1}={}){this._board=new Array(128),this._kings={w:Xe,b:Xe},this._turn=et,this._castling={w:0,b:0},this._epSquare=Xe,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=a?this._header:{...Xa},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(a,{skipValidation:t=!1,preserveHeaders:c=!1}={}){let k=a.split(/\s+/);if(k.length>=2&&k.length<6){const E=["-","-","0","1"];a=k.concat(E.slice(-(6-k.length))).join(" ")}if(k=a.split(/\s+/),!t){const{ok:E,error:l}=dn(a);if(!E)throw new Error(l)}const b=k[0];let p=0;this.clear({preserveHeaders:c});for(let E=0;E<b.length;E++){const l=b.charAt(E);if(l==="/")p+=8;else if(Ca(l))p+=parseInt(l,10);else{const Q=l<"a"?et:lt;this._put({type:l.toLowerCase(),color:Q},Ve(p)),p++}}this._turn=k[1],k[2].indexOf("K")>-1&&(this._castling.w|=be.KSIDE_CASTLE),k[2].indexOf("Q")>-1&&(this._castling.w|=be.QSIDE_CASTLE),k[2].indexOf("k")>-1&&(this._castling.b|=be.KSIDE_CASTLE),k[2].indexOf("q")>-1&&(this._castling.b|=be.QSIDE_CASTLE),this._epSquare=k[3]==="-"?Xe:ue[k[3]],this._halfMoves=parseInt(k[4],10),this._moveNumber=parseInt(k[5],10),this._hash=this._computeHash(),this._updateSetup(a),this._incPositionCount()}fen({forceEnpassantSquare:a=!1}={}){let t=0,c="";for(let p=ue.a8;p<=ue.h1;p++){if(this._board[p]){t>0&&(c+=t,t=0);const{color:E,type:l}=this._board[p];c+=E===et?l.toUpperCase():l.toLowerCase()}else t++;p+1&136&&(t>0&&(c+=t),p!==ue.h1&&(c+="/"),t=0,p+=8)}let k="";this._castling[et]&be.KSIDE_CASTLE&&(k+="K"),this._castling[et]&be.QSIDE_CASTLE&&(k+="Q"),this._castling[lt]&be.KSIDE_CASTLE&&(k+="k"),this._castling[lt]&be.QSIDE_CASTLE&&(k+="q"),k=k||"-";let b="-";if(this._epSquare!==Xe)if(a)b=Ve(this._epSquare);else{const p=this._epSquare+(this._turn===et?16:-16),E=[p+1,p-1];for(const l of E){if(l&136)continue;const Q=this._turn;if(this._board[l]?.color===Q&&this._board[l]?.type===We){this._makeMove({color:Q,from:l,to:this._epSquare,piece:We,captured:We,flags:be.EP_CAPTURE});const q=!this._isKingAttacked(Q);if(this._undoMove(),q){b=Ve(this._epSquare);break}}}}return[c,this._turn,k,b,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(a){if(!this._board[a])return 0n;const{color:t,type:c}=this._board[a],k={w:0,b:1}[t],b={p:0,n:1,b:2,r:3,q:4,k:5}[c];return Va[k][b][a]}_epKey(){return this._epSquare===Xe?0n:Ya[this._epSquare&7]}_castlingKey(){const a=this._castling.w>>5|this._castling.b>>3;return Ja[a]}_computeHash(){let a=0n;for(let t=ue.a8;t<=ue.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(a^=this._pieceKey(t))}return a^=this._epKey(),a^=this._castlingKey(),this._turn==="b"&&(a^=sa),a}_updateSetup(a){this._history.length>0||(a!==la?(this._header.SetUp="1",this._header.FEN=a):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(la)}get(a){return this._board[ue[a]]}findPiece(a){const t=[];for(let c=ue.a8;c<=ue.h1;c++){if(c&136){c+=7;continue}!this._board[c]||this._board[c]?.color!==a.color||this._board[c].color===a.color&&this._board[c].type===a.type&&t.push(Ve(c))}return t}put({type:a,color:t},c){return this._put({type:a,color:t},c)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(a,t){this._hash^=this._pieceKey(a),this._board[a]=t,this._hash^=this._pieceKey(a)}_put({type:a,color:t},c){if(an.indexOf(a.toLowerCase())===-1||!(c in ue))return!1;const k=ue[c];if(a==Ke&&!(this._kings[t]==Xe||this._kings[t]==k))return!1;const b=this._board[k];return b&&b.type===Ke&&(this._kings[b.color]=Xe),this._set(k,{type:a,color:t}),a===Ke&&(this._kings[t]=k),!0}_clear(a){this._hash^=this._pieceKey(a),delete this._board[a]}remove(a){const t=this.get(a);return this._clear(ue[a]),t&&t.type===Ke&&(this._kings[t.color]=Xe),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const a=this._board[ue.e1]?.type===Ke&&this._board[ue.e1]?.color===et,t=this._board[ue.e8]?.type===Ke&&this._board[ue.e8]?.color===lt;(!a||this._board[ue.a1]?.type!==Nt||this._board[ue.a1]?.color!==et)&&(this._castling.w&=-65),(!a||this._board[ue.h1]?.type!==Nt||this._board[ue.h1]?.color!==et)&&(this._castling.w&=-33),(!t||this._board[ue.a8]?.type!==Nt||this._board[ue.a8]?.color!==lt)&&(this._castling.b&=-65),(!t||this._board[ue.h8]?.type!==Nt||this._board[ue.h8]?.color!==lt)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Xe)return;const a=this._epSquare+(this._turn===et?-16:16),t=this._epSquare+(this._turn===et?16:-16),c=[t+1,t-1];if(this._board[a]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==Bt(this._turn)||this._board[t]?.type!==We){this._hash^=this._epKey(),this._epSquare=Xe;return}const k=b=>!(b&136)&&this._board[b]?.color===this._turn&&this._board[b]?.type===We;c.some(k)||(this._hash^=this._epKey(),this._epSquare=Xe)}_attacked(a,t,c){const k=[];for(let b=ue.a8;b<=ue.h1;b++){if(b&136){b+=7;continue}if(this._board[b]===void 0||this._board[b].color!==a)continue;const p=this._board[b],E=b-t;if(E===0)continue;const l=E+119;if(Za[l]&tn[p.type]){if(p.type===We){if(E>0&&p.color===et||E<=0&&p.color===lt)if(c)k.push(Ve(b));else return!0;continue}if(p.type==="n"||p.type==="k")if(c){k.push(Ve(b));continue}else return!0;const Q=en[l];let q=b+Q,N=!1;for(;q!==t;){if(this._board[q]!=null){N=!0;break}q+=Q}if(!N)if(c){k.push(Ve(b));continue}else return!0}}return c?k:!1}attackers(a,t){return t?this._attacked(t,ue[a],!0):this._attacked(this._turn,ue[a],!0)}_isKingAttacked(a){const t=this._kings[a];return t===-1?!1:this._attacked(Bt(a),t)}hash(){return this._hash.toString(16)}isAttacked(a,t){return this._attacked(t,ue[a])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const a={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let c=0,k=0;for(let b=ue.a8;b<=ue.h1;b++){if(k=(k+1)%2,b&136){b+=7;continue}const p=this._board[b];p&&(a[p.type]=p.type in a?a[p.type]+1:1,p.type===Xt&&t.push(k),c++)}if(c===2)return!0;if(c===3&&(a[Xt]===1||a[ua]===1))return!0;if(c===a[Xt]+2){let b=0;const p=t.length;for(let E=0;E<p;E++)b+=t[E];if(b===0||b===p)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:a=!1,square:t=void 0,piece:c=void 0}={}){const k=this._moves({square:t,piece:c});return a?k.map(b=>new Vt(this,b)):k.map(b=>this._moveToSan(b,k))}_moves({legal:a=!0,piece:t=void 0,square:c=void 0}={}){const k=c?c.toLowerCase():void 0,b=t?.toLowerCase(),p=[],E=this._turn,l=Bt(E);let Q=ue.a8,q=ue.h1,N=!1;if(k)if(k in ue)Q=q=ue[k],N=!0;else return[];for(let X=Q;X<=q;X++){if(X&136){X+=7;continue}if(!this._board[X]||this._board[X].color===l)continue;const{type:ae}=this._board[X];let Ie;if(ae===We){if(b&&b!==ae)continue;Ie=X+da[E][0],this._board[Ie]||(St(p,E,X,Ie,We),Ie=X+da[E][1],ln[E]===Ft(X)&&!this._board[Ie]&&St(p,E,X,Ie,We,void 0,be.BIG_PAWN));for(let Ye=2;Ye<4;Ye++)Ie=X+da[E][Ye],!(Ie&136)&&(this._board[Ie]?.color===l?St(p,E,X,Ie,We,this._board[Ie].type,be.CAPTURE):Ie===this._epSquare&&St(p,E,X,Ie,We,We,be.EP_CAPTURE))}else{if(b&&b!==ae)continue;for(let Ye=0,it=ya[ae].length;Ye<it;Ye++){const dt=ya[ae][Ye];for(Ie=X;Ie+=dt,!(Ie&136);){if(!this._board[Ie])St(p,E,X,Ie,ae);else{if(this._board[Ie].color===E)break;St(p,E,X,Ie,ae,this._board[Ie].type,be.CAPTURE);break}if(ae===ua||ae===Ke)break}}}}if((b===void 0||b===Ke)&&(!N||q===this._kings[E])){if(this._castling[E]&be.KSIDE_CASTLE){const X=this._kings[E],ae=X+2;!this._board[X+1]&&!this._board[ae]&&!this._attacked(l,this._kings[E])&&!this._attacked(l,X+1)&&!this._attacked(l,ae)&&St(p,E,this._kings[E],ae,Ke,void 0,be.KSIDE_CASTLE)}if(this._castling[E]&be.QSIDE_CASTLE){const X=this._kings[E],ae=X-2;!this._board[X-1]&&!this._board[X-2]&&!this._board[X-3]&&!this._attacked(l,this._kings[E])&&!this._attacked(l,X-1)&&!this._attacked(l,ae)&&St(p,E,this._kings[E],ae,Ke,void 0,be.QSIDE_CASTLE)}}if(!a||this._kings[E]===-1)return p;const V=[];for(let X=0,ae=p.length;X<ae;X++)this._makeMove(p[X]),this._isKingAttacked(E)||V.push(p[X]),this._undoMove();return V}move(a,{strict:t=!1}={}){let c=null;if(typeof a=="string")c=this._moveFromSan(a,t);else if(a===null)c=this._moveFromSan(ca,t);else if(typeof a=="object"){const b=this._moves();for(let p=0,E=b.length;p<E;p++)if(a.from===Ve(b[p].from)&&a.to===Ve(b[p].to)&&(!("promotion"in b[p])||a.promotion===b[p].promotion)){c=b[p];break}}if(!c)throw typeof a=="string"?new Error(`Invalid move: ${a}`):new Error(`Invalid move: ${JSON.stringify(a)}`);if(this.isCheck()&&c.flags&be.NULL_MOVE)throw new Error("Null move not allowed when in check");const k=new Vt(this,c);return this._makeMove(c),this._incPositionCount(),k}_push(a){this._history.push({move:a,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(a,t){this._hash^=this._pieceKey(a),this._board[t]=this._board[a],delete this._board[a],this._hash^=this._pieceKey(t)}_makeMove(a){const t=this._turn,c=Bt(t);if(this._push(a),a.flags&be.NULL_MOVE){t===lt&&this._moveNumber++,this._halfMoves++,this._turn=c,this._epSquare=Xe;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),a.captured&&(this._hash^=this._pieceKey(a.to)),this._movePiece(a.from,a.to),a.flags&be.EP_CAPTURE&&(this._turn===lt?this._clear(a.to-16):this._clear(a.to+16)),a.promotion&&(this._clear(a.to),this._set(a.to,{type:a.promotion,color:t})),this._board[a.to].type===Ke){if(this._kings[t]=a.to,a.flags&be.KSIDE_CASTLE){const k=a.to-1,b=a.to+1;this._movePiece(b,k)}else if(a.flags&be.QSIDE_CASTLE){const k=a.to+1,b=a.to-2;this._movePiece(b,k)}this._castling[t]=0}if(this._castling[t]){for(let k=0,b=wt[t].length;k<b;k++)if(a.from===wt[t][k].square&&this._castling[t]&wt[t][k].flag){this._castling[t]^=wt[t][k].flag;break}}if(this._castling[c]){for(let k=0,b=wt[c].length;k<b;k++)if(a.to===wt[c][k].square&&this._castling[c]&wt[c][k].flag){this._castling[c]^=wt[c][k].flag;break}}if(this._hash^=this._castlingKey(),a.flags&be.BIG_PAWN){let k;t===lt?k=a.to-16:k=a.to+16,!(a.to-1&136)&&this._board[a.to-1]?.type===We&&this._board[a.to-1]?.color===c||!(a.to+1&136)&&this._board[a.to+1]?.type===We&&this._board[a.to+1]?.color===c?(this._epSquare=k,this._hash^=this._epKey()):this._epSquare=Xe}else this._epSquare=Xe;a.piece===We?this._halfMoves=0:a.flags&(be.CAPTURE|be.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===lt&&this._moveNumber++,this._turn=c,this._hash^=sa}undo(){const a=this._hash,t=this._undoMove();if(t){const c=new Vt(this,t);return this._decPositionCount(a),c}return null}_undoMove(){const a=this._history.pop();if(a===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=a.move;this._kings=a.kings,this._turn=a.turn,this._castling=a.castling,this._epSquare=a.epSquare,this._halfMoves=a.halfMoves,this._moveNumber=a.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=sa;const c=this._turn,k=Bt(c);if(t.flags&be.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:c})),t.captured)if(t.flags&be.EP_CAPTURE){let b;c===lt?b=t.to-16:b=t.to+16,this._set(b,{type:We,color:k})}else this._set(t.to,{type:t.captured,color:k});if(t.flags&(be.KSIDE_CASTLE|be.QSIDE_CASTLE)){let b,p;t.flags&be.KSIDE_CASTLE?(b=t.to+1,p=t.to-1):(b=t.to-2,p=t.to+1),this._movePiece(p,b)}return t}pgn({newline:a=`
`,maxWidth:t=0}={}){const c=[];let k=!1;for(const V in this._header)this._header[V]&&c.push(`[${V} "${this._header[V]}"]`+a),k=!0;k&&this._history.length&&c.push(a);const b=V=>{const X=this._comments[this.fen()];if(typeof X<"u"){const ae=V.length>0?" ":"";V=`${V}${ae}{${X}}`}return V},p=[];for(;this._history.length>0;)p.push(this._undoMove());const E=[];let l="";for(p.length===0&&E.push(b(""));p.length>0;){l=b(l);const V=p.pop();if(!V)break;if(!this._history.length&&V.color==="b"){const X=`${this._moveNumber}. ...`;l=l?`${l} ${X}`:X}else V.color==="w"&&(l.length&&E.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(V,this._moves({legal:!0})),this._makeMove(V)}if(l.length&&E.push(b(l)),E.push(this._header.Result||"*"),t===0)return c.join("")+E.join(" ");const Q=function(){return c.length>0&&c[c.length-1]===" "?(c.pop(),!0):!1},q=function(V,X){for(const ae of X.split(" "))if(ae){if(V+ae.length>t){for(;Q();)V--;c.push(a),V=0}c.push(ae),V+=ae.length,c.push(" "),V++}return Q()&&V--,V};let N=0;for(let V=0;V<E.length;V++){if(N+E[V].length>t&&E[V].includes("{")){N=q(N,E[V]);continue}N+E[V].length>t&&V!==0?(c[c.length-1]===" "&&c.pop(),c.push(a),N=0):V!==0&&(c.push(" "),N++),c.push(E[V]),N+=E[V].length}return c.join("")}header(...a){for(let t=0;t<a.length;t+=2)typeof a[t]=="string"&&typeof a[t+1]=="string"&&(this._header[a[t]]=a[t+1]);return this._header}setHeader(a,t){return this._header[a]=t??ba[a]??null,this.getHeaders()}removeHeader(a){return a in this._header?(this._header[a]=ba[a]||null,!0):!1}getHeaders(){const a={};for(const[t,c]of Object.entries(this._header))c!==null&&(a[t]=c);return a}loadPgn(a,{strict:t=!1,newlineChar:c=`\r?
`}={}){c!==`\r?
`&&(a=a.replace(new RegExp(c,"g"),`
`));const k=Wa(a);this.reset();const b=k.headers;let p="";for(const Q in b)Q.toLowerCase()==="fen"&&(p=b[Q]),this.header(Q,b[Q]);if(!t)p&&this.load(p,{preserveHeaders:!0});else if(b.SetUp==="1"){if(!("FEN"in b))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(b.FEN,{preserveHeaders:!0})}let E=k.root;for(;E;){if(E.move){const Q=this._moveFromSan(E.move,t);if(Q==null)throw new Error(`Invalid move in PGN: ${E.move}`);this._makeMove(Q),this._incPositionCount()}E.comment!==void 0&&(this._comments[this.fen()]=E.comment),E=E.variations[0]}const l=k.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(a,t){let c="";if(a.flags&be.KSIDE_CASTLE)c="O-O";else if(a.flags&be.QSIDE_CASTLE)c="O-O-O";else{if(a.flags&be.NULL_MOVE)return ca;if(a.piece!==We){const k=cn(a,t);c+=a.piece.toUpperCase()+k}a.flags&(be.CAPTURE|be.EP_CAPTURE)&&(a.piece===We&&(c+=Ve(a.from)[0]),c+="x"),c+=Ve(a.to),a.promotion&&(c+="="+a.promotion.toUpperCase())}return this._makeMove(a),this.isCheck()&&(this.isCheckmate()?c+="#":c+="+"),this._undoMove(),c}_moveFromSan(a,t=!1){let c=pa(a);if(t||(c==="0-0"?c="O-O":c==="0-0-0"&&(c="O-O-O")),c==ca)return{color:this._turn,from:0,to:0,piece:"k",flags:be.NULL_MOVE};let k=wa(c),b=this._moves({legal:!0,piece:k});for(let V=0,X=b.length;V<X;V++)if(c===pa(this._moveToSan(b[V],b)))return b[V];if(t)return null;let p,E,l,Q,q,N=!1;if(E=c.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),E?(p=E[1],l=E[2],Q=E[3],q=E[4],l.length==1&&(N=!0)):(E=c.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),E&&(p=E[1],l=E[2],Q=E[3],q=E[4],l.length==1&&(N=!0))),k=wa(c),b=this._moves({legal:!0,piece:p||k}),!Q)return null;for(let V=0,X=b.length;V<X;V++)if(l){if((!p||p.toLowerCase()==b[V].piece)&&ue[l]==b[V].from&&ue[Q]==b[V].to&&(!q||q.toLowerCase()==b[V].promotion))return b[V];if(N){const ae=Ve(b[V].from);if((!p||p.toLowerCase()==b[V].piece)&&ue[Q]==b[V].to&&(l==ae[0]||l==ae[1])&&(!q||q.toLowerCase()==b[V].promotion))return b[V]}}else if(c===pa(this._moveToSan(b[V],b)).replace("x",""))return b[V];return null}ascii(){let a=`   +------------------------+
`;for(let t=ue.a8;t<=ue.h1;t++){if(Ot(t)===0&&(a+=" "+"87654321"[Ft(t)]+" |"),this._board[t]){const c=this._board[t].type,b=this._board[t].color===et?c.toUpperCase():c.toLowerCase();a+=" "+b+" "}else a+=" . ";t+1&136&&(a+=`|
`,t+=8)}return a+=`   +------------------------+
`,a+="     a  b  c  d  e  f  g  h",a}perft(a){const t=this._moves({legal:!1});let c=0;const k=this._turn;for(let b=0,p=t.length;b<p;b++)this._makeMove(t[b]),this._isKingAttacked(k)||(a-1>0?c+=this.perft(a-1):c++),this._undoMove();return c}setTurn(a){return this._turn==a?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const a=[];let t=[];for(let c=ue.a8;c<=ue.h1;c++)this._board[c]==null?t.push(null):t.push({square:Ve(c),type:this._board[c].type,color:this._board[c].color}),c+1&136&&(a.push(t),t=[],c+=8);return a}squareColor(a){if(a in ue){const t=ue[a];return(Ft(t)+Ot(t))%2===0?"light":"dark"}return null}history({verbose:a=!1}={}){const t=[],c=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const k=t.pop();if(!k)break;a?c.push(new Vt(this,k)):c.push(this._moveToSan(k,this._moves())),this._makeMove(k)}return c}_getPositionCount(a){return this._positionCount.get(a)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(a){const t=this._positionCount.get(a)??0;t===1?this._positionCount.delete(a):this._positionCount.set(a,t-1)}_pruneComments(){const a=[],t={},c=k=>{k in this._comments&&(t[k]=this._comments[k])};for(;this._history.length>0;)a.push(this._undoMove());for(c(this.fen());;){const k=a.pop();if(!k)break;this._makeMove(k),c(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(a){this._comments[this.fen()]=a.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const a=this._comments[this.fen()];return delete this._comments[this.fen()],a}getComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>({fen:a,comment:this._comments[a]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>{const t=this._comments[a];return delete this._comments[a],{fen:a,comment:t}})}setCastlingRights(a,t){for(const k of[Ke,$t])t[k]!==void 0&&(t[k]?this._castling[a]|=Yt[k]:this._castling[a]&=~Yt[k]);this._updateCastlingRights();const c=this.getCastlingRights(a);return(t[Ke]===void 0||t[Ke]===c[Ke])&&(t[$t]===void 0||t[$t]===c[$t])}getCastlingRights(a){return{[Ke]:(this._castling[a]&Yt[Ke])!==0,[$t]:(this._castling[a]&Yt[$t])!==0}}moveNumber(){return this._moveNumber}}async function bn(r,a={}){const t=a.currentUser||{},c=a.userRole||t?.role||"employee";let k="chat",b=[],p=null,E=[],l=[],Q=null,q=null,N=!1,V=null,X=null;r.innerHTML=`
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
  `,pn(),await ct(),qe();const ae=r.querySelector("#tab-nav-chat"),Ie=r.querySelector("#tab-nav-lounge"),Ye=r.querySelector("#bonding-chat-main-wrap"),it=r.querySelector("#bonding-lounge-main-wrap");ae?.addEventListener("click",async()=>{k="chat",ae.classList.add("active"),Ie.classList.remove("active"),Ye.style.display="grid",it.style.display="none",qe(),p&&await Ue(p._id)}),Ie?.addEventListener("click",async()=>{k="lounge_games",Ie.classList.add("active"),ae.classList.remove("active"),Ye.style.display="none",it.style.display="block",await n()}),r.querySelector("#btn-top-new-chat")?.addEventListener("click",z),r.querySelector("#btn-top-new-group")?.addEventListener("click",B),r.querySelector("#btn-top-challenge")?.addEventListener("click",()=>w());const dt=r.querySelector("#bonding-search-input");dt&&dt.addEventListener("input",o=>{const i=o.target.value.toLowerCase().trim();r.querySelectorAll(".bonding-channel-item").forEach(s=>{const h=s.textContent.toLowerCase();s.style.display=h.includes(i)?"flex":"none"})}),At(),new MutationObserver((o,i)=>{document.body.contains(r)||(q&&clearInterval(q),X&&clearInterval(X),i.disconnect())}).observe(document.body,{childList:!0,subtree:!0});async function ct(){try{const[o,i]=await Promise.all([Oe("/bonding/channels").catch(()=>[]),Oe("/bonding/colleagues").catch(()=>[])]);if(b=o,E=i,b.length>0){const e=localStorage.getItem("ci360_bonding_active_channel");e&&b.some(s=>s._id===e)?p=b.find(s=>s._id===e):p||(p=b.find(s=>s.name.includes("Lounge"))||b[0])}Je(),p&&await Ue(p._id)}catch(o){console.error("Failed to load bonding data",o)}}async function Ue(o,i=!1){if(o)try{localStorage.setItem("ci360_bonding_active_channel",o),l=await Oe(`/bonding/channels/${o}/messages`),i?F():Z()}catch(e){console.error("Failed to load messages",e)}}let pt=0;function At(){q&&clearInterval(q),q=setInterval(async()=>{try{if(!document.body.contains(r)){clearInterval(q);return}if(pt++,pt%2===0){const o=await Oe("/bonding/channels").catch(()=>null);o&&JSON.stringify(o.map(i=>i._id+i.lastMessage?.sentAt))!==JSON.stringify(b.map(i=>i._id+i.lastMessage?.sentAt))&&(b=o,Je())}k==="chat"&&p?await Ue(p._id,!0):k==="lounge_games"&&await n(!0)}catch{}},3e3)}function Je(){const o=r.querySelector("#bonding-group-list"),i=r.querySelector("#bonding-direct-list");if(!o||!i)return;const e=b.filter(h=>h.type==="group"),s=b.filter(h=>h.type==="direct");if(e.length===0)o.innerHTML='<div class="bonding-empty-text">No group lounges yet. Click + New Group to start one!</div>';else{const h=t?._id||t?.id,S=c==="superadmin"||t?.role==="superadmin";o.innerHTML=e.map(m=>{const H=p&&p._id===m._id,R=m.createdBy&&m.createdBy.userId&&String(m.createdBy.userId)===String(h)||S;return`
          <div class="bonding-channel-item ${H?"active":""}" data-channel-id="${m._id}">
            <div class="bonding-channel-icon">${m.avatar||"👥"}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${y(m.name)}</div>
              <div class="bonding-channel-preview">${y(m.lastMessage?.content||"No messages yet")}</div>
            </div>
            
            ${R?`
              <button class="bonding-channel-del-btn" data-channel-id="${m._id}" title="Delete Group (Creator only)">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            `:`
              <button class="bonding-channel-leave-btn" data-channel-id="${m._id}" title="Leave Group">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                  <polyline points="16 17 21 12 16 7"></polyline>
                  <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
              </button>
            `}
          </div>
        `}).join("")}s.length===0?i.innerHTML='<div class="bonding-empty-text">No direct messages yet. Click + New Chat to start a conversation!</div>':i.innerHTML=s.map(h=>{const S=p&&p._id===h._id,m=h.displayName||h.name||"Colleague",H=m.slice(0,1).toUpperCase();return`
          <div class="bonding-channel-item ${S?"active":""}" data-channel-id="${h._id}">
            <div class="bonding-channel-avatar">${H}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${y(m)}</div>
              <div class="bonding-channel-preview">${y(h.lastMessage?.content||"Say hello...")}</div>
            </div>
            <button class="bonding-channel-del-btn" data-channel-id="${h._id}" title="Delete 1-on-1 Chat">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        `}).join(""),vt()}function vt(){const o=r.querySelectorAll(".bonding-channel-item");o.forEach(i=>{i.onclick=async e=>{if(e.target.closest(".bonding-channel-del-btn")||e.target.closest(".bonding-channel-leave-btn"))return;const s=i.dataset.channelId,h=b.find(S=>S._id===s);if(h){p=h,o.forEach(m=>m.classList.remove("active")),i.classList.add("active");const S=r.querySelector("#bonding-chat-main-wrap");S&&(S.classList.remove("mobile-view-sidebar"),S.classList.add("mobile-view-chat")),qe(),await Ue(h._id)}}}),r.querySelectorAll(".bonding-channel-leave-btn").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.channelId,S=b.find(m=>m._id===s)?.name||"this group";if(confirm(`Are you sure you want to leave the group "${S}"?`))try{i.disabled=!0,await $e(`/bonding/channels/${s}/leave`,{}),_(`You left "${S}"`,"info"),b=b.filter(m=>m._id!==s),p&&p._id===s&&(p=b.find(m=>m.type==="group")||b[0]||null,qe(),p&&await Ue(p._id)),Je()}catch(m){_(m.message||"Failed to leave group","error"),i.disabled=!1}}}),r.querySelectorAll(".bonding-channel-del-btn").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.channelId,h=b.find(H=>H._id===s),S=h&&h.type==="direct",m=S?"this 1-on-1 chat":`the group "${h?.name||""}"`;if(confirm(`Are you sure you want to delete ${m}? All messages will be permanently removed.`))try{i.disabled=!0,await at(`/bonding/channels/${s}`),_(S?"1-on-1 chat deleted":"Group deleted","success"),b=b.filter(H=>H._id!==s),p&&p._id===s&&(p=b[0]||null,qe(),p&&await Ue(p._id)),Je()}catch(H){_(H.message||"Failed to delete conversation","error"),i.disabled=!1}}}),r.querySelector("#btn-create-group")?.addEventListener("click",B),r.querySelector("#btn-new-direct-chat")?.addEventListener("click",z)}function qe(){const o=r.querySelector("#bonding-chat-panel");if(!o)return;if(!p){o.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">💬</div>
          <h4>Select a Conversation</h4>
          <p>Choose a group lounge or direct message on the left to start chatting with your colleagues.</p>
        </div>
      `;return}const i=y(p.displayName||p.name),e=(p.members||[]).length,s=p.type==="group",h=t?._id||t?.id,S=s?null:(p.members||[]).find(R=>R.userId?.toString()!==h?.toString()),m=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(h),H=c==="superadmin"||t?.role==="superadmin",K=m||H;o.innerHTML=`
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
              ${s?`<span>${e} members</span> · <span>${y(p.description||"Public Lounge")}</span>`:'<span>Direct Chat</span> · <span class="status-online">🟢 Active</span>'}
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
            ${K?`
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
    `,gt(S),Ae(S),ot(),x()}function Be(){if(!l||l.length===0)return`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">👋</div>
          <h4>No messages yet</h4>
          <p>Be the first to say hello or challenge a colleague to a multiplayer game!</p>
        </div>
      `;const o=t?._id||t?.id;return l.map(i=>{const e=i.sender&&i.sender.userId&&o&&i.sender.userId.toString()===o.toString();if(i.type==="system")return`
          <div class="bonding-msg-system" data-msg-id="${i._id}">
            <span>ℹ️</span> <span>${y(i.content)}</span>
            <button class="bonding-msg-del-btn mini" data-msg-id="${i._id}" title="Delete Message">&times;</button>
          </div>
        `;if(i.type==="challenge"&&i.challengeData){const m=i.challengeData,H=m.gameTitle||"Game Challenge",K=m.gameType||"dotsboxes",R=K==="dotsboxes"?"🎮":K==="ludo"?"🎲":K==="chess"?"♟️":"❌",L=m.gameState?.invitationId,ie=m.targetUserId?.toString(),fe=i.sender?.userId?.toString(),oe=o&&ie===o.toString(),ne=o&&fe===o.toString();return`
          <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${i._id}">
            <div class="bonding-msg-avatar" title="${y(i.sender?.name||"Teammate")}">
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
                  <div class="game-bubble-icon">${R}</div>
                  <div class="game-bubble-details">
                    <h4 class="game-bubble-title">${y(H)}</h4>
                    <p class="game-bubble-desc">${y(i.content)}</p>
                  </div>
                </div>

                <div class="game-bubble-status">
                  ${m.status==="pending"?'<span class="badge amber">⏳ Awaiting Response</span>':m.status==="active"||m.status==="accepted"?'<span class="badge green">🟢 Match Active</span>':m.status==="declined"?'<span class="badge red">❌ Challenge Declined</span>':m.status==="cancelled"?'<span class="badge gray">🚫 Challenge Cancelled</span>':`<span class="badge gray">${y(m.status?.toUpperCase()||"COMPLETED")}</span>`}
                </div>

                <div class="game-bubble-actions">
                  ${m.status==="pending"&&oe?`
                      <button class="game-btn-accept btn-respond-invite" data-invite-id="${L}" data-action="accept">
                        ⚔️ Accept Challenge
                      </button>
                      <button class="game-btn-decline btn-respond-invite" data-invite-id="${L}" data-action="decline">
                        Decline
                      </button>
                    `:m.status==="pending"&&ne?`
                        <div class="game-pending-text">Waiting for opponent to accept...</div>
                        <button class="game-btn-cancel btn-respond-invite" data-invite-id="${L}" data-action="cancel">
                          Cancel
                        </button>
                      `:m.status==="declined"||m.status==="cancelled"?`
                        <div class="game-pending-text" style="font-size:11.5px;color:var(--text-3);font-style:italic;">
                          ${m.status==="declined"?"Challenge was declined":"Challenge was cancelled"}
                        </div>
                      `:`
                        <button class="game-btn-play btn-launch-match-from-card" data-match-id="${m.gameState?.matchId||""}" data-invite-id="${L||""}">
                          🎮 Enter Match Arena
                        </button>
                      `}
                </div>
              </div>

              ${he(i)}
            </div>
          </div>
        `}const s=y(i.sender?.name||"Teammate"),h=I(i.createdAt),S=he(i);return`
        <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${i._id}">
          <div class="bonding-msg-avatar" title="${s}">${s.slice(0,1).toUpperCase()}</div>
          <div class="bonding-msg-bubble-wrap">
            <div class="bonding-msg-meta">
              <span class="bonding-msg-time">${h}</span>
              <button class="bonding-msg-del-btn" data-msg-id="${i._id}" title="Delete Message">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
            <div class="bonding-msg-bubble">
              ${y(i.content).replace(/\n/g,"<br/>")}
            </div>
            ${S}
          </div>
        </div>
      `}).join("")}function he(o){const i=o.reactions||[];return!i||i.length===0?"":`
      <div class="bonding-reactions-row">
        ${i.map(s=>{const h=t?._id||t?.id;return`
        <button class="bonding-rxn-tag ${(s.users||[]).some(m=>m.toString()===h?.toString())?"active":""}" data-msg-id="${o._id}" data-emoji="${s.emoji}">
          <span>${s.emoji}</span> <span>${s.users?s.users.length:1}</span>
        </button>
      `}).join("")}
      </div>
    `}function gt(o){const i=r.querySelector("#btn-mobile-back-channels");i&&(i.onclick=K=>{K.stopPropagation();const R=r.querySelector("#bonding-chat-main-wrap");R&&(R.classList.remove("mobile-view-chat"),R.classList.add("mobile-view-sidebar"))});const e=r.querySelector("#btn-chat-challenge");e&&(e.onclick=()=>{o?w(null,o.userId||o._id):w()});const s=r.querySelector("#btn-manage-members");s&&(s.onclick=P);const h=r.querySelector("#btn-delete-group");h&&(h.onclick=$);const S=r.querySelector("#btn-leave-group");S&&(S.onclick=O);const m=r.querySelector("#btn-delete-direct");m&&(m.onclick=async()=>{if(p&&confirm("Are you sure you want to delete this 1-on-1 chat? All messages will be permanently removed."))try{m.disabled=!0,await at(`/bonding/channels/${p._id}`),_("1-on-1 chat deleted successfully","success");const K=p._id;b=b.filter(R=>R._id!==K),p=b[0]||null,Je(),qe(),p&&await Ue(p._id)}catch(K){_(K.message||"Could not delete 1-on-1 chat","error"),m.disabled=!1}});const H=r.querySelector("#btn-clear-chat");H&&(H.onclick=async()=>{if(p&&confirm("Are you sure you want to clear all messages in this conversation?"))try{H.disabled=!0,await at(`/bonding/channels/${p._id}/messages`),_("Chat messages cleared","success"),l=[],Z()}catch(K){_(K.message||"Could not clear chat messages","error")}finally{H.disabled=!1}})}function Ae(o){const i=r.querySelector("#bonding-message-input"),e=r.querySelector("#btn-send-message"),s=r.querySelector("#btn-quick-emoji"),h=r.querySelector("#btn-input-challenge");i&&i.addEventListener("keydown",S=>{S.key==="Enter"&&!S.shiftKey&&(S.preventDefault(),rt())}),e&&(e.onclick=rt),h&&(h.onclick=()=>{o?w(null,o.userId||o._id):w()}),s&&(s.onclick=S=>{S.stopPropagation(),i&&g(s,m=>{const H=i.selectionStart??i.value.length,K=i.selectionEnd??i.value.length,R=i.value;i.value=R.substring(0,H)+m+R.substring(K),i.focus();const L=H+m.length;try{i.setSelectionRange(L,L)}catch{}})})}function ot(){r.querySelectorAll(".btn-respond-invite").forEach(s=>{s.onclick=async()=>{const h=s.dataset.inviteId,S=s.dataset.action;await C(h,S)}}),r.querySelectorAll(".btn-launch-match-from-card").forEach(s=>{s.onclick=async()=>{const h=s.dataset.matchId,S=s.dataset.inviteId;if(h){A(h);return}try{s.disabled=!0;const m=await Oe("/bonding/invitations"),K=(m.incoming||[]).concat(m.sent||[]).find(ie=>ie._id===S||ie.matchId&&ie.matchId.toString()===S);if(K&&K.matchId){A(K.matchId);return}const L=(await Oe("/bonding/matches").catch(()=>[])||[]).find(ie=>ie.invitationId===S||ie._id===S);if(L){A(L._id);return}_("Match has not started yet or has finished","warning")}catch(m){_(m.message||"Could not load match","error")}finally{s.disabled=!1}}}),r.querySelectorAll(".bonding-msg-del-btn").forEach(s=>{s.onclick=async h=>{h.stopPropagation();const S=s.dataset.msgId;if(confirm("Are you sure you want to delete this message?"))try{s.disabled=!0,await at(`/bonding/messages/${S}`),l=l.filter(m=>m._id!==S),F(),_("Message deleted","success")}catch(m){_(m.message||"Failed to delete message","error"),s.disabled=!1}}}),r.querySelectorAll(".bonding-rxn-tag").forEach(s=>{s.onclick=async()=>{const h=s.dataset.msgId,S=s.dataset.emoji;await ut(h,S)}}),r.querySelectorAll(".bonding-add-rxn-btn").forEach(s=>{s.onclick=h=>{const S=s.dataset.msgId;M(h.currentTarget,async m=>{await ut(S,m)})}})}async function rt(){const o=r.querySelector("#bonding-message-input");if(!o||!p||N)return;const i=o.value.trim();if(i)try{N=!0,o.value="";const e=await $e(`/bonding/channels/${p._id}/messages`,{content:i,type:"text"});l.push(e),Z(),x()}catch(e){_(e.message||"Failed to send message","error")}finally{N=!1,o.focus()}}async function ut(o,i){try{const e=await $e(`/bonding/messages/${o}/react`,{emoji:i}),s=l.find(h=>h._id===o);s&&(s.reactions=e,F())}catch(e){_(e.message||"Failed to react","error")}}function x(){const o=r.querySelector("#bonding-messages-feed");o&&(o.scrollTop=o.scrollHeight)}function F(){const o=r.querySelector("#bonding-messages-feed");if(!o)return;const i=o.scrollHeight-o.scrollTop<=o.clientHeight+80;o.innerHTML=Be(),ot(),i&&x()}function Z(){const o=r.querySelector("#bonding-messages-feed");o&&(o.innerHTML=Be(),ot())}async function n(o=!1){const i=r.querySelector("#bonding-lounge-main-wrap");if(i){o||(i.innerHTML='<div class="bonding-loading-text" style="padding:40px;text-align:center">Loading Games Arena & Live Matches...</div>');try{const e=await Oe("/bonding/games/overview");Q=e;const s=e.myStats||{},h=e.availableGames||[],S=e.incomingChallenges||[],m=e.sentChallenges||[],H=e.activeMatches||[],K=e.recentMatches||[],R=t?._id||t?.id;i.innerHTML=`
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
              ${h.map(L=>`
                <div class="lounge-game-card" data-game-id="${L.id}">
                  <div class="game-card-icon">${L.icon}</div>
                  <div class="game-card-content">
                    <h4 class="game-card-title">${y(L.name)}</h4>
                    <p class="game-card-desc">${y(L.desc)}</p>
                    <div class="game-card-meta">
                      <span class="meta-pill">⏱️ ${L.duration}</span>
                      ${L.id==="ludo"||L.id==="dotsboxes"?`<span class="meta-pill">👥 Up to 4 Players</span><span class="meta-pill">${L.id==="dotsboxes"?"🎮 16 Boxes Grid":"🎯 4 Pawns / Base"}</span>`:'<span class="meta-pill">👥 2 Players</span>'}
                    </div>
                  </div>
                  <button class="lounge-card-challenge-btn btn-challenge-game" data-game-id="${L.id}" data-game-title="${y(L.name)}">
                    ${L.id==="dotsboxes"?"⚔️ Play Dots & Boxes (2P–4P)":L.id==="ludo"?"⚔️ Play Ludo (2P–4P)":"⚔️ Challenge Employee"}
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
                <span class="badge blue">${S.length+m.length} Total</span>
              </div>

              <!-- Incoming -->
              <h5 class="sub-box-title">Incoming Challenges (${S.length})</h5>
              ${S.length===0?'<div class="box-empty-text">No incoming challenges waiting. Start one with a teammate!</div>':`
                  <div class="lounge-invites-list">
                    ${S.map(L=>`
                      <div class="lounge-invite-item incoming">
                        <div class="invite-left">
                          <div class="invite-avatar">${(L.sender.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${y(L.gameTitle)}</span>
                            <span class="invite-sender">from <strong>${y(L.sender.name)}</strong> (${y(L.sender.role)})</span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <button class="btn-invite-accept btn-respond-invite" data-invite-id="${L._id}" data-action="accept">
                            Accept ⚔️
                          </button>
                          <button class="btn-invite-decline btn-respond-invite" data-invite-id="${L._id}" data-action="decline">
                            Decline
                          </button>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `}

              <!-- Sent -->
              <h5 class="sub-box-title" style="margin-top: 18px;">Sent Challenges (${m.length})</h5>
              ${m.length===0?'<div class="box-empty-text">No pending outgoing invitations.</div>':`
                  <div class="lounge-invites-list">
                    ${m.map(L=>`
                      <div class="lounge-invite-item outgoing">
                        <div class="invite-left">
                          <div class="invite-avatar">${(L.recipient.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${y(L.gameTitle)}</span>
                            <span class="invite-sender">sent to <strong>${y(L.recipient.name)}</strong></span>
                          </div>
                        </div>
                        <div class="invite-actions">
                          <span class="badge amber">Pending</span>
                          <button class="btn-invite-cancel btn-respond-invite" data-invite-id="${L._id}" data-action="cancel">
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
                <span class="badge green">${H.length} Live</span>
              </div>

              ${H.length===0?'<div class="box-empty-text" style="padding: 24px 0">No active matches in progress right now. Accept an invitation or challenge a teammate to begin!</div>':`
                  <div class="lounge-active-matches-list">
                    ${H.map(L=>{const fe=(L.players||L.gameState?.players||[L.player1,L.player2].filter(Boolean)).filter(j=>j.userId&&j.userId.toString()!==R?.toString()),oe=L.player1?.userId?.toString()===R?.toString()?L.player2:L.player1,ne=fe.length>0?fe.map(j=>y(j.name)).join(", "):oe?.name?y(oe.name):"Colleagues",pe=R&&L.currentTurnUserId&&L.currentTurnUserId.toString()===R.toString();return`
                        <div class="lounge-active-match-card ${pe?"turn-active":""}">
                          <div class="active-match-left">
                            <span class="match-game-icon">${L.gameType==="dotsboxes"?"🎮":L.gameType==="ludo"?"🎲":L.gameType==="chess"?"♟️":"❌"}</span>
                            <div>
                              <div class="match-game-title">${y(L.gameTitle)}</div>
                              <div class="match-opp-text">Opponent(s): <strong>${ne}</strong></div>
                            </div>
                          </div>

                          <div class="active-match-right">
                            <span class="match-turn-tag ${pe?"my-turn":"wait"}">
                              ${pe?"⚡ Your Turn!":"⏳ Opponent Turn"}
                            </span>
                            <button class="btn-resume-match" data-match-id="${L._id}">
                              Resume Match 🎮
                            </button>
                            <button class="btn-delete-match" data-match-id="${L._id}" title="Delete Match">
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
              ${K.length>0?`
                <button class="btn-clear-matches" id="btn-clear-matches" title="Clear all completed matches">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                  </svg>
                  <span>Clear History</span>
                </button>
              `:""}
            </div>

            ${K.length===0?'<div class="box-empty-text">No recently completed matches found.</div>':`
                <div class="lounge-recent-matches-grid">
                  ${K.map(L=>{const fe=R&&L.player1.userId.toString()===R.toString()?L.player2:L.player1,oe=R&&L.winnerId&&L.winnerId.toString()===R.toString(),ne=L.status==="draw";return`
                      <div class="recent-match-card">
                        <div class="recent-card-head">
                          <span class="recent-game-title">${y(L.gameTitle)}</span>
                          <span class="recent-date">${I(L.completedAt||L.updatedAt)}</span>
                          <button class="btn-delete-match mini" data-match-id="${L._id}" title="Delete Match Record">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                        <div class="recent-card-body">
                          <div>Opponent: <strong>${y(fe.name)}</strong></div>
                          <div class="recent-outcome ${oe?"win":ne?"draw":"loss"}">
                            ${oe?"🏆 VICTORY":ne?"🤝 DRAW":"DEFEAT"}
                            <span style="font-size:11px;font-weight:normal;color:var(--text-3)">(${y(L.winningReason||L.status)})</span>
                          </div>
                        </div>
                        <div style="display:flex;gap:8px;margin-top:4px;">
                          <button class="btn-recent-rematch" data-match-id="${L._id}" style="flex:1;">
                            🔄 Rematch
                          </button>
                          <button class="btn-delete-match text-btn" data-match-id="${L._id}" title="Delete Match Record">
                            Delete
                          </button>
                        </div>
                      </div>
                    `}).join("")}
                </div>
              `}
          </div>
        </div>
      `,f()}catch(e){i.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">⚠️</div>
          <h4>Failed to load Games Arena</h4>
          <p>${y(e.message)}</p>
        </div>
      `}}}function f(){r.querySelectorAll(".btn-challenge-game").forEach(i=>{i.onclick=()=>{const e=i.dataset.gameId;w(e)}}),r.querySelectorAll(".btn-respond-invite").forEach(i=>{i.onclick=async()=>{const e=i.dataset.inviteId,s=i.dataset.action;await C(e,s),await n()}}),r.querySelectorAll(".btn-resume-match").forEach(i=>{i.onclick=()=>{const e=i.dataset.matchId;A(e)}}),r.querySelectorAll(".btn-recent-rematch").forEach(i=>{i.onclick=async()=>{const e=i.dataset.matchId;try{i.disabled=!0;const s=await $e(`/bonding/matches/${e}/action`,{action:"rematch"});s.match&&(_("Rematch created! Opening arena ⚔️","success"),A(s.match._id))}catch(s){_(s.message||"Could not start rematch","error")}finally{i.disabled=!1}}}),r.querySelectorAll(".btn-delete-match").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.matchId;if(confirm("Are you sure you want to delete this match record?"))try{i.disabled=!0,await at(`/bonding/matches/${s}`),_("Match deleted successfully","success"),await n()}catch(h){_(h.message||"Failed to delete match","error")}finally{i.disabled=!1}}});const o=r.querySelector("#btn-clear-matches");o&&(o.onclick=async()=>{if(confirm("Are you sure you want to delete all completed matches in history?"))try{o.disabled=!0,await at("/bonding/matches?filter=completed"),_("Completed matches history cleared","success"),await n()}catch(i){_(i.message||"Failed to clear matches","error")}finally{o.disabled=!1}})}function w(o=null,i=null){const e=r.querySelector("#bonding-modals-root"),s=t?._id||t?.id,h=new Set(["employee","admin","superadmin"]),S=E.filter(oe=>!oe.isSelf&&oe._id.toString()!==s?.toString()&&h.has(oe.role));let m=o||"dotsboxes",H=i?i.toString():null,K=2,R=H?[H]:[],L="none";function ie(){const oe=S.find(ee=>ee._id.toString()===H),ne=m==="dotsboxes"||m==="ludo",pe=K-1,j=R.length===pe;e.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card challenge-flow-modal">
            <div class="bonding-modal-header">
              <h3>⚔️ ${m==="dotsboxes"?"Play Dots & Boxes (2P, 3P, 4P)":m==="ludo"?"Play Ludo (2P, 3P, 4P)":"Multiplayer Game Challenge"}</h3>
              <button class="bonding-modal-close">&times;</button>
            </div>

            <div class="bonding-modal-body">
              <!-- Step 1: Select Game -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">Step 1 — Choose Game</div>
                <div class="game-select-pills">
                  <button class="game-pill-btn ${m==="dotsboxes"?"active":""}" data-game="dotsboxes">
                    <span>🎮</span> <span>Dots & Boxes</span>
                  </button>
                  <button class="game-pill-btn ${m==="ludo"?"active":""}" data-game="ludo">
                    <span>🎲</span> <span>Ludo Royale</span>
                  </button>
                  <button class="game-pill-btn ${m==="tictactoe"?"active":""}" data-game="tictactoe">
                    <span>❌</span> <span>Tic-Tac-Toe</span>
                  </button>
                </div>
              </div>

              <!-- MULTIPLAYER: Step 2 Player Count Selector (2P, 3P, 4P) -->
              ${ne?`
                <div class="flow-step-box">
                  <div class="flow-step-lbl">Step 2 — Select Player Mode</div>
                  <div class="ludo-mode-pills">
                    <button class="ludo-mode-btn ${K===2?"active":""}" data-count="2">
                      👥 2P Duel (1v1)
                    </button>
                    <button class="ludo-mode-btn ${K===3?"active":""}" data-count="3">
                      ⚔️ 3P Battle (3 Players)
                    </button>
                    <button class="ludo-mode-btn ${K===4?"active":""}" data-count="4">
                      👑 4P Royale (4 Players)
                    </button>
                  </div>
                </div>
              `:""}

              <!-- Step: Opponent Selection -->
              <div class="flow-step-box">
                <div class="flow-step-lbl">
                  ${ne?`Step ${ne?3:2} — Select Colleagues to Play With (${R.length}/${pe} Selected) *`:"Step 2 — Select Employee to Challenge *"}
                </div>
                <div class="emp-search-wrap">
                  <input type="text" id="flow-emp-search" placeholder="🔍 Search employee by name or role..." class="bonding-input" />
                </div>

                <div class="eligible-emp-list" id="eligible-emp-list-wrap">
                  ${S.map(ee=>{const ye=ne?R.includes(ee._id.toString()):H===ee._id.toString();return`
                      <div class="eligible-emp-item ${ye?"selected":""}" data-user-id="${ee._id}">
                        <div class="emp-item-avatar">${ee.name.slice(0,1).toUpperCase()}</div>
                        <div class="emp-item-info">
                          <span class="emp-item-name">${y(ee.name)}</span>
                          <span class="emp-item-role">${y(ee.role==="superadmin"?"Superadmin":ee.role==="admin"?"Admin":"Employee")} · ${y(ee.email||"")}</span>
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
                  <div><strong>Game:</strong> ${m==="dotsboxes"?`🎮 Dots & Boxes (${K} Players)`:m==="ludo"?`🎲 Ludo (${K} Players · 4 Pawns)`:"❌ Tic-Tac-Toe Challenge"}</div>
                  ${ne?`
                    <div><strong>Opponents:</strong> ${R.length>0?R.map(ee=>{const ye=S.find(W=>W._id.toString()===ee);return ye?`<strong>${y(ye.name)}</strong>`:"Colleague"}).join(", "):'<span style="color:#ef4444">⚠️ Please select '+pe+" colleague(s)</span>"}</div>
                  `:`
                    <div><strong>Opponent:</strong> ${oe?`<strong>${y(oe.name)}</strong> (${y(oe.role)})`:'<span style="color:#ef4444">⚠️ No employee selected yet</span>'}</div>
                  `}
                </div>
              </div>
            </div>

            <div class="bonding-modal-footer">
              <button class="bonding-btn-secondary" id="btn-cancel-challenge-flow">Cancel</button>
              <button class="bonding-btn-primary" id="btn-submit-challenge-flow" ${(ne?!j:!H)?"disabled":""}>
                ${m==="dotsboxes"?`Start ${K}P Dots & Boxes 🎮`:m==="ludo"?`Start ${K}P Ludo Match 🎲`:"Send Challenge 🚀"}
              </button>
            </div>
          </div>
        </div>
      `,fe()}function fe(){e.querySelector(".bonding-modal-close").onclick=()=>{e.innerHTML=""},e.querySelector("#btn-cancel-challenge-flow").onclick=()=>{e.innerHTML=""},e.querySelectorAll(".game-pill-btn").forEach(pe=>{pe.onclick=()=>{m=pe.dataset.game,ie()}}),e.querySelectorAll(".ludo-mode-btn").forEach(pe=>{pe.onclick=()=>{K=Number(pe.dataset.count),R=R.slice(0,K-1),ie()}});const oe=e.querySelector("#flow-emp-search");oe&&(oe.oninput=pe=>{const j=pe.target.value.toLowerCase().trim();e.querySelectorAll(".eligible-emp-item").forEach(ee=>{const ye=ee.textContent.toLowerCase();ee.style.display=ye.includes(j)?"flex":"none"})}),e.querySelectorAll(".eligible-emp-item").forEach(pe=>{pe.onclick=()=>{const j=pe.dataset.userId;if(m==="dotsboxes"||m==="ludo"){const ye=K-1;R.includes(j)?R=R.filter(W=>W!==j):R.length<ye?R.push(j):R[ye-1]=j}else H=j;ie()}});const ne=e.querySelector("#btn-submit-challenge-flow");ne&&(ne.onclick=async()=>{if(m==="dotsboxes"){const pe=K-1;if(R.length<pe){_(`Please select ${pe} colleague(s) to play with`,"warning");return}try{ne.disabled=!0,ne.textContent="Launching Dots & Boxes...";const j=await $e("/bonding/matches/instant-dotsboxes",{playerCount:K,targetUserIds:R});e.innerHTML="",_(`Dots & Boxes match started (${K} Players)! 🎮`,"success"),j&&j._id&&A(j._id)}catch(j){_(j.message||"Failed to start Dots & Boxes match","error"),ne.disabled=!1,ne.textContent=`Start ${K}P Dots & Boxes 🎮`}return}if(m==="ludo"){const pe=K-1;if(R.length<pe){_(`Please select ${pe} colleague(s) to play with`,"warning");return}try{ne.disabled=!0,ne.textContent="Launching Match...";const j=await $e("/bonding/matches/instant-ludo",{playerCount:K,targetUserIds:R});e.innerHTML="",_(`Ludo match started (${K} Players)! 🎲`,"success"),j&&j._id&&A(j._id)}catch(j){_(j.message||"Failed to start Ludo match","error"),ne.disabled=!1,ne.textContent=`Start ${K}P Ludo Match 🎲`}return}if(!H){_("Please select an employee to challenge","warning");return}try{ne.disabled=!0,ne.textContent="Sending Challenge...",await $e("/bonding/invitations",{gameType:m,targetUserId:H,matchSettings:{timerMode:L},channelId:null}),_("Game challenge delivered to personal chat! Awaiting acceptance ⚔️","success"),e.innerHTML="",await loadChannels();const pe=b.find(j=>j.type==="direct"&&j.members?.some(ee=>(ee.userId||ee._id)?.toString()===H));pe?selectChannel(pe):p&&await Ue(p._id),k==="lounge_games"&&await n()}catch(pe){_(pe.message||"Could not send challenge","error"),ne.disabled=!1,ne.textContent="Send Challenge 🚀"}})}ie()}async function C(o,i){if(!(!o||!i))try{const e=await Jt(`/bonding/invitations/${o}/respond`,{action:i});i==="accept"?(_("Challenge accepted! Entering match arena ⚔️","success"),e.match&&A(e.match._id)):i==="decline"?(_("Challenge declined","info"),r.querySelectorAll(`[data-invite-id="${o}"]`).forEach(s=>{const h=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");h&&h.remove()})):i==="cancel"&&(_("Challenge cancelled","info"),r.querySelectorAll(`[data-invite-id="${o}"]`).forEach(s=>{const h=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");h&&h.remove()})),p&&await Ue(p._id),k==="lounge_games"&&await n()}catch(e){_(e.message||"Action failed","error")}}async function A(o){if(!o)return;V=o,X&&clearInterval(X);const i=r.querySelector("#bonding-modals-root");let e=null,s=null,h=[],S="",m=null,H=!1,K=!1,R=0;function L(W){return W?JSON.stringify({status:W.status,turn:W.currentTurnUserId?.toString(),turnColor:W.turn,movesCount:W.moves?.length,dice:W.gameState?.dice,rolled:W.gameState?.rolled,lastRoll:W.gameState?.lastRoll,lastRollColor:W.gameState?.lastRollColor,lastRollBy:W.gameState?.lastRollBy,lastActionText:W.gameState?.lastActionText,tokens:W.gameState?.tokens,board:W.gameState?.board,grid:W.gameState?.grid,fen:W.gameState?.fen,hLines:W.gameState?.hLines,vLines:W.gameState?.vLines,boxes:W.gameState?.boxes,scores:W.gameState?.scores,draw:W.drawOfferedBy?.toString(),rematchOfferedBy:W.rematchOfferedBy?.toString(),rematchDeclined:!!W.rematchDeclined}):""}async function ie(){try{return e=await Oe(`/bonding/matches/${o}`),e}catch(W){return _(W.message||"Could not load match","error"),fe(),null}}if(e=await ie(),!e)return;S=L(e);function fe(){X&&clearInterval(X),m&&clearTimeout(m),H=!1,V=null,i.innerHTML="",k==="lounge_games"&&n(!0),p&&Ue(p._id,!0)}X=setInterval(async()=>{if(!V||V!==o){clearInterval(X);return}if(!(K&&Date.now()-R<2500))try{const W=await Oe(`/bonding/matches/${o}`);if(!W)return;const re=L(W);if(re!==S){if(S=re,e=W,W.rematchDeclined){_("Rematch was declined","info"),fe();return}oe()}}catch{}},800);function oe(){if(!e)return;const W=t?._id||t?.id,re=W&&e.player1?.userId?.toString()===W.toString(),xe=re?e.player1:e.player2||e.player1,le=re&&e.player2||e.player1,me=W&&e.currentTurnUserId&&e.currentTurnUserId.toString()===W.toString(),ge=e.status!=="active";let Le=[];e.gameState?.players&&Array.isArray(e.gameState.players)&&e.gameState.players.length>0?Le=e.gameState.players:Le=[e.player1,e.player2].filter(Boolean);const ze=[{emoji:"🐻",name:"Gentle Bear"},{emoji:"🦌",name:"Clever Deer"},{emoji:"🦊",name:"Swift Fox"},{emoji:"🦁",name:"Mighty Lion"}];i.innerHTML=`
        <div class="bonding-modal-backdrop">
          <div class="bonding-modal-card game-arena-modal arena-split-layout">
            <!-- Dedicated Top-Right Close Button -->
            <button class="arena-close-btn" id="btn-close-arena" title="Exit Match">&times;</button>

            <!-- Left Sidebar Panel with Players & Controls -->
            <aside class="arena-sidebar-panel">
              <div class="arena-sidebar-players">
                ${Le.map((de,Te)=>{const ke=ze[Te]||{emoji:"🎮",name:"Challenger"},De=de.userId&&W&&de.userId.toString()===W.toString();let _e=!1,Re="✕";if(e.gameType==="tictactoe"){const ce=de.assignedRole||(Te===0?"X":"O");_e=(e.turn===ce||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!ge,Re=ce==="O"?"◯":"✕"}else if(e.gameType==="dotsboxes"){const ce=e.turn||e.gameState?.turnColor;_e=(de.color&&de.color===ce||e.gameState?.turnIndex!==void 0&&e.gameState.turnIndex===Te||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!ge,Re="⏹"}else if(e.gameType==="ludo"){const ce=e.turn||e.gameState?.turnColor;_e=(de.color&&de.color===ce||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!ge,Re="🎲"}else{const ce=de.assignedRole||(Te===0?"white":"black");_e=(e.turn===ce||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!ge,Re="♟"}let T="";e.gameType==="dotsboxes"&&e.gameState?.scores?T=` · ${e.gameState.scores[de.color]||0} pts`:e.gameType==="ludo"&&e.gameState?.tokens&&(T=` · ${(e.gameState.tokens[de.color]||[]).filter(Me=>Me.step>=57).length}/4 Home`);const U=de.name?de.name:ke.name,u=De?"You":"Opponent";return`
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
                        <div class="game-player-name" title="${y(U)}">${y(U)}</div>
                        <div class="game-player-role">${u}${T}</div>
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
              ${e.drawOfferedBy&&e.drawOfferedBy.toString()!==W?.toString()&&!ge?`
                <div class="arena-draw-offer-banner">
                  <span>🤝 ${y(le?.name||"Opponent")} has offered a draw. Accept?</span>
                  <div style="display:flex;gap:8px;">
                    <button class="btn-accept-draw" id="btn-confirm-accept-draw">Accept Draw</button>
                    <button class="btn-decline-draw" id="btn-confirm-decline-draw">Decline</button>
                  </div>
                </div>
              `:""}

              <!-- Main Playing Board -->
              <div class="arena-board-wrap">
                ${e.gameType==="dotsboxes"?ne(re):""}
                ${e.gameType==="chess"?pe(re):""}
                ${e.gameType==="tictactoe"?j():""}
                ${e.gameType==="ludo"?ee(re):""}
              </div>

              <!-- Match Result Banner (When finished) -->
              ${ge?`
                <div class="arena-game-over-banner">
                  <div class="game-over-icon">${e.winnerId&&e.winnerId.toString()===W?.toString()?"🏆":e.status==="draw"?"🤝":"🎖️"}</div>
                  <div class="game-over-text">
                    <h4>${e.winnerId&&e.winnerId.toString()===W?.toString()?"VICTORY!":e.status==="draw"?"STALEMATE / DRAW":`${y(e.winnerName)} Wins!`}</h4>
                    <p>Reason: ${y(e.winningReason||"Match concluded")}</p>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    ${e.rematchOfferedBy&&e.rematchOfferedBy.toString()===W?.toString()?`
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
      `,ye(me,re,xe)}function ne(W,re,xe){const le=e.gameState||{},me=le.rows||4,ge=le.cols||4,Le=le.players||[{...e.player1,color:"red",assignedRole:"red"},{...e.player2,color:"blue",assignedRole:"blue"}],ze=le.activeColors||["red","blue"],de=e.turn||le.turnColor||"red",Te=t?._id||t?.id,De=(Le.find(Se=>Se.userId&&Se.userId.toString()===Te?.toString())||Le[0])?.color||(W?"red":"blue"),_e=De===de&&e.status==="active",Re=le.scores||{red:0,blue:0,green:0,amber:0},T=le.hLines||Array(me+1).fill(null).map(()=>Array(ge).fill(null)),U=le.vLines||Array(me).fill(null).map(()=>Array(ge+1).fill(null)),u=le.boxes||Array(me).fill(null).map(()=>Array(ge).fill(null)),ce={red:{name:"Red",hex:"#ef4444",light:"rgba(239,68,68,0.18)",border:"#f87171"},blue:{name:"Blue",hex:"#3b82f6",light:"rgba(59,130,246,0.18)",border:"#60a5fa"},green:{name:"Green",hex:"#10b981",light:"rgba(16,185,129,0.18)",border:"#34d399"},amber:{name:"Amber",hex:"#f59e0b",light:"rgba(245,158,11,0.18)",border:"#fbbf24"}},se=Le.find(Se=>Se.color===de),Me=se?y(se.name):de.toUpperCase();let G=[];for(let Se=0;Se<=me*2;Se++)for(let ve=0;ve<=ge*2;ve++){const je=Se%2===0,bt=ve%2===0;if(je&&bt)G.push(`
              <div class="dots-cell dot-intersection" data-r="${Se/2}" data-c="${ve/2}">
                <span class="dots-dot"></span>
              </div>
            `);else if(je&&!bt){const Ee=Se/2,Fe=Math.floor(ve/2),Ce=T[Ee]&&T[Ee][Fe],J=!!Ce,He=Ce?.color||"",Pe=_e&&!J&&e.status==="active";G.push(`
              <div 
                class="dots-cell dots-line h-line ${J?"drawn color-"+He:""} ${Pe?"clickable my-color-"+De:""}"
                data-type="h" 
                data-r="${Ee}" 
                data-c="${Fe}"
                role="button"
                tabindex="${Pe?"0":"-1"}"
                title="${J?`Drawn by ${y(Ce.player||He)}`:Pe?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else if(!je&&bt){const Ee=Math.floor(Se/2),Fe=ve/2,Ce=U[Ee]&&U[Ee][Fe],J=!!Ce,He=Ce?.color||"",Pe=_e&&!J&&e.status==="active";G.push(`
              <div 
                class="dots-cell dots-line v-line ${J?"drawn color-"+He:""} ${Pe?"clickable my-color-"+De:""}"
                data-type="v" 
                data-r="${Ee}" 
                data-c="${Fe}"
                role="button"
                tabindex="${Pe?"0":"-1"}"
                title="${J?`Drawn by ${y(Ce.player||He)}`:Pe?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else{const Ee=Math.floor(Se/2),Fe=Math.floor(ve/2),Ce=u[Ee]&&u[Ee][Fe],J=!!Ce,He=Ce?.owner||"",Pe=Ce?.ownerName?Ce.ownerName.charAt(0).toUpperCase():He.charAt(0).toUpperCase();G.push(`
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
            ${ze.map(Se=>{const ve=Le.find(Fe=>Fe.color===Se)||{name:ce[Se].name},je=de===Se&&e.status==="active",bt=ve.userId&&ve.userId.toString()===Te?.toString(),Ee=Re[Se]||0;return`
                <div class="dots-player-card ${Se} ${je?"is-turn-active":""}">
                  <div class="dots-player-header">
                    <span class="dots-player-dot" style="background:${ce[Se].hex}"></span>
                    <span class="dots-player-name">${y(ve.name)} ${bt?"(You)":""}</span>
                    ${je?'<span class="dots-turn-pill">TURN</span>':""}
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
              ${G.join("")}
            </div>
          </div>

          <!-- Console & Status Bar -->
          <div class="dotsboxes-console-bar">
            <div class="dots-guidance ${_e?"highlight":""}">
              ${_e?`👉 It is your turn (<strong>${ce[De].name}</strong>)! Click any open line between two dots to draw.`:`⏳ Waiting for <strong>${Me}</strong> (<strong>${ce[de]?.name||de}</strong>) to draw a line...`}
            </div>
            <div class="dots-caption">
              ${y(le.lastActionText||"Connect 4 sides to claim a box and earn a bonus turn!")}
            </div>
          </div>
        </div>
      `}function pe(W){const re=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",xe=new Sa(re),le=W?e.player1.assignedRole==="white":e.player2.assignedRole==="white",me={p:"♟",r:"♜",n:"♞",b:"♝",q:"♛",k:"♚",P:"♙",R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔"},ge=le?["a","b","c","d","e","f","g","h"]:["h","g","f","e","d","c","b","a"],Le=le?[8,7,6,5,4,3,2,1]:[1,2,3,4,5,6,7,8];let ze='<div class="chess-board-grid">';for(const ke of Le)for(const De of ge){const _e=`${De}${ke}`,Re=xe.get(_e),T=(De.charCodeAt(0)-97+ke)%2!==0,U=s===_e,u=h.includes(_e),ce=Re?Re.color==="w"?me[Re.type.toUpperCase()]:me[Re.type]:"";ze+=`
            <div class="chess-sq ${T?"light":"dark"} ${U?"selected":""} ${u?"legal-dot":""}" data-square="${_e}">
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
      `}function j(){const W=e.gameState?.board||Array(9).fill(null),re=e.winningCells||[];return`
        <div class="ttt-modern-court">
          <div class="ttt-modern-grid">
            ${W.map((xe,le)=>{const me=re.includes(le);let ge="";return xe==="X"?ge=`
                  <svg class="ttt-svg-symbol x" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <line x1="15" y1="15" x2="43" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                    <line x1="43" y1="15" x2="15" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                  </svg>
                `:xe==="O"&&(ge=`
                  <svg class="ttt-svg-symbol o" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <circle cx="29" cy="29" r="16" stroke="#FF2A5F" stroke-width="8" fill="none"/>
                  </svg>
                `),`
                <div class="ttt-cell ttt-modern-tile ${xe?"filled":"empty"} ${me?"win-cell":""}" data-cell-idx="${le}">
                  ${ge}
                </div>
              `}).join("")}
          </div>
        </div>
      `}function ee(W,re,xe){const le=e.gameState||{},me=le.activeColors||["red","green"],ge=le.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],Le=le.tokens||{},ze=d=>{const v=Le[d]||(d==="red"?le.p1Tokens:d==="green"?le.p2Tokens:[])||[];return Array.from({length:4},(Y,te)=>v[te]||{id:te,step:-1})},de=ze("red"),Te=ze("green"),ke=ze("yellow"),De=ze("blue"),_e=t?._id||t?.id,T=(ge.find(d=>d.userId&&d.userId.toString()===_e?.toString())||ge[0])?.color||(W?"red":"green"),U=le.turnColor||e.turn||"red",u=T===U&&e.status==="active",ce=!!le.rolled,se=le.dice,Me=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]],G=[[7,1],[7,2],[7,3],[7,4],[7,5]],Se=[[1,7],[2,7],[3,7],[4,7],[5,7]],ve=[[7,13],[7,12],[7,11],[7,10],[7,9]],je=[[13,7],[12,7],[11,7],[10,7],[9,7]],bt=[0,8,13,21,26,34,39,47];function Ee(d,v){return v<0?null:v>=56?d==="red"?[7,6]:d==="green"?[6,7]:d==="yellow"?[7,8]:[8,7]:d==="red"?v<=50?Me[v]:G[v-51]:d==="green"?v<=50?Me[(13+v)%52]:Se[v-51]:d==="yellow"?v<=50?Me[(26+v)%52]:ve[v-51]:v<=50?Me[(39+v)%52]:je[v-51]}function Fe(d,v){return d!==T||!u||!ce||!se||e.status!=="active"?!1:v.step===-1?se===6:v.step>=0&&v.step+se<=56}const Ce={},J=(d,v)=>{v.forEach(Y=>{if(Y.step>=0&&Y.step<56){const te=Ee(d,Y.step);if(te){const we=te[0]+","+te[1];(Ce[we]=Ce[we]||[]).push({color:d,id:Y.id,step:Y.step,movable:Fe(d,Y)})}}})};me.includes("red")&&J("red",de),me.includes("green")&&J("green",Te),me.includes("yellow")&&J("yellow",ke),me.includes("blue")&&J("blue",De);const He={};Me.forEach(([d,v],Y)=>{He[d+","+v]=Y});const Pe={};G.forEach(([d,v],Y)=>{Pe[d+","+v]=Y+1});const Qe={};Se.forEach(([d,v],Y)=>{Qe[d+","+v]=Y+1});const ht={};ve.forEach(([d,v],Y)=>{ht[d+","+v]=Y+1});const Ut={};je.forEach(([d,v],Y)=>{Ut[d+","+v]=Y+1});const Ht=[];for(let d=0;d<15;d++)for(let v=0;v<15;v++){if(d<6&&v<6||d<6&&v>8||d>8&&v<6||d>8&&v>8||d>=6&&d<=8&&v>=6&&v<=8)continue;const Y=d+","+v,te=He[Y],we=te!==void 0&&bt.includes(te),st=d===6&&v===1,ft=d===1&&v===8,nt=d===8&&v===13,Wt=d===13&&v===6,Aa=Pe[Y],Ia=Qe[Y],Da=ht[Y],_a=Ut[Y];let xt="ludo-cell";st?xt+=" cell-red-start":ft?xt+=" cell-green-start":nt?xt+=" cell-yellow-start":Wt?xt+=" cell-blue-start":Aa?xt+=" cell-red-stretch":Ia?xt+=" cell-green-stretch":Da?xt+=" cell-yellow-stretch":_a?xt+=" cell-blue-stretch":we&&(xt+=" cell-safe-star");const Ea=Ce[Y]||[];Ht.push(`
            <div class="${xt}" style="grid-row:${d+1};grid-column:${v+1}" data-pos="${Y}">
              ${we?'<span class="cell-star-glyph">⭐</span>':""}
              ${st||ft||nt||Wt?'<span class="cell-arrow-glyph">➔</span>':""}
              ${Ea.map(Dt=>`
                <div class="ludo-token token-${Dt.color} ${Dt.movable?"movable":""}" data-token-id="${Dt.id}" data-color="${Dt.color}" title="${Dt.color.toUpperCase()} Pawn ${Dt.id+1}">
                  <span>${Dt.id+1}</span>
                </div>
              `).join("")}
            </div>
          `)}function ea(d,v=!1){if(v||!d)return`
            <div class="ludo-direct-number-box num-prompt" role="img" aria-label="Dice ready">
              <span class="ludo-direct-num prompt-icon" style="font-size:30px;line-height:1;">🎲</span>
            </div>
          `;const Y=Math.max(1,Math.min(6,Number(d)||1));return`
          <div class="ludo-direct-number-box num-${Y}" role="img" aria-label="Number ${Y}">
            <span class="ludo-direct-num">${Y}</span>
          </div>
        `}function It(d,v,Y,te,we){const st=`${d}-yard`;if(!Y)return`
            <div class="ludo-yard ${st}">
              <div class="yard-box decorative">
                <div class="yard-title">${v} (Inactive)</div>
              </div>
            </div>
          `;const ft=we.filter(nt=>nt.step===56).length;return`
          <div class="ludo-yard ${st} ${U===d?"yard-active-turn":""}">
            <div class="yard-box">
              <div class="yard-title">
                <span>${v}</span>
                ${ft>0?`<span class="yard-home-badge" title="${ft} of 4 pawns reached Home!">👑 ${ft}/4 Home</span>`:""}
                ${te?`<small class="yard-player-lbl">${y(te.name)}${te.isBot?" 🤖":""}</small>`:""}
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
        `}const Mt=ge.find(d=>d.color==="red"),Gt=ge.find(d=>d.color==="green"),ta=ge.find(d=>d.color==="yellow"),aa=ge.find(d=>d.color==="blue"),jt=ge.find(d=>d.color===U)||(U==="red"?Mt:Gt),yt=jt?y(jt.name):U.toUpperCase(),na={red:"🔴",green:"🟢",yellow:"🟡",blue:"🔵"}[U]||"🔴",mt=!!(ce&&(se||le.lastRoll&&le.lastRollColor===U)),kt=se||(mt?le.lastRoll:null),Pt=u&&!mt&&e.status==="active",D=ze(T).filter(d=>Fe(T,d));return`
        <div class="ludo-arena-layout">
          <div class="ludo-board-grid">
            <!-- 1. Red Base Yard (Top-Left 6x6) -->
            ${It("red","🔴 Red Base",me.includes("red"),Mt,de)}

            <!-- 2. Green Base Yard (Top-Right 6x6) -->
            ${It("green","🟢 Green Base",me.includes("green"),Gt,Te)}

            <!-- 3. Blue Base Yard (Bottom-Left 6x6) -->
            ${It("blue","🔵 Blue Base",me.includes("blue"),aa,De)}

            <!-- 4. Yellow Base Yard (Bottom-Right 6x6) -->
            ${It("yellow","🟡 Yellow Base",me.includes("yellow"),ta,ke)}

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
                class="ludo-3d-dice ${Pt?"clickable":""} ${mt?"just-rolled":""} border-${U}"
                id="btn-interactive-ludo-dice"
                role="button"
                tabindex="${Pt?"0":"-1"}"
                title="${Pt?"Tap dice to roll!":u?"Choose a pawn to move":mt?`${yt} rolled ${kt}`:`Waiting for ${yt} to roll`}"
                style="${Pt?"cursor:pointer;touch-action:manipulation;":""}"
              >
                ${ea(kt,!mt)}
              </div>
            </div>

            <div class="ludo-console-status-pane">
              <div class="ludo-turn-indicator-bar">
                <span class="ludo-turn-dot ${U}"></span>
                <span class="ludo-turn-player-tag">
                  <strong>${yt}</strong> (${U.toUpperCase()})
                </span>
                ${u?'<span class="badge green" style="font-size:10px;padding:2px 6px;">YOUR TURN</span>':`<span class="badge blue" style="font-size:10px;padding:2px 6px;">OPPONENT'S TURN</span>`}
              </div>

              <div class="ludo-guidance-message ${u&&mt?"highlight":""}">
                ${u&&!mt&&e.status==="active"?"👉 It is your turn! <strong>Click the dice</strong> to roll!":u&&mt&&e.status==="active"?D.length>0?D.length===1?`🎲 Rolled <strong>${kt}</strong>! Auto-advancing single pawn...`:`🎲 Rolled <strong>${kt}</strong>! Tap your <strong>glowing pawn</strong> to move!`:`🎲 Rolled <strong>${kt}</strong>. No legal moves possible — turn passing...`:e.status==="active"?mt?`🎲 ${na} <strong>${yt}</strong> rolled <strong>${kt}</strong>!`:`⏳ Waiting for <strong>${yt}</strong> to roll the dice...`:"🏁 Match Concluded"}
              </div>

              <div class="ludo-last-action-caption">
                ${y(le.lastActionText||"Match live!")}
              </div>
            </div>
          </div>
        </div>
      `}function ye(W,re,xe){const le=i.querySelector("#btn-close-arena");le&&(le.onclick=fe);const me=i.querySelector("#btn-sidebar-leave");me&&(me.onclick=fe);const ge=i.querySelector("#btn-arena-settings");ge&&(ge.onclick=()=>{_(`🎮 ${e.gameTitle} • Code ${(e._id||"7370").slice(-4).toUpperCase()} • Audio & Visual cues enabled`,"info")});const Le=i.querySelector("#btn-arena-resign");Le&&(Le.onclick=async()=>{if(confirm("Are you sure you want to resign this match?"))try{Le.disabled=!0,await $e(`/bonding/matches/${o}/action`,{action:"resign"}),await ie(),oe()}catch(T){_(T.message||"Resign failed","error"),Le.disabled=!1}});const ze=i.querySelector("#btn-arena-draw");ze&&(ze.onclick=async()=>{try{await $e(`/bonding/matches/${o}/action`,{action:"offer_draw"}),_("Draw offer sent to opponent","info"),await ie(),oe()}catch(T){_(T.message||"Draw offer failed","error")}});const de=i.querySelector("#btn-confirm-accept-draw");de&&(de.onclick=async()=>{try{await $e(`/bonding/matches/${o}/action`,{action:"accept_draw"}),_("Draw agreed!","info"),await ie(),oe()}catch(T){_(T.message,"error")}});const Te=i.querySelector("#btn-confirm-decline-draw");Te&&(Te.onclick=async()=>{try{await $e(`/bonding/matches/${o}/action`,{action:"decline_draw"}),await ie(),oe()}catch(T){_(T.message,"error")}}),[i.querySelector("#btn-arena-delete-match"),i.querySelector("#btn-arena-delete-match-ended")].filter(Boolean).forEach(T=>{T.onclick=async()=>{if(confirm("Are you sure you want to permanently delete this match?"))try{T.disabled=!0,await at(`/bonding/matches/${o}`),_("Match deleted","success"),fe(),k==="lounge_games"&&await n()}catch(U){_(U.message||"Failed to delete match","error"),T.disabled=!1}}});const De=i.querySelector("#btn-arena-rematch-action");De&&(De.onclick=async()=>{try{De.disabled=!0,De.textContent="Requesting...";const T=await $e(`/bonding/matches/${o}/action`,{action:"rematch_request"});T.match&&(e=T.match,S=L(T.match),oe(),_("Rematch request sent! Waiting for opponent ⚔️","info"))}catch(T){_(T.message||"Rematch request failed","error"),De.disabled=!1,De.textContent="🔄 Request Rematch"}});const _e=i.querySelector("#btn-arena-accept-rematch");_e&&(_e.onclick=async()=>{try{_e.disabled=!0,_e.textContent="Starting...";const T=await $e(`/bonding/matches/${o}/action`,{action:"rematch_accept"});T.match&&(e=T.match,S=L(T.match),_("Rematch started! Same game is live ⚔️","success"),oe())}catch(T){_(T.message||"Could not accept rematch","error"),_e.disabled=!1}});const Re=i.querySelector("#btn-arena-decline-rematch");if(Re&&(Re.onclick=async()=>{try{await $e(`/bonding/matches/${o}/action`,{action:"rematch_decline"}),_("Rematch declined","info"),fe()}catch{fe()}}),e.gameType==="dotsboxes"&&W&&e.status==="active"&&i.querySelectorAll(".dots-line.clickable").forEach(T=>{T.onclick=async()=>{const U=T.dataset.type,u=T.dataset.r,ce=T.dataset.c;try{T.style.opacity="0.5";const se=await $e(`/bonding/matches/${o}/move`,{type:U,r:u,c:ce});e=se,S=L(se),oe()}catch(se){T.style.opacity="1",_(se.message||"Failed to draw line","error")}}}),e.gameType==="chess"&&W&&e.status==="active"){const T=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",U=new Sa(T),u=xe.assignedRole==="white"?"w":"b";i.querySelectorAll(".chess-sq").forEach(ce=>{ce.onclick=async()=>{const se=ce.dataset.square;if(s){if(s===se){s=null,h=[],oe();return}if(h.includes(se)){const G=U.get(s);let Se;G&&G.type==="p"&&(se.endsWith("8")||se.endsWith("1"))&&(Se=prompt("Pawn Promotion! Choose: q (Queen), r (Rook), b (Bishop), n (Knight)","q")||"q");try{const ve={from:s,to:se,promotion:Se?Se.toLowerCase():void 0};s=null,h=[],e=await $e(`/bonding/matches/${o}/move`,{move:ve}),oe()}catch(ve){_(ve.message||"Illegal chess move","error"),s=null,h=[],oe()}return}}const Me=U.get(se);Me&&Me.color===u?(s=se,h=U.moves({square:se,verbose:!0}).map(Se=>Se.to),oe()):(s=null,h=[],oe())}})}if(e.gameType==="tictactoe"&&W&&e.status==="active"&&i.querySelectorAll(".ttt-cell.empty").forEach(T=>{T.onclick=async()=>{const U=T.dataset.cellIdx;try{T.style.opacity="0.5",e=await $e(`/bonding/matches/${o}/move`,{cellIndex:Number(U)}),oe()}catch(u){_(u.message||"Invalid move","error")}}}),e.gameType==="ludo"&&e.status==="active"){const T=e.gameState||{},U=!!T.rolled,u=T.turnColor||e.turn||"red",ce=!!(U&&(T.dice||T.lastRoll&&T.lastRollColor===u)),se=t?._id||t?.id,Me=T.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],G=se&&e.player1.userId.toString()===se.toString(),ve=(Me.find(Ce=>Ce.userId&&Ce.userId.toString()===se?.toString())||(G?Me[0]:Me[1]))?.color||(G?"red":"green"),je=ve===u&&e.status==="active",bt=Me.find(Ce=>Ce.color===u)||(u==="red"?e.player1:e.player2),Ee=y(bt?.name||(u==="red"?"Player 1":"Player 2")),Fe=i.querySelector("#btn-interactive-ludo-dice");if(Fe){const Ce=async J=>{if(J&&(J.preventDefault(),J.stopPropagation()),!je){_(`${Ee}'s turn right now`,"info");return}if(ce){_("Dice already rolled! Tap your glowing pawn to move.","info");return}if(e.status!=="active"){_("Match has ended","info");return}if(K||Fe.dataset.rolling==="true")return;K=!0,R=Date.now(),Fe.dataset.rolling="true",Fe.classList.add("rolling");let He=0;const Pe=setInterval(()=>{He++;const Qe=Math.floor(Math.random()*6)+1;Fe.innerHTML=renderNumberDisplay(Qe),He>=4&&clearInterval(Pe)},50);try{const Qe=await $e(`/bonding/matches/${o}/move`,{action:"roll"});clearInterval(Pe),e=Qe,S=L(Qe),oe()}catch(Qe){clearInterval(Pe),_(Qe.message||"Failed to roll dice","error"),Fe&&(delete Fe.dataset.rolling,Fe.classList.remove("rolling"))}finally{K=!1}};Fe.onclick=Ce,Fe.onkeydown=J=>{(J.key==="Enter"||J.key===" ")&&(J.preventDefault(),Ce(J))}}if(je&&ce){const J=(T.tokens||{})[ve]||[],He=T.dice||T.lastRoll||0,Pe=J.filter(Qe=>Qe.step===-1&&He===6||Qe.step>=0&&Qe.step+He<=56);if(Pe.length===1&&!H){H=!0;const Qe=Pe[0];m&&clearTimeout(m),m=setTimeout(async()=>{try{const ht=await $e(`/bonding/matches/${o}/move`,{action:"move",tokenId:Number(Qe.id)});e=ht,S=L(ht),H=!1,oe()}catch(ht){H=!1,_(ht.message||"Auto-move failed","error")}},400)}}je&&U&&i.querySelectorAll(".ludo-token.movable").forEach(Ce=>{Ce.onclick=async J=>{J.stopPropagation();const He=Ce.dataset.tokenId;try{Ce.style.opacity="0.5";const Pe=await $e(`/bonding/matches/${o}/move`,{action:"move",tokenId:Number(He)});e=Pe,S=L(Pe),oe()}catch(Pe){_(Pe.message||"Invalid token move","error"),Ce.style.opacity="1"}}})}}oe()}function P(){if(!p||p.type==="direct")return;const o=r.querySelector("#bonding-modals-root"),i=R=>R==="employee"||R==="admin"||R==="superadmin",e=p.members||[],s=new Set(e.map(R=>R.userId?.toString())),h=E.filter(R=>i(R.role)&&!s.has(R._id.toString()));o.innerHTML=`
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
                  ${h.map(R=>`
                    <option value="${R._id}">${y(R.name)} (${y(R.role==="superadmin"?"Superadmin":R.role==="admin"?"Admin":"Employee")})</option>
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
              <label class="bonding-form-label">Current Members (${e.length}):</label>
              <div class="bonding-members-list">
                ${e.map(R=>{const L=t?._id||t?.id,ie=L&&R.userId&&R.userId.toString()===L.toString(),fe=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(L),oe=c==="superadmin"||t?.role==="superadmin",ne=fe||oe;return`
                    <div class="bonding-member-item">
                      <div class="bonding-member-left">
                        <div class="bonding-member-avatar">${(R.name||"U").slice(0,1).toUpperCase()}</div>
                        <div class="bonding-member-info">
                          <span class="bonding-member-name">${y(R.name)} ${ie?'<span class="you-badge">(You)</span>':""}</span>
                          <span class="bonding-member-role">${y(R.role||"Member")}</span>
                        </div>
                      </div>
                      <div class="bonding-member-actions">
                        ${ie?`
                          <button class="bonding-btn-danger btn-leave-group-action" data-user-id="${R.userId}">
                            🚪 Leave Group
                          </button>
                        `:ne?`
                          <button class="bonding-btn-danger btn-remove-member" data-user-id="${R.userId}" data-name="${y(R.name)}">
                            Remove
                          </button>
                        `:""}
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>

            ${(()=>{const R=t?._id||t?.id,L=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(R),ie=c==="superadmin"||t?.role==="superadmin";return L||ie?`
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""};const S=o.querySelector("#btn-modal-delete-group");S&&(S.onclick=()=>{o.innerHTML="",$()});const m=o.querySelector("#btn-modal-leave-group");m&&(m.onclick=()=>{o.innerHTML="",O()}),o.querySelectorAll(".btn-leave-group-action").forEach(R=>{R.onclick=()=>{o.innerHTML="",O()}});const H=o.querySelector("#btn-submit-add-member");H&&(H.onclick=async()=>{const L=o.querySelector("#sel-add-colleague").value;if(!L){_("Please select a colleague to add","warning");return}try{H.disabled=!0,H.textContent="Adding...";const ie=await Jt(`/bonding/channels/${p._id}/members`,{action:"add",userIds:[L]});_("Colleague added to group! 🎉","success"),p=ie.channel,o.innerHTML="",await Ue(p._id),qe()}catch(ie){_(ie.message||"Failed to add member","error"),H.disabled=!1,H.textContent="Add to Group"}}),o.querySelectorAll(".btn-remove-member").forEach(R=>{R.onclick=async()=>{const L=R.dataset.userId,ie=R.dataset.name;if(confirm(`Are you sure you want to remove ${ie} from this group?`))try{R.disabled=!0;const fe=await Jt(`/bonding/channels/${p._id}/members`,{action:"remove",userId:L});_(`${ie} removed from group`,"info"),p=fe.channel,o.innerHTML="",await Ue(p._id),qe()}catch(fe){_(fe.message||"Failed to remove member","error"),R.disabled=!1}}})}async function O(){if(!p||p.type==="direct")return;const o=p.name;if(confirm(`Are you sure you want to leave the group "${o}"?`))try{await $e(`/bonding/channels/${p._id}/leave`,{}),_(`You left "${o}"`,"info"),b=await Oe("/bonding/channels").catch(()=>[]),p=b.find(e=>e.type==="group")||b[0]||null,Je(),qe(),p&&await Ue(p._id)}catch(e){_(e.message||"Failed to leave group","error")}}async function $(){if(!p||p.type==="direct")return;const o=p.name;if(confirm(`Are you sure you want to delete the group "${o}"?

All messages in this lounge will be deleted.`))try{await at(`/bonding/channels/${p._id}`),_(`Group "${o}" deleted successfully`,"success"),b=await Oe("/bonding/channels").catch(()=>[]),p=b.find(e=>e.type==="group")||b[0]||null,Je(),qe(),p&&await Ue(p._id)}catch(e){_(e.message||"Failed to delete group","error")}}function z(){const o=r.querySelector("#bonding-modals-root"),i=h=>h==="employee"||h==="admin"||h==="superadmin",e=E.filter(h=>!h.isSelf&&i(h.role));o.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>💬 Start a Personal Direct Chat</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>
          <div class="bonding-modal-body">
            <p class="bonding-hint-text">Choose any employee or administrator to start a 1-on-1 private conversation.</p>
            <div class="bonding-user-pick-list">
              ${e.map(h=>`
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""},o.querySelectorAll(".bonding-user-pick-item").forEach(h=>{h.onclick=async()=>{const S=h.dataset.userId;try{const m=await $e("/bonding/channels",{type:"direct",targetUserId:S});o.innerHTML="",b=await Oe("/bonding/channels"),p=b.find(H=>H._id===m._id)||m,Je(),qe(),await Ue(p._id)}catch(m){_(m.message||"Failed to open personal chat","error")}}})}function B(){const o=r.querySelector("#bonding-modals-root"),i=m=>m==="employee"||m==="admin"||m==="superadmin",e=E.filter(m=>!m.isSelf&&i(m.role));o.innerHTML=`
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
                ${e.map(m=>`
                  <label class="bonding-check-label">
                    <input type="checkbox" class="new-group-member-chk" value="${m._id}" />
                    <span>${y(m.name)} (${y(m.role==="superadmin"?"Superadmin":m.role==="admin"?"Admin":"Employee")})</span>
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""},o.querySelector("#btn-cancel-create-grp").onclick=()=>{o.innerHTML=""};let s="👥";const h=o.querySelectorAll(".avatar-opt");h.forEach(m=>{m.onclick=()=>{h.forEach(H=>H.classList.remove("active")),m.classList.add("active"),s=m.textContent.trim()}});const S=o.querySelector("#btn-confirm-create-grp");S.onclick=async()=>{const m=o.querySelector("#new-group-name"),H=o.querySelector("#new-group-desc"),K=m.value.trim();if(!K){_("Please enter a group name","warning"),m.focus();return}const R=o.querySelectorAll(".new-group-member-chk:checked"),L=Array.from(R).map(ie=>ie.value);try{S.disabled=!0,S.textContent="Creating...";const ie=await $e("/bonding/channels",{type:"group",name:K,description:H.value.trim(),avatar:s,memberIds:L});_(`Group "${K}" created! 🎉`,"success"),o.innerHTML="",b=await Oe("/bonding/channels"),p=b.find(fe=>fe._id===ie._id)||ie,Je(),qe(),await Ue(p._id)}catch(ie){_(ie.message||"Failed to create group","error"),S.disabled=!1,S.textContent="Create Group 🎉"}}}function g(o,i){const e=document.querySelector(".bonding-chat-emoji-palette");if(e){e.remove();return}const s=[{name:"Smileys & Faces",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","😊","😇","🙂","😉","😍","🥰","😘","😋","😎","🤔","🤨","😐","😴","🤯","🥳","🥺"]},{name:"Hands & People",icon:"👍",emojis:["👍","👎","👏","🙌","👐","🤝","✌️","🤞","🤟","🤘","🤙","👈","👉","👆","👇","💪","🫡","🙏","🙋","🙆"]},{name:"Celebration & Work",icon:"🎉",emojis:["🎉","🎊","🔥","✨","💯","🚀","🎯","🏆","🥇","⭐","🌟","💡","📌","💼","📊","📈","⏱️","⏳","✅","❌","⚡"]},{name:"Break & Fun",icon:"☕",emojis:["☕","🍵","🍕","🍔","🍟","🎂","🍰","🍩","🍿","🍺","🍻","🎮","🎲","🎯","🧩","🎵","🏖️","⚽","❤️","💖","💙"]}];let h=0;const S=document.createElement("div");S.className="bonding-chat-emoji-palette";function m(){const R=s[h];S.innerHTML=`
        <div class="emoji-palette-tabs">
          ${s.map((L,ie)=>`
            <button class="emoji-tab-btn ${ie===h?"active":""}" data-cat-idx="${ie}" title="${L.name}">
              ${L.icon}
            </button>
          `).join("")}
        </div>
        <div class="emoji-palette-header">
          <span>${R.name}</span>
          <button class="emoji-palette-close" type="button">&times;</button>
        </div>
        <div class="emoji-palette-grid">
          ${R.emojis.map(L=>`
            <button class="chat-emoji-cell" data-e="${L}" type="button">${L}</button>
          `).join("")}
        </div>
      `,S.querySelectorAll(".emoji-tab-btn").forEach(L=>{L.onclick=ie=>{ie.stopPropagation(),h=Number(L.dataset.catIdx),m()}}),S.querySelector(".emoji-palette-close").onclick=L=>{L.stopPropagation(),S.remove()},S.querySelectorAll(".chat-emoji-cell").forEach(L=>{L.onclick=ie=>{ie.stopPropagation(),i(L.dataset.e),S.remove()}})}m();const H=o.getBoundingClientRect();S.style.position="fixed",S.style.bottom=`${window.innerHeight-H.top+8}px`,S.style.left=`${Math.max(12,Math.min(window.innerWidth-300,H.left-40))}px`,document.body.appendChild(S);const K=R=>{!S.contains(R.target)&&R.target!==o&&!o.contains(R.target)&&(S.remove(),document.removeEventListener("click",K))};setTimeout(()=>document.addEventListener("click",K),10)}function M(o,i){const e=document.querySelector(".bonding-emoji-popup");e&&e.remove();const s=["👍","❤️","🔥","😂","🎉","👏","🎯","✨","🙌","💯","🚀","💡"],h=document.createElement("div");h.className="bonding-emoji-popup",h.innerHTML=s.map(H=>`<button class="emoji-opt-btn" data-e="${H}">${H}</button>`).join("");const S=o.getBoundingClientRect();h.style.top=`${S.bottom+window.scrollY+6}px`,h.style.left=`${S.left+window.scrollX}px`,document.body.appendChild(h),h.querySelectorAll(".emoji-opt-btn").forEach(H=>{H.onclick=K=>{K.stopPropagation(),i(H.dataset.e),h.remove()}});const m=H=>{h.contains(H.target)||(h.remove(),document.removeEventListener("click",m))};setTimeout(()=>document.addEventListener("click",m),10)}function I(o){if(!o)return"";try{return new Date(o).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch{return""}}}function pn(){const r=document.getElementById("ci360-bonding-styles");r&&r.remove();const a=document.createElement("style");a.id="ci360-bonding-styles",a.textContent=`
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

    `,document.head.appendChild(a)}function $a(r){if(!r)return"";const a=y(r),t=/(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;return a.replace(t,c=>`<a href="${c}" target="_blank" rel="noopener noreferrer" class="ci-360-inline-link">${c} ↗</a>`)}const ga=[{key:"To Do",label:"To Do",badgeClass:"todo"},{key:"Content",label:"Content",badgeClass:"content"},{key:"Design",label:"Design",badgeClass:"design"},{key:"Under Review",label:"Under Review",badgeClass:"review"},{key:"Ready to Leave",label:"Ready to Leave",badgeClass:"ready"}],Tt=[{key:"Task",label:"Task",icon:"📝",slug:"task"},{key:"Bug",label:"Bug",icon:"🐛",slug:"bug"},{key:"Feature",label:"Feature",icon:"✨",slug:"feature"},{key:"Internal",label:"Internal",icon:"🏢",slug:"internal"},{key:"Infrastructure",label:"Infrastructure",icon:"⚙️",slug:"infrastructure"},{key:"Client Request",label:"Client Request",icon:"💼",slug:"client-request"},{key:"General",label:"General",icon:"📌",slug:"general"}],Rt=[{key:"Critical",label:"Critical",icon:"🔴 ⬆⬆",color:"#ef4444"},{key:"High",label:"High",icon:"🟠 ⬆",color:"#f97316"},{key:"Medium",label:"Medium",icon:"🟡 〓",color:"#eab308"},{key:"Low",label:"Low",icon:"🟢 ⬇",color:"#22c55e"}];async function mn(r,a={}){const{userRole:t="employee",currentUser:c=null,initialTicketId:k=null}=a,b=t==="superadmin"||t==="admin";if(t==="client"||c&&c.role==="client"){r.innerHTML=`
      <div style="padding:40px;text-align:center;color:#ef4444;font-size:16px;font-weight:700;">
        ⛔ Access Denied: Support Tickets are internal to company staff only.
      </div>
    `;return}let p=[],E={},l=[],Q=[],q={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:a.initialJobId||"all",myIssuesOnly:!1},N=null,V="comments",X=!1;r.innerHTML=`
    <div class="ci-360-module-wrap">
      <!-- Top Header Toolbar -->
      <div class="ci-360-header-bar">
        <div class="ci-360-header-left">
          <div class="ci-360-breadcrumb">
            <span class="ci-360-project-icon">CI</span>
            <span>CI360 / SUPPORT / ${b?"ALL TICKETS (ADMIN)":"MY ASSIGNED TICKETS"}</span>
          </div>
          <div class="ci-360-title-row">
            <h2 class="ci-360-main-title">🎫 ${b?"Support Tickets Board":"Support Tickets"}</h2>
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
  `,await Promise.all([it(),Ye(),dt(),Ct()]),ct(),pt(),Ue(),qe(),k&&gt(k);const ae=setInterval(()=>{if(!document.contains(r)){clearInterval(ae);return}!(r.querySelector(".dragging")||r.querySelector("input:focus")||r.querySelector("textarea:focus"))&&!N&&he()},12e3),Ie=()=>{document.contains(r)&&!N&&he()};window.addEventListener("focus",Ie);async function Ye(){try{const x=new URLSearchParams;q.search&&x.set("search",q.search),q.priority!=="all"&&x.set("priority",q.priority),q.category!=="all"&&x.set("category",q.category),q.assigneeId!=="all"&&x.set("assigneeId",q.assigneeId),q.jobId&&q.jobId!=="all"&&x.set("jobId",q.jobId),q.reporterId&&q.reporterId!=="all"&&x.set("reporterId",q.reporterId),q.scope==="created"&&x.set("reporterId",c?._id||c?.id),q.scope==="assigned"&&x.set("assigneeId",c?._id||c?.id),q.myIssuesOnly&&x.set("myIssuesOnly","true");const F=await Oe("/tickets?"+x.toString());p=Array.isArray(F)?F:[]}catch(x){_(x.message||"Failed to load tickets",!0),p=[]}}async function it(){try{E=await Oe("/tickets/stats")}catch(x){console.warn("Could not fetch ticket stats:",x)}}async function dt(){try{let x;try{x=await Oe("/tickets/staff")}catch{x=await Oe("/users")}l=(x||[]).filter(F=>F.active!==!1&&F.role!=="client")}catch(x){console.warn("Could not fetch employees:",x),l=[]}}async function Ct(){try{const x=await Oe("/jobs?limit=250");Q=Array.isArray(x)?x:x?.jobs||[]}catch(x){console.warn("Could not fetch jobs:",x)}}function ct(){const x=r.querySelector("#ci-360-stats-root");x&&(x.innerHTML=`
      <div class="ci-360-stat-card ${q.status==="all"&&!q.myIssuesOnly?"active":""}" data-stat-filter="all">
        <span class="ci-360-stat-val">${E.total||0}</span>
        <span class="ci-360-stat-lbl">Total Tickets</span>
      </div>
      <div class="ci-360-stat-card ${q.status==="To Do"?"active":""}" data-stat-filter="To Do">
        <span class="ci-360-stat-val">${E.toDo||0}</span>
        <span class="ci-360-stat-lbl">To Do</span>
      </div>
      <div class="ci-360-stat-card content ${q.status==="Content"?"active":""}" data-stat-filter="Content">
        <span class="ci-360-stat-val">${E.content??(E.inProgress||0)}</span>
        <span class="ci-360-stat-lbl">Content</span>
      </div>
      <div class="ci-360-stat-card design ${q.status==="Design"?"active":""}" data-stat-filter="Design">
        <span class="ci-360-stat-val">${E.design||0}</span>
        <span class="ci-360-stat-lbl">Design</span>
      </div>
      <div class="ci-360-stat-card review ${q.status==="Under Review"?"active":""}" data-stat-filter="Under Review">
        <span class="ci-360-stat-val">${E.underReview||0}</span>
        <span class="ci-360-stat-lbl">Under Review</span>
      </div>
      <div class="ci-360-stat-card ready ${q.status==="Ready to Leave"?"active":""}" data-stat-filter="Ready to Leave">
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
    `,x.querySelectorAll(".ci-360-stat-card").forEach(F=>{F.onclick=async()=>{const Z=F.dataset.statFilter;Z==="all"?(q.status="all",q.priority="all"):Z==="critical"?(q.priority="Critical",q.status="all"):(q.status=Z,q.priority="all"),await he()}}))}function Ue(){const x=r.querySelector("#ci-360-filter-assignee");x&&(x.innerHTML=`
        <option value="all">Assignee: All</option>
        <option value="unassigned">Unassigned</option>
        ${l.map(Z=>`
          <option value="${Z._id}" ${q.assigneeId===Z._id.toString()?"selected":""}>
            ${y(Z.name)} (${y(Z.role)})
          </option>
        `).join("")}
      `);const F=r.querySelector("#ci-360-filter-job");F&&(F.innerHTML=`
        <option value="all">Linked Job: All</option>
        ${Q.map(Z=>`
          <option value="${Z._id}" ${q.jobId===Z._id.toString()?"selected":""}>
            📁 ${y(Z.title||"Untitled Job")}
          </option>
        `).join("")}
      `)}function pt(){const x=r.querySelector("#ci-360-board-columns-root");if(!x)return;const F={};ga.forEach(Z=>{F[Z.key]=[]}),p.forEach(Z=>{let n=Z.status||"To Do";n==="In Progress"?n="Content":n==="Resolved"?n="Under Review":n==="Closed"&&(n="Ready to Leave"),F[n]||(F[n]=[]),F[n].push(Z)}),x.innerHTML=ga.map(Z=>{const n=F[Z.key]||[];return`
        <div class="ci-360-board-column" data-status="${Z.key}">
          <div class="ci-360-column-header">
            <div class="ci-360-col-title-wrap">
              <span class="ci-360-col-title">${y(Z.label)}</span>
              <span class="ci-360-col-badge">${n.length}</span>
            </div>
          </div>
          <div class="ci-360-cards-list" data-column-status="${Z.key}">
            ${n.length===0?`
              <div style="padding:18px 6px;text-align:center;color:#475569;font-size:11px;font-style:italic;">
                No tickets
              </div>
            `:n.map(f=>At(f)).join("")}
          </div>
        </div>
      `}).join(""),Je(),vt()}function At(x){const F=Tt.find(B=>B.key===x.category)||Tt[0],Z=Rt.find(B=>B.key===x.priority)||Rt[2],n=x.dueDate&&new Date(x.dueDate)<new Date&&x.status!=="Ready to Leave"&&x.status!=="Closed",f=(x.subtasks||[]).filter(B=>B.completed).length,w=(x.subtasks||[]).length,C=Array.isArray(x.assignees)&&x.assignees.length>0?x.assignees:x.assignee&&x.assignee.userId?[x.assignee]:[],A=c?._id||c?.id,P=x.reporter&&x.reporter.userId&&String(x.reporter.userId)===String(A)||x.userId&&String(x.userId)===String(A),O=t==="superadmin"||c?.role==="superadmin",$=P||O;let z="";if(C.length===0)z='<div class="ci-360-avatar unassigned" title="Unassigned">?</div>';else{const B=C.slice(0,3),g=C.length-3;z=`
        <div class="ci-360-avatar-group">
          ${B.map(M=>`
            <div class="ci-360-avatar" title="Assignee: ${y(M.name||"Member")} (${y(M.role||"")})">
              ${(M.avatar||M.name?.slice(0,1)||"U").toUpperCase()}
            </div>
          `).join("")}
          ${g>0?`
            <div class="ci-360-avatar extra-count" title="${g} more assignees: ${y(C.slice(3).map(M=>M.name).join(", "))}">
              +${g}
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
            ${P?`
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
          ${$?`
            <button type="button" class="ci-360-card-quick-del btn-delete-card-ticket" data-ticket-id="${x._id}" data-ticket-num="${y(x.ticketId)}" title="Delete Ticket (${O?"Superadmin":"Creator"})">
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
            <span class="ci-360-pri-icon" title="Priority: ${Z.label}">${Z.icon}</span>
            <span class="ci-360-ticket-id">${y(x.ticketId)}</span>
          </div>

          <div class="ci-360-card-assignee-row">
            ${w>0?`
              <span class="ci-360-subtask-badge" title="${f} of ${w} subtasks completed">
                ☑ ${f}/${w}
              </span>
            `:""}
            ${z}
          </div>
        </div>
      </div>
    `}function Je(){const x=r.querySelectorAll(".ci-360-card"),F=r.querySelectorAll(".ci-360-board-column");x.forEach(Z=>{Z.ondragstart=n=>{n.dataTransfer.setData("text/plain",Z.dataset.ticketId),Z.classList.add("dragging")},Z.ondragend=()=>{Z.classList.remove("dragging")}}),F.forEach(Z=>{Z.ondragover=n=>{n.preventDefault(),Z.classList.add("drag-over")},Z.ondragleave=()=>{Z.classList.remove("drag-over")},Z.ondrop=async n=>{n.preventDefault(),Z.classList.remove("drag-over");const f=n.dataTransfer.getData("text/plain"),w=Z.dataset.status;if(!f||!w)return;const C=p.find($=>$._id.toString()===f);if(!C||C.status===w)return;const A=C.status,P=C.assignees?[...C.assignees]:[],O=C.assignee?{...C.assignee}:null;if(C.status=w,w==="Under Review"){const $={name:"John",role:"Staff",email:"john@ci360.local",avatar:"J"};C.assignee=$,C.assignees=[$]}pt();try{const $=await tt(`/tickets/${f}/status`,{status:w}),z=w==="Under Review"?`Moved ${$.ticketId} to Under Review (Default assigned to John)`:`Moved ${$.ticketId} to ${w}`;_(z,!1),await he()}catch($){_($.message||"Status update failed",!0),C.status=A,C.assignees=P,C.assignee=O,await he()}}})}function vt(){r.querySelectorAll(".btn-delete-card-ticket").forEach(x=>{x.onclick=async F=>{F.stopPropagation(),F.preventDefault();const Z=x.dataset.ticketId,n=x.dataset.ticketNum||"ticket";if(confirm(`Are you sure you want to permanently delete ticket ${n}?`)){x.disabled=!0;try{await at(`/tickets/${Z}`),_(`Ticket ${n} deleted`,!1),await he()}catch(f){_(f.message||"Failed to delete ticket",!0),x.disabled=!1}}}}),r.querySelectorAll(".ci-360-card").forEach(x=>{x.onclick=F=>{if(F.target.tagName==="A"||F.target.closest(".btn-delete-card-ticket"))return;const Z=x.dataset.ticketId;gt(Z)}})}function qe(){const x=r.querySelector("#btn-ci-360-refresh");x&&(x.onclick=async()=>{await he(),_("Board updated",!1)});const F=r.querySelector("#btn-ci-360-create-ticket");F&&(F.onclick=()=>{ut()});const Z=r.querySelector("#ci-360-search-input");let n=null;Z&&(Z.oninput=M=>{clearTimeout(n),n=setTimeout(async()=>{q.search=M.target.value.trim(),Be(),await he()},300)});const f=r.querySelector("#ci-360-filter-priority");f&&(f.onchange=async M=>{q.priority=M.target.value,Be(),await he()});const w=r.querySelector("#ci-360-filter-category");w&&(w.onchange=async M=>{q.category=M.target.value,Be(),await he()});const C=r.querySelector("#ci-360-filter-job");C&&(C.onchange=async M=>{q.jobId=M.target.value,Be(),await he()});const A=r.querySelector("#ci-360-filter-assignee");A&&(A.onchange=async M=>{q.assigneeId=M.target.value,Be(),await he()});const P=r.querySelector("#ci-360-pill-my-issues");P&&(P.onclick=async()=>{q.myIssuesOnly=!q.myIssuesOnly,P.classList.toggle("active",q.myIssuesOnly),Be(),await he()});const O=r.querySelector("#ci-360-pill-scope-all"),$=r.querySelector("#ci-360-pill-scope-assigned"),z=r.querySelector("#ci-360-pill-scope-created"),B=async M=>{q.scope=M,O&&O.classList.toggle("active",M==="all"),$&&$.classList.toggle("active",M==="assigned"),z&&z.classList.toggle("active",M==="created"),Be(),await he()};O&&(O.onclick=()=>B("all")),$&&($.onclick=()=>B("assigned")),z&&(z.onclick=()=>B("created"));const g=r.querySelector("#ci-360-clear-filters");g&&(g.onclick=async()=>{q={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:"all",myIssuesOnly:!1},Z&&(Z.value=""),f&&(f.value="all"),w&&(w.value="all");const M=r.querySelector("#ci-360-filter-job");M&&(M.value="all"),A&&(A.value="all"),P&&P.classList.remove("active"),O&&O.classList.add("active"),$&&$.classList.remove("active"),z&&z.classList.remove("active"),Be(),await he()})}function Be(){const x=r.querySelector("#ci-360-clear-filters");if(!x)return;const F=q.search||q.priority!=="all"||q.category!=="all"||q.jobId&&q.jobId!=="all"||q.assigneeId!=="all"||q.myIssuesOnly||q.scope&&q.scope!=="all";x.style.display=F?"inline":"none"}async function he(){await Ye(),pt()}async function gt(x){const F=r.querySelector("#ci-360-modals-root");if(F){F.innerHTML=`
      <div class="ci-360-modal-backdrop">
        <div class="ci-360-modal-card" style="align-items:center;justify-content:center;">
          <div style="color:#94a3b8;font-size:15px;font-weight:600;">Loading Issue Details...</div>
        </div>
      </div>
    `;try{N=await Oe(`/tickets/${x}`)}catch(Z){_(Z.message||"Could not load ticket",!0),F.innerHTML="";return}Ae()}}function Ae(){const x=r.querySelector("#ci-360-modals-root");if(!x||!N)return;const F=N,Z=Tt.find(e=>e.key===F.category)||Tt[0];Rt.find(e=>e.key===F.priority)||Rt[2];const n=F.subtasks||[],f=n.filter(e=>e.completed).length,w=n.length>0?Math.round(f/n.length*100):0,C=F.attachments||[],A=F.comments||[],P=(F.history||[]).slice().reverse(),O=F.workLogs||[],$=F.linkedTickets||[],z=c?._id||c?.id,B=F.reporter&&F.reporter.userId&&String(F.reporter.userId)===String(z)||F.userId&&String(F.userId)===String(z),g=t==="superadmin"||c?.role==="superadmin",M=B||g,I=Array.isArray(F.assignees)&&F.assignees.length>0?F.assignees:F.assignee&&F.assignee.userId?[F.assignee]:[];I.some(e=>e&&e.userId&&String(e.userId)===String(z));const o=F.jobId?._id?F.jobId._id.toString():F.jobId?F.jobId.toString():"",i=F.jobTitle||F.jobId&&F.jobId.title||"";x.innerHTML=`
      <div class="ci-360-modal-backdrop" id="ci-360-detail-backdrop">
        <div class="ci-360-modal-card">
          <!-- Top Bar -->
          <div class="ci-360-modal-header">
            <div class="ci-360-modal-title-row">
              <span class="ci-360-category-pill ${Z.slug}">${Z.icon} ${Z.label}</span>
              <span class="ci-360-ticket-id" style="font-size:13px;color:#38bdf8;">${y(F.ticketId)}</span>
            </div>
            <button class="ci-360-modal-close" id="btn-close-ci-360-modal" title="Close (Esc)">&times;</button>
          </div>

          <!-- 2-Column Body -->
          <div class="ci-360-detail-body">
            <!-- Left Main Column (68%) -->
            <div class="ci-360-detail-main">
              <!-- Issue Title Header -->
              <div class="ci-360-issue-header-wrap">
                <input type="text" class="ci-360-editable-title" id="inp-detail-title" value="${y(F.title)}" title="Click to edit title" />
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
                  <textarea id="inp-detail-desc" class="ci-360-desc-editor" rows="6">${y(F.description||"")}</textarea>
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
                            <a href="${y(F.linkUrl)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${y(F.linkUrl)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">Primary Reference Link</div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${y(F.linkUrl)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${y(F.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                        </div>
                      </div>
                    `:""}
                    ${(F.links||[]).map(e=>`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${y(e.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${y(e.title||e.url)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">
                              ${e.title?`<span style="word-break:break-all;">${y(e.url)}</span> · `:""}Added by ${y(e.addedBy||"Staff")}
                            </div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${y(e.url)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${y(e.url)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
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
                                <a href="${e.url}" target="_blank" rel="noopener noreferrer" class="ci-360-att-name" title="${y(e.name)}">
                                  ${y(e.name)}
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
                              <a href="${e.url}" download="${y(e.name)}" class="btn-ci-360-secondary" style="font-size:11px;padding:3px 7px;text-decoration:none;" title="Download">⬇</a>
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
                  <span>Subtasks (${f}/${n.length})</span>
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
                        <span class="ci-360-subtask-title ${e.completed?"done":""}">${y(e.title)}</span>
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
                  <span>Linked Work Items (${$.length})</span>
                  <button type="button" class="btn-ci-360-secondary" id="btn-open-link-dialog" style="font-size:11px;padding:4px 8px;">
                    🔗 Link Issue
                  </button>
                </div>

                ${$.length===0?`
                  <div style="color:#64748b;font-size:12px;font-style:italic;">No linked issues.</div>
                `:`
                  <div style="display:flex;flex-direction:column;gap:6px;">
                    ${$.map(e=>`
                      <div class="ci-360-subtask-item">
                        <div style="display:flex;align-items:center;gap:8px;">
                          <span style="font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase;">${y(e.relationship)}</span>
                          <span class="ci-360-ticket-id" style="color:#38bdf8;">${y(e.ticketId)}</span>
                          <span class="ci-360-linked-title" style="font-size:12.5px;">${y(e.title)}</span>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <span class="ci-360-col-badge">${y(e.status||"Open")}</span>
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
                        <div class="ci-360-job-card-title" style="font-weight:700;font-size:13px;">${y(i)}</div>
                        <div style="font-size:11px;color:#38bdf8;">CI360 Job ID: ${y(o)}</div>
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
                        <option value="${e._id}" ${o===e._id.toString()?"selected":""}>
                          📁 ${y(e.title||"Untitled Job")}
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
                    Comments (${A.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${V==="history"?"active":""}" data-act-tab="history">
                    History (${P.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${V==="worklog"?"active":""}" data-act-tab="worklog">
                    Work Log (${O.length})
                  </button>
                </div>

                <!-- A. Comments Tab -->
                ${V==="comments"?`
                  <div class="ci-360-comments-feed">
                    ${A.map(e=>`
                      <div class="ci-360-comment-item">
                        <div class="ci-360-avatar" style="background:#2563eb;">
                          ${(e.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-comment-main">
                          <div class="ci-360-comment-head">
                            <span class="ci-360-comment-author">${y(e.userName)} <span style="font-size:10px;color:#94a3b8;font-weight:400;">(${y(e.userRole)})</span></span>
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
                    ${P.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No recorded history.</div>
                    `:P.map(e=>`
                      <div class="ci-360-history-item">
                        <div class="ci-360-avatar unassigned" style="width:20px;height:20px;font-size:9px;">
                          ${(e.userName||"S").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-history-main">
                          <div class="ci-360-history-head">
                            <span class="ci-360-comment-author" style="font-size:12px;">${y(e.userName)}</span>
                            <span class="ci-360-comment-time">${ia(e.timestamp)}</span>
                          </div>
                          <div style="font-size:12px;color:#94a3b8;">
                            Changed <strong class="ci-360-history-field">${y(e.field)}</strong>:
                            ${e.from?`<span style="text-decoration:line-through;color:#ef4444;">${y(e.from)}</span> ➔ `:""}
                            <span style="color:#10b981;font-weight:600;">${y(e.to)}</span>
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

                    ${O.length===0?`
                      <div style="color:#64748b;font-size:12px;font-style:italic;">No work logged yet.</div>
                    `:O.map(e=>`
                      <div class="ci-360-worklog-item">
                        <div class="ci-360-avatar" style="background:#10b981;width:20px;height:20px;font-size:9px;">
                          ${(e.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-worklog-main">
                          <div class="ci-360-worklog-head">
                            <span class="ci-360-comment-author" style="font-size:12px;">${y(e.userName)} logged <strong style="color:#38bdf8;">${y(e.timeSpent)}</strong></span>
                            <span class="ci-360-comment-time">${ia(e.loggedAt)}</span>
                          </div>
                          ${e.description?`<div class="ci-360-comment-body" style="font-size:12px;">${y(e.description)}</div>`:""}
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
                      <span class="ci-360-assignee-chip-name" title="${y(e.name)}">${y(e.name)}</span>
                      ${`
                        <button type="button" class="ci-360-assignee-chip-remove btn-remove-assignee" data-user-id="${e.userId}" title="Remove ${y(e.name)}">&times;</button>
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
                    ${l.map(e=>{const s=I.some(h=>h&&h.userId&&String(h.userId)===String(e._id));return`
                        <label class="ci-360-emp-check-item ${s?"selected":""}">
                          <input type="checkbox" class="chk-detail-emp" value="${e._id}" ${s?"checked":""} />
                          <div class="ci-360-avatar" style="width:18px;height:18px;font-size:9px;">${(e.name||"U").slice(0,1).toUpperCase()}</div>
                          <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                            ${y(e.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${y(e.role)})</span>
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
                    <div style="font-size:12.5px;font-weight:600;color:#f8fafc;">${y(F.reporter?.name||"Staff")}</div>
                    <div style="font-size:11px;color:#94a3b8;">${y(F.reporter?.role||"employee")}</div>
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
                    <option value="${e._id}" ${o===e._id.toString()?"selected":""}>
                      📁 ${y(e.title||"Untitled Job")}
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
    `,ot()}function ot(){const x=r.querySelector("#ci-360-modals-root");if(!x||!N)return;const F=x.querySelector("#btn-close-ci-360-modal");F&&(F.onclick=rt);const Z=x.querySelector("#ci-360-detail-backdrop");Z&&(Z.onclick=T=>{T.target===Z&&rt()});const n=x.querySelector("#inp-detail-title");n&&(n.onchange=async()=>{const T=n.value.trim();if(T)try{N=await tt(`/tickets/${N._id}`,{title:T}),await he()}catch(U){_(U.message||"Failed to update title",!0)}});const f=x.querySelector("#btn-toggle-desc-edit");f&&(f.onclick=()=>{X=!X,Ae()});const w=x.querySelector("#btn-cancel-desc");w&&(w.onclick=()=>{X=!1,Ae()});const C=x.querySelector("#btn-save-desc");C&&(C.onclick=async()=>{const T=x.querySelector("#inp-detail-desc")?.value;try{N=await tt(`/tickets/${N._id}`,{description:T}),X=!1,Ae(),await he(),_("Description saved",!1)}catch(U){_(U.message||"Failed to save description",!0)}});const A=x.querySelector("#sel-detail-status");A&&(A.onchange=async T=>{try{const U=await tt(`/tickets/${N._id}/status`,{status:T.target.value});N=U,Ae(),await it(),ct(),await he();const u=U.status==="Under Review"?"Status changed to Under Review (Default assigned to John)":`Status changed to ${U.status}`;_(u,!1)}catch(U){_(U.message||"Status change failed",!0)}});const P=x.querySelector("#sel-detail-priority");P&&(P.onchange=async T=>{try{N=await tt(`/tickets/${N._id}`,{priority:T.target.value}),Ae(),await he()}catch(U){_(U.message,!0)}});const O=x.querySelector("#btn-toggle-assignee-picker"),$=x.querySelector("#ci-360-detail-assignee-box"),z=x.querySelector("#btn-close-detail-assignee-box"),B=x.querySelector("#btn-save-detail-assignees");O&&$&&(O.onclick=()=>{const T=$.style.display==="none";$.style.display=T?"block":"none"}),z&&$&&(z.onclick=()=>{$.style.display="none"}),x.querySelectorAll(".chk-detail-emp").forEach(T=>{T.onchange=()=>{T.closest(".ci-360-emp-check-item")?.classList.toggle("selected",T.checked)}}),B&&(B.onclick=async()=>{const T=Array.from(x.querySelectorAll(".chk-detail-emp:checked")).map(U=>U.value);try{B.disabled=!0,N=await tt(`/tickets/${N._id}`,{assigneeIds:T}),Ae(),await he(),_("Assignees updated!",!1)}catch(U){_(U.message,!0),B.disabled=!1}}),x.querySelectorAll(".btn-remove-assignee").forEach(T=>{T.onclick=async()=>{const U=T.dataset.userId,ce=(Array.isArray(N.assignees)&&N.assignees.length>0?N.assignees:N.assignee?.userId?[N.assignee]:[]).filter(se=>se&&se.userId&&String(se.userId)!==String(U)).map(se=>String(se.userId));try{N=await tt(`/tickets/${N._id}`,{assigneeIds:ce}),Ae(),await he(),_("Assignee removed",!1)}catch(se){_(se.message,!0)}}});const g=x.querySelector("#sel-detail-category");g&&(g.onchange=async T=>{try{N=await tt(`/tickets/${N._id}`,{category:T.target.value}),Ae(),await he()}catch(U){_(U.message,!0)}});const M=x.querySelector("#inp-detail-duedate");M&&(M.onchange=async T=>{try{N=await tt(`/tickets/${N._id}`,{dueDate:T.target.value||null}),Ae(),await he()}catch(U){_(U.message,!0)}});const I=x.querySelector("#sel-detail-job");I&&(I.onchange=async T=>{try{N=await tt(`/tickets/${N._id}`,{jobId:T.target.value||null}),Ae(),await he(),_(T.target.value?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(U){_(U.message,!0)}});const o=x.querySelector("#btn-toggle-job-link"),i=x.querySelector("#ci-360-job-link-box");o&&i&&(o.onclick=()=>{i.style.display=i.style.display==="none"?"block":"none"});const e=x.querySelector("#btn-cancel-job-link");e&&i&&(e.onclick=()=>{i.style.display="none"});const s=x.querySelector("#btn-save-job-link");s&&(s.onclick=async()=>{const T=x.querySelector("#inp-modal-job-select")?.value||null;try{N=await tt(`/tickets/${N._id}`,{jobId:T}),Ae(),await he(),_(T?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(U){_(U.message,!0)}});const h=x.querySelector("#btn-unlink-job");h&&(h.onclick=async()=>{if(confirm("Unlink this job from the support ticket?"))try{N=await tt(`/tickets/${N._id}`,{jobId:null}),Ae(),await he(),_("Job unlinked",!1)}catch(T){_(T.message,!0)}});const S=x.querySelector("#inp-detail-esthours");S&&(S.onchange=async T=>{try{N=await tt(`/tickets/${N._id}`,{estimatedHours:Number(T.target.value)||0})}catch(U){_(U.message,!0)}}),x.querySelectorAll(".cb-subtask-toggle").forEach(T=>{T.onchange=async()=>{const U=T.dataset.subtaskId;try{N=await tt(`/tickets/${N._id}/subtasks/${U}`,{completed:T.checked}),Ae(),await he()}catch(u){_(u.message,!0)}}}),x.querySelectorAll(".btn-del-subtask").forEach(T=>{T.onclick=async()=>{const U=T.dataset.subtaskId;try{N=await at(`/tickets/${N._id}/subtasks/${U}`),Ae(),await he()}catch(u){_(u.message,!0)}}});const m=x.querySelector("#inp-new-subtask"),H=x.querySelector("#btn-add-subtask"),K=async()=>{const T=m?.value.trim();if(T)try{N=await $e(`/tickets/${N._id}/subtasks`,{title:T}),Ae(),await he()}catch(U){_(U.message,!0)}};H&&(H.onclick=K),m&&(m.onkeydown=T=>{T.key==="Enter"&&(T.preventDefault(),K())});const R=x.querySelector("#btn-toggle-add-link"),L=x.querySelector("#add-link-form"),ie=x.querySelector("#btn-cancel-new-link"),fe=x.querySelector("#btn-save-new-link"),oe=x.querySelector("#inp-new-link-url"),ne=x.querySelector("#inp-new-link-title");R&&L&&(R.onclick=()=>{const T=L.style.display==="none";L.style.display=T?"block":"none",T&&oe&&oe.focus()}),ie&&L&&(ie.onclick=()=>{L.style.display="none",oe&&(oe.value=""),ne&&(ne.value="")}),fe&&oe&&(fe.onclick=async()=>{const T=oe.value.trim(),U=ne?.value.trim()||"";if(!T){_("Please enter a valid URL link",!0);return}try{fe.disabled=!0,fe.textContent="Saving...",N=await $e(`/tickets/${N._id}/links`,{url:T,title:U}),Ae(),await he(),_("Reference link added! 🔗",!1)}catch(u){_(u.message||"Failed to save link",!0),fe.disabled=!1,fe.textContent="Save Link 🔗"}}),x.querySelectorAll(".btn-copy-link").forEach(T=>{T.onclick=()=>{const U=T.dataset.url;U&&(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(U).then(()=>{_("Link copied to clipboard! 📋")}).catch(()=>{_("Link: "+U)}):_("Link: "+U))}}),x.querySelectorAll(".btn-del-link").forEach(T=>{T.onclick=async()=>{const U=T.dataset.linkId;try{N=await at(`/tickets/${N._id}/links/${U}`),Ae(),await he(),_("Link removed")}catch(u){_(u.message||"Failed to remove link",!0)}}});const pe=x.querySelector("#btn-trigger-detail-upload"),j=x.querySelector("#inp-detail-att-upload"),ee=x.querySelector("#detail-att-upload-progress");pe&&j&&(pe.onclick=T=>{T.preventDefault(),j.click()}),j&&(j.onchange=async()=>{const T=Array.from(j.files||[]);if(j.value="",!!T.length){ee&&(ee.style.display="block",ee.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${T.length} file(s)</strong> in parallel...</span>
              <span id="att-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="att-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{const u=(await ha(T,ce=>{const se=x.querySelector("#att-prog-pct"),Me=x.querySelector("#att-prog-bar");se&&(se.textContent=`${ce}%`),Me&&(Me.style.width=`${ce}%`)})).map(ce=>({name:ce.name,url:ce.url,size:ce.size||0,type:ce.type||"application/octet-stream"}));u.length&&(N=await $e(`/tickets/${N._id}/attachments`,{attachments:u}),Ae(),_(`Successfully attached ${u.length} file(s)! 📎`,!1))}catch(U){console.error("Upload error:",U),_(`Upload failed: ${U.message}`,!0)}finally{ee&&(ee.style.display="none")}}}),x.querySelectorAll(".btn-play-att-video").forEach(T=>{T.onclick=()=>{const U=T.dataset.slot,u=x.querySelector("#"+U);if(u){const ce=u.style.display==="none";u.style.display=ce?"block":"none",T.textContent=ce?"⏸ Close Video":"▶ Play Video";const se=u.querySelector("video");se&&ce?se.play().catch(()=>{}):se&&se.pause()}}}),x.querySelectorAll(".btn-del-att").forEach(T=>{T.onclick=async()=>{const U=T.dataset.attId;try{N=await at(`/tickets/${N._id}/attachments/${U}`),Ae()}catch(u){_(u.message,!0)}}}),x.querySelectorAll(".ci-360-act-tab").forEach(T=>{T.onclick=()=>{V=T.dataset.actTab,Ae()}});const ye=x.querySelector("#inp-new-comment"),W=x.querySelector("#btn-submit-comment");W&&ye&&(W.onclick=async()=>{const T=ye.value.trim();if(T)try{W.disabled=!0,W.textContent="Saving...",N=await $e(`/tickets/${N._id}/comments`,{content:T}),Ae(),_("Comment added",!1)}catch(U){_(U.message||"Failed to add comment",!0)}finally{W.disabled=!1}});const re=x.querySelector("#btn-open-link-dialog"),xe=x.querySelector("#ci-360-link-box"),le=x.querySelector("#btn-cancel-link"),me=x.querySelector("#btn-submit-link"),ge=x.querySelector("#inp-link-target"),Le=x.querySelector("#sel-link-rel");re&&xe&&(re.onclick=()=>{xe.style.display="block"}),le&&xe&&(le.onclick=()=>{xe.style.display="none"}),me&&xe&&(me.onclick=async()=>{const T=ge?.value.trim(),U=Le?.value||"relates to";if(T)try{me.disabled=!0,N=await $e(`/tickets/${N._id}/links`,{targetTicketId:T,relationship:U}),Ae(),_(`Linked with ${T}`,!1)}catch(u){_(u.message||"Failed to link ticket",!0)}finally{me.disabled=!1}}),x.querySelectorAll(".btn-del-link").forEach(T=>{T.onclick=async()=>{const U=T.dataset.linkId;try{N=await at(`/tickets/${N._id}/links/${U}`),Ae()}catch(u){_(u.message,!0)}}});const ze=x.querySelector("#btn-open-worklog-dialog"),de=x.querySelector("#ci-360-worklog-box"),Te=x.querySelector("#btn-cancel-worklog"),ke=x.querySelector("#btn-submit-worklog"),De=x.querySelector("#inp-worklog-time"),_e=x.querySelector("#inp-worklog-desc");ze&&de&&(ze.onclick=()=>{de.style.display="block"}),Te&&de&&(Te.onclick=()=>{de.style.display="none"}),ke&&de&&(ke.onclick=async()=>{const T=De?.value.trim(),U=_e?.value.trim();if(!T){_("Enter time spent (e.g. 2h 30m)",!0);return}try{ke.disabled=!0,N=await $e(`/tickets/${N._id}/worklogs`,{timeSpent:T,description:U}),Ae(),_("Work logged",!1)}catch(u){_(u.message||"Failed to log work",!0)}finally{ke.disabled=!1}});const Re=x.querySelector("#btn-delete-ticket");Re&&(Re.onclick=async()=>{if(confirm(`Are you sure you want to permanently delete ticket ${N.ticketId}?`))try{Re.disabled=!0,await at(`/tickets/${N._id}`),_(`Ticket ${N.ticketId} deleted`,!1),rt(),await it(),ct(),await he()}catch(T){_(T.message||"Failed to delete ticket",!0),Re.disabled=!1}})}function rt(){N=null,X=!1;const x=r.querySelector("#ci-360-modals-root");x&&(x.innerHTML="")}function ut(x=null){const F=r.querySelector("#ci-360-modals-root");if(!F)return;const Z=x||(q.jobId&&q.jobId!=="all"?q.jobId:null);F.innerHTML=`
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
                  ${Tt.map(i=>`<option value="${i.key}">${i.icon} ${i.label}</option>`).join("")}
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
                  ${l.map(i=>{const e=c&&String(c._id||c.id)===String(i._id);return`
                      <label class="ci-360-emp-check-item ${e?"selected":""}">
                        <input type="checkbox" class="chk-create-emp" value="${i._id}" ${e?"checked":""} />
                        <div class="ci-360-avatar" style="width:20px;height:20px;font-size:10px;">
                          ${(i.name||"U").slice(0,1).toUpperCase()}
                        </div>
                        <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                          ${y(i.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${y(i.role)})${e?" — (You)":""}</span>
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
                  ${Q.map(i=>`
                    <option value="${i._id}" ${Z&&String(Z)===String(i._id)?"selected":""}>
                      📁 ${y(i.title||"Untitled Job")}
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
    `;const n=()=>{F.querySelectorAll(".ci-360-emp-check-item").forEach(i=>{const e=i.querySelector(".chk-create-emp");i.classList.toggle("selected",!!e?.checked)})};F.querySelectorAll(".chk-create-emp").forEach(i=>{i.onchange=n});const f=F.querySelector("#btn-create-assign-self");f&&c&&(f.onclick=()=>{const i=String(c._id||c.id);F.querySelectorAll(".chk-create-emp").forEach(e=>{e.value===i&&(e.checked=!0)}),n()});const w=F.querySelector("#btn-create-clear-assign");w&&(w.onclick=()=>{F.querySelectorAll(".chk-create-emp").forEach(i=>{i.checked=!1}),n()});const C=[],A=F.querySelector("#inp-create-ticket-att"),P=F.querySelector("#create-att-list"),O=F.querySelector("#create-att-count"),$=F.querySelector("#create-att-progress"),z=()=>{O&&(O.textContent=`${C.length} file(s) attached`),P&&(P.innerHTML=C.map((i,e)=>{const s=i.type&&i.type.includes("video")||i.name&&i.name.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
          <div class="ci-360-att-card">
            <div class="ci-360-att-left">
              <span>${s?"🎬":"📎"}</span>
              <div style="display:flex;flex-direction:column;min-width:0;">
                <span class="ci-360-att-name" title="${y(i.name)}">${y(i.name)}</span>
                <span style="font-size:10px;color:#94a3b8;">${fa(i.size)} ${s?"• MP4":""}</span>
              </div>
            </div>
            <button type="button" class="ci-360-att-del btn-del-pending-att" data-idx="${e}" title="Remove">&times;</button>
          </div>
        `}).join(""),P.querySelectorAll(".btn-del-pending-att").forEach(i=>{i.onclick=()=>{C.splice(Number(i.dataset.idx),1),z()}}))};A&&(A.onchange=async()=>{const i=Array.from(A.files||[]);if(A.value="",!!i.length){$&&($.style.display="block",$.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${i.length} file(s)</strong> in parallel...</span>
              <span id="create-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="create-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{(await ha(i,s=>{const h=F.querySelector("#create-prog-pct"),S=F.querySelector("#create-prog-bar");h&&(h.textContent=`${s}%`),S&&(S.style.width=`${s}%`)})).forEach(s=>{C.push({name:s.name,url:s.url,size:s.size||0,type:s.type||"application/octet-stream"})}),z()}catch(e){_(`Failed to upload files: ${e.message}`,!0)}finally{$&&($.style.display="none"),A.value=""}}});const B=()=>{F.innerHTML=""},g=F.querySelector("#btn-close-create-modal");g&&(g.onclick=B);const M=F.querySelector("#btn-cancel-create-ticket");M&&(M.onclick=B);const I=F.querySelector("#ci-360-create-backdrop");I&&(I.onclick=i=>{i.target===I&&B()});const o=F.querySelector("#btn-submit-create-ticket");o&&(o.onclick=async()=>{const i=F.querySelector("#create-ticket-title")?.value.trim(),e=F.querySelector("#create-ticket-desc")?.value.trim(),s=F.querySelector("#create-ticket-cat")?.value||"Task",h=F.querySelector("#create-ticket-pri")?.value||"Medium",m=Array.from(F.querySelectorAll(".chk-create-emp:checked")).map(L=>L.value),H=F.querySelector("#create-ticket-duedate")?.value||null,K=F.querySelector("#create-ticket-job")?.value||null,R=F.querySelector("#create-ticket-url")?.value.trim()||"";if(!i){_("Ticket summary / title is required",!0);return}try{o.disabled=!0,o.textContent="Creating...";const L=await $e("/tickets",{title:i,description:e,category:s,priority:h,assigneeIds:m,assigneeId:m[0]||null,dueDate:H,jobId:K,linkUrl:R,attachments:C});_(`Ticket ${L.ticketId} created! 🎫`,!1),B(),await it(),ct(),await he(),gt(L._id)}catch(L){_(L.message||"Could not create ticket",!0),o.disabled=!1,o.textContent="Create Ticket 🚀"}})}r._openCreateTicketModal=ut,r._openTicketDetailModal=gt,r._setJobFilter=async x=>{q.jobId=x||"all";const F=r.querySelector("#ci-360-filter-job");F&&(F.value=q.jobId),Be(),await he()}}export{mn as a,bn as b,un as i};
