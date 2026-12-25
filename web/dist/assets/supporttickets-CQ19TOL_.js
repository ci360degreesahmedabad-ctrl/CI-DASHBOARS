import{c as Ve,k as $,e as g,A as Ba,B as ht,l as xt,x as Ra,p as Yt,y as Na,z as Sa,m as sa,j as Ae,C as Oa,E as Ua,F as $a,G as pa,H as Ca}from"./api-Dmem12zc.js";const Aa={displayName:"Daily Planner",weekStartsOn:1,timezone:"Asia/Kolkata",defaultPriority:"Medium",density:"comfortable",soundEnabled:!0};function Ha(){try{const r=localStorage.getItem("ci360_planner_settings");if(r)return Object.assign({},Aa,JSON.parse(r))}catch{}return Object.assign({},Aa)}function Ga(r){try{localStorage.setItem("ci360_planner_settings",JSON.stringify(r))}catch{}}function ot(){const r=new Date,a=r.getFullYear(),t=String(r.getMonth()+1).padStart(2,"0"),d=String(r.getDate()).padStart(2,"0");return`${a}-${t}-${d}`}function ia(r,a){const t=new Date(r+"T00:00:00");t.setDate(t.getDate()+a);const d=t.getFullYear(),k=String(t.getMonth()+1).padStart(2,"0"),f=String(t.getDate()).padStart(2,"0");return`${d}-${k}-${f}`}function Ht(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}):"—"}function Ke(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}):"—"}function Wa(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short"}):""}function Xt(r,a=1){const t=new Date(r+"T00:00:00"),d=t.getDay(),k=(d<a?7:0)+d-a,f=new Date(t);f.setDate(t.getDate()-k);const p=[];for(let D=0;D<7;D++){const l=new Date(f);l.setDate(f.getDate()+D);const Q=l.getFullYear(),R=String(l.getMonth()+1).padStart(2,"0"),U=String(l.getDate()).padStart(2,"0");p.push(`${Q}-${R}-${U}`)}return p}function Ka(){try{const r=window.AudioContext||window.webkitAudioContext;if(!r)return;const a=new r,t=a.currentTime,d=a.createOscillator(),k=a.createGain();d.type="sine",d.frequency.setValueAtTime(523.25,t),d.frequency.exponentialRampToValueAtTime(783.99,t+.15),k.gain.setValueAtTime(.2,t),k.gain.exponentialRampToValueAtTime(.001,t+.35),d.connect(k),k.connect(a.destination),d.start(t),d.stop(t+.35)}catch{}}function wn(r,a={}){const{userRole:t="employee",currentUser:d=null,onNavigate:k=null}=a,f=t==="superadmin"||t==="admin",p=String(t||d?.role||"").toLowerCase()==="superadmin";let D=Ha(),l={selectedDate:ot(),viewMode:"daily",filterStatus:"all",searchQuery:"",groupByEmployee:f,collapsedEmployees:{},selectedCategory:"all",selectedPersonnelId:"all",reportPersonnelId:"all",tasks:[],personnelList:[],clientList:[],loading:!1};Va(),Q();async function Q(){l.loading=!0,R();try{const n=[Ve("/tasks"),Ve("/personnel").catch(()=>[]),Ve("/clients").catch(()=>[])],[h,w,S]=await Promise.all(n);l.tasks=Array.isArray(h)?h:[],w&&(l.personnelList=Array.isArray(w)?w:[]),S&&(l.clientList=Array.isArray(S)?S:[])}catch(n){$("Failed to load planner tasks: "+n.message,!0)}finally{l.loading=!1,oe()}}function R(){r.innerHTML=`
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
    `}function U(n){return l.tasks.filter(h=>{if(h.isDeleted===!0)return!1;if(f&&l.selectedPersonnelId!=="all"){const A=h.personnelId?._id||h.personnelId,j=String(A)===String(l.selectedPersonnelId),O=Array.isArray(h.coOwners)&&h.coOwners.some(y=>{const q=y.personnelId?._id||y.personnelId||y.userId?._id||y.userId;return String(q)===String(l.selectedPersonnelId)});if(!j&&!O)return!1}const w=h.completionDateStr||h.dateStr||(h.dueDate?new Date(h.dueDate).toISOString().slice(0,10):""),S=h.assignedDateStr||(h.assignedDate?new Date(h.assignedDate).toISOString().slice(0,10):"")||(h.createdAt?new Date(h.createdAt).toISOString().slice(0,10):"")||w;if(h.status==="In Progress"){const A=S&&w&&S<=w?S:w||S,j=S&&w&&S<=w?w:S||w;if(A&&j){if(n>=A&&n<=j)return!0}else{if(w&&w===n)return!0;if(S&&S===n)return!0}}return w&&w===n||h.status!=="Completed"&&S&&S===n?!0:!w&&!S?n===ot():!1})}function J(n,h){if(n.status==="Completed")return!1;const w=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):"");return w?w<h:!1}function ae(n,h){const w=n.length,S=n.filter(q=>q.status==="Completed").length,A=n.filter(q=>q.status==="In Progress").length,j=n.filter(q=>q.status==="Pending"||q.status==="Todo").length,O=n.filter(q=>J(q,h)).length,y=w>0?Math.round(S/w*100):0;return{total:w,completed:S,inProgress:A,pending:j,overdue:O,percent:y}}function oe(){const n=ot(),h=l.selectedDate===n,w=U(l.selectedDate),S=ae(w,n);r.innerHTML=`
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
              <h1 class="ci360-planner-heading">${g(D.displayName||"Daily Planner")}</h1>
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
                ${l.personnelList.map(A=>`
                  <option value="${A._id}" ${l.selectedPersonnelId===String(A._id)?"selected":""}>
                    ${g(A.name)} (${g(A.department||A.role||"Team")})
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
    `,Dt(),Ot()}function qe(n,h){return l.viewMode==="weekly"?It():l.viewMode==="report"?Ye():gt(n,h)}function gt(n,h){const w=ot(),S=l.selectedDate<w;let A=n;if(l.filterStatus==="pending"?A=A.filter(y=>y.status==="Pending"||y.status==="Todo"):l.filterStatus==="in_progress"?A=A.filter(y=>y.status==="In Progress"):l.filterStatus==="completed"?A=A.filter(y=>y.status==="Completed"):l.filterStatus==="overdue"?A=A.filter(y=>J(y,w)):l.filterStatus==="recent"&&(A=[...n].sort((y,q)=>new Date(q.updatedAt||q.createdAt||0)-new Date(y.updatedAt||y.createdAt||0))),l.searchQuery){const y=l.searchQuery.toLowerCase().trim();A=A.filter(q=>{const N=(q.title||"").toLowerCase(),u=(q.description||"").toLowerCase(),B=(q.category||"").toLowerCase(),C=(q.clientName||"").toLowerCase(),o=(q.personnelId?.name||q.userId?.name||"").toLowerCase(),i=(q.createdByName||q.createdBy?.name||(q.createdBy?.email?q.createdBy.email.split("@")[0]:"")).toLowerCase(),e=Array.isArray(q.coOwners)?q.coOwners.map(b=>(b.name||"").toLowerCase()).join(" "):"",s=(q.clientId?.name||q.jobId?.clientId?.name||"").toLowerCase();return N.includes(y)||u.includes(y)||B.includes(y)||C.includes(y)||o.includes(y)||i.includes(y)||e.includes(y)||s.includes(y)})}l.filterStatus!=="recent"&&A.sort((y,q)=>{if(y.status==="Completed"&&q.status!=="Completed")return 1;if(y.status!=="Completed"&&q.status==="Completed")return-1;const N={Urgent:0,High:1,Medium:2,Low:3};return(N[y.priority]||2)-(N[q.priority]||2)});const j=new Map;A.forEach(y=>{let q="unassigned",N="Unassigned / Team",u="",B="";y.personnelId&&typeof y.personnelId=="object"&&y.personnelId._id?(q=String(y.personnelId._id),N=y.personnelId.name||"Team Member",B=y.personnelId.role||"Personnel",u=y.personnelId.department||""):y.userId&&typeof y.userId=="object"&&y.userId._id?(q=String(y.userId._id),N=y.userId.name||"User",B=y.userId.role||"Member"):(y.createdByName||y.createdBy&&y.createdBy.name)&&(N=y.createdByName||y.createdBy.name,q="creator_"+N.toLowerCase().replace(/[^a-z0-9]/g,"_"),B="Creator"),j.has(q)||j.set(q,{key:q,name:N,department:u,role:B,tasks:[]}),j.get(q).tasks.push(y)});const O=Array.from(j.values()).sort((y,q)=>y.key==="unassigned"?1:q.key==="unassigned"?-1:y.name.localeCompare(q.name));return`
      <div class="ci360-today-focus-section">
        
        <!-- Section Header with Search & Filter Chips -->
        <div class="ci360-focus-header">
          <div class="ci360-focus-title-wrap" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <h2 class="ci360-focus-title" style="margin:0;">
              <span class="accent-dot"></span>
              ${S?"Focus Archive":"Today's Focus"}
            </h2>
            <span class="ci360-task-count-badge">${A.length} ${A.length===1?"task":"tasks"}</span>
            ${p||!S?`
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
                ${l.groupByEmployee&&O.length>0?`
                  <button type="button" class="filter-pill" id="btnExpandAllEmp" title="Expand all employee tasks">⊞ Expand</button>
                  <button type="button" class="filter-pill" id="btnCollapseAllEmp" title="Collapse all employee tasks">⊟ Collapse</button>
                `:""}
              </div>
            `:""}

            <!-- Search Bar with employee search support -->
            <div class="ci360-search-box">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" id="plannerTaskSearchInp" placeholder="Search tasks, client name, employee or co-owner..." value="${g(l.searchQuery)}">
              ${l.searchQuery?'<button type="button" id="btnClearSearch" class="clear-search-btn">×</button>':""}
            </div>
          </div>
        </div>

        <!-- Past Date Banner (Only for Previous Dates when restricted) -->
        ${S&&!p?`
          <div class="ci360-past-date-banner">
            <div class="past-banner-icon">🔒</div>
            <div class="past-banner-body">
              <div class="past-banner-title">Previous Date (${Ke(l.selectedDate)})</div>
              <div class="past-banner-desc">
                Adding new tasks on previous dates is restricted. You can edit existing tasks, adjust completion dates, or mark tasks as completed.
              </div>
            </div>
          </div>
        `:""}

        <!-- Task List or Empty State -->
        <div class="ci360-tasks-container">
          ${A.length===0?kt(S):f&&l.groupByEmployee?`
              <div class="ci360-emp-groups-container">
                ${O.map(y=>{const q=!!l.collapsedEmployees[y.key],N=y.tasks.filter(o=>o.status==="Completed").length,u=y.tasks.filter(o=>o.status==="In Progress").length,B=y.tasks.filter(o=>o.status==="Pending"||o.status==="Todo").length,C=y.tasks.length>0?Math.round(N/y.tasks.length*100):0;return`
                    <div class="ci360-emp-group-card ${q?"is-collapsed":""}" data-emp-key="${y.key}">
                      <div class="ci360-emp-group-header" data-action="toggle-emp-group" data-emp-key="${y.key}" role="button" tabindex="0">
                        <div class="emp-group-left">
                          <span class="emp-collapse-icon">${q?"▶":"▼"}</span>
                          <div class="emp-avatar">${g((y.name||"U").charAt(0).toUpperCase())}</div>
                          <div class="emp-info">
                            <span class="emp-name">${g(y.name)}</span>
                            ${y.department||y.role?`<span class="emp-subtitle">${g(y.department?y.department+" · "+y.role:y.role)}</span>`:""}
                          </div>
                        </div>

                        <div class="emp-group-right">
                          <span class="emp-stat-pill total">${y.tasks.length} ${y.tasks.length===1?"task":"tasks"}</span>
                          <span class="emp-stat-pill done">${N} done</span>
                          ${u>0?`<span class="emp-stat-pill in-prog">${u} in progress</span>`:""}
                          ${B>0?`<span class="emp-stat-pill pending">${B} pending</span>`:""}
                          <div class="emp-mini-bar-wrap" title="${C}% completed">
                            <div class="emp-mini-bar-fill" style="width:${C}%;"></div>
                          </div>
                        </div>
                      </div>

                      ${q?"":`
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
    `}function kt(n=!1){return`
      <div class="ci360-empty-focus-state">
        <div class="empty-icon-wrap">${n?"📜":"✨"}</div>
        <h3>No tasks found for ${Ke(l.selectedDate)}</h3>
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
    `}function At(n,h=""){const w=(n.personnelId?.name||n.userId?.name||"").trim(),S=(n.createdByName||n.createdBy?.name||(n.createdBy?.email?n.createdBy.email.split("@")[0]:"")).trim(),A=String(n.createdBy?.role||"").toLowerCase(),j=A==="superadmin"||A==="admin"||/^super\s*admin$/i.test(S);return w&&j?w:S||w||h}function Nt(n,h){const w=n.status==="Completed",S=J(n,h),A=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):h),j=n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):"")||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):""),O=n.status==="In Progress"&&j&&A&&j!==A,y=`pri-${(n.priority||"medium").toLowerCase()}`,q=`status-${(n.status||"pending").toLowerCase().replace(/\s+/g,"-")}`,N=At(n);return`
      <div class="ci360-task-card ${w?"is-completed":""} ${S?"is-overdue":""}" data-id="${n._id}">
        
        <!-- Completion Checkbox -->
        <button type="button" class="ci360-task-check ${w?"checked":""}" data-action="toggle" data-id="${n._id}" title="${w?"Reopen task":"Mark as done"}">
          <svg class="check-svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </button>

        <!-- Main Task Info -->
        <div class="ci360-task-body">
          <div class="ci360-task-title-row">
            <span class="ci360-task-title">${g(n.title)}</span>
          </div>

          ${n.description?`
            <div class="ci360-task-desc">${g(n.description)}</div>
          `:""}

          <!-- Metadata Badges -->
          <div class="ci360-task-badges">
            <!-- Priority Badge -->
            <span class="ci360-badge ${y}">
              <span class="badge-dot"></span>
              ${g(n.priority||"Medium")}
            </span>

            <!-- Status Badge -->
            <span class="ci360-badge ${q}">
              ${g(n.status||"Pending")}
            </span>

            <!-- Completion Date / Date Span Badge (Always Visible & Prominent) -->
            ${O?`
              <span class="ci360-badge completion-badge" style="background:rgba(59,130,246,0.15);color:#3b82f6;border-color:rgba(59,130,246,0.3);" title="In Progress from ${Ke(j)} to ${Ke(A)}">
                📅 ${Ke(j)} ➔ Due: ${Ke(A)}
              </span>
            `:`
              <span class="ci360-badge completion-badge" title="Target Completion Date: ${A}">
                📅 Due: ${Ke(A)}
              </span>
            `}

            <!-- Date Changed / Rescheduled Badge (prominently shown when date is changed) -->
            ${n.rescheduledFrom&&n.rescheduledFrom!==A?`
              <span class="ci360-badge date-changed-badge" title="Rescheduled from ${Ke(n.rescheduledFrom)} to ${Ke(A)} (${n.dateChangeCount||1} change${(n.dateChangeCount||1)>1?"s":""})">
                🔄 Date Changed: ${Ke(n.rescheduledFrom)} ➔ ${Ke(A)}
              </span>
            `:""}

            <!-- Added By Badge (Shows Who Created the Task) -->
            ${N?`
              <span class="ci360-badge creator-badge" title="Created / Added by: ${g(N)}">
                ✍️ Added by: ${g(N)}
              </span>
            `:""}

            <!-- Category (Hide if empty or General) -->
            ${n.category&&n.category.trim()&&!["general","#general"].includes(n.category.trim().toLowerCase())?`
              <span class="ci360-badge category-badge">
                #${g(n.category.replace(/^#/,""))}
              </span>
            `:""}

            <!-- Overdue Warning -->
            ${S?`
              <span class="ci360-badge overdue-badge">
                ⚠️ Past Due
              </span>
            `:""}

            <!-- Superadmin assigned employee name (if different from addedByName) -->
            ${f&&(n.personnelId?.name||n.userId?.name)&&(n.personnelId?.name||n.userId?.name)!==N?`
              <span class="ci360-badge personnel-badge" title="Assigned Employee">
                👤 Assigned: ${g(n.personnelId?.name||n.userId?.name)}
              </span>
            `:""}

            <!-- Co-Owners Badge (Multiple People) -->
            ${Array.isArray(n.coOwners)&&n.coOwners.length>0?`
              <span class="ci360-badge coowner-badge" style="background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);" title="Co-Owners: ${n.coOwners.map(u=>u.name).filter(Boolean).join(", ")}">
                👥 Co-Owners: ${g(n.coOwners.map(u=>u.name).filter(Boolean).join(", "))}
              </span>
            `:""}

            <!-- Client Badge -->
            ${n.clientName||n.clientId?.name||n.jobId?.clientId?.name?`
              <span class="ci360-badge client-badge" style="background:rgba(16,185,129,0.1);color:#10b981;border:1px solid rgba(16,185,129,0.25);" title="Client: ${g(n.clientName||n.clientId?.name||n.jobId?.clientId?.name)}">
                🏢 ${g(n.clientName||n.clientId?.name||n.jobId?.clientId?.name)}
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
          ${Array.isArray(n.attachments)&&n.attachments.some(u=>u.type&&u.type.startsWith("image/")||u.name&&u.name.match(/\.(png|jpe?g|gif|webp|svg)$/i))?`
            <div class="ci360-task-thumb-strip">
              ${n.attachments.filter(u=>u.type&&u.type.startsWith("image/")||u.name&&u.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).slice(0,6).map(u=>`
                <div class="ci360-att-thumb-box btn-preview-task-att" data-url="${g(u.url)}" data-name="${g(u.name)}" title="${g(u.name)}">
                  <img src="${g(u.url)}" alt="${g(u.name)}" loading="lazy" />
                </div>
              `).join("")}
              ${n.attachments.filter(u=>u.type&&u.type.startsWith("image/")||u.name&&u.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length>6?`
                <span class="att-more-count">+${n.attachments.filter(u=>u.type&&u.type.startsWith("image/")||u.name&&u.name.match(/\.(png|jpe?g|gif|webp|svg)$/i)).length-6} more</span>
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
    `}function It(){const n=Xt(l.selectedDate,D.weekStartsOn),h=Ke(n[0]),w=Ke(n[6]),S=ot(),A=n.flatMap(q=>U(q)),j=new Map;A.forEach(q=>{const N=q._id?String(q._id):JSON.stringify(q);j.set(N,q)});const O=Array.from(j.values()),y=ae(O,S);return`
      <div class="ci360-weekly-planner-section">
        
        <!-- Week Navigator Banner -->
        <div class="ci360-week-banner">
          <div class="week-title-wrap">
            <h2 class="week-title">Weekly Schedule</h2>
            <span class="week-range-text">${h} – ${w}</span>
          </div>

          <div class="week-controls">
            <button type="button" class="ci360-btn-secondary" id="btnPrevWeek">‹ Prev Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnThisWeek">This Week</button>
            <button type="button" class="ci360-btn-secondary" id="btnNextWeek">Next Week ›</button>
          </div>
        </div>

        <!-- 8-Card Modern Weekly Grid (7 Days + Week at a Glance) -->
        <div class="ci360-week-grid modern-grid">
          ${n.map(q=>{const N=q===S,u=q===l.selectedDate,B=U(q),C=ae(B,S),o=new Date(q+"T00:00:00"),i=o.toLocaleDateString("en-US",{weekday:"short"}),e=o.toLocaleDateString("en-US",{weekday:"long"}),s=o.toLocaleDateString("en-US",{month:"short"}),b=o.getDate();return`
              <div class="ci360-weekly-day-card ${N?"is-today":""} ${u?"is-selected":""}" data-date="${q}">
                
                <!-- Day Card Header -->
                <div class="weekly-day-header ${N?"today-banner":""}">
                  <div class="day-badge-box">
                    <span class="day-badge-name">${i}</span>
                    <span class="day-badge-num">${b}</span>
                  </div>
                  <div class="day-header-meta">
                    <div class="day-full-name">${e}, ${s} ${b}</div>
                    <div class="day-header-stats-row">
                      <span class="day-done-label">${C.completed}/${C.total} Done</span>
                      <div class="day-progress-track">
                        <div class="day-progress-bar" style="width: ${C.percent}%"></div>
                      </div>
                    </div>
                  </div>
                  <button type="button" class="day-action-clipboard-btn" data-action="add-day" data-date="${q}" title="Add/Manage tasks for ${e}">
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
                  `:B.map(x=>{const c=x.status==="Completed",G=(x.priority||"medium").toLowerCase(),W=x.priority?x.priority.charAt(0).toUpperCase()+x.priority.slice(1).toLowerCase():"Medium";return`
                      <div class="weekly-task-item ${c?"done":""}" data-id="${x._id}">
                        <button type="button" class="weekly-check-btn ${c?"checked":""}" data-action="toggle" data-id="${x._id}" title="Mark ${c?"Incomplete":"Complete"}">
                          ${c?`
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          `:""}
                        </button>
                        <span class="weekly-task-title ${c?"strike":""}" data-action="edit" data-id="${x._id}" title="${g(x.title)}">
                          ${g(x.title)}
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
    `}function Ye(){const n=Xt(l.selectedDate,D.weekStartsOn),h=Ht(n[0]),w=Ht(n[6]),S=ot(),A=l.reportPersonnelId||"all",j=l.personnelList.find(o=>String(o._id)===String(A)),O=j?j.name:"",y=l.tasks.filter(o=>{if(o.isDeleted===!0)return!1;const i=o.completionDateStr||o.dateStr||(o.dueDate?new Date(o.dueDate).toISOString().slice(0,10):""),e=o.assignedDateStr||(o.assignedDate?new Date(o.assignedDate).toISOString().slice(0,10):"")||i;if(!(o.status==="In Progress"&&e&&i?n.some(b=>b>=e&&b<=i):n.includes(i)||n.includes(e)))return!1;if(A!=="all"){const b=String(o.personnelId?._id||o.personnelId||""),x=Array.isArray(o.coOwners)&&o.coOwners.some(c=>String(c.personnelId?._id||c.personnelId||c.userId?._id||c.userId||"")===String(A));return b===String(A)||x}return!0}),q=y.length,N=y.filter(o=>o.status==="Completed").length,u=y.filter(o=>o.status==="In Progress").length,B=q>0?Math.round(N/q*100):0,C={Urgent:0,High:0,Medium:0,Low:0};return y.forEach(o=>{const i=o.priority||"Medium";C[i]!==void 0&&C[i]++}),`
      <div class="ci360-report-section">
        
        <div class="ci360-report-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <h2 style="font-size:22px;margin:0 0 4px">Weekly Productivity Report</h2>
            <div style="font-size:13px;color:var(--text-3);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>Week Period: ${h} – ${w}</span>
              ${A!=="all"&&O?`
                <span class="badge blue" style="font-size:11.5px;padding:2px 8px;font-weight:700;">👤 Employee: ${g(O)}</span>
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
                      👤 ${g(o.name)} (${g(o.department||o.role||"Member")})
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
            <span class="value" style="font-size:28px">${q}</span>
          </div>
          <div class="card kpi">
            <span class="label">Completed Tasks</span>
            <span class="value" style="font-size:28px;color:var(--green-500)">${N}</span>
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
                ${n.map(o=>{const i=U(o),e=ae(i,S);return`
                    <tr>
                      <td><strong>${Wa(o)}</strong></td>
                      <td>${Ke(o)}</td>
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
    `}function Dt(){const n=document.getElementById("btnViewDaily"),h=document.getElementById("btnViewWeekly"),w=document.getElementById("btnViewReport");n&&(n.onclick=()=>{l.viewMode="daily",oe()}),h&&(h.onclick=()=>{l.viewMode="weekly",oe()}),w&&(w.onclick=()=>{l.viewMode="report",oe()});const S=document.getElementById("btnPrevDay"),A=document.getElementById("btnNextDay"),j=document.getElementById("btnJumpToday"),O=document.getElementById("hiddenDateInput"),y=document.getElementById("datePickerBadge");S&&(S.onclick=()=>{l.selectedDate=ia(l.selectedDate,-1),oe()}),A&&(A.onclick=()=>{l.selectedDate=ia(l.selectedDate,1),oe()}),j&&(j.onclick=()=>{l.selectedDate=ot(),oe()}),y&&O&&(y.onclick=()=>{try{typeof O.showPicker=="function"?O.showPicker():O.focus()}catch{O.focus()}},O.onchange=c=>{c.target.value&&(l.selectedDate=c.target.value,oe())});const q=document.getElementById("admTeamSelect");q&&(q.onchange=c=>{l.selectedPersonnelId=c.target.value,oe()});const N=document.getElementById("btnOpenAddTaskModal");N&&(N.onclick=()=>{if(!p&&l.selectedDate<ot()){$("Cannot add tasks on previous dates. Please select Today or a future date to schedule a new task.",!0);return}We()});const u=document.getElementById("btnOpenRecentModal");u&&(u.onclick=()=>{Ie()});const B=document.getElementById("btnPlannerActionsMenu"),C=document.getElementById("plannerActionsDropdown");B&&C&&(B.onclick=c=>{c.stopPropagation(),C.classList.toggle("hidden")},document.addEventListener("click",c=>{!C.contains(c.target)&&c.target!==B&&C.classList.add("hidden")}));const o=document.getElementById("btnActionImport");o&&(o.onclick=()=>{C?.classList.add("hidden"),_t()});const i=document.getElementById("btnActionExportPng");i&&(i.onclick=()=>{C?.classList.add("hidden"),Le()});const e=document.getElementById("btnActionExportPdf");e&&(e.onclick=()=>{C?.classList.add("hidden"),St()});const s=document.getElementById("btnActionAdminReport");s&&(s.onclick=()=>{C?.classList.add("hidden"),Et()});const b=document.getElementById("btnActionBackup");b&&(b.onclick=()=>{C?.classList.add("hidden"),E()});const x=document.getElementById("btnActionSettings");x&&(x.onclick=()=>{C?.classList.add("hidden"),ie()})}function Ot(n){if(l.viewMode==="daily"){document.querySelectorAll(".filter-pill").forEach(e=>{e.onclick=()=>{l.filterStatus=e.dataset.f,oe()}});const h=document.getElementById("plannerTaskSearchInp");h&&(h.oninput=e=>{const s=e.target.value;l.searchQuery=s;const b=e.target.selectionStart;oe();const x=document.getElementById("plannerTaskSearchInp");if(x&&(x.focus(),b!==null))try{x.setSelectionRange(b,b)}catch{}});const w=document.getElementById("btnClearSearch");w&&(w.onclick=()=>{l.searchQuery="",oe()});const S=document.getElementById("btnFocusAddTask");S&&(S.onclick=()=>{We(null,l.selectedDate)});const A=document.getElementById("btnEmptyStateAddTask");A&&(A.onclick=()=>{We(null,l.selectedDate)});const j=document.getElementById("quickAddTitleInp"),O=document.getElementById("quickAddCompletionDate"),y=document.getElementById("quickAddPriority"),q=document.getElementById("quickAddCategory"),N=document.getElementById("btnQuickAddSubmit"),u=async()=>{const e=ot();if(!p&&l.selectedDate<e){$("Cannot add tasks on previous dates. You can only view, edit, or mark existing tasks complete.",!0);return}const s=(j?.value||"").trim();if(!s){$("Please enter a task title",!0),j?.focus();return}const b=(O?.value||"").trim()||l.selectedDate;if(!p&&b<e){$("Cannot set completion date on a previous date.",!0);return}try{const x={title:s,assignedDate:l.selectedDate,assignedDateStr:l.selectedDate,dateStr:b,completionDate:b,completionDateStr:b,dueDate:b,priority:y?.value||D.defaultPriority,category:q?.value&&!["general","#general"].includes(q.value.toLowerCase())?q.value:"",status:"Pending"};if(f){const G=document.getElementById("quickAddAssignee")?.value;G==="all"?(x.assignAll=!0,x.personnelId="all"):G==="me"||!G?x.personnelId=null:G?x.personnelId=G:l.selectedPersonnelId!=="all"&&(x.personnelId=l.selectedPersonnelId)}const c=await Ae("/tasks",x);l.tasks.unshift(c),$("Task added to today's focus! ✨"),j&&(j.value="",j.focus()),oe()}catch(x){$(x.message,!0)}};N&&(N.onclick=u),j&&(j.onkeydown=e=>{e.key==="Enter"&&u()}),document.querySelectorAll('[data-action="toggle-emp-group"]').forEach(e=>{e.onclick=()=>{const s=e.dataset.empKey;l.collapsedEmployees[s]=!l.collapsedEmployees[s],oe()}});const B=document.getElementById("btnToggleEmpGrouping");B&&(B.onclick=()=>{l.groupByEmployee=!l.groupByEmployee,oe()});const C=document.getElementById("btnExpandAllEmp");C&&(C.onclick=()=>{l.collapsedEmployees={},oe()});const o=document.getElementById("btnCollapseAllEmp");o&&(o.onclick=()=>{document.querySelectorAll(".ci360-emp-group-card").forEach(e=>{const s=e.dataset.empKey;s&&(l.collapsedEmployees[s]=!0)}),oe()});const i=document.getElementById("btnEmptyStateImport");i&&(i.onclick=()=>_t())}if(l.viewMode==="weekly"){const h=document.getElementById("btnPrevWeek"),w=document.getElementById("btnNextWeek"),S=document.getElementById("btnThisWeek");h&&(h.onclick=()=>{l.selectedDate=ia(l.selectedDate,-7),oe()}),w&&(w.onclick=()=>{l.selectedDate=ia(l.selectedDate,7),oe()}),S&&(S.onclick=()=>{l.selectedDate=ot(),oe()}),document.querySelectorAll(".day-col-header").forEach(A=>{A.onclick=()=>{l.selectedDate=A.dataset.date,l.viewMode="daily",oe()}}),document.querySelectorAll('[data-action="add-day"]').forEach(A=>{A.onclick=()=>{We(null,A.dataset.date)}})}if(l.viewMode==="report"){const h=document.getElementById("selectWeeklyReportEmployee");h&&(h.onchange=A=>{l.reportPersonnelId=A.target.value,oe()});const w=document.getElementById("btnDownloadWeeklyPdf");w&&(w.onclick=()=>St({personnelId:l.reportPersonnelId||"all"}));const S=document.getElementById("btnOpenAdminReportModal");S&&(S.onclick=()=>Et())}r.querySelectorAll('[data-action="toggle"]').forEach(h=>{h.onclick=async w=>{w.stopPropagation();const S=h.dataset.id;await bt(S)}}),r.querySelectorAll('[data-action="edit"]').forEach(h=>{h.onclick=w=>{w.stopPropagation();const S=h.dataset.id,A=l.tasks.find(j=>j._id===S);A&&We(A)}}),r.querySelectorAll('[data-action="delete"]').forEach(h=>{h.onclick=async w=>{w.stopPropagation();const S=h.dataset.id;await Pt(S)}}),r.querySelectorAll(".btn-preview-task-att").forEach(h=>{h.onclick=w=>{w.stopPropagation();const S=h.dataset.url,A=h.dataset.name;S&&Ba({url:S,name:A})}}),r.querySelectorAll(".btn-view-task-atts").forEach(h=>{h.onclick=w=>{w.stopPropagation();const S=h.dataset.id,A=l.tasks.find(j=>j._id===S);A&&We(A)}})}async function bt(n){const h=l.tasks.find(S=>S._id===n);if(!h)return;const w=h.status!=="Completed";try{const S=await ht(`/tasks/${n}/toggle`,{}),A=l.tasks.findIndex(j=>j._id===n);A!==-1&&(l.tasks[A]=S),w?(D.soundEnabled&&Ka(),$("Task marked as completed! 🎉")):$("Task reopened as pending."),oe()}catch(S){$(S.message,!0)}}async function Pt(n){const h=l.tasks.find(w=>w._id===n);if(h&&confirm(`Are you sure you want to remove "${h.title}" from your planner?
(It will be safely retained in the database archive.)`))try{await xt(`/tasks/${n}`),l.tasks=l.tasks.filter(w=>w._id!==n),$("Task removed from planner (safely stored in database archive)"),oe()}catch(w){$(w.message,!0)}}function Ge(n,h){const w=document.querySelector(".ci360-emoji-palette");if(w){const b=w._ownerBtn===n;if(w.remove(),b)return}const S=[{name:"Smileys & Emotions",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","🥲","🥹","😊","😇","🙂","🙃","😉","😌","😍","🥰","😘","😗","😙","😚","😋","😛","😝","😜","🤪","🤨","🧐","🤓","😎","🥸","🤩","🥳","😏","😒","😞","😔","😟","😕","🙁","☹️","😣","😖","😫","😩","🥺","😢","😭","😤","😠","😡","🤬","🤯","😳","🥵","🥶","😱","😨","😰","😥","😓","🤗","🤔","🫣","🤭","🫢","🫡","🤫","🤥","😶","🫥","😐","😑","😬","🙄","😯","😦","😧","😮","😲","🥱","😴","🤤","😪","😵","😵‍💫","🤐","🥴","🤢","🤮","🤧","😷","🤒","🤕","🤑","🤠","😈","👿","👹","👺","🤡","💩","👻","💀","☠️","👽","👾","🤖","🎃"]},{name:"Hands & People",icon:"👋",emojis:["👋","🤚","🖐️","✋","🖖","🫱","🫲","🫳","🫴","👌","🤌","🤏","✌️","🤞","🫰","🤟","🤘","🤙","👈","👉","👆","🖕","👇","☝️","🫵","👍","👎","✊","👊","🤛","🤜","👏","🙌","🫶","👐","🤲","🤝","🙏","✍️","💅","🤳","💪","🦾","🦵","🦶","👂","🦻","👃","🧠","🫀","🫁","🦷","🦴","👀","👁️","👅","👄","🫦","👶","🧒","👦","👧","🧑","👨","👩","🧓","👴","👵","🙋","💁","🙅","🙆","🙇","🤦","🤷","👮","🕵️","💂","🥷","👷","🤴","👸","👳","👲","🧕","🤵","👰","🤰","🤱","👼","🎅","🤶","🦸","🦹","🧙","🧚","🧛","🧜","🧝","🧞","🧟"]},{name:"Hearts & Expressions",icon:"❤️",emojis:["❤️","🩷","🧡","💛","💚","💙","🩵","💜","🤎","🖤","🩶","🤍","💔","❤️‍🔥","❤️‍🩹","❣️","💕","💞","💓","💗","💖","💘","💝","💟","💋","💌","💯","💢","💥","💫","💦","💨","🕳️","💣","💬","👁️‍🗨️","🗨️","🗯️","💭","💤"]},{name:"Animals & Nature",icon:"🐶",emojis:["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐻‍❄️","🐨","🐯","🦁","🐮","🐷","🐽","🐸","🐵","🙈","🙉","🙊","🐒","🐔","🐧","🐦","🐤","🐣","🐥","🦆","🦅","🦉","🦇","🐺","🐗","🐴","🦄","🐝","🪱","🐛","🦋","🐌","🐞","🐜","🪰","🪲","🪳","🦟","🦗","🕷️","🕸️","🐢","🐍","🦎","🦖","🦕","🐙","🦑","🦐","🦞","🦀","🐡","🐠","🐟","🐬","🐳","🐋","🦈","🦭","🐊","🐅","🐆","🦓","🦍","🦧","🐘","🦛","🦏","🐪","🐫","🦒","🦘","🦬","🐃","🐂","🐄","🐎","🐖","🐏","🐑","🦙","🐐","🦌","🐕","🐩","🦮","🐈","🪶","🐓","🦃","🦤","🦚","🦜","🦢","🦩","🕊️","🐇","🦝","🦨","🦡","🦫","🦦","🦥","🐁","🐀","🐿️","🦔","🐾","🌲","🌳","🌴","🌵","🌾","🌿","☘️","🍀","🍁","🍂","🍃","🌸","🌺","🌻","🌹","🥀","🌷","🌼","💐","🍄","🌍","🌎","🌏","🌑","🌒","🌓","🌔","🌕","🌖","🌗","🌘","🌙","🌚","🌛","🌜","☀️","🌞","⭐","🌟","🌠","☁️","⛅","⛈️","🌧️","🌩️","🌈","⚡","❄️","🔥","💧","🌊"]},{name:"Food & Drink",icon:"🍔",emojis:["🍏","🍎","🍐","🍊","🍋","🍌","🍉","🍇","🍓","🫐","🍈","🍒","🍑","🥭","🍍","🥥","🥝","🍅","🍆","🥑","🥦","🥬","🥒","🌶️","🫑","🌽","🥕","🫒","🧄","🧅","🥔","🍠","🥐","🥯","🍞","🥖","🥨","🧀","🥚","🍳","🧈","🥞","🧇","🥓","🥩","🍗","🍖","🦴","🌭","🍔","🍟","🍕","🫓","🥪","🥙","🧆","🌮","🌯","🫔","🥗","🥘","🫕","🥫","🍝","🍜","🍲","🍛","🍣","🍱","🥟","🦪","🍤","🍙","🍚","🍘","🍥","🥠","🥮","🍢","🍡","🍧","🍨","🍦","🥧","🧁","🍰","🎂","🍮","🍭","🍬","🍫","🍿","🍩","🍪","🌰","🥜","🍯","🥛","🍼","🫖","☕","🍵","🧃","🥤","🧋","🍶","🍺","🍻","🥂","🍷","🥃","🍸","🍹","🧉","🍾","🧊"]},{name:"Activities & Celebration",icon:"🎉",emojis:["⚽","🏀","🏈","⚾","🥎","🎾","🏐","🏉","🥏","🎱","🪀","🏓","🏸","🏒","🏑","🥍","🏏","🪃","🥅","⛳","🪁","🏹","🎣","🤿","🥊","🥋","🎽","🛹","🛼","🛷","⛸️","🥌","🎿","⛷️","🏂","🪂","🏋️","🤼","🤸","⛹️","🤺","🏇","🧘","🏄","🏊","🤽","🚣","🧗","🚴","🏆","🥇","🥈","🥉","🏅","🎖️","🏵️","🎗️","🎫","🎟️","🎪","🤹","🎭","🩰","🎨","🎬","🎤","🎧","🎼","🎹","🥁","🪘","🎷","🎺","🎸","🪕","🎻","🎲","♟️","🎯","🎳","🎮","🎰","🧩","🎉","🎊","🎈","🎁","🎀","🪅","🪩"]},{name:"Work & Objects",icon:"🚀",emojis:["🚀","✈️","🚗","🚕","🚌","🏠","🏢","⌚","📱","💻","⌨️","🖥️","🖨️","🖱️","💾","📷","📹","🎥","📞","📺","🎙️","⏱️","⏰","🕰️","⌛","⏳","🔋","🔌","💡","🔦","🕯️","💸","💵","🪙","💰","💳","💎","⚖️","🧰","🔧","🔨","🛠️","⚙️","🧲","🔑","🗝️","🚪","🛍️","🛒","✉️","📧","📨","📩","📤","📥","📦","📮","✏️","✒️","🖋️","🖊️","🖌️","🖍️","📝","💼","📁","📂","🗂️","📅","📆","🗒️","🗓️","📇","📈","📉","📊","📋","📌","📍","📎","🖇️","📏","📐","✂️","🗃️","🗄️","🗑️","🔒","🔓","🔐"]},{name:"Symbols & Flags",icon:"✅",emojis:["✅","☑️","✔️","❌","❎","⚠️","❗","❕","❓","❔","‼️","⁉️","➕","➖","➗","✖️","♾️","💲","💱","™️","©️","®️","〰️","➰","➿","🔚","🔙","🔛","🔝","🔜","🔴","🟠","🟡","🟢","🔵","🟣","⚫","⚪","🟤","🔺","🔻","🔸","🔹","🔶","🔷","🔳","🔲","▪️","▫️","◼️","◻️","🟥","🟧","🟨","🟩","🟦","🟪","⬛","⬜","🟫","🔊","🔇","🔉","📢","📣","🔔","🔕","♠️","♣️","♥️","♦️","🃏","🕐","🕑","🕒","🕓","🕔","🕕","🕖","🕗","🕘","🕙","🕚","🕛","🏳️","🏴","🏁","🚩","🏳️‍🌈","🏳️‍⚧️","🇮🇳","🇺🇸","🇬🇧","🇦🇪","🇸🇬","🇨🇦","🇦🇺","🇩🇪","🇫🇷","🇯🇵"]}],A={"😢":"cry sad tear","😭":"cry sobbing crying loud tears","🥹":"cry happy tear holding back","😿":"cry cat sad","😥":"sad sweat relieved","😰":"anxious sweat","😔":"sad pensive","😞":"disappointed sad","💔":"broken heart sad","🖕":"middle finger fuck rude hand","👍":"thumbs up ok good yes","👎":"thumbs down bad no","🙏":"pray please thanks namaste","👏":"clap applause","🙌":"hands celebrate","💪":"muscle strong gym","😂":"laugh joy funny lol","🤣":"rofl laugh funny","😀":"smile happy grin","😍":"love heart eyes","🥰":"love hearts","😘":"kiss love","😎":"cool sunglasses","😡":"angry mad rage","🤬":"swear angry curse","😠":"angry","🤯":"mind blown","🥳":"party celebrate birthday","🔥":"fire hot lit","🚀":"rocket launch fast","✅":"check done yes complete","❌":"cross no wrong cancel","⚠️":"warning alert","❤️":"heart love red","💯":"100 hundred perfect","🎉":"party celebrate","☕":"coffee tea break","💼":"work briefcase office","📌":"pin note","📝":"note write memo","📅":"calendar date schedule","⏰":"alarm clock time","💰":"money bag cash","🇮🇳":"india flag","🇺🇸":"usa flag"};let j=0,O="";const y=document.createElement("div");y.className="ci360-emoji-palette",y._ownerBtn=n;function q(){const b=O.trim().toLowerCase();return b?Array.from(new Set(S.flatMap(c=>c.emojis))).filter(c=>{const G=A[c]||"",W=S.some(M=>M.emojis.includes(c)&&M.name.toLowerCase().includes(b));return G.includes(b)||W||c===b}):S[j].emojis}function N(){const b=y.querySelector(".ci360-emoji-grid");if(!b)return;const x=q();b.innerHTML=x.length?x.map(c=>`<button type="button" class="ci360-emoji-cell" data-emoji="${c}">${c}</button>`).join(""):'<div style="grid-column:1/-1;text-align:center;padding:16px;font-size:12px;color:var(--text-3);">No matching emoji</div>',b.querySelectorAll(".ci360-emoji-cell").forEach(c=>{c.onclick=G=>{G.stopPropagation();const W=c.dataset.emoji;if(h&&W){const M=h.value||"",_=typeof h.selectionStart=="number"?h.selectionStart:M.length,re=typeof h.selectionEnd=="number"?h.selectionEnd:M.length;h.value=M.slice(0,_)+W+M.slice(re);const ye=_+W.length;h.focus(),typeof h.setSelectionRange=="function"&&h.setSelectionRange(ye,ye)}y.remove(),document.removeEventListener("mousedown",s)}})}function u(){y.innerHTML=`
        <div style="margin-bottom:6px;">
          <input type="text" class="ci360-emoji-search input" placeholder="Search emoji (e.g. cry, middle, fire)..." value="${g(O)}" style="width:100%;padding:5px 8px;font-size:12px;" />
        </div>
        <div class="ci360-emoji-tabs">
          ${S.map((x,c)=>`
            <button type="button" class="ci360-emoji-tab ${!O&&c===j?"active":""}" data-cat="${c}" title="${x.name}">${x.icon}</button>
          `).join("")}
        </div>
        <div class="ci360-emoji-grid"></div>
      `;const b=y.querySelector(".ci360-emoji-search");b&&(b.oninput=x=>{O=x.target.value,y.querySelectorAll(".ci360-emoji-tab").forEach((c,G)=>{c.classList.toggle("active",!O.trim()&&G===j)}),N()}),y.querySelectorAll(".ci360-emoji-tab").forEach(x=>{x.onclick=c=>{c.stopPropagation(),O="",b&&(b.value=""),j=Number(x.dataset.cat)||0,y.querySelectorAll(".ci360-emoji-tab").forEach((G,W)=>{G.classList.toggle("active",W===j)}),N()}}),N()}u(),document.body.appendChild(y);const B=n.getBoundingClientRect(),C=310,o=290;let i=B.right-C;i<10&&(i=10),i+C>window.innerWidth-10&&(i=window.innerWidth-C-10);let e=B.bottom+6;e+o>window.innerHeight-10&&(e=Math.max(10,B.top-o-6)),y.style.left=`${i}px`,y.style.top=`${e}px`;function s(b){!y.contains(b.target)&&b.target!==n&&!n.contains(b.target)&&(y.remove(),document.removeEventListener("mousedown",s))}setTimeout(()=>document.addEventListener("mousedown",s),0)}function We(n=null,h=null){const w=!!n,S=ot(),A=n?n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):"")||n.dateStr||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):l.selectedDate):h&&h>=S?h:l.selectedDate>=S?l.selectedDate:S;n?n.completionDateStr||n.dueDate&&new Date(n.dueDate).toISOString().slice(0,10):h&&h>=S||l.selectedDate>=S&&l.selectedDate;const j=`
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
              <input type="text" id="taskTitle" class="input" placeholder="e.g. Prepare client deck for review" value="${g(n?.title||"")}" style="padding-right:40px;" required autofocus>
              <button type="button" id="btnTaskTitleEmoji" class="ci360-emoji-btn" title="Add Emoji to Task Title">😀</button>
            </div>
          </div>

          <!-- Description -->
          <div class="form-group">
            <label for="taskDesc">Description / Notes</label>
            <div class="ci360-emoji-input-wrap">
              <textarea id="taskDesc" class="input" rows="3" placeholder="Key deliverables, context, or checklist details..." style="padding-right:40px;">${g(n?.description||"")}</textarea>
              <button type="button" id="btnTaskDescEmoji" class="ci360-emoji-btn is-textarea" title="Add Emoji to Description">😀</button>
            </div>
          </div>

          <!-- Date Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskDate">Assigned Date</label>
              <input type="date" id="taskDate" class="input" value="${A}" ${w||p?"":`min="${S}"`}>
            </div>
            <div class="form-group flex-1">
              <label for="taskCompletionDate">Completion Date</label>
              <input type="date" id="taskCompletionDate" class="input" value="${n?.completionDateStr||(n?.dueDate?new Date(n.dueDate).toISOString().slice(0,10):"")}" ${w||p?"":`min="${S}"`} placeholder="Defaults to that day">
              <small style="color:var(--text-3);font-size:11px;">If left blank, will default to that day (${A})</small>
            </div>
          </div>

          <!-- Priority, Status, Category Row -->
          <div class="form-row">
            <div class="form-group flex-1">
              <label for="taskPriority">Priority</label>
              <select id="taskPriority" class="input">
                <option value="Low" ${n?.priority==="Low"?"selected":""}>Low</option>
                <option value="Medium" ${!n&&D.defaultPriority==="Medium"||n?.priority==="Medium"?"selected":""}>Medium</option>
                <option value="High" ${!n&&D.defaultPriority==="High"||n?.priority==="High"?"selected":""}>High</option>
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
              <input type="text" id="taskClientName" class="input" list="clientOptions" placeholder="Enter or select client name..." value="${g(n?.clientName||(n?.category&&n.category!=="General"?n.category:""))}">
              <datalist id="clientOptions">
                ${(l.clientList||[]).map(T=>`<option value="${g(T.name)}">`).join("")}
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
                ${l.personnelList.map(T=>{const te=n?.personnelId?._id===T._id||n?.personnelId===T._id;return`<option value="${T._id}" ${te?"selected":""}>👤 ${g(T.name)} (${g(T.department||T.role||"Member")})</option>`}).join("")}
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
              ${l.personnelList.map(T=>`
                <option value="${T._id}">+ 👤 ${g(T.name)} (${g(T.department||T.role||"Member")})</option>
              `).join("")}
            </select>
          </div>

          <!-- Attachments & Paste Screenshot Section -->
          <div class="form-group" style="margin-top:14px;">
            ${Ra({id:"task-attachments-uploader",label:"Attachments & Screenshots",subtitle:"Drag & drop files, browse local files, or paste screenshot anywhere with Ctrl+V"})}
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
    `,O=Yt(j),y=O.querySelector("#taskForm"),q=O.querySelector("#btnModalClose"),N=O.querySelector("#btnCancelModal"),u=O.querySelector("#btnModalDeleteTask"),B=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(T=>T.remove()),O.remove()};q&&(q.onclick=B),N&&(N.onclick=B);const C=O.querySelector("#taskTitle"),o=O.querySelector("#taskDesc"),i=O.querySelector("#btnTaskTitleEmoji"),e=O.querySelector("#btnTaskDescEmoji");i&&C&&(i.onclick=T=>{T.preventDefault(),T.stopPropagation(),Ge(i,C)}),e&&o&&(e.onclick=T=>{T.preventDefault(),T.stopPropagation(),Ge(e,o)}),u&&n&&(u.onclick=async()=>{B(),await Pt(n._id)});let s=[];n&&Array.isArray(n.coOwners)&&(s=n.coOwners.map(T=>({personnelId:T.personnelId?._id||T.personnelId||null,userId:T.userId?._id||T.userId||null,name:T.name||T.personnelId?.name||"",role:T.role||T.personnelId?.role||"",department:T.department||T.personnelId?.department||""})).filter(T=>T.personnelId||T.name));const b=O.querySelector("#coOwnersSelectedContainer"),x=O.querySelector("#taskCoOwnerSelect"),c=O.querySelector("#taskCoOwnerSearchInput"),G=O.querySelector("#taskCoOwnerClearBtn"),W=O.querySelector("#taskCoOwnerDropdownResults"),M=O.querySelector("#coOwnersCountBadge"),_=()=>{M&&(s.length>0?(M.textContent=String(s.length),M.style.display="inline-block"):M.style.display="none")},re=T=>{if(!T||!T._id)return;s.some(De=>String(De.personnelId)===String(T._id))||(s.push({personnelId:T._id,name:T.name,role:T.role||"",department:T.department||""}),ye()),c&&(c.value="",G&&(G.style.display="none"),ke(""),c.focus())},ye=()=>{if(b){if(_(),s.length===0){b.innerHTML='<span style="font-size:11.5px;color:var(--text-4);font-style:italic;">No co-owners added yet</span>';return}b.innerHTML=s.map((T,te)=>`
        <span class="co-owner-chip" style="display:inline-flex;align-items:center;gap:6px;background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);border-radius:16px;padding:3px 10px;font-size:12px;font-weight:600;">
          👤 ${g(T.name)}
          <button type="button" class="btn-remove-co" data-idx="${te}" style="background:transparent;border:none;color:var(--accent);cursor:pointer;font-size:14px;line-height:1;padding:0;margin-left:2px;font-weight:bold;" title="Remove co-owner">×</button>
        </span>
      `).join(""),b.querySelectorAll(".btn-remove-co").forEach(T=>{T.onclick=()=>{const te=parseInt(T.dataset.idx,10);s.splice(te,1),ye(),W&&W.style.display!=="none"&&ke(c?c.value:"")}})}},ke=(T="")=>{if(!W)return;const te=(T||"").toLowerCase().trim(),De=Array.isArray(l.personnelList)?l.personnelList:[],$e=De.filter(Se=>{if(!te)return!0;const de=(Se.name||"").toLowerCase(),tt=(Se.department||"").toLowerCase(),Je=(Se.role||"").toLowerCase(),at=(Se.email||"").toLowerCase();return de.includes(te)||tt.includes(te)||Je.includes(te)||at.includes(te)});if($e.length===0){W.innerHTML=`
          <div style="padding:14px 16px;font-size:12px;color:var(--text-3);text-align:center;">
            🔍 No team members found matching "<strong>${g(te)}</strong>"
          </div>
        `,W.style.display="block";return}W.innerHTML=$e.map(Se=>{const de=s.some(Je=>String(Je.personnelId)===String(Se._id)),tt=(Se.name||"U").charAt(0).toUpperCase();return`
          <div class="co-owner-result-item ${de?"already-added":""}" data-id="${Se._id}">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <span style="width:26px;height:26px;border-radius:50%;background:rgba(0,112,243,0.12);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;">
                ${tt}
              </span>
              <div style="min-width:0;flex:1;">
                <div style="font-weight:600;font-size:12.5px;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  ${g(Se.name)}
                </div>
                <div style="font-size:11px;color:var(--text-3);">
                  ${g(Se.department||Se.role||"Member")}
                </div>
              </div>
            </div>
            <div style="flex-shrink:0;">
              ${de?`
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
        `}).join(""),W.querySelectorAll(".co-owner-result-item:not(.already-added)").forEach(Se=>{Se.onclick=de=>{de.stopPropagation();const tt=Se.dataset.id,Je=De.find(at=>String(at._id)===String(tt));Je&&re(Je)}}),W.style.display="block"};ye(),c&&(c.onfocus=()=>{ke(c.value)},c.oninput=T=>{const te=T.target.value;G&&(G.style.display=te?"block":"none"),ke(te)},c.onkeydown=T=>{if(T.key==="Escape")W&&(W.style.display="none");else if(T.key==="Enter"){T.preventDefault();const te=Array.isArray(l.personnelList)?l.personnelList:[],De=(c.value||"").toLowerCase().trim(),$e=te.find(Se=>s.some(tt=>String(tt.personnelId)===String(Se._id))?!1:De?(Se.name||"").toLowerCase().includes(De)||(Se.department||"").toLowerCase().includes(De):!0);$e&&re($e)}}),G&&(G.onclick=T=>{T.stopPropagation(),c&&(c.value="",c.focus()),G.style.display="none",ke("")});const ne=T=>{const te=O.querySelector(".co-owner-search-box-wrap");te&&!te.contains(T.target)&&W&&(W.style.display="none")};O.addEventListener("click",ne),x&&(x.onchange=()=>{const T=x.value;if(!T)return;const te=l.personnelList.find(De=>String(De._id)===String(T));te&&re(te),x.value=""}),Na("task-attachments-uploader",{existing:Array.isArray(n?.attachments)?n.attachments:[]});const le=async T=>{const te=T.clipboardData?.items;if(!te||!te.length)return;const De=[];for(let $e=0;$e<te.length;$e++)if(te[$e].type&&te[$e].type.startsWith("image/")){const Se=te[$e].getAsFile();if(Se){const de=Se.type.split("/")[1]||"png",Je=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),at=new File([Se],`screenshot-${Je}.${de}`,{type:Se.type});De.push(at)}}if(De.length>0){T.preventDefault(),$(`Pasting ${De.length} screenshot(s)... 📸`);for(const $e of De)try{const Se=await Oa($e);if(Se){const de=Sa("task-attachments-uploader");Ua("task-attachments-uploader",[...de,Se]),$("Screenshot attached successfully! 📸")}}catch(Se){$("Failed to paste screenshot: "+(Se.message||"Error"),!0)}}};O.addEventListener("paste",le),y.onsubmit=async T=>{T.preventDefault();const te=O.querySelector("#taskTitle").value.trim(),De=O.querySelector("#taskDesc").value.trim(),$e=O.querySelector("#taskDate").value||A,de=O.querySelector("#taskCompletionDate")?.value?.trim()||$e||l.selectedDate,tt=O.querySelector("#taskPriority").value,Je=O.querySelector("#taskStatus").value,at=(O.querySelector("#taskClientName")?.value||O.querySelector("#taskCategory")?.value||"").trim(),zt=at||"",Tt=Sa("task-attachments-uploader");if(!te){$("Task title is required",!0);return}if(!w&&!p&&(de<S||$e<S)){$("Cannot add tasks on previous dates. New tasks can only be scheduled for today or future dates.",!0);return}const ut={title:te,description:De,assignedDate:$e,assignedDateStr:$e,dateStr:de,completionDate:de,completionDateStr:de,dueDate:de,startTime:"",dueTime:"",priority:tt,status:Je,category:zt,clientName:at,attachments:Tt,coOwners:s};if(f){const Y=O.querySelector("#taskAssignee")?.value;Y==="all"?(ut.assignAll=!0,ut.personnelId="all"):!Y||Y==="me"||Y==="myself"||Y==="self"?ut.personnelId=null:Y&&(ut.personnelId=Y)}else ut.personnelId=null;const X=O.querySelector("#btnSaveTask");X.disabled=!0,X.textContent="Saving...";try{if(w){const Y=await sa(`/tasks/${n._id}`,ut),Oe=l.tasks.findIndex(xe=>xe._id===n._id);Oe!==-1&&(l.tasks[Oe]=Y),$("Task updated successfully! ✍️")}else{const Y=await Ae("/tasks",ut);Array.isArray(Y.tasks)?Y.tasks.forEach(Oe=>l.tasks.unshift(Oe)):l.tasks.unshift(Y),$("Task created successfully! ✨")}B(),oe()}catch(Y){$(Y.message,!0),X.disabled=!1,X.textContent=w?"Save Changes":"Create Task"}}}async function Ie(){let n=[],h="all",w="";const A=Yt(`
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
    `),j=A.querySelector("#btnRecentModalClose");j&&(j.onclick=()=>A.remove());const O=A.querySelector("#recentTasksListContainer"),y=A.querySelector("#recentTaskSearch");try{const N=await Ve("/tasks/recent");n=Array.isArray(N)?N:l.tasks||[]}catch(N){console.warn("Fallback to local state tasks for recent:",N),n=[...l.tasks||[]].sort((u,B)=>new Date(B.updatedAt||B.createdAt||0)-new Date(u.updatedAt||u.createdAt||0))}const q=()=>{if(!O)return;let N=[...n];if(h==="completed"?(N=N.filter(u=>u.status==="Completed"||u.completedAt),N.sort((u,B)=>new Date(B.completedAt||B.updatedAt||0)-new Date(u.completedAt||u.updatedAt||0))):h==="changed"?(N=N.filter(u=>u.rescheduledFrom||u.dateChangeCount&&u.dateChangeCount>0||u.updatedAt&&u.createdAt&&new Date(u.updatedAt).getTime()-new Date(u.createdAt).getTime()>1e4),N.sort((u,B)=>new Date(B.updatedAt||0)-new Date(u.updatedAt||0))):h==="added"&&N.sort((u,B)=>new Date(B.createdAt||0)-new Date(u.createdAt||0)),w){const u=w.toLowerCase();N=N.filter(B=>B.title&&B.title.toLowerCase().includes(u)||B.description&&B.description.toLowerCase().includes(u)||B.clientName&&B.clientName.toLowerCase().includes(u)||B.personnelId?.name&&B.personnelId.name.toLowerCase().includes(u)||B.createdBy?.name&&B.createdBy.name.toLowerCase().includes(u))}if(!N.length){O.innerHTML=`
          <div style="text-align:center;padding:48px 20px;color:var(--text-4);">
            <div style="font-size:32px;margin-bottom:8px;">🔍</div>
            <div style="font-size:14px;font-weight:600;color:var(--text-2);">No matching recent tasks found</div>
            <div style="font-size:12px;margin-top:4px;">Try selecting another filter or adjusting your search term.</div>
          </div>
        `;return}O.innerHTML=N.map(u=>{const B=u.status==="Completed",C=Ke(u.assignedDateStr||u.assignedDate||(u.createdAt?new Date(u.createdAt).toISOString().slice(0,10):"")),o=Ke(u.completionDateStr||u.completionDate||u.dueDate||""),i=u.updatedAt?new Date(u.updatedAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";u.createdAt&&new Date(u.createdAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});const e=u.createdBy?.name||(typeof u.createdBy=="string"?u.createdBy:""),s=u.personnelId?.name||u.userId?.name||"",b=Array.isArray(u.attachments)&&u.attachments.length>0;return`
          <div class="recent-task-row">
            <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
              <span class="status-dot" style="width:10px;height:10px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${B?"#10b981":u.status==="In Progress"?"#3b82f6":"#f59e0b"};box-shadow:0 0 6px ${B?"rgba(16,185,129,0.5)":u.status==="In Progress"?"rgba(59,130,246,0.5)":"rgba(245,158,11,0.5)"};"></span>
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <span style="font-size:13.5px;font-weight:700;color:var(--text-1);${B?"text-decoration:line-through;color:var(--text-3);":""}">${g(u.title)}</span>
                  <span class="ci360-badge priority-${(u.priority||"medium").toLowerCase()}" style="font-size:10px;padding:2px 6px;">${g(u.priority||"Medium")}</span>
                  <span class="ci360-badge" style="font-size:10px;padding:2px 6px;background:${B?"rgba(16,185,129,0.1)":"rgba(59,130,246,0.1)"};color:${B?"#10b981":"#3b82f6"};">${B?"Completed":g(u.status)||"Pending"}</span>
                  ${u.clientName?`<span class="ci360-badge" style="background:rgba(16,185,129,0.1);color:#10b981;font-size:10px;padding:2px 6px;">🏢 ${g(u.clientName)}</span>`:""}
                  ${b?`<span class="ci360-badge" style="background:rgba(59,130,246,0.12);color:#2563eb;font-size:10px;padding:2px 6px;">📎 ${u.attachments.length} file(s)</span>`:""}
                </div>

                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--text-3);">
                  ${u.rescheduledFrom?`
                    <span style="color:#d97706;font-weight:600;">🔄 Rescheduled: ${Ke(u.rescheduledFrom)} ➔ ${o}</span>
                  `:`
                    <span>📅 Due: ${o||C}</span>
                  `}
                  ${e?`<span>✍️ By: <strong>${g(e)}</strong></span>`:""}
                  ${s?`<span>👤 Assigned: <strong>${g(s)}</strong></span>`:""}
                  ${i?`<span style="color:var(--text-4);">🕒 Updated ${i}</span>`:""}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <button type="button" class="btn secondary small btn-open-recent-task" data-id="${u._id}" style="padding:5px 12px;font-size:11.5px;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                <span>✏️ Edit</span>
              </button>
            </div>
          </div>
        `}).join(""),O.querySelectorAll(".btn-open-recent-task").forEach(u=>{u.onclick=()=>{const B=u.dataset.id,C=n.find(o=>String(o._id)===String(B))||l.tasks.find(o=>String(o._id)===String(B));C&&(A.remove(),We(C))}})};q(),A.querySelectorAll(".recent-tab-btn").forEach(N=>{N.onclick=()=>{A.querySelectorAll(".recent-tab-btn").forEach(u=>u.classList.remove("active")),N.classList.add("active"),h=N.dataset.tab,q()}}),y&&(y.oninput=N=>{w=N.target.value.trim(),q()})}function _t(){let n=[];const h=`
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
              <input type="date" id="importTargetDate" class="input" value="${!p&&l.selectedDate<ot()?ot():l.selectedDate}" ${p?"":`min="${ot()}"`}>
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
    `,w=Yt(h),S=()=>w.remove();w.querySelector("#btnImportClose").onclick=S,w.querySelector("#btnCancelImport").onclick=S;const A=w.querySelector("#importTextarea"),j=w.querySelector("#importFileInput"),O=w.querySelector("#importDropzone"),y=w.querySelector("#previewListArea"),q=w.querySelector("#previewCountLabel"),N=w.querySelector("#btnConfirmImport"),u=w.querySelector("#importFileInfo");function B(o){if(!o)return[];const i=o.split(/\r?\n/),e=[];for(let s of i)s=s.trim(),s&&(s=s.replace(/^-\s*\[\s*[xX ]?\s*\]\s*/,""),s=s.replace(/^[-*•]\s+/,""),s=s.replace(/^\d+[\.\)]\s+/,""),s=s.trim(),s&&e.push(s));return e}function C(){const o=A.value,i=B(o),e=w.querySelector("#importTargetDate").value,s=U(e),b=new Set(s.map(x=>(x.title||"").trim().toLowerCase()));n=[];for(const x of i){const c=b.has(x.toLowerCase());n.push({title:x,isDuplicate:c})}if(q.textContent=`Preview (${n.length} ${n.length===1?"task":"tasks"} found)`,N.disabled=n.length===0,N.textContent=`Import ${n.length} ${n.length===1?"Task":"Tasks"}`,n.length===0){y.innerHTML='<div style="padding:16px;text-align:center;color:var(--text-4);font-size:12px">No tasks found. Paste text above to preview.</div>';return}y.innerHTML=n.map((x,c)=>`
        <div class="preview-item ${x.isDuplicate?"is-duplicate":""}">
          <span class="preview-index">${c+1}.</span>
          <span class="preview-title">${g(x.title)}</span>
          ${x.isDuplicate?'<span class="badge overdue-badge" style="font-size:10px">Already on this date</span>':""}
        </div>
      `).join("")}A.oninput=C,O.onclick=()=>j.click(),j.onchange=o=>{const i=o.target.files[0];if(!i)return;u.textContent=`File selected: ${i.name} (${Math.round(i.size/1024)} KB)`;const e=new FileReader;e.onload=s=>{A.value=s.target.result,C()},e.readAsText(i)},O.ondragover=o=>{o.preventDefault(),O.classList.add("dragover")},O.ondragleave=()=>O.classList.remove("dragover"),O.ondrop=o=>{o.preventDefault(),O.classList.remove("dragover");const i=o.dataTransfer.files[0];if(i&&(i.type==="text/plain"||i.name.endsWith(".txt"))){u.textContent=`File dropped: ${i.name}`;const e=new FileReader;e.onload=s=>{A.value=s.target.result,C()},e.readAsText(i)}else $("Please drop a valid .txt plain-text file",!0)},N.onclick=async()=>{if(n.length===0)return;N.disabled=!0,N.textContent="Importing...";const o=w.querySelector("#importTargetDate").value;if(!p&&o<ot()){$("Cannot import tasks for previous dates. Target date must be today or later.",!0),N.disabled=!1,N.textContent=`Import ${n.length} ${n.length===1?"Task":"Tasks"}`;return}const i=w.querySelector("#importPriority").value,e=w.querySelector("#importCategory").value.trim()||"General",s={date:o,tasks:n.map(b=>({title:b.title,priority:i,category:e,status:"Pending"}))};f&&l.selectedPersonnelId!=="all"&&(s.personnelId=l.selectedPersonnelId);try{const b=await Ae("/tasks/bulk-import",s);Array.isArray(b.tasks)&&b.tasks.forEach(x=>l.tasks.unshift(x)),$(`Imported ${b.importedCount} tasks successfully! (${b.skippedCount} skipped duplicates)`),S(),l.selectedDate=o,oe()}catch(b){$(b.message,!0),N.disabled=!1,N.textContent="Retry Import"}}}async function Le(){const n=U(l.selectedDate),h=ae(n,ot()),w=Ht(l.selectedDate),S=2,A=800,j=160,O=90,y=74,q=70,N=Math.max(120,n.length*y),u=j+O+N+q,B=document.createElement("canvas");B.width=A*S,B.height=u*S;const C=B.getContext("2d");C.scale(S,S);const o=document.documentElement.getAttribute("data-theme")==="dark",i=o?"#020713":"#F0F6FF",e=o?"#081226":"#FFFFFF",s=o?"rgba(56, 189, 248, 0.16)":"#E2E8F0",b=o?"#F8FAFC":"#0F172A",x=o?"#8EA4C8":"#475569",c="#0070F3",G="#10B981",W="#F59E0B";C.fillStyle=i,C.fillRect(0,0,A,u),C.fillStyle=e,wt(C,24,20,A-48,j-30,16),C.fill(),C.strokeStyle=s,C.lineWidth=1,C.stroke(),C.fillStyle=c,C.font="bold 12px Inter, sans-serif",C.fillText("CI360 INTELLIGENCE SUITE · DAILY PLANNER",44,52),C.fillStyle=b,C.font='bold 22px "Plus Jakarta Sans", Inter, sans-serif',C.fillText(w,44,86),C.fillStyle=x,C.font="13px Inter, sans-serif",C.fillText(`Planned focus list · ${h.completed} of ${h.total} tasks completed (${h.percent}%)`,44,114);const M=j+6;C.fillStyle=e,wt(C,24,M,A-48,O-16,12),C.fill(),C.stroke();const _=[{label:"TOTAL TASKS",val:String(h.total),color:b},{label:"COMPLETED",val:String(h.completed),color:G},{label:"IN PROGRESS",val:String(h.inProgress),color:W},{label:"PENDING",val:String(h.pending),color:x},{label:"PROGRESS",val:`${h.percent}%`,color:c}],re=(A-48)/_.length;_.forEach((ne,le)=>{const T=24+le*re+20;C.fillStyle=ne.color,C.font="bold 20px Inter, sans-serif",C.fillText(ne.val,T,M+36),C.fillStyle=x,C.font="10px Inter, sans-serif",C.fillText(ne.label,T,M+54)});const ye=M+O;C.fillStyle=e,wt(C,24,ye,A-48,N+10,16),C.fill(),C.stroke(),n.length===0?(C.fillStyle=x,C.font="14px Inter, sans-serif",C.textAlign="center",C.fillText("No scheduled tasks recorded for this date.",A/2,ye+60),C.textAlign="left"):n.forEach((ne,le)=>{const T=ye+16+le*y,te=ne.status==="Completed";C.beginPath(),C.arc(48,T+14,10,0,Math.PI*2),te?(C.fillStyle=G,C.fill(),C.strokeStyle="#FFFFFF",C.lineWidth=2,C.beginPath(),C.moveTo(44,T+14),C.lineTo(47,T+17),C.lineTo(52,T+11),C.stroke()):(C.strokeStyle=s,C.lineWidth=2,C.stroke()),C.fillStyle=te?x:b,C.font=`${te?"normal":"500"} 14px Inter, sans-serif`;const De=ne.title.length>55?ne.title.slice(0,52)+"...":ne.title;if(C.fillText(De,70,T+18),te){const Tt=C.measureText(De);C.strokeStyle=x,C.lineWidth=1.2,C.beginPath(),C.moveTo(70,T+14),C.lineTo(70+Tt.width,T+14),C.stroke()}const $e=ne.priority||"Medium";let Se="#E2E8F0",de="#334155";$e==="Urgent"?(Se="#FEE2E2",de="#DC2626"):$e==="High"?(Se="#FEF3C7",de="#D97706"):$e==="Low"&&(Se="#ECFDF5",de="#059669"),C.fillStyle=Se,wt(C,A-150,T+4,60,20,10),C.fill(),C.fillStyle=de,C.font="bold 10px Inter, sans-serif",C.fillText($e,A-138,T+18);const tt=At(ne,"Member"),Je=ne.completionDateStr||ne.dateStr||"",at=[];tt&&at.push(`✍️ Added by: ${tt}`),Je&&at.push(`📅 Due: ${Ke(Je)}`),ne.dueTime&&at.push(`🕒 ${ne.dueTime}`),ne.category&&ne.category!=="General"&&at.push(`#${ne.category}`);const zt=at.join("   ·   ");C.fillStyle=x,C.font="11px Inter, sans-serif",C.fillText(zt,70,T+36),le<n.length-1&&(C.strokeStyle=s,C.lineWidth=.6,C.beginPath(),C.moveTo(40,T+54),C.lineTo(A-40,T+54),C.stroke())});const ke=u-35;C.fillStyle=x,C.font="11px Inter, sans-serif",C.fillText(`Generated by CI360 Productivity Suite · Dayfolio Native Module · ${new Date().toLocaleDateString()}`,44,ke);try{const ne=B.toDataURL("image/png"),le=document.createElement("a");le.href=ne,le.download=`ci360-daily-planner-${l.selectedDate}.png`,document.body.appendChild(le),le.click(),le.remove(),$("Daily Planner image exported! 🖼️")}catch(ne){$("Failed to export image: "+ne.message,!0)}}function wt(n,h,w,S,A,j){n.beginPath(),n.moveTo(h+j,w),n.lineTo(h+S-j,w),n.quadraticCurveTo(h+S,w,h+S,w+j),n.lineTo(h+S,w+A-j),n.quadraticCurveTo(h+S,w+A,h+S-j,w+A),n.lineTo(h+j,w+A),n.quadraticCurveTo(h,w+A,h,w+A-j),n.lineTo(h,w+j),n.quadraticCurveTo(h,w,h+j,w),n.closePath()}function St(n={}){const h=Xt(l.selectedDate,D.weekStartsOn),w=Ht(h[0]),S=Ht(h[6]),A=ot();let j=l.tasks.filter(e=>{if(e.isDeleted===!0)return!1;const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):""),b=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):"")||s;return n.scope==="today"?s===A||b===A:n.scope==="all"?!0:e.status==="In Progress"&&b&&s?h.some(x=>x>=b&&x<=s):h.includes(s)||h.includes(b)});n.personnelId&&n.personnelId!=="all"&&(j=j.filter(e=>{const s=String(e.personnelId?._id||e.personnelId||""),b=Array.isArray(e.coOwners)&&e.coOwners.some(x=>String(x.personnelId?._id||x.personnelId||x.userId?._id||x.userId||"")===String(n.personnelId));return s===String(n.personnelId)||b})),n.status&&n.status!=="all"&&(j=j.filter(e=>e.status===n.status));const O=j.length,y=j.filter(e=>e.status==="Completed").length,q=j.filter(e=>e.status==="In Progress").length,N=O>0?Math.round(y/O*100):0,u=window.open("","_blank");if(!u){$("Pop-up blocked. Please allow pop-ups to print the PDF report.",!0);return}const B=n.title||(n.isAdminReport?"CI360 Admin Detailed Executive Report":"Weekly Productivity Report"),C=n.scope==="today"?`Date: ${Ht(A)}`:n.scope==="all"?"All Active & Historical Tasks":`${w} – ${S}`;let o="";if(n.personnelId&&n.personnelId!=="all"){const e=l.personnelList.find(s=>String(s._id)===String(n.personnelId));e&&(o=`👤 Employee: ${e.name} (${e.department||e.role||"Member"})`)}const i=`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${g(B)} — ${C}</title>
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
            <h1>${g(B)}</h1>
            <div class="period">
              ${C}
              ${o?`<span class="filter-tag" style="background:#dbeafe;color:#1e40af;font-weight:700;">${g(o)}</span>`:""}
              ${n.filterSummary?`<span class="filter-tag">${g(n.filterSummary)}</span>`:""}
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
            <div class="kpi-num" style="color:#10b981">${y}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">In Progress</div>
            <div class="kpi-num" style="color:#f59e0b">${q}</div>
          </div>
          <div class="kpi">
            <div class="kpi-label">Completion Rate</div>
            <div class="kpi-num" style="color:#0070F3">${N}%</div>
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
            `:j.map(e=>{const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):"—"),b=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):""),x=e.status==="In Progress"&&b&&s&&b!==s?`${Ke(b)} ➔ ${Ke(s)}`:Ke(s),c=e.jobId?.preferredPersonName||e.jobId?.assignments&&e.jobId.assignments[0]?.personId?.name||e.personnelId?.name||e.userId?.name||e.createdByName||"—",G=e.clientId?.name||e.jobId?.clientId?.name||e.clientId?.company||""||"—",W=e.description?g(e.description):'<span style="color:#cbd5e1">—</span>',M=Array.isArray(e.coOwners)&&e.coOwners.length>0?e.coOwners.map(ke=>ke.name).filter(Boolean).join(", "):"",_=(e.priority||"medium").toLowerCase(),re=_==="urgent"?"badge-urgent":_==="high"?"badge-high":_==="low"?"badge-low":"badge-med",ye=(e.status||"pending").toLowerCase().replace(/\s+/g,"-");return`
                <tr>
                  <td><strong>${x}</strong></td>
                  <td><span class="client-tag">${g(G)}</span></td>
                  <td>
                    <span class="owner-tag">${g(c)}</span>
                    ${M?`<span class="co-owner-sub">👥 Co: ${g(M)}</span>`:""}
                  </td>
                  <td><strong>${g(e.title)}</strong></td>
                  <td><div class="desc-text">${W}</div></td>
                  <td><span class="badge ${re}">${g(e.priority||"Medium")}</span></td>
                  <td><span class="status-tag status-${ye}">${g(e.status||"Pending")}</span></td>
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
    `;u.document.write(i),u.document.close(),$("Report generated for printing & PDF download! 📄")}function Et(){const n=ot(),h=Xt(l.selectedDate,D.weekStartsOn),w=Ke(h[0]),S=Ke(h[6]),A=`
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
              <option value="today">Today Only (${Ke(n)})</option>
              <option value="all">All Available Tasks</option>
            </select>
          </div>

          <!-- Employee Filter -->
          <div class="form-group">
            <label for="admRepPersonnel">Filter by Employee / Person</label>
            <select id="admRepPersonnel" class="input">
              <option value="all" ${!l.reportPersonnelId||l.reportPersonnelId==="all"?"selected":""}>👥 All Team Members</option>
              ${l.personnelList.map(s=>`
                <option value="${s._id}" ${String(s._id)===String(l.reportPersonnelId)?"selected":""}>👤 ${g(s.name)} (${g(s.department||s.role||"Member")})</option>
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
    `,j=Yt(A),O=j.querySelector("#btnAdminRepClose"),y=j.querySelector("#btnAdminRepCancel"),q=j.querySelector("#btnAdminRepPdf"),N=j.querySelector("#btnAdminRepCsv"),u=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(s=>s.remove()),j.remove()};O&&(O.onclick=u),y&&(y.onclick=u);const B=j.querySelector("#taskTitle"),C=j.querySelector("#taskDesc"),o=j.querySelector("#btnTaskTitleEmoji"),i=j.querySelector("#btnTaskDescEmoji");o&&B&&(o.onclick=s=>{s.preventDefault(),s.stopPropagation(),Ge(o,B)}),i&&C&&(i.onclick=s=>{s.preventDefault(),s.stopPropagation(),Ge(i,C)});const e=()=>{const s=j.querySelector("#admRepScope")?.value||"week",b=j.querySelector("#admRepPersonnel")?.value||"all",x=j.querySelector("#admRepStatus")?.value||"all";let c="";if(b!=="all"){const G=l.personnelList.find(W=>String(W._id)===String(b));G&&(c+=`Person: ${G.name} · `)}return x!=="all"&&(c+=`Status: ${x}`),{scope:s,personnelId:b,status:x,filterSummary:c.replace(/\s*·\s*$/,"")}};q&&(q.onclick=()=>{const s=e();u(),St({...s,isAdminReport:!0,title:"CI360 Admin Detailed Executive Task Report"})}),N&&(N.onclick=()=>{const s=e();u(),v(s)})}function v(n={}){const h=Xt(l.selectedDate,D.weekStartsOn),w=ot();let S=l.tasks.filter(u=>{if(u.isDeleted===!0)return!1;const B=u.completionDateStr||u.dateStr||(u.dueDate?new Date(u.dueDate).toISOString().slice(0,10):""),C=u.assignedDateStr||(u.assignedDate?new Date(u.assignedDate).toISOString().slice(0,10):"")||B;return n.scope==="today"?B===w||C===w:n.scope==="all"?!0:u.status==="In Progress"&&C&&B?h.some(o=>o>=C&&o<=B):h.includes(B)||h.includes(C)});n.personnelId&&n.personnelId!=="all"&&(S=S.filter(u=>{const B=String(u.personnelId?._id||u.personnelId||""),C=Array.isArray(u.coOwners)&&u.coOwners.some(o=>String(o.personnelId?._id||o.personnelId||"")===String(n.personnelId));return B===String(n.personnelId)||C})),n.status&&n.status!=="all"&&(S=S.filter(u=>u.status===n.status));const A=["Date","Client Name","Job Owner","Primary Assignee","Co-Owners","Task Title","Description","Priority","Category","Status","Created By"],j=S.map(u=>{const B=u.completionDateStr||u.dateStr||(u.dueDate?new Date(u.dueDate).toISOString().slice(0,10):""),C=u.jobId?.preferredPersonName||u.jobId?.assignments&&u.jobId.assignments[0]?.personId?.name||u.personnelId?.name||u.userId?.name||u.createdByName||"",o=u.clientId?.name||u.jobId?.clientId?.name||u.clientId?.company||"",i=u.personnelId?.name||u.userId?.name||"",e=Array.isArray(u.coOwners)?u.coOwners.map(_=>_.name).filter(Boolean).join("; "):"",s=u.title||"",b=u.description||"",x=u.priority||"Medium",c=u.category||"General",G=u.status||"Pending",W=u.createdByName||u.createdBy?.name||"",M=_=>`"${String(_||"").replace(/"/g,'""').replace(/\r?\n/g," ")}"`;return[M(B),M(o),M(C),M(i),M(e),M(s),M(b),M(x),M(c),M(G),M(W)].join(",")}),O="\uFEFF"+[A.join(","),...j].join(`\r
`),y=new Blob([O],{type:"text/csv;charset=utf-8;"}),q=URL.createObjectURL(y),N=document.createElement("a");N.href=q,N.download=`ci360-admin-report-${w}.csv`,document.body.appendChild(N),N.click(),document.body.removeChild(N),URL.revokeObjectURL(q),$("Admin CSV report downloaded! 📊")}function E(){const h=Yt(`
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
    `),w=()=>h.remove();h.querySelector("#btnBackupClose").onclick=w;const S=h.querySelector("#btnDownloadBackupJson");S.onclick=async()=>{S.disabled=!0,S.textContent="Generating backup...";try{const N=await Ve("/tasks/backup"),u=new Blob([JSON.stringify(N,null,2)],{type:"application/json"}),B=URL.createObjectURL(u),C=document.createElement("a");C.href=B,C.download=`ci360-planner-backup-${ot()}.json`,document.body.appendChild(C),C.click(),C.remove(),$("Planner backup downloaded successfully! 💾")}catch(N){$("Backup export failed: "+N.message,!0)}finally{S.disabled=!1,S.textContent="Download JSON Backup"}};const A=h.querySelector("#restoreFileInput"),j=h.querySelector("#restorePreviewArea"),O=h.querySelector("#restoreCountText"),y=h.querySelector("#btnExecuteRestore");let q=null;A.onchange=N=>{const u=N.target.files[0];if(!u)return;const B=new FileReader;B.onload=C=>{try{const o=JSON.parse(C.target.result),i=Array.isArray(o.tasks)?o.tasks:Array.isArray(o)?o:null;if(!i||i.length===0){$("Invalid backup file: No tasks found",!0);return}q=i,j.style.display="block",O.textContent=`Valid backup: ${i.length} tasks ready to restore.`,y.disabled=!1}catch(o){$("Error parsing JSON backup file: "+o.message,!0),j.style.display="none",y.disabled=!0}},B.readAsText(u)},y.onclick=async()=>{if(!q||q.length===0)return;y.disabled=!0,y.textContent="Restoring...";const N=h.querySelector('input[name="restoreMode"]:checked')?.value||"merge";try{const u=await Ae("/tasks/restore",{tasks:q,mode:N});$(`Restored ${u.restoredCount} tasks! (${u.skippedCount} skipped) ✨`),w(),await Q()}catch(u){$("Restore failed: "+u.message,!0),y.disabled=!1,y.textContent="Retry Restore"}}}function ie(){const n=`
      <div class="ci360-planner-modal" style="max-width:520px">
        <div class="ci360-modal-header">
          <h3>Planner Preferences</h3>
          <button type="button" class="ci360-modal-close" id="btnSettingsClose">×</button>
        </div>

        <form id="settingsForm" class="ci360-modal-form">
          <div class="form-group">
            <label for="setDisplayName">Planner Display Title</label>
            <input type="text" id="setDisplayName" class="input" value="${g(D.displayName||"Daily Planner")}">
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
              <input type="text" id="setTimezone" class="input" value="${g(D.timezone||"Asia/Kolkata")}" readonly>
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
    `,h=Yt(n),w=()=>h.remove();h.querySelector("#btnSettingsClose").onclick=w,h.querySelector("#btnCancelSettings").onclick=w;const S=h.querySelector("#btnPlannerTestNotif");S&&(S.onclick=async()=>{if("Notification"in window&&Notification.permission!=="granted"&&!await requestNotificationPermission()){Notification.permission==="denied"?alert(`Notifications are blocked by your browser.

In Brave or Chrome, click the lock or shield icon on the left of the address bar, set Notifications to "Allow", and reload.`):$("Please grant notification permission in your browser.",!0);return}localStorage.setItem("ci360_notif_enabled","true");const A=h.querySelector("#setNotifEnabled");A&&(A.checked=!0);const j=h.querySelector("#plannerNotifStatusLabel");j&&(j.textContent="🟢 Active on this laptop"),await triggerSystemNotification({title:"CI360 Planner Alert 🔔",message:"Laptop & browser notifications are active and ready!",id:"ci360-planner-test-"+Date.now()}),$("Test notification sent to your laptop/browser! 🔔")}),h.querySelector("#settingsForm").onsubmit=A=>{A.preventDefault(),D.displayName=h.querySelector("#setDisplayName").value.trim()||"Daily Planner",D.weekStartsOn=Number(h.querySelector("#setWeekStart").value),D.defaultPriority=h.querySelector("#setDefaultPriority").value,D.density=h.querySelector("#setDensity").value,D.soundEnabled=h.querySelector("#setSound").checked;const j=h.querySelector("#setNotifEnabled")?.checked;localStorage.setItem("ci360_notif_enabled",j?"true":"false"),j&&"Notification"in window&&Notification.permission==="default"&&requestNotificationPermission(),Ga(D),$("Planner preferences saved! ⚙️"),w(),oe()}}}function Va(){if(document.getElementById("ci360-planner-styles"))return;const r=document.createElement("style");r.id="ci360-planner-styles",r.textContent=`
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
  `,document.head.appendChild(r)}function Ya(r){return r!==null?{comment:r,variations:[]}:{variations:[]}}function Ja(r,a,t,d,k){const f={move:r,variations:k};return a&&(f.suffix=a),t&&(f.nag=t),d!==null&&(f.comment=d),f}function Qa(...r){const[a,...t]=r;let d=a;for(const k of t)k!==null&&(d.variations=[k,...k.variations],k.variations=[],d=k);return a}function Xa(r,a){if(a.marker&&a.marker.comment){let t=a.root;for(;;){const d=t.variations[0];if(!d){t.comment=a.marker.comment;break}t=d}}return{headers:r,root:a.root,result:(a.marker&&a.marker.result)??void 0}}function Za(r,a){function t(){this.constructor=r}t.prototype=a.prototype,r.prototype=new t}function Jt(r,a,t,d){var k=Error.call(this,r);return Object.setPrototypeOf&&Object.setPrototypeOf(k,Jt.prototype),k.expected=a,k.found=t,k.location=d,k.name="SyntaxError",k}Za(Jt,Error);function ga(r,a,t){return t=t||" ",r.length>a?r:(a-=r.length,t+=t.repeat(a),r+t.slice(0,a))}Jt.prototype.format=function(r){var a="Error: "+this.message;if(this.location){var t=null,d;for(d=0;d<r.length;d++)if(r[d].source===this.location.source){t=r[d].text.split(/\r\n|\n|\r/g);break}var k=this.location.start,f=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(k):k,p=this.location.source+":"+f.line+":"+f.column;if(t){var D=this.location.end,l=ga("",f.line.toString().length," "),Q=t[k.line-1],R=k.line===D.line?D.column:Q.length+1,U=R-k.column||1;a+=`
 --> `+p+`
`+l+` |
`+f.line+" | "+Q+`
`+l+" | "+ga("",k.column-1," ")+ga("",U,"^")}else a+=`
 at `+p}return a};Jt.buildMessage=function(r,a){var t={literal:function(Q){return'"'+k(Q.text)+'"'},class:function(Q){var R=Q.parts.map(function(U){return Array.isArray(U)?f(U[0])+"-"+f(U[1]):f(U)});return"["+(Q.inverted?"^":"")+R.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(Q){return Q.description}};function d(Q){return Q.charCodeAt(0).toString(16).toUpperCase()}function k(Q){return Q.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(R){return"\\x0"+d(R)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(R){return"\\x"+d(R)})}function f(Q){return Q.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(R){return"\\x0"+d(R)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(R){return"\\x"+d(R)})}function p(Q){return t[Q.type](Q)}function D(Q){var R=Q.map(p),U,J;if(R.sort(),R.length>0){for(U=1,J=1;U<R.length;U++)R[U-1]!==R[U]&&(R[J]=R[U],J++);R.length=J}switch(R.length){case 1:return R[0];case 2:return R[0]+" or "+R[1];default:return R.slice(0,-1).join(", ")+", or "+R[R.length-1]}}function l(Q){return Q?'"'+k(Q)+'"':"end of input"}return"Expected "+D(r)+" but "+l(a)+" found."};function en(r,a){a=a!==void 0?a:{};var t={},d=a.grammarSource,k={pgn:Te},f=Te,p="[",D='"',l="]",Q=".",R="O-O-O",U="O-O",J="0-0-0",ae="0-0",oe="$",qe="{",gt="}",kt=";",At="(",Nt=")",It="1-0",Ye="0-1",Dt="1/2-1/2",Ot="*",bt=/^[a-zA-Z]/,Pt=/^[^"]/,Ge=/^[0-9]/,We=/^[.]/,Ie=/^[a-zA-Z1-8\-=]/,_t=/^[+#]/,Le=/^[!?]/,wt=/^[^}]/,St=/^[^\r\n]/,Et=/^[ \t\r\n]/,v=K("tag pair"),E=Ce("[",!1),ie=Ce('"',!1),n=Ce("]",!1),h=K("tag name"),w=ze([["a","z"],["A","Z"]],!1,!1),S=K("tag value"),A=ze(['"'],!0,!1),j=K("move number"),O=ze([["0","9"]],!1,!1),y=Ce(".",!1),q=ze(["."],!1,!1),N=K("standard algebraic notation"),u=Ce("O-O-O",!1),B=Ce("O-O",!1),C=Ce("0-0-0",!1),o=Ce("0-0",!1),i=ze([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),e=ze(["+","#"],!1,!1),s=K("suffix annotation"),b=ze(["!","?"],!1,!1),x=K("NAG"),c=Ce("$",!1),G=K("brace comment"),W=Ce("{",!1),M=ze(["}"],!0,!1),_=Ce("}",!1),re=K("rest of line comment"),ye=Ce(";",!1),ke=ze(["\r",`
`],!0,!1),ne=K("variation"),le=Ce("(",!1),T=Ce(")",!1),te=K("game termination marker"),De=Ce("1-0",!1),$e=Ce("0-1",!1),Se=Ce("1/2-1/2",!1),de=Ce("*",!1),tt=K("whitespace"),Je=ze([" ","	","\r",`
`],!1,!1),at=function(I,z){return Xa(I,z)},zt=function(I){return Object.fromEntries(I)},Tt=function(I,z){return[I,z]},ut=function(I,z){return{root:I,marker:z}},X=function(I,z){return Qa(Ya(I),...z.flat())},Y=function(I,z,P,se,pe){return Ja(I,z,P,se,pe)},Oe=function(I){return I},xe=function(I){return I.replace(/[\r\n]+/g," ")},_e=function(I){return I.trim()},F=function(I){return I},V=function(I,z){return{result:I,comment:z}},m=a.peg$currPos|0,me=[{line:1,column:1}],fe=m,Re=a.peg$maxFailExpected||[],L=a.peg$silentFails|0,be;if(a.startRule){if(!(a.startRule in k))throw new Error(`Can't start parsing from rule "`+a.startRule+'".');f=k[a.startRule]}function Ce(I,z){return{type:"literal",text:I,ignoreCase:z}}function ze(I,z,P){return{type:"class",parts:I,inverted:z,ignoreCase:P}}function Fe(){return{type:"end"}}function K(I){return{type:"other",description:I}}function Pe(I){var z=me[I],P;if(z)return z;if(I>=me.length)P=me.length-1;else for(P=I;!me[--P];);for(z=me[P],z={line:z.line,column:z.column};P<I;)r.charCodeAt(P)===10?(z.line++,z.column=1):z.column++,P++;return me[I]=z,z}function Me(I,z,P){var se=Pe(I),pe=Pe(z),Ee={source:d,start:{offset:I,line:se.line,column:se.column},end:{offset:z,line:pe.line,column:pe.column}};return Ee}function Z(I){m<fe||(m>fe&&(fe=m,Re=[]),Re.push(I))}function ce(I,z,P){return new Jt(Jt.buildMessage(I,z),I,z,P)}function Te(){var I,z,P;return I=m,z=Ne(),P=et(),I=at(z,P),I}function Ne(){var I,z,P;for(I=m,z=[],P=Xe();P!==t;)z.push(P),P=Xe();return P=it(),I=zt(z),I}function Xe(){var I,z,P,se,pe,Ee,vt;return L++,I=m,it(),r.charCodeAt(m)===91?(z=p,m++):(z=t,L===0&&Z(E)),z!==t?(it(),P=st(),P!==t?(it(),r.charCodeAt(m)===34?(se=D,m++):(se=t,L===0&&Z(ie)),se!==t?(pe=Ue(),r.charCodeAt(m)===34?(Ee=D,m++):(Ee=t,L===0&&Z(ie)),Ee!==t?(it(),r.charCodeAt(m)===93?(vt=l,m++):(vt=t,L===0&&Z(n)),vt!==t?I=Tt(P,pe):(m=I,I=t)):(m=I,I=t)):(m=I,I=t)):(m=I,I=t)):(m=I,I=t),L--,I===t&&L===0&&Z(v),I}function st(){var I,z,P;if(L++,I=m,z=[],P=r.charAt(m),bt.test(P)?m++:(P=t,L===0&&Z(w)),P!==t)for(;P!==t;)z.push(P),P=r.charAt(m),bt.test(P)?m++:(P=t,L===0&&Z(w));else z=t;return z!==t?I=r.substring(I,m):I=z,L--,I===t&&(z=t,L===0&&Z(h)),I}function Ue(){var I,z,P;for(L++,I=m,z=[],P=r.charAt(m),Pt.test(P)?m++:(P=t,L===0&&Z(A));P!==t;)z.push(P),P=r.charAt(m),Pt.test(P)?m++:(P=t,L===0&&Z(A));return I=r.substring(I,m),L--,z=t,L===0&&Z(S),I}function et(){var I,z,P;return I=m,z=He(),it(),P=Lt(),P===t&&(P=null),it(),I=ut(z,P),I}function He(){var I,z,P,se;for(I=m,z=je(),z===t&&(z=null),P=[],se=ee();se!==t;)P.push(se),se=ee();return I=X(z,P),I}function ee(){var I,z,P,se,pe,Ee,vt,Mt;if(I=m,it(),he(),it(),z=ue(),z!==t){for(P=nt(),P===t&&(P=null),se=[],pe=Ze();pe!==t;)se.push(pe),pe=Ze();for(pe=it(),Ee=je(),Ee===t&&(Ee=null),vt=[],Mt=lt();Mt!==t;)vt.push(Mt),Mt=lt();I=Y(z,P,se,Ee,vt)}else m=I,I=t;return I}function he(){var I,z,P,se,pe,Ee;for(L++,I=m,z=[],P=r.charAt(m),Ge.test(P)?m++:(P=t,L===0&&Z(O));P!==t;)z.push(P),P=r.charAt(m),Ge.test(P)?m++:(P=t,L===0&&Z(O));if(r.charCodeAt(m)===46?(P=Q,m++):(P=t,L===0&&Z(y)),P!==t){for(se=it(),pe=[],Ee=r.charAt(m),We.test(Ee)?m++:(Ee=t,L===0&&Z(q));Ee!==t;)pe.push(Ee),Ee=r.charAt(m),We.test(Ee)?m++:(Ee=t,L===0&&Z(q));z=[z,P,se,pe],I=z}else m=I,I=t;return L--,I===t&&(z=t,L===0&&Z(j)),I}function ue(){var I,z,P,se,pe,Ee;if(L++,I=m,z=m,r.substr(m,5)===R?(P=R,m+=5):(P=t,L===0&&Z(u)),P===t&&(r.substr(m,3)===U?(P=U,m+=3):(P=t,L===0&&Z(B)),P===t&&(r.substr(m,5)===J?(P=J,m+=5):(P=t,L===0&&Z(C)),P===t&&(r.substr(m,3)===ae?(P=ae,m+=3):(P=t,L===0&&Z(o)),P===t))))if(P=m,se=r.charAt(m),bt.test(se)?m++:(se=t,L===0&&Z(w)),se!==t){if(pe=[],Ee=r.charAt(m),Ie.test(Ee)?m++:(Ee=t,L===0&&Z(i)),Ee!==t)for(;Ee!==t;)pe.push(Ee),Ee=r.charAt(m),Ie.test(Ee)?m++:(Ee=t,L===0&&Z(i));else pe=t;pe!==t?(se=[se,pe],P=se):(m=P,P=t)}else m=P,P=t;return P!==t?(se=r.charAt(m),_t.test(se)?m++:(se=t,L===0&&Z(e)),se===t&&(se=null),P=[P,se],z=P):(m=z,z=t),z!==t?I=r.substring(I,m):I=z,L--,I===t&&(z=t,L===0&&Z(N)),I}function nt(){var I,z,P;for(L++,I=m,z=[],P=r.charAt(m),Le.test(P)?m++:(P=t,L===0&&Z(b));P!==t;)z.push(P),z.length>=2?P=t:(P=r.charAt(m),Le.test(P)?m++:(P=t,L===0&&Z(b)));return z.length<1?(m=I,I=t):I=z,L--,I===t&&(z=t,L===0&&Z(s)),I}function Ze(){var I,z,P,se,pe;if(L++,I=m,it(),r.charCodeAt(m)===36?(z=oe,m++):(z=t,L===0&&Z(c)),z!==t){if(P=m,se=[],pe=r.charAt(m),Ge.test(pe)?m++:(pe=t,L===0&&Z(O)),pe!==t)for(;pe!==t;)se.push(pe),pe=r.charAt(m),Ge.test(pe)?m++:(pe=t,L===0&&Z(O));else se=t;se!==t?P=r.substring(P,m):P=se,P!==t?I=Oe(P):(m=I,I=t)}else m=I,I=t;return L--,I===t&&L===0&&Z(x),I}function je(){var I;return I=ct(),I===t&&(I=Qe()),I}function ct(){var I,z,P,se,pe;if(L++,I=m,r.charCodeAt(m)===123?(z=qe,m++):(z=t,L===0&&Z(W)),z!==t){for(P=m,se=[],pe=r.charAt(m),wt.test(pe)?m++:(pe=t,L===0&&Z(M));pe!==t;)se.push(pe),pe=r.charAt(m),wt.test(pe)?m++:(pe=t,L===0&&Z(M));P=r.substring(P,m),r.charCodeAt(m)===125?(se=gt,m++):(se=t,L===0&&Z(_)),se!==t?I=xe(P):(m=I,I=t)}else m=I,I=t;return L--,I===t&&(z=t,L===0&&Z(G)),I}function Qe(){var I,z,P,se,pe;if(L++,I=m,r.charCodeAt(m)===59?(z=kt,m++):(z=t,L===0&&Z(ye)),z!==t){for(P=m,se=[],pe=r.charAt(m),St.test(pe)?m++:(pe=t,L===0&&Z(ke));pe!==t;)se.push(pe),pe=r.charAt(m),St.test(pe)?m++:(pe=t,L===0&&Z(ke));P=r.substring(P,m),I=_e(P)}else m=I,I=t;return L--,I===t&&(z=t,L===0&&Z(re)),I}function lt(){var I,z,P,se;return L++,I=m,it(),r.charCodeAt(m)===40?(z=At,m++):(z=t,L===0&&Z(le)),z!==t?(P=He(),P!==t?(it(),r.charCodeAt(m)===41?(se=Nt,m++):(se=t,L===0&&Z(T)),se!==t?I=F(P):(m=I,I=t)):(m=I,I=t)):(m=I,I=t),L--,I===t&&L===0&&Z(ne),I}function Lt(){var I,z,P;return L++,I=m,r.substr(m,3)===It?(z=It,m+=3):(z=t,L===0&&Z(De)),z===t&&(r.substr(m,3)===Ye?(z=Ye,m+=3):(z=t,L===0&&Z($e)),z===t&&(r.substr(m,7)===Dt?(z=Dt,m+=7):(z=t,L===0&&Z(Se)),z===t&&(r.charCodeAt(m)===42?(z=Ot,m++):(z=t,L===0&&Z(de))))),z!==t?(it(),P=je(),P===t&&(P=null),I=V(z,P)):(m=I,I=t),L--,I===t&&(z=t,L===0&&Z(te)),I}function it(){var I,z;for(L++,I=[],z=r.charAt(m),Et.test(z)?m++:(z=t,L===0&&Z(Je));z!==t;)I.push(z),z=r.charAt(m),Et.test(z)?m++:(z=t,L===0&&Z(Je));return L--,z=t,L===0&&Z(tt),I}if(be=f(),a.peg$library)return{peg$result:be,peg$currPos:m,peg$FAILED:t,peg$maxFailExpected:Re,peg$maxFailPos:fe};if(be!==t&&m===r.length)return be;throw be!==t&&m<r.length&&Z(Fe()),ce(Re,fe<r.length?r.charAt(fe):null,fe<r.length?Me(fe,fe+1):Me(fe,fe))}/**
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
 */const la=0xffffffffffffffffn;function ba(r,a){return(r<<a|r>>64n-a)&0xffffffffffffffffn}function Ia(r,a){return r*a&la}function tn(r){return function(){let a=BigInt(r&la),t=BigInt(r>>64n&la);const d=Ia(ba(Ia(a,5n),7n),9n);return t^=a,a=(ba(a,24n)^t^t<<16n)&la,t=ba(t,37n),r=t<<64n|a,d}}const ca=tn(0xa187eb39cdcaed8f31c4b365b102e01en),an=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>ca()))),nn=Array.from({length:8},()=>ca()),on=Array.from({length:16},()=>ca()),ua=ca(),ft="w",Ct="b",rt="p",ya="n",da="b",ta="r",Rt="q",dt="k",ma="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class oa{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(a,t){const{color:d,piece:k,from:f,to:p,flags:D,captured:l,promotion:Q}=t,R=pt(f),U=pt(p);this.color=d,this.piece=k,this.from=R,this.to=U,this.san=a._moveToSan(t,a._moves({legal:!0})),this.lan=R+U,this.before=a.fen(),a._makeMove(t),this.after=a.fen(),a._undoMove(),this.flags="";for(const J in we)we[J]&D&&(this.flags+=Gt[J]);l&&(this.captured=l),Q&&(this.promotion=Q,this.lan+=Q)}isCapture(){return this.flags.indexOf(Gt.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Gt.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Gt.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Gt.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Gt.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Gt.BIG_PAWN)>-1}}const mt=-1,Gt={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},we={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ka={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},rn={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},sn={...ka,...rn},ve={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},fa={b:[16,32,17,15],w:[-16,-32,-17,-15]},Da={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},ln=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],dn=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],cn={p:1,n:2,b:4,r:8,q:16,k:32},pn="pnbrqkPNBRQK",_a=[ya,da,ta,Rt],gn=7,bn=6,un=1,mn=0,ra={[dt]:we.KSIDE_CASTLE,[Rt]:we.QSIDE_CASTLE},qt={w:[{square:ve.a1,flag:we.QSIDE_CASTLE},{square:ve.h1,flag:we.KSIDE_CASTLE}],b:[{square:ve.a8,flag:we.QSIDE_CASTLE},{square:ve.h8,flag:we.KSIDE_CASTLE}]},fn={b:un,w:bn},ha="--";function Kt(r){return r>>4}function aa(r){return r&15}function Pa(r){return"0123456789".indexOf(r)!==-1}function pt(r){const a=aa(r),t=Kt(r);return"abcdefgh".substring(a,a+1)+"87654321".substring(t,t+1)}function Zt(r){return r===ft?Ct:ft}function hn(r){const a=r.split(/\s+/);if(a.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(a[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const d=parseInt(a[4],10);if(isNaN(d)||d<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(a[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(a[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(a[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const k=a[0].split("/");if(k.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let p=0;p<k.length;p++){let D=0,l=!1;for(let Q=0;Q<k[p].length;Q++)if(Pa(k[p][Q])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};D+=parseInt(k[p][Q],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(k[p][Q]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};D+=1,l=!1}if(D!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(a[3][1]=="3"&&a[1]=="w"||a[3][1]=="6"&&a[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const f=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:p,regex:D}of f){if(!D.test(a[0]))return{ok:!1,error:`Invalid FEN: missing ${p} king`};if((a[0].match(D)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${p} kings`}}return Array.from(k[0]+k[7]).some(p=>p.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function xn(r,a){const t=r.from,d=r.to,k=r.piece;let f=0,p=0,D=0;for(let l=0,Q=a.length;l<Q;l++){const R=a[l].from,U=a[l].to,J=a[l].piece;k===J&&t!==R&&d===U&&(f++,Kt(t)===Kt(R)&&p++,aa(t)===aa(R)&&D++)}return f>0?p>0&&D>0?pt(t):D>0?pt(t).charAt(1):pt(t).charAt(0):""}function Bt(r,a,t,d,k,f=void 0,p=we.NORMAL){const D=Kt(d);if(k===rt&&(D===gn||D===mn))for(let l=0;l<_a.length;l++){const Q=_a[l];r.push({color:a,from:t,to:d,piece:k,captured:f,promotion:Q,flags:p|we.PROMOTION})}else r.push({color:a,from:t,to:d,piece:k,captured:f,flags:p})}function Ea(r){let a=r.charAt(0);return a>="a"&&a<="h"?r.match(/[a-h]\d.*[a-h]\d/)?void 0:rt:(a=a.toLowerCase(),a==="o"?dt:a)}function xa(r){return r.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class Ta{_board=new Array(128);_turn=ft;_header={};_kings={w:mt,b:mt};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(a=ma,{skipValidation:t=!1}={}){this.load(a,{skipValidation:t})}clear({preserveHeaders:a=!1}={}){this._board=new Array(128),this._kings={w:mt,b:mt},this._turn=ft,this._castling={w:0,b:0},this._epSquare=mt,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=a?this._header:{...sn},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(a,{skipValidation:t=!1,preserveHeaders:d=!1}={}){let k=a.split(/\s+/);if(k.length>=2&&k.length<6){const D=["-","-","0","1"];a=k.concat(D.slice(-(6-k.length))).join(" ")}if(k=a.split(/\s+/),!t){const{ok:D,error:l}=hn(a);if(!D)throw new Error(l)}const f=k[0];let p=0;this.clear({preserveHeaders:d});for(let D=0;D<f.length;D++){const l=f.charAt(D);if(l==="/")p+=8;else if(Pa(l))p+=parseInt(l,10);else{const Q=l<"a"?ft:Ct;this._put({type:l.toLowerCase(),color:Q},pt(p)),p++}}this._turn=k[1],k[2].indexOf("K")>-1&&(this._castling.w|=we.KSIDE_CASTLE),k[2].indexOf("Q")>-1&&(this._castling.w|=we.QSIDE_CASTLE),k[2].indexOf("k")>-1&&(this._castling.b|=we.KSIDE_CASTLE),k[2].indexOf("q")>-1&&(this._castling.b|=we.QSIDE_CASTLE),this._epSquare=k[3]==="-"?mt:ve[k[3]],this._halfMoves=parseInt(k[4],10),this._moveNumber=parseInt(k[5],10),this._hash=this._computeHash(),this._updateSetup(a),this._incPositionCount()}fen({forceEnpassantSquare:a=!1}={}){let t=0,d="";for(let p=ve.a8;p<=ve.h1;p++){if(this._board[p]){t>0&&(d+=t,t=0);const{color:D,type:l}=this._board[p];d+=D===ft?l.toUpperCase():l.toLowerCase()}else t++;p+1&136&&(t>0&&(d+=t),p!==ve.h1&&(d+="/"),t=0,p+=8)}let k="";this._castling[ft]&we.KSIDE_CASTLE&&(k+="K"),this._castling[ft]&we.QSIDE_CASTLE&&(k+="Q"),this._castling[Ct]&we.KSIDE_CASTLE&&(k+="k"),this._castling[Ct]&we.QSIDE_CASTLE&&(k+="q"),k=k||"-";let f="-";if(this._epSquare!==mt)if(a)f=pt(this._epSquare);else{const p=this._epSquare+(this._turn===ft?16:-16),D=[p+1,p-1];for(const l of D){if(l&136)continue;const Q=this._turn;if(this._board[l]?.color===Q&&this._board[l]?.type===rt){this._makeMove({color:Q,from:l,to:this._epSquare,piece:rt,captured:rt,flags:we.EP_CAPTURE});const R=!this._isKingAttacked(Q);if(this._undoMove(),R){f=pt(this._epSquare);break}}}}return[d,this._turn,k,f,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(a){if(!this._board[a])return 0n;const{color:t,type:d}=this._board[a],k={w:0,b:1}[t],f={p:0,n:1,b:2,r:3,q:4,k:5}[d];return an[k][f][a]}_epKey(){return this._epSquare===mt?0n:nn[this._epSquare&7]}_castlingKey(){const a=this._castling.w>>5|this._castling.b>>3;return on[a]}_computeHash(){let a=0n;for(let t=ve.a8;t<=ve.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(a^=this._pieceKey(t))}return a^=this._epKey(),a^=this._castlingKey(),this._turn==="b"&&(a^=ua),a}_updateSetup(a){this._history.length>0||(a!==ma?(this._header.SetUp="1",this._header.FEN=a):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(ma)}get(a){return this._board[ve[a]]}findPiece(a){const t=[];for(let d=ve.a8;d<=ve.h1;d++){if(d&136){d+=7;continue}!this._board[d]||this._board[d]?.color!==a.color||this._board[d].color===a.color&&this._board[d].type===a.type&&t.push(pt(d))}return t}put({type:a,color:t},d){return this._put({type:a,color:t},d)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(a,t){this._hash^=this._pieceKey(a),this._board[a]=t,this._hash^=this._pieceKey(a)}_put({type:a,color:t},d){if(pn.indexOf(a.toLowerCase())===-1||!(d in ve))return!1;const k=ve[d];if(a==dt&&!(this._kings[t]==mt||this._kings[t]==k))return!1;const f=this._board[k];return f&&f.type===dt&&(this._kings[f.color]=mt),this._set(k,{type:a,color:t}),a===dt&&(this._kings[t]=k),!0}_clear(a){this._hash^=this._pieceKey(a),delete this._board[a]}remove(a){const t=this.get(a);return this._clear(ve[a]),t&&t.type===dt&&(this._kings[t.color]=mt),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const a=this._board[ve.e1]?.type===dt&&this._board[ve.e1]?.color===ft,t=this._board[ve.e8]?.type===dt&&this._board[ve.e8]?.color===Ct;(!a||this._board[ve.a1]?.type!==ta||this._board[ve.a1]?.color!==ft)&&(this._castling.w&=-65),(!a||this._board[ve.h1]?.type!==ta||this._board[ve.h1]?.color!==ft)&&(this._castling.w&=-33),(!t||this._board[ve.a8]?.type!==ta||this._board[ve.a8]?.color!==Ct)&&(this._castling.b&=-65),(!t||this._board[ve.h8]?.type!==ta||this._board[ve.h8]?.color!==Ct)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===mt)return;const a=this._epSquare+(this._turn===ft?-16:16),t=this._epSquare+(this._turn===ft?16:-16),d=[t+1,t-1];if(this._board[a]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==Zt(this._turn)||this._board[t]?.type!==rt){this._hash^=this._epKey(),this._epSquare=mt;return}const k=f=>!(f&136)&&this._board[f]?.color===this._turn&&this._board[f]?.type===rt;d.some(k)||(this._hash^=this._epKey(),this._epSquare=mt)}_attacked(a,t,d){const k=[];for(let f=ve.a8;f<=ve.h1;f++){if(f&136){f+=7;continue}if(this._board[f]===void 0||this._board[f].color!==a)continue;const p=this._board[f],D=f-t;if(D===0)continue;const l=D+119;if(ln[l]&cn[p.type]){if(p.type===rt){if(D>0&&p.color===ft||D<=0&&p.color===Ct)if(d)k.push(pt(f));else return!0;continue}if(p.type==="n"||p.type==="k")if(d){k.push(pt(f));continue}else return!0;const Q=dn[l];let R=f+Q,U=!1;for(;R!==t;){if(this._board[R]!=null){U=!0;break}R+=Q}if(!U)if(d){k.push(pt(f));continue}else return!0}}return d?k:!1}attackers(a,t){return t?this._attacked(t,ve[a],!0):this._attacked(this._turn,ve[a],!0)}_isKingAttacked(a){const t=this._kings[a];return t===-1?!1:this._attacked(Zt(a),t)}hash(){return this._hash.toString(16)}isAttacked(a,t){return this._attacked(t,ve[a])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const a={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let d=0,k=0;for(let f=ve.a8;f<=ve.h1;f++){if(k=(k+1)%2,f&136){f+=7;continue}const p=this._board[f];p&&(a[p.type]=p.type in a?a[p.type]+1:1,p.type===da&&t.push(k),d++)}if(d===2)return!0;if(d===3&&(a[da]===1||a[ya]===1))return!0;if(d===a[da]+2){let f=0;const p=t.length;for(let D=0;D<p;D++)f+=t[D];if(f===0||f===p)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:a=!1,square:t=void 0,piece:d=void 0}={}){const k=this._moves({square:t,piece:d});return a?k.map(f=>new oa(this,f)):k.map(f=>this._moveToSan(f,k))}_moves({legal:a=!0,piece:t=void 0,square:d=void 0}={}){const k=d?d.toLowerCase():void 0,f=t?.toLowerCase(),p=[],D=this._turn,l=Zt(D);let Q=ve.a8,R=ve.h1,U=!1;if(k)if(k in ve)Q=R=ve[k],U=!0;else return[];for(let ae=Q;ae<=R;ae++){if(ae&136){ae+=7;continue}if(!this._board[ae]||this._board[ae].color===l)continue;const{type:oe}=this._board[ae];let qe;if(oe===rt){if(f&&f!==oe)continue;qe=ae+fa[D][0],this._board[qe]||(Bt(p,D,ae,qe,rt),qe=ae+fa[D][1],fn[D]===Kt(ae)&&!this._board[qe]&&Bt(p,D,ae,qe,rt,void 0,we.BIG_PAWN));for(let gt=2;gt<4;gt++)qe=ae+fa[D][gt],!(qe&136)&&(this._board[qe]?.color===l?Bt(p,D,ae,qe,rt,this._board[qe].type,we.CAPTURE):qe===this._epSquare&&Bt(p,D,ae,qe,rt,rt,we.EP_CAPTURE))}else{if(f&&f!==oe)continue;for(let gt=0,kt=Da[oe].length;gt<kt;gt++){const At=Da[oe][gt];for(qe=ae;qe+=At,!(qe&136);){if(!this._board[qe])Bt(p,D,ae,qe,oe);else{if(this._board[qe].color===D)break;Bt(p,D,ae,qe,oe,this._board[qe].type,we.CAPTURE);break}if(oe===ya||oe===dt)break}}}}if((f===void 0||f===dt)&&(!U||R===this._kings[D])){if(this._castling[D]&we.KSIDE_CASTLE){const ae=this._kings[D],oe=ae+2;!this._board[ae+1]&&!this._board[oe]&&!this._attacked(l,this._kings[D])&&!this._attacked(l,ae+1)&&!this._attacked(l,oe)&&Bt(p,D,this._kings[D],oe,dt,void 0,we.KSIDE_CASTLE)}if(this._castling[D]&we.QSIDE_CASTLE){const ae=this._kings[D],oe=ae-2;!this._board[ae-1]&&!this._board[ae-2]&&!this._board[ae-3]&&!this._attacked(l,this._kings[D])&&!this._attacked(l,ae-1)&&!this._attacked(l,oe)&&Bt(p,D,this._kings[D],oe,dt,void 0,we.QSIDE_CASTLE)}}if(!a||this._kings[D]===-1)return p;const J=[];for(let ae=0,oe=p.length;ae<oe;ae++)this._makeMove(p[ae]),this._isKingAttacked(D)||J.push(p[ae]),this._undoMove();return J}move(a,{strict:t=!1}={}){let d=null;if(typeof a=="string")d=this._moveFromSan(a,t);else if(a===null)d=this._moveFromSan(ha,t);else if(typeof a=="object"){const f=this._moves();for(let p=0,D=f.length;p<D;p++)if(a.from===pt(f[p].from)&&a.to===pt(f[p].to)&&(!("promotion"in f[p])||a.promotion===f[p].promotion)){d=f[p];break}}if(!d)throw typeof a=="string"?new Error(`Invalid move: ${a}`):new Error(`Invalid move: ${JSON.stringify(a)}`);if(this.isCheck()&&d.flags&we.NULL_MOVE)throw new Error("Null move not allowed when in check");const k=new oa(this,d);return this._makeMove(d),this._incPositionCount(),k}_push(a){this._history.push({move:a,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(a,t){this._hash^=this._pieceKey(a),this._board[t]=this._board[a],delete this._board[a],this._hash^=this._pieceKey(t)}_makeMove(a){const t=this._turn,d=Zt(t);if(this._push(a),a.flags&we.NULL_MOVE){t===Ct&&this._moveNumber++,this._halfMoves++,this._turn=d,this._epSquare=mt;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),a.captured&&(this._hash^=this._pieceKey(a.to)),this._movePiece(a.from,a.to),a.flags&we.EP_CAPTURE&&(this._turn===Ct?this._clear(a.to-16):this._clear(a.to+16)),a.promotion&&(this._clear(a.to),this._set(a.to,{type:a.promotion,color:t})),this._board[a.to].type===dt){if(this._kings[t]=a.to,a.flags&we.KSIDE_CASTLE){const k=a.to-1,f=a.to+1;this._movePiece(f,k)}else if(a.flags&we.QSIDE_CASTLE){const k=a.to+1,f=a.to-2;this._movePiece(f,k)}this._castling[t]=0}if(this._castling[t]){for(let k=0,f=qt[t].length;k<f;k++)if(a.from===qt[t][k].square&&this._castling[t]&qt[t][k].flag){this._castling[t]^=qt[t][k].flag;break}}if(this._castling[d]){for(let k=0,f=qt[d].length;k<f;k++)if(a.to===qt[d][k].square&&this._castling[d]&qt[d][k].flag){this._castling[d]^=qt[d][k].flag;break}}if(this._hash^=this._castlingKey(),a.flags&we.BIG_PAWN){let k;t===Ct?k=a.to-16:k=a.to+16,!(a.to-1&136)&&this._board[a.to-1]?.type===rt&&this._board[a.to-1]?.color===d||!(a.to+1&136)&&this._board[a.to+1]?.type===rt&&this._board[a.to+1]?.color===d?(this._epSquare=k,this._hash^=this._epKey()):this._epSquare=mt}else this._epSquare=mt;a.piece===rt?this._halfMoves=0:a.flags&(we.CAPTURE|we.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===Ct&&this._moveNumber++,this._turn=d,this._hash^=ua}undo(){const a=this._hash,t=this._undoMove();if(t){const d=new oa(this,t);return this._decPositionCount(a),d}return null}_undoMove(){const a=this._history.pop();if(a===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=a.move;this._kings=a.kings,this._turn=a.turn,this._castling=a.castling,this._epSquare=a.epSquare,this._halfMoves=a.halfMoves,this._moveNumber=a.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ua;const d=this._turn,k=Zt(d);if(t.flags&we.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:d})),t.captured)if(t.flags&we.EP_CAPTURE){let f;d===Ct?f=t.to-16:f=t.to+16,this._set(f,{type:rt,color:k})}else this._set(t.to,{type:t.captured,color:k});if(t.flags&(we.KSIDE_CASTLE|we.QSIDE_CASTLE)){let f,p;t.flags&we.KSIDE_CASTLE?(f=t.to+1,p=t.to-1):(f=t.to-2,p=t.to+1),this._movePiece(p,f)}return t}pgn({newline:a=`
`,maxWidth:t=0}={}){const d=[];let k=!1;for(const J in this._header)this._header[J]&&d.push(`[${J} "${this._header[J]}"]`+a),k=!0;k&&this._history.length&&d.push(a);const f=J=>{const ae=this._comments[this.fen()];if(typeof ae<"u"){const oe=J.length>0?" ":"";J=`${J}${oe}{${ae}}`}return J},p=[];for(;this._history.length>0;)p.push(this._undoMove());const D=[];let l="";for(p.length===0&&D.push(f(""));p.length>0;){l=f(l);const J=p.pop();if(!J)break;if(!this._history.length&&J.color==="b"){const ae=`${this._moveNumber}. ...`;l=l?`${l} ${ae}`:ae}else J.color==="w"&&(l.length&&D.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(J,this._moves({legal:!0})),this._makeMove(J)}if(l.length&&D.push(f(l)),D.push(this._header.Result||"*"),t===0)return d.join("")+D.join(" ");const Q=function(){return d.length>0&&d[d.length-1]===" "?(d.pop(),!0):!1},R=function(J,ae){for(const oe of ae.split(" "))if(oe){if(J+oe.length>t){for(;Q();)J--;d.push(a),J=0}d.push(oe),J+=oe.length,d.push(" "),J++}return Q()&&J--,J};let U=0;for(let J=0;J<D.length;J++){if(U+D[J].length>t&&D[J].includes("{")){U=R(U,D[J]);continue}U+D[J].length>t&&J!==0?(d[d.length-1]===" "&&d.pop(),d.push(a),U=0):J!==0&&(d.push(" "),U++),d.push(D[J]),U+=D[J].length}return d.join("")}header(...a){for(let t=0;t<a.length;t+=2)typeof a[t]=="string"&&typeof a[t+1]=="string"&&(this._header[a[t]]=a[t+1]);return this._header}setHeader(a,t){return this._header[a]=t??ka[a]??null,this.getHeaders()}removeHeader(a){return a in this._header?(this._header[a]=ka[a]||null,!0):!1}getHeaders(){const a={};for(const[t,d]of Object.entries(this._header))d!==null&&(a[t]=d);return a}loadPgn(a,{strict:t=!1,newlineChar:d=`\r?
`}={}){d!==`\r?
`&&(a=a.replace(new RegExp(d,"g"),`
`));const k=en(a);this.reset();const f=k.headers;let p="";for(const Q in f)Q.toLowerCase()==="fen"&&(p=f[Q]),this.header(Q,f[Q]);if(!t)p&&this.load(p,{preserveHeaders:!0});else if(f.SetUp==="1"){if(!("FEN"in f))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(f.FEN,{preserveHeaders:!0})}let D=k.root;for(;D;){if(D.move){const Q=this._moveFromSan(D.move,t);if(Q==null)throw new Error(`Invalid move in PGN: ${D.move}`);this._makeMove(Q),this._incPositionCount()}D.comment!==void 0&&(this._comments[this.fen()]=D.comment),D=D.variations[0]}const l=k.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(a,t){let d="";if(a.flags&we.KSIDE_CASTLE)d="O-O";else if(a.flags&we.QSIDE_CASTLE)d="O-O-O";else{if(a.flags&we.NULL_MOVE)return ha;if(a.piece!==rt){const k=xn(a,t);d+=a.piece.toUpperCase()+k}a.flags&(we.CAPTURE|we.EP_CAPTURE)&&(a.piece===rt&&(d+=pt(a.from)[0]),d+="x"),d+=pt(a.to),a.promotion&&(d+="="+a.promotion.toUpperCase())}return this._makeMove(a),this.isCheck()&&(this.isCheckmate()?d+="#":d+="+"),this._undoMove(),d}_moveFromSan(a,t=!1){let d=xa(a);if(t||(d==="0-0"?d="O-O":d==="0-0-0"&&(d="O-O-O")),d==ha)return{color:this._turn,from:0,to:0,piece:"k",flags:we.NULL_MOVE};let k=Ea(d),f=this._moves({legal:!0,piece:k});for(let J=0,ae=f.length;J<ae;J++)if(d===xa(this._moveToSan(f[J],f)))return f[J];if(t)return null;let p,D,l,Q,R,U=!1;if(D=d.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),D?(p=D[1],l=D[2],Q=D[3],R=D[4],l.length==1&&(U=!0)):(D=d.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),D&&(p=D[1],l=D[2],Q=D[3],R=D[4],l.length==1&&(U=!0))),k=Ea(d),f=this._moves({legal:!0,piece:p||k}),!Q)return null;for(let J=0,ae=f.length;J<ae;J++)if(l){if((!p||p.toLowerCase()==f[J].piece)&&ve[l]==f[J].from&&ve[Q]==f[J].to&&(!R||R.toLowerCase()==f[J].promotion))return f[J];if(U){const oe=pt(f[J].from);if((!p||p.toLowerCase()==f[J].piece)&&ve[Q]==f[J].to&&(l==oe[0]||l==oe[1])&&(!R||R.toLowerCase()==f[J].promotion))return f[J]}}else if(d===xa(this._moveToSan(f[J],f)).replace("x",""))return f[J];return null}ascii(){let a=`   +------------------------+
`;for(let t=ve.a8;t<=ve.h1;t++){if(aa(t)===0&&(a+=" "+"87654321"[Kt(t)]+" |"),this._board[t]){const d=this._board[t].type,f=this._board[t].color===ft?d.toUpperCase():d.toLowerCase();a+=" "+f+" "}else a+=" . ";t+1&136&&(a+=`|
`,t+=8)}return a+=`   +------------------------+
`,a+="     a  b  c  d  e  f  g  h",a}perft(a){const t=this._moves({legal:!1});let d=0;const k=this._turn;for(let f=0,p=t.length;f<p;f++)this._makeMove(t[f]),this._isKingAttacked(k)||(a-1>0?d+=this.perft(a-1):d++),this._undoMove();return d}setTurn(a){return this._turn==a?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const a=[];let t=[];for(let d=ve.a8;d<=ve.h1;d++)this._board[d]==null?t.push(null):t.push({square:pt(d),type:this._board[d].type,color:this._board[d].color}),d+1&136&&(a.push(t),t=[],d+=8);return a}squareColor(a){if(a in ve){const t=ve[a];return(Kt(t)+aa(t))%2===0?"light":"dark"}return null}history({verbose:a=!1}={}){const t=[],d=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const k=t.pop();if(!k)break;a?d.push(new oa(this,k)):d.push(this._moveToSan(k,this._moves())),this._makeMove(k)}return d}_getPositionCount(a){return this._positionCount.get(a)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(a){const t=this._positionCount.get(a)??0;t===1?this._positionCount.delete(a):this._positionCount.set(a,t-1)}_pruneComments(){const a=[],t={},d=k=>{k in this._comments&&(t[k]=this._comments[k])};for(;this._history.length>0;)a.push(this._undoMove());for(d(this.fen());;){const k=a.pop();if(!k)break;this._makeMove(k),d(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(a){this._comments[this.fen()]=a.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const a=this._comments[this.fen()];return delete this._comments[this.fen()],a}getComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>({fen:a,comment:this._comments[a]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>{const t=this._comments[a];return delete this._comments[a],{fen:a,comment:t}})}setCastlingRights(a,t){for(const k of[dt,Rt])t[k]!==void 0&&(t[k]?this._castling[a]|=ra[k]:this._castling[a]&=~ra[k]);this._updateCastlingRights();const d=this.getCastlingRights(a);return(t[dt]===void 0||t[dt]===d[dt])&&(t[Rt]===void 0||t[Rt]===d[Rt])}getCastlingRights(a){return{[dt]:(this._castling[a]&ra[dt])!==0,[Rt]:(this._castling[a]&ra[Rt])!==0}}moveNumber(){return this._moveNumber}}async function Sn(r,a={}){const t=a.currentUser||{},d=a.userRole||t?.role||"employee";let k="chat",f=[],p=null,D=[],l=[],Q=null,R=null,U=!1,J=null,ae=null;r.innerHTML=`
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
  `,vn(),await It(),Ge();const oe=r.querySelector("#tab-nav-chat"),qe=r.querySelector("#tab-nav-lounge"),gt=r.querySelector("#bonding-chat-main-wrap"),kt=r.querySelector("#bonding-lounge-main-wrap");oe?.addEventListener("click",async()=>{k="chat",oe.classList.add("active"),qe.classList.remove("active"),gt.style.display="grid",kt.style.display="none",Ge(),p&&await Ye(p._id)}),qe?.addEventListener("click",async()=>{k="lounge_games",qe.classList.add("active"),oe.classList.remove("active"),gt.style.display="none",kt.style.display="block",await n()}),r.querySelector("#btn-top-new-chat")?.addEventListener("click",q),r.querySelector("#btn-top-new-group")?.addEventListener("click",N),r.querySelector("#btn-top-challenge")?.addEventListener("click",()=>w());const At=r.querySelector("#bonding-search-input");At&&At.addEventListener("input",o=>{const i=o.target.value.toLowerCase().trim();r.querySelectorAll(".bonding-channel-item").forEach(s=>{const b=s.textContent.toLowerCase();s.style.display=b.includes(i)?"flex":"none"})}),Ot(),new MutationObserver((o,i)=>{document.body.contains(r)||(R&&clearInterval(R),ae&&clearInterval(ae),i.disconnect())}).observe(document.body,{childList:!0,subtree:!0});async function It(){try{const[o,i]=await Promise.all([Ve("/bonding/channels").catch(()=>[]),Ve("/bonding/colleagues").catch(()=>[])]);if(f=o,D=i,f.length>0){const e=localStorage.getItem("ci360_bonding_active_channel");e&&f.some(s=>s._id===e)?p=f.find(s=>s._id===e):p||(p=f.find(s=>s.name.includes("Lounge"))||f[0])}bt(),p&&await Ye(p._id)}catch(o){console.error("Failed to load bonding data",o)}}async function Ye(o,i=!1){if(o)try{localStorage.setItem("ci360_bonding_active_channel",o),l=await Ve(`/bonding/channels/${o}/messages`),i?E():ie()}catch(e){console.error("Failed to load messages",e)}}let Dt=0;function Ot(){R&&clearInterval(R),R=setInterval(async()=>{try{if(!document.body.contains(r)){clearInterval(R);return}if(Dt++,Dt%2===0){const o=await Ve("/bonding/channels").catch(()=>null);o&&JSON.stringify(o.map(i=>i._id+i.lastMessage?.sentAt))!==JSON.stringify(f.map(i=>i._id+i.lastMessage?.sentAt))&&(f=o,bt())}k==="chat"&&p?await Ye(p._id,!0):k==="lounge_games"&&!J&&await n(!0)}catch{}},3e3)}function bt(){const o=r.querySelector("#bonding-group-list"),i=r.querySelector("#bonding-direct-list");if(!o||!i)return;const e=f.filter(b=>b.type==="group"),s=f.filter(b=>b.type==="direct");if(e.length===0)o.innerHTML='<div class="bonding-empty-text">No group lounges yet. Click + New Group to start one!</div>';else{const b=t?._id||t?.id,x=d==="superadmin"||t?.role==="superadmin";o.innerHTML=e.map(c=>{const G=p&&p._id===c._id,M=c.createdBy&&c.createdBy.userId&&String(c.createdBy.userId)===String(b)||x;return`
          <div class="bonding-channel-item ${G?"active":""}" data-channel-id="${c._id}">
            <div class="bonding-channel-icon">${c.avatar||"👥"}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${g(c.name)}</div>
              <div class="bonding-channel-preview">${g(c.lastMessage?.content||"No messages yet")}</div>
            </div>
            
            ${M?`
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
        `}).join("")}s.length===0?i.innerHTML='<div class="bonding-empty-text">No direct messages yet. Click + New Chat to start a conversation!</div>':i.innerHTML=s.map(b=>{const x=p&&p._id===b._id,c=b.displayName||b.name||"Colleague",G=c.slice(0,1).toUpperCase();return`
          <div class="bonding-channel-item ${x?"active":""}" data-channel-id="${b._id}">
            <div class="bonding-channel-avatar">${G}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${g(c)}</div>
              <div class="bonding-channel-preview">${g(b.lastMessage?.content||"Say hello...")}</div>
            </div>
            <button class="bonding-channel-del-btn" data-channel-id="${b._id}" title="Delete 1-on-1 Chat">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
              </svg>
            </button>
          </div>
        `}).join(""),Pt()}function Pt(){const o=r.querySelectorAll(".bonding-channel-item");o.forEach(i=>{i.onclick=async e=>{if(e.target.closest(".bonding-channel-del-btn")||e.target.closest(".bonding-channel-leave-btn"))return;const s=i.dataset.channelId,b=f.find(x=>x._id===s);if(b){p=b,o.forEach(c=>c.classList.remove("active")),i.classList.add("active");const x=r.querySelector("#bonding-chat-main-wrap");x&&(x.classList.remove("mobile-view-sidebar"),x.classList.add("mobile-view-chat")),Ge(),await Ye(b._id)}}}),r.querySelectorAll(".bonding-channel-leave-btn").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.channelId,x=f.find(c=>c._id===s)?.name||"this group";if(confirm(`Are you sure you want to leave the group "${x}"?`))try{i.disabled=!0,await Ae(`/bonding/channels/${s}/leave`,{}),$(`You left "${x}"`,"info"),f=f.filter(c=>c._id!==s),p&&p._id===s&&(p=f.find(c=>c.type==="group")||f[0]||null,Ge(),p&&await Ye(p._id)),bt()}catch(c){$(c.message||"Failed to leave group","error"),i.disabled=!1}}}),r.querySelectorAll(".bonding-channel-del-btn").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.channelId,b=f.find(G=>G._id===s),x=b&&b.type==="direct",c=x?"this 1-on-1 chat":`the group "${b?.name||""}"`;if(confirm(`Are you sure you want to delete ${c}? All messages will be permanently removed.`))try{i.disabled=!0,await xt(`/bonding/channels/${s}`),$(x?"1-on-1 chat deleted":"Group deleted","success"),f=f.filter(G=>G._id!==s),p&&p._id===s&&(p=f[0]||null,Ge(),p&&await Ye(p._id)),bt()}catch(G){$(G.message||"Failed to delete conversation","error"),i.disabled=!1}}}),r.querySelector("#btn-create-group")?.addEventListener("click",N),r.querySelector("#btn-new-direct-chat")?.addEventListener("click",q)}function Ge(){const o=r.querySelector("#bonding-chat-panel");if(!o)return;if(!p){o.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">💬</div>
          <h4>Select a Conversation</h4>
          <p>Choose a group lounge or direct message on the left to start chatting with your colleagues.</p>
        </div>
      `;return}const i=g(p.displayName||p.name),e=(p.members||[]).length,s=p.type==="group",b=t?._id||t?.id,x=s?null:(p.members||[]).find(M=>M.userId?.toString()!==b?.toString()),c=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(b),G=d==="superadmin"||t?.role==="superadmin",W=c||G;o.innerHTML=`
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
              ${s?`<span>${e} members</span> · <span>${g(p.description||"Public Lounge")}</span>`:'<span>Direct Chat</span> · <span class="status-online">🟢 Active</span>'}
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
    `,_t(x),Le(x),wt(),v()}function We(){if(!l||l.length===0)return`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">👋</div>
          <h4>No messages yet</h4>
          <p>Be the first to say hello or challenge a colleague to a multiplayer game!</p>
        </div>
      `;const o=t?._id||t?.id;return l.map(i=>{const e=i.sender&&i.sender.userId&&o&&i.sender.userId.toString()===o.toString();if(i.type==="system")return`
          <div class="bonding-msg-system" data-msg-id="${i._id}">
            <span>ℹ️</span> <span>${g(i.content)}</span>
            <button class="bonding-msg-del-btn mini" data-msg-id="${i._id}" title="Delete Message">&times;</button>
          </div>
        `;if(i.type==="challenge"&&i.challengeData){const c=i.challengeData,G=c.gameTitle||"Game Challenge",W=c.gameType||"dotsboxes",M=W==="dotsboxes"?"🎮":W==="scribble"?"🎨":W==="ludo"?"🎲":W==="chess"?"♟️":"❌",_=c.gameState?.invitationId,re=c.targetUserId?.toString(),ye=i.sender?.userId?.toString(),ke=o&&re===o.toString(),ne=o&&ye===o.toString();return`
          <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${i._id}">
            <div class="bonding-msg-avatar" title="${g(i.sender?.name||"Teammate")}">
              ${(i.sender?.name||"U").slice(0,1).toUpperCase()}
            </div>
            <div class="bonding-msg-bubble-wrap">
              <div class="bonding-msg-meta">
                <span class="bonding-msg-time">${C(i.createdAt)}</span>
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
                  <div class="game-bubble-icon">${M}</div>
                  <div class="game-bubble-details">
                    <h4 class="game-bubble-title">${g(G)}</h4>
                    <p class="game-bubble-desc">${g(i.content)}</p>
                  </div>
                </div>

                <div class="game-bubble-status">
                  ${c.status==="pending"?'<span class="badge amber">⏳ Awaiting Response</span>':c.status==="active"||c.status==="accepted"?'<span class="badge green">🟢 Match Active</span>':c.status==="declined"?'<span class="badge red">❌ Challenge Declined</span>':c.status==="cancelled"?'<span class="badge gray">🚫 Challenge Cancelled</span>':`<span class="badge gray">${g(c.status?.toUpperCase()||"COMPLETED")}</span>`}
                </div>

                <div class="game-bubble-actions">
                  ${c.status==="pending"&&ke?`
                      <button class="game-btn-accept btn-respond-invite" data-invite-id="${_}" data-action="accept">
                        ⚔️ Accept Challenge
                      </button>
                      <button class="game-btn-decline btn-respond-invite" data-invite-id="${_}" data-action="decline">
                        Decline
                      </button>
                    `:c.status==="pending"&&ne?`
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

              ${Ie(i)}
            </div>
          </div>
        `}const s=g(i.sender?.name||"Teammate"),b=C(i.createdAt),x=Ie(i);return`
        <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${i._id}">
          <div class="bonding-msg-avatar" title="${s}">${s.slice(0,1).toUpperCase()}</div>
          <div class="bonding-msg-bubble-wrap">
            <div class="bonding-msg-meta">
              <span class="bonding-msg-time">${b}</span>
              <button class="bonding-msg-del-btn" data-msg-id="${i._id}" title="Delete Message">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
            <div class="bonding-msg-bubble">
              ${g(i.content).replace(/\n/g,"<br/>")}
            </div>
            ${x}
          </div>
        </div>
      `}).join("")}function Ie(o){const i=o.reactions||[];return!i||i.length===0?"":`
      <div class="bonding-reactions-row">
        ${i.map(s=>{const b=t?._id||t?.id;return`
        <button class="bonding-rxn-tag ${(s.users||[]).some(c=>c.toString()===b?.toString())?"active":""}" data-msg-id="${o._id}" data-emoji="${s.emoji}">
          <span>${s.emoji}</span> <span>${s.users?s.users.length:1}</span>
        </button>
      `}).join("")}
      </div>
    `}function _t(o){const i=r.querySelector("#btn-mobile-back-channels");i&&(i.onclick=W=>{W.stopPropagation();const M=r.querySelector("#bonding-chat-main-wrap");M&&(M.classList.remove("mobile-view-chat"),M.classList.add("mobile-view-sidebar"))});const e=r.querySelector("#btn-chat-challenge");e&&(e.onclick=()=>{o?w(null,o.userId||o._id):w()});const s=r.querySelector("#btn-manage-members");s&&(s.onclick=j);const b=r.querySelector("#btn-delete-group");b&&(b.onclick=y);const x=r.querySelector("#btn-leave-group");x&&(x.onclick=O);const c=r.querySelector("#btn-delete-direct");c&&(c.onclick=async()=>{if(p&&confirm("Are you sure you want to delete this 1-on-1 chat? All messages will be permanently removed."))try{c.disabled=!0,await xt(`/bonding/channels/${p._id}`),$("1-on-1 chat deleted successfully","success");const W=p._id;f=f.filter(M=>M._id!==W),p=f[0]||null,bt(),Ge(),p&&await Ye(p._id)}catch(W){$(W.message||"Could not delete 1-on-1 chat","error"),c.disabled=!1}});const G=r.querySelector("#btn-clear-chat");G&&(G.onclick=async()=>{if(p&&confirm("Are you sure you want to clear all messages in this conversation?"))try{G.disabled=!0,await xt(`/bonding/channels/${p._id}/messages`),$("Chat messages cleared","success"),l=[],ie()}catch(W){$(W.message||"Could not clear chat messages","error")}finally{G.disabled=!1}})}function Le(o){const i=r.querySelector("#bonding-message-input"),e=r.querySelector("#btn-send-message"),s=r.querySelector("#btn-quick-emoji"),b=r.querySelector("#btn-input-challenge");i&&i.addEventListener("keydown",x=>{x.key==="Enter"&&!x.shiftKey&&(x.preventDefault(),St())}),e&&(e.onclick=St),b&&(b.onclick=()=>{o?w(null,o.userId||o._id):w()}),s&&(s.onclick=x=>{x.stopPropagation(),i&&u(s,c=>{const G=i.selectionStart??i.value.length,W=i.selectionEnd??i.value.length,M=i.value;i.value=M.substring(0,G)+c+M.substring(W),i.focus();const _=G+c.length;try{i.setSelectionRange(_,_)}catch{}})})}function wt(){r.querySelectorAll(".btn-respond-invite").forEach(s=>{s.onclick=async()=>{const b=s.dataset.inviteId,x=s.dataset.action;await S(b,x)}}),r.querySelectorAll(".btn-launch-match-from-card").forEach(s=>{s.onclick=async()=>{const b=s.dataset.matchId,x=s.dataset.inviteId;if(b){A(b);return}try{s.disabled=!0;const c=await Ve("/bonding/invitations"),W=(c.incoming||[]).concat(c.sent||[]).find(re=>re._id===x||re.matchId&&re.matchId.toString()===x);if(W&&W.matchId){A(W.matchId);return}const _=(await Ve("/bonding/matches").catch(()=>[])||[]).find(re=>re.invitationId===x||re._id===x);if(_){A(_._id);return}$("Match has not started yet or has finished","warning")}catch(c){$(c.message||"Could not load match","error")}finally{s.disabled=!1}}}),r.querySelectorAll(".bonding-msg-del-btn").forEach(s=>{s.onclick=async b=>{b.stopPropagation();const x=s.dataset.msgId;if(confirm("Are you sure you want to delete this message?"))try{s.disabled=!0,await xt(`/bonding/messages/${x}`),l=l.filter(c=>c._id!==x),E(),$("Message deleted","success")}catch(c){$(c.message||"Failed to delete message","error"),s.disabled=!1}}}),r.querySelectorAll(".bonding-rxn-tag").forEach(s=>{s.onclick=async()=>{const b=s.dataset.msgId,x=s.dataset.emoji;await Et(b,x)}}),r.querySelectorAll(".bonding-add-rxn-btn").forEach(s=>{s.onclick=b=>{const x=s.dataset.msgId;B(b.currentTarget,async c=>{await Et(x,c)})}})}async function St(){const o=r.querySelector("#bonding-message-input");if(!o||!p||U)return;const i=o.value.trim();if(i)try{U=!0,o.value="";const e=await Ae(`/bonding/channels/${p._id}/messages`,{content:i,type:"text"});l.push(e),ie(),v()}catch(e){$(e.message||"Failed to send message","error")}finally{U=!1,o.focus()}}async function Et(o,i){try{const e=await Ae(`/bonding/messages/${o}/react`,{emoji:i}),s=l.find(b=>b._id===o);s&&(s.reactions=e,E())}catch(e){$(e.message||"Failed to react","error")}}function v(){const o=r.querySelector("#bonding-messages-feed");o&&(o.scrollTop=o.scrollHeight)}function E(){const o=r.querySelector("#bonding-messages-feed");if(!o)return;const i=o.scrollHeight-o.scrollTop<=o.clientHeight+80;o.innerHTML=We(),wt(),i&&v()}function ie(){const o=r.querySelector("#bonding-messages-feed");o&&(o.innerHTML=We(),wt())}async function n(o=!1){const i=r.querySelector("#bonding-lounge-main-wrap");if(i){o||(i.innerHTML='<div class="bonding-loading-text" style="padding:40px;text-align:center">Loading Games Arena & Live Matches...</div>');try{const e=await Ve("/bonding/games/overview");Q=e;const s=e.myStats||{},b=e.availableGames||[],x=e.incomingChallenges||[],c=e.sentChallenges||[],G=e.activeMatches||[],W=e.recentMatches||[],M=t?._id||t?.id;i.innerHTML=`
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
              ${b.map(_=>`
                <div class="lounge-game-card" data-game-id="${_.id}">
                  <div class="game-card-icon">${_.icon}</div>
                  <div class="game-card-content">
                    <h4 class="game-card-title">${g(_.name)}</h4>
                    <p class="game-card-desc">${g(_.desc)}</p>
                    <div class="game-card-meta">
                      <span class="meta-pill">⏱️ ${_.duration}</span>
                      ${_.id==="ludo"||_.id==="dotsboxes"||_.id==="scribble"?`<span class="meta-pill">👥 Up to 4 Players</span><span class="meta-pill">${_.id==="dotsboxes"?"🎮 16 Boxes Grid":_.id==="scribble"?"🎨 Draw & Guess":"🎯 4 Pawns / Base"}</span>`:'<span class="meta-pill">👥 2 Players</span>'}
                    </div>
                  </div>
                  <button class="lounge-card-challenge-btn btn-challenge-game" data-game-id="${_.id}" data-game-title="${g(_.name)}">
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
                <span class="badge blue">${x.length+c.length} Total</span>
              </div>

              <!-- Incoming -->
              <h5 class="sub-box-title">Incoming Challenges (${x.length})</h5>
              ${x.length===0?'<div class="box-empty-text">No incoming challenges waiting. Start one with a teammate!</div>':`
                  <div class="lounge-invites-list">
                    ${x.map(_=>`
                      <div class="lounge-invite-item incoming">
                        <div class="invite-left">
                          <div class="invite-avatar">${(_.sender.name||"U").slice(0,1).toUpperCase()}</div>
                          <div class="invite-info">
                            <span class="invite-title">${g(_.gameTitle)}</span>
                            <span class="invite-sender">from <strong>${g(_.sender.name)}</strong> (${g(_.sender.role)})</span>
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
                            <span class="invite-title">${g(_.gameTitle)}</span>
                            <span class="invite-sender">sent to <strong>${g(_.recipient.name)}</strong></span>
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
                    ${G.map(_=>{const ye=(_.players||_.gameState?.players||[_.player1,_.player2].filter(Boolean)).filter(T=>T.userId&&T.userId.toString()!==M?.toString()),ke=_.player1?.userId?.toString()===M?.toString()?_.player2:_.player1,ne=ye.length>0?ye.map(T=>g(T.name)).join(", "):ke?.name?g(ke.name):"Colleagues",le=M&&_.currentTurnUserId&&_.currentTurnUserId.toString()===M.toString();return`
                        <div class="lounge-active-match-card ${le?"turn-active":""}">
                          <div class="active-match-left">
                            <span class="match-game-icon">${_.gameType==="dotsboxes"?"🎮":_.gameType==="scribble"?"🎨":_.gameType==="ludo"?"🎲":_.gameType==="chess"?"♟️":"❌"}</span>
                            <div>
                              <div class="match-game-title">${g(_.gameTitle)}</div>
                              <div class="match-opp-text">Opponent(s): <strong>${ne}</strong></div>
                            </div>
                          </div>

                          <div class="active-match-right">
                            <span class="match-turn-tag ${le?"my-turn":"wait"}">
                              ${le?"⚡ Your Turn!":"⏳ Opponent Turn"}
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
                  ${W.map(_=>{const ye=M&&_.player1.userId.toString()===M.toString()?_.player2:_.player1,ke=M&&_.winnerId&&_.winnerId.toString()===M.toString(),ne=_.status==="draw";return`
                      <div class="recent-match-card">
                        <div class="recent-card-head">
                          <span class="recent-game-title">${g(_.gameTitle)}</span>
                          <span class="recent-date">${C(_.completedAt||_.updatedAt)}</span>
                          <button class="btn-delete-match mini" data-match-id="${_._id}" title="Delete Match Record">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                              <polyline points="3 6 5 6 21 6"></polyline>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                          </button>
                        </div>
                        <div class="recent-card-body">
                          <div>Opponent: <strong>${g(ye.name)}</strong></div>
                          <div class="recent-outcome ${ke?"win":ne?"draw":"loss"}">
                            ${ke?"🏆 VICTORY":ne?"🤝 DRAW":"DEFEAT"}
                            <span style="font-size:11px;font-weight:normal;color:var(--text-3)">(${g(_.winningReason||_.status)})</span>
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
      `,h()}catch(e){i.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">⚠️</div>
          <h4>Failed to load Games Arena</h4>
          <p>${g(e.message)}</p>
        </div>
      `}}}function h(){r.querySelectorAll(".btn-challenge-game").forEach(i=>{i.onclick=()=>{const e=i.dataset.gameId;w(e)}}),r.querySelectorAll(".btn-respond-invite").forEach(i=>{i.onclick=async()=>{const e=i.dataset.inviteId,s=i.dataset.action;await S(e,s),await n()}}),r.querySelectorAll(".btn-resume-match").forEach(i=>{i.onclick=()=>{const e=i.dataset.matchId;A(e)}}),r.querySelectorAll(".btn-recent-rematch").forEach(i=>{i.onclick=async()=>{const e=i.dataset.matchId;try{i.disabled=!0;const s=await Ae(`/bonding/matches/${e}/action`,{action:"rematch"});s.match&&($("Rematch created! Opening arena ⚔️","success"),A(s.match._id))}catch(s){$(s.message||"Could not start rematch","error")}finally{i.disabled=!1}}}),r.querySelectorAll(".btn-delete-match").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.matchId;if(confirm("Are you sure you want to delete this match record?"))try{i.disabled=!0,await xt(`/bonding/matches/${s}`),$("Match deleted successfully","success"),await n()}catch(b){$(b.message||"Failed to delete match","error")}finally{i.disabled=!1}}});const o=r.querySelector("#btn-clear-matches");o&&(o.onclick=async()=>{if(confirm("Are you sure you want to delete all completed matches in history?"))try{o.disabled=!0,await xt("/bonding/matches?filter=completed"),$("Completed matches history cleared","success"),await n()}catch(i){$(i.message||"Failed to clear matches","error")}finally{o.disabled=!1}})}function w(o=null,i=null){const e=r.querySelector("#bonding-modals-root"),s=t?._id||t?.id,b=new Set(["employee","admin","superadmin"]),x=D.filter(ke=>!ke.isSelf&&ke._id.toString()!==s?.toString()&&b.has(ke.role));let c=o||"dotsboxes",G=i?i.toString():null,W=2,M=G?[G]:[],_="none";function re(){const ke=x.find(te=>te._id.toString()===G),ne=c==="dotsboxes"||c==="ludo"||c==="scribble",le=W-1,T=M.length===le;e.innerHTML=`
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
                  ${ne?`Step ${ne?3:2} — Select Colleagues to Play With (${M.length}/${le} Selected) *`:"Step 2 — Select Employee to Challenge *"}
                </div>
                <div class="emp-search-wrap">
                  <input type="text" id="flow-emp-search" placeholder="🔍 Search employee by name or role..." class="bonding-input" />
                </div>

                <div class="eligible-emp-list" id="eligible-emp-list-wrap">
                  ${x.map(te=>{const De=ne?M.includes(te._id.toString()):G===te._id.toString();return`
                      <div class="eligible-emp-item ${De?"selected":""}" data-user-id="${te._id}">
                        <div class="emp-item-avatar">${te.name.slice(0,1).toUpperCase()}</div>
                        <div class="emp-item-info">
                          <span class="emp-item-name">${g(te.name)}</span>
                          <span class="emp-item-role">${g(te.role==="superadmin"?"Superadmin":te.role==="admin"?"Admin":"Employee")} · ${g(te.email||"")}</span>
                        </div>
                        <button class="btn-select-opponent ${De?"active":""}">
                          ${De?"Selected ✓":"Select"}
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
                  ${ne?`
                    <div><strong>Opponents:</strong> ${M.length>0?M.map(te=>{const De=x.find($e=>$e._id.toString()===te);return De?`<strong>${g(De.name)}</strong>`:"Colleague"}).join(", "):'<span style="color:#ef4444">⚠️ Please select '+le+" colleague(s)</span>"}</div>
                  `:`
                    <div><strong>Opponent:</strong> ${ke?`<strong>${g(ke.name)}</strong> (${g(ke.role)})`:'<span style="color:#ef4444">⚠️ No employee selected yet</span>'}</div>
                  `}
                </div>
              </div>
            </div>

            <div class="bonding-modal-footer">
              <button class="bonding-btn-secondary" id="btn-cancel-challenge-flow">Cancel</button>
              <button class="bonding-btn-primary" id="btn-submit-challenge-flow" ${(ne?!T:!G)?"disabled":""}>
                ${c==="dotsboxes"?`Start ${W}P Dots & Boxes 🎮`:c==="scribble"?`Start ${W}P Scribble 🎨`:c==="ludo"?`Start ${W}P Ludo Match 🎲`:"Send Challenge 🚀"}
              </button>
            </div>
          </div>
        </div>
      `,ye()}function ye(){e.querySelector(".bonding-modal-close").onclick=()=>{e.innerHTML=""},e.querySelector("#btn-cancel-challenge-flow").onclick=()=>{e.innerHTML=""},e.querySelectorAll(".game-pill-btn").forEach(le=>{le.onclick=()=>{c=le.dataset.game,re()}}),e.querySelectorAll(".ludo-mode-btn").forEach(le=>{le.onclick=()=>{W=Number(le.dataset.count),M=M.slice(0,W-1),re()}});const ke=e.querySelector("#flow-emp-search");ke&&(ke.oninput=le=>{const T=le.target.value.toLowerCase().trim();e.querySelectorAll(".eligible-emp-item").forEach(te=>{const De=te.textContent.toLowerCase();te.style.display=De.includes(T)?"flex":"none"})}),e.querySelectorAll(".eligible-emp-item").forEach(le=>{le.onclick=()=>{const T=le.dataset.userId;if(c==="dotsboxes"||c==="ludo"||c==="scribble"){const De=W-1;M.includes(T)?M=M.filter($e=>$e!==T):M.length<De?M.push(T):M[De-1]=T}else G=T;re()}});const ne=e.querySelector("#btn-submit-challenge-flow");ne&&(ne.onclick=async()=>{if(c==="scribble"){const le=W-1;if(M.length<le){$(`Please select ${le} colleague(s) to play Scribble with`,"warning");return}try{ne.disabled=!0,ne.textContent="Launching Scribble...";const T=await Ae("/bonding/matches/instant-scribble",{playerCount:W,targetUserIds:M});e.innerHTML="",T&&T.match&&openMatchModal(T.match._id);return}catch(T){$(T.message||"Failed to launch Scribble","error"),ne.disabled=!1,ne.textContent=`Start ${W}P Scribble 🎨`;return}}if(c==="dotsboxes"){const le=W-1;if(M.length<le){$(`Please select ${le} colleague(s) to play with`,"warning");return}try{ne.disabled=!0,ne.textContent="Launching Dots & Boxes...";const T=await Ae("/bonding/matches/instant-dotsboxes",{playerCount:W,targetUserIds:M});e.innerHTML="",$(`Dots & Boxes match started (${W} Players)! 🎮`,"success"),T&&T._id&&A(T._id)}catch(T){$(T.message||"Failed to start Dots & Boxes match","error"),ne.disabled=!1,ne.textContent=`Start ${W}P Dots & Boxes 🎮`}return}if(c==="ludo"){const le=W-1;if(M.length<le){$(`Please select ${le} colleague(s) to play with`,"warning");return}try{ne.disabled=!0,ne.textContent="Launching Match...";const T=await Ae("/bonding/matches/instant-ludo",{playerCount:W,targetUserIds:M});e.innerHTML="",$(`Ludo match started (${W} Players)! 🎲`,"success"),T&&T._id&&A(T._id)}catch(T){$(T.message||"Failed to start Ludo match","error"),ne.disabled=!1,ne.textContent=`Start ${W}P Ludo Match 🎲`}return}if(!G){$("Please select an employee to challenge","warning");return}try{ne.disabled=!0,ne.textContent="Sending Challenge...",await Ae("/bonding/invitations",{gameType:c,targetUserId:G,matchSettings:{timerMode:_},channelId:null}),$("Game challenge delivered to personal chat! Awaiting acceptance ⚔️","success"),e.innerHTML="",await loadChannels();const le=f.find(T=>T.type==="direct"&&T.members?.some(te=>(te.userId||te._id)?.toString()===G));le?selectChannel(le):p&&await Ye(p._id),k==="lounge_games"&&await n()}catch(le){$(le.message||"Could not send challenge","error"),ne.disabled=!1,ne.textContent="Send Challenge 🚀"}})}re()}async function S(o,i){if(!(!o||!i))try{const e=await sa(`/bonding/invitations/${o}/respond`,{action:i});i==="accept"?($("Challenge accepted! Entering match arena ⚔️","success"),e.match&&A(e.match._id)):i==="decline"?($("Challenge declined","info"),r.querySelectorAll(`[data-invite-id="${o}"]`).forEach(s=>{const b=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");b&&b.remove()})):i==="cancel"&&($("Challenge cancelled","info"),r.querySelectorAll(`[data-invite-id="${o}"]`).forEach(s=>{const b=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");b&&b.remove()})),p&&await Ye(p._id),k==="lounge_games"&&await n()}catch(e){$(e.message||"Action failed","error")}}async function A(o){if(!o)return;J=o,ae&&clearInterval(ae);const i=r.querySelector("#bonding-modals-root");let e=null,s=null,b=[],x="",c=null,G=!1,W=!1,M=0;function _(X){return X?JSON.stringify({status:X.status,turn:X.currentTurnUserId?.toString(),turnColor:X.turn,movesCount:X.moves?.length,dice:X.gameState?.dice,rolled:X.gameState?.rolled,lastRoll:X.gameState?.lastRoll,lastRollColor:X.gameState?.lastRollColor,lastRollBy:X.gameState?.lastRollBy,lastActionText:X.gameState?.lastActionText,tokens:X.gameState?.tokens,board:X.gameState?.board,grid:X.gameState?.grid,fen:X.gameState?.fen,hLines:X.gameState?.hLines,vLines:X.gameState?.vLines,boxes:X.gameState?.boxes,scores:X.gameState?.scores,phase:X.gameState?.phase,turnNumber:X.gameState?.turnNumber,strokesCount:X.gameState?.strokes?.length,guessesCount:X.gameState?.guesses?.length,guessedCount:X.gameState?.guessedUserIds?.length,hintCount:X.gameState?.hintCount,maskedWord:X.gameState?.maskedWord,draw:X.drawOfferedBy?.toString(),rematchOfferedBy:X.rematchOfferedBy?.toString(),rematchDeclined:!!X.rematchDeclined}):""}async function re(){try{return e=await Ve(`/bonding/matches/${o}`),e}catch(X){return $(X.message||"Could not load match","error"),$e(),null}}if(e=await re(),!e)return;x=_(e);let ye=!1,ke="#111827",ne=4,le=null,T=!1,te=!0,De=!1;function $e(){ae&&clearInterval(ae),le&&clearInterval(le),c&&clearTimeout(c),G=!1,J=null,i.innerHTML="",k==="lounge_games"&&n(!0),p&&Ye(p._id,!0)}function Se(X){const Y=X.gameState||{},Oe=Y.players||X.players||[],xe=(t?._id||t?.id||"").toString(),_e=String(Y.drawerUserId||"")===xe,F=Y.scores||{},V=Array.isArray(Y.guessedUserIds)?Y.guessedUserIds:[],m=V.includes(xe),me=i.querySelector("#scribble-canvas");me&&typeof me._drawStrokes=="function"&&me._drawStrokes(Y.strokes||[]);const fe=i.querySelector(".scribble-word-pill");fe&&(fe.innerHTML=_e?Y.secretWord?`Draw: <strong style="color:#60a5fa;letter-spacing:1px;">${g(Y.secretWord.toUpperCase())}</strong>${Y.wordHint?` <span class="scribble-cat-tag">💡 ${g(Y.wordHint)}</span>`:""}`:"Choose a word":m&&Y.secretWord?`Guessed: <strong style="color:#10b981;letter-spacing:1px;">${g(Y.secretWord.toUpperCase())}</strong>`:Y.maskedWord?`<span style="letter-spacing:4px;font-weight:800;font-family:monospace;font-size:16px;">${g(Y.maskedWord)}</span> <small style="opacity:0.75;">(${Y.wordLength||0})</small>${Y.wordHint?` <span class="scribble-cat-tag">💡 ${g(Y.wordHint)}</span>`:""}`:"Waiting for drawer...");const Re=i.querySelector(".scribble-players-strip");Re&&(Re.innerHTML=Oe.map(Fe=>{const K=String(Fe.userId||""),Pe=K===String(Y.drawerUserId||""),Me=V.includes(K),Z=Number(F[K]||0);return`
            <div class="scribble-player-chip ${Pe?"is-drawing":""} ${Me?"is-guessed":""}">
              <span class="scribble-p-name">${Pe?"✏️ ":Me?"✅ ":""}${g(Fe.name)}</span>
              <span class="scribble-p-score">${Z} pts</span>
            </div>
          `}).join(""));const L=i.querySelector("#scribble-chat-feed");if(L){const Fe=Y.guesses||[];L.innerHTML=Fe.length===0?'<div class="scribble-chat-empty">Type your guess below when drawing starts!</div>':Fe.map(K=>`
            <div class="scribble-guess-msg ${K.isCorrect?"is-correct":""}">
              <strong>${g(K.name)}:</strong> ${g(K.text)}
            </div>
          `).join(""),L.scrollTop=L.scrollHeight}const be=i.querySelector("#scribble-guess-input"),Ce=i.querySelector('#scribble-guess-form button[type="submit"]');be&&m&&!_e&&(be.disabled=!0,be.placeholder="You guessed it! ✅",Ce&&(Ce.disabled=!0));const ze=i.querySelector(".scribble-status-note");ze&&Y.lastActionText&&(ze.textContent=Y.lastActionText)}ae=setInterval(async()=>{if(!J||J!==o){clearInterval(ae);return}if(!(W&&Date.now()-M<2500)&&!ye)try{const X=await Ve(`/bonding/matches/${o}`);if(!X)return;const Y=_(X);if(Y!==x){const Oe=e?.gameState?.phase,xe=e?.gameState?.turnNumber,_e=e?.status;if(x=Y,e=X,X.rematchDeclined){$("Rematch was declined","info"),$e();return}X.gameType==="scribble"&&!De&&i.querySelector("#scribble-canvas")&&X.status==="active"&&_e==="active"&&X.gameState?.phase===Oe&&X.gameState?.turnNumber===xe?Se(X):de()}}catch{}},800);function de(){if(!e)return;const X=t?._id||t?.id,Y=X&&e.player1?.userId?.toString()===X.toString(),Oe=Y?e.player1:e.player2||e.player1,xe=Y&&e.player2||e.player1,_e=X&&e.currentTurnUserId&&e.currentTurnUserId.toString()===X.toString(),F=e.status!=="active",V=i.querySelector("#scribble-guess-input"),m=V?V.value:"",me=V&&document.activeElement===V;let fe=[];e.gameState?.players&&Array.isArray(e.gameState.players)&&e.gameState.players.length>0?fe=e.gameState.players:fe=[e.player1,e.player2].filter(Boolean);const Re=[{emoji:"🐻",name:"Gentle Bear"},{emoji:"🦌",name:"Clever Deer"},{emoji:"🦊",name:"Swift Fox"},{emoji:"🦁",name:"Mighty Lion"}];if(De){i.innerHTML=`
          <div class="arena-minimized-dock">
            <button type="button" class="arena-restore-pill" id="btn-restore-arena" title="Click to restore game">
              <span class="arena-min-pulse"></span>
              <span>${e.gameType==="scribble"?"🎨":e.gameType==="dotsboxes"?"🎮":e.gameType==="ludo"?"🎲":"❌"}</span>
              <strong>${g(e.gameTitle)}</strong>
              <span class="arena-min-sub">Click to Resume</span>
            </button>
            <button type="button" class="arena-min-close" id="btn-close-arena" title="Exit Match">&times;</button>
          </div>
        `;const L=i.querySelector("#btn-restore-arena");L&&(L.onclick=()=>{De=!1,de()});const be=i.querySelector("#btn-close-arena");be&&(be.onclick=$e);return}if(i.innerHTML=`
        <div class="bonding-modal-backdrop ${te?"is-fullscreen-backdrop":""}">
          <div class="bonding-modal-card game-arena-modal arena-split-layout ${te?"is-fullscreen":""}">
            <!-- Top-Right Window Controls: Minimize, Fullscreen Toggle, Close -->
            <div class="arena-window-controls">
              <button type="button" class="arena-win-btn" id="btn-minimize-arena" title="Minimize Game">—</button>
              <button type="button" class="arena-win-btn" id="btn-toggle-fullscreen-arena" title="${te?"Windowed Mode":"Full Screen"}">${te?"🗗":"⛶"}</button>
              <button type="button" class="arena-win-btn is-close" id="btn-close-arena" title="Exit Match">&times;</button>
            </div>

            <!-- Left Sidebar Panel with Players & Controls -->
            <aside class="arena-sidebar-panel">
              <div class="arena-sidebar-players">
                ${fe.map((L,be)=>{const Ce=Re[be]||{emoji:"🎮",name:"Challenger"},ze=L.userId&&X&&L.userId.toString()===X.toString();let Fe=!1,K="✕";if(e.gameType==="tictactoe"){const ce=L.assignedRole||(be===0?"X":"O");Fe=(e.turn===ce||e.currentTurnUserId&&L.userId&&e.currentTurnUserId.toString()===L.userId.toString())&&!F,K=ce==="O"?"◯":"✕"}else if(e.gameType==="dotsboxes"){const ce=e.turn||e.gameState?.turnColor;Fe=(L.color&&L.color===ce||e.gameState?.turnIndex!==void 0&&e.gameState.turnIndex===be||e.currentTurnUserId&&L.userId&&e.currentTurnUserId.toString()===L.userId.toString())&&!F,K="⏹"}else if(e.gameType==="ludo"){const ce=e.turn||e.gameState?.turnColor;Fe=(L.color&&L.color===ce||e.currentTurnUserId&&L.userId&&e.currentTurnUserId.toString()===L.userId.toString())&&!F,K="🎲"}else{const ce=L.assignedRole||(be===0?"white":"black");Fe=(e.turn===ce||e.currentTurnUserId&&L.userId&&e.currentTurnUserId.toString()===L.userId.toString())&&!F,K="♟"}let Pe="";e.gameType==="dotsboxes"&&e.gameState?.scores?Pe=` · ${e.gameState.scores[L.color]||0} pts`:e.gameType==="ludo"&&e.gameState?.tokens&&(Pe=` · ${(e.gameState.tokens[L.color]||[]).filter(Ne=>Ne.step>=57).length}/4 Home`);const Me=L.name?L.name:Ce.name,Z=ze?"You":"Opponent";return`
                    <div class="game-sidebar-player-row ${Fe?"active-turn":""}">
                      <div class="turn-indicator-slot">
                        ${Fe?`
                          <div class="turn-pointer-pill">
                            <span class="pill-sym">${K}</span>
                            <span class="pill-txt">Turn</span>
                          </div>
                        `:""}
                      </div>
                      <div class="game-player-avatar-circle p-color-${be}">
                        <span class="avatar-emoji">${Ce.emoji}</span>
                      </div>
                      <div class="game-player-meta">
                        <div class="game-player-name" title="${g(Me)}">${g(Me)}</div>
                        <div class="game-player-role">${Z}${Pe}</div>
                      </div>
                    </div>
                  `}).join("")}
              </div>

              <!-- Sidebar Bottom Footer -->
              <div class="arena-sidebar-footer">
                <div class="game-code-display">Game code: <strong>${(e._id||"7370").slice(-4).toUpperCase()}</strong></div>
                <div class="arena-sidebar-divider"></div>
                <div class="arena-sidebar-actions">
                  ${F?`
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
              ${e.drawOfferedBy&&e.drawOfferedBy.toString()!==X?.toString()&&!F?`
                <div class="arena-draw-offer-banner">
                  <span>🤝 ${g(xe?.name||"Opponent")} has offered a draw. Accept?</span>
                  <div style="display:flex;gap:8px;">
                    <button class="btn-accept-draw" id="btn-confirm-accept-draw">Accept Draw</button>
                    <button class="btn-decline-draw" id="btn-confirm-decline-draw">Decline</button>
                  </div>
                </div>
              `:""}

              <!-- Main Playing Board -->
              <div class="arena-board-wrap">
                ${e.gameType==="dotsboxes"?tt(Y):""}
                ${e.gameType==="scribble"?Tt():""}
                ${e.gameType==="chess"?Je(Y):""}
                ${e.gameType==="tictactoe"?at():""}
                ${e.gameType==="ludo"?zt(Y):""}
              </div>

              <!-- Match Result Banner (When finished) -->
              ${F?`
                <div class="arena-game-over-banner">
                  <div class="game-over-icon">${e.winnerId&&e.winnerId.toString()===X?.toString()?"🏆":e.status==="draw"?"🤝":"🎖️"}</div>
                  <div class="game-over-text">
                    <h4>${e.winnerId&&e.winnerId.toString()===X?.toString()?"VICTORY!":e.status==="draw"?"STALEMATE / DRAW":`${g(e.winnerName)} Wins!`}</h4>
                    <p>Reason: ${g(e.winningReason||"Match concluded")}</p>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    ${e.rematchOfferedBy&&e.rematchOfferedBy.toString()===X?.toString()?`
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
      `,ut(_e,Y,Oe),e.gameType==="scribble"){const L=i.querySelector("#scribble-guess-input");if(L&&m&&(L.value=m),L&&me){L.focus();const be=L.value.length;typeof L.setSelectionRange=="function"&&L.setSelectionRange(be,be)}}}function tt(X,Y,Oe){const xe=e.gameState||{},_e=xe.rows||4,F=xe.cols||4,V=xe.players||[{...e.player1,color:"red",assignedRole:"red"},{...e.player2,color:"blue",assignedRole:"blue"}],m=xe.activeColors||["red","blue"],me=e.turn||xe.turnColor||"red",fe=t?._id||t?.id,L=(V.find(Te=>Te.userId&&Te.userId.toString()===fe?.toString())||V[0])?.color||(X?"red":"blue"),be=L===me&&e.status==="active",Ce=xe.scores||{red:0,blue:0,green:0,amber:0},ze=xe.hLines||Array(_e+1).fill(null).map(()=>Array(F).fill(null)),Fe=xe.vLines||Array(_e).fill(null).map(()=>Array(F+1).fill(null)),K=xe.boxes||Array(_e).fill(null).map(()=>Array(F).fill(null)),Pe={red:{name:"Red",hex:"#ef4444",light:"rgba(239,68,68,0.18)",border:"#f87171"},blue:{name:"Blue",hex:"#3b82f6",light:"rgba(59,130,246,0.18)",border:"#60a5fa"},green:{name:"Green",hex:"#10b981",light:"rgba(16,185,129,0.18)",border:"#34d399"},amber:{name:"Amber",hex:"#f59e0b",light:"rgba(245,158,11,0.18)",border:"#fbbf24"}},Me=V.find(Te=>Te.color===me),Z=Me?g(Me.name):me.toUpperCase();let ce=[];for(let Te=0;Te<=_e*2;Te++)for(let Ne=0;Ne<=F*2;Ne++){const Xe=Te%2===0,st=Ne%2===0;if(Xe&&st)ce.push(`
              <div class="dots-cell dot-intersection" data-r="${Te/2}" data-c="${Ne/2}">
                <span class="dots-dot"></span>
              </div>
            `);else if(Xe&&!st){const Ue=Te/2,et=Math.floor(Ne/2),He=ze[Ue]&&ze[Ue][et],ee=!!He,he=He?.color||"",ue=be&&!ee&&e.status==="active";ce.push(`
              <div 
                class="dots-cell dots-line h-line ${ee?"drawn color-"+he:""} ${ue?"clickable my-color-"+L:""}"
                data-type="h" 
                data-r="${Ue}" 
                data-c="${et}"
                role="button"
                tabindex="${ue?"0":"-1"}"
                title="${ee?`Drawn by ${g(He.player||he)}`:ue?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else if(!Xe&&st){const Ue=Math.floor(Te/2),et=Ne/2,He=Fe[Ue]&&Fe[Ue][et],ee=!!He,he=He?.color||"",ue=be&&!ee&&e.status==="active";ce.push(`
              <div 
                class="dots-cell dots-line v-line ${ee?"drawn color-"+he:""} ${ue?"clickable my-color-"+L:""}"
                data-type="v" 
                data-r="${Ue}" 
                data-c="${et}"
                role="button"
                tabindex="${ue?"0":"-1"}"
                title="${ee?`Drawn by ${g(He.player||he)}`:ue?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else{const Ue=Math.floor(Te/2),et=Math.floor(Ne/2),He=K[Ue]&&K[Ue][et],ee=!!He,he=He?.owner||"",ue=He?.ownerName?He.ownerName.charAt(0).toUpperCase():he.charAt(0).toUpperCase();ce.push(`
              <div class="dots-cell dots-box ${ee?"claimed color-"+he:""}" data-br="${Ue}" data-bc="${et}">
                ${ee?`
                  <div class="dots-box-claim-badge">
                    <span class="box-owner-initial">${ue}</span>
                    <span class="box-score-tag">+1</span>
                  </div>
                `:""}
              </div>
            `)}}return`
        <div class="dotsboxes-arena-layout">
          <!-- Scoreboard Header for up to 4 Players -->
          <div class="dotsboxes-scoreboard">
            ${m.map(Te=>{const Ne=V.find(et=>et.color===Te)||{name:Pe[Te].name},Xe=me===Te&&e.status==="active",st=Ne.userId&&Ne.userId.toString()===fe?.toString(),Ue=Ce[Te]||0;return`
                <div class="dots-player-card ${Te} ${Xe?"is-turn-active":""}">
                  <div class="dots-player-header">
                    <span class="dots-player-dot" style="background:${Pe[Te].hex}"></span>
                    <span class="dots-player-name">${g(Ne.name)} ${st?"(You)":""}</span>
                    ${Xe?'<span class="dots-turn-pill">TURN</span>':""}
                  </div>
                  <div class="dots-player-score">
                    <span class="score-val" style="color:${Pe[Te].hex}">${Ue}</span>
                    <span class="score-lbl">boxes</span>
                  </div>
                </div>
              `}).join("")}
          </div>

          <!-- Board Grid Container (9x9) -->
          <div class="dotsboxes-board-wrapper">
            <div class="dotsboxes-grid">
              ${ce.join("")}
            </div>
          </div>

          <!-- Console & Status Bar -->
          <div class="dotsboxes-console-bar">
            <div class="dots-guidance ${be?"highlight":""}">
              ${be?`👉 It is your turn (<strong>${Pe[L].name}</strong>)! Click any open line between two dots to draw.`:`⏳ Waiting for <strong>${Z}</strong> (<strong>${Pe[me]?.name||me}</strong>) to draw a line...`}
            </div>
            <div class="dots-caption">
              ${g(xe.lastActionText||"Connect 4 sides to claim a box and earn a bonus turn!")}
            </div>
          </div>
        </div>
      `}function Je(X){const Y=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Oe=new Ta(Y),xe=X?e.player1.assignedRole==="white":e.player2.assignedRole==="white",_e={p:"♟",r:"♜",n:"♞",b:"♝",q:"♛",k:"♚",P:"♙",R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔"},F=xe?["a","b","c","d","e","f","g","h"]:["h","g","f","e","d","c","b","a"],V=xe?[8,7,6,5,4,3,2,1]:[1,2,3,4,5,6,7,8];let m='<div class="chess-board-grid">';for(const Re of V)for(const L of F){const be=`${L}${Re}`,Ce=Oe.get(be),ze=(L.charCodeAt(0)-97+Re)%2!==0,Fe=s===be,K=b.includes(be),Pe=Ce?Ce.color==="w"?_e[Ce.type.toUpperCase()]:_e[Ce.type]:"";m+=`
            <div class="chess-sq ${ze?"light":"dark"} ${Fe?"selected":""} ${K?"legal-dot":""}" data-square="${be}">
              ${Pe?`<span class="chess-piece ${Ce.color==="w"?"white-piece":"black-piece"}">${Pe}</span>`:""}
            </div>
          `}m+="</div>";const fe=(e.moves||[]).map(Re=>`
        <span class="chess-move-token">${Re.moveNum}. ${Re.moveData?.san||""}</span>
      `).join(" ");return`
        <div class="chess-arena-layout">
          ${m}
          <div class="chess-sidebar-notation">
            <div class="notation-head">Move Notation</div>
            <div class="notation-feed">${fe||'<span class="muted">No moves yet</span>'}</div>
          </div>
        </div>
      `}function at(){const X=e.gameState?.board||Array(9).fill(null),Y=e.winningCells||[];return`
        <div class="ttt-modern-court">
          <div class="ttt-modern-grid">
            ${X.map((Oe,xe)=>{const _e=Y.includes(xe);let F="";return Oe==="X"?F=`
                  <svg class="ttt-svg-symbol x" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <line x1="15" y1="15" x2="43" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                    <line x1="43" y1="15" x2="15" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                  </svg>
                `:Oe==="O"&&(F=`
                  <svg class="ttt-svg-symbol o" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <circle cx="29" cy="29" r="16" stroke="#FF2A5F" stroke-width="8" fill="none"/>
                  </svg>
                `),`
                <div class="ttt-cell ttt-modern-tile ${Oe?"filled":"empty"} ${_e?"win-cell":""}" data-cell-idx="${xe}">
                  ${F}
                </div>
              `}).join("")}
          </div>
        </div>
      `}function zt(X,Y,Oe){const xe=e.gameState||{},_e=xe.activeColors||["red","green"],F=xe.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],V=xe.tokens||{},m=H=>{const ge=V[H]||(H==="red"?xe.p1Tokens:H==="green"?xe.p2Tokens:[])||[];return Array.from({length:4},(Be,$t)=>ge[$t]||{id:$t,step:-1})},me=m("red"),fe=m("green"),Re=m("yellow"),L=m("blue"),be=t?._id||t?.id,ze=(F.find(H=>H.userId&&H.userId.toString()===be?.toString())||F[0])?.color||(X?"red":"green"),Fe=xe.turnColor||e.turn||"red",K=ze===Fe&&e.status==="active",Pe=!!xe.rolled,Me=xe.dice,Z=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]],ce=[[7,1],[7,2],[7,3],[7,4],[7,5]],Te=[[1,7],[2,7],[3,7],[4,7],[5,7]],Ne=[[7,13],[7,12],[7,11],[7,10],[7,9]],Xe=[[13,7],[12,7],[11,7],[10,7],[9,7]],st=[0,8,13,21,26,34,39,47];function Ue(H,ge){return ge<0?null:ge>=56?H==="red"?[7,6]:H==="green"?[6,7]:H==="yellow"?[7,8]:[8,7]:H==="red"?ge<=50?Z[ge]:ce[ge-51]:H==="green"?ge<=50?Z[(13+ge)%52]:Te[ge-51]:H==="yellow"?ge<=50?Z[(26+ge)%52]:Ne[ge-51]:ge<=50?Z[(39+ge)%52]:Xe[ge-51]}function et(H,ge){return H!==ze||!K||!Pe||!Me||e.status!=="active"?!1:ge.step===-1?Me===6:ge.step>=0&&ge.step+Me<=56}const He={},ee=(H,ge)=>{ge.forEach(Be=>{if(Be.step>=0&&Be.step<56){const $t=Ue(H,Be.step);if($t){const jt=$t[0]+","+$t[1];(He[jt]=He[jt]||[]).push({color:H,id:Be.id,step:Be.step,movable:et(H,Be)})}}})};_e.includes("red")&&ee("red",me),_e.includes("green")&&ee("green",fe),_e.includes("yellow")&&ee("yellow",Re),_e.includes("blue")&&ee("blue",L);const he={};Z.forEach(([H,ge],Be)=>{he[H+","+ge]=Be});const ue={};ce.forEach(([H,ge],Be)=>{ue[H+","+ge]=Be+1});const nt={};Te.forEach(([H,ge],Be)=>{nt[H+","+ge]=Be+1});const Ze={};Ne.forEach(([H,ge],Be)=>{Ze[H+","+ge]=Be+1});const je={};Xe.forEach(([H,ge],Be)=>{je[H+","+ge]=Be+1});const ct=[];for(let H=0;H<15;H++)for(let ge=0;ge<15;ge++){if(H<6&&ge<6||H<6&&ge>8||H>8&&ge<6||H>8&&ge>8||H>=6&&H<=8&&ge>=6&&ge<=8)continue;const Be=H+","+ge,$t=he[Be],jt=$t!==void 0&&st.includes($t),Qt=H===6&&ge===1,Vt=H===1&&ge===8,yt=H===8&&ge===13,na=H===13&&ge===6,za=ue[Be],La=nt[Be],Ma=Ze[Be],ja=je[Be];let Ft="ludo-cell";Qt?Ft+=" cell-red-start":Vt?Ft+=" cell-green-start":yt?Ft+=" cell-yellow-start":na?Ft+=" cell-blue-start":za?Ft+=" cell-red-stretch":La?Ft+=" cell-green-stretch":Ma?Ft+=" cell-yellow-stretch":ja?Ft+=" cell-blue-stretch":jt&&(Ft+=" cell-safe-star");const qa=He[Be]||[];ct.push(`
            <div class="${Ft}" style="grid-row:${H+1};grid-column:${ge+1}" data-pos="${Be}">
              ${jt?'<span class="cell-star-glyph">⭐</span>':""}
              ${Qt||Vt||yt||na?'<span class="cell-arrow-glyph">➔</span>':""}
              ${qa.map(Ut=>`
                <div class="ludo-token token-${Ut.color} ${Ut.movable?"movable":""}" data-token-id="${Ut.id}" data-color="${Ut.color}" title="${Ut.color.toUpperCase()} Pawn ${Ut.id+1}">
                  <span>${Ut.id+1}</span>
                </div>
              `).join("")}
            </div>
          `)}function Qe(H,ge=!1){if(ge||!H)return`
            <div class="ludo-direct-number-box num-prompt" role="img" aria-label="Dice ready">
              <span class="ludo-direct-num prompt-icon" style="font-size:30px;line-height:1;">🎲</span>
            </div>
          `;const Be=Math.max(1,Math.min(6,Number(H)||1));return`
          <div class="ludo-direct-number-box num-${Be}" role="img" aria-label="Number ${Be}">
            <span class="ludo-direct-num">${Be}</span>
          </div>
        `}function lt(H,ge,Be,$t,jt){const Qt=`${H}-yard`;if(!Be)return`
            <div class="ludo-yard ${Qt}">
              <div class="yard-box decorative">
                <div class="yard-title">${ge} (Inactive)</div>
              </div>
            </div>
          `;const Vt=jt.filter(yt=>yt.step===56).length;return`
          <div class="ludo-yard ${Qt} ${Fe===H?"yard-active-turn":""}">
            <div class="yard-box">
              <div class="yard-title">
                <span>${ge}</span>
                ${Vt>0?`<span class="yard-home-badge" title="${Vt} of 4 pawns reached Home!">👑 ${Vt}/4 Home</span>`:""}
                ${$t?`<small class="yard-player-lbl">${g($t.name)}${$t.isBot?" 🤖":""}</small>`:""}
              </div>
              <div class="yard-slots">
                ${jt.map((yt,na)=>`
                  <div class="yard-token-slot ${yt.step===56?"slot-home":""}">
                    ${yt.step===-1?`
                      <div class="ludo-token token-${H} ${et(H,yt)?"movable":""}" data-token-id="${yt.id}" data-color="${H}" title="${H.toUpperCase()} Pawn ${yt.id+1}">
                        <span>${yt.id+1}</span>
                      </div>
                    `:yt.step===56?`
                      <div class="ludo-token token-reached-home token-${H}" title="${H.toUpperCase()} Pawn ${yt.id+1} Reached Home! 👑">
                        <span class="home-crown-mini">👑</span>
                        <span>${yt.id+1}</span>
                      </div>
                    `:`<span class="slot-empty">${na+1}</span>`}
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `}const Lt=F.find(H=>H.color==="red"),it=F.find(H=>H.color==="green"),I=F.find(H=>H.color==="yellow"),z=F.find(H=>H.color==="blue"),P=F.find(H=>H.color===Fe)||(Fe==="red"?Lt:it),se=P?g(P.name):Fe.toUpperCase(),pe={red:"🔴",green:"🟢",yellow:"🟡",blue:"🔵"}[Fe]||"🔴",Ee=!!(Pe&&(Me||xe.lastRoll&&xe.lastRollColor===Fe)),vt=Me||(Ee?xe.lastRoll:null),Mt=K&&!Ee&&e.status==="active",wa=m(ze).filter(H=>et(ze,H));return`
        <div class="ludo-arena-layout">
          <div class="ludo-board-grid">
            <!-- 1. Red Base Yard (Top-Left 6x6) -->
            ${lt("red","🔴 Red Base",_e.includes("red"),Lt,me)}

            <!-- 2. Green Base Yard (Top-Right 6x6) -->
            ${lt("green","🟢 Green Base",_e.includes("green"),it,fe)}

            <!-- 3. Blue Base Yard (Bottom-Left 6x6) -->
            ${lt("blue","🔵 Blue Base",_e.includes("blue"),z,L)}

            <!-- 4. Yellow Base Yard (Bottom-Right 6x6) -->
            ${lt("yellow","🟡 Yellow Base",_e.includes("yellow"),I,Re)}

            <!-- 5. Center Home Victory Zone (3x3) with celebratory crowned pawns -->
            <div class="ludo-center-home">
              <div class="home-triangle red-tri">
                ${me.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn red" title="Red Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle green-tri">
                ${fe.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn green" title="Green Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle yellow-tri">
                ${Re.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn yellow" title="Yellow Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle blue-tri">
                ${L.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn blue" title="Blue Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-center-core">
                <span class="home-crown">🏆</span>
                <div class="home-finished-tokens">
                  ${[...me.filter(H=>H.step===56).map(H=>({col:"red",id:H.id})),...fe.filter(H=>H.step===56).map(H=>({col:"green",id:H.id})),...Re.filter(H=>H.step===56).map(H=>({col:"yellow",id:H.id})),...L.filter(H=>H.step===56).map(H=>({col:"blue",id:H.id}))].map(H=>`
                    <div class="tok-home-champion ${H.col}" title="${H.col.toUpperCase()} Pawn ${H.id+1} Reached Home! 👑">
                      <span class="champ-crown">👑</span>
                      <span class="champ-num">${H.id+1}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            </div>

            <!-- 6. All Track Cells -->
            ${ct.join("")}
          </div>

          <!-- Ludo Action & Interactive Dice Console -->
          <div class="ludo-interactive-console">
            <div class="ludo-dice-interactive-box">
              <div 
                class="ludo-3d-dice ${Mt?"clickable":""} ${Ee?"just-rolled":""} border-${Fe}"
                id="btn-interactive-ludo-dice"
                role="button"
                tabindex="${Mt?"0":"-1"}"
                title="${Mt?"Tap dice to roll!":K?"Choose a pawn to move":Ee?`${se} rolled ${vt}`:`Waiting for ${se} to roll`}"
                style="${Mt?"cursor:pointer;touch-action:manipulation;":""}"
              >
                ${Qe(vt,!Ee)}
              </div>
            </div>

            <div class="ludo-console-status-pane">
              <div class="ludo-turn-indicator-bar">
                <span class="ludo-turn-dot ${Fe}"></span>
                <span class="ludo-turn-player-tag">
                  <strong>${se}</strong> (${Fe.toUpperCase()})
                </span>
                ${K?'<span class="badge green" style="font-size:10px;padding:2px 6px;">YOUR TURN</span>':`<span class="badge blue" style="font-size:10px;padding:2px 6px;">OPPONENT'S TURN</span>`}
              </div>

              <div class="ludo-guidance-message ${K&&Ee?"highlight":""}">
                ${K&&!Ee&&e.status==="active"?"👉 It is your turn! <strong>Click the dice</strong> to roll!":K&&Ee&&e.status==="active"?wa.length>0?wa.length===1?`🎲 Rolled <strong>${vt}</strong>! Auto-advancing single pawn...`:`🎲 Rolled <strong>${vt}</strong>! Tap your <strong>glowing pawn</strong> to move!`:`🎲 Rolled <strong>${vt}</strong>. No legal moves possible — turn passing...`:e.status==="active"?Ee?`🎲 ${pe} <strong>${se}</strong> rolled <strong>${vt}</strong>!`:`⏳ Waiting for <strong>${se}</strong> to roll the dice...`:"🏁 Match Concluded"}
              </div>

              <div class="ludo-last-action-caption">
                ${g(xe.lastActionText||"Match live!")}
              </div>
            </div>
          </div>
        </div>
      `}function Tt(X){const Y=e.gameState||{},Oe=Y.players||e.players||[],xe=(t?._id||t?.id||"").toString(),_e=String(Y.drawerUserId||"")===xe,F=Y.phase||"choosing",V=Y.scores||{},m=Array.isArray(Y.guessedUserIds)?Y.guessedUserIds:[],me=m.includes(xe),fe=F==="drawing"&&Y.roundEndsAt?Math.max(0,Math.ceil((Y.roundEndsAt-Date.now())/1e3)):0,Re=["#111827","#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#ec4899","#92400e","#ffffff"],L=_e?Y.secretWord?`Draw: <strong style="color:#60a5fa;letter-spacing:1px;">${g(Y.secretWord.toUpperCase())}</strong>${Y.wordHint?` <span class="scribble-cat-tag">💡 ${g(Y.wordHint)}</span>`:""}`:"Choose a word":me&&Y.secretWord?`Guessed: <strong style="color:#10b981;letter-spacing:1px;">${g(Y.secretWord.toUpperCase())}</strong>`:Y.maskedWord?`<span style="letter-spacing:4px;font-weight:800;font-family:monospace;font-size:16px;">${g(Y.maskedWord)}</span> <small style="opacity:0.75;">(${Y.wordLength||0})</small>${Y.wordHint?` <span class="scribble-cat-tag">💡 ${g(Y.wordHint)}</span>`:""}`:"Waiting for drawer...";return`
        <div class="scribble-arena-wrap">
          <div class="scribble-top-bar">
            <div class="scribble-round-pill">Turn ${Y.turnNumber||1}/${Y.totalTurns||Oe.length*2}</div>
            <div class="scribble-word-pill">${L}</div>
            <div class="scribble-timer-pill" id="scribble-timer-display">${F==="drawing"?`⏱️ ${fe}s`:F==="choosing"?"🤔 Choosing...":"🏁 Done"}</div>
          </div>

          <div class="scribble-players-strip">
            ${Oe.map(be=>{const Ce=String(be.userId||""),ze=Ce===String(Y.drawerUserId||""),Fe=m.includes(Ce),K=Number(V[Ce]||0);return`
                <div class="scribble-player-chip ${ze?"is-drawing":""} ${Fe?"is-guessed":""}">
                  <span class="scribble-p-name">${ze?"✏️ ":Fe?"✅ ":""}${g(be.name)}</span>
                  <span class="scribble-p-score">${K} pts</span>
                </div>
              `}).join("")}
          </div>

          <div class="scribble-main-grid">
            <div class="scribble-canvas-col">
              <div class="scribble-canvas-box">
                <canvas id="scribble-canvas" width="800" height="500"></canvas>
                ${F==="choosing"&&e.status==="active"?`
                  <div class="scribble-overlay">
                    ${_e?`
                      <div class="scribble-choice-card">
                        <h4>🎨 Pick a word to draw</h4>
                        <div class="scribble-choice-btns">
                          ${(Y.wordChoices||[]).map(be=>`
                            <button type="button" class="scribble-word-choice-btn" data-word="${g(be)}">${g(be)}</button>
                          `).join("")}
                        </div>
                      </div>
                    `:`
                      <div class="scribble-choice-card">
                        <h4>⏳ ${g(Y.drawerName||"Drawer")} is choosing a word...</h4>
                        <p style="margin:6px 0 0;font-size:12.5px;opacity:0.8;">Get ready to guess in the chat!</p>
                      </div>
                    `}
                  </div>
                `:""}
              </div>

              ${_e&&F==="drawing"&&e.status==="active"?`
                <div class="scribble-tools-bar">
                  <div class="scribble-color-row">
                    ${Re.map(be=>`
                      <button type="button" class="scribble-color-btn ${ke===be?"active":""}" data-color="${be}" style="background:${be};${be==="#ffffff"?"border:1px solid #94a3b8;":""}" title="${be==="#ffffff"?"Eraser":be}"></button>
                    `).join("")}
                  </div>
                  <div class="scribble-action-row">
                    <button type="button" class="scribble-tool-btn ${ne===3?"active":""}" data-size="3">S</button>
                    <button type="button" class="scribble-tool-btn ${ne===6?"active":""}" data-size="6">M</button>
                    <button type="button" class="scribble-tool-btn ${ne===12?"active":""}" data-size="12">L</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-hint" title="Reveal 1 letter hint to guessers">💡 Hint</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-undo">↩️ Undo</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-clear">🗑️ Clear</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-skip">⏭️ Skip</button>
                  </div>
                </div>
              `:`
                <div class="scribble-status-note">${g(Y.lastActionText||"Draw & guess live!")}</div>
              `}
            </div>

            <div class="scribble-chat-col">
              <div class="scribble-chat-header">💬 Live Guesses</div>
              <div class="scribble-chat-feed" id="scribble-chat-feed">
                ${(Y.guesses||[]).length===0?'<div class="scribble-chat-empty">Type your guess below when drawing starts!</div>':(Y.guesses||[]).map(be=>`
                    <div class="scribble-guess-msg ${be.isCorrect?"is-correct":""}">
                      <strong>${g(be.name)}:</strong> ${g(be.text)}
                    </div>
                  `).join("")}
              </div>
              <form id="scribble-guess-form" class="scribble-guess-form">
                <input type="text" id="scribble-guess-input" class="bonding-input" placeholder="${_e?"You are drawing...":me?"You guessed it! ✅":"Type your guess..."}" ${_e||me||F!=="drawing"||e.status!=="active"?"disabled":""} autocomplete="off" />
                <button type="submit" class="bonding-btn-primary" ${_e||me||F!=="drawing"||e.status!=="active"?"disabled":""} style="padding:8px 12px;">Send</button>
              </form>
            </div>
          </div>
        </div>
      `}function ut(X,Y,Oe){const xe=i.querySelector("#btn-close-arena");xe&&(xe.onclick=$e);const _e=i.querySelector("#btn-minimize-arena");_e&&(_e.onclick=()=>{De=!0,de()});const F=i.querySelector("#btn-toggle-fullscreen-arena");F&&(F.onclick=()=>{te=!te,de()});const V=i.querySelector("#btn-sidebar-leave");V&&(V.onclick=$e);const m=i.querySelector("#btn-arena-settings");m&&(m.onclick=()=>{$(`🎮 ${e.gameTitle} • Code ${(e._id||"7370").slice(-4).toUpperCase()} • Audio & Visual cues enabled`,"info")});const me=i.querySelector("#btn-arena-resign");me&&(me.onclick=async()=>{if(confirm("Are you sure you want to resign this match?"))try{me.disabled=!0,await Ae(`/bonding/matches/${o}/action`,{action:"resign"}),await re(),de()}catch(K){$(K.message||"Resign failed","error"),me.disabled=!1}});const fe=i.querySelector("#btn-arena-draw");fe&&(fe.onclick=async()=>{try{await Ae(`/bonding/matches/${o}/action`,{action:"offer_draw"}),$("Draw offer sent to opponent","info"),await re(),de()}catch(K){$(K.message||"Draw offer failed","error")}});const Re=i.querySelector("#btn-confirm-accept-draw");Re&&(Re.onclick=async()=>{try{await Ae(`/bonding/matches/${o}/action`,{action:"accept_draw"}),$("Draw agreed!","info"),await re(),de()}catch(K){$(K.message,"error")}});const L=i.querySelector("#btn-confirm-decline-draw");L&&(L.onclick=async()=>{try{await Ae(`/bonding/matches/${o}/action`,{action:"decline_draw"}),await re(),de()}catch(K){$(K.message,"error")}}),[i.querySelector("#btn-arena-delete-match"),i.querySelector("#btn-arena-delete-match-ended")].filter(Boolean).forEach(K=>{K.onclick=async()=>{if(confirm("Are you sure you want to permanently delete this match?"))try{K.disabled=!0,await xt(`/bonding/matches/${o}`),$("Match deleted","success"),$e(),k==="lounge_games"&&await n()}catch(Pe){$(Pe.message||"Failed to delete match","error"),K.disabled=!1}}});const Ce=i.querySelector("#btn-arena-rematch-action");Ce&&(Ce.onclick=async()=>{try{Ce.disabled=!0,Ce.textContent="Requesting...";const K=await Ae(`/bonding/matches/${o}/action`,{action:"rematch_request"});K.match&&(e=K.match,x=_(K.match),de(),$("Rematch request sent! Waiting for opponent ⚔️","info"))}catch(K){$(K.message||"Rematch request failed","error"),Ce.disabled=!1,Ce.textContent="🔄 Request Rematch"}});const ze=i.querySelector("#btn-arena-accept-rematch");ze&&(ze.onclick=async()=>{try{ze.disabled=!0,ze.textContent="Starting...";const K=await Ae(`/bonding/matches/${o}/action`,{action:"rematch_accept"});K.match&&(e=K.match,x=_(K.match),$("Rematch started! Same game is live ⚔️","success"),de())}catch(K){$(K.message||"Could not accept rematch","error"),ze.disabled=!1}});const Fe=i.querySelector("#btn-arena-decline-rematch");if(Fe&&(Fe.onclick=async()=>{try{await Ae(`/bonding/matches/${o}/action`,{action:"rematch_decline"}),$("Rematch declined","info"),$e()}catch{$e()}}),e.gameType==="dotsboxes"&&X&&e.status==="active"&&i.querySelectorAll(".dots-line.clickable").forEach(K=>{K.onclick=async()=>{const Pe=K.dataset.type,Me=K.dataset.r,Z=K.dataset.c;try{K.style.opacity="0.5";const ce=await Ae(`/bonding/matches/${o}/move`,{type:Pe,r:Me,c:Z});e=ce,x=_(ce),de()}catch(ce){K.style.opacity="1",$(ce.message||"Failed to draw line","error")}}}),e.gameType==="chess"&&X&&e.status==="active"){const K=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Pe=new Ta(K),Me=Oe.assignedRole==="white"?"w":"b";i.querySelectorAll(".chess-sq").forEach(Z=>{Z.onclick=async()=>{const ce=Z.dataset.square;if(s){if(s===ce){s=null,b=[],de();return}if(b.includes(ce)){const Ne=Pe.get(s);let Xe;Ne&&Ne.type==="p"&&(ce.endsWith("8")||ce.endsWith("1"))&&(Xe=prompt("Pawn Promotion! Choose: q (Queen), r (Rook), b (Bishop), n (Knight)","q")||"q");try{const st={from:s,to:ce,promotion:Xe?Xe.toLowerCase():void 0};s=null,b=[],e=await Ae(`/bonding/matches/${o}/move`,{move:st}),de()}catch(st){$(st.message||"Illegal chess move","error"),s=null,b=[],de()}return}}const Te=Pe.get(ce);Te&&Te.color===Me?(s=ce,b=Pe.moves({square:ce,verbose:!0}).map(Xe=>Xe.to),de()):(s=null,b=[],de())}})}if(e.gameType==="tictactoe"&&X&&e.status==="active"&&i.querySelectorAll(".ttt-cell.empty").forEach(K=>{K.onclick=async()=>{const Pe=K.dataset.cellIdx;try{K.style.opacity="0.5",e=await Ae(`/bonding/matches/${o}/move`,{cellIndex:Number(Pe)}),de()}catch(Me){$(Me.message||"Invalid move","error")}}}),e.gameType==="ludo"&&e.status==="active"){const K=e.gameState||{},Pe=!!K.rolled,Me=K.turnColor||e.turn||"red",Z=!!(Pe&&(K.dice||K.lastRoll&&K.lastRollColor===Me)),ce=t?._id||t?.id,Te=K.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],Ne=ce&&e.player1.userId.toString()===ce.toString(),st=(Te.find(he=>he.userId&&he.userId.toString()===ce?.toString())||(Ne?Te[0]:Te[1]))?.color||(Ne?"red":"green"),Ue=st===Me&&e.status==="active",et=Te.find(he=>he.color===Me)||(Me==="red"?e.player1:e.player2),He=g(et?.name||(Me==="red"?"Player 1":"Player 2")),ee=i.querySelector("#btn-interactive-ludo-dice");if(ee){const he=async ue=>{if(ue&&(ue.preventDefault(),ue.stopPropagation()),!Ue){$(`${He}'s turn right now`,"info");return}if(Z){$("Dice already rolled! Tap your glowing pawn to move.","info");return}if(e.status!=="active"){$("Match has ended","info");return}if(W||ee.dataset.rolling==="true")return;W=!0,M=Date.now(),ee.dataset.rolling="true",ee.classList.add("rolling");let nt=0;const Ze=setInterval(()=>{nt++;const je=Math.floor(Math.random()*6)+1;ee.innerHTML=renderNumberDisplay(je),nt>=4&&clearInterval(Ze)},50);try{const je=await Ae(`/bonding/matches/${o}/move`,{action:"roll"});clearInterval(Ze),e=je,x=_(je),de()}catch(je){clearInterval(Ze),$(je.message||"Failed to roll dice","error"),ee&&(delete ee.dataset.rolling,ee.classList.remove("rolling"))}finally{W=!1}};ee.onclick=he,ee.onkeydown=ue=>{(ue.key==="Enter"||ue.key===" ")&&(ue.preventDefault(),he(ue))}}if(Ue&&Z){const ue=(K.tokens||{})[st]||[],nt=K.dice||K.lastRoll||0,Ze=ue.filter(je=>je.step===-1&&nt===6||je.step>=0&&je.step+nt<=56);if(Ze.length===1&&!G){G=!0;const je=Ze[0];c&&clearTimeout(c),c=setTimeout(async()=>{try{const ct=await Ae(`/bonding/matches/${o}/move`,{action:"move",tokenId:Number(je.id)});e=ct,x=_(ct),G=!1,de()}catch(ct){G=!1,$(ct.message||"Auto-move failed","error")}},400)}}Ue&&Pe&&i.querySelectorAll(".ludo-token.movable").forEach(he=>{he.onclick=async ue=>{ue.stopPropagation();const nt=he.dataset.tokenId;try{he.style.opacity="0.5";const Ze=await Ae(`/bonding/matches/${o}/move`,{action:"move",tokenId:Number(nt)});e=Ze,x=_(Ze),de()}catch(Ze){$(Ze.message||"Invalid token move","error"),he.style.opacity="1"}}})}if(e.gameType==="scribble"){const K=e.gameState||{},Pe=(t?._id||t?.id||"").toString(),Me=String(K.drawerUserId||"")===Pe,Z=K.phase||"choosing";i.querySelectorAll(".scribble-word-choice-btn").forEach(ee=>{ee.onclick=async()=>{try{ee.disabled=!0;const he=await Ae(`/bonding/matches/${o}/move`,{action:"choose_word",word:ee.dataset.word});e=he,x=_(he),T=!1,de()}catch(he){$(he.message||"Failed to choose word","error"),ee.disabled=!1}}});const ce=i.querySelector("#scribble-canvas");if(ce){let he=function(ue=K.strokes||[],nt=null){ee.fillStyle="#ffffff",ee.fillRect(0,0,ce.width,ce.height);const Ze=[...ue,...nt?[nt]:[]];for(const je of Ze)if(!(!je||!Array.isArray(je.points)||je.points.length===0)){if(ee.strokeStyle=je.color||"#111827",ee.lineWidth=Number(je.size)||4,ee.lineCap="round",ee.lineJoin="round",ee.beginPath(),je.points.forEach((ct,Qe)=>{const lt=(Number(ct[0])||0)*ce.width,Lt=(Number(ct[1])||0)*ce.height;Qe===0?ee.moveTo(lt,Lt):ee.lineTo(lt,Lt)}),je.points.length===1){const ct=(Number(je.points[0][0])||0)*ce.width,Qe=(Number(je.points[0][1])||0)*ce.height;ee.lineTo(ct+.1,Qe+.1)}ee.stroke()}};const ee=ce.getContext("2d");if(ce._drawStrokes=ue=>he(ue,null),he(K.strokes||[]),Me&&Z==="drawing"&&e.status==="active"){let nt=function(Qe){const lt=ce.getBoundingClientRect(),Lt=Qe.touches?Qe.touches[0].clientX:Qe.clientX,it=Qe.touches?Qe.touches[0].clientY:Qe.clientY;return[Math.min(1,Math.max(0,(Lt-lt.left)/lt.width)),Math.min(1,Math.max(0,(it-lt.top)/lt.height))]},Ze=function(Qe){Qe.preventDefault(),ye=!0,ue=[nt(Qe)],he(e.gameState?.strokes||[],{color:ke,size:ne,points:ue})},je=function(Qe){ye&&(Qe.preventDefault(),ue.push(nt(Qe)),he(e.gameState?.strokes||[],{color:ke,size:ne,points:ue}))},ue=[];async function ct(){if(!ye)return;ye=!1;const Qe=ue.slice();if(ue=[],Qe.length>0)try{const lt=await Ae(`/bonding/matches/${o}/move`,{action:"stroke",stroke:{color:ke,size:ne,points:Qe}});e=lt,x=_(lt)}catch{}}ce.onmousedown=Ze,ce.onmousemove=je,window.addEventListener("mouseup",ct),ce.onmouseleave=()=>{ye&&ct()},ce.ontouchstart=Ze,ce.ontouchmove=je,ce.ontouchend=ct}}i.querySelectorAll(".scribble-color-btn").forEach(ee=>{ee.onclick=()=>{ke=ee.dataset.color||"#111827",i.querySelectorAll(".scribble-color-btn").forEach(he=>he.classList.toggle("active",he===ee))}}),i.querySelectorAll(".scribble-tool-btn[data-size]").forEach(ee=>{ee.onclick=()=>{ne=Number(ee.dataset.size)||4,i.querySelectorAll(".scribble-tool-btn[data-size]").forEach(he=>he.classList.toggle("active",he===ee))}});const Te=i.querySelector("#btn-scribble-hint");Te&&(Te.onclick=async()=>{try{const ee=await Ae(`/bonding/matches/${o}/move`,{action:"hint"});e=ee,x=_(ee),Se(ee)}catch(ee){$(ee.message||"Hint limit reached","info")}});const Ne=i.querySelector("#btn-scribble-undo");Ne&&(Ne.onclick=async()=>{const ee=await Ae(`/bonding/matches/${o}/move`,{action:"undo"});e=ee,x=_(ee),Se(ee)});const Xe=i.querySelector("#btn-scribble-clear");Xe&&(Xe.onclick=async()=>{const ee=await Ae(`/bonding/matches/${o}/move`,{action:"clear"});e=ee,x=_(ee),Se(ee)});const st=i.querySelector("#btn-scribble-skip");st&&(st.onclick=async()=>{const ee=await Ae(`/bonding/matches/${o}/move`,{action:"skip_turn"});e=ee,x=_(ee),de()});const Ue=i.querySelector("#scribble-chat-feed");Ue&&(Ue.scrollTop=Ue.scrollHeight);const et=i.querySelector("#scribble-guess-form"),He=i.querySelector("#scribble-guess-input");et&&He&&(et.onsubmit=async ee=>{ee.preventDefault();const he=He.value.trim();if(he){He.value="";try{const ue=await Ae(`/bonding/matches/${o}/move`,{action:"guess",text:he}),nt=ue.status==="active"&&ue.gameState?.phase===e.gameState?.phase&&ue.gameState?.turnNumber===e.gameState?.turnNumber;e=ue,x=_(ue),nt?Se(ue):de()}catch(ue){$(ue.message||"Guess failed","error")}}}),le&&clearInterval(le),Z==="drawing"&&K.roundEndsAt&&e.status==="active"&&(le=setInterval(async()=>{const ee=i.querySelector("#scribble-timer-display"),he=Math.max(0,Math.ceil((K.roundEndsAt-Date.now())/1e3));if(ee&&(ee.textContent=`⏱️ ${he}s`),he<=0&&!T){T=!0,clearInterval(le);try{const ue=await Ae(`/bonding/matches/${o}/move`,{action:"tick_timeout"});e=ue,x=_(ue),T=!1,de()}catch{T=!1}}},1e3))}}de()}function j(){if(!p||p.type==="direct")return;const o=r.querySelector("#bonding-modals-root"),i=M=>M==="employee"||M==="admin"||M==="superadmin",e=p.members||[],s=new Set(e.map(M=>M.userId?.toString())),b=D.filter(M=>i(M.role)&&!s.has(M._id.toString()));o.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>👥 Group Members · ${g(p.name)}</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>

          <div class="bonding-modal-body">
            <!-- Add New Member Section -->
            <div class="bonding-form-section">
              <label class="bonding-form-label">Add Colleague to this Group (Employees & Admins only):</label>
              <div class="bonding-add-member-row">
                <select id="sel-add-colleague" class="bonding-select">
                  <option value="">Select an employee or admin to add...</option>
                  ${b.map(M=>`
                    <option value="${M._id}">${g(M.name)} (${g(M.role==="superadmin"?"Superadmin":M.role==="admin"?"Admin":"Employee")})</option>
                  `).join("")}
                </select>
                <button class="bonding-btn-primary" id="btn-submit-add-member" ${b.length===0?"disabled":""}>
                  Add to Group
                </button>
              </div>
              ${b.length===0?'<div class="bonding-hint-text">All active employees and administrators are already members of this group!</div>':""}
            </div>

            <!-- Current Members List -->
            <div class="bonding-form-section" style="margin-top: 20px;">
              <label class="bonding-form-label">Current Members (${e.length}):</label>
              <div class="bonding-members-list">
                ${e.map(M=>{const _=t?._id||t?.id,re=_&&M.userId&&M.userId.toString()===_.toString(),ye=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(_),ke=d==="superadmin"||t?.role==="superadmin",ne=ye||ke;return`
                    <div class="bonding-member-item">
                      <div class="bonding-member-left">
                        <div class="bonding-member-avatar">${(M.name||"U").slice(0,1).toUpperCase()}</div>
                        <div class="bonding-member-info">
                          <span class="bonding-member-name">${g(M.name)} ${re?'<span class="you-badge">(You)</span>':""}</span>
                          <span class="bonding-member-role">${g(M.role||"Member")}</span>
                        </div>
                      </div>
                      <div class="bonding-member-actions">
                        ${re?`
                          <button class="bonding-btn-danger btn-leave-group-action" data-user-id="${M.userId}">
                            🚪 Leave Group
                          </button>
                        `:ne?`
                          <button class="bonding-btn-danger btn-remove-member" data-user-id="${M.userId}" data-name="${g(M.name)}">
                            Remove
                          </button>
                        `:""}
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>

            ${(()=>{const M=t?._id||t?.id,_=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(M),re=d==="superadmin"||t?.role==="superadmin";return _||re?`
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""};const x=o.querySelector("#btn-modal-delete-group");x&&(x.onclick=()=>{o.innerHTML="",y()});const c=o.querySelector("#btn-modal-leave-group");c&&(c.onclick=()=>{o.innerHTML="",O()}),o.querySelectorAll(".btn-leave-group-action").forEach(M=>{M.onclick=()=>{o.innerHTML="",O()}});const G=o.querySelector("#btn-submit-add-member");G&&(G.onclick=async()=>{const _=o.querySelector("#sel-add-colleague").value;if(!_){$("Please select a colleague to add","warning");return}try{G.disabled=!0,G.textContent="Adding...";const re=await sa(`/bonding/channels/${p._id}/members`,{action:"add",userIds:[_]});$("Colleague added to group! 🎉","success"),p=re.channel,o.innerHTML="",await Ye(p._id),Ge()}catch(re){$(re.message||"Failed to add member","error"),G.disabled=!1,G.textContent="Add to Group"}}),o.querySelectorAll(".btn-remove-member").forEach(M=>{M.onclick=async()=>{const _=M.dataset.userId,re=M.dataset.name;if(confirm(`Are you sure you want to remove ${re} from this group?`))try{M.disabled=!0;const ye=await sa(`/bonding/channels/${p._id}/members`,{action:"remove",userId:_});$(`${re} removed from group`,"info"),p=ye.channel,o.innerHTML="",await Ye(p._id),Ge()}catch(ye){$(ye.message||"Failed to remove member","error"),M.disabled=!1}}})}async function O(){if(!p||p.type==="direct")return;const o=p.name;if(confirm(`Are you sure you want to leave the group "${o}"?`))try{await Ae(`/bonding/channels/${p._id}/leave`,{}),$(`You left "${o}"`,"info"),f=await Ve("/bonding/channels").catch(()=>[]),p=f.find(e=>e.type==="group")||f[0]||null,bt(),Ge(),p&&await Ye(p._id)}catch(e){$(e.message||"Failed to leave group","error")}}async function y(){if(!p||p.type==="direct")return;const o=p.name;if(confirm(`Are you sure you want to delete the group "${o}"?

All messages in this lounge will be deleted.`))try{await xt(`/bonding/channels/${p._id}`),$(`Group "${o}" deleted successfully`,"success"),f=await Ve("/bonding/channels").catch(()=>[]),p=f.find(e=>e.type==="group")||f[0]||null,bt(),Ge(),p&&await Ye(p._id)}catch(e){$(e.message||"Failed to delete group","error")}}function q(){const o=r.querySelector("#bonding-modals-root"),i=b=>b==="employee"||b==="admin"||b==="superadmin",e=D.filter(b=>!b.isSelf&&i(b.role));o.innerHTML=`
      <div class="bonding-modal-backdrop">
        <div class="bonding-modal-card">
          <div class="bonding-modal-header">
            <h3>💬 Start a Personal Direct Chat</h3>
            <button class="bonding-modal-close">&times;</button>
          </div>
          <div class="bonding-modal-body">
            <p class="bonding-hint-text">Choose any employee or administrator to start a 1-on-1 private conversation.</p>
            <div class="bonding-user-pick-list">
              ${e.map(b=>`
                <div class="bonding-user-pick-item" data-user-id="${b._id}" data-name="${g(b.name)}">
                  <div class="bonding-member-avatar">${b.name.slice(0,1).toUpperCase()}</div>
                  <div class="bonding-user-pick-info">
                    <span class="user-pick-name">${g(b.name)}</span>
                    <span class="user-pick-role">${g(b.role==="superadmin"?"Superadmin":b.role==="admin"?"Admin":"Employee")} · ${g(b.email||"")}</span>
                  </div>
                  <button class="bonding-btn-primary">Chat Now</button>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""},o.querySelectorAll(".bonding-user-pick-item").forEach(b=>{b.onclick=async()=>{const x=b.dataset.userId;try{const c=await Ae("/bonding/channels",{type:"direct",targetUserId:x});o.innerHTML="",f=await Ve("/bonding/channels"),p=f.find(G=>G._id===c._id)||c,bt(),Ge(),await Ye(p._id)}catch(c){$(c.message||"Failed to open personal chat","error")}}})}function N(){const o=r.querySelector("#bonding-modals-root"),i=c=>c==="employee"||c==="admin"||c==="superadmin",e=D.filter(c=>!c.isSelf&&i(c.role));o.innerHTML=`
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
                    <span>${g(c.name)} (${g(c.role==="superadmin"?"Superadmin":c.role==="admin"?"Admin":"Employee")})</span>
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""},o.querySelector("#btn-cancel-create-grp").onclick=()=>{o.innerHTML=""};let s="👥";const b=o.querySelectorAll(".avatar-opt");b.forEach(c=>{c.onclick=()=>{b.forEach(G=>G.classList.remove("active")),c.classList.add("active"),s=c.textContent.trim()}});const x=o.querySelector("#btn-confirm-create-grp");x.onclick=async()=>{const c=o.querySelector("#new-group-name"),G=o.querySelector("#new-group-desc"),W=c.value.trim();if(!W){$("Please enter a group name","warning"),c.focus();return}const M=o.querySelectorAll(".new-group-member-chk:checked"),_=Array.from(M).map(re=>re.value);try{x.disabled=!0,x.textContent="Creating...";const re=await Ae("/bonding/channels",{type:"group",name:W,description:G.value.trim(),avatar:s,memberIds:_});$(`Group "${W}" created! 🎉`,"success"),o.innerHTML="",f=await Ve("/bonding/channels"),p=f.find(ye=>ye._id===re._id)||re,bt(),Ge(),await Ye(p._id)}catch(re){$(re.message||"Failed to create group","error"),x.disabled=!1,x.textContent="Create Group 🎉"}}}function u(o,i){const e=document.querySelector(".bonding-chat-emoji-palette");if(e){e.remove();return}const s=[{name:"Smileys & Faces",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","😊","😇","🙂","😉","😍","🥰","😘","😋","😎","🤔","🤨","😐","😴","🤯","🥳","🥺"]},{name:"Hands & People",icon:"👍",emojis:["👍","👎","👏","🙌","👐","🤝","✌️","🤞","🤟","🤘","🤙","👈","👉","👆","👇","💪","🫡","🙏","🙋","🙆"]},{name:"Celebration & Work",icon:"🎉",emojis:["🎉","🎊","🔥","✨","💯","🚀","🎯","🏆","🥇","⭐","🌟","💡","📌","💼","📊","📈","⏱️","⏳","✅","❌","⚡"]},{name:"Break & Fun",icon:"☕",emojis:["☕","🍵","🍕","🍔","🍟","🎂","🍰","🍩","🍿","🍺","🍻","🎮","🎲","🎯","🧩","🎵","🏖️","⚽","❤️","💖","💙"]}];let b=0;const x=document.createElement("div");x.className="bonding-chat-emoji-palette";function c(){const M=s[b];x.innerHTML=`
        <div class="emoji-palette-tabs">
          ${s.map((_,re)=>`
            <button class="emoji-tab-btn ${re===b?"active":""}" data-cat-idx="${re}" title="${_.name}">
              ${_.icon}
            </button>
          `).join("")}
        </div>
        <div class="emoji-palette-header">
          <span>${M.name}</span>
          <button class="emoji-palette-close" type="button">&times;</button>
        </div>
        <div class="emoji-palette-grid">
          ${M.emojis.map(_=>`
            <button class="chat-emoji-cell" data-e="${_}" type="button">${_}</button>
          `).join("")}
        </div>
      `,x.querySelectorAll(".emoji-tab-btn").forEach(_=>{_.onclick=re=>{re.stopPropagation(),b=Number(_.dataset.catIdx),c()}}),x.querySelector(".emoji-palette-close").onclick=_=>{_.stopPropagation(),x.remove()},x.querySelectorAll(".chat-emoji-cell").forEach(_=>{_.onclick=re=>{re.stopPropagation(),i(_.dataset.e),x.remove()}})}c();const G=o.getBoundingClientRect();x.style.position="fixed",x.style.bottom=`${window.innerHeight-G.top+8}px`,x.style.left=`${Math.max(12,Math.min(window.innerWidth-300,G.left-40))}px`,document.body.appendChild(x);const W=M=>{!x.contains(M.target)&&M.target!==o&&!o.contains(M.target)&&(x.remove(),document.removeEventListener("click",W))};setTimeout(()=>document.addEventListener("click",W),10)}function B(o,i){const e=document.querySelector(".bonding-emoji-popup");e&&e.remove();const s=["👍","❤️","🔥","😂","🎉","👏","🎯","✨","🙌","💯","🚀","💡"],b=document.createElement("div");b.className="bonding-emoji-popup",b.innerHTML=s.map(G=>`<button class="emoji-opt-btn" data-e="${G}">${G}</button>`).join("");const x=o.getBoundingClientRect();b.style.top=`${x.bottom+window.scrollY+6}px`,b.style.left=`${x.left+window.scrollX}px`,document.body.appendChild(b),b.querySelectorAll(".emoji-opt-btn").forEach(G=>{G.onclick=W=>{W.stopPropagation(),i(G.dataset.e),b.remove()}});const c=G=>{b.contains(G.target)||(b.remove(),document.removeEventListener("click",c))};setTimeout(()=>document.addEventListener("click",c),10)}function C(o){if(!o)return"";try{return new Date(o).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch{return""}}}function vn(){const r=document.getElementById("ci360-bonding-styles");r&&r.remove();const a=document.createElement("style");a.id="ci360-bonding-styles",a.textContent=`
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

    `,document.head.appendChild(a)}function Fa(r){if(!r)return"";const a=g(r),t=/(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;return a.replace(t,d=>`<a href="${d}" target="_blank" rel="noopener noreferrer" class="ci-360-inline-link">${d} ↗</a>`)}const va=[{key:"To Do",label:"To Do",badgeClass:"todo"},{key:"Content",label:"Content",badgeClass:"content"},{key:"Design",label:"Design",badgeClass:"design"},{key:"Under Review",label:"Under Review",badgeClass:"review"},{key:"Ready to Leave",label:"Ready to Leave",badgeClass:"ready"}],Wt=[{key:"Task",label:"Task",icon:"📝",slug:"task"},{key:"Bug",label:"Bug",icon:"🐛",slug:"bug"},{key:"Feature",label:"Feature",icon:"✨",slug:"feature"},{key:"Internal",label:"Internal",icon:"🏢",slug:"internal"},{key:"Infrastructure",label:"Infrastructure",icon:"⚙️",slug:"infrastructure"},{key:"Client Request",label:"Client Request",icon:"💼",slug:"client-request"},{key:"General",label:"General",icon:"📌",slug:"general"}],ea=[{key:"Critical",label:"Critical",icon:"🔴 ⬆⬆",color:"#ef4444"},{key:"High",label:"High",icon:"🟠 ⬆",color:"#f97316"},{key:"Medium",label:"Medium",icon:"🟡 〓",color:"#eab308"},{key:"Low",label:"Low",icon:"🟢 ⬇",color:"#22c55e"}];async function $n(r,a={}){const{userRole:t="employee",currentUser:d=null,initialTicketId:k=null}=a,f=t==="superadmin"||t==="admin";if(t==="client"||d&&d.role==="client"){r.innerHTML=`
      <div style="padding:40px;text-align:center;color:#ef4444;font-size:16px;font-weight:700;">
        ⛔ Access Denied: Support Tickets are internal to company staff only.
      </div>
    `;return}let p=[],D={},l=[],Q=[],R={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:a.initialJobId||"all",myIssuesOnly:!1},U=null,J="comments",ae=!1;r.innerHTML=`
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
  `,await Promise.all([kt(),gt(),At(),Nt()]),It(),Dt(),Ye(),Ge(),k&&_t(k);const oe=setInterval(()=>{if(!document.contains(r)){clearInterval(oe);return}!(r.querySelector(".dragging")||r.querySelector("input:focus")||r.querySelector("textarea:focus"))&&!U&&Ie()},12e3),qe=()=>{document.contains(r)&&!U&&Ie()};window.addEventListener("focus",qe);async function gt(){try{const v=new URLSearchParams;R.search&&v.set("search",R.search),R.priority!=="all"&&v.set("priority",R.priority),R.category!=="all"&&v.set("category",R.category),R.assigneeId!=="all"&&v.set("assigneeId",R.assigneeId),R.jobId&&R.jobId!=="all"&&v.set("jobId",R.jobId),R.reporterId&&R.reporterId!=="all"&&v.set("reporterId",R.reporterId),R.scope==="created"&&v.set("reporterId",d?._id||d?.id),R.scope==="assigned"&&v.set("assigneeId",d?._id||d?.id),R.myIssuesOnly&&v.set("myIssuesOnly","true");const E=await Ve("/tickets?"+v.toString());p=Array.isArray(E)?E:[]}catch(v){$(v.message||"Failed to load tickets",!0),p=[]}}async function kt(){try{D=await Ve("/tickets/stats")}catch(v){console.warn("Could not fetch ticket stats:",v)}}async function At(){try{let v;try{v=await Ve("/tickets/staff")}catch{v=await Ve("/users")}l=(v||[]).filter(E=>E.active!==!1&&E.role!=="client")}catch(v){console.warn("Could not fetch employees:",v),l=[]}}async function Nt(){try{const v=await Ve("/jobs?limit=250");Q=Array.isArray(v)?v:v?.jobs||[]}catch(v){console.warn("Could not fetch jobs:",v)}}function It(){const v=r.querySelector("#ci-360-stats-root");v&&(v.innerHTML=`
      <div class="ci-360-stat-card ${R.status==="all"&&!R.myIssuesOnly?"active":""}" data-stat-filter="all">
        <span class="ci-360-stat-val">${D.total||0}</span>
        <span class="ci-360-stat-lbl">Total Tickets</span>
      </div>
      <div class="ci-360-stat-card ${R.status==="To Do"?"active":""}" data-stat-filter="To Do">
        <span class="ci-360-stat-val">${D.toDo||0}</span>
        <span class="ci-360-stat-lbl">To Do</span>
      </div>
      <div class="ci-360-stat-card content ${R.status==="Content"?"active":""}" data-stat-filter="Content">
        <span class="ci-360-stat-val">${D.content??(D.inProgress||0)}</span>
        <span class="ci-360-stat-lbl">Content</span>
      </div>
      <div class="ci-360-stat-card design ${R.status==="Design"?"active":""}" data-stat-filter="Design">
        <span class="ci-360-stat-val">${D.design||0}</span>
        <span class="ci-360-stat-lbl">Design</span>
      </div>
      <div class="ci-360-stat-card review ${R.status==="Under Review"?"active":""}" data-stat-filter="Under Review">
        <span class="ci-360-stat-val">${D.underReview||0}</span>
        <span class="ci-360-stat-lbl">Under Review</span>
      </div>
      <div class="ci-360-stat-card ready ${R.status==="Ready to Leave"?"active":""}" data-stat-filter="Ready to Leave">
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
    `,v.querySelectorAll(".ci-360-stat-card").forEach(E=>{E.onclick=async()=>{const ie=E.dataset.statFilter;ie==="all"?(R.status="all",R.priority="all"):ie==="critical"?(R.priority="Critical",R.status="all"):(R.status=ie,R.priority="all"),await Ie()}}))}function Ye(){const v=r.querySelector("#ci-360-filter-assignee");v&&(v.innerHTML=`
        <option value="all">Assignee: All</option>
        <option value="unassigned">Unassigned</option>
        ${l.map(ie=>`
          <option value="${ie._id}" ${R.assigneeId===ie._id.toString()?"selected":""}>
            ${g(ie.name)} (${g(ie.role)})
          </option>
        `).join("")}
      `);const E=r.querySelector("#ci-360-filter-job");E&&(E.innerHTML=`
        <option value="all">Linked Job: All</option>
        ${Q.map(ie=>`
          <option value="${ie._id}" ${R.jobId===ie._id.toString()?"selected":""}>
            📁 ${g(ie.title||"Untitled Job")}
          </option>
        `).join("")}
      `)}function Dt(){const v=r.querySelector("#ci-360-board-columns-root");if(!v)return;const E={};va.forEach(ie=>{E[ie.key]=[]}),p.forEach(ie=>{let n=ie.status||"To Do";n==="In Progress"?n="Content":n==="Resolved"?n="Under Review":n==="Closed"&&(n="Ready to Leave"),E[n]||(E[n]=[]),E[n].push(ie)}),v.innerHTML=va.map(ie=>{const n=E[ie.key]||[];return`
        <div class="ci-360-board-column" data-status="${ie.key}">
          <div class="ci-360-column-header">
            <div class="ci-360-col-title-wrap">
              <span class="ci-360-col-title">${g(ie.label)}</span>
              <span class="ci-360-col-badge">${n.length}</span>
            </div>
          </div>
          <div class="ci-360-cards-list" data-column-status="${ie.key}">
            ${n.length===0?`
              <div style="padding:18px 6px;text-align:center;color:#475569;font-size:11px;font-style:italic;">
                No tickets
              </div>
            `:n.map(h=>Ot(h)).join("")}
          </div>
        </div>
      `}).join(""),bt(),Pt()}function Ot(v){const E=Wt.find(N=>N.key===v.category)||Wt[0],ie=ea.find(N=>N.key===v.priority)||ea[2],n=v.dueDate&&new Date(v.dueDate)<new Date&&v.status!=="Ready to Leave"&&v.status!=="Closed",h=(v.subtasks||[]).filter(N=>N.completed).length,w=(v.subtasks||[]).length,S=Array.isArray(v.assignees)&&v.assignees.length>0?v.assignees:v.assignee&&v.assignee.userId?[v.assignee]:[],A=d?._id||d?.id,j=v.reporter&&v.reporter.userId&&String(v.reporter.userId)===String(A)||v.userId&&String(v.userId)===String(A),O=t==="superadmin"||d?.role==="superadmin",y=j||O;let q="";if(S.length===0)q='<div class="ci-360-avatar unassigned" title="Unassigned">?</div>';else{const N=S.slice(0,3),u=S.length-3;q=`
        <div class="ci-360-avatar-group">
          ${N.map(B=>`
            <div class="ci-360-avatar" title="Assignee: ${g(B.name||"Member")} (${g(B.role||"")})">
              ${(B.avatar||B.name?.slice(0,1)||"U").toUpperCase()}
            </div>
          `).join("")}
          ${u>0?`
            <div class="ci-360-avatar extra-count" title="${u} more assignees: ${g(S.slice(3).map(B=>B.name).join(", "))}">
              +${u}
            </div>
          `:""}
        </div>
      `}return`
      <div class="ci-360-card" draggable="true" data-ticket-id="${v._id}">
        <div class="ci-360-card-top">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span class="ci-360-category-pill ${E.slug}">
              ${E.icon} ${E.label}
            </span>
            ${j?`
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
            <button type="button" class="ci-360-card-quick-del btn-delete-card-ticket" data-ticket-id="${v._id}" data-ticket-num="${g(v.ticketId)}" title="Delete Ticket (${O?"Superadmin":"Creator"})">
              🗑️
            </button>
          `:""}
        </div>

        <div class="ci-360-card-title" title="${g(v.title)}">
          ${g(v.title)}
        </div>

        ${v.jobTitle||v.jobId&&v.jobId.title?`
          <div class="ci-360-card-job-link" title="Linked Internal Job: ${g(v.jobTitle||v.jobId.title)}">
            📁 ${g(v.jobTitle||v.jobId.title)}
          </div>
        `:""}

        ${v.linkUrl||v.links&&v.links.length>0?`
          <div style="margin: 4px 0 2px 0;">
            <a href="${g(v.linkUrl||v.links[0]?.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-card-link-badge" onclick="event.stopPropagation();" title="Open URL: ${g(v.linkUrl||v.links[0]?.url)}">
              🔗 ${v.links&&v.links[0]?.title?g(v.links[0].title):"External Link"} ↗
            </a>
          </div>
        `:""}

        <div class="ci-360-card-bottom">
          <div class="ci-360-card-id-row">
            <span class="ci-360-pri-icon" title="Priority: ${ie.label}">${ie.icon}</span>
            <span class="ci-360-ticket-id">${g(v.ticketId)}</span>
          </div>

          <div class="ci-360-card-assignee-row">
            ${w>0?`
              <span class="ci-360-subtask-badge" title="${h} of ${w} subtasks completed">
                ☑ ${h}/${w}
              </span>
            `:""}
            ${q}
          </div>
        </div>
      </div>
    `}function bt(){const v=r.querySelectorAll(".ci-360-card"),E=r.querySelectorAll(".ci-360-board-column");v.forEach(ie=>{ie.ondragstart=n=>{n.dataTransfer.setData("text/plain",ie.dataset.ticketId),ie.classList.add("dragging")},ie.ondragend=()=>{ie.classList.remove("dragging")}}),E.forEach(ie=>{ie.ondragover=n=>{n.preventDefault(),ie.classList.add("drag-over")},ie.ondragleave=()=>{ie.classList.remove("drag-over")},ie.ondrop=async n=>{n.preventDefault(),ie.classList.remove("drag-over");const h=n.dataTransfer.getData("text/plain"),w=ie.dataset.status;if(!h||!w)return;const S=p.find(y=>y._id.toString()===h);if(!S||S.status===w)return;const A=S.status,j=S.assignees?[...S.assignees]:[],O=S.assignee?{...S.assignee}:null;if(S.status=w,w==="Under Review"){const y={name:"John",role:"Staff",email:"john@ci360.local",avatar:"J"};S.assignee=y,S.assignees=[y]}Dt();try{const y=await ht(`/tickets/${h}/status`,{status:w}),q=w==="Under Review"?`Moved ${y.ticketId} to Under Review (Default assigned to John)`:`Moved ${y.ticketId} to ${w}`;$(q,!1),await Ie()}catch(y){$(y.message||"Status update failed",!0),S.status=A,S.assignees=j,S.assignee=O,await Ie()}}})}function Pt(){r.querySelectorAll(".btn-delete-card-ticket").forEach(v=>{v.onclick=async E=>{E.stopPropagation(),E.preventDefault();const ie=v.dataset.ticketId,n=v.dataset.ticketNum||"ticket";if(confirm(`Are you sure you want to permanently delete ticket ${n}?`)){v.disabled=!0;try{await xt(`/tickets/${ie}`),$(`Ticket ${n} deleted`,!1),await Ie()}catch(h){$(h.message||"Failed to delete ticket",!0),v.disabled=!1}}}}),r.querySelectorAll(".ci-360-card").forEach(v=>{v.onclick=E=>{if(E.target.tagName==="A"||E.target.closest(".btn-delete-card-ticket"))return;const ie=v.dataset.ticketId;_t(ie)}})}function Ge(){const v=r.querySelector("#btn-ci-360-refresh");v&&(v.onclick=async()=>{await Ie(),$("Board updated",!1)});const E=r.querySelector("#btn-ci-360-create-ticket");E&&(E.onclick=()=>{Et()});const ie=r.querySelector("#ci-360-search-input");let n=null;ie&&(ie.oninput=B=>{clearTimeout(n),n=setTimeout(async()=>{R.search=B.target.value.trim(),We(),await Ie()},300)});const h=r.querySelector("#ci-360-filter-priority");h&&(h.onchange=async B=>{R.priority=B.target.value,We(),await Ie()});const w=r.querySelector("#ci-360-filter-category");w&&(w.onchange=async B=>{R.category=B.target.value,We(),await Ie()});const S=r.querySelector("#ci-360-filter-job");S&&(S.onchange=async B=>{R.jobId=B.target.value,We(),await Ie()});const A=r.querySelector("#ci-360-filter-assignee");A&&(A.onchange=async B=>{R.assigneeId=B.target.value,We(),await Ie()});const j=r.querySelector("#ci-360-pill-my-issues");j&&(j.onclick=async()=>{R.myIssuesOnly=!R.myIssuesOnly,j.classList.toggle("active",R.myIssuesOnly),We(),await Ie()});const O=r.querySelector("#ci-360-pill-scope-all"),y=r.querySelector("#ci-360-pill-scope-assigned"),q=r.querySelector("#ci-360-pill-scope-created"),N=async B=>{R.scope=B,O&&O.classList.toggle("active",B==="all"),y&&y.classList.toggle("active",B==="assigned"),q&&q.classList.toggle("active",B==="created"),We(),await Ie()};O&&(O.onclick=()=>N("all")),y&&(y.onclick=()=>N("assigned")),q&&(q.onclick=()=>N("created"));const u=r.querySelector("#ci-360-clear-filters");u&&(u.onclick=async()=>{R={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:"all",myIssuesOnly:!1},ie&&(ie.value=""),h&&(h.value="all"),w&&(w.value="all");const B=r.querySelector("#ci-360-filter-job");B&&(B.value="all"),A&&(A.value="all"),j&&j.classList.remove("active"),O&&O.classList.add("active"),y&&y.classList.remove("active"),q&&q.classList.remove("active"),We(),await Ie()})}function We(){const v=r.querySelector("#ci-360-clear-filters");if(!v)return;const E=R.search||R.priority!=="all"||R.category!=="all"||R.jobId&&R.jobId!=="all"||R.assigneeId!=="all"||R.myIssuesOnly||R.scope&&R.scope!=="all";v.style.display=E?"inline":"none"}async function Ie(){await gt(),Dt()}async function _t(v){const E=r.querySelector("#ci-360-modals-root");if(E){E.innerHTML=`
      <div class="ci-360-modal-backdrop">
        <div class="ci-360-modal-card" style="align-items:center;justify-content:center;">
          <div style="color:#94a3b8;font-size:15px;font-weight:600;">Loading Issue Details...</div>
        </div>
      </div>
    `;try{U=await Ve(`/tickets/${v}`)}catch(ie){$(ie.message||"Could not load ticket",!0),E.innerHTML="";return}Le()}}function Le(){const v=r.querySelector("#ci-360-modals-root");if(!v||!U)return;const E=U,ie=Wt.find(e=>e.key===E.category)||Wt[0];ea.find(e=>e.key===E.priority)||ea[2];const n=E.subtasks||[],h=n.filter(e=>e.completed).length,w=n.length>0?Math.round(h/n.length*100):0,S=E.attachments||[],A=E.comments||[],j=(E.history||[]).slice().reverse(),O=E.workLogs||[],y=E.linkedTickets||[],q=d?._id||d?.id,N=E.reporter&&E.reporter.userId&&String(E.reporter.userId)===String(q)||E.userId&&String(E.userId)===String(q),u=t==="superadmin"||d?.role==="superadmin",B=N||u,C=Array.isArray(E.assignees)&&E.assignees.length>0?E.assignees:E.assignee&&E.assignee.userId?[E.assignee]:[];C.some(e=>e&&e.userId&&String(e.userId)===String(q));const o=E.jobId?._id?E.jobId._id.toString():E.jobId?E.jobId.toString():"",i=E.jobTitle||E.jobId&&E.jobId.title||"";v.innerHTML=`
      <div class="ci-360-modal-backdrop" id="ci-360-detail-backdrop">
        <div class="ci-360-modal-card">
          <!-- Top Bar -->
          <div class="ci-360-modal-header">
            <div class="ci-360-modal-title-row">
              <span class="ci-360-category-pill ${ie.slug}">${ie.icon} ${ie.label}</span>
              <span class="ci-360-ticket-id" style="font-size:13px;color:#38bdf8;">${g(E.ticketId)}</span>
            </div>
            <button class="ci-360-modal-close" id="btn-close-ci-360-modal" title="Close (Esc)">&times;</button>
          </div>

          <!-- 2-Column Body -->
          <div class="ci-360-detail-body">
            <!-- Left Main Column (68%) -->
            <div class="ci-360-detail-main">
              <!-- Issue Title Header -->
              <div class="ci-360-issue-header-wrap">
                <input type="text" class="ci-360-editable-title" id="inp-detail-title" value="${g(E.title)}" title="Click to edit title" />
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
                  <textarea id="inp-detail-desc" class="ci-360-desc-editor" rows="6">${g(E.description||"")}</textarea>
                  <div style="display:flex;gap:8px;margin-top:6px;">
                    <button class="btn-ci-360-primary" id="btn-save-desc">Save Description</button>
                    <button class="btn-ci-360-secondary" id="btn-cancel-desc">Cancel</button>
                  </div>
                `:`
                  <div class="ci-360-desc-wrap" id="view-detail-desc">
                    ${E.description?Fa(E.description):'<span style="color:#64748b;font-style:italic;">No description provided. Click "Edit" to add details.</span>'}
                  </div>
                `}
              </div>

              <!-- Reference & External URLs (Figma, Loom, Live App, Docs) -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>🔗 Reference &amp; External Links (${(E.links||[]).length+(E.linkUrl&&!(E.links||[]).some(e=>e.url===E.linkUrl)?1:0)})</span>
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

                ${E.links&&E.links.length>0||E.linkUrl?`
                  <div class="ci-360-links-list" style="display:flex;flex-direction:column;gap:8px;">
                    ${E.linkUrl&&!(E.links||[]).some(e=>e.url===E.linkUrl)?`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${g(E.linkUrl)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${g(E.linkUrl)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">Primary Reference Link</div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${g(E.linkUrl)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${g(E.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                        </div>
                      </div>
                    `:""}
                    ${(E.links||[]).map(e=>`
                      <div class="ci-360-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:8px;">
                        <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                          <span style="font-size:16px;">🔗</span>
                          <div style="min-width:0;flex:1;">
                            <a href="${g(e.url)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${g(e.title||e.url)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">
                              ${e.title?`<span style="word-break:break-all;">${g(e.url)}</span> · `:""}Added by ${g(e.addedBy||"Staff")}
                            </div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${g(e.url)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${g(e.url)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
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
                                <a href="${e.url}" target="_blank" rel="noopener noreferrer" class="ci-360-att-name" title="${g(e.name)}">
                                  ${g(e.name)}
                                </a>
                                <span style="font-size:10.5px;color:#94a3b8;">${$a(e.size)} ${s?"• MP4 Video":""}</span>
                              </div>
                            </div>
                            <div style="display:flex;align-items:center;gap:6px;">
                              ${s?`
                                <button type="button" class="btn-play-att-video" data-slot="video-slot-${e.id}" style="background:#0284c7;color:#fff;border:none;border-radius:4px;padding:3px 9px;font-size:11px;font-weight:600;cursor:pointer;">
                                  ▶ Play Video
                                </button>
                              `:""}
                              <a href="${e.url}" download="${g(e.name)}" class="btn-ci-360-secondary" style="font-size:11px;padding:3px 7px;text-decoration:none;" title="Download">⬇</a>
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
                        <span class="ci-360-subtask-title ${e.completed?"done":""}">${g(e.title)}</span>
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
                          <span style="font-size:11px;color:#94a3b8;font-weight:700;text-transform:uppercase;">${g(e.relationship)}</span>
                          <span class="ci-360-ticket-id" style="color:#38bdf8;">${g(e.ticketId)}</span>
                          <span class="ci-360-linked-title" style="font-size:12.5px;">${g(e.title)}</span>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <span class="ci-360-col-badge">${g(e.status||"Open")}</span>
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
                        <div class="ci-360-job-card-title" style="font-weight:700;font-size:13px;">${g(i)}</div>
                        <div style="font-size:11px;color:#38bdf8;">CI360 Job ID: ${g(o)}</div>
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
                          📁 ${g(e.title||"Untitled Job")}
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
                  <button type="button" class="ci-360-act-tab ${J==="comments"?"active":""}" data-act-tab="comments">
                    Comments (${A.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${J==="history"?"active":""}" data-act-tab="history">
                    History (${j.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${J==="worklog"?"active":""}" data-act-tab="worklog">
                    Work Log (${O.length})
                  </button>
                </div>

                <!-- A. Comments Tab -->
                ${J==="comments"?`
                  <div class="ci-360-comments-feed">
                    ${A.map(e=>`
                      <div class="ci-360-comment-item">
                        <div class="ci-360-avatar" style="background:#2563eb;">
                          ${(e.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-comment-main">
                          <div class="ci-360-comment-head">
                            <span class="ci-360-comment-author">${g(e.userName)} <span style="font-size:10px;color:#94a3b8;font-weight:400;">(${g(e.userRole)})</span></span>
                            <span class="ci-360-comment-time">${pa(e.createdAt)}</span>
                          </div>
                          <div class="ci-360-comment-body">${Fa(e.content)}</div>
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
                ${J==="history"?`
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
                            <span class="ci-360-comment-author" style="font-size:12px;">${g(e.userName)}</span>
                            <span class="ci-360-comment-time">${pa(e.timestamp)}</span>
                          </div>
                          <div style="font-size:12px;color:#94a3b8;">
                            Changed <strong class="ci-360-history-field">${g(e.field)}</strong>:
                            ${e.from?`<span style="text-decoration:line-through;color:#ef4444;">${g(e.from)}</span> ➔ `:""}
                            <span style="color:#10b981;font-weight:600;">${g(e.to)}</span>
                          </div>
                        </div>
                      </div>
                    `).join("")}
                  </div>
                `:""}

                <!-- C. Work Log Tab -->
                ${J==="worklog"?`
                  <div class="ci-360-worklog-feed">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <span style="font-size:12px;color:#94a3b8;">Total Logged: <strong>${E.loggedHours||0} hrs</strong></span>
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
                            <span class="ci-360-comment-author" style="font-size:12px;">${g(e.userName)} logged <strong style="color:#38bdf8;">${g(e.timeSpent)}</strong></span>
                            <span class="ci-360-comment-time">${pa(e.loggedAt)}</span>
                          </div>
                          ${e.description?`<div class="ci-360-comment-body" style="font-size:12px;">${g(e.description)}</div>`:""}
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
                  ${va.map(e=>{let s=E.status||"To Do";return s==="In Progress"?s="Content":s==="Resolved"?s="Under Review":s==="Closed"&&(s="Ready to Leave"),`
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
                  ${ea.map(e=>`
                    <option value="${e.key}" ${E.priority===e.key?"selected":""}>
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
                      <span class="ci-360-assignee-chip-name" title="${g(e.name)}">${g(e.name)}</span>
                      ${`
                        <button type="button" class="ci-360-assignee-chip-remove btn-remove-assignee" data-user-id="${e.userId}" title="Remove ${g(e.name)}">&times;</button>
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
                    ${l.map(e=>{const s=C.some(b=>b&&b.userId&&String(b.userId)===String(e._id));return`
                        <label class="ci-360-emp-check-item ${s?"selected":""}">
                          <input type="checkbox" class="chk-detail-emp" value="${e._id}" ${s?"checked":""} />
                          <div class="ci-360-avatar" style="width:18px;height:18px;font-size:9px;">${(e.name||"U").slice(0,1).toUpperCase()}</div>
                          <span class="ci-360-emp-name" style="font-size:12px;flex:1;">
                            ${g(e.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${g(e.role)})</span>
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
                    ${(E.reporter?.name||"U").slice(0,1).toUpperCase()}
                  </div>
                  <div>
                    <div style="font-size:12.5px;font-weight:600;color:#f8fafc;">${g(E.reporter?.name||"Staff")}</div>
                    <div style="font-size:11px;color:#94a3b8;">${g(E.reporter?.role||"employee")}</div>
                  </div>
                </div>
              </div>

              <!-- Category -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Category</span>
                <select id="sel-detail-category" class="ci-360-select-field">
                  ${Wt.map(e=>`
                    <option value="${e.key}" ${E.category===e.key?"selected":""}>
                      ${e.icon} ${e.label}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Due Date -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Due Date</span>
                <input type="date" id="inp-detail-duedate" class="ci-360-date-field" value="${E.dueDate?new Date(E.dueDate).toISOString().slice(0,10):""}" />
              </div>

              <!-- Linked Job / Project -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Linked Internal Project / Job</span>
                <select id="sel-detail-job" class="ci-360-select-field">
                  <option value="">None (Workspace General)</option>
                  ${Q.map(e=>`
                    <option value="${e._id}" ${o===e._id.toString()?"selected":""}>
                      📁 ${g(e.title||"Untitled Job")}
                    </option>
                  `).join("")}
                </select>
              </div>

              <!-- Estimated & Logged Time -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Time Tracking</span>
                <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#cbd5e1;">
                  <span>Logged: <strong>${E.loggedHours||0}h</strong></span>
                  <span>/ Est: <input type="number" id="inp-detail-esthours" class="ci-360-est-input" value="${E.estimatedHours||0}" />h</span>
                </div>
              </div>

              <!-- Timestamps -->
              <div style="padding-top:14px;border-top:1px solid #243248;display:flex;flex-direction:column;gap:4px;font-size:11px;color:#64748b;">
                <div>Created: ${new Date(E.createdAt).toLocaleString()}</div>
                <div>Updated: ${new Date(E.updatedAt).toLocaleString()}</div>
                ${E.resolvedAt?`<div style="color:#10b981;">Resolved: ${new Date(E.resolvedAt).toLocaleString()}</div>`:""}
              </div>

              <!-- Actions (Delete - Creator or Superadmin) -->
              ${B?`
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
    `,wt()}function wt(){const v=r.querySelector("#ci-360-modals-root");if(!v||!U)return;const E=v.querySelector("#btn-close-ci-360-modal");E&&(E.onclick=St);const ie=v.querySelector("#ci-360-detail-backdrop");ie&&(ie.onclick=F=>{F.target===ie&&St()});const n=v.querySelector("#inp-detail-title");n&&(n.onchange=async()=>{const F=n.value.trim();if(F)try{U=await ht(`/tickets/${U._id}`,{title:F}),await Ie()}catch(V){$(V.message||"Failed to update title",!0)}});const h=v.querySelector("#btn-toggle-desc-edit");h&&(h.onclick=()=>{ae=!ae,Le()});const w=v.querySelector("#btn-cancel-desc");w&&(w.onclick=()=>{ae=!1,Le()});const S=v.querySelector("#btn-save-desc");S&&(S.onclick=async()=>{const F=v.querySelector("#inp-detail-desc")?.value;try{U=await ht(`/tickets/${U._id}`,{description:F}),ae=!1,Le(),await Ie(),$("Description saved",!1)}catch(V){$(V.message||"Failed to save description",!0)}});const A=v.querySelector("#sel-detail-status");A&&(A.onchange=async F=>{try{const V=await ht(`/tickets/${U._id}/status`,{status:F.target.value});U=V,Le(),await kt(),It(),await Ie();const m=V.status==="Under Review"?"Status changed to Under Review (Default assigned to John)":`Status changed to ${V.status}`;$(m,!1)}catch(V){$(V.message||"Status change failed",!0)}});const j=v.querySelector("#sel-detail-priority");j&&(j.onchange=async F=>{try{U=await ht(`/tickets/${U._id}`,{priority:F.target.value}),Le(),await Ie()}catch(V){$(V.message,!0)}});const O=v.querySelector("#btn-toggle-assignee-picker"),y=v.querySelector("#ci-360-detail-assignee-box"),q=v.querySelector("#btn-close-detail-assignee-box"),N=v.querySelector("#btn-save-detail-assignees");O&&y&&(O.onclick=()=>{const F=y.style.display==="none";y.style.display=F?"block":"none"}),q&&y&&(q.onclick=()=>{y.style.display="none"}),v.querySelectorAll(".chk-detail-emp").forEach(F=>{F.onchange=()=>{F.closest(".ci-360-emp-check-item")?.classList.toggle("selected",F.checked)}}),N&&(N.onclick=async()=>{const F=Array.from(v.querySelectorAll(".chk-detail-emp:checked")).map(V=>V.value);try{N.disabled=!0,U=await ht(`/tickets/${U._id}`,{assigneeIds:F}),Le(),await Ie(),$("Assignees updated!",!1)}catch(V){$(V.message,!0),N.disabled=!1}}),v.querySelectorAll(".btn-remove-assignee").forEach(F=>{F.onclick=async()=>{const V=F.dataset.userId,me=(Array.isArray(U.assignees)&&U.assignees.length>0?U.assignees:U.assignee?.userId?[U.assignee]:[]).filter(fe=>fe&&fe.userId&&String(fe.userId)!==String(V)).map(fe=>String(fe.userId));try{U=await ht(`/tickets/${U._id}`,{assigneeIds:me}),Le(),await Ie(),$("Assignee removed",!1)}catch(fe){$(fe.message,!0)}}});const u=v.querySelector("#sel-detail-category");u&&(u.onchange=async F=>{try{U=await ht(`/tickets/${U._id}`,{category:F.target.value}),Le(),await Ie()}catch(V){$(V.message,!0)}});const B=v.querySelector("#inp-detail-duedate");B&&(B.onchange=async F=>{try{U=await ht(`/tickets/${U._id}`,{dueDate:F.target.value||null}),Le(),await Ie()}catch(V){$(V.message,!0)}});const C=v.querySelector("#sel-detail-job");C&&(C.onchange=async F=>{try{U=await ht(`/tickets/${U._id}`,{jobId:F.target.value||null}),Le(),await Ie(),$(F.target.value?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(V){$(V.message,!0)}});const o=v.querySelector("#btn-toggle-job-link"),i=v.querySelector("#ci-360-job-link-box");o&&i&&(o.onclick=()=>{i.style.display=i.style.display==="none"?"block":"none"});const e=v.querySelector("#btn-cancel-job-link");e&&i&&(e.onclick=()=>{i.style.display="none"});const s=v.querySelector("#btn-save-job-link");s&&(s.onclick=async()=>{const F=v.querySelector("#inp-modal-job-select")?.value||null;try{U=await ht(`/tickets/${U._id}`,{jobId:F}),Le(),await Ie(),$(F?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(V){$(V.message,!0)}});const b=v.querySelector("#btn-unlink-job");b&&(b.onclick=async()=>{if(confirm("Unlink this job from the support ticket?"))try{U=await ht(`/tickets/${U._id}`,{jobId:null}),Le(),await Ie(),$("Job unlinked",!1)}catch(F){$(F.message,!0)}});const x=v.querySelector("#inp-detail-esthours");x&&(x.onchange=async F=>{try{U=await ht(`/tickets/${U._id}`,{estimatedHours:Number(F.target.value)||0})}catch(V){$(V.message,!0)}}),v.querySelectorAll(".cb-subtask-toggle").forEach(F=>{F.onchange=async()=>{const V=F.dataset.subtaskId;try{U=await ht(`/tickets/${U._id}/subtasks/${V}`,{completed:F.checked}),Le(),await Ie()}catch(m){$(m.message,!0)}}}),v.querySelectorAll(".btn-del-subtask").forEach(F=>{F.onclick=async()=>{const V=F.dataset.subtaskId;try{U=await xt(`/tickets/${U._id}/subtasks/${V}`),Le(),await Ie()}catch(m){$(m.message,!0)}}});const c=v.querySelector("#inp-new-subtask"),G=v.querySelector("#btn-add-subtask"),W=async()=>{const F=c?.value.trim();if(F)try{U=await Ae(`/tickets/${U._id}/subtasks`,{title:F}),Le(),await Ie()}catch(V){$(V.message,!0)}};G&&(G.onclick=W),c&&(c.onkeydown=F=>{F.key==="Enter"&&(F.preventDefault(),W())});const M=v.querySelector("#btn-toggle-add-link"),_=v.querySelector("#add-link-form"),re=v.querySelector("#btn-cancel-new-link"),ye=v.querySelector("#btn-save-new-link"),ke=v.querySelector("#inp-new-link-url"),ne=v.querySelector("#inp-new-link-title");M&&_&&(M.onclick=()=>{const F=_.style.display==="none";_.style.display=F?"block":"none",F&&ke&&ke.focus()}),re&&_&&(re.onclick=()=>{_.style.display="none",ke&&(ke.value=""),ne&&(ne.value="")}),ye&&ke&&(ye.onclick=async()=>{const F=ke.value.trim(),V=ne?.value.trim()||"";if(!F){$("Please enter a valid URL link",!0);return}try{ye.disabled=!0,ye.textContent="Saving...",U=await Ae(`/tickets/${U._id}/links`,{url:F,title:V}),Le(),await Ie(),$("Reference link added! 🔗",!1)}catch(m){$(m.message||"Failed to save link",!0),ye.disabled=!1,ye.textContent="Save Link 🔗"}}),v.querySelectorAll(".btn-copy-link").forEach(F=>{F.onclick=()=>{const V=F.dataset.url;V&&(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(V).then(()=>{$("Link copied to clipboard! 📋")}).catch(()=>{$("Link: "+V)}):$("Link: "+V))}}),v.querySelectorAll(".btn-del-link").forEach(F=>{F.onclick=async()=>{const V=F.dataset.linkId;try{U=await xt(`/tickets/${U._id}/links/${V}`),Le(),await Ie(),$("Link removed")}catch(m){$(m.message||"Failed to remove link",!0)}}});const le=v.querySelector("#btn-trigger-detail-upload"),T=v.querySelector("#inp-detail-att-upload"),te=v.querySelector("#detail-att-upload-progress");le&&T&&(le.onclick=F=>{F.preventDefault(),T.click()}),T&&(T.onchange=async()=>{const F=Array.from(T.files||[]);if(T.value="",!!F.length){te&&(te.style.display="block",te.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${F.length} file(s)</strong> in parallel...</span>
              <span id="att-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="att-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{const m=(await Ca(F,me=>{const fe=v.querySelector("#att-prog-pct"),Re=v.querySelector("#att-prog-bar");fe&&(fe.textContent=`${me}%`),Re&&(Re.style.width=`${me}%`)})).map(me=>({name:me.name,url:me.url,size:me.size||0,type:me.type||"application/octet-stream"}));m.length&&(U=await Ae(`/tickets/${U._id}/attachments`,{attachments:m}),Le(),$(`Successfully attached ${m.length} file(s)! 📎`,!1))}catch(V){console.error("Upload error:",V),$(`Upload failed: ${V.message}`,!0)}finally{te&&(te.style.display="none")}}}),v.querySelectorAll(".btn-play-att-video").forEach(F=>{F.onclick=()=>{const V=F.dataset.slot,m=v.querySelector("#"+V);if(m){const me=m.style.display==="none";m.style.display=me?"block":"none",F.textContent=me?"⏸ Close Video":"▶ Play Video";const fe=m.querySelector("video");fe&&me?fe.play().catch(()=>{}):fe&&fe.pause()}}}),v.querySelectorAll(".btn-del-att").forEach(F=>{F.onclick=async()=>{const V=F.dataset.attId;try{U=await xt(`/tickets/${U._id}/attachments/${V}`),Le()}catch(m){$(m.message,!0)}}}),v.querySelectorAll(".ci-360-act-tab").forEach(F=>{F.onclick=()=>{J=F.dataset.actTab,Le()}});const De=v.querySelector("#inp-new-comment"),$e=v.querySelector("#btn-submit-comment");$e&&De&&($e.onclick=async()=>{const F=De.value.trim();if(F)try{$e.disabled=!0,$e.textContent="Saving...",U=await Ae(`/tickets/${U._id}/comments`,{content:F}),Le(),$("Comment added",!1)}catch(V){$(V.message||"Failed to add comment",!0)}finally{$e.disabled=!1}});const Se=v.querySelector("#btn-open-link-dialog"),de=v.querySelector("#ci-360-link-box"),tt=v.querySelector("#btn-cancel-link"),Je=v.querySelector("#btn-submit-link"),at=v.querySelector("#inp-link-target"),zt=v.querySelector("#sel-link-rel");Se&&de&&(Se.onclick=()=>{de.style.display="block"}),tt&&de&&(tt.onclick=()=>{de.style.display="none"}),Je&&de&&(Je.onclick=async()=>{const F=at?.value.trim(),V=zt?.value||"relates to";if(F)try{Je.disabled=!0,U=await Ae(`/tickets/${U._id}/links`,{targetTicketId:F,relationship:V}),Le(),$(`Linked with ${F}`,!1)}catch(m){$(m.message||"Failed to link ticket",!0)}finally{Je.disabled=!1}}),v.querySelectorAll(".btn-del-link").forEach(F=>{F.onclick=async()=>{const V=F.dataset.linkId;try{U=await xt(`/tickets/${U._id}/links/${V}`),Le()}catch(m){$(m.message,!0)}}});const Tt=v.querySelector("#btn-open-worklog-dialog"),ut=v.querySelector("#ci-360-worklog-box"),X=v.querySelector("#btn-cancel-worklog"),Y=v.querySelector("#btn-submit-worklog"),Oe=v.querySelector("#inp-worklog-time"),xe=v.querySelector("#inp-worklog-desc");Tt&&ut&&(Tt.onclick=()=>{ut.style.display="block"}),X&&ut&&(X.onclick=()=>{ut.style.display="none"}),Y&&ut&&(Y.onclick=async()=>{const F=Oe?.value.trim(),V=xe?.value.trim();if(!F){$("Enter time spent (e.g. 2h 30m)",!0);return}try{Y.disabled=!0,U=await Ae(`/tickets/${U._id}/worklogs`,{timeSpent:F,description:V}),Le(),$("Work logged",!1)}catch(m){$(m.message||"Failed to log work",!0)}finally{Y.disabled=!1}});const _e=v.querySelector("#btn-delete-ticket");_e&&(_e.onclick=async()=>{if(confirm(`Are you sure you want to permanently delete ticket ${U.ticketId}?`))try{_e.disabled=!0,await xt(`/tickets/${U._id}`),$(`Ticket ${U.ticketId} deleted`,!1),St(),await kt(),It(),await Ie()}catch(F){$(F.message||"Failed to delete ticket",!0),_e.disabled=!1}})}function St(){U=null,ae=!1;const v=r.querySelector("#ci-360-modals-root");v&&(v.innerHTML="")}function Et(v=null){const E=r.querySelector("#ci-360-modals-root");if(!E)return;const ie=v||(R.jobId&&R.jobId!=="all"?R.jobId:null);E.innerHTML=`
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
                          ${g(i.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${g(i.role)})${e?" — (You)":""}</span>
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
                    <option value="${i._id}" ${ie&&String(ie)===String(i._id)?"selected":""}>
                      📁 ${g(i.title||"Untitled Job")}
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
    `;const n=()=>{E.querySelectorAll(".ci-360-emp-check-item").forEach(i=>{const e=i.querySelector(".chk-create-emp");i.classList.toggle("selected",!!e?.checked)})};E.querySelectorAll(".chk-create-emp").forEach(i=>{i.onchange=n});const h=E.querySelector("#btn-create-assign-self");h&&d&&(h.onclick=()=>{const i=String(d._id||d.id);E.querySelectorAll(".chk-create-emp").forEach(e=>{e.value===i&&(e.checked=!0)}),n()});const w=E.querySelector("#btn-create-clear-assign");w&&(w.onclick=()=>{E.querySelectorAll(".chk-create-emp").forEach(i=>{i.checked=!1}),n()});const S=[],A=E.querySelector("#inp-create-ticket-att"),j=E.querySelector("#create-att-list"),O=E.querySelector("#create-att-count"),y=E.querySelector("#create-att-progress"),q=()=>{O&&(O.textContent=`${S.length} file(s) attached`),j&&(j.innerHTML=S.map((i,e)=>{const s=i.type&&i.type.includes("video")||i.name&&i.name.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
          <div class="ci-360-att-card">
            <div class="ci-360-att-left">
              <span>${s?"🎬":"📎"}</span>
              <div style="display:flex;flex-direction:column;min-width:0;">
                <span class="ci-360-att-name" title="${g(i.name)}">${g(i.name)}</span>
                <span style="font-size:10px;color:#94a3b8;">${$a(i.size)} ${s?"• MP4":""}</span>
              </div>
            </div>
            <button type="button" class="ci-360-att-del btn-del-pending-att" data-idx="${e}" title="Remove">&times;</button>
          </div>
        `}).join(""),j.querySelectorAll(".btn-del-pending-att").forEach(i=>{i.onclick=()=>{S.splice(Number(i.dataset.idx),1),q()}}))};A&&(A.onchange=async()=>{const i=Array.from(A.files||[]);if(A.value="",!!i.length){y&&(y.style.display="block",y.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${i.length} file(s)</strong> in parallel...</span>
              <span id="create-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="create-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{(await Ca(i,s=>{const b=E.querySelector("#create-prog-pct"),x=E.querySelector("#create-prog-bar");b&&(b.textContent=`${s}%`),x&&(x.style.width=`${s}%`)})).forEach(s=>{S.push({name:s.name,url:s.url,size:s.size||0,type:s.type||"application/octet-stream"})}),q()}catch(e){$(`Failed to upload files: ${e.message}`,!0)}finally{y&&(y.style.display="none"),A.value=""}}});const N=()=>{E.innerHTML=""},u=E.querySelector("#btn-close-create-modal");u&&(u.onclick=N);const B=E.querySelector("#btn-cancel-create-ticket");B&&(B.onclick=N);const C=E.querySelector("#ci-360-create-backdrop");C&&(C.onclick=i=>{i.target===C&&N()});const o=E.querySelector("#btn-submit-create-ticket");o&&(o.onclick=async()=>{const i=E.querySelector("#create-ticket-title")?.value.trim(),e=E.querySelector("#create-ticket-desc")?.value.trim(),s=E.querySelector("#create-ticket-cat")?.value||"Task",b=E.querySelector("#create-ticket-pri")?.value||"Medium",c=Array.from(E.querySelectorAll(".chk-create-emp:checked")).map(_=>_.value),G=E.querySelector("#create-ticket-duedate")?.value||null,W=E.querySelector("#create-ticket-job")?.value||null,M=E.querySelector("#create-ticket-url")?.value.trim()||"";if(!i){$("Ticket summary / title is required",!0);return}try{o.disabled=!0,o.textContent="Creating...";const _=await Ae("/tickets",{title:i,description:e,category:s,priority:b,assigneeIds:c,assigneeId:c[0]||null,dueDate:G,jobId:W,linkUrl:M,attachments:S});$(`Ticket ${_.ticketId} created! 🎫`,!1),N(),await kt(),It(),await Ie(),_t(_._id)}catch(_){$(_.message||"Could not create ticket",!0),o.disabled=!1,o.textContent="Create Ticket 🚀"}})}r._openCreateTicketModal=Et,r._openTicketDetailModal=_t,r._setJobFilter=async v=>{R.jobId=v||"all";const E=r.querySelector("#ci-360-filter-job");E&&(E.value=R.jobId),We(),await Ie()}}export{$n as a,Sn as b,wn as i};
