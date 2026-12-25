import{c as Ve,k as $,e as u,A as Ba,B as ft,l as ht,x as Ra,p as Vt,y as Na,z as Sa,m as sa,j as $e,C as Oa,E as Ua,F as $a,G as pa,H as Ca}from"./api-Dmem12zc.js";const Aa={displayName:"Daily Planner",weekStartsOn:1,timezone:"Asia/Kolkata",defaultPriority:"Medium",density:"comfortable",soundEnabled:!0};function Ha(){try{const r=localStorage.getItem("ci360_planner_settings");if(r)return Object.assign({},Aa,JSON.parse(r))}catch{}return Object.assign({},Aa)}function Ga(r){try{localStorage.setItem("ci360_planner_settings",JSON.stringify(r))}catch{}}function it(){const r=new Date,a=r.getFullYear(),t=String(r.getMonth()+1).padStart(2,"0"),d=String(r.getDate()).padStart(2,"0");return`${a}-${t}-${d}`}function ia(r,a){const t=new Date(r+"T00:00:00");t.setDate(t.getDate()+a);const d=t.getFullYear(),k=String(t.getMonth()+1).padStart(2,"0"),f=String(t.getDate()).padStart(2,"0");return`${d}-${k}-${f}`}function Ot(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}):"—"}function Ke(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"}):"—"}function Wa(r){return r?new Date(r+"T00:00:00").toLocaleDateString("en-US",{weekday:"short"}):""}function Xt(r,a=1){const t=new Date(r+"T00:00:00"),d=t.getDay(),k=(d<a?7:0)+d-a,f=new Date(t);f.setDate(t.getDate()-k);const p=[];for(let D=0;D<7;D++){const l=new Date(f);l.setDate(f.getDate()+D);const J=l.getFullYear(),q=String(l.getMonth()+1).padStart(2,"0"),O=String(l.getDate()).padStart(2,"0");p.push(`${J}-${q}-${O}`)}return p}function Ka(){try{const r=window.AudioContext||window.webkitAudioContext;if(!r)return;const a=new r,t=a.currentTime,d=a.createOscillator(),k=a.createGain();d.type="sine",d.frequency.setValueAtTime(523.25,t),d.frequency.exponentialRampToValueAtTime(783.99,t+.15),k.gain.setValueAtTime(.2,t),k.gain.exponentialRampToValueAtTime(.001,t+.35),d.connect(k),k.connect(a.destination),d.start(t),d.stop(t+.35)}catch{}}function kn(r,a={}){const{userRole:t="employee",currentUser:d=null,onNavigate:k=null}=a,f=t==="superadmin"||t==="admin",p=String(t||d?.role||"").toLowerCase()==="superadmin";let D=Ha(),l={selectedDate:it(),viewMode:"daily",filterStatus:"all",searchQuery:"",groupByEmployee:f,collapsedEmployees:{},selectedCategory:"all",selectedPersonnelId:"all",reportPersonnelId:"all",tasks:[],personnelList:[],clientList:[],loading:!1};Va(),J();async function J(){l.loading=!0,q();try{const n=[Ve("/tasks"),Ve("/personnel").catch(()=>[]),Ve("/clients").catch(()=>[])],[h,w,S]=await Promise.all(n);l.tasks=Array.isArray(h)?h:[],w&&(l.personnelList=Array.isArray(w)?w:[]),S&&(l.clientList=Array.isArray(S)?S:[])}catch(n){$("Failed to load planner tasks: "+n.message,!0)}finally{l.loading=!1,oe()}}function q(){r.innerHTML=`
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
    `}function O(n){return l.tasks.filter(h=>{if(h.isDeleted===!0)return!1;if(f&&l.selectedPersonnelId!=="all"){const A=h.personnelId?._id||h.personnelId,L=String(A)===String(l.selectedPersonnelId),N=Array.isArray(h.coOwners)&&h.coOwners.some(y=>{const M=y.personnelId?._id||y.personnelId||y.userId?._id||y.userId;return String(M)===String(l.selectedPersonnelId)});if(!L&&!N)return!1}const w=h.completionDateStr||h.dateStr||(h.dueDate?new Date(h.dueDate).toISOString().slice(0,10):""),S=h.assignedDateStr||(h.assignedDate?new Date(h.assignedDate).toISOString().slice(0,10):"")||(h.createdAt?new Date(h.createdAt).toISOString().slice(0,10):"")||w;if(h.status==="In Progress"){const A=S&&w&&S<=w?S:w||S,L=S&&w&&S<=w?w:S||w;if(A&&L){if(n>=A&&n<=L)return!0}else{if(w&&w===n)return!0;if(S&&S===n)return!0}}return w&&w===n||h.status!=="Completed"&&S&&S===n?!0:!w&&!S?n===it():!1})}function Y(n,h){if(n.status==="Completed")return!1;const w=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):"");return w?w<h:!1}function te(n,h){const w=n.length,S=n.filter(M=>M.status==="Completed").length,A=n.filter(M=>M.status==="In Progress").length,L=n.filter(M=>M.status==="Pending"||M.status==="Todo").length,N=n.filter(M=>Y(M,h)).length,y=w>0?Math.round(S/w*100):0;return{total:w,completed:S,inProgress:A,pending:L,overdue:N,percent:y}}function oe(){const n=it(),h=l.selectedDate===n,w=O(l.selectedDate),S=te(w,n);r.innerHTML=`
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
              <span class="date-text" id="displayDateLabel">${Ot(l.selectedDate)}</span>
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
                    ${u(A.name)} (${u(A.department||A.role||"Team")})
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
          ${Me(w,S)}
        </main>

      </div>
    `,It(),Bt()}function Me(n,h){return l.viewMode==="weekly"?At():l.viewMode==="report"?Ye():ct(n,h)}function ct(n,h){const w=it(),S=l.selectedDate<w;let A=n;if(l.filterStatus==="pending"?A=A.filter(y=>y.status==="Pending"||y.status==="Todo"):l.filterStatus==="in_progress"?A=A.filter(y=>y.status==="In Progress"):l.filterStatus==="completed"?A=A.filter(y=>y.status==="Completed"):l.filterStatus==="overdue"?A=A.filter(y=>Y(y,w)):l.filterStatus==="recent"&&(A=[...n].sort((y,M)=>new Date(M.updatedAt||M.createdAt||0)-new Date(y.updatedAt||y.createdAt||0))),l.searchQuery){const y=l.searchQuery.toLowerCase().trim();A=A.filter(M=>{const B=(M.title||"").toLowerCase(),b=(M.description||"").toLowerCase(),j=(M.category||"").toLowerCase(),C=(M.clientName||"").toLowerCase(),o=(M.personnelId?.name||M.userId?.name||"").toLowerCase(),i=(M.createdByName||M.createdBy?.name||(M.createdBy?.email?M.createdBy.email.split("@")[0]:"")).toLowerCase(),e=Array.isArray(M.coOwners)?M.coOwners.map(g=>(g.name||"").toLowerCase()).join(" "):"",s=(M.clientId?.name||M.jobId?.clientId?.name||"").toLowerCase();return B.includes(y)||b.includes(y)||j.includes(y)||C.includes(y)||o.includes(y)||i.includes(y)||e.includes(y)||s.includes(y)})}l.filterStatus!=="recent"&&A.sort((y,M)=>{if(y.status==="Completed"&&M.status!=="Completed")return 1;if(y.status!=="Completed"&&M.status==="Completed")return-1;const B={Urgent:0,High:1,Medium:2,Low:3};return(B[y.priority]||2)-(B[M.priority]||2)});const L=new Map;A.forEach(y=>{let M="unassigned",B="Unassigned / Team",b="",j="";y.personnelId&&typeof y.personnelId=="object"&&y.personnelId._id?(M=String(y.personnelId._id),B=y.personnelId.name||"Team Member",j=y.personnelId.role||"Personnel",b=y.personnelId.department||""):y.userId&&typeof y.userId=="object"&&y.userId._id?(M=String(y.userId._id),B=y.userId.name||"User",j=y.userId.role||"Member"):(y.createdByName||y.createdBy&&y.createdBy.name)&&(B=y.createdByName||y.createdBy.name,M="creator_"+B.toLowerCase().replace(/[^a-z0-9]/g,"_"),j="Creator"),L.has(M)||L.set(M,{key:M,name:B,department:b,role:j,tasks:[]}),L.get(M).tasks.push(y)});const N=Array.from(L.values()).sort((y,M)=>y.key==="unassigned"?1:M.key==="unassigned"?-1:y.name.localeCompare(M.name));return`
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
              <div class="past-banner-title">Previous Date (${Ke(l.selectedDate)})</div>
              <div class="past-banner-desc">
                Adding new tasks on previous dates is restricted. You can edit existing tasks, adjust completion dates, or mark tasks as completed.
              </div>
            </div>
          </div>
        `:""}

        <!-- Task List or Empty State -->
        <div class="ci360-tasks-container">
          ${A.length===0?vt(S):f&&l.groupByEmployee?`
              <div class="ci360-emp-groups-container">
                ${N.map(y=>{const M=!!l.collapsedEmployees[y.key],B=y.tasks.filter(o=>o.status==="Completed").length,b=y.tasks.filter(o=>o.status==="In Progress").length,j=y.tasks.filter(o=>o.status==="Pending"||o.status==="Todo").length,C=y.tasks.length>0?Math.round(B/y.tasks.length*100):0;return`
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
                          <span class="emp-stat-pill done">${B} done</span>
                          ${b>0?`<span class="emp-stat-pill in-prog">${b} in progress</span>`:""}
                          ${j>0?`<span class="emp-stat-pill pending">${j} pending</span>`:""}
                          <div class="emp-mini-bar-wrap" title="${C}% completed">
                            <div class="emp-mini-bar-fill" style="width:${C}%;"></div>
                          </div>
                        </div>
                      </div>

                      ${M?"":`
                        <div class="ci360-emp-group-body">
                          <div class="ci360-task-list">
                            ${y.tasks.map(o=>qt(o,w)).join("")}
                          </div>
                        </div>
                      `}
                    </div>
                  `}).join("")}
              </div>
            `:`
              <div class="ci360-task-list">
                ${A.map(y=>qt(y,w)).join("")}
              </div>
            `}
        </div>

      </div>
    `}function vt(n=!1){return`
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
    `}function Ct(n,h=""){const w=(n.personnelId?.name||n.userId?.name||"").trim(),S=(n.createdByName||n.createdBy?.name||(n.createdBy?.email?n.createdBy.email.split("@")[0]:"")).trim(),A=String(n.createdBy?.role||"").toLowerCase(),L=A==="superadmin"||A==="admin"||/^super\s*admin$/i.test(S);return w&&L?w:S||w||h}function qt(n,h){const w=n.status==="Completed",S=Y(n,h),A=n.completionDateStr||n.dateStr||(n.dueDate?new Date(n.dueDate).toISOString().slice(0,10):h),L=n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):"")||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):""),N=n.status==="In Progress"&&L&&A&&L!==A,y=`pri-${(n.priority||"medium").toLowerCase()}`,M=`status-${(n.status||"pending").toLowerCase().replace(/\s+/g,"-")}`,B=Ct(n);return`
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
            <span class="ci360-task-title">${u(n.title)}</span>
          </div>

          ${n.description?`
            <div class="ci360-task-desc">${u(n.description)}</div>
          `:""}

          <!-- Metadata Badges -->
          <div class="ci360-task-badges">
            <!-- Priority Badge -->
            <span class="ci360-badge ${y}">
              <span class="badge-dot"></span>
              ${u(n.priority||"Medium")}
            </span>

            <!-- Status Badge -->
            <span class="ci360-badge ${M}">
              ${u(n.status||"Pending")}
            </span>

            <!-- Completion Date / Date Span Badge (Always Visible & Prominent) -->
            ${N?`
              <span class="ci360-badge completion-badge" style="background:rgba(59,130,246,0.15);color:#3b82f6;border-color:rgba(59,130,246,0.3);" title="In Progress from ${Ke(L)} to ${Ke(A)}">
                📅 ${Ke(L)} ➔ Due: ${Ke(A)}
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
            ${B?`
              <span class="ci360-badge creator-badge" title="Created / Added by: ${u(B)}">
                ✍️ Added by: ${u(B)}
              </span>
            `:""}

            <!-- Category (Hide if empty or General) -->
            ${n.category&&n.category.trim()&&!["general","#general"].includes(n.category.trim().toLowerCase())?`
              <span class="ci360-badge category-badge">
                #${u(n.category.replace(/^#/,""))}
              </span>
            `:""}

            <!-- Overdue Warning -->
            ${S?`
              <span class="ci360-badge overdue-badge">
                ⚠️ Past Due
              </span>
            `:""}

            <!-- Superadmin assigned employee name (if different from addedByName) -->
            ${f&&(n.personnelId?.name||n.userId?.name)&&(n.personnelId?.name||n.userId?.name)!==B?`
              <span class="ci360-badge personnel-badge" title="Assigned Employee">
                👤 Assigned: ${u(n.personnelId?.name||n.userId?.name)}
              </span>
            `:""}

            <!-- Co-Owners Badge (Multiple People) -->
            ${Array.isArray(n.coOwners)&&n.coOwners.length>0?`
              <span class="ci360-badge coowner-badge" style="background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);" title="Co-Owners: ${n.coOwners.map(b=>b.name).filter(Boolean).join(", ")}">
                👥 Co-Owners: ${u(n.coOwners.map(b=>b.name).filter(Boolean).join(", "))}
              </span>
            `:""}

            <!-- Client Badge -->
            ${n.clientName||n.clientId?.name||n.jobId?.clientId?.name?`
              <span class="ci360-badge client-badge" style="background:rgba(16,185,129,0.1);color:#10b981;border:1px solid rgba(16,185,129,0.25);" title="Client: ${u(n.clientName||n.clientId?.name||n.jobId?.clientId?.name)}">
                🏢 ${u(n.clientName||n.clientId?.name||n.jobId?.clientId?.name)}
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
                <div class="ci360-att-thumb-box btn-preview-task-att" data-url="${u(b.url)}" data-name="${u(b.name)}" title="${u(b.name)}">
                  <img src="${u(b.url)}" alt="${u(b.name)}" loading="lazy" />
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
    `}function At(){const n=Xt(l.selectedDate,D.weekStartsOn),h=Ke(n[0]),w=Ke(n[6]),S=it(),A=n.flatMap(M=>O(M)),L=new Map;A.forEach(M=>{const B=M._id?String(M._id):JSON.stringify(M);L.set(B,M)});const N=Array.from(L.values()),y=te(N,S);return`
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
          ${n.map(M=>{const B=M===S,b=M===l.selectedDate,j=O(M),C=te(j,S),o=new Date(M+"T00:00:00"),i=o.toLocaleDateString("en-US",{weekday:"short"}),e=o.toLocaleDateString("en-US",{weekday:"long"}),s=o.toLocaleDateString("en-US",{month:"short"}),g=o.getDate();return`
              <div class="ci360-weekly-day-card ${B?"is-today":""} ${b?"is-selected":""}" data-date="${M}">
                
                <!-- Day Card Header -->
                <div class="weekly-day-header ${B?"today-banner":""}">
                  <div class="day-badge-box">
                    <span class="day-badge-name">${i}</span>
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
                  ${j.length===0?`
                    <div class="weekly-empty-state">
                      <span>No tasks scheduled</span>
                    </div>
                  `:j.map(x=>{const c=x.status==="Completed",W=(x.priority||"medium").toLowerCase(),K=x.priority?x.priority.charAt(0).toUpperCase()+x.priority.slice(1).toLowerCase():"Medium";return`
                      <div class="weekly-task-item ${c?"done":""}" data-id="${x._id}">
                        <button type="button" class="weekly-check-btn ${c?"checked":""}" data-action="toggle" data-id="${x._id}" title="Mark ${c?"Incomplete":"Complete"}">
                          ${c?`
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
                              <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                          `:""}
                        </button>
                        <span class="weekly-task-title ${c?"strike":""}" data-action="edit" data-id="${x._id}" title="${u(x.title)}">
                          ${u(x.title)}
                        </span>
                        <span class="weekly-pri-badge pri-${W}">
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
    `}function Ye(){const n=Xt(l.selectedDate,D.weekStartsOn),h=Ot(n[0]),w=Ot(n[6]),S=it(),A=l.reportPersonnelId||"all",L=l.personnelList.find(o=>String(o._id)===String(A)),N=L?L.name:"",y=l.tasks.filter(o=>{if(o.isDeleted===!0)return!1;const i=o.completionDateStr||o.dateStr||(o.dueDate?new Date(o.dueDate).toISOString().slice(0,10):""),e=o.assignedDateStr||(o.assignedDate?new Date(o.assignedDate).toISOString().slice(0,10):"")||i;if(!(o.status==="In Progress"&&e&&i?n.some(g=>g>=e&&g<=i):n.includes(i)||n.includes(e)))return!1;if(A!=="all"){const g=String(o.personnelId?._id||o.personnelId||""),x=Array.isArray(o.coOwners)&&o.coOwners.some(c=>String(c.personnelId?._id||c.personnelId||c.userId?._id||c.userId||"")===String(A));return g===String(A)||x}return!0}),M=y.length,B=y.filter(o=>o.status==="Completed").length,b=y.filter(o=>o.status==="In Progress").length,j=M>0?Math.round(B/M*100):0,C={Urgent:0,High:0,Medium:0,Low:0};return y.forEach(o=>{const i=o.priority||"Medium";C[i]!==void 0&&C[i]++}),`
      <div class="ci360-report-section">
        
        <div class="ci360-report-banner" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div>
            <h2 style="font-size:22px;margin:0 0 4px">Weekly Productivity Report</h2>
            <div style="font-size:13px;color:var(--text-3);display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span>Week Period: ${h} – ${w}</span>
              ${A!=="all"&&N?`
                <span class="badge blue" style="font-size:11.5px;padding:2px 8px;font-weight:700;">👤 Employee: ${u(N)}</span>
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
            <span class="value" style="font-size:28px;color:var(--green-500)">${B}</span>
          </div>
          <div class="card kpi">
            <span class="label">In Progress</span>
            <span class="value" style="font-size:28px;color:var(--amber-500)">${b}</span>
          </div>
          <div class="card kpi">
            <span class="label">Weekly Completion</span>
            <span class="value" style="font-size:28px;color:var(--brand-600)">${j}%</span>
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
                ${n.map(o=>{const i=O(o),e=te(i,S);return`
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
    `}function It(){const n=document.getElementById("btnViewDaily"),h=document.getElementById("btnViewWeekly"),w=document.getElementById("btnViewReport");n&&(n.onclick=()=>{l.viewMode="daily",oe()}),h&&(h.onclick=()=>{l.viewMode="weekly",oe()}),w&&(w.onclick=()=>{l.viewMode="report",oe()});const S=document.getElementById("btnPrevDay"),A=document.getElementById("btnNextDay"),L=document.getElementById("btnJumpToday"),N=document.getElementById("hiddenDateInput"),y=document.getElementById("datePickerBadge");S&&(S.onclick=()=>{l.selectedDate=ia(l.selectedDate,-1),oe()}),A&&(A.onclick=()=>{l.selectedDate=ia(l.selectedDate,1),oe()}),L&&(L.onclick=()=>{l.selectedDate=it(),oe()}),y&&N&&(y.onclick=()=>{try{typeof N.showPicker=="function"?N.showPicker():N.focus()}catch{N.focus()}},N.onchange=c=>{c.target.value&&(l.selectedDate=c.target.value,oe())});const M=document.getElementById("admTeamSelect");M&&(M.onchange=c=>{l.selectedPersonnelId=c.target.value,oe()});const B=document.getElementById("btnOpenAddTaskModal");B&&(B.onclick=()=>{if(!p&&l.selectedDate<it()){$("Cannot add tasks on previous dates. Please select Today or a future date to schedule a new task.",!0);return}Ge()});const b=document.getElementById("btnOpenRecentModal");b&&(b.onclick=()=>{Ce()});const j=document.getElementById("btnPlannerActionsMenu"),C=document.getElementById("plannerActionsDropdown");j&&C&&(j.onclick=c=>{c.stopPropagation(),C.classList.toggle("hidden")},document.addEventListener("click",c=>{!C.contains(c.target)&&c.target!==j&&C.classList.add("hidden")}));const o=document.getElementById("btnActionImport");o&&(o.onclick=()=>{C?.classList.add("hidden"),Dt()});const i=document.getElementById("btnActionExportPng");i&&(i.onclick=()=>{C?.classList.add("hidden"),ze()});const e=document.getElementById("btnActionExportPdf");e&&(e.onclick=()=>{C?.classList.add("hidden"),kt()});const s=document.getElementById("btnActionAdminReport");s&&(s.onclick=()=>{C?.classList.add("hidden"),_t()});const g=document.getElementById("btnActionBackup");g&&(g.onclick=()=>{C?.classList.add("hidden"),E()});const x=document.getElementById("btnActionSettings");x&&(x.onclick=()=>{C?.classList.add("hidden"),ne()})}function Bt(n){if(l.viewMode==="daily"){document.querySelectorAll(".filter-pill").forEach(e=>{e.onclick=()=>{l.filterStatus=e.dataset.f,oe()}});const h=document.getElementById("plannerTaskSearchInp");h&&(h.oninput=e=>{const s=e.target.value;l.searchQuery=s;const g=e.target.selectionStart;oe();const x=document.getElementById("plannerTaskSearchInp");if(x&&(x.focus(),g!==null))try{x.setSelectionRange(g,g)}catch{}});const w=document.getElementById("btnClearSearch");w&&(w.onclick=()=>{l.searchQuery="",oe()});const S=document.getElementById("btnFocusAddTask");S&&(S.onclick=()=>{Ge(null,l.selectedDate)});const A=document.getElementById("btnEmptyStateAddTask");A&&(A.onclick=()=>{Ge(null,l.selectedDate)});const L=document.getElementById("quickAddTitleInp"),N=document.getElementById("quickAddCompletionDate"),y=document.getElementById("quickAddPriority"),M=document.getElementById("quickAddCategory"),B=document.getElementById("btnQuickAddSubmit"),b=async()=>{const e=it();if(!p&&l.selectedDate<e){$("Cannot add tasks on previous dates. You can only view, edit, or mark existing tasks complete.",!0);return}const s=(L?.value||"").trim();if(!s){$("Please enter a task title",!0),L?.focus();return}const g=(N?.value||"").trim()||l.selectedDate;if(!p&&g<e){$("Cannot set completion date on a previous date.",!0);return}try{const x={title:s,assignedDate:l.selectedDate,assignedDateStr:l.selectedDate,dateStr:g,completionDate:g,completionDateStr:g,dueDate:g,priority:y?.value||D.defaultPriority,category:M?.value&&!["general","#general"].includes(M.value.toLowerCase())?M.value:"",status:"Pending"};if(f){const W=document.getElementById("quickAddAssignee")?.value;W==="all"?(x.assignAll=!0,x.personnelId="all"):W==="me"||!W?x.personnelId=null:W?x.personnelId=W:l.selectedPersonnelId!=="all"&&(x.personnelId=l.selectedPersonnelId)}const c=await $e("/tasks",x);l.tasks.unshift(c),$("Task added to today's focus! ✨"),L&&(L.value="",L.focus()),oe()}catch(x){$(x.message,!0)}};B&&(B.onclick=b),L&&(L.onkeydown=e=>{e.key==="Enter"&&b()}),document.querySelectorAll('[data-action="toggle-emp-group"]').forEach(e=>{e.onclick=()=>{const s=e.dataset.empKey;l.collapsedEmployees[s]=!l.collapsedEmployees[s],oe()}});const j=document.getElementById("btnToggleEmpGrouping");j&&(j.onclick=()=>{l.groupByEmployee=!l.groupByEmployee,oe()});const C=document.getElementById("btnExpandAllEmp");C&&(C.onclick=()=>{l.collapsedEmployees={},oe()});const o=document.getElementById("btnCollapseAllEmp");o&&(o.onclick=()=>{document.querySelectorAll(".ci360-emp-group-card").forEach(e=>{const s=e.dataset.empKey;s&&(l.collapsedEmployees[s]=!0)}),oe()});const i=document.getElementById("btnEmptyStateImport");i&&(i.onclick=()=>Dt())}if(l.viewMode==="weekly"){const h=document.getElementById("btnPrevWeek"),w=document.getElementById("btnNextWeek"),S=document.getElementById("btnThisWeek");h&&(h.onclick=()=>{l.selectedDate=ia(l.selectedDate,-7),oe()}),w&&(w.onclick=()=>{l.selectedDate=ia(l.selectedDate,7),oe()}),S&&(S.onclick=()=>{l.selectedDate=it(),oe()}),document.querySelectorAll(".day-col-header").forEach(A=>{A.onclick=()=>{l.selectedDate=A.dataset.date,l.viewMode="daily",oe()}}),document.querySelectorAll('[data-action="add-day"]').forEach(A=>{A.onclick=()=>{Ge(null,A.dataset.date)}})}if(l.viewMode==="report"){const h=document.getElementById("selectWeeklyReportEmployee");h&&(h.onchange=A=>{l.reportPersonnelId=A.target.value,oe()});const w=document.getElementById("btnDownloadWeeklyPdf");w&&(w.onclick=()=>kt({personnelId:l.reportPersonnelId||"all"}));const S=document.getElementById("btnOpenAdminReportModal");S&&(S.onclick=()=>_t())}r.querySelectorAll('[data-action="toggle"]').forEach(h=>{h.onclick=async w=>{w.stopPropagation();const S=h.dataset.id;await pt(S)}}),r.querySelectorAll('[data-action="edit"]').forEach(h=>{h.onclick=w=>{w.stopPropagation();const S=h.dataset.id,A=l.tasks.find(L=>L._id===S);A&&Ge(A)}}),r.querySelectorAll('[data-action="delete"]').forEach(h=>{h.onclick=async w=>{w.stopPropagation();const S=h.dataset.id;await Ft(S)}}),r.querySelectorAll(".btn-preview-task-att").forEach(h=>{h.onclick=w=>{w.stopPropagation();const S=h.dataset.url,A=h.dataset.name;S&&Ba({url:S,name:A})}}),r.querySelectorAll(".btn-view-task-atts").forEach(h=>{h.onclick=w=>{w.stopPropagation();const S=h.dataset.id,A=l.tasks.find(L=>L._id===S);A&&Ge(A)}})}async function pt(n){const h=l.tasks.find(S=>S._id===n);if(!h)return;const w=h.status!=="Completed";try{const S=await ft(`/tasks/${n}/toggle`,{}),A=l.tasks.findIndex(L=>L._id===n);A!==-1&&(l.tasks[A]=S),w?(D.soundEnabled&&Ka(),$("Task marked as completed! 🎉")):$("Task reopened as pending."),oe()}catch(S){$(S.message,!0)}}async function Ft(n){const h=l.tasks.find(w=>w._id===n);if(h&&confirm(`Are you sure you want to remove "${h.title}" from your planner?
(It will be safely retained in the database archive.)`))try{await ht(`/tasks/${n}`),l.tasks=l.tasks.filter(w=>w._id!==n),$("Task removed from planner (safely stored in database archive)"),oe()}catch(w){$(w.message,!0)}}function He(n,h){const w=document.querySelector(".ci360-emoji-palette");if(w){const g=w._ownerBtn===n;if(w.remove(),g)return}const S=[{name:"Smileys & Emotions",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","🥲","🥹","😊","😇","🙂","🙃","😉","😌","😍","🥰","😘","😗","😙","😚","😋","😛","😝","😜","🤪","🤨","🧐","🤓","😎","🥸","🤩","🥳","😏","😒","😞","😔","😟","😕","🙁","☹️","😣","😖","😫","😩","🥺","😢","😭","😤","😠","😡","🤬","🤯","😳","🥵","🥶","😱","😨","😰","😥","😓","🤗","🤔","🫣","🤭","🫢","🫡","🤫","🤥","😶","🫥","😐","😑","😬","🙄","😯","😦","😧","😮","😲","🥱","😴","🤤","😪","😵","😵‍💫","🤐","🥴","🤢","🤮","🤧","😷","🤒","🤕","🤑","🤠","😈","👿","👹","👺","🤡","💩","👻","💀","☠️","👽","👾","🤖","🎃"]},{name:"Hands & People",icon:"👋",emojis:["👋","🤚","🖐️","✋","🖖","🫱","🫲","🫳","🫴","👌","🤌","🤏","✌️","🤞","🫰","🤟","🤘","🤙","👈","👉","👆","🖕","👇","☝️","🫵","👍","👎","✊","👊","🤛","🤜","👏","🙌","🫶","👐","🤲","🤝","🙏","✍️","💅","🤳","💪","🦾","🦵","🦶","👂","🦻","👃","🧠","🫀","🫁","🦷","🦴","👀","👁️","👅","👄","🫦","👶","🧒","👦","👧","🧑","👨","👩","🧓","👴","👵","🙋","💁","🙅","🙆","🙇","🤦","🤷","👮","🕵️","💂","🥷","👷","🤴","👸","👳","👲","🧕","🤵","👰","🤰","🤱","👼","🎅","🤶","🦸","🦹","🧙","🧚","🧛","🧜","🧝","🧞","🧟"]},{name:"Hearts & Expressions",icon:"❤️",emojis:["❤️","🩷","🧡","💛","💚","💙","🩵","💜","🤎","🖤","🩶","🤍","💔","❤️‍🔥","❤️‍🩹","❣️","💕","💞","💓","💗","💖","💘","💝","💟","💋","💌","💯","💢","💥","💫","💦","💨","🕳️","💣","💬","👁️‍🗨️","🗨️","🗯️","💭","💤"]},{name:"Animals & Nature",icon:"🐶",emojis:["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐻‍❄️","🐨","🐯","🦁","🐮","🐷","🐽","🐸","🐵","🙈","🙉","🙊","🐒","🐔","🐧","🐦","🐤","🐣","🐥","🦆","🦅","🦉","🦇","🐺","🐗","🐴","🦄","🐝","🪱","🐛","🦋","🐌","🐞","🐜","🪰","🪲","🪳","🦟","🦗","🕷️","🕸️","🐢","🐍","🦎","🦖","🦕","🐙","🦑","🦐","🦞","🦀","🐡","🐠","🐟","🐬","🐳","🐋","🦈","🦭","🐊","🐅","🐆","🦓","🦍","🦧","🐘","🦛","🦏","🐪","🐫","🦒","🦘","🦬","🐃","🐂","🐄","🐎","🐖","🐏","🐑","🦙","🐐","🦌","🐕","🐩","🦮","🐈","🪶","🐓","🦃","🦤","🦚","🦜","🦢","🦩","🕊️","🐇","🦝","🦨","🦡","🦫","🦦","🦥","🐁","🐀","🐿️","🦔","🐾","🌲","🌳","🌴","🌵","🌾","🌿","☘️","🍀","🍁","🍂","🍃","🌸","🌺","🌻","🌹","🥀","🌷","🌼","💐","🍄","🌍","🌎","🌏","🌑","🌒","🌓","🌔","🌕","🌖","🌗","🌘","🌙","🌚","🌛","🌜","☀️","🌞","⭐","🌟","🌠","☁️","⛅","⛈️","🌧️","🌩️","🌈","⚡","❄️","🔥","💧","🌊"]},{name:"Food & Drink",icon:"🍔",emojis:["🍏","🍎","🍐","🍊","🍋","🍌","🍉","🍇","🍓","🫐","🍈","🍒","🍑","🥭","🍍","🥥","🥝","🍅","🍆","🥑","🥦","🥬","🥒","🌶️","🫑","🌽","🥕","🫒","🧄","🧅","🥔","🍠","🥐","🥯","🍞","🥖","🥨","🧀","🥚","🍳","🧈","🥞","🧇","🥓","🥩","🍗","🍖","🦴","🌭","🍔","🍟","🍕","🫓","🥪","🥙","🧆","🌮","🌯","🫔","🥗","🥘","🫕","🥫","🍝","🍜","🍲","🍛","🍣","🍱","🥟","🦪","🍤","🍙","🍚","🍘","🍥","🥠","🥮","🍢","🍡","🍧","🍨","🍦","🥧","🧁","🍰","🎂","🍮","🍭","🍬","🍫","🍿","🍩","🍪","🌰","🥜","🍯","🥛","🍼","🫖","☕","🍵","🧃","🥤","🧋","🍶","🍺","🍻","🥂","🍷","🥃","🍸","🍹","🧉","🍾","🧊"]},{name:"Activities & Celebration",icon:"🎉",emojis:["⚽","🏀","🏈","⚾","🥎","🎾","🏐","🏉","🥏","🎱","🪀","🏓","🏸","🏒","🏑","🥍","🏏","🪃","🥅","⛳","🪁","🏹","🎣","🤿","🥊","🥋","🎽","🛹","🛼","🛷","⛸️","🥌","🎿","⛷️","🏂","🪂","🏋️","🤼","🤸","⛹️","🤺","🏇","🧘","🏄","🏊","🤽","🚣","🧗","🚴","🏆","🥇","🥈","🥉","🏅","🎖️","🏵️","🎗️","🎫","🎟️","🎪","🤹","🎭","🩰","🎨","🎬","🎤","🎧","🎼","🎹","🥁","🪘","🎷","🎺","🎸","🪕","🎻","🎲","♟️","🎯","🎳","🎮","🎰","🧩","🎉","🎊","🎈","🎁","🎀","🪅","🪩"]},{name:"Work & Objects",icon:"🚀",emojis:["🚀","✈️","🚗","🚕","🚌","🏠","🏢","⌚","📱","💻","⌨️","🖥️","🖨️","🖱️","💾","📷","📹","🎥","📞","📺","🎙️","⏱️","⏰","🕰️","⌛","⏳","🔋","🔌","💡","🔦","🕯️","💸","💵","🪙","💰","💳","💎","⚖️","🧰","🔧","🔨","🛠️","⚙️","🧲","🔑","🗝️","🚪","🛍️","🛒","✉️","📧","📨","📩","📤","📥","📦","📮","✏️","✒️","🖋️","🖊️","🖌️","🖍️","📝","💼","📁","📂","🗂️","📅","📆","🗒️","🗓️","📇","📈","📉","📊","📋","📌","📍","📎","🖇️","📏","📐","✂️","🗃️","🗄️","🗑️","🔒","🔓","🔐"]},{name:"Symbols & Flags",icon:"✅",emojis:["✅","☑️","✔️","❌","❎","⚠️","❗","❕","❓","❔","‼️","⁉️","➕","➖","➗","✖️","♾️","💲","💱","™️","©️","®️","〰️","➰","➿","🔚","🔙","🔛","🔝","🔜","🔴","🟠","🟡","🟢","🔵","🟣","⚫","⚪","🟤","🔺","🔻","🔸","🔹","🔶","🔷","🔳","🔲","▪️","▫️","◼️","◻️","🟥","🟧","🟨","🟩","🟦","🟪","⬛","⬜","🟫","🔊","🔇","🔉","📢","📣","🔔","🔕","♠️","♣️","♥️","♦️","🃏","🕐","🕑","🕒","🕓","🕔","🕕","🕖","🕗","🕘","🕙","🕚","🕛","🏳️","🏴","🏁","🚩","🏳️‍🌈","🏳️‍⚧️","🇮🇳","🇺🇸","🇬🇧","🇦🇪","🇸🇬","🇨🇦","🇦🇺","🇩🇪","🇫🇷","🇯🇵"]}],A={"😢":"cry sad tear","😭":"cry sobbing crying loud tears","🥹":"cry happy tear holding back","😿":"cry cat sad","😥":"sad sweat relieved","😰":"anxious sweat","😔":"sad pensive","😞":"disappointed sad","💔":"broken heart sad","🖕":"middle finger fuck rude hand","👍":"thumbs up ok good yes","👎":"thumbs down bad no","🙏":"pray please thanks namaste","👏":"clap applause","🙌":"hands celebrate","💪":"muscle strong gym","😂":"laugh joy funny lol","🤣":"rofl laugh funny","😀":"smile happy grin","😍":"love heart eyes","🥰":"love hearts","😘":"kiss love","😎":"cool sunglasses","😡":"angry mad rage","🤬":"swear angry curse","😠":"angry","🤯":"mind blown","🥳":"party celebrate birthday","🔥":"fire hot lit","🚀":"rocket launch fast","✅":"check done yes complete","❌":"cross no wrong cancel","⚠️":"warning alert","❤️":"heart love red","💯":"100 hundred perfect","🎉":"party celebrate","☕":"coffee tea break","💼":"work briefcase office","📌":"pin note","📝":"note write memo","📅":"calendar date schedule","⏰":"alarm clock time","💰":"money bag cash","🇮🇳":"india flag","🇺🇸":"usa flag"};let L=0,N="";const y=document.createElement("div");y.className="ci360-emoji-palette",y._ownerBtn=n;function M(){const g=N.trim().toLowerCase();return g?Array.from(new Set(S.flatMap(c=>c.emojis))).filter(c=>{const W=A[c]||"",K=S.some(z=>z.emojis.includes(c)&&z.name.toLowerCase().includes(g));return W.includes(g)||K||c===g}):S[L].emojis}function B(){const g=y.querySelector(".ci360-emoji-grid");if(!g)return;const x=M();g.innerHTML=x.length?x.map(c=>`<button type="button" class="ci360-emoji-cell" data-emoji="${c}">${c}</button>`).join(""):'<div style="grid-column:1/-1;text-align:center;padding:16px;font-size:12px;color:var(--text-3);">No matching emoji</div>',g.querySelectorAll(".ci360-emoji-cell").forEach(c=>{c.onclick=W=>{W.stopPropagation();const K=c.dataset.emoji;if(h&&K){const z=h.value||"",_=typeof h.selectionStart=="number"?h.selectionStart:z.length,re=typeof h.selectionEnd=="number"?h.selectionEnd:z.length;h.value=z.slice(0,_)+K+z.slice(re);const fe=_+K.length;h.focus(),typeof h.setSelectionRange=="function"&&h.setSelectionRange(fe,fe)}y.remove(),document.removeEventListener("mousedown",s)}})}function b(){y.innerHTML=`
        <div style="margin-bottom:6px;">
          <input type="text" class="ci360-emoji-search input" placeholder="Search emoji (e.g. cry, middle, fire)..." value="${u(N)}" style="width:100%;padding:5px 8px;font-size:12px;" />
        </div>
        <div class="ci360-emoji-tabs">
          ${S.map((x,c)=>`
            <button type="button" class="ci360-emoji-tab ${!N&&c===L?"active":""}" data-cat="${c}" title="${x.name}">${x.icon}</button>
          `).join("")}
        </div>
        <div class="ci360-emoji-grid"></div>
      `;const g=y.querySelector(".ci360-emoji-search");g&&(g.oninput=x=>{N=x.target.value,y.querySelectorAll(".ci360-emoji-tab").forEach((c,W)=>{c.classList.toggle("active",!N.trim()&&W===L)}),B()}),y.querySelectorAll(".ci360-emoji-tab").forEach(x=>{x.onclick=c=>{c.stopPropagation(),N="",g&&(g.value=""),L=Number(x.dataset.cat)||0,y.querySelectorAll(".ci360-emoji-tab").forEach((W,K)=>{W.classList.toggle("active",K===L)}),B()}}),B()}b(),document.body.appendChild(y);const j=n.getBoundingClientRect(),C=310,o=290;let i=j.right-C;i<10&&(i=10),i+C>window.innerWidth-10&&(i=window.innerWidth-C-10);let e=j.bottom+6;e+o>window.innerHeight-10&&(e=Math.max(10,j.top-o-6)),y.style.left=`${i}px`,y.style.top=`${e}px`;function s(g){!y.contains(g.target)&&g.target!==n&&!n.contains(g.target)&&(y.remove(),document.removeEventListener("mousedown",s))}setTimeout(()=>document.addEventListener("mousedown",s),0)}function Ge(n=null,h=null){const w=!!n,S=it(),A=n?n.assignedDateStr||(n.assignedDate?new Date(n.assignedDate).toISOString().slice(0,10):"")||n.dateStr||(n.createdAt?new Date(n.createdAt).toISOString().slice(0,10):l.selectedDate):h&&h>=S?h:l.selectedDate>=S?l.selectedDate:S;n?n.completionDateStr||n.dueDate&&new Date(n.dueDate).toISOString().slice(0,10):h&&h>=S||l.selectedDate>=S&&l.selectedDate;const L=`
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
              <input type="text" id="taskTitle" class="input" placeholder="e.g. Prepare client deck for review" value="${u(n?.title||"")}" style="padding-right:40px;" required autofocus>
              <button type="button" id="btnTaskTitleEmoji" class="ci360-emoji-btn" title="Add Emoji to Task Title">😀</button>
            </div>
          </div>

          <!-- Description -->
          <div class="form-group">
            <label for="taskDesc">Description / Notes</label>
            <div class="ci360-emoji-input-wrap">
              <textarea id="taskDesc" class="input" rows="3" placeholder="Key deliverables, context, or checklist details..." style="padding-right:40px;">${u(n?.description||"")}</textarea>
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
              <input type="text" id="taskClientName" class="input" list="clientOptions" placeholder="Enter or select client name..." value="${u(n?.clientName||(n?.category&&n.category!=="General"?n.category:""))}">
              <datalist id="clientOptions">
                ${(l.clientList||[]).map(F=>`<option value="${u(F.name)}">`).join("")}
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
                ${l.personnelList.map(F=>{const Z=n?.personnelId?._id===F._id||n?.personnelId===F._id;return`<option value="${F._id}" ${Z?"selected":""}>👤 ${u(F.name)} (${u(F.department||F.role||"Member")})</option>`}).join("")}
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
              ${l.personnelList.map(F=>`
                <option value="${F._id}">+ 👤 ${u(F.name)} (${u(F.department||F.role||"Member")})</option>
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
    `,N=Vt(L),y=N.querySelector("#taskForm"),M=N.querySelector("#btnModalClose"),B=N.querySelector("#btnCancelModal"),b=N.querySelector("#btnModalDeleteTask"),j=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(F=>F.remove()),N.remove()};M&&(M.onclick=j),B&&(B.onclick=j);const C=N.querySelector("#taskTitle"),o=N.querySelector("#taskDesc"),i=N.querySelector("#btnTaskTitleEmoji"),e=N.querySelector("#btnTaskDescEmoji");i&&C&&(i.onclick=F=>{F.preventDefault(),F.stopPropagation(),He(i,C)}),e&&o&&(e.onclick=F=>{F.preventDefault(),F.stopPropagation(),He(e,o)}),b&&n&&(b.onclick=async()=>{j(),await Ft(n._id)});let s=[];n&&Array.isArray(n.coOwners)&&(s=n.coOwners.map(F=>({personnelId:F.personnelId?._id||F.personnelId||null,userId:F.userId?._id||F.userId||null,name:F.name||F.personnelId?.name||"",role:F.role||F.personnelId?.role||"",department:F.department||F.personnelId?.department||""})).filter(F=>F.personnelId||F.name));const g=N.querySelector("#coOwnersSelectedContainer"),x=N.querySelector("#taskCoOwnerSelect"),c=N.querySelector("#taskCoOwnerSearchInput"),W=N.querySelector("#taskCoOwnerClearBtn"),K=N.querySelector("#taskCoOwnerDropdownResults"),z=N.querySelector("#coOwnersCountBadge"),_=()=>{z&&(s.length>0?(z.textContent=String(s.length),z.style.display="inline-block"):z.style.display="none")},re=F=>{if(!F||!F._id)return;s.some(Ae=>String(Ae.personnelId)===String(F._id))||(s.push({personnelId:F._id,name:F.name,role:F.role||"",department:F.department||""}),fe()),c&&(c.value="",W&&(W.style.display="none"),he(""),c.focus())},fe=()=>{if(g){if(_(),s.length===0){g.innerHTML='<span style="font-size:11.5px;color:var(--text-4);font-style:italic;">No co-owners added yet</span>';return}g.innerHTML=s.map((F,Z)=>`
        <span class="co-owner-chip" style="display:inline-flex;align-items:center;gap:6px;background:rgba(0,112,243,0.12);color:var(--accent);border:1px solid rgba(0,112,243,0.25);border-radius:16px;padding:3px 10px;font-size:12px;font-weight:600;">
          👤 ${u(F.name)}
          <button type="button" class="btn-remove-co" data-idx="${Z}" style="background:transparent;border:none;color:var(--accent);cursor:pointer;font-size:14px;line-height:1;padding:0;margin-left:2px;font-weight:bold;" title="Remove co-owner">×</button>
        </span>
      `).join(""),g.querySelectorAll(".btn-remove-co").forEach(F=>{F.onclick=()=>{const Z=parseInt(F.dataset.idx,10);s.splice(Z,1),fe(),K&&K.style.display!=="none"&&he(c?c.value:"")}})}},he=(F="")=>{if(!K)return;const Z=(F||"").toLowerCase().trim(),Ae=Array.isArray(l.personnelList)?l.personnelList:[],ke=Ae.filter(ie=>{if(!Z)return!0;const Le=(ie.name||"").toLowerCase(),tt=(ie.department||"").toLowerCase(),Je=(ie.role||"").toLowerCase(),at=(ie.email||"").toLowerCase();return Le.includes(Z)||tt.includes(Z)||Je.includes(Z)||at.includes(Z)});if(ke.length===0){K.innerHTML=`
          <div style="padding:14px 16px;font-size:12px;color:var(--text-3);text-align:center;">
            🔍 No team members found matching "<strong>${u(Z)}</strong>"
          </div>
        `,K.style.display="block";return}K.innerHTML=ke.map(ie=>{const Le=s.some(Je=>String(Je.personnelId)===String(ie._id)),tt=(ie.name||"U").charAt(0).toUpperCase();return`
          <div class="co-owner-result-item ${Le?"already-added":""}" data-id="${ie._id}">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">
              <span style="width:26px;height:26px;border-radius:50%;background:rgba(0,112,243,0.12);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;">
                ${tt}
              </span>
              <div style="min-width:0;flex:1;">
                <div style="font-weight:600;font-size:12.5px;color:var(--text-1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                  ${u(ie.name)}
                </div>
                <div style="font-size:11px;color:var(--text-3);">
                  ${u(ie.department||ie.role||"Member")}
                </div>
              </div>
            </div>
            <div style="flex-shrink:0;">
              ${Le?`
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
        `}).join(""),K.querySelectorAll(".co-owner-result-item:not(.already-added)").forEach(ie=>{ie.onclick=Le=>{Le.stopPropagation();const tt=ie.dataset.id,Je=Ae.find(at=>String(at._id)===String(tt));Je&&re(Je)}}),K.style.display="block"};fe(),c&&(c.onfocus=()=>{he(c.value)},c.oninput=F=>{const Z=F.target.value;W&&(W.style.display=Z?"block":"none"),he(Z)},c.onkeydown=F=>{if(F.key==="Escape")K&&(K.style.display="none");else if(F.key==="Enter"){F.preventDefault();const Z=Array.isArray(l.personnelList)?l.personnelList:[],Ae=(c.value||"").toLowerCase().trim(),ke=Z.find(ie=>s.some(tt=>String(tt.personnelId)===String(ie._id))?!1:Ae?(ie.name||"").toLowerCase().includes(Ae)||(ie.department||"").toLowerCase().includes(Ae):!0);ke&&re(ke)}}),W&&(W.onclick=F=>{F.stopPropagation(),c&&(c.value="",c.focus()),W.style.display="none",he("")});const ae=F=>{const Z=N.querySelector(".co-owner-search-box-wrap");Z&&!Z.contains(F.target)&&K&&(K.style.display="none")};N.addEventListener("click",ae),x&&(x.onchange=()=>{const F=x.value;if(!F)return;const Z=l.personnelList.find(Ae=>String(Ae._id)===String(F));Z&&re(Z),x.value=""}),Na("task-attachments-uploader",{existing:Array.isArray(n?.attachments)?n.attachments:[]});const le=async F=>{const Z=F.clipboardData?.items;if(!Z||!Z.length)return;const Ae=[];for(let ke=0;ke<Z.length;ke++)if(Z[ke].type&&Z[ke].type.startsWith("image/")){const ie=Z[ke].getAsFile();if(ie){const Le=ie.type.split("/")[1]||"png",Je=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19),at=new File([ie],`screenshot-${Je}.${Le}`,{type:ie.type});Ae.push(at)}}if(Ae.length>0){F.preventDefault(),$(`Pasting ${Ae.length} screenshot(s)... 📸`);for(const ke of Ae)try{const ie=await Oa(ke);if(ie){const Le=Sa("task-attachments-uploader");Ua("task-attachments-uploader",[...Le,ie]),$("Screenshot attached successfully! 📸")}}catch(ie){$("Failed to paste screenshot: "+(ie.message||"Error"),!0)}}};N.addEventListener("paste",le),y.onsubmit=async F=>{F.preventDefault();const Z=N.querySelector("#taskTitle").value.trim(),Ae=N.querySelector("#taskDesc").value.trim(),ke=N.querySelector("#taskDate").value||A,Le=N.querySelector("#taskCompletionDate")?.value?.trim()||ke||l.selectedDate,tt=N.querySelector("#taskPriority").value,Je=N.querySelector("#taskStatus").value,at=(N.querySelector("#taskClientName")?.value||N.querySelector("#taskCategory")?.value||"").trim(),Pt=at||"",Et=Sa("task-attachments-uploader");if(!Z){$("Task title is required",!0);return}if(!w&&!p&&(Le<S||ke<S)){$("Cannot add tasks on previous dates. New tasks can only be scheduled for today or future dates.",!0);return}const Q={title:Z,description:Ae,assignedDate:ke,assignedDateStr:ke,dateStr:Le,completionDate:Le,completionDateStr:Le,dueDate:Le,startTime:"",dueTime:"",priority:tt,status:Je,category:Pt,clientName:at,attachments:Et,coOwners:s};if(f){const Ee=N.querySelector("#taskAssignee")?.value;Ee==="all"?(Q.assignAll=!0,Q.personnelId="all"):!Ee||Ee==="me"||Ee==="myself"||Ee==="self"?Q.personnelId=null:Ee&&(Q.personnelId=Ee)}else Q.personnelId=null;const pe=N.querySelector("#btnSaveTask");pe.disabled=!0,pe.textContent="Saving...";try{if(w){const Ee=await sa(`/tasks/${n._id}`,Q),xe=l.tasks.findIndex(Fe=>Fe._id===n._id);xe!==-1&&(l.tasks[xe]=Ee),$("Task updated successfully! ✍️")}else{const Ee=await $e("/tasks",Q);Array.isArray(Ee.tasks)?Ee.tasks.forEach(xe=>l.tasks.unshift(xe)):l.tasks.unshift(Ee),$("Task created successfully! ✨")}j(),oe()}catch(Ee){$(Ee.message,!0),pe.disabled=!1,pe.textContent=w?"Save Changes":"Create Task"}}}async function Ce(){let n=[],h="all",w="";const A=Vt(`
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
    `),L=A.querySelector("#btnRecentModalClose");L&&(L.onclick=()=>A.remove());const N=A.querySelector("#recentTasksListContainer"),y=A.querySelector("#recentTaskSearch");try{const B=await Ve("/tasks/recent");n=Array.isArray(B)?B:l.tasks||[]}catch(B){console.warn("Fallback to local state tasks for recent:",B),n=[...l.tasks||[]].sort((b,j)=>new Date(j.updatedAt||j.createdAt||0)-new Date(b.updatedAt||b.createdAt||0))}const M=()=>{if(!N)return;let B=[...n];if(h==="completed"?(B=B.filter(b=>b.status==="Completed"||b.completedAt),B.sort((b,j)=>new Date(j.completedAt||j.updatedAt||0)-new Date(b.completedAt||b.updatedAt||0))):h==="changed"?(B=B.filter(b=>b.rescheduledFrom||b.dateChangeCount&&b.dateChangeCount>0||b.updatedAt&&b.createdAt&&new Date(b.updatedAt).getTime()-new Date(b.createdAt).getTime()>1e4),B.sort((b,j)=>new Date(j.updatedAt||0)-new Date(b.updatedAt||0))):h==="added"&&B.sort((b,j)=>new Date(j.createdAt||0)-new Date(b.createdAt||0)),w){const b=w.toLowerCase();B=B.filter(j=>j.title&&j.title.toLowerCase().includes(b)||j.description&&j.description.toLowerCase().includes(b)||j.clientName&&j.clientName.toLowerCase().includes(b)||j.personnelId?.name&&j.personnelId.name.toLowerCase().includes(b)||j.createdBy?.name&&j.createdBy.name.toLowerCase().includes(b))}if(!B.length){N.innerHTML=`
          <div style="text-align:center;padding:48px 20px;color:var(--text-4);">
            <div style="font-size:32px;margin-bottom:8px;">🔍</div>
            <div style="font-size:14px;font-weight:600;color:var(--text-2);">No matching recent tasks found</div>
            <div style="font-size:12px;margin-top:4px;">Try selecting another filter or adjusting your search term.</div>
          </div>
        `;return}N.innerHTML=B.map(b=>{const j=b.status==="Completed",C=Ke(b.assignedDateStr||b.assignedDate||(b.createdAt?new Date(b.createdAt).toISOString().slice(0,10):"")),o=Ke(b.completionDateStr||b.completionDate||b.dueDate||""),i=b.updatedAt?new Date(b.updatedAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";b.createdAt&&new Date(b.createdAt).toLocaleString("en-IN",{month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"});const e=b.createdBy?.name||(typeof b.createdBy=="string"?b.createdBy:""),s=b.personnelId?.name||b.userId?.name||"",g=Array.isArray(b.attachments)&&b.attachments.length>0;return`
          <div class="recent-task-row">
            <div style="display:flex;align-items:flex-start;gap:12px;min-width:0;flex:1;">
              <span class="status-dot" style="width:10px;height:10px;border-radius:50%;margin-top:6px;flex-shrink:0;background:${j?"#10b981":b.status==="In Progress"?"#3b82f6":"#f59e0b"};box-shadow:0 0 6px ${j?"rgba(16,185,129,0.5)":b.status==="In Progress"?"rgba(59,130,246,0.5)":"rgba(245,158,11,0.5)"};"></span>
              <div style="min-width:0;flex:1;">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                  <span style="font-size:13.5px;font-weight:700;color:var(--text-1);${j?"text-decoration:line-through;color:var(--text-3);":""}">${u(b.title)}</span>
                  <span class="ci360-badge priority-${(b.priority||"medium").toLowerCase()}" style="font-size:10px;padding:2px 6px;">${u(b.priority||"Medium")}</span>
                  <span class="ci360-badge" style="font-size:10px;padding:2px 6px;background:${j?"rgba(16,185,129,0.1)":"rgba(59,130,246,0.1)"};color:${j?"#10b981":"#3b82f6"};">${j?"Completed":u(b.status)||"Pending"}</span>
                  ${b.clientName?`<span class="ci360-badge" style="background:rgba(16,185,129,0.1);color:#10b981;font-size:10px;padding:2px 6px;">🏢 ${u(b.clientName)}</span>`:""}
                  ${g?`<span class="ci360-badge" style="background:rgba(59,130,246,0.12);color:#2563eb;font-size:10px;padding:2px 6px;">📎 ${b.attachments.length} file(s)</span>`:""}
                </div>

                <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--text-3);">
                  ${b.rescheduledFrom?`
                    <span style="color:#d97706;font-weight:600;">🔄 Rescheduled: ${Ke(b.rescheduledFrom)} ➔ ${o}</span>
                  `:`
                    <span>📅 Due: ${o||C}</span>
                  `}
                  ${e?`<span>✍️ By: <strong>${u(e)}</strong></span>`:""}
                  ${s?`<span>👤 Assigned: <strong>${u(s)}</strong></span>`:""}
                  ${i?`<span style="color:var(--text-4);">🕒 Updated ${i}</span>`:""}
                </div>
              </div>
            </div>

            <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
              <button type="button" class="btn secondary small btn-open-recent-task" data-id="${b._id}" style="padding:5px 12px;font-size:11.5px;font-weight:600;display:inline-flex;align-items:center;gap:4px;">
                <span>✏️ Edit</span>
              </button>
            </div>
          </div>
        `}).join(""),N.querySelectorAll(".btn-open-recent-task").forEach(b=>{b.onclick=()=>{const j=b.dataset.id,C=n.find(o=>String(o._id)===String(j))||l.tasks.find(o=>String(o._id)===String(j));C&&(A.remove(),Ge(C))}})};M(),A.querySelectorAll(".recent-tab-btn").forEach(B=>{B.onclick=()=>{A.querySelectorAll(".recent-tab-btn").forEach(b=>b.classList.remove("active")),B.classList.add("active"),h=B.dataset.tab,M()}}),y&&(y.oninput=B=>{w=B.target.value.trim(),M()})}function Dt(){let n=[];const h=`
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
              <input type="date" id="importTargetDate" class="input" value="${!p&&l.selectedDate<it()?it():l.selectedDate}" ${p?"":`min="${it()}"`}>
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
    `,w=Vt(h),S=()=>w.remove();w.querySelector("#btnImportClose").onclick=S,w.querySelector("#btnCancelImport").onclick=S;const A=w.querySelector("#importTextarea"),L=w.querySelector("#importFileInput"),N=w.querySelector("#importDropzone"),y=w.querySelector("#previewListArea"),M=w.querySelector("#previewCountLabel"),B=w.querySelector("#btnConfirmImport"),b=w.querySelector("#importFileInfo");function j(o){if(!o)return[];const i=o.split(/\r?\n/),e=[];for(let s of i)s=s.trim(),s&&(s=s.replace(/^-\s*\[\s*[xX ]?\s*\]\s*/,""),s=s.replace(/^[-*•]\s+/,""),s=s.replace(/^\d+[\.\)]\s+/,""),s=s.trim(),s&&e.push(s));return e}function C(){const o=A.value,i=j(o),e=w.querySelector("#importTargetDate").value,s=O(e),g=new Set(s.map(x=>(x.title||"").trim().toLowerCase()));n=[];for(const x of i){const c=g.has(x.toLowerCase());n.push({title:x,isDuplicate:c})}if(M.textContent=`Preview (${n.length} ${n.length===1?"task":"tasks"} found)`,B.disabled=n.length===0,B.textContent=`Import ${n.length} ${n.length===1?"Task":"Tasks"}`,n.length===0){y.innerHTML='<div style="padding:16px;text-align:center;color:var(--text-4);font-size:12px">No tasks found. Paste text above to preview.</div>';return}y.innerHTML=n.map((x,c)=>`
        <div class="preview-item ${x.isDuplicate?"is-duplicate":""}">
          <span class="preview-index">${c+1}.</span>
          <span class="preview-title">${u(x.title)}</span>
          ${x.isDuplicate?'<span class="badge overdue-badge" style="font-size:10px">Already on this date</span>':""}
        </div>
      `).join("")}A.oninput=C,N.onclick=()=>L.click(),L.onchange=o=>{const i=o.target.files[0];if(!i)return;b.textContent=`File selected: ${i.name} (${Math.round(i.size/1024)} KB)`;const e=new FileReader;e.onload=s=>{A.value=s.target.result,C()},e.readAsText(i)},N.ondragover=o=>{o.preventDefault(),N.classList.add("dragover")},N.ondragleave=()=>N.classList.remove("dragover"),N.ondrop=o=>{o.preventDefault(),N.classList.remove("dragover");const i=o.dataTransfer.files[0];if(i&&(i.type==="text/plain"||i.name.endsWith(".txt"))){b.textContent=`File dropped: ${i.name}`;const e=new FileReader;e.onload=s=>{A.value=s.target.result,C()},e.readAsText(i)}else $("Please drop a valid .txt plain-text file",!0)},B.onclick=async()=>{if(n.length===0)return;B.disabled=!0,B.textContent="Importing...";const o=w.querySelector("#importTargetDate").value;if(!p&&o<it()){$("Cannot import tasks for previous dates. Target date must be today or later.",!0),B.disabled=!1,B.textContent=`Import ${n.length} ${n.length===1?"Task":"Tasks"}`;return}const i=w.querySelector("#importPriority").value,e=w.querySelector("#importCategory").value.trim()||"General",s={date:o,tasks:n.map(g=>({title:g.title,priority:i,category:e,status:"Pending"}))};f&&l.selectedPersonnelId!=="all"&&(s.personnelId=l.selectedPersonnelId);try{const g=await $e("/tasks/bulk-import",s);Array.isArray(g.tasks)&&g.tasks.forEach(x=>l.tasks.unshift(x)),$(`Imported ${g.importedCount} tasks successfully! (${g.skippedCount} skipped duplicates)`),S(),l.selectedDate=o,oe()}catch(g){$(g.message,!0),B.disabled=!1,B.textContent="Retry Import"}}}async function ze(){const n=O(l.selectedDate),h=te(n,it()),w=Ot(l.selectedDate),S=2,A=800,L=160,N=90,y=74,M=70,B=Math.max(120,n.length*y),b=L+N+B+M,j=document.createElement("canvas");j.width=A*S,j.height=b*S;const C=j.getContext("2d");C.scale(S,S);const o=document.documentElement.getAttribute("data-theme")==="dark",i=o?"#020713":"#F0F6FF",e=o?"#081226":"#FFFFFF",s=o?"rgba(56, 189, 248, 0.16)":"#E2E8F0",g=o?"#F8FAFC":"#0F172A",x=o?"#8EA4C8":"#475569",c="#0070F3",W="#10B981",K="#F59E0B";C.fillStyle=i,C.fillRect(0,0,A,b),C.fillStyle=e,yt(C,24,20,A-48,L-30,16),C.fill(),C.strokeStyle=s,C.lineWidth=1,C.stroke(),C.fillStyle=c,C.font="bold 12px Inter, sans-serif",C.fillText("CI360 INTELLIGENCE SUITE · DAILY PLANNER",44,52),C.fillStyle=g,C.font='bold 22px "Plus Jakarta Sans", Inter, sans-serif',C.fillText(w,44,86),C.fillStyle=x,C.font="13px Inter, sans-serif",C.fillText(`Planned focus list · ${h.completed} of ${h.total} tasks completed (${h.percent}%)`,44,114);const z=L+6;C.fillStyle=e,yt(C,24,z,A-48,N-16,12),C.fill(),C.stroke();const _=[{label:"TOTAL TASKS",val:String(h.total),color:g},{label:"COMPLETED",val:String(h.completed),color:W},{label:"IN PROGRESS",val:String(h.inProgress),color:K},{label:"PENDING",val:String(h.pending),color:x},{label:"PROGRESS",val:`${h.percent}%`,color:c}],re=(A-48)/_.length;_.forEach((ae,le)=>{const F=24+le*re+20;C.fillStyle=ae.color,C.font="bold 20px Inter, sans-serif",C.fillText(ae.val,F,z+36),C.fillStyle=x,C.font="10px Inter, sans-serif",C.fillText(ae.label,F,z+54)});const fe=z+N;C.fillStyle=e,yt(C,24,fe,A-48,B+10,16),C.fill(),C.stroke(),n.length===0?(C.fillStyle=x,C.font="14px Inter, sans-serif",C.textAlign="center",C.fillText("No scheduled tasks recorded for this date.",A/2,fe+60),C.textAlign="left"):n.forEach((ae,le)=>{const F=fe+16+le*y,Z=ae.status==="Completed";C.beginPath(),C.arc(48,F+14,10,0,Math.PI*2),Z?(C.fillStyle=W,C.fill(),C.strokeStyle="#FFFFFF",C.lineWidth=2,C.beginPath(),C.moveTo(44,F+14),C.lineTo(47,F+17),C.lineTo(52,F+11),C.stroke()):(C.strokeStyle=s,C.lineWidth=2,C.stroke()),C.fillStyle=Z?x:g,C.font=`${Z?"normal":"500"} 14px Inter, sans-serif`;const Ae=ae.title.length>55?ae.title.slice(0,52)+"...":ae.title;if(C.fillText(Ae,70,F+18),Z){const Et=C.measureText(Ae);C.strokeStyle=x,C.lineWidth=1.2,C.beginPath(),C.moveTo(70,F+14),C.lineTo(70+Et.width,F+14),C.stroke()}const ke=ae.priority||"Medium";let ie="#E2E8F0",Le="#334155";ke==="Urgent"?(ie="#FEE2E2",Le="#DC2626"):ke==="High"?(ie="#FEF3C7",Le="#D97706"):ke==="Low"&&(ie="#ECFDF5",Le="#059669"),C.fillStyle=ie,yt(C,A-150,F+4,60,20,10),C.fill(),C.fillStyle=Le,C.font="bold 10px Inter, sans-serif",C.fillText(ke,A-138,F+18);const tt=Ct(ae,"Member"),Je=ae.completionDateStr||ae.dateStr||"",at=[];tt&&at.push(`✍️ Added by: ${tt}`),Je&&at.push(`📅 Due: ${Ke(Je)}`),ae.dueTime&&at.push(`🕒 ${ae.dueTime}`),ae.category&&ae.category!=="General"&&at.push(`#${ae.category}`);const Pt=at.join("   ·   ");C.fillStyle=x,C.font="11px Inter, sans-serif",C.fillText(Pt,70,F+36),le<n.length-1&&(C.strokeStyle=s,C.lineWidth=.6,C.beginPath(),C.moveTo(40,F+54),C.lineTo(A-40,F+54),C.stroke())});const he=b-35;C.fillStyle=x,C.font="11px Inter, sans-serif",C.fillText(`Generated by CI360 Productivity Suite · Dayfolio Native Module · ${new Date().toLocaleDateString()}`,44,he);try{const ae=j.toDataURL("image/png"),le=document.createElement("a");le.href=ae,le.download=`ci360-daily-planner-${l.selectedDate}.png`,document.body.appendChild(le),le.click(),le.remove(),$("Daily Planner image exported! 🖼️")}catch(ae){$("Failed to export image: "+ae.message,!0)}}function yt(n,h,w,S,A,L){n.beginPath(),n.moveTo(h+L,w),n.lineTo(h+S-L,w),n.quadraticCurveTo(h+S,w,h+S,w+L),n.lineTo(h+S,w+A-L),n.quadraticCurveTo(h+S,w+A,h+S-L,w+A),n.lineTo(h+L,w+A),n.quadraticCurveTo(h,w+A,h,w+A-L),n.lineTo(h,w+L),n.quadraticCurveTo(h,w,h+L,w),n.closePath()}function kt(n={}){const h=Xt(l.selectedDate,D.weekStartsOn),w=Ot(h[0]),S=Ot(h[6]),A=it();let L=l.tasks.filter(e=>{if(e.isDeleted===!0)return!1;const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):""),g=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):"")||s;return n.scope==="today"?s===A||g===A:n.scope==="all"?!0:e.status==="In Progress"&&g&&s?h.some(x=>x>=g&&x<=s):h.includes(s)||h.includes(g)});n.personnelId&&n.personnelId!=="all"&&(L=L.filter(e=>{const s=String(e.personnelId?._id||e.personnelId||""),g=Array.isArray(e.coOwners)&&e.coOwners.some(x=>String(x.personnelId?._id||x.personnelId||x.userId?._id||x.userId||"")===String(n.personnelId));return s===String(n.personnelId)||g})),n.status&&n.status!=="all"&&(L=L.filter(e=>e.status===n.status));const N=L.length,y=L.filter(e=>e.status==="Completed").length,M=L.filter(e=>e.status==="In Progress").length,B=N>0?Math.round(y/N*100):0,b=window.open("","_blank");if(!b){$("Pop-up blocked. Please allow pop-ups to print the PDF report.",!0);return}const j=n.title||(n.isAdminReport?"CI360 Admin Detailed Executive Report":"Weekly Productivity Report"),C=n.scope==="today"?`Date: ${Ot(A)}`:n.scope==="all"?"All Active & Historical Tasks":`${w} – ${S}`;let o="";if(n.personnelId&&n.personnelId!=="all"){const e=l.personnelList.find(s=>String(s._id)===String(n.personnelId));e&&(o=`👤 Employee: ${e.name} (${e.department||e.role||"Member"})`)}const i=`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <title>${u(j)} — ${C}</title>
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
            <h1>${u(j)}</h1>
            <div class="period">
              ${C}
              ${o?`<span class="filter-tag" style="background:#dbeafe;color:#1e40af;font-weight:700;">${u(o)}</span>`:""}
              ${n.filterSummary?`<span class="filter-tag">${u(n.filterSummary)}</span>`:""}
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
            `:L.map(e=>{const s=e.completionDateStr||e.dateStr||(e.dueDate?new Date(e.dueDate).toISOString().slice(0,10):"—"),g=e.assignedDateStr||(e.assignedDate?new Date(e.assignedDate).toISOString().slice(0,10):""),x=e.status==="In Progress"&&g&&s&&g!==s?`${Ke(g)} ➔ ${Ke(s)}`:Ke(s),c=e.jobId?.preferredPersonName||e.jobId?.assignments&&e.jobId.assignments[0]?.personId?.name||e.personnelId?.name||e.userId?.name||e.createdByName||"—",W=e.clientId?.name||e.jobId?.clientId?.name||e.clientId?.company||""||"—",K=e.description?u(e.description):'<span style="color:#cbd5e1">—</span>',z=Array.isArray(e.coOwners)&&e.coOwners.length>0?e.coOwners.map(he=>he.name).filter(Boolean).join(", "):"",_=(e.priority||"medium").toLowerCase(),re=_==="urgent"?"badge-urgent":_==="high"?"badge-high":_==="low"?"badge-low":"badge-med",fe=(e.status||"pending").toLowerCase().replace(/\s+/g,"-");return`
                <tr>
                  <td><strong>${x}</strong></td>
                  <td><span class="client-tag">${u(W)}</span></td>
                  <td>
                    <span class="owner-tag">${u(c)}</span>
                    ${z?`<span class="co-owner-sub">👥 Co: ${u(z)}</span>`:""}
                  </td>
                  <td><strong>${u(e.title)}</strong></td>
                  <td><div class="desc-text">${K}</div></td>
                  <td><span class="badge ${re}">${u(e.priority||"Medium")}</span></td>
                  <td><span class="status-tag status-${fe}">${u(e.status||"Pending")}</span></td>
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
    `;b.document.write(i),b.document.close(),$("Report generated for printing & PDF download! 📄")}function _t(){const n=it(),h=Xt(l.selectedDate,D.weekStartsOn),w=Ke(h[0]),S=Ke(h[6]),A=`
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
    `,L=Vt(A),N=L.querySelector("#btnAdminRepClose"),y=L.querySelector("#btnAdminRepCancel"),M=L.querySelector("#btnAdminRepPdf"),B=L.querySelector("#btnAdminRepCsv"),b=()=>{document.querySelectorAll(".ci360-emoji-palette").forEach(s=>s.remove()),L.remove()};N&&(N.onclick=b),y&&(y.onclick=b);const j=L.querySelector("#taskTitle"),C=L.querySelector("#taskDesc"),o=L.querySelector("#btnTaskTitleEmoji"),i=L.querySelector("#btnTaskDescEmoji");o&&j&&(o.onclick=s=>{s.preventDefault(),s.stopPropagation(),He(o,j)}),i&&C&&(i.onclick=s=>{s.preventDefault(),s.stopPropagation(),He(i,C)});const e=()=>{const s=L.querySelector("#admRepScope")?.value||"week",g=L.querySelector("#admRepPersonnel")?.value||"all",x=L.querySelector("#admRepStatus")?.value||"all";let c="";if(g!=="all"){const W=l.personnelList.find(K=>String(K._id)===String(g));W&&(c+=`Person: ${W.name} · `)}return x!=="all"&&(c+=`Status: ${x}`),{scope:s,personnelId:g,status:x,filterSummary:c.replace(/\s*·\s*$/,"")}};M&&(M.onclick=()=>{const s=e();b(),kt({...s,isAdminReport:!0,title:"CI360 Admin Detailed Executive Task Report"})}),B&&(B.onclick=()=>{const s=e();b(),v(s)})}function v(n={}){const h=Xt(l.selectedDate,D.weekStartsOn),w=it();let S=l.tasks.filter(b=>{if(b.isDeleted===!0)return!1;const j=b.completionDateStr||b.dateStr||(b.dueDate?new Date(b.dueDate).toISOString().slice(0,10):""),C=b.assignedDateStr||(b.assignedDate?new Date(b.assignedDate).toISOString().slice(0,10):"")||j;return n.scope==="today"?j===w||C===w:n.scope==="all"?!0:b.status==="In Progress"&&C&&j?h.some(o=>o>=C&&o<=j):h.includes(j)||h.includes(C)});n.personnelId&&n.personnelId!=="all"&&(S=S.filter(b=>{const j=String(b.personnelId?._id||b.personnelId||""),C=Array.isArray(b.coOwners)&&b.coOwners.some(o=>String(o.personnelId?._id||o.personnelId||"")===String(n.personnelId));return j===String(n.personnelId)||C})),n.status&&n.status!=="all"&&(S=S.filter(b=>b.status===n.status));const A=["Date","Client Name","Job Owner","Primary Assignee","Co-Owners","Task Title","Description","Priority","Category","Status","Created By"],L=S.map(b=>{const j=b.completionDateStr||b.dateStr||(b.dueDate?new Date(b.dueDate).toISOString().slice(0,10):""),C=b.jobId?.preferredPersonName||b.jobId?.assignments&&b.jobId.assignments[0]?.personId?.name||b.personnelId?.name||b.userId?.name||b.createdByName||"",o=b.clientId?.name||b.jobId?.clientId?.name||b.clientId?.company||"",i=b.personnelId?.name||b.userId?.name||"",e=Array.isArray(b.coOwners)?b.coOwners.map(_=>_.name).filter(Boolean).join("; "):"",s=b.title||"",g=b.description||"",x=b.priority||"Medium",c=b.category||"General",W=b.status||"Pending",K=b.createdByName||b.createdBy?.name||"",z=_=>`"${String(_||"").replace(/"/g,'""').replace(/\r?\n/g," ")}"`;return[z(j),z(o),z(C),z(i),z(e),z(s),z(g),z(x),z(c),z(W),z(K)].join(",")}),N="\uFEFF"+[A.join(","),...L].join(`\r
`),y=new Blob([N],{type:"text/csv;charset=utf-8;"}),M=URL.createObjectURL(y),B=document.createElement("a");B.href=M,B.download=`ci360-admin-report-${w}.csv`,document.body.appendChild(B),B.click(),document.body.removeChild(B),URL.revokeObjectURL(M),$("Admin CSV report downloaded! 📊")}function E(){const h=Vt(`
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
    `),w=()=>h.remove();h.querySelector("#btnBackupClose").onclick=w;const S=h.querySelector("#btnDownloadBackupJson");S.onclick=async()=>{S.disabled=!0,S.textContent="Generating backup...";try{const B=await Ve("/tasks/backup"),b=new Blob([JSON.stringify(B,null,2)],{type:"application/json"}),j=URL.createObjectURL(b),C=document.createElement("a");C.href=j,C.download=`ci360-planner-backup-${it()}.json`,document.body.appendChild(C),C.click(),C.remove(),$("Planner backup downloaded successfully! 💾")}catch(B){$("Backup export failed: "+B.message,!0)}finally{S.disabled=!1,S.textContent="Download JSON Backup"}};const A=h.querySelector("#restoreFileInput"),L=h.querySelector("#restorePreviewArea"),N=h.querySelector("#restoreCountText"),y=h.querySelector("#btnExecuteRestore");let M=null;A.onchange=B=>{const b=B.target.files[0];if(!b)return;const j=new FileReader;j.onload=C=>{try{const o=JSON.parse(C.target.result),i=Array.isArray(o.tasks)?o.tasks:Array.isArray(o)?o:null;if(!i||i.length===0){$("Invalid backup file: No tasks found",!0);return}M=i,L.style.display="block",N.textContent=`Valid backup: ${i.length} tasks ready to restore.`,y.disabled=!1}catch(o){$("Error parsing JSON backup file: "+o.message,!0),L.style.display="none",y.disabled=!0}},j.readAsText(b)},y.onclick=async()=>{if(!M||M.length===0)return;y.disabled=!0,y.textContent="Restoring...";const B=h.querySelector('input[name="restoreMode"]:checked')?.value||"merge";try{const b=await $e("/tasks/restore",{tasks:M,mode:B});$(`Restored ${b.restoredCount} tasks! (${b.skippedCount} skipped) ✨`),w(),await J()}catch(b){$("Restore failed: "+b.message,!0),y.disabled=!1,y.textContent="Retry Restore"}}}function ne(){const n=`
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
    `,h=Vt(n),w=()=>h.remove();h.querySelector("#btnSettingsClose").onclick=w,h.querySelector("#btnCancelSettings").onclick=w;const S=h.querySelector("#btnPlannerTestNotif");S&&(S.onclick=async()=>{if("Notification"in window&&Notification.permission!=="granted"&&!await requestNotificationPermission()){Notification.permission==="denied"?alert(`Notifications are blocked by your browser.

In Brave or Chrome, click the lock or shield icon on the left of the address bar, set Notifications to "Allow", and reload.`):$("Please grant notification permission in your browser.",!0);return}localStorage.setItem("ci360_notif_enabled","true");const A=h.querySelector("#setNotifEnabled");A&&(A.checked=!0);const L=h.querySelector("#plannerNotifStatusLabel");L&&(L.textContent="🟢 Active on this laptop"),await triggerSystemNotification({title:"CI360 Planner Alert 🔔",message:"Laptop & browser notifications are active and ready!",id:"ci360-planner-test-"+Date.now()}),$("Test notification sent to your laptop/browser! 🔔")}),h.querySelector("#settingsForm").onsubmit=A=>{A.preventDefault(),D.displayName=h.querySelector("#setDisplayName").value.trim()||"Daily Planner",D.weekStartsOn=Number(h.querySelector("#setWeekStart").value),D.defaultPriority=h.querySelector("#setDefaultPriority").value,D.density=h.querySelector("#setDensity").value,D.soundEnabled=h.querySelector("#setSound").checked;const L=h.querySelector("#setNotifEnabled")?.checked;localStorage.setItem("ci360_notif_enabled",L?"true":"false"),L&&"Notification"in window&&Notification.permission==="default"&&requestNotificationPermission(),Ga(D),$("Planner preferences saved! ⚙️"),w(),oe()}}}function Va(){if(document.getElementById("ci360-planner-styles"))return;const r=document.createElement("style");r.id="ci360-planner-styles",r.textContent=`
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
  `,document.head.appendChild(r)}function Ya(r){return r!==null?{comment:r,variations:[]}:{variations:[]}}function Ja(r,a,t,d,k){const f={move:r,variations:k};return a&&(f.suffix=a),t&&(f.nag=t),d!==null&&(f.comment=d),f}function Qa(...r){const[a,...t]=r;let d=a;for(const k of t)k!==null&&(d.variations=[k,...k.variations],k.variations=[],d=k);return a}function Xa(r,a){if(a.marker&&a.marker.comment){let t=a.root;for(;;){const d=t.variations[0];if(!d){t.comment=a.marker.comment;break}t=d}}return{headers:r,root:a.root,result:(a.marker&&a.marker.result)??void 0}}function Za(r,a){function t(){this.constructor=r}t.prototype=a.prototype,r.prototype=new t}function Yt(r,a,t,d){var k=Error.call(this,r);return Object.setPrototypeOf&&Object.setPrototypeOf(k,Yt.prototype),k.expected=a,k.found=t,k.location=d,k.name="SyntaxError",k}Za(Yt,Error);function ga(r,a,t){return t=t||" ",r.length>a?r:(a-=r.length,t+=t.repeat(a),r+t.slice(0,a))}Yt.prototype.format=function(r){var a="Error: "+this.message;if(this.location){var t=null,d;for(d=0;d<r.length;d++)if(r[d].source===this.location.source){t=r[d].text.split(/\r\n|\n|\r/g);break}var k=this.location.start,f=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(k):k,p=this.location.source+":"+f.line+":"+f.column;if(t){var D=this.location.end,l=ga("",f.line.toString().length," "),J=t[k.line-1],q=k.line===D.line?D.column:J.length+1,O=q-k.column||1;a+=`
 --> `+p+`
`+l+` |
`+f.line+" | "+J+`
`+l+" | "+ga("",k.column-1," ")+ga("",O,"^")}else a+=`
 at `+p}return a};Yt.buildMessage=function(r,a){var t={literal:function(J){return'"'+k(J.text)+'"'},class:function(J){var q=J.parts.map(function(O){return Array.isArray(O)?f(O[0])+"-"+f(O[1]):f(O)});return"["+(J.inverted?"^":"")+q.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(J){return J.description}};function d(J){return J.charCodeAt(0).toString(16).toUpperCase()}function k(J){return J.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(q){return"\\x0"+d(q)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(q){return"\\x"+d(q)})}function f(J){return J.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(q){return"\\x0"+d(q)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(q){return"\\x"+d(q)})}function p(J){return t[J.type](J)}function D(J){var q=J.map(p),O,Y;if(q.sort(),q.length>0){for(O=1,Y=1;O<q.length;O++)q[O-1]!==q[O]&&(q[Y]=q[O],Y++);q.length=Y}switch(q.length){case 1:return q[0];case 2:return q[0]+" or "+q[1];default:return q.slice(0,-1).join(", ")+", or "+q[q.length-1]}}function l(J){return J?'"'+k(J)+'"':"end of input"}return"Expected "+D(r)+" but "+l(a)+" found."};function en(r,a){a=a!==void 0?a:{};var t={},d=a.grammarSource,k={pgn:Be},f=Be,p="[",D='"',l="]",J=".",q="O-O-O",O="O-O",Y="0-0-0",te="0-0",oe="$",Me="{",ct="}",vt=";",Ct="(",qt=")",At="1-0",Ye="0-1",It="1/2-1/2",Bt="*",pt=/^[a-zA-Z]/,Ft=/^[^"]/,He=/^[0-9]/,Ge=/^[.]/,Ce=/^[a-zA-Z1-8\-=]/,Dt=/^[+#]/,ze=/^[!?]/,yt=/^[^}]/,kt=/^[^\r\n]/,_t=/^[ \t\r\n]/,v=Se("tag pair"),E=De("[",!1),ne=De('"',!1),n=De("]",!1),h=Se("tag name"),w=_e([["a","z"],["A","Z"]],!1,!1),S=Se("tag value"),A=_e(['"'],!0,!1),L=Se("move number"),N=_e([["0","9"]],!1,!1),y=De(".",!1),M=_e(["."],!1,!1),B=Se("standard algebraic notation"),b=De("O-O-O",!1),j=De("O-O",!1),C=De("0-0-0",!1),o=De("0-0",!1),i=_e([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),e=_e(["+","#"],!1,!1),s=Se("suffix annotation"),g=_e(["!","?"],!1,!1),x=Se("NAG"),c=De("$",!1),W=Se("brace comment"),K=De("{",!1),z=_e(["}"],!0,!1),_=De("}",!1),re=Se("rest of line comment"),fe=De(";",!1),he=_e(["\r",`
`],!0,!1),ae=Se("variation"),le=De("(",!1),F=De(")",!1),Z=Se("game termination marker"),Ae=De("1-0",!1),ke=De("0-1",!1),ie=De("1/2-1/2",!1),Le=De("*",!1),tt=Se("whitespace"),Je=_e([" ","	","\r",`
`],!1,!1),at=function(I,P){return Xa(I,P)},Pt=function(I){return Object.fromEntries(I)},Et=function(I,P){return[I,P]},Q=function(I,P){return{root:I,marker:P}},pe=function(I,P){return Qa(Ya(I),...P.flat())},Ee=function(I,P,T,ce,se){return Ja(I,P,T,ce,se)},xe=function(I){return I},Fe=function(I){return I.replace(/[\r\n]+/g," ")},we=function(I){return I.trim()},U=function(I){return I},V=function(I,P){return{result:I,comment:P}},m=a.peg$currPos|0,Ie=[{line:1,column:1}],me=m,de=a.peg$maxFailExpected||[],R=a.peg$silentFails|0,Ne;if(a.startRule){if(!(a.startRule in k))throw new Error(`Can't start parsing from rule "`+a.startRule+'".');f=k[a.startRule]}function De(I,P){return{type:"literal",text:I,ignoreCase:P}}function _e(I,P,T){return{type:"class",parts:I,inverted:P,ignoreCase:T}}function X(){return{type:"end"}}function Se(I){return{type:"other",description:I}}function qe(I){var P=Ie[I],T;if(P)return P;if(I>=Ie.length)T=Ie.length-1;else for(T=I;!Ie[--T];);for(P=Ie[T],P={line:P.line,column:P.column};T<I;)r.charCodeAt(T)===10?(P.line++,P.column=1):P.column++,T++;return Ie[I]=P,P}function Qe(I,P,T){var ce=qe(I),se=qe(P),Pe={source:d,start:{offset:I,line:ce.line,column:ce.column},end:{offset:P,line:se.line,column:se.column}};return Pe}function G(I){m<me||(m>me&&(me=m,de=[]),de.push(I))}function Te(I,P,T){return new Yt(Yt.buildMessage(I,P),I,P,T)}function Be(){var I,P,T;return I=m,P=Ze(),T=We(),I=at(P,T),I}function Ze(){var I,P,T;for(I=m,P=[],T=nt();T!==t;)P.push(T),T=nt();return T=bt(),I=Pt(P),I}function nt(){var I,P,T,ce,se,Pe,$t;return R++,I=m,bt(),r.charCodeAt(m)===91?(P=p,m++):(P=t,R===0&&G(E)),P!==t?(bt(),T=Oe(),T!==t?(bt(),r.charCodeAt(m)===34?(ce=D,m++):(ce=t,R===0&&G(ne)),ce!==t?(se=et(),r.charCodeAt(m)===34?(Pe=D,m++):(Pe=t,R===0&&G(ne)),Pe!==t?(bt(),r.charCodeAt(m)===93?($t=l,m++):($t=t,R===0&&G(n)),$t!==t?I=Et(T,se):(m=I,I=t)):(m=I,I=t)):(m=I,I=t)):(m=I,I=t)):(m=I,I=t),R--,I===t&&R===0&&G(v),I}function Oe(){var I,P,T;if(R++,I=m,P=[],T=r.charAt(m),pt.test(T)?m++:(T=t,R===0&&G(w)),T!==t)for(;T!==t;)P.push(T),T=r.charAt(m),pt.test(T)?m++:(T=t,R===0&&G(w));else P=t;return P!==t?I=r.substring(I,m):I=P,R--,I===t&&(P=t,R===0&&G(h)),I}function et(){var I,P,T;for(R++,I=m,P=[],T=r.charAt(m),Ft.test(T)?m++:(T=t,R===0&&G(A));T!==t;)P.push(T),T=r.charAt(m),Ft.test(T)?m++:(T=t,R===0&&G(A));return I=r.substring(I,m),R--,P=t,R===0&&G(S),I}function We(){var I,P,T;return I=m,P=ee(),bt(),T=Wt(),T===t&&(T=null),bt(),I=Q(P,T),I}function ee(){var I,P,T,ce;for(I=m,P=rt(),P===t&&(P=null),T=[],ce=be();ce!==t;)T.push(ce),ce=be();return I=pe(P,T),I}function be(){var I,P,T,ce,se,Pe,$t,Jt;if(I=m,bt(),ve(),bt(),P=gt(),P!==t){for(T=Re(),T===t&&(T=null),ce=[],se=Ue();se!==t;)ce.push(se),se=Ue();for(se=bt(),Pe=rt(),Pe===t&&(Pe=null),$t=[],Jt=Rt();Jt!==t;)$t.push(Jt),Jt=Rt();I=Ee(P,T,ce,Pe,$t)}else m=I,I=t;return I}function ve(){var I,P,T,ce,se,Pe;for(R++,I=m,P=[],T=r.charAt(m),He.test(T)?m++:(T=t,R===0&&G(N));T!==t;)P.push(T),T=r.charAt(m),He.test(T)?m++:(T=t,R===0&&G(N));if(r.charCodeAt(m)===46?(T=J,m++):(T=t,R===0&&G(y)),T!==t){for(ce=bt(),se=[],Pe=r.charAt(m),Ge.test(Pe)?m++:(Pe=t,R===0&&G(M));Pe!==t;)se.push(Pe),Pe=r.charAt(m),Ge.test(Pe)?m++:(Pe=t,R===0&&G(M));P=[P,T,ce,se],I=P}else m=I,I=t;return R--,I===t&&(P=t,R===0&&G(L)),I}function gt(){var I,P,T,ce,se,Pe;if(R++,I=m,P=m,r.substr(m,5)===q?(T=q,m+=5):(T=t,R===0&&G(b)),T===t&&(r.substr(m,3)===O?(T=O,m+=3):(T=t,R===0&&G(j)),T===t&&(r.substr(m,5)===Y?(T=Y,m+=5):(T=t,R===0&&G(C)),T===t&&(r.substr(m,3)===te?(T=te,m+=3):(T=t,R===0&&G(o)),T===t))))if(T=m,ce=r.charAt(m),pt.test(ce)?m++:(ce=t,R===0&&G(w)),ce!==t){if(se=[],Pe=r.charAt(m),Ce.test(Pe)?m++:(Pe=t,R===0&&G(i)),Pe!==t)for(;Pe!==t;)se.push(Pe),Pe=r.charAt(m),Ce.test(Pe)?m++:(Pe=t,R===0&&G(i));else se=t;se!==t?(ce=[ce,se],T=ce):(m=T,T=t)}else m=T,T=t;return T!==t?(ce=r.charAt(m),Dt.test(ce)?m++:(ce=t,R===0&&G(e)),ce===t&&(ce=null),T=[T,ce],P=T):(m=P,P=t),P!==t?I=r.substring(I,m):I=P,R--,I===t&&(P=t,R===0&&G(B)),I}function Re(){var I,P,T;for(R++,I=m,P=[],T=r.charAt(m),ze.test(T)?m++:(T=t,R===0&&G(g));T!==t;)P.push(T),P.length>=2?T=t:(T=r.charAt(m),ze.test(T)?m++:(T=t,R===0&&G(g)));return P.length<1?(m=I,I=t):I=P,R--,I===t&&(P=t,R===0&&G(s)),I}function Ue(){var I,P,T,ce,se;if(R++,I=m,bt(),r.charCodeAt(m)===36?(P=oe,m++):(P=t,R===0&&G(c)),P!==t){if(T=m,ce=[],se=r.charAt(m),He.test(se)?m++:(se=t,R===0&&G(N)),se!==t)for(;se!==t;)ce.push(se),se=r.charAt(m),He.test(se)?m++:(se=t,R===0&&G(N));else ce=t;ce!==t?T=r.substring(T,m):T=ce,T!==t?I=xe(T):(m=I,I=t)}else m=I,I=t;return R--,I===t&&R===0&&G(x),I}function rt(){var I;return I=Xe(),I===t&&(I=lt()),I}function Xe(){var I,P,T,ce,se;if(R++,I=m,r.charCodeAt(m)===123?(P=Me,m++):(P=t,R===0&&G(K)),P!==t){for(T=m,ce=[],se=r.charAt(m),yt.test(se)?m++:(se=t,R===0&&G(z));se!==t;)ce.push(se),se=r.charAt(m),yt.test(se)?m++:(se=t,R===0&&G(z));T=r.substring(T,m),r.charCodeAt(m)===125?(ce=ct,m++):(ce=t,R===0&&G(_)),ce!==t?I=Fe(T):(m=I,I=t)}else m=I,I=t;return R--,I===t&&(P=t,R===0&&G(W)),I}function lt(){var I,P,T,ce,se;if(R++,I=m,r.charCodeAt(m)===59?(P=vt,m++):(P=t,R===0&&G(fe)),P!==t){for(T=m,ce=[],se=r.charAt(m),kt.test(se)?m++:(se=t,R===0&&G(he));se!==t;)ce.push(se),se=r.charAt(m),kt.test(se)?m++:(se=t,R===0&&G(he));T=r.substring(T,m),I=we(T)}else m=I,I=t;return R--,I===t&&(P=t,R===0&&G(re)),I}function Rt(){var I,P,T,ce;return R++,I=m,bt(),r.charCodeAt(m)===40?(P=Ct,m++):(P=t,R===0&&G(le)),P!==t?(T=ee(),T!==t?(bt(),r.charCodeAt(m)===41?(ce=qt,m++):(ce=t,R===0&&G(F)),ce!==t?I=U(T):(m=I,I=t)):(m=I,I=t)):(m=I,I=t),R--,I===t&&R===0&&G(ae),I}function Wt(){var I,P,T;return R++,I=m,r.substr(m,3)===At?(P=At,m+=3):(P=t,R===0&&G(Ae)),P===t&&(r.substr(m,3)===Ye?(P=Ye,m+=3):(P=t,R===0&&G(ke)),P===t&&(r.substr(m,7)===It?(P=It,m+=7):(P=t,R===0&&G(ie)),P===t&&(r.charCodeAt(m)===42?(P=Bt,m++):(P=t,R===0&&G(Le))))),P!==t?(bt(),T=rt(),T===t&&(T=null),I=V(P,T)):(m=I,I=t),R--,I===t&&(P=t,R===0&&G(Z)),I}function bt(){var I,P;for(R++,I=[],P=r.charAt(m),_t.test(P)?m++:(P=t,R===0&&G(Je));P!==t;)I.push(P),P=r.charAt(m),_t.test(P)?m++:(P=t,R===0&&G(Je));return R--,P=t,R===0&&G(tt),I}if(Ne=f(),a.peg$library)return{peg$result:Ne,peg$currPos:m,peg$FAILED:t,peg$maxFailExpected:de,peg$maxFailPos:me};if(Ne!==t&&m===r.length)return Ne;throw Ne!==t&&m<r.length&&G(X()),Te(de,me<r.length?r.charAt(me):null,me<r.length?Qe(me,me+1):Qe(me,me))}/**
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
 */const la=0xffffffffffffffffn;function ba(r,a){return(r<<a|r>>64n-a)&0xffffffffffffffffn}function Ia(r,a){return r*a&la}function tn(r){return function(){let a=BigInt(r&la),t=BigInt(r>>64n&la);const d=Ia(ba(Ia(a,5n),7n),9n);return t^=a,a=(ba(a,24n)^t^t<<16n)&la,t=ba(t,37n),r=t<<64n|a,d}}const ca=tn(0xa187eb39cdcaed8f31c4b365b102e01en),an=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>ca()))),nn=Array.from({length:8},()=>ca()),on=Array.from({length:16},()=>ca()),ua=ca(),mt="w",St="b",ot="p",ya="n",da="b",ta="r",jt="q",st="k",ma="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";class oa{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(a,t){const{color:d,piece:k,from:f,to:p,flags:D,captured:l,promotion:J}=t,q=dt(f),O=dt(p);this.color=d,this.piece=k,this.from=q,this.to=O,this.san=a._moveToSan(t,a._moves({legal:!0})),this.lan=q+O,this.before=a.fen(),a._makeMove(t),this.after=a.fen(),a._undoMove(),this.flags="";for(const Y in ye)ye[Y]&D&&(this.flags+=Ut[Y]);l&&(this.captured=l),J&&(this.promotion=J,this.lan+=J)}isCapture(){return this.flags.indexOf(Ut.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Ut.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Ut.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Ut.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Ut.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Ut.BIG_PAWN)>-1}}const ut=-1,Ut={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"},ye={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},ka={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},rn={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},sn={...ka,...rn},ue={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},fa={b:[16,32,17,15],w:[-16,-32,-17,-15]},Da={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},ln=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],dn=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],cn={p:1,n:2,b:4,r:8,q:16,k:32},pn="pnbrqkPNBRQK",_a=[ya,da,ta,jt],gn=7,bn=6,un=1,mn=0,ra={[st]:ye.KSIDE_CASTLE,[jt]:ye.QSIDE_CASTLE},Lt={w:[{square:ue.a1,flag:ye.QSIDE_CASTLE},{square:ue.h1,flag:ye.KSIDE_CASTLE}],b:[{square:ue.a8,flag:ye.QSIDE_CASTLE},{square:ue.h8,flag:ye.KSIDE_CASTLE}]},fn={b:un,w:bn},ha="--";function Gt(r){return r>>4}function aa(r){return r&15}function Pa(r){return"0123456789".indexOf(r)!==-1}function dt(r){const a=aa(r),t=Gt(r);return"abcdefgh".substring(a,a+1)+"87654321".substring(t,t+1)}function Zt(r){return r===mt?St:mt}function hn(r){const a=r.split(/\s+/);if(a.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};const t=parseInt(a[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};const d=parseInt(a[4],10);if(isNaN(d)||d<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(a[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(a[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(a[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};const k=a[0].split("/");if(k.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let p=0;p<k.length;p++){let D=0,l=!1;for(let J=0;J<k[p].length;J++)if(Pa(k[p][J])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};D+=parseInt(k[p][J],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(k[p][J]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};D+=1,l=!1}if(D!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(a[3][1]=="3"&&a[1]=="w"||a[3][1]=="6"&&a[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};const f=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(const{color:p,regex:D}of f){if(!D.test(a[0]))return{ok:!1,error:`Invalid FEN: missing ${p} king`};if((a[0].match(D)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${p} kings`}}return Array.from(k[0]+k[7]).some(p=>p.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function xn(r,a){const t=r.from,d=r.to,k=r.piece;let f=0,p=0,D=0;for(let l=0,J=a.length;l<J;l++){const q=a[l].from,O=a[l].to,Y=a[l].piece;k===Y&&t!==q&&d===O&&(f++,Gt(t)===Gt(q)&&p++,aa(t)===aa(q)&&D++)}return f>0?p>0&&D>0?dt(t):D>0?dt(t).charAt(1):dt(t).charAt(0):""}function Mt(r,a,t,d,k,f=void 0,p=ye.NORMAL){const D=Gt(d);if(k===ot&&(D===gn||D===mn))for(let l=0;l<_a.length;l++){const J=_a[l];r.push({color:a,from:t,to:d,piece:k,captured:f,promotion:J,flags:p|ye.PROMOTION})}else r.push({color:a,from:t,to:d,piece:k,captured:f,flags:p})}function Ea(r){let a=r.charAt(0);return a>="a"&&a<="h"?r.match(/[a-h]\d.*[a-h]\d/)?void 0:ot:(a=a.toLowerCase(),a==="o"?st:a)}function xa(r){return r.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}class Ta{_board=new Array(128);_turn=mt;_header={};_kings={w:ut,b:ut};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(a=ma,{skipValidation:t=!1}={}){this.load(a,{skipValidation:t})}clear({preserveHeaders:a=!1}={}){this._board=new Array(128),this._kings={w:ut,b:ut},this._turn=mt,this._castling={w:0,b:0},this._epSquare=ut,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=a?this._header:{...sn},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(a,{skipValidation:t=!1,preserveHeaders:d=!1}={}){let k=a.split(/\s+/);if(k.length>=2&&k.length<6){const D=["-","-","0","1"];a=k.concat(D.slice(-(6-k.length))).join(" ")}if(k=a.split(/\s+/),!t){const{ok:D,error:l}=hn(a);if(!D)throw new Error(l)}const f=k[0];let p=0;this.clear({preserveHeaders:d});for(let D=0;D<f.length;D++){const l=f.charAt(D);if(l==="/")p+=8;else if(Pa(l))p+=parseInt(l,10);else{const J=l<"a"?mt:St;this._put({type:l.toLowerCase(),color:J},dt(p)),p++}}this._turn=k[1],k[2].indexOf("K")>-1&&(this._castling.w|=ye.KSIDE_CASTLE),k[2].indexOf("Q")>-1&&(this._castling.w|=ye.QSIDE_CASTLE),k[2].indexOf("k")>-1&&(this._castling.b|=ye.KSIDE_CASTLE),k[2].indexOf("q")>-1&&(this._castling.b|=ye.QSIDE_CASTLE),this._epSquare=k[3]==="-"?ut:ue[k[3]],this._halfMoves=parseInt(k[4],10),this._moveNumber=parseInt(k[5],10),this._hash=this._computeHash(),this._updateSetup(a),this._incPositionCount()}fen({forceEnpassantSquare:a=!1}={}){let t=0,d="";for(let p=ue.a8;p<=ue.h1;p++){if(this._board[p]){t>0&&(d+=t,t=0);const{color:D,type:l}=this._board[p];d+=D===mt?l.toUpperCase():l.toLowerCase()}else t++;p+1&136&&(t>0&&(d+=t),p!==ue.h1&&(d+="/"),t=0,p+=8)}let k="";this._castling[mt]&ye.KSIDE_CASTLE&&(k+="K"),this._castling[mt]&ye.QSIDE_CASTLE&&(k+="Q"),this._castling[St]&ye.KSIDE_CASTLE&&(k+="k"),this._castling[St]&ye.QSIDE_CASTLE&&(k+="q"),k=k||"-";let f="-";if(this._epSquare!==ut)if(a)f=dt(this._epSquare);else{const p=this._epSquare+(this._turn===mt?16:-16),D=[p+1,p-1];for(const l of D){if(l&136)continue;const J=this._turn;if(this._board[l]?.color===J&&this._board[l]?.type===ot){this._makeMove({color:J,from:l,to:this._epSquare,piece:ot,captured:ot,flags:ye.EP_CAPTURE});const q=!this._isKingAttacked(J);if(this._undoMove(),q){f=dt(this._epSquare);break}}}}return[d,this._turn,k,f,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(a){if(!this._board[a])return 0n;const{color:t,type:d}=this._board[a],k={w:0,b:1}[t],f={p:0,n:1,b:2,r:3,q:4,k:5}[d];return an[k][f][a]}_epKey(){return this._epSquare===ut?0n:nn[this._epSquare&7]}_castlingKey(){const a=this._castling.w>>5|this._castling.b>>3;return on[a]}_computeHash(){let a=0n;for(let t=ue.a8;t<=ue.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(a^=this._pieceKey(t))}return a^=this._epKey(),a^=this._castlingKey(),this._turn==="b"&&(a^=ua),a}_updateSetup(a){this._history.length>0||(a!==ma?(this._header.SetUp="1",this._header.FEN=a):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(ma)}get(a){return this._board[ue[a]]}findPiece(a){const t=[];for(let d=ue.a8;d<=ue.h1;d++){if(d&136){d+=7;continue}!this._board[d]||this._board[d]?.color!==a.color||this._board[d].color===a.color&&this._board[d].type===a.type&&t.push(dt(d))}return t}put({type:a,color:t},d){return this._put({type:a,color:t},d)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(a,t){this._hash^=this._pieceKey(a),this._board[a]=t,this._hash^=this._pieceKey(a)}_put({type:a,color:t},d){if(pn.indexOf(a.toLowerCase())===-1||!(d in ue))return!1;const k=ue[d];if(a==st&&!(this._kings[t]==ut||this._kings[t]==k))return!1;const f=this._board[k];return f&&f.type===st&&(this._kings[f.color]=ut),this._set(k,{type:a,color:t}),a===st&&(this._kings[t]=k),!0}_clear(a){this._hash^=this._pieceKey(a),delete this._board[a]}remove(a){const t=this.get(a);return this._clear(ue[a]),t&&t.type===st&&(this._kings[t.color]=ut),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();const a=this._board[ue.e1]?.type===st&&this._board[ue.e1]?.color===mt,t=this._board[ue.e8]?.type===st&&this._board[ue.e8]?.color===St;(!a||this._board[ue.a1]?.type!==ta||this._board[ue.a1]?.color!==mt)&&(this._castling.w&=-65),(!a||this._board[ue.h1]?.type!==ta||this._board[ue.h1]?.color!==mt)&&(this._castling.w&=-33),(!t||this._board[ue.a8]?.type!==ta||this._board[ue.a8]?.color!==St)&&(this._castling.b&=-65),(!t||this._board[ue.h8]?.type!==ta||this._board[ue.h8]?.color!==St)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===ut)return;const a=this._epSquare+(this._turn===mt?-16:16),t=this._epSquare+(this._turn===mt?16:-16),d=[t+1,t-1];if(this._board[a]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==Zt(this._turn)||this._board[t]?.type!==ot){this._hash^=this._epKey(),this._epSquare=ut;return}const k=f=>!(f&136)&&this._board[f]?.color===this._turn&&this._board[f]?.type===ot;d.some(k)||(this._hash^=this._epKey(),this._epSquare=ut)}_attacked(a,t,d){const k=[];for(let f=ue.a8;f<=ue.h1;f++){if(f&136){f+=7;continue}if(this._board[f]===void 0||this._board[f].color!==a)continue;const p=this._board[f],D=f-t;if(D===0)continue;const l=D+119;if(ln[l]&cn[p.type]){if(p.type===ot){if(D>0&&p.color===mt||D<=0&&p.color===St)if(d)k.push(dt(f));else return!0;continue}if(p.type==="n"||p.type==="k")if(d){k.push(dt(f));continue}else return!0;const J=dn[l];let q=f+J,O=!1;for(;q!==t;){if(this._board[q]!=null){O=!0;break}q+=J}if(!O)if(d){k.push(dt(f));continue}else return!0}}return d?k:!1}attackers(a,t){return t?this._attacked(t,ue[a],!0):this._attacked(this._turn,ue[a],!0)}_isKingAttacked(a){const t=this._kings[a];return t===-1?!1:this._attacked(Zt(a),t)}hash(){return this._hash.toString(16)}isAttacked(a,t){return this._attacked(t,ue[a])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){const a={b:0,n:0,r:0,q:0,k:0,p:0},t=[];let d=0,k=0;for(let f=ue.a8;f<=ue.h1;f++){if(k=(k+1)%2,f&136){f+=7;continue}const p=this._board[f];p&&(a[p.type]=p.type in a?a[p.type]+1:1,p.type===da&&t.push(k),d++)}if(d===2)return!0;if(d===3&&(a[da]===1||a[ya]===1))return!0;if(d===a[da]+2){let f=0;const p=t.length;for(let D=0;D<p;D++)f+=t[D];if(f===0||f===p)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:a=!1,square:t=void 0,piece:d=void 0}={}){const k=this._moves({square:t,piece:d});return a?k.map(f=>new oa(this,f)):k.map(f=>this._moveToSan(f,k))}_moves({legal:a=!0,piece:t=void 0,square:d=void 0}={}){const k=d?d.toLowerCase():void 0,f=t?.toLowerCase(),p=[],D=this._turn,l=Zt(D);let J=ue.a8,q=ue.h1,O=!1;if(k)if(k in ue)J=q=ue[k],O=!0;else return[];for(let te=J;te<=q;te++){if(te&136){te+=7;continue}if(!this._board[te]||this._board[te].color===l)continue;const{type:oe}=this._board[te];let Me;if(oe===ot){if(f&&f!==oe)continue;Me=te+fa[D][0],this._board[Me]||(Mt(p,D,te,Me,ot),Me=te+fa[D][1],fn[D]===Gt(te)&&!this._board[Me]&&Mt(p,D,te,Me,ot,void 0,ye.BIG_PAWN));for(let ct=2;ct<4;ct++)Me=te+fa[D][ct],!(Me&136)&&(this._board[Me]?.color===l?Mt(p,D,te,Me,ot,this._board[Me].type,ye.CAPTURE):Me===this._epSquare&&Mt(p,D,te,Me,ot,ot,ye.EP_CAPTURE))}else{if(f&&f!==oe)continue;for(let ct=0,vt=Da[oe].length;ct<vt;ct++){const Ct=Da[oe][ct];for(Me=te;Me+=Ct,!(Me&136);){if(!this._board[Me])Mt(p,D,te,Me,oe);else{if(this._board[Me].color===D)break;Mt(p,D,te,Me,oe,this._board[Me].type,ye.CAPTURE);break}if(oe===ya||oe===st)break}}}}if((f===void 0||f===st)&&(!O||q===this._kings[D])){if(this._castling[D]&ye.KSIDE_CASTLE){const te=this._kings[D],oe=te+2;!this._board[te+1]&&!this._board[oe]&&!this._attacked(l,this._kings[D])&&!this._attacked(l,te+1)&&!this._attacked(l,oe)&&Mt(p,D,this._kings[D],oe,st,void 0,ye.KSIDE_CASTLE)}if(this._castling[D]&ye.QSIDE_CASTLE){const te=this._kings[D],oe=te-2;!this._board[te-1]&&!this._board[te-2]&&!this._board[te-3]&&!this._attacked(l,this._kings[D])&&!this._attacked(l,te-1)&&!this._attacked(l,oe)&&Mt(p,D,this._kings[D],oe,st,void 0,ye.QSIDE_CASTLE)}}if(!a||this._kings[D]===-1)return p;const Y=[];for(let te=0,oe=p.length;te<oe;te++)this._makeMove(p[te]),this._isKingAttacked(D)||Y.push(p[te]),this._undoMove();return Y}move(a,{strict:t=!1}={}){let d=null;if(typeof a=="string")d=this._moveFromSan(a,t);else if(a===null)d=this._moveFromSan(ha,t);else if(typeof a=="object"){const f=this._moves();for(let p=0,D=f.length;p<D;p++)if(a.from===dt(f[p].from)&&a.to===dt(f[p].to)&&(!("promotion"in f[p])||a.promotion===f[p].promotion)){d=f[p];break}}if(!d)throw typeof a=="string"?new Error(`Invalid move: ${a}`):new Error(`Invalid move: ${JSON.stringify(a)}`);if(this.isCheck()&&d.flags&ye.NULL_MOVE)throw new Error("Null move not allowed when in check");const k=new oa(this,d);return this._makeMove(d),this._incPositionCount(),k}_push(a){this._history.push({move:a,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(a,t){this._hash^=this._pieceKey(a),this._board[t]=this._board[a],delete this._board[a],this._hash^=this._pieceKey(t)}_makeMove(a){const t=this._turn,d=Zt(t);if(this._push(a),a.flags&ye.NULL_MOVE){t===St&&this._moveNumber++,this._halfMoves++,this._turn=d,this._epSquare=ut;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),a.captured&&(this._hash^=this._pieceKey(a.to)),this._movePiece(a.from,a.to),a.flags&ye.EP_CAPTURE&&(this._turn===St?this._clear(a.to-16):this._clear(a.to+16)),a.promotion&&(this._clear(a.to),this._set(a.to,{type:a.promotion,color:t})),this._board[a.to].type===st){if(this._kings[t]=a.to,a.flags&ye.KSIDE_CASTLE){const k=a.to-1,f=a.to+1;this._movePiece(f,k)}else if(a.flags&ye.QSIDE_CASTLE){const k=a.to+1,f=a.to-2;this._movePiece(f,k)}this._castling[t]=0}if(this._castling[t]){for(let k=0,f=Lt[t].length;k<f;k++)if(a.from===Lt[t][k].square&&this._castling[t]&Lt[t][k].flag){this._castling[t]^=Lt[t][k].flag;break}}if(this._castling[d]){for(let k=0,f=Lt[d].length;k<f;k++)if(a.to===Lt[d][k].square&&this._castling[d]&Lt[d][k].flag){this._castling[d]^=Lt[d][k].flag;break}}if(this._hash^=this._castlingKey(),a.flags&ye.BIG_PAWN){let k;t===St?k=a.to-16:k=a.to+16,!(a.to-1&136)&&this._board[a.to-1]?.type===ot&&this._board[a.to-1]?.color===d||!(a.to+1&136)&&this._board[a.to+1]?.type===ot&&this._board[a.to+1]?.color===d?(this._epSquare=k,this._hash^=this._epKey()):this._epSquare=ut}else this._epSquare=ut;a.piece===ot?this._halfMoves=0:a.flags&(ye.CAPTURE|ye.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===St&&this._moveNumber++,this._turn=d,this._hash^=ua}undo(){const a=this._hash,t=this._undoMove();if(t){const d=new oa(this,t);return this._decPositionCount(a),d}return null}_undoMove(){const a=this._history.pop();if(a===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();const t=a.move;this._kings=a.kings,this._turn=a.turn,this._castling=a.castling,this._epSquare=a.epSquare,this._halfMoves=a.halfMoves,this._moveNumber=a.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=ua;const d=this._turn,k=Zt(d);if(t.flags&ye.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:d})),t.captured)if(t.flags&ye.EP_CAPTURE){let f;d===St?f=t.to-16:f=t.to+16,this._set(f,{type:ot,color:k})}else this._set(t.to,{type:t.captured,color:k});if(t.flags&(ye.KSIDE_CASTLE|ye.QSIDE_CASTLE)){let f,p;t.flags&ye.KSIDE_CASTLE?(f=t.to+1,p=t.to-1):(f=t.to-2,p=t.to+1),this._movePiece(p,f)}return t}pgn({newline:a=`
`,maxWidth:t=0}={}){const d=[];let k=!1;for(const Y in this._header)this._header[Y]&&d.push(`[${Y} "${this._header[Y]}"]`+a),k=!0;k&&this._history.length&&d.push(a);const f=Y=>{const te=this._comments[this.fen()];if(typeof te<"u"){const oe=Y.length>0?" ":"";Y=`${Y}${oe}{${te}}`}return Y},p=[];for(;this._history.length>0;)p.push(this._undoMove());const D=[];let l="";for(p.length===0&&D.push(f(""));p.length>0;){l=f(l);const Y=p.pop();if(!Y)break;if(!this._history.length&&Y.color==="b"){const te=`${this._moveNumber}. ...`;l=l?`${l} ${te}`:te}else Y.color==="w"&&(l.length&&D.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(Y,this._moves({legal:!0})),this._makeMove(Y)}if(l.length&&D.push(f(l)),D.push(this._header.Result||"*"),t===0)return d.join("")+D.join(" ");const J=function(){return d.length>0&&d[d.length-1]===" "?(d.pop(),!0):!1},q=function(Y,te){for(const oe of te.split(" "))if(oe){if(Y+oe.length>t){for(;J();)Y--;d.push(a),Y=0}d.push(oe),Y+=oe.length,d.push(" "),Y++}return J()&&Y--,Y};let O=0;for(let Y=0;Y<D.length;Y++){if(O+D[Y].length>t&&D[Y].includes("{")){O=q(O,D[Y]);continue}O+D[Y].length>t&&Y!==0?(d[d.length-1]===" "&&d.pop(),d.push(a),O=0):Y!==0&&(d.push(" "),O++),d.push(D[Y]),O+=D[Y].length}return d.join("")}header(...a){for(let t=0;t<a.length;t+=2)typeof a[t]=="string"&&typeof a[t+1]=="string"&&(this._header[a[t]]=a[t+1]);return this._header}setHeader(a,t){return this._header[a]=t??ka[a]??null,this.getHeaders()}removeHeader(a){return a in this._header?(this._header[a]=ka[a]||null,!0):!1}getHeaders(){const a={};for(const[t,d]of Object.entries(this._header))d!==null&&(a[t]=d);return a}loadPgn(a,{strict:t=!1,newlineChar:d=`\r?
`}={}){d!==`\r?
`&&(a=a.replace(new RegExp(d,"g"),`
`));const k=en(a);this.reset();const f=k.headers;let p="";for(const J in f)J.toLowerCase()==="fen"&&(p=f[J]),this.header(J,f[J]);if(!t)p&&this.load(p,{preserveHeaders:!0});else if(f.SetUp==="1"){if(!("FEN"in f))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(f.FEN,{preserveHeaders:!0})}let D=k.root;for(;D;){if(D.move){const J=this._moveFromSan(D.move,t);if(J==null)throw new Error(`Invalid move in PGN: ${D.move}`);this._makeMove(J),this._incPositionCount()}D.comment!==void 0&&(this._comments[this.fen()]=D.comment),D=D.variations[0]}const l=k.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(a,t){let d="";if(a.flags&ye.KSIDE_CASTLE)d="O-O";else if(a.flags&ye.QSIDE_CASTLE)d="O-O-O";else{if(a.flags&ye.NULL_MOVE)return ha;if(a.piece!==ot){const k=xn(a,t);d+=a.piece.toUpperCase()+k}a.flags&(ye.CAPTURE|ye.EP_CAPTURE)&&(a.piece===ot&&(d+=dt(a.from)[0]),d+="x"),d+=dt(a.to),a.promotion&&(d+="="+a.promotion.toUpperCase())}return this._makeMove(a),this.isCheck()&&(this.isCheckmate()?d+="#":d+="+"),this._undoMove(),d}_moveFromSan(a,t=!1){let d=xa(a);if(t||(d==="0-0"?d="O-O":d==="0-0-0"&&(d="O-O-O")),d==ha)return{color:this._turn,from:0,to:0,piece:"k",flags:ye.NULL_MOVE};let k=Ea(d),f=this._moves({legal:!0,piece:k});for(let Y=0,te=f.length;Y<te;Y++)if(d===xa(this._moveToSan(f[Y],f)))return f[Y];if(t)return null;let p,D,l,J,q,O=!1;if(D=d.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),D?(p=D[1],l=D[2],J=D[3],q=D[4],l.length==1&&(O=!0)):(D=d.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),D&&(p=D[1],l=D[2],J=D[3],q=D[4],l.length==1&&(O=!0))),k=Ea(d),f=this._moves({legal:!0,piece:p||k}),!J)return null;for(let Y=0,te=f.length;Y<te;Y++)if(l){if((!p||p.toLowerCase()==f[Y].piece)&&ue[l]==f[Y].from&&ue[J]==f[Y].to&&(!q||q.toLowerCase()==f[Y].promotion))return f[Y];if(O){const oe=dt(f[Y].from);if((!p||p.toLowerCase()==f[Y].piece)&&ue[J]==f[Y].to&&(l==oe[0]||l==oe[1])&&(!q||q.toLowerCase()==f[Y].promotion))return f[Y]}}else if(d===xa(this._moveToSan(f[Y],f)).replace("x",""))return f[Y];return null}ascii(){let a=`   +------------------------+
`;for(let t=ue.a8;t<=ue.h1;t++){if(aa(t)===0&&(a+=" "+"87654321"[Gt(t)]+" |"),this._board[t]){const d=this._board[t].type,f=this._board[t].color===mt?d.toUpperCase():d.toLowerCase();a+=" "+f+" "}else a+=" . ";t+1&136&&(a+=`|
`,t+=8)}return a+=`   +------------------------+
`,a+="     a  b  c  d  e  f  g  h",a}perft(a){const t=this._moves({legal:!1});let d=0;const k=this._turn;for(let f=0,p=t.length;f<p;f++)this._makeMove(t[f]),this._isKingAttacked(k)||(a-1>0?d+=this.perft(a-1):d++),this._undoMove();return d}setTurn(a){return this._turn==a?!1:(this.move("--"),!0)}turn(){return this._turn}board(){const a=[];let t=[];for(let d=ue.a8;d<=ue.h1;d++)this._board[d]==null?t.push(null):t.push({square:dt(d),type:this._board[d].type,color:this._board[d].color}),d+1&136&&(a.push(t),t=[],d+=8);return a}squareColor(a){if(a in ue){const t=ue[a];return(Gt(t)+aa(t))%2===0?"light":"dark"}return null}history({verbose:a=!1}={}){const t=[],d=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){const k=t.pop();if(!k)break;a?d.push(new oa(this,k)):d.push(this._moveToSan(k,this._moves())),this._makeMove(k)}return d}_getPositionCount(a){return this._positionCount.get(a)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(a){const t=this._positionCount.get(a)??0;t===1?this._positionCount.delete(a):this._positionCount.set(a,t-1)}_pruneComments(){const a=[],t={},d=k=>{k in this._comments&&(t[k]=this._comments[k])};for(;this._history.length>0;)a.push(this._undoMove());for(d(this.fen());;){const k=a.pop();if(!k)break;this._makeMove(k),d(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(a){this._comments[this.fen()]=a.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){const a=this._comments[this.fen()];return delete this._comments[this.fen()],a}getComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>({fen:a,comment:this._comments[a]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(a=>{const t=this._comments[a];return delete this._comments[a],{fen:a,comment:t}})}setCastlingRights(a,t){for(const k of[st,jt])t[k]!==void 0&&(t[k]?this._castling[a]|=ra[k]:this._castling[a]&=~ra[k]);this._updateCastlingRights();const d=this.getCastlingRights(a);return(t[st]===void 0||t[st]===d[st])&&(t[jt]===void 0||t[jt]===d[jt])}getCastlingRights(a){return{[st]:(this._castling[a]&ra[st])!==0,[jt]:(this._castling[a]&ra[jt])!==0}}moveNumber(){return this._moveNumber}}async function wn(r,a={}){const t=a.currentUser||{},d=a.userRole||t?.role||"employee";let k="chat",f=[],p=null,D=[],l=[],J=null,q=null,O=!1,Y=null,te=null;r.innerHTML=`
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
  `,vn(),await At(),He();const oe=r.querySelector("#tab-nav-chat"),Me=r.querySelector("#tab-nav-lounge"),ct=r.querySelector("#bonding-chat-main-wrap"),vt=r.querySelector("#bonding-lounge-main-wrap");oe?.addEventListener("click",async()=>{k="chat",oe.classList.add("active"),Me.classList.remove("active"),ct.style.display="grid",vt.style.display="none",He(),p&&await Ye(p._id)}),Me?.addEventListener("click",async()=>{k="lounge_games",Me.classList.add("active"),oe.classList.remove("active"),ct.style.display="none",vt.style.display="block",await n()}),r.querySelector("#btn-top-new-chat")?.addEventListener("click",M),r.querySelector("#btn-top-new-group")?.addEventListener("click",B),r.querySelector("#btn-top-challenge")?.addEventListener("click",()=>w());const Ct=r.querySelector("#bonding-search-input");Ct&&Ct.addEventListener("input",o=>{const i=o.target.value.toLowerCase().trim();r.querySelectorAll(".bonding-channel-item").forEach(s=>{const g=s.textContent.toLowerCase();s.style.display=g.includes(i)?"flex":"none"})}),Bt(),new MutationObserver((o,i)=>{document.body.contains(r)||(q&&clearInterval(q),te&&clearInterval(te),i.disconnect())}).observe(document.body,{childList:!0,subtree:!0});async function At(){try{const[o,i]=await Promise.all([Ve("/bonding/channels").catch(()=>[]),Ve("/bonding/colleagues").catch(()=>[])]);if(f=o,D=i,f.length>0){const e=localStorage.getItem("ci360_bonding_active_channel");e&&f.some(s=>s._id===e)?p=f.find(s=>s._id===e):p||(p=f.find(s=>s.name.includes("Lounge"))||f[0])}pt(),p&&await Ye(p._id)}catch(o){console.error("Failed to load bonding data",o)}}async function Ye(o,i=!1){if(o)try{localStorage.setItem("ci360_bonding_active_channel",o),l=await Ve(`/bonding/channels/${o}/messages`),i?E():ne()}catch(e){console.error("Failed to load messages",e)}}let It=0;function Bt(){q&&clearInterval(q),q=setInterval(async()=>{try{if(!document.body.contains(r)){clearInterval(q);return}if(It++,It%2===0){const o=await Ve("/bonding/channels").catch(()=>null);o&&JSON.stringify(o.map(i=>i._id+i.lastMessage?.sentAt))!==JSON.stringify(f.map(i=>i._id+i.lastMessage?.sentAt))&&(f=o,pt())}k==="chat"&&p?await Ye(p._id,!0):k==="lounge_games"&&await n(!0)}catch{}},3e3)}function pt(){const o=r.querySelector("#bonding-group-list"),i=r.querySelector("#bonding-direct-list");if(!o||!i)return;const e=f.filter(g=>g.type==="group"),s=f.filter(g=>g.type==="direct");if(e.length===0)o.innerHTML='<div class="bonding-empty-text">No group lounges yet. Click + New Group to start one!</div>';else{const g=t?._id||t?.id,x=d==="superadmin"||t?.role==="superadmin";o.innerHTML=e.map(c=>{const W=p&&p._id===c._id,z=c.createdBy&&c.createdBy.userId&&String(c.createdBy.userId)===String(g)||x;return`
          <div class="bonding-channel-item ${W?"active":""}" data-channel-id="${c._id}">
            <div class="bonding-channel-icon">${c.avatar||"👥"}</div>
            <div class="bonding-channel-info">
              <div class="bonding-channel-name">${u(c.name)}</div>
              <div class="bonding-channel-preview">${u(c.lastMessage?.content||"No messages yet")}</div>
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
        `}).join("")}s.length===0?i.innerHTML='<div class="bonding-empty-text">No direct messages yet. Click + New Chat to start a conversation!</div>':i.innerHTML=s.map(g=>{const x=p&&p._id===g._id,c=g.displayName||g.name||"Colleague",W=c.slice(0,1).toUpperCase();return`
          <div class="bonding-channel-item ${x?"active":""}" data-channel-id="${g._id}">
            <div class="bonding-channel-avatar">${W}</div>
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
        `}).join(""),Ft()}function Ft(){const o=r.querySelectorAll(".bonding-channel-item");o.forEach(i=>{i.onclick=async e=>{if(e.target.closest(".bonding-channel-del-btn")||e.target.closest(".bonding-channel-leave-btn"))return;const s=i.dataset.channelId,g=f.find(x=>x._id===s);if(g){p=g,o.forEach(c=>c.classList.remove("active")),i.classList.add("active");const x=r.querySelector("#bonding-chat-main-wrap");x&&(x.classList.remove("mobile-view-sidebar"),x.classList.add("mobile-view-chat")),He(),await Ye(g._id)}}}),r.querySelectorAll(".bonding-channel-leave-btn").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.channelId,x=f.find(c=>c._id===s)?.name||"this group";if(confirm(`Are you sure you want to leave the group "${x}"?`))try{i.disabled=!0,await $e(`/bonding/channels/${s}/leave`,{}),$(`You left "${x}"`,"info"),f=f.filter(c=>c._id!==s),p&&p._id===s&&(p=f.find(c=>c.type==="group")||f[0]||null,He(),p&&await Ye(p._id)),pt()}catch(c){$(c.message||"Failed to leave group","error"),i.disabled=!1}}}),r.querySelectorAll(".bonding-channel-del-btn").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.channelId,g=f.find(W=>W._id===s),x=g&&g.type==="direct",c=x?"this 1-on-1 chat":`the group "${g?.name||""}"`;if(confirm(`Are you sure you want to delete ${c}? All messages will be permanently removed.`))try{i.disabled=!0,await ht(`/bonding/channels/${s}`),$(x?"1-on-1 chat deleted":"Group deleted","success"),f=f.filter(W=>W._id!==s),p&&p._id===s&&(p=f[0]||null,He(),p&&await Ye(p._id)),pt()}catch(W){$(W.message||"Failed to delete conversation","error"),i.disabled=!1}}}),r.querySelector("#btn-create-group")?.addEventListener("click",B),r.querySelector("#btn-new-direct-chat")?.addEventListener("click",M)}function He(){const o=r.querySelector("#bonding-chat-panel");if(!o)return;if(!p){o.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">💬</div>
          <h4>Select a Conversation</h4>
          <p>Choose a group lounge or direct message on the left to start chatting with your colleagues.</p>
        </div>
      `;return}const i=u(p.displayName||p.name),e=(p.members||[]).length,s=p.type==="group",g=t?._id||t?.id,x=s?null:(p.members||[]).find(z=>z.userId?.toString()!==g?.toString()),c=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(g),W=d==="superadmin"||t?.role==="superadmin",K=c||W;o.innerHTML=`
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
        ${Ge()}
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
    `,Dt(x),ze(x),yt(),v()}function Ge(){if(!l||l.length===0)return`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">👋</div>
          <h4>No messages yet</h4>
          <p>Be the first to say hello or challenge a colleague to a multiplayer game!</p>
        </div>
      `;const o=t?._id||t?.id;return l.map(i=>{const e=i.sender&&i.sender.userId&&o&&i.sender.userId.toString()===o.toString();if(i.type==="system")return`
          <div class="bonding-msg-system" data-msg-id="${i._id}">
            <span>ℹ️</span> <span>${u(i.content)}</span>
            <button class="bonding-msg-del-btn mini" data-msg-id="${i._id}" title="Delete Message">&times;</button>
          </div>
        `;if(i.type==="challenge"&&i.challengeData){const c=i.challengeData,W=c.gameTitle||"Game Challenge",K=c.gameType||"dotsboxes",z=K==="dotsboxes"?"🎮":K==="scribble"?"🎨":K==="ludo"?"🎲":K==="chess"?"♟️":"❌",_=c.gameState?.invitationId,re=c.targetUserId?.toString(),fe=i.sender?.userId?.toString(),he=o&&re===o.toString(),ae=o&&fe===o.toString();return`
          <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${i._id}">
            <div class="bonding-msg-avatar" title="${u(i.sender?.name||"Teammate")}">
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
                  <div class="game-bubble-icon">${z}</div>
                  <div class="game-bubble-details">
                    <h4 class="game-bubble-title">${u(W)}</h4>
                    <p class="game-bubble-desc">${u(i.content)}</p>
                  </div>
                </div>

                <div class="game-bubble-status">
                  ${c.status==="pending"?'<span class="badge amber">⏳ Awaiting Response</span>':c.status==="active"||c.status==="accepted"?'<span class="badge green">🟢 Match Active</span>':c.status==="declined"?'<span class="badge red">❌ Challenge Declined</span>':c.status==="cancelled"?'<span class="badge gray">🚫 Challenge Cancelled</span>':`<span class="badge gray">${u(c.status?.toUpperCase()||"COMPLETED")}</span>`}
                </div>

                <div class="game-bubble-actions">
                  ${c.status==="pending"&&he?`
                      <button class="game-btn-accept btn-respond-invite" data-invite-id="${_}" data-action="accept">
                        ⚔️ Accept Challenge
                      </button>
                      <button class="game-btn-decline btn-respond-invite" data-invite-id="${_}" data-action="decline">
                        Decline
                      </button>
                    `:c.status==="pending"&&ae?`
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

              ${Ce(i)}
            </div>
          </div>
        `}const s=u(i.sender?.name||"Teammate"),g=C(i.createdAt),x=Ce(i);return`
        <div class="bonding-msg-row ${e?"self":"other"}" data-msg-id="${i._id}">
          <div class="bonding-msg-avatar" title="${s}">${s.slice(0,1).toUpperCase()}</div>
          <div class="bonding-msg-bubble-wrap">
            <div class="bonding-msg-meta">
              <span class="bonding-msg-time">${g}</span>
              <button class="bonding-msg-del-btn" data-msg-id="${i._id}" title="Delete Message">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="3 6 5 6 21 6"></polyline>
                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                </svg>
              </button>
            </div>
            <div class="bonding-msg-bubble">
              ${u(i.content).replace(/\n/g,"<br/>")}
            </div>
            ${x}
          </div>
        </div>
      `}).join("")}function Ce(o){const i=o.reactions||[];return!i||i.length===0?"":`
      <div class="bonding-reactions-row">
        ${i.map(s=>{const g=t?._id||t?.id;return`
        <button class="bonding-rxn-tag ${(s.users||[]).some(c=>c.toString()===g?.toString())?"active":""}" data-msg-id="${o._id}" data-emoji="${s.emoji}">
          <span>${s.emoji}</span> <span>${s.users?s.users.length:1}</span>
        </button>
      `}).join("")}
      </div>
    `}function Dt(o){const i=r.querySelector("#btn-mobile-back-channels");i&&(i.onclick=K=>{K.stopPropagation();const z=r.querySelector("#bonding-chat-main-wrap");z&&(z.classList.remove("mobile-view-chat"),z.classList.add("mobile-view-sidebar"))});const e=r.querySelector("#btn-chat-challenge");e&&(e.onclick=()=>{o?w(null,o.userId||o._id):w()});const s=r.querySelector("#btn-manage-members");s&&(s.onclick=L);const g=r.querySelector("#btn-delete-group");g&&(g.onclick=y);const x=r.querySelector("#btn-leave-group");x&&(x.onclick=N);const c=r.querySelector("#btn-delete-direct");c&&(c.onclick=async()=>{if(p&&confirm("Are you sure you want to delete this 1-on-1 chat? All messages will be permanently removed."))try{c.disabled=!0,await ht(`/bonding/channels/${p._id}`),$("1-on-1 chat deleted successfully","success");const K=p._id;f=f.filter(z=>z._id!==K),p=f[0]||null,pt(),He(),p&&await Ye(p._id)}catch(K){$(K.message||"Could not delete 1-on-1 chat","error"),c.disabled=!1}});const W=r.querySelector("#btn-clear-chat");W&&(W.onclick=async()=>{if(p&&confirm("Are you sure you want to clear all messages in this conversation?"))try{W.disabled=!0,await ht(`/bonding/channels/${p._id}/messages`),$("Chat messages cleared","success"),l=[],ne()}catch(K){$(K.message||"Could not clear chat messages","error")}finally{W.disabled=!1}})}function ze(o){const i=r.querySelector("#bonding-message-input"),e=r.querySelector("#btn-send-message"),s=r.querySelector("#btn-quick-emoji"),g=r.querySelector("#btn-input-challenge");i&&i.addEventListener("keydown",x=>{x.key==="Enter"&&!x.shiftKey&&(x.preventDefault(),kt())}),e&&(e.onclick=kt),g&&(g.onclick=()=>{o?w(null,o.userId||o._id):w()}),s&&(s.onclick=x=>{x.stopPropagation(),i&&b(s,c=>{const W=i.selectionStart??i.value.length,K=i.selectionEnd??i.value.length,z=i.value;i.value=z.substring(0,W)+c+z.substring(K),i.focus();const _=W+c.length;try{i.setSelectionRange(_,_)}catch{}})})}function yt(){r.querySelectorAll(".btn-respond-invite").forEach(s=>{s.onclick=async()=>{const g=s.dataset.inviteId,x=s.dataset.action;await S(g,x)}}),r.querySelectorAll(".btn-launch-match-from-card").forEach(s=>{s.onclick=async()=>{const g=s.dataset.matchId,x=s.dataset.inviteId;if(g){A(g);return}try{s.disabled=!0;const c=await Ve("/bonding/invitations"),K=(c.incoming||[]).concat(c.sent||[]).find(re=>re._id===x||re.matchId&&re.matchId.toString()===x);if(K&&K.matchId){A(K.matchId);return}const _=(await Ve("/bonding/matches").catch(()=>[])||[]).find(re=>re.invitationId===x||re._id===x);if(_){A(_._id);return}$("Match has not started yet or has finished","warning")}catch(c){$(c.message||"Could not load match","error")}finally{s.disabled=!1}}}),r.querySelectorAll(".bonding-msg-del-btn").forEach(s=>{s.onclick=async g=>{g.stopPropagation();const x=s.dataset.msgId;if(confirm("Are you sure you want to delete this message?"))try{s.disabled=!0,await ht(`/bonding/messages/${x}`),l=l.filter(c=>c._id!==x),E(),$("Message deleted","success")}catch(c){$(c.message||"Failed to delete message","error"),s.disabled=!1}}}),r.querySelectorAll(".bonding-rxn-tag").forEach(s=>{s.onclick=async()=>{const g=s.dataset.msgId,x=s.dataset.emoji;await _t(g,x)}}),r.querySelectorAll(".bonding-add-rxn-btn").forEach(s=>{s.onclick=g=>{const x=s.dataset.msgId;j(g.currentTarget,async c=>{await _t(x,c)})}})}async function kt(){const o=r.querySelector("#bonding-message-input");if(!o||!p||O)return;const i=o.value.trim();if(i)try{O=!0,o.value="";const e=await $e(`/bonding/channels/${p._id}/messages`,{content:i,type:"text"});l.push(e),ne(),v()}catch(e){$(e.message||"Failed to send message","error")}finally{O=!1,o.focus()}}async function _t(o,i){try{const e=await $e(`/bonding/messages/${o}/react`,{emoji:i}),s=l.find(g=>g._id===o);s&&(s.reactions=e,E())}catch(e){$(e.message||"Failed to react","error")}}function v(){const o=r.querySelector("#bonding-messages-feed");o&&(o.scrollTop=o.scrollHeight)}function E(){const o=r.querySelector("#bonding-messages-feed");if(!o)return;const i=o.scrollHeight-o.scrollTop<=o.clientHeight+80;o.innerHTML=Ge(),yt(),i&&v()}function ne(){const o=r.querySelector("#bonding-messages-feed");o&&(o.innerHTML=Ge(),yt())}async function n(o=!1){const i=r.querySelector("#bonding-lounge-main-wrap");if(i){o||(i.innerHTML='<div class="bonding-loading-text" style="padding:40px;text-align:center">Loading Games Arena & Live Matches...</div>');try{const e=await Ve("/bonding/games/overview");J=e;const s=e.myStats||{},g=e.availableGames||[],x=e.incomingChallenges||[],c=e.sentChallenges||[],W=e.activeMatches||[],K=e.recentMatches||[],z=t?._id||t?.id;i.innerHTML=`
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
                <span class="badge green">${W.length} Live</span>
              </div>

              ${W.length===0?'<div class="box-empty-text" style="padding: 24px 0">No active matches in progress right now. Accept an invitation or challenge a teammate to begin!</div>':`
                  <div class="lounge-active-matches-list">
                    ${W.map(_=>{const fe=(_.players||_.gameState?.players||[_.player1,_.player2].filter(Boolean)).filter(F=>F.userId&&F.userId.toString()!==z?.toString()),he=_.player1?.userId?.toString()===z?.toString()?_.player2:_.player1,ae=fe.length>0?fe.map(F=>u(F.name)).join(", "):he?.name?u(he.name):"Colleagues",le=z&&_.currentTurnUserId&&_.currentTurnUserId.toString()===z.toString();return`
                        <div class="lounge-active-match-card ${le?"turn-active":""}">
                          <div class="active-match-left">
                            <span class="match-game-icon">${_.gameType==="dotsboxes"?"🎮":_.gameType==="scribble"?"🎨":_.gameType==="ludo"?"🎲":_.gameType==="chess"?"♟️":"❌"}</span>
                            <div>
                              <div class="match-game-title">${u(_.gameTitle)}</div>
                              <div class="match-opp-text">Opponent(s): <strong>${ae}</strong></div>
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
                  ${K.map(_=>{const fe=z&&_.player1.userId.toString()===z.toString()?_.player2:_.player1,he=z&&_.winnerId&&_.winnerId.toString()===z.toString(),ae=_.status==="draw";return`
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
                          <div>Opponent: <strong>${u(fe.name)}</strong></div>
                          <div class="recent-outcome ${he?"win":ae?"draw":"loss"}">
                            ${he?"🏆 VICTORY":ae?"🤝 DRAW":"DEFEAT"}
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
      `,h()}catch(e){i.innerHTML=`
        <div class="bonding-empty-feed">
          <div class="bonding-empty-icon">⚠️</div>
          <h4>Failed to load Games Arena</h4>
          <p>${u(e.message)}</p>
        </div>
      `}}}function h(){r.querySelectorAll(".btn-challenge-game").forEach(i=>{i.onclick=()=>{const e=i.dataset.gameId;w(e)}}),r.querySelectorAll(".btn-respond-invite").forEach(i=>{i.onclick=async()=>{const e=i.dataset.inviteId,s=i.dataset.action;await S(e,s),await n()}}),r.querySelectorAll(".btn-resume-match").forEach(i=>{i.onclick=()=>{const e=i.dataset.matchId;A(e)}}),r.querySelectorAll(".btn-recent-rematch").forEach(i=>{i.onclick=async()=>{const e=i.dataset.matchId;try{i.disabled=!0;const s=await $e(`/bonding/matches/${e}/action`,{action:"rematch"});s.match&&($("Rematch created! Opening arena ⚔️","success"),A(s.match._id))}catch(s){$(s.message||"Could not start rematch","error")}finally{i.disabled=!1}}}),r.querySelectorAll(".btn-delete-match").forEach(i=>{i.onclick=async e=>{e.stopPropagation();const s=i.dataset.matchId;if(confirm("Are you sure you want to delete this match record?"))try{i.disabled=!0,await ht(`/bonding/matches/${s}`),$("Match deleted successfully","success"),await n()}catch(g){$(g.message||"Failed to delete match","error")}finally{i.disabled=!1}}});const o=r.querySelector("#btn-clear-matches");o&&(o.onclick=async()=>{if(confirm("Are you sure you want to delete all completed matches in history?"))try{o.disabled=!0,await ht("/bonding/matches?filter=completed"),$("Completed matches history cleared","success"),await n()}catch(i){$(i.message||"Failed to clear matches","error")}finally{o.disabled=!1}})}function w(o=null,i=null){const e=r.querySelector("#bonding-modals-root"),s=t?._id||t?.id,g=new Set(["employee","admin","superadmin"]),x=D.filter(he=>!he.isSelf&&he._id.toString()!==s?.toString()&&g.has(he.role));let c=o||"dotsboxes",W=i?i.toString():null,K=2,z=W?[W]:[],_="none";function re(){const he=x.find(Z=>Z._id.toString()===W),ae=c==="dotsboxes"||c==="ludo"||c==="scribble",le=K-1,F=z.length===le;e.innerHTML=`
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
              ${ae?`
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
                  ${ae?`Step ${ae?3:2} — Select Colleagues to Play With (${z.length}/${le} Selected) *`:"Step 2 — Select Employee to Challenge *"}
                </div>
                <div class="emp-search-wrap">
                  <input type="text" id="flow-emp-search" placeholder="🔍 Search employee by name or role..." class="bonding-input" />
                </div>

                <div class="eligible-emp-list" id="eligible-emp-list-wrap">
                  ${x.map(Z=>{const Ae=ae?z.includes(Z._id.toString()):W===Z._id.toString();return`
                      <div class="eligible-emp-item ${Ae?"selected":""}" data-user-id="${Z._id}">
                        <div class="emp-item-avatar">${Z.name.slice(0,1).toUpperCase()}</div>
                        <div class="emp-item-info">
                          <span class="emp-item-name">${u(Z.name)}</span>
                          <span class="emp-item-role">${u(Z.role==="superadmin"?"Superadmin":Z.role==="admin"?"Admin":"Employee")} · ${u(Z.email||"")}</span>
                        </div>
                        <button class="btn-select-opponent ${Ae?"active":""}">
                          ${Ae?"Selected ✓":"Select"}
                        </button>
                      </div>
                    `}).join("")}
                </div>
              </div>

              <!-- Confirmation Card -->
              <div class="flow-confirmation-card">
                <div class="confirm-head">Match Summary:</div>
                <div class="confirm-body">
                  <div><strong>Game:</strong> ${c==="dotsboxes"?`🎮 Dots & Boxes (${K} Players)`:c==="scribble"?`🎨 Scribble Draw & Guess (${K} Players)`:c==="ludo"?`🎲 Ludo (${K} Players · 4 Pawns)`:"❌ Tic-Tac-Toe Challenge"}</div>
                  ${ae?`
                    <div><strong>Opponents:</strong> ${z.length>0?z.map(Z=>{const Ae=x.find(ke=>ke._id.toString()===Z);return Ae?`<strong>${u(Ae.name)}</strong>`:"Colleague"}).join(", "):'<span style="color:#ef4444">⚠️ Please select '+le+" colleague(s)</span>"}</div>
                  `:`
                    <div><strong>Opponent:</strong> ${he?`<strong>${u(he.name)}</strong> (${u(he.role)})`:'<span style="color:#ef4444">⚠️ No employee selected yet</span>'}</div>
                  `}
                </div>
              </div>
            </div>

            <div class="bonding-modal-footer">
              <button class="bonding-btn-secondary" id="btn-cancel-challenge-flow">Cancel</button>
              <button class="bonding-btn-primary" id="btn-submit-challenge-flow" ${(ae?!F:!W)?"disabled":""}>
                ${c==="dotsboxes"?`Start ${K}P Dots & Boxes 🎮`:c==="scribble"?`Start ${K}P Scribble 🎨`:c==="ludo"?`Start ${K}P Ludo Match 🎲`:"Send Challenge 🚀"}
              </button>
            </div>
          </div>
        </div>
      `,fe()}function fe(){e.querySelector(".bonding-modal-close").onclick=()=>{e.innerHTML=""},e.querySelector("#btn-cancel-challenge-flow").onclick=()=>{e.innerHTML=""},e.querySelectorAll(".game-pill-btn").forEach(le=>{le.onclick=()=>{c=le.dataset.game,re()}}),e.querySelectorAll(".ludo-mode-btn").forEach(le=>{le.onclick=()=>{K=Number(le.dataset.count),z=z.slice(0,K-1),re()}});const he=e.querySelector("#flow-emp-search");he&&(he.oninput=le=>{const F=le.target.value.toLowerCase().trim();e.querySelectorAll(".eligible-emp-item").forEach(Z=>{const Ae=Z.textContent.toLowerCase();Z.style.display=Ae.includes(F)?"flex":"none"})}),e.querySelectorAll(".eligible-emp-item").forEach(le=>{le.onclick=()=>{const F=le.dataset.userId;if(c==="dotsboxes"||c==="ludo"||c==="scribble"){const Ae=K-1;z.includes(F)?z=z.filter(ke=>ke!==F):z.length<Ae?z.push(F):z[Ae-1]=F}else W=F;re()}});const ae=e.querySelector("#btn-submit-challenge-flow");ae&&(ae.onclick=async()=>{if(c==="scribble"){const le=K-1;if(z.length<le){$(`Please select ${le} colleague(s) to play Scribble with`,"warning");return}try{ae.disabled=!0,ae.textContent="Launching Scribble...";const F=await $e("/bonding/matches/instant-scribble",{playerCount:K,targetUserIds:z});e.innerHTML="",F&&F.match&&openMatchModal(F.match._id);return}catch(F){$(F.message||"Failed to launch Scribble","error"),ae.disabled=!1,ae.textContent=`Start ${K}P Scribble 🎨`;return}}if(c==="dotsboxes"){const le=K-1;if(z.length<le){$(`Please select ${le} colleague(s) to play with`,"warning");return}try{ae.disabled=!0,ae.textContent="Launching Dots & Boxes...";const F=await $e("/bonding/matches/instant-dotsboxes",{playerCount:K,targetUserIds:z});e.innerHTML="",$(`Dots & Boxes match started (${K} Players)! 🎮`,"success"),F&&F._id&&A(F._id)}catch(F){$(F.message||"Failed to start Dots & Boxes match","error"),ae.disabled=!1,ae.textContent=`Start ${K}P Dots & Boxes 🎮`}return}if(c==="ludo"){const le=K-1;if(z.length<le){$(`Please select ${le} colleague(s) to play with`,"warning");return}try{ae.disabled=!0,ae.textContent="Launching Match...";const F=await $e("/bonding/matches/instant-ludo",{playerCount:K,targetUserIds:z});e.innerHTML="",$(`Ludo match started (${K} Players)! 🎲`,"success"),F&&F._id&&A(F._id)}catch(F){$(F.message||"Failed to start Ludo match","error"),ae.disabled=!1,ae.textContent=`Start ${K}P Ludo Match 🎲`}return}if(!W){$("Please select an employee to challenge","warning");return}try{ae.disabled=!0,ae.textContent="Sending Challenge...",await $e("/bonding/invitations",{gameType:c,targetUserId:W,matchSettings:{timerMode:_},channelId:null}),$("Game challenge delivered to personal chat! Awaiting acceptance ⚔️","success"),e.innerHTML="",await loadChannels();const le=f.find(F=>F.type==="direct"&&F.members?.some(Z=>(Z.userId||Z._id)?.toString()===W));le?selectChannel(le):p&&await Ye(p._id),k==="lounge_games"&&await n()}catch(le){$(le.message||"Could not send challenge","error"),ae.disabled=!1,ae.textContent="Send Challenge 🚀"}})}re()}async function S(o,i){if(!(!o||!i))try{const e=await sa(`/bonding/invitations/${o}/respond`,{action:i});i==="accept"?($("Challenge accepted! Entering match arena ⚔️","success"),e.match&&A(e.match._id)):i==="decline"?($("Challenge declined","info"),r.querySelectorAll(`[data-invite-id="${o}"]`).forEach(s=>{const g=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");g&&g.remove()})):i==="cancel"&&($("Challenge cancelled","info"),r.querySelectorAll(`[data-invite-id="${o}"]`).forEach(s=>{const g=s.closest(".lounge-invite-item")||s.closest(".bonding-msg-row");g&&g.remove()})),p&&await Ye(p._id),k==="lounge_games"&&await n()}catch(e){$(e.message||"Action failed","error")}}async function A(o){if(!o)return;Y=o,te&&clearInterval(te);const i=r.querySelector("#bonding-modals-root");let e=null,s=null,g=[],x="",c=null,W=!1,K=!1,z=0;function _(Q){return Q?JSON.stringify({status:Q.status,turn:Q.currentTurnUserId?.toString(),turnColor:Q.turn,movesCount:Q.moves?.length,dice:Q.gameState?.dice,rolled:Q.gameState?.rolled,lastRoll:Q.gameState?.lastRoll,lastRollColor:Q.gameState?.lastRollColor,lastRollBy:Q.gameState?.lastRollBy,lastActionText:Q.gameState?.lastActionText,tokens:Q.gameState?.tokens,board:Q.gameState?.board,grid:Q.gameState?.grid,fen:Q.gameState?.fen,hLines:Q.gameState?.hLines,vLines:Q.gameState?.vLines,boxes:Q.gameState?.boxes,scores:Q.gameState?.scores,phase:Q.gameState?.phase,turnNumber:Q.gameState?.turnNumber,strokesCount:Q.gameState?.strokes?.length,guessesCount:Q.gameState?.guesses?.length,guessedCount:Q.gameState?.guessedUserIds?.length,hintCount:Q.gameState?.hintCount,maskedWord:Q.gameState?.maskedWord,draw:Q.drawOfferedBy?.toString(),rematchOfferedBy:Q.rematchOfferedBy?.toString(),rematchDeclined:!!Q.rematchDeclined}):""}async function re(){try{return e=await Ve(`/bonding/matches/${o}`),e}catch(Q){return $(Q.message||"Could not load match","error"),ke(),null}}if(e=await re(),!e)return;x=_(e);let fe=!1,he="#111827",ae=4,le=null,F=!1,Z=!0,Ae=!1;function ke(){te&&clearInterval(te),le&&clearInterval(le),c&&clearTimeout(c),W=!1,Y=null,i.innerHTML="",k==="lounge_games"&&n(!0),p&&Ye(p._id,!0)}te=setInterval(async()=>{if(!Y||Y!==o){clearInterval(te);return}if(!(K&&Date.now()-z<2500)&&!fe)try{const Q=await Ve(`/bonding/matches/${o}`);if(!Q)return;const pe=_(Q);if(pe!==x){if(x=pe,e=Q,Q.rematchDeclined){$("Rematch was declined","info"),ke();return}ie()}}catch{}},800);function ie(){if(!e)return;const Q=t?._id||t?.id,pe=Q&&e.player1?.userId?.toString()===Q.toString(),Ee=pe?e.player1:e.player2||e.player1,xe=pe&&e.player2||e.player1,Fe=Q&&e.currentTurnUserId&&e.currentTurnUserId.toString()===Q.toString(),we=e.status!=="active",U=i.querySelector("#scribble-guess-input"),V=U?U.value:"",m=U&&document.activeElement===U;let Ie=[];e.gameState?.players&&Array.isArray(e.gameState.players)&&e.gameState.players.length>0?Ie=e.gameState.players:Ie=[e.player1,e.player2].filter(Boolean);const me=[{emoji:"🐻",name:"Gentle Bear"},{emoji:"🦌",name:"Clever Deer"},{emoji:"🦊",name:"Swift Fox"},{emoji:"🦁",name:"Mighty Lion"}];if(Ae){i.innerHTML=`
          <div class="arena-minimized-dock">
            <button type="button" class="arena-restore-pill" id="btn-restore-arena" title="Click to restore game">
              <span class="arena-min-pulse"></span>
              <span>${e.gameType==="scribble"?"🎨":e.gameType==="dotsboxes"?"🎮":e.gameType==="ludo"?"🎲":"❌"}</span>
              <strong>${u(e.gameTitle)}</strong>
              <span class="arena-min-sub">Click to Resume</span>
            </button>
            <button type="button" class="arena-min-close" id="btn-close-arena" title="Exit Match">&times;</button>
          </div>
        `;const de=i.querySelector("#btn-restore-arena");de&&(de.onclick=()=>{Ae=!1,ie()});const R=i.querySelector("#btn-close-arena");R&&(R.onclick=ke);return}if(i.innerHTML=`
        <div class="bonding-modal-backdrop ${Z?"is-fullscreen-backdrop":""}">
          <div class="bonding-modal-card game-arena-modal arena-split-layout ${Z?"is-fullscreen":""}">
            <!-- Top-Right Window Controls: Minimize, Fullscreen Toggle, Close -->
            <div class="arena-window-controls">
              <button type="button" class="arena-win-btn" id="btn-minimize-arena" title="Minimize Game">—</button>
              <button type="button" class="arena-win-btn" id="btn-toggle-fullscreen-arena" title="${Z?"Windowed Mode":"Full Screen"}">${Z?"🗗":"⛶"}</button>
              <button type="button" class="arena-win-btn is-close" id="btn-close-arena" title="Exit Match">&times;</button>
            </div>

            <!-- Left Sidebar Panel with Players & Controls -->
            <aside class="arena-sidebar-panel">
              <div class="arena-sidebar-players">
                ${Ie.map((de,R)=>{const Ne=me[R]||{emoji:"🎮",name:"Challenger"},De=de.userId&&Q&&de.userId.toString()===Q.toString();let _e=!1,X="✕";if(e.gameType==="tictactoe"){const G=de.assignedRole||(R===0?"X":"O");_e=(e.turn===G||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!we,X=G==="O"?"◯":"✕"}else if(e.gameType==="dotsboxes"){const G=e.turn||e.gameState?.turnColor;_e=(de.color&&de.color===G||e.gameState?.turnIndex!==void 0&&e.gameState.turnIndex===R||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!we,X="⏹"}else if(e.gameType==="ludo"){const G=e.turn||e.gameState?.turnColor;_e=(de.color&&de.color===G||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!we,X="🎲"}else{const G=de.assignedRole||(R===0?"white":"black");_e=(e.turn===G||e.currentTurnUserId&&de.userId&&e.currentTurnUserId.toString()===de.userId.toString())&&!we,X="♟"}let Se="";e.gameType==="dotsboxes"&&e.gameState?.scores?Se=` · ${e.gameState.scores[de.color]||0} pts`:e.gameType==="ludo"&&e.gameState?.tokens&&(Se=` · ${(e.gameState.tokens[de.color]||[]).filter(Be=>Be.step>=57).length}/4 Home`);const qe=de.name?de.name:Ne.name,Qe=De?"You":"Opponent";return`
                    <div class="game-sidebar-player-row ${_e?"active-turn":""}">
                      <div class="turn-indicator-slot">
                        ${_e?`
                          <div class="turn-pointer-pill">
                            <span class="pill-sym">${X}</span>
                            <span class="pill-txt">Turn</span>
                          </div>
                        `:""}
                      </div>
                      <div class="game-player-avatar-circle p-color-${R}">
                        <span class="avatar-emoji">${Ne.emoji}</span>
                      </div>
                      <div class="game-player-meta">
                        <div class="game-player-name" title="${u(qe)}">${u(qe)}</div>
                        <div class="game-player-role">${Qe}${Se}</div>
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
              ${e.drawOfferedBy&&e.drawOfferedBy.toString()!==Q?.toString()&&!we?`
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
                ${e.gameType==="dotsboxes"?Le(pe):""}
                ${e.gameType==="scribble"?Pt():""}
                ${e.gameType==="chess"?tt(pe):""}
                ${e.gameType==="tictactoe"?Je():""}
                ${e.gameType==="ludo"?at(pe):""}
              </div>

              <!-- Match Result Banner (When finished) -->
              ${we?`
                <div class="arena-game-over-banner">
                  <div class="game-over-icon">${e.winnerId&&e.winnerId.toString()===Q?.toString()?"🏆":e.status==="draw"?"🤝":"🎖️"}</div>
                  <div class="game-over-text">
                    <h4>${e.winnerId&&e.winnerId.toString()===Q?.toString()?"VICTORY!":e.status==="draw"?"STALEMATE / DRAW":`${u(e.winnerName)} Wins!`}</h4>
                    <p>Reason: ${u(e.winningReason||"Match concluded")}</p>
                  </div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                    ${e.rematchOfferedBy&&e.rematchOfferedBy.toString()===Q?.toString()?`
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
      `,Et(Fe,pe,Ee),e.gameType==="scribble"){const de=i.querySelector("#scribble-guess-input");if(de&&V&&(de.value=V),de&&m){de.focus();const R=de.value.length;typeof de.setSelectionRange=="function"&&de.setSelectionRange(R,R)}}}function Le(Q,pe,Ee){const xe=e.gameState||{},Fe=xe.rows||4,we=xe.cols||4,U=xe.players||[{...e.player1,color:"red",assignedRole:"red"},{...e.player2,color:"blue",assignedRole:"blue"}],V=xe.activeColors||["red","blue"],m=e.turn||xe.turnColor||"red",Ie=t?._id||t?.id,de=(U.find(Te=>Te.userId&&Te.userId.toString()===Ie?.toString())||U[0])?.color||(Q?"red":"blue"),R=de===m&&e.status==="active",Ne=xe.scores||{red:0,blue:0,green:0,amber:0},De=xe.hLines||Array(Fe+1).fill(null).map(()=>Array(we).fill(null)),_e=xe.vLines||Array(Fe).fill(null).map(()=>Array(we+1).fill(null)),X=xe.boxes||Array(Fe).fill(null).map(()=>Array(we).fill(null)),Se={red:{name:"Red",hex:"#ef4444",light:"rgba(239,68,68,0.18)",border:"#f87171"},blue:{name:"Blue",hex:"#3b82f6",light:"rgba(59,130,246,0.18)",border:"#60a5fa"},green:{name:"Green",hex:"#10b981",light:"rgba(16,185,129,0.18)",border:"#34d399"},amber:{name:"Amber",hex:"#f59e0b",light:"rgba(245,158,11,0.18)",border:"#fbbf24"}},qe=U.find(Te=>Te.color===m),Qe=qe?u(qe.name):m.toUpperCase();let G=[];for(let Te=0;Te<=Fe*2;Te++)for(let Be=0;Be<=we*2;Be++){const Ze=Te%2===0,nt=Be%2===0;if(Ze&&nt)G.push(`
              <div class="dots-cell dot-intersection" data-r="${Te/2}" data-c="${Be/2}">
                <span class="dots-dot"></span>
              </div>
            `);else if(Ze&&!nt){const Oe=Te/2,et=Math.floor(Be/2),We=De[Oe]&&De[Oe][et],ee=!!We,be=We?.color||"",ve=R&&!ee&&e.status==="active";G.push(`
              <div 
                class="dots-cell dots-line h-line ${ee?"drawn color-"+be:""} ${ve?"clickable my-color-"+de:""}"
                data-type="h" 
                data-r="${Oe}" 
                data-c="${et}"
                role="button"
                tabindex="${ve?"0":"-1"}"
                title="${ee?`Drawn by ${u(We.player||be)}`:ve?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else if(!Ze&&nt){const Oe=Math.floor(Te/2),et=Be/2,We=_e[Oe]&&_e[Oe][et],ee=!!We,be=We?.color||"",ve=R&&!ee&&e.status==="active";G.push(`
              <div 
                class="dots-cell dots-line v-line ${ee?"drawn color-"+be:""} ${ve?"clickable my-color-"+de:""}"
                data-type="v" 
                data-r="${Oe}" 
                data-c="${et}"
                role="button"
                tabindex="${ve?"0":"-1"}"
                title="${ee?`Drawn by ${u(We.player||be)}`:ve?"Click to draw line":""}"
              >
                <div class="dots-line-bar"></div>
              </div>
            `)}else{const Oe=Math.floor(Te/2),et=Math.floor(Be/2),We=X[Oe]&&X[Oe][et],ee=!!We,be=We?.owner||"",ve=We?.ownerName?We.ownerName.charAt(0).toUpperCase():be.charAt(0).toUpperCase();G.push(`
              <div class="dots-cell dots-box ${ee?"claimed color-"+be:""}" data-br="${Oe}" data-bc="${et}">
                ${ee?`
                  <div class="dots-box-claim-badge">
                    <span class="box-owner-initial">${ve}</span>
                    <span class="box-score-tag">+1</span>
                  </div>
                `:""}
              </div>
            `)}}return`
        <div class="dotsboxes-arena-layout">
          <!-- Scoreboard Header for up to 4 Players -->
          <div class="dotsboxes-scoreboard">
            ${V.map(Te=>{const Be=U.find(et=>et.color===Te)||{name:Se[Te].name},Ze=m===Te&&e.status==="active",nt=Be.userId&&Be.userId.toString()===Ie?.toString(),Oe=Ne[Te]||0;return`
                <div class="dots-player-card ${Te} ${Ze?"is-turn-active":""}">
                  <div class="dots-player-header">
                    <span class="dots-player-dot" style="background:${Se[Te].hex}"></span>
                    <span class="dots-player-name">${u(Be.name)} ${nt?"(You)":""}</span>
                    ${Ze?'<span class="dots-turn-pill">TURN</span>':""}
                  </div>
                  <div class="dots-player-score">
                    <span class="score-val" style="color:${Se[Te].hex}">${Oe}</span>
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
            <div class="dots-guidance ${R?"highlight":""}">
              ${R?`👉 It is your turn (<strong>${Se[de].name}</strong>)! Click any open line between two dots to draw.`:`⏳ Waiting for <strong>${Qe}</strong> (<strong>${Se[m]?.name||m}</strong>) to draw a line...`}
            </div>
            <div class="dots-caption">
              ${u(xe.lastActionText||"Connect 4 sides to claim a box and earn a bonus turn!")}
            </div>
          </div>
        </div>
      `}function tt(Q){const pe=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Ee=new Ta(pe),xe=Q?e.player1.assignedRole==="white":e.player2.assignedRole==="white",Fe={p:"♟",r:"♜",n:"♞",b:"♝",q:"♛",k:"♚",P:"♙",R:"♖",N:"♘",B:"♗",Q:"♕",K:"♔"},we=xe?["a","b","c","d","e","f","g","h"]:["h","g","f","e","d","c","b","a"],U=xe?[8,7,6,5,4,3,2,1]:[1,2,3,4,5,6,7,8];let V='<div class="chess-board-grid">';for(const me of U)for(const de of we){const R=`${de}${me}`,Ne=Ee.get(R),De=(de.charCodeAt(0)-97+me)%2!==0,_e=s===R,X=g.includes(R),Se=Ne?Ne.color==="w"?Fe[Ne.type.toUpperCase()]:Fe[Ne.type]:"";V+=`
            <div class="chess-sq ${De?"light":"dark"} ${_e?"selected":""} ${X?"legal-dot":""}" data-square="${R}">
              ${Se?`<span class="chess-piece ${Ne.color==="w"?"white-piece":"black-piece"}">${Se}</span>`:""}
            </div>
          `}V+="</div>";const Ie=(e.moves||[]).map(me=>`
        <span class="chess-move-token">${me.moveNum}. ${me.moveData?.san||""}</span>
      `).join(" ");return`
        <div class="chess-arena-layout">
          ${V}
          <div class="chess-sidebar-notation">
            <div class="notation-head">Move Notation</div>
            <div class="notation-feed">${Ie||'<span class="muted">No moves yet</span>'}</div>
          </div>
        </div>
      `}function Je(){const Q=e.gameState?.board||Array(9).fill(null),pe=e.winningCells||[];return`
        <div class="ttt-modern-court">
          <div class="ttt-modern-grid">
            ${Q.map((Ee,xe)=>{const Fe=pe.includes(xe);let we="";return Ee==="X"?we=`
                  <svg class="ttt-svg-symbol x" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <line x1="15" y1="15" x2="43" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                    <line x1="43" y1="15" x2="15" y2="43" stroke="#2563EB" stroke-width="8" stroke-linecap="round"/>
                  </svg>
                `:Ee==="O"&&(we=`
                  <svg class="ttt-svg-symbol o" width="58" height="58" viewBox="0 0 58 58" fill="none">
                    <circle cx="29" cy="29" r="16" stroke="#FF2A5F" stroke-width="8" fill="none"/>
                  </svg>
                `),`
                <div class="ttt-cell ttt-modern-tile ${Ee?"filled":"empty"} ${Fe?"win-cell":""}" data-cell-idx="${xe}">
                  ${we}
                </div>
              `}).join("")}
          </div>
        </div>
      `}function at(Q,pe,Ee){const xe=e.gameState||{},Fe=xe.activeColors||["red","green"],we=xe.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],U=xe.tokens||{},V=H=>{const ge=U[H]||(H==="red"?xe.p1Tokens:H==="green"?xe.p2Tokens:[])||[];return Array.from({length:4},(je,wt)=>ge[wt]||{id:wt,step:-1})},m=V("red"),Ie=V("green"),me=V("yellow"),de=V("blue"),R=t?._id||t?.id,De=(we.find(H=>H.userId&&H.userId.toString()===R?.toString())||we[0])?.color||(Q?"red":"green"),_e=xe.turnColor||e.turn||"red",X=De===_e&&e.status==="active",Se=!!xe.rolled,qe=xe.dice,Qe=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]],G=[[7,1],[7,2],[7,3],[7,4],[7,5]],Te=[[1,7],[2,7],[3,7],[4,7],[5,7]],Be=[[7,13],[7,12],[7,11],[7,10],[7,9]],Ze=[[13,7],[12,7],[11,7],[10,7],[9,7]],nt=[0,8,13,21,26,34,39,47];function Oe(H,ge){return ge<0?null:ge>=56?H==="red"?[7,6]:H==="green"?[6,7]:H==="yellow"?[7,8]:[8,7]:H==="red"?ge<=50?Qe[ge]:G[ge-51]:H==="green"?ge<=50?Qe[(13+ge)%52]:Te[ge-51]:H==="yellow"?ge<=50?Qe[(26+ge)%52]:Be[ge-51]:ge<=50?Qe[(39+ge)%52]:Ze[ge-51]}function et(H,ge){return H!==De||!X||!Se||!qe||e.status!=="active"?!1:ge.step===-1?qe===6:ge.step>=0&&ge.step+qe<=56}const We={},ee=(H,ge)=>{ge.forEach(je=>{if(je.step>=0&&je.step<56){const wt=Oe(H,je.step);if(wt){const zt=wt[0]+","+wt[1];(We[zt]=We[zt]||[]).push({color:H,id:je.id,step:je.step,movable:et(H,je)})}}})};Fe.includes("red")&&ee("red",m),Fe.includes("green")&&ee("green",Ie),Fe.includes("yellow")&&ee("yellow",me),Fe.includes("blue")&&ee("blue",de);const be={};Qe.forEach(([H,ge],je)=>{be[H+","+ge]=je});const ve={};G.forEach(([H,ge],je)=>{ve[H+","+ge]=je+1});const gt={};Te.forEach(([H,ge],je)=>{gt[H+","+ge]=je+1});const Re={};Be.forEach(([H,ge],je)=>{Re[H+","+ge]=je+1});const Ue={};Ze.forEach(([H,ge],je)=>{Ue[H+","+ge]=je+1});const rt=[];for(let H=0;H<15;H++)for(let ge=0;ge<15;ge++){if(H<6&&ge<6||H<6&&ge>8||H>8&&ge<6||H>8&&ge>8||H>=6&&H<=8&&ge>=6&&ge<=8)continue;const je=H+","+ge,wt=be[je],zt=wt!==void 0&&nt.includes(wt),Qt=H===6&&ge===1,Kt=H===1&&ge===8,xt=H===8&&ge===13,na=H===13&&ge===6,za=ve[je],La=gt[je],Ma=Re[je],ja=Ue[je];let Tt="ludo-cell";Qt?Tt+=" cell-red-start":Kt?Tt+=" cell-green-start":xt?Tt+=" cell-yellow-start":na?Tt+=" cell-blue-start":za?Tt+=" cell-red-stretch":La?Tt+=" cell-green-stretch":Ma?Tt+=" cell-yellow-stretch":ja?Tt+=" cell-blue-stretch":zt&&(Tt+=" cell-safe-star");const qa=We[je]||[];rt.push(`
            <div class="${Tt}" style="grid-row:${H+1};grid-column:${ge+1}" data-pos="${je}">
              ${zt?'<span class="cell-star-glyph">⭐</span>':""}
              ${Qt||Kt||xt||na?'<span class="cell-arrow-glyph">➔</span>':""}
              ${qa.map(Nt=>`
                <div class="ludo-token token-${Nt.color} ${Nt.movable?"movable":""}" data-token-id="${Nt.id}" data-color="${Nt.color}" title="${Nt.color.toUpperCase()} Pawn ${Nt.id+1}">
                  <span>${Nt.id+1}</span>
                </div>
              `).join("")}
            </div>
          `)}function Xe(H,ge=!1){if(ge||!H)return`
            <div class="ludo-direct-number-box num-prompt" role="img" aria-label="Dice ready">
              <span class="ludo-direct-num prompt-icon" style="font-size:30px;line-height:1;">🎲</span>
            </div>
          `;const je=Math.max(1,Math.min(6,Number(H)||1));return`
          <div class="ludo-direct-number-box num-${je}" role="img" aria-label="Number ${je}">
            <span class="ludo-direct-num">${je}</span>
          </div>
        `}function lt(H,ge,je,wt,zt){const Qt=`${H}-yard`;if(!je)return`
            <div class="ludo-yard ${Qt}">
              <div class="yard-box decorative">
                <div class="yard-title">${ge} (Inactive)</div>
              </div>
            </div>
          `;const Kt=zt.filter(xt=>xt.step===56).length;return`
          <div class="ludo-yard ${Qt} ${_e===H?"yard-active-turn":""}">
            <div class="yard-box">
              <div class="yard-title">
                <span>${ge}</span>
                ${Kt>0?`<span class="yard-home-badge" title="${Kt} of 4 pawns reached Home!">👑 ${Kt}/4 Home</span>`:""}
                ${wt?`<small class="yard-player-lbl">${u(wt.name)}${wt.isBot?" 🤖":""}</small>`:""}
              </div>
              <div class="yard-slots">
                ${zt.map((xt,na)=>`
                  <div class="yard-token-slot ${xt.step===56?"slot-home":""}">
                    ${xt.step===-1?`
                      <div class="ludo-token token-${H} ${et(H,xt)?"movable":""}" data-token-id="${xt.id}" data-color="${H}" title="${H.toUpperCase()} Pawn ${xt.id+1}">
                        <span>${xt.id+1}</span>
                      </div>
                    `:xt.step===56?`
                      <div class="ludo-token token-reached-home token-${H}" title="${H.toUpperCase()} Pawn ${xt.id+1} Reached Home! 👑">
                        <span class="home-crown-mini">👑</span>
                        <span>${xt.id+1}</span>
                      </div>
                    `:`<span class="slot-empty">${na+1}</span>`}
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        `}const Rt=we.find(H=>H.color==="red"),Wt=we.find(H=>H.color==="green"),bt=we.find(H=>H.color==="yellow"),I=we.find(H=>H.color==="blue"),P=we.find(H=>H.color===_e)||(_e==="red"?Rt:Wt),T=P?u(P.name):_e.toUpperCase(),ce={red:"🔴",green:"🟢",yellow:"🟡",blue:"🔵"}[_e]||"🔴",se=!!(Se&&(qe||xe.lastRoll&&xe.lastRollColor===_e)),Pe=qe||(se?xe.lastRoll:null),$t=X&&!se&&e.status==="active",wa=V(De).filter(H=>et(De,H));return`
        <div class="ludo-arena-layout">
          <div class="ludo-board-grid">
            <!-- 1. Red Base Yard (Top-Left 6x6) -->
            ${lt("red","🔴 Red Base",Fe.includes("red"),Rt,m)}

            <!-- 2. Green Base Yard (Top-Right 6x6) -->
            ${lt("green","🟢 Green Base",Fe.includes("green"),Wt,Ie)}

            <!-- 3. Blue Base Yard (Bottom-Left 6x6) -->
            ${lt("blue","🔵 Blue Base",Fe.includes("blue"),I,de)}

            <!-- 4. Yellow Base Yard (Bottom-Right 6x6) -->
            ${lt("yellow","🟡 Yellow Base",Fe.includes("yellow"),bt,me)}

            <!-- 5. Center Home Victory Zone (3x3) with celebratory crowned pawns -->
            <div class="ludo-center-home">
              <div class="home-triangle red-tri">
                ${m.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn red" title="Red Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle green-tri">
                ${Ie.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn green" title="Green Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle yellow-tri">
                ${me.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn yellow" title="Yellow Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-triangle blue-tri">
                ${de.filter(H=>H.step===56).map(H=>`<div class="home-tri-pawn blue" title="Blue Pawn ${H.id+1} Home! 👑">👑${H.id+1}</div>`).join("")}
              </div>
              <div class="home-center-core">
                <span class="home-crown">🏆</span>
                <div class="home-finished-tokens">
                  ${[...m.filter(H=>H.step===56).map(H=>({col:"red",id:H.id})),...Ie.filter(H=>H.step===56).map(H=>({col:"green",id:H.id})),...me.filter(H=>H.step===56).map(H=>({col:"yellow",id:H.id})),...de.filter(H=>H.step===56).map(H=>({col:"blue",id:H.id}))].map(H=>`
                    <div class="tok-home-champion ${H.col}" title="${H.col.toUpperCase()} Pawn ${H.id+1} Reached Home! 👑">
                      <span class="champ-crown">👑</span>
                      <span class="champ-num">${H.id+1}</span>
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
                class="ludo-3d-dice ${$t?"clickable":""} ${se?"just-rolled":""} border-${_e}"
                id="btn-interactive-ludo-dice"
                role="button"
                tabindex="${$t?"0":"-1"}"
                title="${$t?"Tap dice to roll!":X?"Choose a pawn to move":se?`${T} rolled ${Pe}`:`Waiting for ${T} to roll`}"
                style="${$t?"cursor:pointer;touch-action:manipulation;":""}"
              >
                ${Xe(Pe,!se)}
              </div>
            </div>

            <div class="ludo-console-status-pane">
              <div class="ludo-turn-indicator-bar">
                <span class="ludo-turn-dot ${_e}"></span>
                <span class="ludo-turn-player-tag">
                  <strong>${T}</strong> (${_e.toUpperCase()})
                </span>
                ${X?'<span class="badge green" style="font-size:10px;padding:2px 6px;">YOUR TURN</span>':`<span class="badge blue" style="font-size:10px;padding:2px 6px;">OPPONENT'S TURN</span>`}
              </div>

              <div class="ludo-guidance-message ${X&&se?"highlight":""}">
                ${X&&!se&&e.status==="active"?"👉 It is your turn! <strong>Click the dice</strong> to roll!":X&&se&&e.status==="active"?wa.length>0?wa.length===1?`🎲 Rolled <strong>${Pe}</strong>! Auto-advancing single pawn...`:`🎲 Rolled <strong>${Pe}</strong>! Tap your <strong>glowing pawn</strong> to move!`:`🎲 Rolled <strong>${Pe}</strong>. No legal moves possible — turn passing...`:e.status==="active"?se?`🎲 ${ce} <strong>${T}</strong> rolled <strong>${Pe}</strong>!`:`⏳ Waiting for <strong>${T}</strong> to roll the dice...`:"🏁 Match Concluded"}
              </div>

              <div class="ludo-last-action-caption">
                ${u(xe.lastActionText||"Match live!")}
              </div>
            </div>
          </div>
        </div>
      `}function Pt(Q){const pe=e.gameState||{},Ee=pe.players||e.players||[],xe=(t?._id||t?.id||"").toString(),Fe=String(pe.drawerUserId||"")===xe,we=pe.phase||"choosing",U=pe.scores||{},V=Array.isArray(pe.guessedUserIds)?pe.guessedUserIds:[],m=V.includes(xe),Ie=we==="drawing"&&pe.roundEndsAt?Math.max(0,Math.ceil((pe.roundEndsAt-Date.now())/1e3)):0,me=["#111827","#ef4444","#3b82f6","#10b981","#f59e0b","#8b5cf6","#ec4899","#92400e","#ffffff"],de=Fe?pe.secretWord?`Draw: <strong style="color:#60a5fa;letter-spacing:1px;">${u(pe.secretWord.toUpperCase())}</strong>${pe.wordHint?` <span class="scribble-cat-tag">💡 ${u(pe.wordHint)}</span>`:""}`:"Choose a word":m&&pe.secretWord?`Guessed: <strong style="color:#10b981;letter-spacing:1px;">${u(pe.secretWord.toUpperCase())}</strong>`:pe.maskedWord?`<span style="letter-spacing:4px;font-weight:800;font-family:monospace;font-size:16px;">${u(pe.maskedWord)}</span> <small style="opacity:0.75;">(${pe.wordLength||0})</small>${pe.wordHint?` <span class="scribble-cat-tag">💡 ${u(pe.wordHint)}</span>`:""}`:"Waiting for drawer...";return`
        <div class="scribble-arena-wrap">
          <div class="scribble-top-bar">
            <div class="scribble-round-pill">Turn ${pe.turnNumber||1}/${pe.totalTurns||Ee.length*2}</div>
            <div class="scribble-word-pill">${de}</div>
            <div class="scribble-timer-pill" id="scribble-timer-display">${we==="drawing"?`⏱️ ${Ie}s`:we==="choosing"?"🤔 Choosing...":"🏁 Done"}</div>
          </div>

          <div class="scribble-players-strip">
            ${Ee.map(R=>{const Ne=String(R.userId||""),De=Ne===String(pe.drawerUserId||""),_e=V.includes(Ne),X=Number(U[Ne]||0);return`
                <div class="scribble-player-chip ${De?"is-drawing":""} ${_e?"is-guessed":""}">
                  <span class="scribble-p-name">${De?"✏️ ":_e?"✅ ":""}${u(R.name)}</span>
                  <span class="scribble-p-score">${X} pts</span>
                </div>
              `}).join("")}
          </div>

          <div class="scribble-main-grid">
            <div class="scribble-canvas-col">
              <div class="scribble-canvas-box">
                <canvas id="scribble-canvas" width="800" height="500"></canvas>
                ${we==="choosing"&&e.status==="active"?`
                  <div class="scribble-overlay">
                    ${Fe?`
                      <div class="scribble-choice-card">
                        <h4>🎨 Pick a word to draw</h4>
                        <div class="scribble-choice-btns">
                          ${(pe.wordChoices||[]).map(R=>`
                            <button type="button" class="scribble-word-choice-btn" data-word="${u(R)}">${u(R)}</button>
                          `).join("")}
                        </div>
                      </div>
                    `:`
                      <div class="scribble-choice-card">
                        <h4>⏳ ${u(pe.drawerName||"Drawer")} is choosing a word...</h4>
                        <p style="margin:6px 0 0;font-size:12.5px;opacity:0.8;">Get ready to guess in the chat!</p>
                      </div>
                    `}
                  </div>
                `:""}
              </div>

              ${Fe&&we==="drawing"&&e.status==="active"?`
                <div class="scribble-tools-bar">
                  <div class="scribble-color-row">
                    ${me.map(R=>`
                      <button type="button" class="scribble-color-btn ${he===R?"active":""}" data-color="${R}" style="background:${R};${R==="#ffffff"?"border:1px solid #94a3b8;":""}" title="${R==="#ffffff"?"Eraser":R}"></button>
                    `).join("")}
                  </div>
                  <div class="scribble-action-row">
                    <button type="button" class="scribble-tool-btn ${ae===3?"active":""}" data-size="3">S</button>
                    <button type="button" class="scribble-tool-btn ${ae===6?"active":""}" data-size="6">M</button>
                    <button type="button" class="scribble-tool-btn ${ae===12?"active":""}" data-size="12">L</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-hint" title="Reveal 1 letter hint to guessers">💡 Hint</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-undo">↩️ Undo</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-clear">🗑️ Clear</button>
                    <button type="button" class="scribble-tool-btn" id="btn-scribble-skip">⏭️ Skip</button>
                  </div>
                </div>
              `:`
                <div class="scribble-status-note">${u(pe.lastActionText||"Draw & guess live!")}</div>
              `}
            </div>

            <div class="scribble-chat-col">
              <div class="scribble-chat-header">💬 Live Guesses</div>
              <div class="scribble-chat-feed" id="scribble-chat-feed">
                ${(pe.guesses||[]).length===0?'<div class="scribble-chat-empty">Type your guess below when drawing starts!</div>':(pe.guesses||[]).map(R=>`
                    <div class="scribble-guess-msg ${R.isCorrect?"is-correct":""}">
                      <strong>${u(R.name)}:</strong> ${u(R.text)}
                    </div>
                  `).join("")}
              </div>
              <form id="scribble-guess-form" class="scribble-guess-form">
                <input type="text" id="scribble-guess-input" class="bonding-input" placeholder="${Fe?"You are drawing...":m?"You guessed it! ✅":"Type your guess..."}" ${Fe||m||we!=="drawing"||e.status!=="active"?"disabled":""} autocomplete="off" />
                <button type="submit" class="bonding-btn-primary" ${Fe||m||we!=="drawing"||e.status!=="active"?"disabled":""} style="padding:8px 12px;">Send</button>
              </form>
            </div>
          </div>
        </div>
      `}function Et(Q,pe,Ee){const xe=i.querySelector("#btn-close-arena");xe&&(xe.onclick=ke);const Fe=i.querySelector("#btn-minimize-arena");Fe&&(Fe.onclick=()=>{Ae=!0,ie()});const we=i.querySelector("#btn-toggle-fullscreen-arena");we&&(we.onclick=()=>{Z=!Z,ie()});const U=i.querySelector("#btn-sidebar-leave");U&&(U.onclick=ke);const V=i.querySelector("#btn-arena-settings");V&&(V.onclick=()=>{$(`🎮 ${e.gameTitle} • Code ${(e._id||"7370").slice(-4).toUpperCase()} • Audio & Visual cues enabled`,"info")});const m=i.querySelector("#btn-arena-resign");m&&(m.onclick=async()=>{if(confirm("Are you sure you want to resign this match?"))try{m.disabled=!0,await $e(`/bonding/matches/${o}/action`,{action:"resign"}),await re(),ie()}catch(X){$(X.message||"Resign failed","error"),m.disabled=!1}});const Ie=i.querySelector("#btn-arena-draw");Ie&&(Ie.onclick=async()=>{try{await $e(`/bonding/matches/${o}/action`,{action:"offer_draw"}),$("Draw offer sent to opponent","info"),await re(),ie()}catch(X){$(X.message||"Draw offer failed","error")}});const me=i.querySelector("#btn-confirm-accept-draw");me&&(me.onclick=async()=>{try{await $e(`/bonding/matches/${o}/action`,{action:"accept_draw"}),$("Draw agreed!","info"),await re(),ie()}catch(X){$(X.message,"error")}});const de=i.querySelector("#btn-confirm-decline-draw");de&&(de.onclick=async()=>{try{await $e(`/bonding/matches/${o}/action`,{action:"decline_draw"}),await re(),ie()}catch(X){$(X.message,"error")}}),[i.querySelector("#btn-arena-delete-match"),i.querySelector("#btn-arena-delete-match-ended")].filter(Boolean).forEach(X=>{X.onclick=async()=>{if(confirm("Are you sure you want to permanently delete this match?"))try{X.disabled=!0,await ht(`/bonding/matches/${o}`),$("Match deleted","success"),ke(),k==="lounge_games"&&await n()}catch(Se){$(Se.message||"Failed to delete match","error"),X.disabled=!1}}});const Ne=i.querySelector("#btn-arena-rematch-action");Ne&&(Ne.onclick=async()=>{try{Ne.disabled=!0,Ne.textContent="Requesting...";const X=await $e(`/bonding/matches/${o}/action`,{action:"rematch_request"});X.match&&(e=X.match,x=_(X.match),ie(),$("Rematch request sent! Waiting for opponent ⚔️","info"))}catch(X){$(X.message||"Rematch request failed","error"),Ne.disabled=!1,Ne.textContent="🔄 Request Rematch"}});const De=i.querySelector("#btn-arena-accept-rematch");De&&(De.onclick=async()=>{try{De.disabled=!0,De.textContent="Starting...";const X=await $e(`/bonding/matches/${o}/action`,{action:"rematch_accept"});X.match&&(e=X.match,x=_(X.match),$("Rematch started! Same game is live ⚔️","success"),ie())}catch(X){$(X.message||"Could not accept rematch","error"),De.disabled=!1}});const _e=i.querySelector("#btn-arena-decline-rematch");if(_e&&(_e.onclick=async()=>{try{await $e(`/bonding/matches/${o}/action`,{action:"rematch_decline"}),$("Rematch declined","info"),ke()}catch{ke()}}),e.gameType==="dotsboxes"&&Q&&e.status==="active"&&i.querySelectorAll(".dots-line.clickable").forEach(X=>{X.onclick=async()=>{const Se=X.dataset.type,qe=X.dataset.r,Qe=X.dataset.c;try{X.style.opacity="0.5";const G=await $e(`/bonding/matches/${o}/move`,{type:Se,r:qe,c:Qe});e=G,x=_(G),ie()}catch(G){X.style.opacity="1",$(G.message||"Failed to draw line","error")}}}),e.gameType==="chess"&&Q&&e.status==="active"){const X=e.gameState?.fen||"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Se=new Ta(X),qe=Ee.assignedRole==="white"?"w":"b";i.querySelectorAll(".chess-sq").forEach(Qe=>{Qe.onclick=async()=>{const G=Qe.dataset.square;if(s){if(s===G){s=null,g=[],ie();return}if(g.includes(G)){const Be=Se.get(s);let Ze;Be&&Be.type==="p"&&(G.endsWith("8")||G.endsWith("1"))&&(Ze=prompt("Pawn Promotion! Choose: q (Queen), r (Rook), b (Bishop), n (Knight)","q")||"q");try{const nt={from:s,to:G,promotion:Ze?Ze.toLowerCase():void 0};s=null,g=[],e=await $e(`/bonding/matches/${o}/move`,{move:nt}),ie()}catch(nt){$(nt.message||"Illegal chess move","error"),s=null,g=[],ie()}return}}const Te=Se.get(G);Te&&Te.color===qe?(s=G,g=Se.moves({square:G,verbose:!0}).map(Ze=>Ze.to),ie()):(s=null,g=[],ie())}})}if(e.gameType==="tictactoe"&&Q&&e.status==="active"&&i.querySelectorAll(".ttt-cell.empty").forEach(X=>{X.onclick=async()=>{const Se=X.dataset.cellIdx;try{X.style.opacity="0.5",e=await $e(`/bonding/matches/${o}/move`,{cellIndex:Number(Se)}),ie()}catch(qe){$(qe.message||"Invalid move","error")}}}),e.gameType==="ludo"&&e.status==="active"){const X=e.gameState||{},Se=!!X.rolled,qe=X.turnColor||e.turn||"red",Qe=!!(Se&&(X.dice||X.lastRoll&&X.lastRollColor===qe)),G=t?._id||t?.id,Te=X.players||[{...e.player1,color:"red",assignedRole:"red",isBot:!1},{...e.player2,color:"green",assignedRole:"green",isBot:!1}],Be=G&&e.player1.userId.toString()===G.toString(),nt=(Te.find(be=>be.userId&&be.userId.toString()===G?.toString())||(Be?Te[0]:Te[1]))?.color||(Be?"red":"green"),Oe=nt===qe&&e.status==="active",et=Te.find(be=>be.color===qe)||(qe==="red"?e.player1:e.player2),We=u(et?.name||(qe==="red"?"Player 1":"Player 2")),ee=i.querySelector("#btn-interactive-ludo-dice");if(ee){const be=async ve=>{if(ve&&(ve.preventDefault(),ve.stopPropagation()),!Oe){$(`${We}'s turn right now`,"info");return}if(Qe){$("Dice already rolled! Tap your glowing pawn to move.","info");return}if(e.status!=="active"){$("Match has ended","info");return}if(K||ee.dataset.rolling==="true")return;K=!0,z=Date.now(),ee.dataset.rolling="true",ee.classList.add("rolling");let gt=0;const Re=setInterval(()=>{gt++;const Ue=Math.floor(Math.random()*6)+1;ee.innerHTML=renderNumberDisplay(Ue),gt>=4&&clearInterval(Re)},50);try{const Ue=await $e(`/bonding/matches/${o}/move`,{action:"roll"});clearInterval(Re),e=Ue,x=_(Ue),ie()}catch(Ue){clearInterval(Re),$(Ue.message||"Failed to roll dice","error"),ee&&(delete ee.dataset.rolling,ee.classList.remove("rolling"))}finally{K=!1}};ee.onclick=be,ee.onkeydown=ve=>{(ve.key==="Enter"||ve.key===" ")&&(ve.preventDefault(),be(ve))}}if(Oe&&Qe){const ve=(X.tokens||{})[nt]||[],gt=X.dice||X.lastRoll||0,Re=ve.filter(Ue=>Ue.step===-1&&gt===6||Ue.step>=0&&Ue.step+gt<=56);if(Re.length===1&&!W){W=!0;const Ue=Re[0];c&&clearTimeout(c),c=setTimeout(async()=>{try{const rt=await $e(`/bonding/matches/${o}/move`,{action:"move",tokenId:Number(Ue.id)});e=rt,x=_(rt),W=!1,ie()}catch(rt){W=!1,$(rt.message||"Auto-move failed","error")}},400)}}Oe&&Se&&i.querySelectorAll(".ludo-token.movable").forEach(be=>{be.onclick=async ve=>{ve.stopPropagation();const gt=be.dataset.tokenId;try{be.style.opacity="0.5";const Re=await $e(`/bonding/matches/${o}/move`,{action:"move",tokenId:Number(gt)});e=Re,x=_(Re),ie()}catch(Re){$(Re.message||"Invalid token move","error"),be.style.opacity="1"}}})}if(e.gameType==="scribble"){const X=e.gameState||{},Se=(t?._id||t?.id||"").toString(),qe=String(X.drawerUserId||"")===Se,Qe=X.phase||"choosing";i.querySelectorAll(".scribble-word-choice-btn").forEach(ee=>{ee.onclick=async()=>{try{ee.disabled=!0;const be=await $e(`/bonding/matches/${o}/move`,{action:"choose_word",word:ee.dataset.word});e=be,x=_(be),F=!1,ie()}catch(be){$(be.message||"Failed to choose word","error"),ee.disabled=!1}}});const G=i.querySelector("#scribble-canvas");if(G){let be=function(ve=null){ee.fillStyle="#ffffff",ee.fillRect(0,0,G.width,G.height);const gt=[...X.strokes||[],...ve?[ve]:[]];for(const Re of gt)if(!(!Re||!Array.isArray(Re.points)||Re.points.length===0)){if(ee.strokeStyle=Re.color||"#111827",ee.lineWidth=Number(Re.size)||4,ee.lineCap="round",ee.lineJoin="round",ee.beginPath(),Re.points.forEach((Ue,rt)=>{const Xe=(Number(Ue[0])||0)*G.width,lt=(Number(Ue[1])||0)*G.height;rt===0?ee.moveTo(Xe,lt):ee.lineTo(Xe,lt)}),Re.points.length===1){const Ue=(Number(Re.points[0][0])||0)*G.width,rt=(Number(Re.points[0][1])||0)*G.height;ee.lineTo(Ue+.1,rt+.1)}ee.stroke()}};const ee=G.getContext("2d");if(be(),qe&&Qe==="drawing"&&e.status==="active"){let gt=function(Xe){const lt=G.getBoundingClientRect(),Rt=Xe.touches?Xe.touches[0].clientX:Xe.clientX,Wt=Xe.touches?Xe.touches[0].clientY:Xe.clientY;return[Math.min(1,Math.max(0,(Rt-lt.left)/lt.width)),Math.min(1,Math.max(0,(Wt-lt.top)/lt.height))]},Re=function(Xe){Xe.preventDefault(),fe=!0,ve=[gt(Xe)],be({color:he,size:ae,points:ve})},Ue=function(Xe){fe&&(Xe.preventDefault(),ve.push(gt(Xe)),be({color:he,size:ae,points:ve}))},ve=[];async function rt(){if(!fe)return;fe=!1;const Xe=ve.slice();if(ve=[],Xe.length>0)try{const lt=await $e(`/bonding/matches/${o}/move`,{action:"stroke",stroke:{color:he,size:ae,points:Xe}});e=lt,x=_(lt)}catch{}}G.onmousedown=Re,G.onmousemove=Ue,window.addEventListener("mouseup",rt,{once:!0}),G.onmouseleave=()=>{fe&&rt()},G.ontouchstart=Re,G.ontouchmove=Ue,G.ontouchend=rt}}i.querySelectorAll(".scribble-color-btn").forEach(ee=>{ee.onclick=()=>{he=ee.dataset.color||"#111827",i.querySelectorAll(".scribble-color-btn").forEach(be=>be.classList.toggle("active",be===ee))}}),i.querySelectorAll(".scribble-tool-btn[data-size]").forEach(ee=>{ee.onclick=()=>{ae=Number(ee.dataset.size)||4,i.querySelectorAll(".scribble-tool-btn[data-size]").forEach(be=>be.classList.toggle("active",be===ee))}});const Te=i.querySelector("#btn-scribble-hint");Te&&(Te.onclick=async()=>{try{const ee=await $e(`/bonding/matches/${o}/move`,{action:"hint"});e=ee,x=_(ee),ie()}catch(ee){$(ee.message||"Hint limit reached","info")}});const Be=i.querySelector("#btn-scribble-undo");Be&&(Be.onclick=async()=>{const ee=await $e(`/bonding/matches/${o}/move`,{action:"undo"});e=ee,x=_(ee),ie()});const Ze=i.querySelector("#btn-scribble-clear");Ze&&(Ze.onclick=async()=>{const ee=await $e(`/bonding/matches/${o}/move`,{action:"clear"});e=ee,x=_(ee),ie()});const nt=i.querySelector("#btn-scribble-skip");nt&&(nt.onclick=async()=>{const ee=await $e(`/bonding/matches/${o}/move`,{action:"skip_turn"});e=ee,x=_(ee),ie()});const Oe=i.querySelector("#scribble-chat-feed");Oe&&(Oe.scrollTop=Oe.scrollHeight);const et=i.querySelector("#scribble-guess-form"),We=i.querySelector("#scribble-guess-input");et&&We&&(et.onsubmit=async ee=>{ee.preventDefault();const be=We.value.trim();if(be){We.value="";try{const ve=await $e(`/bonding/matches/${o}/move`,{action:"guess",text:be});e=ve,x=_(ve),ie()}catch(ve){$(ve.message||"Guess failed","error")}}}),le&&clearInterval(le),Qe==="drawing"&&X.roundEndsAt&&e.status==="active"&&(le=setInterval(async()=>{const ee=i.querySelector("#scribble-timer-display"),be=Math.max(0,Math.ceil((X.roundEndsAt-Date.now())/1e3));if(ee&&(ee.textContent=`⏱️ ${be}s`),be<=0&&!F){F=!0,clearInterval(le);try{const ve=await $e(`/bonding/matches/${o}/move`,{action:"tick_timeout"});e=ve,x=_(ve),F=!1,ie()}catch{F=!1}}},1e3))}}ie()}function L(){if(!p||p.type==="direct")return;const o=r.querySelector("#bonding-modals-root"),i=z=>z==="employee"||z==="admin"||z==="superadmin",e=p.members||[],s=new Set(e.map(z=>z.userId?.toString())),g=D.filter(z=>i(z.role)&&!s.has(z._id.toString()));o.innerHTML=`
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
                  ${g.map(z=>`
                    <option value="${z._id}">${u(z.name)} (${u(z.role==="superadmin"?"Superadmin":z.role==="admin"?"Admin":"Employee")})</option>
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
                ${e.map(z=>{const _=t?._id||t?.id,re=_&&z.userId&&z.userId.toString()===_.toString(),fe=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(_),he=d==="superadmin"||t?.role==="superadmin",ae=fe||he;return`
                    <div class="bonding-member-item">
                      <div class="bonding-member-left">
                        <div class="bonding-member-avatar">${(z.name||"U").slice(0,1).toUpperCase()}</div>
                        <div class="bonding-member-info">
                          <span class="bonding-member-name">${u(z.name)} ${re?'<span class="you-badge">(You)</span>':""}</span>
                          <span class="bonding-member-role">${u(z.role||"Member")}</span>
                        </div>
                      </div>
                      <div class="bonding-member-actions">
                        ${re?`
                          <button class="bonding-btn-danger btn-leave-group-action" data-user-id="${z.userId}">
                            🚪 Leave Group
                          </button>
                        `:ae?`
                          <button class="bonding-btn-danger btn-remove-member" data-user-id="${z.userId}" data-name="${u(z.name)}">
                            Remove
                          </button>
                        `:""}
                      </div>
                    </div>
                  `}).join("")}
              </div>
            </div>

            ${(()=>{const z=t?._id||t?.id,_=p.createdBy&&p.createdBy.userId&&String(p.createdBy.userId)===String(z),re=d==="superadmin"||t?.role==="superadmin";return _||re?`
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""};const x=o.querySelector("#btn-modal-delete-group");x&&(x.onclick=()=>{o.innerHTML="",y()});const c=o.querySelector("#btn-modal-leave-group");c&&(c.onclick=()=>{o.innerHTML="",N()}),o.querySelectorAll(".btn-leave-group-action").forEach(z=>{z.onclick=()=>{o.innerHTML="",N()}});const W=o.querySelector("#btn-submit-add-member");W&&(W.onclick=async()=>{const _=o.querySelector("#sel-add-colleague").value;if(!_){$("Please select a colleague to add","warning");return}try{W.disabled=!0,W.textContent="Adding...";const re=await sa(`/bonding/channels/${p._id}/members`,{action:"add",userIds:[_]});$("Colleague added to group! 🎉","success"),p=re.channel,o.innerHTML="",await Ye(p._id),He()}catch(re){$(re.message||"Failed to add member","error"),W.disabled=!1,W.textContent="Add to Group"}}),o.querySelectorAll(".btn-remove-member").forEach(z=>{z.onclick=async()=>{const _=z.dataset.userId,re=z.dataset.name;if(confirm(`Are you sure you want to remove ${re} from this group?`))try{z.disabled=!0;const fe=await sa(`/bonding/channels/${p._id}/members`,{action:"remove",userId:_});$(`${re} removed from group`,"info"),p=fe.channel,o.innerHTML="",await Ye(p._id),He()}catch(fe){$(fe.message||"Failed to remove member","error"),z.disabled=!1}}})}async function N(){if(!p||p.type==="direct")return;const o=p.name;if(confirm(`Are you sure you want to leave the group "${o}"?`))try{await $e(`/bonding/channels/${p._id}/leave`,{}),$(`You left "${o}"`,"info"),f=await Ve("/bonding/channels").catch(()=>[]),p=f.find(e=>e.type==="group")||f[0]||null,pt(),He(),p&&await Ye(p._id)}catch(e){$(e.message||"Failed to leave group","error")}}async function y(){if(!p||p.type==="direct")return;const o=p.name;if(confirm(`Are you sure you want to delete the group "${o}"?

All messages in this lounge will be deleted.`))try{await ht(`/bonding/channels/${p._id}`),$(`Group "${o}" deleted successfully`,"success"),f=await Ve("/bonding/channels").catch(()=>[]),p=f.find(e=>e.type==="group")||f[0]||null,pt(),He(),p&&await Ye(p._id)}catch(e){$(e.message||"Failed to delete group","error")}}function M(){const o=r.querySelector("#bonding-modals-root"),i=g=>g==="employee"||g==="admin"||g==="superadmin",e=D.filter(g=>!g.isSelf&&i(g.role));o.innerHTML=`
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""},o.querySelectorAll(".bonding-user-pick-item").forEach(g=>{g.onclick=async()=>{const x=g.dataset.userId;try{const c=await $e("/bonding/channels",{type:"direct",targetUserId:x});o.innerHTML="",f=await Ve("/bonding/channels"),p=f.find(W=>W._id===c._id)||c,pt(),He(),await Ye(p._id)}catch(c){$(c.message||"Failed to open personal chat","error")}}})}function B(){const o=r.querySelector("#bonding-modals-root"),i=c=>c==="employee"||c==="admin"||c==="superadmin",e=D.filter(c=>!c.isSelf&&i(c.role));o.innerHTML=`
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
    `,o.querySelector(".bonding-modal-close").onclick=()=>{o.innerHTML=""},o.querySelector("#btn-cancel-create-grp").onclick=()=>{o.innerHTML=""};let s="👥";const g=o.querySelectorAll(".avatar-opt");g.forEach(c=>{c.onclick=()=>{g.forEach(W=>W.classList.remove("active")),c.classList.add("active"),s=c.textContent.trim()}});const x=o.querySelector("#btn-confirm-create-grp");x.onclick=async()=>{const c=o.querySelector("#new-group-name"),W=o.querySelector("#new-group-desc"),K=c.value.trim();if(!K){$("Please enter a group name","warning"),c.focus();return}const z=o.querySelectorAll(".new-group-member-chk:checked"),_=Array.from(z).map(re=>re.value);try{x.disabled=!0,x.textContent="Creating...";const re=await $e("/bonding/channels",{type:"group",name:K,description:W.value.trim(),avatar:s,memberIds:_});$(`Group "${K}" created! 🎉`,"success"),o.innerHTML="",f=await Ve("/bonding/channels"),p=f.find(fe=>fe._id===re._id)||re,pt(),He(),await Ye(p._id)}catch(re){$(re.message||"Failed to create group","error"),x.disabled=!1,x.textContent="Create Group 🎉"}}}function b(o,i){const e=document.querySelector(".bonding-chat-emoji-palette");if(e){e.remove();return}const s=[{name:"Smileys & Faces",icon:"😀",emojis:["😀","😃","😄","😁","😆","😅","😂","🤣","😊","😇","🙂","😉","😍","🥰","😘","😋","😎","🤔","🤨","😐","😴","🤯","🥳","🥺"]},{name:"Hands & People",icon:"👍",emojis:["👍","👎","👏","🙌","👐","🤝","✌️","🤞","🤟","🤘","🤙","👈","👉","👆","👇","💪","🫡","🙏","🙋","🙆"]},{name:"Celebration & Work",icon:"🎉",emojis:["🎉","🎊","🔥","✨","💯","🚀","🎯","🏆","🥇","⭐","🌟","💡","📌","💼","📊","📈","⏱️","⏳","✅","❌","⚡"]},{name:"Break & Fun",icon:"☕",emojis:["☕","🍵","🍕","🍔","🍟","🎂","🍰","🍩","🍿","🍺","🍻","🎮","🎲","🎯","🧩","🎵","🏖️","⚽","❤️","💖","💙"]}];let g=0;const x=document.createElement("div");x.className="bonding-chat-emoji-palette";function c(){const z=s[g];x.innerHTML=`
        <div class="emoji-palette-tabs">
          ${s.map((_,re)=>`
            <button class="emoji-tab-btn ${re===g?"active":""}" data-cat-idx="${re}" title="${_.name}">
              ${_.icon}
            </button>
          `).join("")}
        </div>
        <div class="emoji-palette-header">
          <span>${z.name}</span>
          <button class="emoji-palette-close" type="button">&times;</button>
        </div>
        <div class="emoji-palette-grid">
          ${z.emojis.map(_=>`
            <button class="chat-emoji-cell" data-e="${_}" type="button">${_}</button>
          `).join("")}
        </div>
      `,x.querySelectorAll(".emoji-tab-btn").forEach(_=>{_.onclick=re=>{re.stopPropagation(),g=Number(_.dataset.catIdx),c()}}),x.querySelector(".emoji-palette-close").onclick=_=>{_.stopPropagation(),x.remove()},x.querySelectorAll(".chat-emoji-cell").forEach(_=>{_.onclick=re=>{re.stopPropagation(),i(_.dataset.e),x.remove()}})}c();const W=o.getBoundingClientRect();x.style.position="fixed",x.style.bottom=`${window.innerHeight-W.top+8}px`,x.style.left=`${Math.max(12,Math.min(window.innerWidth-300,W.left-40))}px`,document.body.appendChild(x);const K=z=>{!x.contains(z.target)&&z.target!==o&&!o.contains(z.target)&&(x.remove(),document.removeEventListener("click",K))};setTimeout(()=>document.addEventListener("click",K),10)}function j(o,i){const e=document.querySelector(".bonding-emoji-popup");e&&e.remove();const s=["👍","❤️","🔥","😂","🎉","👏","🎯","✨","🙌","💯","🚀","💡"],g=document.createElement("div");g.className="bonding-emoji-popup",g.innerHTML=s.map(W=>`<button class="emoji-opt-btn" data-e="${W}">${W}</button>`).join("");const x=o.getBoundingClientRect();g.style.top=`${x.bottom+window.scrollY+6}px`,g.style.left=`${x.left+window.scrollX}px`,document.body.appendChild(g),g.querySelectorAll(".emoji-opt-btn").forEach(W=>{W.onclick=K=>{K.stopPropagation(),i(W.dataset.e),g.remove()}});const c=W=>{g.contains(W.target)||(g.remove(),document.removeEventListener("click",c))};setTimeout(()=>document.addEventListener("click",c),10)}function C(o){if(!o)return"";try{return new Date(o).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}catch{return""}}}function vn(){const r=document.getElementById("ci360-bonding-styles");r&&r.remove();const a=document.createElement("style");a.id="ci360-bonding-styles",a.textContent=`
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

    `,document.head.appendChild(a)}function Fa(r){if(!r)return"";const a=u(r),t=/(https?:\/\/[^\s<]+[^<.,:;"')\]\s])/g;return a.replace(t,d=>`<a href="${d}" target="_blank" rel="noopener noreferrer" class="ci-360-inline-link">${d} ↗</a>`)}const va=[{key:"To Do",label:"To Do",badgeClass:"todo"},{key:"Content",label:"Content",badgeClass:"content"},{key:"Design",label:"Design",badgeClass:"design"},{key:"Under Review",label:"Under Review",badgeClass:"review"},{key:"Ready to Leave",label:"Ready to Leave",badgeClass:"ready"}],Ht=[{key:"Task",label:"Task",icon:"📝",slug:"task"},{key:"Bug",label:"Bug",icon:"🐛",slug:"bug"},{key:"Feature",label:"Feature",icon:"✨",slug:"feature"},{key:"Internal",label:"Internal",icon:"🏢",slug:"internal"},{key:"Infrastructure",label:"Infrastructure",icon:"⚙️",slug:"infrastructure"},{key:"Client Request",label:"Client Request",icon:"💼",slug:"client-request"},{key:"General",label:"General",icon:"📌",slug:"general"}],ea=[{key:"Critical",label:"Critical",icon:"🔴 ⬆⬆",color:"#ef4444"},{key:"High",label:"High",icon:"🟠 ⬆",color:"#f97316"},{key:"Medium",label:"Medium",icon:"🟡 〓",color:"#eab308"},{key:"Low",label:"Low",icon:"🟢 ⬇",color:"#22c55e"}];async function Sn(r,a={}){const{userRole:t="employee",currentUser:d=null,initialTicketId:k=null}=a,f=t==="superadmin"||t==="admin";if(t==="client"||d&&d.role==="client"){r.innerHTML=`
      <div style="padding:40px;text-align:center;color:#ef4444;font-size:16px;font-weight:700;">
        ⛔ Access Denied: Support Tickets are internal to company staff only.
      </div>
    `;return}let p=[],D={},l=[],J=[],q={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:a.initialJobId||"all",myIssuesOnly:!1},O=null,Y="comments",te=!1;r.innerHTML=`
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
            ${Ht.map(v=>`<option value="${v.key}">${v.icon} ${v.label}</option>`).join("")}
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
  `,await Promise.all([vt(),ct(),Ct(),qt()]),At(),It(),Ye(),He(),k&&Dt(k);const oe=setInterval(()=>{if(!document.contains(r)){clearInterval(oe);return}!(r.querySelector(".dragging")||r.querySelector("input:focus")||r.querySelector("textarea:focus"))&&!O&&Ce()},12e3),Me=()=>{document.contains(r)&&!O&&Ce()};window.addEventListener("focus",Me);async function ct(){try{const v=new URLSearchParams;q.search&&v.set("search",q.search),q.priority!=="all"&&v.set("priority",q.priority),q.category!=="all"&&v.set("category",q.category),q.assigneeId!=="all"&&v.set("assigneeId",q.assigneeId),q.jobId&&q.jobId!=="all"&&v.set("jobId",q.jobId),q.reporterId&&q.reporterId!=="all"&&v.set("reporterId",q.reporterId),q.scope==="created"&&v.set("reporterId",d?._id||d?.id),q.scope==="assigned"&&v.set("assigneeId",d?._id||d?.id),q.myIssuesOnly&&v.set("myIssuesOnly","true");const E=await Ve("/tickets?"+v.toString());p=Array.isArray(E)?E:[]}catch(v){$(v.message||"Failed to load tickets",!0),p=[]}}async function vt(){try{D=await Ve("/tickets/stats")}catch(v){console.warn("Could not fetch ticket stats:",v)}}async function Ct(){try{let v;try{v=await Ve("/tickets/staff")}catch{v=await Ve("/users")}l=(v||[]).filter(E=>E.active!==!1&&E.role!=="client")}catch(v){console.warn("Could not fetch employees:",v),l=[]}}async function qt(){try{const v=await Ve("/jobs?limit=250");J=Array.isArray(v)?v:v?.jobs||[]}catch(v){console.warn("Could not fetch jobs:",v)}}function At(){const v=r.querySelector("#ci-360-stats-root");v&&(v.innerHTML=`
      <div class="ci-360-stat-card ${q.status==="all"&&!q.myIssuesOnly?"active":""}" data-stat-filter="all">
        <span class="ci-360-stat-val">${D.total||0}</span>
        <span class="ci-360-stat-lbl">Total Tickets</span>
      </div>
      <div class="ci-360-stat-card ${q.status==="To Do"?"active":""}" data-stat-filter="To Do">
        <span class="ci-360-stat-val">${D.toDo||0}</span>
        <span class="ci-360-stat-lbl">To Do</span>
      </div>
      <div class="ci-360-stat-card content ${q.status==="Content"?"active":""}" data-stat-filter="Content">
        <span class="ci-360-stat-val">${D.content??(D.inProgress||0)}</span>
        <span class="ci-360-stat-lbl">Content</span>
      </div>
      <div class="ci-360-stat-card design ${q.status==="Design"?"active":""}" data-stat-filter="Design">
        <span class="ci-360-stat-val">${D.design||0}</span>
        <span class="ci-360-stat-lbl">Design</span>
      </div>
      <div class="ci-360-stat-card review ${q.status==="Under Review"?"active":""}" data-stat-filter="Under Review">
        <span class="ci-360-stat-val">${D.underReview||0}</span>
        <span class="ci-360-stat-lbl">Under Review</span>
      </div>
      <div class="ci-360-stat-card ready ${q.status==="Ready to Leave"?"active":""}" data-stat-filter="Ready to Leave">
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
    `,v.querySelectorAll(".ci-360-stat-card").forEach(E=>{E.onclick=async()=>{const ne=E.dataset.statFilter;ne==="all"?(q.status="all",q.priority="all"):ne==="critical"?(q.priority="Critical",q.status="all"):(q.status=ne,q.priority="all"),await Ce()}}))}function Ye(){const v=r.querySelector("#ci-360-filter-assignee");v&&(v.innerHTML=`
        <option value="all">Assignee: All</option>
        <option value="unassigned">Unassigned</option>
        ${l.map(ne=>`
          <option value="${ne._id}" ${q.assigneeId===ne._id.toString()?"selected":""}>
            ${u(ne.name)} (${u(ne.role)})
          </option>
        `).join("")}
      `);const E=r.querySelector("#ci-360-filter-job");E&&(E.innerHTML=`
        <option value="all">Linked Job: All</option>
        ${J.map(ne=>`
          <option value="${ne._id}" ${q.jobId===ne._id.toString()?"selected":""}>
            📁 ${u(ne.title||"Untitled Job")}
          </option>
        `).join("")}
      `)}function It(){const v=r.querySelector("#ci-360-board-columns-root");if(!v)return;const E={};va.forEach(ne=>{E[ne.key]=[]}),p.forEach(ne=>{let n=ne.status||"To Do";n==="In Progress"?n="Content":n==="Resolved"?n="Under Review":n==="Closed"&&(n="Ready to Leave"),E[n]||(E[n]=[]),E[n].push(ne)}),v.innerHTML=va.map(ne=>{const n=E[ne.key]||[];return`
        <div class="ci-360-board-column" data-status="${ne.key}">
          <div class="ci-360-column-header">
            <div class="ci-360-col-title-wrap">
              <span class="ci-360-col-title">${u(ne.label)}</span>
              <span class="ci-360-col-badge">${n.length}</span>
            </div>
          </div>
          <div class="ci-360-cards-list" data-column-status="${ne.key}">
            ${n.length===0?`
              <div style="padding:18px 6px;text-align:center;color:#475569;font-size:11px;font-style:italic;">
                No tickets
              </div>
            `:n.map(h=>Bt(h)).join("")}
          </div>
        </div>
      `}).join(""),pt(),Ft()}function Bt(v){const E=Ht.find(B=>B.key===v.category)||Ht[0],ne=ea.find(B=>B.key===v.priority)||ea[2],n=v.dueDate&&new Date(v.dueDate)<new Date&&v.status!=="Ready to Leave"&&v.status!=="Closed",h=(v.subtasks||[]).filter(B=>B.completed).length,w=(v.subtasks||[]).length,S=Array.isArray(v.assignees)&&v.assignees.length>0?v.assignees:v.assignee&&v.assignee.userId?[v.assignee]:[],A=d?._id||d?.id,L=v.reporter&&v.reporter.userId&&String(v.reporter.userId)===String(A)||v.userId&&String(v.userId)===String(A),N=t==="superadmin"||d?.role==="superadmin",y=L||N;let M="";if(S.length===0)M='<div class="ci-360-avatar unassigned" title="Unassigned">?</div>';else{const B=S.slice(0,3),b=S.length-3;M=`
        <div class="ci-360-avatar-group">
          ${B.map(j=>`
            <div class="ci-360-avatar" title="Assignee: ${u(j.name||"Member")} (${u(j.role||"")})">
              ${(j.avatar||j.name?.slice(0,1)||"U").toUpperCase()}
            </div>
          `).join("")}
          ${b>0?`
            <div class="ci-360-avatar extra-count" title="${b} more assignees: ${u(S.slice(3).map(j=>j.name).join(", "))}">
              +${b}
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
            <span class="ci-360-pri-icon" title="Priority: ${ne.label}">${ne.icon}</span>
            <span class="ci-360-ticket-id">${u(v.ticketId)}</span>
          </div>

          <div class="ci-360-card-assignee-row">
            ${w>0?`
              <span class="ci-360-subtask-badge" title="${h} of ${w} subtasks completed">
                ☑ ${h}/${w}
              </span>
            `:""}
            ${M}
          </div>
        </div>
      </div>
    `}function pt(){const v=r.querySelectorAll(".ci-360-card"),E=r.querySelectorAll(".ci-360-board-column");v.forEach(ne=>{ne.ondragstart=n=>{n.dataTransfer.setData("text/plain",ne.dataset.ticketId),ne.classList.add("dragging")},ne.ondragend=()=>{ne.classList.remove("dragging")}}),E.forEach(ne=>{ne.ondragover=n=>{n.preventDefault(),ne.classList.add("drag-over")},ne.ondragleave=()=>{ne.classList.remove("drag-over")},ne.ondrop=async n=>{n.preventDefault(),ne.classList.remove("drag-over");const h=n.dataTransfer.getData("text/plain"),w=ne.dataset.status;if(!h||!w)return;const S=p.find(y=>y._id.toString()===h);if(!S||S.status===w)return;const A=S.status,L=S.assignees?[...S.assignees]:[],N=S.assignee?{...S.assignee}:null;if(S.status=w,w==="Under Review"){const y={name:"John",role:"Staff",email:"john@ci360.local",avatar:"J"};S.assignee=y,S.assignees=[y]}It();try{const y=await ft(`/tickets/${h}/status`,{status:w}),M=w==="Under Review"?`Moved ${y.ticketId} to Under Review (Default assigned to John)`:`Moved ${y.ticketId} to ${w}`;$(M,!1),await Ce()}catch(y){$(y.message||"Status update failed",!0),S.status=A,S.assignees=L,S.assignee=N,await Ce()}}})}function Ft(){r.querySelectorAll(".btn-delete-card-ticket").forEach(v=>{v.onclick=async E=>{E.stopPropagation(),E.preventDefault();const ne=v.dataset.ticketId,n=v.dataset.ticketNum||"ticket";if(confirm(`Are you sure you want to permanently delete ticket ${n}?`)){v.disabled=!0;try{await ht(`/tickets/${ne}`),$(`Ticket ${n} deleted`,!1),await Ce()}catch(h){$(h.message||"Failed to delete ticket",!0),v.disabled=!1}}}}),r.querySelectorAll(".ci-360-card").forEach(v=>{v.onclick=E=>{if(E.target.tagName==="A"||E.target.closest(".btn-delete-card-ticket"))return;const ne=v.dataset.ticketId;Dt(ne)}})}function He(){const v=r.querySelector("#btn-ci-360-refresh");v&&(v.onclick=async()=>{await Ce(),$("Board updated",!1)});const E=r.querySelector("#btn-ci-360-create-ticket");E&&(E.onclick=()=>{_t()});const ne=r.querySelector("#ci-360-search-input");let n=null;ne&&(ne.oninput=j=>{clearTimeout(n),n=setTimeout(async()=>{q.search=j.target.value.trim(),Ge(),await Ce()},300)});const h=r.querySelector("#ci-360-filter-priority");h&&(h.onchange=async j=>{q.priority=j.target.value,Ge(),await Ce()});const w=r.querySelector("#ci-360-filter-category");w&&(w.onchange=async j=>{q.category=j.target.value,Ge(),await Ce()});const S=r.querySelector("#ci-360-filter-job");S&&(S.onchange=async j=>{q.jobId=j.target.value,Ge(),await Ce()});const A=r.querySelector("#ci-360-filter-assignee");A&&(A.onchange=async j=>{q.assigneeId=j.target.value,Ge(),await Ce()});const L=r.querySelector("#ci-360-pill-my-issues");L&&(L.onclick=async()=>{q.myIssuesOnly=!q.myIssuesOnly,L.classList.toggle("active",q.myIssuesOnly),Ge(),await Ce()});const N=r.querySelector("#ci-360-pill-scope-all"),y=r.querySelector("#ci-360-pill-scope-assigned"),M=r.querySelector("#ci-360-pill-scope-created"),B=async j=>{q.scope=j,N&&N.classList.toggle("active",j==="all"),y&&y.classList.toggle("active",j==="assigned"),M&&M.classList.toggle("active",j==="created"),Ge(),await Ce()};N&&(N.onclick=()=>B("all")),y&&(y.onclick=()=>B("assigned")),M&&(M.onclick=()=>B("created"));const b=r.querySelector("#ci-360-clear-filters");b&&(b.onclick=async()=>{q={search:"",status:"all",priority:"all",category:"all",assigneeId:"all",reporterId:"all",scope:"all",jobId:"all",myIssuesOnly:!1},ne&&(ne.value=""),h&&(h.value="all"),w&&(w.value="all");const j=r.querySelector("#ci-360-filter-job");j&&(j.value="all"),A&&(A.value="all"),L&&L.classList.remove("active"),N&&N.classList.add("active"),y&&y.classList.remove("active"),M&&M.classList.remove("active"),Ge(),await Ce()})}function Ge(){const v=r.querySelector("#ci-360-clear-filters");if(!v)return;const E=q.search||q.priority!=="all"||q.category!=="all"||q.jobId&&q.jobId!=="all"||q.assigneeId!=="all"||q.myIssuesOnly||q.scope&&q.scope!=="all";v.style.display=E?"inline":"none"}async function Ce(){await ct(),It()}async function Dt(v){const E=r.querySelector("#ci-360-modals-root");if(E){E.innerHTML=`
      <div class="ci-360-modal-backdrop">
        <div class="ci-360-modal-card" style="align-items:center;justify-content:center;">
          <div style="color:#94a3b8;font-size:15px;font-weight:600;">Loading Issue Details...</div>
        </div>
      </div>
    `;try{O=await Ve(`/tickets/${v}`)}catch(ne){$(ne.message||"Could not load ticket",!0),E.innerHTML="";return}ze()}}function ze(){const v=r.querySelector("#ci-360-modals-root");if(!v||!O)return;const E=O,ne=Ht.find(e=>e.key===E.category)||Ht[0];ea.find(e=>e.key===E.priority)||ea[2];const n=E.subtasks||[],h=n.filter(e=>e.completed).length,w=n.length>0?Math.round(h/n.length*100):0,S=E.attachments||[],A=E.comments||[],L=(E.history||[]).slice().reverse(),N=E.workLogs||[],y=E.linkedTickets||[],M=d?._id||d?.id,B=E.reporter&&E.reporter.userId&&String(E.reporter.userId)===String(M)||E.userId&&String(E.userId)===String(M),b=t==="superadmin"||d?.role==="superadmin",j=B||b,C=Array.isArray(E.assignees)&&E.assignees.length>0?E.assignees:E.assignee&&E.assignee.userId?[E.assignee]:[];C.some(e=>e&&e.userId&&String(e.userId)===String(M));const o=E.jobId?._id?E.jobId._id.toString():E.jobId?E.jobId.toString():"",i=E.jobTitle||E.jobId&&E.jobId.title||"";v.innerHTML=`
      <div class="ci-360-modal-backdrop" id="ci-360-detail-backdrop">
        <div class="ci-360-modal-card">
          <!-- Top Bar -->
          <div class="ci-360-modal-header">
            <div class="ci-360-modal-title-row">
              <span class="ci-360-category-pill ${ne.slug}">${ne.icon} ${ne.label}</span>
              <span class="ci-360-ticket-id" style="font-size:13px;color:#38bdf8;">${u(E.ticketId)}</span>
            </div>
            <button class="ci-360-modal-close" id="btn-close-ci-360-modal" title="Close (Esc)">&times;</button>
          </div>

          <!-- 2-Column Body -->
          <div class="ci-360-detail-body">
            <!-- Left Main Column (68%) -->
            <div class="ci-360-detail-main">
              <!-- Issue Title Header -->
              <div class="ci-360-issue-header-wrap">
                <input type="text" class="ci-360-editable-title" id="inp-detail-title" value="${u(E.title)}" title="Click to edit title" />
              </div>

              <!-- Description Section -->
              <div class="ci-360-section-block">
                <div class="ci-360-sec-title">
                  <span>Description</span>
                  <button type="button" class="ci-360-tool-btn" id="btn-toggle-desc-edit">
                    ${te?"Cancel":"✏️ Edit"}
                  </button>
                </div>

                ${te?`
                  <div class="ci-360-editor-toolbar">
                    <button type="button" class="ci-360-tool-btn" data-fmt="bold"><strong>B</strong></button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="italic"><em>I</em></button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="bullet">• List</button>
                    <button type="button" class="ci-360-tool-btn" data-fmt="code">&lt;/&gt;</button>
                  </div>
                  <textarea id="inp-detail-desc" class="ci-360-desc-editor" rows="6">${u(E.description||"")}</textarea>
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
                            <a href="${u(E.linkUrl)}" target="_blank" rel="noopener noreferrer" class="ci-360-link-anchor" style="font-size:12.5px;font-weight:700;color:#38bdf8;text-decoration:none;display:inline-flex;align-items:center;gap:4px;word-break:break-all;">
                              ${u(E.linkUrl)} <span>↗</span>
                            </a>
                            <div style="font-size:11px;color:#94a3b8;">Primary Reference Link</div>
                          </div>
                        </div>
                        <div style="display:flex;align-items:center;gap:6px;">
                          <button type="button" class="btn-ci-360-secondary btn-copy-link" data-url="${u(E.linkUrl)}" style="font-size:11px;padding:3px 8px;">Copy</button>
                          <a href="${u(E.linkUrl)}" target="_blank" rel="noopener noreferrer" class="btn-ci-360-primary" style="font-size:11px;padding:3px 9px;text-decoration:none;">Open ↗</a>
                        </div>
                      </div>
                    `:""}
                    ${(E.links||[]).map(e=>`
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
                                <span style="font-size:10.5px;color:#94a3b8;">${$a(e.size)} ${s?"• MP4 Video":""}</span>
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
                    ${i?"✏️ Change Job":"+ Link a Job"}
                  </button>
                </div>
                ${i?`
                  <div class="ci-360-linked-job-card">
                    <div style="display:flex;align-items:center;gap:10px;">
                      <span style="font-size:22px;">📁</span>
                      <div>
                        <div class="ci-360-job-card-title" style="font-weight:700;font-size:13px;">${u(i)}</div>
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
                  <button type="button" class="ci-360-act-tab ${Y==="comments"?"active":""}" data-act-tab="comments">
                    Comments (${A.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${Y==="history"?"active":""}" data-act-tab="history">
                    History (${L.length})
                  </button>
                  <button type="button" class="ci-360-act-tab ${Y==="worklog"?"active":""}" data-act-tab="worklog">
                    Work Log (${N.length})
                  </button>
                </div>

                <!-- A. Comments Tab -->
                ${Y==="comments"?`
                  <div class="ci-360-comments-feed">
                    ${A.map(e=>`
                      <div class="ci-360-comment-item">
                        <div class="ci-360-avatar" style="background:#2563eb;">
                          ${(e.userName||"U").slice(0,1).toUpperCase()}
                        </div>
                        <div class="ci-360-comment-main">
                          <div class="ci-360-comment-head">
                            <span class="ci-360-comment-author">${u(e.userName)} <span style="font-size:10px;color:#94a3b8;font-weight:400;">(${u(e.userRole)})</span></span>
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
                ${Y==="history"?`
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
                            <span class="ci-360-comment-author" style="font-size:12px;">${u(e.userName)}</span>
                            <span class="ci-360-comment-time">${pa(e.timestamp)}</span>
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
                ${Y==="worklog"?`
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
                            <span class="ci-360-comment-time">${pa(e.loggedAt)}</span>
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
                    ${(E.reporter?.name||"U").slice(0,1).toUpperCase()}
                  </div>
                  <div>
                    <div style="font-size:12.5px;font-weight:600;color:#f8fafc;">${u(E.reporter?.name||"Staff")}</div>
                    <div style="font-size:11px;color:#94a3b8;">${u(E.reporter?.role||"employee")}</div>
                  </div>
                </div>
              </div>

              <!-- Category -->
              <div class="ci-360-side-field">
                <span class="ci-360-side-lbl">Category</span>
                <select id="sel-detail-category" class="ci-360-select-field">
                  ${Ht.map(e=>`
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
              ${j?`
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
    `,yt()}function yt(){const v=r.querySelector("#ci-360-modals-root");if(!v||!O)return;const E=v.querySelector("#btn-close-ci-360-modal");E&&(E.onclick=kt);const ne=v.querySelector("#ci-360-detail-backdrop");ne&&(ne.onclick=U=>{U.target===ne&&kt()});const n=v.querySelector("#inp-detail-title");n&&(n.onchange=async()=>{const U=n.value.trim();if(U)try{O=await ft(`/tickets/${O._id}`,{title:U}),await Ce()}catch(V){$(V.message||"Failed to update title",!0)}});const h=v.querySelector("#btn-toggle-desc-edit");h&&(h.onclick=()=>{te=!te,ze()});const w=v.querySelector("#btn-cancel-desc");w&&(w.onclick=()=>{te=!1,ze()});const S=v.querySelector("#btn-save-desc");S&&(S.onclick=async()=>{const U=v.querySelector("#inp-detail-desc")?.value;try{O=await ft(`/tickets/${O._id}`,{description:U}),te=!1,ze(),await Ce(),$("Description saved",!1)}catch(V){$(V.message||"Failed to save description",!0)}});const A=v.querySelector("#sel-detail-status");A&&(A.onchange=async U=>{try{const V=await ft(`/tickets/${O._id}/status`,{status:U.target.value});O=V,ze(),await vt(),At(),await Ce();const m=V.status==="Under Review"?"Status changed to Under Review (Default assigned to John)":`Status changed to ${V.status}`;$(m,!1)}catch(V){$(V.message||"Status change failed",!0)}});const L=v.querySelector("#sel-detail-priority");L&&(L.onchange=async U=>{try{O=await ft(`/tickets/${O._id}`,{priority:U.target.value}),ze(),await Ce()}catch(V){$(V.message,!0)}});const N=v.querySelector("#btn-toggle-assignee-picker"),y=v.querySelector("#ci-360-detail-assignee-box"),M=v.querySelector("#btn-close-detail-assignee-box"),B=v.querySelector("#btn-save-detail-assignees");N&&y&&(N.onclick=()=>{const U=y.style.display==="none";y.style.display=U?"block":"none"}),M&&y&&(M.onclick=()=>{y.style.display="none"}),v.querySelectorAll(".chk-detail-emp").forEach(U=>{U.onchange=()=>{U.closest(".ci-360-emp-check-item")?.classList.toggle("selected",U.checked)}}),B&&(B.onclick=async()=>{const U=Array.from(v.querySelectorAll(".chk-detail-emp:checked")).map(V=>V.value);try{B.disabled=!0,O=await ft(`/tickets/${O._id}`,{assigneeIds:U}),ze(),await Ce(),$("Assignees updated!",!1)}catch(V){$(V.message,!0),B.disabled=!1}}),v.querySelectorAll(".btn-remove-assignee").forEach(U=>{U.onclick=async()=>{const V=U.dataset.userId,Ie=(Array.isArray(O.assignees)&&O.assignees.length>0?O.assignees:O.assignee?.userId?[O.assignee]:[]).filter(me=>me&&me.userId&&String(me.userId)!==String(V)).map(me=>String(me.userId));try{O=await ft(`/tickets/${O._id}`,{assigneeIds:Ie}),ze(),await Ce(),$("Assignee removed",!1)}catch(me){$(me.message,!0)}}});const b=v.querySelector("#sel-detail-category");b&&(b.onchange=async U=>{try{O=await ft(`/tickets/${O._id}`,{category:U.target.value}),ze(),await Ce()}catch(V){$(V.message,!0)}});const j=v.querySelector("#inp-detail-duedate");j&&(j.onchange=async U=>{try{O=await ft(`/tickets/${O._id}`,{dueDate:U.target.value||null}),ze(),await Ce()}catch(V){$(V.message,!0)}});const C=v.querySelector("#sel-detail-job");C&&(C.onchange=async U=>{try{O=await ft(`/tickets/${O._id}`,{jobId:U.target.value||null}),ze(),await Ce(),$(U.target.value?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(V){$(V.message,!0)}});const o=v.querySelector("#btn-toggle-job-link"),i=v.querySelector("#ci-360-job-link-box");o&&i&&(o.onclick=()=>{i.style.display=i.style.display==="none"?"block":"none"});const e=v.querySelector("#btn-cancel-job-link");e&&i&&(e.onclick=()=>{i.style.display="none"});const s=v.querySelector("#btn-save-job-link");s&&(s.onclick=async()=>{const U=v.querySelector("#inp-modal-job-select")?.value||null;try{O=await ft(`/tickets/${O._id}`,{jobId:U}),ze(),await Ce(),$(U?"Job linked to ticket! 📁":"Job unlinked",!1)}catch(V){$(V.message,!0)}});const g=v.querySelector("#btn-unlink-job");g&&(g.onclick=async()=>{if(confirm("Unlink this job from the support ticket?"))try{O=await ft(`/tickets/${O._id}`,{jobId:null}),ze(),await Ce(),$("Job unlinked",!1)}catch(U){$(U.message,!0)}});const x=v.querySelector("#inp-detail-esthours");x&&(x.onchange=async U=>{try{O=await ft(`/tickets/${O._id}`,{estimatedHours:Number(U.target.value)||0})}catch(V){$(V.message,!0)}}),v.querySelectorAll(".cb-subtask-toggle").forEach(U=>{U.onchange=async()=>{const V=U.dataset.subtaskId;try{O=await ft(`/tickets/${O._id}/subtasks/${V}`,{completed:U.checked}),ze(),await Ce()}catch(m){$(m.message,!0)}}}),v.querySelectorAll(".btn-del-subtask").forEach(U=>{U.onclick=async()=>{const V=U.dataset.subtaskId;try{O=await ht(`/tickets/${O._id}/subtasks/${V}`),ze(),await Ce()}catch(m){$(m.message,!0)}}});const c=v.querySelector("#inp-new-subtask"),W=v.querySelector("#btn-add-subtask"),K=async()=>{const U=c?.value.trim();if(U)try{O=await $e(`/tickets/${O._id}/subtasks`,{title:U}),ze(),await Ce()}catch(V){$(V.message,!0)}};W&&(W.onclick=K),c&&(c.onkeydown=U=>{U.key==="Enter"&&(U.preventDefault(),K())});const z=v.querySelector("#btn-toggle-add-link"),_=v.querySelector("#add-link-form"),re=v.querySelector("#btn-cancel-new-link"),fe=v.querySelector("#btn-save-new-link"),he=v.querySelector("#inp-new-link-url"),ae=v.querySelector("#inp-new-link-title");z&&_&&(z.onclick=()=>{const U=_.style.display==="none";_.style.display=U?"block":"none",U&&he&&he.focus()}),re&&_&&(re.onclick=()=>{_.style.display="none",he&&(he.value=""),ae&&(ae.value="")}),fe&&he&&(fe.onclick=async()=>{const U=he.value.trim(),V=ae?.value.trim()||"";if(!U){$("Please enter a valid URL link",!0);return}try{fe.disabled=!0,fe.textContent="Saving...",O=await $e(`/tickets/${O._id}/links`,{url:U,title:V}),ze(),await Ce(),$("Reference link added! 🔗",!1)}catch(m){$(m.message||"Failed to save link",!0),fe.disabled=!1,fe.textContent="Save Link 🔗"}}),v.querySelectorAll(".btn-copy-link").forEach(U=>{U.onclick=()=>{const V=U.dataset.url;V&&(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(V).then(()=>{$("Link copied to clipboard! 📋")}).catch(()=>{$("Link: "+V)}):$("Link: "+V))}}),v.querySelectorAll(".btn-del-link").forEach(U=>{U.onclick=async()=>{const V=U.dataset.linkId;try{O=await ht(`/tickets/${O._id}/links/${V}`),ze(),await Ce(),$("Link removed")}catch(m){$(m.message||"Failed to remove link",!0)}}});const le=v.querySelector("#btn-trigger-detail-upload"),F=v.querySelector("#inp-detail-att-upload"),Z=v.querySelector("#detail-att-upload-progress");le&&F&&(le.onclick=U=>{U.preventDefault(),F.click()}),F&&(F.onchange=async()=>{const U=Array.from(F.files||[]);if(F.value="",!!U.length){Z&&(Z.style.display="block",Z.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${U.length} file(s)</strong> in parallel...</span>
              <span id="att-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="att-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{const m=(await Ca(U,Ie=>{const me=v.querySelector("#att-prog-pct"),de=v.querySelector("#att-prog-bar");me&&(me.textContent=`${Ie}%`),de&&(de.style.width=`${Ie}%`)})).map(Ie=>({name:Ie.name,url:Ie.url,size:Ie.size||0,type:Ie.type||"application/octet-stream"}));m.length&&(O=await $e(`/tickets/${O._id}/attachments`,{attachments:m}),ze(),$(`Successfully attached ${m.length} file(s)! 📎`,!1))}catch(V){console.error("Upload error:",V),$(`Upload failed: ${V.message}`,!0)}finally{Z&&(Z.style.display="none")}}}),v.querySelectorAll(".btn-play-att-video").forEach(U=>{U.onclick=()=>{const V=U.dataset.slot,m=v.querySelector("#"+V);if(m){const Ie=m.style.display==="none";m.style.display=Ie?"block":"none",U.textContent=Ie?"⏸ Close Video":"▶ Play Video";const me=m.querySelector("video");me&&Ie?me.play().catch(()=>{}):me&&me.pause()}}}),v.querySelectorAll(".btn-del-att").forEach(U=>{U.onclick=async()=>{const V=U.dataset.attId;try{O=await ht(`/tickets/${O._id}/attachments/${V}`),ze()}catch(m){$(m.message,!0)}}}),v.querySelectorAll(".ci-360-act-tab").forEach(U=>{U.onclick=()=>{Y=U.dataset.actTab,ze()}});const Ae=v.querySelector("#inp-new-comment"),ke=v.querySelector("#btn-submit-comment");ke&&Ae&&(ke.onclick=async()=>{const U=Ae.value.trim();if(U)try{ke.disabled=!0,ke.textContent="Saving...",O=await $e(`/tickets/${O._id}/comments`,{content:U}),ze(),$("Comment added",!1)}catch(V){$(V.message||"Failed to add comment",!0)}finally{ke.disabled=!1}});const ie=v.querySelector("#btn-open-link-dialog"),Le=v.querySelector("#ci-360-link-box"),tt=v.querySelector("#btn-cancel-link"),Je=v.querySelector("#btn-submit-link"),at=v.querySelector("#inp-link-target"),Pt=v.querySelector("#sel-link-rel");ie&&Le&&(ie.onclick=()=>{Le.style.display="block"}),tt&&Le&&(tt.onclick=()=>{Le.style.display="none"}),Je&&Le&&(Je.onclick=async()=>{const U=at?.value.trim(),V=Pt?.value||"relates to";if(U)try{Je.disabled=!0,O=await $e(`/tickets/${O._id}/links`,{targetTicketId:U,relationship:V}),ze(),$(`Linked with ${U}`,!1)}catch(m){$(m.message||"Failed to link ticket",!0)}finally{Je.disabled=!1}}),v.querySelectorAll(".btn-del-link").forEach(U=>{U.onclick=async()=>{const V=U.dataset.linkId;try{O=await ht(`/tickets/${O._id}/links/${V}`),ze()}catch(m){$(m.message,!0)}}});const Et=v.querySelector("#btn-open-worklog-dialog"),Q=v.querySelector("#ci-360-worklog-box"),pe=v.querySelector("#btn-cancel-worklog"),Ee=v.querySelector("#btn-submit-worklog"),xe=v.querySelector("#inp-worklog-time"),Fe=v.querySelector("#inp-worklog-desc");Et&&Q&&(Et.onclick=()=>{Q.style.display="block"}),pe&&Q&&(pe.onclick=()=>{Q.style.display="none"}),Ee&&Q&&(Ee.onclick=async()=>{const U=xe?.value.trim(),V=Fe?.value.trim();if(!U){$("Enter time spent (e.g. 2h 30m)",!0);return}try{Ee.disabled=!0,O=await $e(`/tickets/${O._id}/worklogs`,{timeSpent:U,description:V}),ze(),$("Work logged",!1)}catch(m){$(m.message||"Failed to log work",!0)}finally{Ee.disabled=!1}});const we=v.querySelector("#btn-delete-ticket");we&&(we.onclick=async()=>{if(confirm(`Are you sure you want to permanently delete ticket ${O.ticketId}?`))try{we.disabled=!0,await ht(`/tickets/${O._id}`),$(`Ticket ${O.ticketId} deleted`,!1),kt(),await vt(),At(),await Ce()}catch(U){$(U.message||"Failed to delete ticket",!0),we.disabled=!1}})}function kt(){O=null,te=!1;const v=r.querySelector("#ci-360-modals-root");v&&(v.innerHTML="")}function _t(v=null){const E=r.querySelector("#ci-360-modals-root");if(!E)return;const ne=v||(q.jobId&&q.jobId!=="all"?q.jobId:null);E.innerHTML=`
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
                  ${Ht.map(i=>`<option value="${i.key}">${i.icon} ${i.label}</option>`).join("")}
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
                          ${u(i.name)} <span class="ci-360-emp-role" style="font-size:10.5px;color:#94a3b8;">(${u(i.role)})${e?" — (You)":""}</span>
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
                  ${J.map(i=>`
                    <option value="${i._id}" ${ne&&String(ne)===String(i._id)?"selected":""}>
                      📁 ${u(i.title||"Untitled Job")}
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
    `;const n=()=>{E.querySelectorAll(".ci-360-emp-check-item").forEach(i=>{const e=i.querySelector(".chk-create-emp");i.classList.toggle("selected",!!e?.checked)})};E.querySelectorAll(".chk-create-emp").forEach(i=>{i.onchange=n});const h=E.querySelector("#btn-create-assign-self");h&&d&&(h.onclick=()=>{const i=String(d._id||d.id);E.querySelectorAll(".chk-create-emp").forEach(e=>{e.value===i&&(e.checked=!0)}),n()});const w=E.querySelector("#btn-create-clear-assign");w&&(w.onclick=()=>{E.querySelectorAll(".chk-create-emp").forEach(i=>{i.checked=!1}),n()});const S=[],A=E.querySelector("#inp-create-ticket-att"),L=E.querySelector("#create-att-list"),N=E.querySelector("#create-att-count"),y=E.querySelector("#create-att-progress"),M=()=>{N&&(N.textContent=`${S.length} file(s) attached`),L&&(L.innerHTML=S.map((i,e)=>{const s=i.type&&i.type.includes("video")||i.name&&i.name.match(/\.(mp4|mov|webm|avi|mkv)$/i);return`
          <div class="ci-360-att-card">
            <div class="ci-360-att-left">
              <span>${s?"🎬":"📎"}</span>
              <div style="display:flex;flex-direction:column;min-width:0;">
                <span class="ci-360-att-name" title="${u(i.name)}">${u(i.name)}</span>
                <span style="font-size:10px;color:#94a3b8;">${$a(i.size)} ${s?"• MP4":""}</span>
              </div>
            </div>
            <button type="button" class="ci-360-att-del btn-del-pending-att" data-idx="${e}" title="Remove">&times;</button>
          </div>
        `}).join(""),L.querySelectorAll(".btn-del-pending-att").forEach(i=>{i.onclick=()=>{S.splice(Number(i.dataset.idx),1),M()}}))};A&&(A.onchange=async()=>{const i=Array.from(A.files||[]);if(A.value="",!!i.length){y&&(y.style.display="block",y.innerHTML=`
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;font-size:11.5px;color:#cbd5e1;">
              <span>Fast uploading <strong>${i.length} file(s)</strong> in parallel...</span>
              <span id="create-prog-pct" style="font-weight:700;color:#38bdf8;">0%</span>
            </div>
            <div style="width:100%;height:4px;background:#334155;border-radius:2px;overflow:hidden;">
              <div id="create-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg, #38bdf8, #0ea5e9);transition:width 0.15s ease;"></div>
            </div>
          `);try{(await Ca(i,s=>{const g=E.querySelector("#create-prog-pct"),x=E.querySelector("#create-prog-bar");g&&(g.textContent=`${s}%`),x&&(x.style.width=`${s}%`)})).forEach(s=>{S.push({name:s.name,url:s.url,size:s.size||0,type:s.type||"application/octet-stream"})}),M()}catch(e){$(`Failed to upload files: ${e.message}`,!0)}finally{y&&(y.style.display="none"),A.value=""}}});const B=()=>{E.innerHTML=""},b=E.querySelector("#btn-close-create-modal");b&&(b.onclick=B);const j=E.querySelector("#btn-cancel-create-ticket");j&&(j.onclick=B);const C=E.querySelector("#ci-360-create-backdrop");C&&(C.onclick=i=>{i.target===C&&B()});const o=E.querySelector("#btn-submit-create-ticket");o&&(o.onclick=async()=>{const i=E.querySelector("#create-ticket-title")?.value.trim(),e=E.querySelector("#create-ticket-desc")?.value.trim(),s=E.querySelector("#create-ticket-cat")?.value||"Task",g=E.querySelector("#create-ticket-pri")?.value||"Medium",c=Array.from(E.querySelectorAll(".chk-create-emp:checked")).map(_=>_.value),W=E.querySelector("#create-ticket-duedate")?.value||null,K=E.querySelector("#create-ticket-job")?.value||null,z=E.querySelector("#create-ticket-url")?.value.trim()||"";if(!i){$("Ticket summary / title is required",!0);return}try{o.disabled=!0,o.textContent="Creating...";const _=await $e("/tickets",{title:i,description:e,category:s,priority:g,assigneeIds:c,assigneeId:c[0]||null,dueDate:W,jobId:K,linkUrl:z,attachments:S});$(`Ticket ${_.ticketId} created! 🎫`,!1),B(),await vt(),At(),await Ce(),Dt(_._id)}catch(_){$(_.message||"Could not create ticket",!0),o.disabled=!1,o.textContent="Create Ticket 🚀"}})}r._openCreateTicketModal=_t,r._openTicketDetailModal=Dt,r._setJobFilter=async v=>{q.jobId=v||"all";const E=r.querySelector("#ci-360-filter-job");E&&(E.value=q.jobId),Ge(),await Ce()}}export{Sn as a,wn as b,kn as i};
