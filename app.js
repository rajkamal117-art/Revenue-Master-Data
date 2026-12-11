/* =====================================================================
   REVENUE HUB — client app
   ===================================================================== */

/* ---------- Clay icon set (matches the reference theme) ---------- */
const C = { blue:'#5B8CFF', blueD:'#3F6FF0', blueL:'#8FB0FF', lav:'#9B7BFF', lavL:'#C2B0FF', lavD:'#7F5CF0', mint:'#2FD27E', mintD:'#1FBF6E',
            pink:'#FF5DA8', pinkD:'#EF3F92', yellow:'#FFB84A', cream:'#FFFFFF', cream2:'#2A2E3F', red:'#FF5A45', teal:'#1FBF6E' };
const F = 'filter="url(#clay)"';
const ICONS = {
  dashboard: `<rect x="7" y="12" width="50" height="40" rx="8" fill="none" stroke="#fff" stroke-width="5"/><path d="M7 25h50" stroke="#fff" stroke-width="5"/><circle cx="22" cy="39" r="7" fill="#fff"/><path d="M35 35h14M35 43h10" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/>`,
  calendar: `<rect x="8" y="12" width="48" height="44" rx="9" fill="none" stroke="#fff" stroke-width="5"/><path d="M8 26h48M22 6v12M42 6v12" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="40" r="3.4" fill="#fff"/><circle cx="40" cy="40" r="3.4" fill="#fff"/>`,
  folder: `<path d="M8 20a6 6 0 0 1 6-6h13l6 7h17a6 6 0 0 1 6 6v21a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z" fill="#fff"/>`,
  chat: `<path d="M14 10h26a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8H26l-10 8v-8h-2a8 8 0 0 1-8-8V18a8 8 0 0 1 8-8z" fill="#fff"/><circle cx="20" cy="24" r="3" fill="rgba(70,40,160,.55)"/><circle cx="28" cy="24" r="3" fill="rgba(70,40,160,.55)"/><circle cx="36" cy="24" r="3" fill="rgba(70,40,160,.55)"/><path d="M52 28a8 8 0 0 1 4 7v8a8 8 0 0 1-8 8h-2l-8 6v-6" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`,
  doc: `<path d="M16 6h22l14 14v32a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6z" fill="#fff"/><path d="M20 31h24M20 40h24M20 49h14" stroke="rgba(0,0,0,.3)" stroke-width="4" stroke-linecap="round"/>`,
  check: `<path d="M14 33l13 13 24-26" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
  bell: `<path d="M32 8c-10 0-17 7.5-17 18v10l-5 8h44l-5-8V26C49 15.5 42 8 32 8z" fill="#fff"/><circle cx="32" cy="54" r="5" fill="#fff"/>`,
  cloud: `<path d="M18 48a11 11 0 0 1-1-22 16 16 0 0 1 31 3 10 10 0 0 1 0 19z" fill="#fff"/><path d="M32 44V28m-7 7l7-7 7 7" stroke="rgba(40,70,200,.75)" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  search: `<circle cx="27" cy="27" r="14" fill="none" stroke="#fff" stroke-width="7"/><path d="M38 38l15 15" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`,
  sliders: `<path d="M8 16h48M8 32h48M8 48h48" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/><circle cx="42" cy="16" r="7" fill="#fff"/><circle cx="22" cy="32" r="7" fill="#fff"/><circle cx="38" cy="48" r="7" fill="#fff"/>`,
  chart: `<rect x="9" y="30" width="13" height="24" rx="4" fill="#fff" opacity=".7"/><rect x="25" y="10" width="13" height="44" rx="4" fill="#fff"/><rect x="41" y="22" width="13" height="32" rx="4" fill="#fff" opacity=".85"/>`,
  gear: `<path fill="#fff" fill-rule="evenodd" d="${gearPath()}"/>`,
  lock: `<path d="M21 30v-7a11 11 0 0 1 22 0v7" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><rect x="12" y="28" width="40" height="28" rx="8" fill="#fff"/><circle cx="32" cy="41" r="4" fill="rgba(0,90,50,.55)"/>`,
  send: `<path d="M8 30L58 8 44 56 31 40z" fill="#fff"/><path d="M31 40L58 8 26 34z" fill="rgba(0,0,0,.2)"/>`,
  user: `<circle cx="32" cy="22" r="11" fill="#fff"/><path d="M10 57c0-12 10-19 22-19s22 7 22 19z" fill="#fff"/>`
};
function gearPath(){
  const cx=32, cy=32, R=26, r=19.5, n=8, hole=9.5; let d='';
  for(let i=0;i<n;i++){
    const a=i/n*Math.PI*2, w=Math.PI/n*0.55;
    const pts=[[r,a-w*1.6],[R,a-w],[R,a+w],[r,a+w*1.6]];
    pts.forEach((p,j)=>{ const x=cx+p[0]*Math.cos(p[1]), y=cy+p[0]*Math.sin(p[1]); d+=(i===0&&j===0?'M':'L')+x.toFixed(2)+' '+y.toFixed(2)+' '; });
    const a2=(i+1)/n*Math.PI*2 - w*1.6, x2=cx+r*Math.cos(a2), y2=cy+r*Math.sin(a2);
    d+=`A${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} `;
  }
  return d+`Z M${cx+hole} ${cy} A${hole} ${hole} 0 1 0 ${cx-hole} ${cy} A${hole} ${hole} 0 1 0 ${cx+hole} ${cy} Z`;
}
function icon(name){ return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${ICONS[name]||ICONS.doc}</svg>`; }
function hydrateIcons(root){ (root||document).querySelectorAll('[data-icon]').forEach(el=>{ el.classList.add('ic-'+el.dataset.icon); if(!el.firstChild) el.innerHTML=icon(el.dataset.icon); }); }
function ico(name,size){ return `<span class="clay-ico ${size||'sm'} ic-${name}">${icon(name)}</span>`; }

/* ---------- Server bridge (Apps Script JSON API) ---------- */
const API_URL = (window.REVENUE_HUB_CONFIG || {}).API_URL || '';
const session = {
  get(){ try{ return JSON.parse(sessionStorage.getItem('rh.session')||'null'); }catch(e){ return null; } },
  set(v){ try{ v ? sessionStorage.setItem('rh.session',JSON.stringify(v)) : sessionStorage.removeItem('rh.session'); }catch(e){} }
};
let TOKEN = (session.get()||{}).token || '';

/** POST as text/plain so the browser skips the CORS pre-flight Apps Script can't answer. */
async function call(body){
  if(!API_URL || /PASTE_YOUR/.test(API_URL)) throw new Error('Set API_URL in config.js to your Apps Script web app URL.');
  const res = await fetch(API_URL, { method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body: JSON.stringify(body), redirect:'follow' });
  if(!res.ok) throw new Error('Server error ('+res.status+')');
  return res.json();
}
async function api(fn, ...args){
  let out;
  try{ out = await call({ action:fn, token:TOKEN, args }); }
  catch(e){ toast(e.message||'Network error','pink'); throw e; }
  if(out.auth){ S.hadToken=!!TOKEN; signOut(true); throw new Error(out.error); }
  if(!out.ok){ toast(out.error||'Something went wrong','pink'); throw new Error(out.error); }
  return out.data;
}
const canEdit   = ()=> S.boot && ['editor','admin'].includes(S.boot.user.role);
const canDelete = ()=> S.boot && S.boot.user.role==='admin';

/* ---------- State ---------- */
const S = { boot:null, dash:null, data:{}, route:{name:'dashboard'}, ui:{} };
const $ = (s,r)=> (r||document).querySelector(s);
const esc = s => String(s==null?'':s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const store = {
  get(k,d){ try{ const v=localStorage.getItem('rh.'+k); return v?JSON.parse(v):d; }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem('rh.'+k,JSON.stringify(v)); }catch(e){} }
};

/* ---------- Formatting ---------- */
const nfIN = new Intl.NumberFormat('en-IN',{maximumFractionDigits:0});
const inr = n => '₹' + nfIN.format(Math.round(n||0));
function compact(n){
  const a=Math.abs(n||0);
  if(a>=1e7) return '₹'+(n/1e7).toFixed(2)+' Cr';
  if(a>=1e5) return '₹'+(n/1e5).toFixed(1)+' L';
  if(a>=1e3) return '₹'+(n/1e3).toFixed(1)+' K';
  return '₹'+Math.round(n||0);
}
const PALETTE = ['#5B8CFF','#9B7BFF','#2FD27E','#FF5DA8','#FFB84A','#3CD4E8','#FF7A5C','#C77DFF','#7BD88F','#8D96AA'];
function toneFor(s){
  s=String(s||'').toLowerCase();
  if(!s) return 'gray';
  if(/inactive|z_|no show|closed|expired/.test(s)) return 'gray';
  if(/not revised|relieving|^np$|notice|pending|moving/.test(s)) return 'pink';
  if(/active|working|revised|done|confirm|yes/.test(s)) return 'mint';
  if(/ext|extension|renew/.test(s)) return 'blue';
  if(/follow|hold|wait/.test(s)) return 'yellow';
  return 'lavender';
}
function initials(n){ return String(n||'?').replace(/\(.*?\)|-/g,' ').trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase(); }
function hashColor(s){ let h=0; for(const ch of String(s)) h=(h*31+ch.charCodeAt(0))>>>0; return PALETTE[h%6]; }

/* ---------- Toasts ---------- */
function toast(msg,tone){
  const el=document.createElement('div'); el.className='toast';
  el.innerHTML=`${ico(tone==='pink'?'bell':'check','sm')}<span>${esc(msg)}</span>`;
  $('#toasts').appendChild(el); setTimeout(()=>el.remove(),3600);
}

/* =====================================================================
   BOOT
   ===================================================================== */
document.addEventListener('DOMContentLoaded', ()=>{
  hydrateIcons();
  bindChrome();
  $('#loginForm').addEventListener('submit', doLogin);
  $('#logoutBtn').onclick = ()=> signOut(false);
  startApp();   // the server decides whether a sign-in is needed
});

function showLogin(msg){
  $('#login').hidden=false; $('#app').hidden=true;
  $('#loginErr').textContent = msg||'';
  setTimeout(()=>$('#loginEmail').focus(),50);
}

async function doLogin(e){
  e.preventDefault();
  const btn=$('#loginBtn'); btn.disabled=true; btn.textContent='Signing in…'; $('#loginErr').textContent='';
  try{
    const out = await call({ action:'login', email:$('#loginEmail').value, password:$('#loginPass').value });
    if(!out.ok) throw new Error(out.error);
    TOKEN = out.data.token; session.set(out.data);
    $('#loginPass').value='';
    await startApp();
  }catch(err){ $('#loginErr').textContent = err.message || 'Sign-in failed'; }
  finally{ btn.disabled=false; btn.textContent='Sign in'; }
}

function signOut(expired){
  if(TOKEN && !expired) call({ action:'logout', token:TOKEN }).catch(()=>{});
  TOKEN=''; session.set(null); S.boot=null; S.dash=null; S.data={};
  closeDrawer(); showLogin(expired && S.hadToken ? 'Your session expired. Please sign in again.' : '');
}

async function startApp(){
  $('#login').hidden=true; $('#app').hidden=false;
  try{
    S.boot = await api('getBootstrap');
    $('#brandName').textContent = S.boot.app.name;
    $('#brandSub').textContent = S.boot.app.company;
    $('#sheetLink').href = S.boot.app.url;
    $('#avatar').title = S.boot.user.email + ' · ' + S.boot.user.role;
    $('#logoutBtn').hidden = !S.boot.requireLogin;
    // Keep the time-based greeting exclusively inside the Dashboard welcome card.
    $('#greetHi').textContent = '';
    renderNav();
    addRefreshButton();
    await go({name:'dashboard'});
    markSynced();
  }catch(e){
    if($('#login').hidden) $('#view').innerHTML = emptyState('Could not load the app. Check API_URL in config.js and the sheet names in Code.gs.','lock');
  }
}

/* ---------- Refresh: reload everything from the Google Sheet ---------- */
const SYNC = { at:0, hiddenAt:0, busy:false };
function addRefreshButton(){
  if($('#syncBtn')||!$('#bellBtn')) return;
  $('#bellBtn').insertAdjacentHTML('beforebegin',`<button class="sync-btn" id="syncBtn" type="button" title="Reload the latest data from the Google Sheet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="sync-txt"><b>Refresh</b><small id="syncTime">from sheet</small></span></button>`);
  $('#syncBtn').onclick=()=>refreshAll(false);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){ SYNC.hiddenAt=Date.now(); return; }
    // Back from another tab (e.g. after editing the sheet): reload quietly if away 20s+ and no form is open.
    if(SYNC.hiddenAt && Date.now()-SYNC.hiddenAt>20000) refreshAll(true);
  });
}
function markSynced(){ SYNC.at=Date.now(); const t=$('#syncTime'); if(t) t.textContent='Updated '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}); }
async function refreshAll(quiet){
  if(SYNC.busy || !S.boot) return;
  if($('#drawer').classList.contains('open')){ if(!quiet) toast('Save or close the open form first, then refresh','pink'); return; }
  const b=$('#syncBtn'); SYNC.busy=true; if(b) b.classList.add('busy');
  try{
    S.data={}; S.dash=null; if(S.rv) S.rv.data=null; RH2.submissions=null;
    S.boot=await api('getBootstrap'); renderNav();
    await go(S.route||{name:'dashboard'});
    markSynced(); if(!quiet) toast('Up to date with the Google Sheet');
  }catch(e){ if(!quiet) toast(e.message||'Could not refresh','pink'); }
  finally{ SYNC.busy=false; if(b) b.classList.remove('busy'); }
}

function bindChrome(){
  if(window.MutationObserver && $('#view')) new MutationObserver(()=>hydrateIcons($('#view'))).observe($('#view'),{childList:true,subtree:true});
  $('#menuBtn').onclick = ()=> $('#sidebar').classList.toggle('open');
  $('#bellBtn').onclick = toggleAlerts;
  $('#scrim').onclick = closeDrawer;
  document.querySelectorAll('.side-foot [data-route]').forEach(b=> b.onclick = ()=> go({name:b.dataset.route}));
  let t; $('#globalSearch').addEventListener('input', e=>{
    clearTimeout(t); t=setTimeout(()=>{
      const q=e.target.value;
      if(S.route.name==='module'){ S.ui.q=q; S.ui.page=0; renderTable(); }
      else if(q.trim().length>1){ go({name:'module', key:'employees', q}); }
    },220);
  });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeDrawer(); $('#alertPop').hidden=true; } });
  document.addEventListener('click', e=>{
    const pop=$('#alertPop'); if(!pop.hidden && !pop.contains(e.target) && !$('#bellBtn').contains(e.target)) pop.hidden=true;
    const cp=$('.colpicker'); if(cp && !cp.contains(e.target) && !e.target.closest('#colBtn')) cp.remove();
  });
}

function renderNav(){
  const mods=S.boot.modules.filter(m=>m.available);
  const core=[['dashboard','Dashboard','dashboard'],['resourceManagement','Resource Management','user'],['clients','Clients','folder'],['revenue','Revenue & Margin','chart'],['submissions','Submissions','doc'],['activities','My Activities','calendar'],['tasks','Tasks & Follow-ups','check'],['ceoReview','CEO Review','dashboard'],['meetings','Meeting Register','calendar'],['intelligence','Client Intelligence','search'],['reminders','Reminders','bell'],['assistant','AI Assistant','chat'],['skills','Skills','sliders'],['spocs','SPOCs','chat'],['monthlyClosures','Monthly Closures','calendar']];
  $('#nav').innerHTML = core.map(([key,label,ic])=>`<button class="nav-item" data-nav="${key}">${ico(ic,'sm')}<span>${label}</span></button>`).join('')+
    `<div class="nav-label">Data management</div>`+
    mods.filter(m=>!['employees','recruitmentClosures','commercialClosures'].includes(m.key)).map(m=>`<button class="nav-item" data-nav="${m.key}">${ico(m.icon,'sm')}<span>${esc(m.title)}</span><span class="count">${m.count}</span></button>`).join('');
  $('#nav').querySelectorAll('[data-nav]').forEach(b=> b.onclick=()=>{
    const k=b.dataset.nav;
    if(['dashboard','clients','revenue','resources','skills','spocs','monthlyClosures'].includes(k)) go({name:k});
    else if(k==='resourceManagement') go({name:'resources'});
    else if(k==='submissions'){ Object.assign(SUBV,{client:'',req:'',stage:'',period:'',q:''}); go({name:k}); }   // sidebar opens Submissions unfiltered (sort and req status are remembered)
    else if(['activities','ceoReview','tasks','meetings','intelligence','reminders','assistant'].includes(k)) go({name:k});
    else go({name:'module',key:k});
  });
}

function setActiveNav(){
  document.querySelectorAll('.nav-item').forEach(b=>{
    const k=b.dataset.nav||b.dataset.route;
    const routeKey = k==='resourceManagement'?'resources':k;
    b.classList.toggle('active', (S.route.name==='module'&&k===S.route.key)||(S.route.name!=='module'&&routeKey===S.route.name));
  });
}

function go(route){
  S.route=route; setActiveNav(); $('#sidebar').classList.remove('open');
  if(route.name!=='module') $('#globalSearch').value='';
  if(route.name==='dashboard') return showDashboard(true);
  if(route.name==='submissions') return showSubmissions();
  if(route.name==='activities') return showActivities();
  if(route.name==='ceoReview') return showCEOReview();
  if(['tasks','meetings','intelligence','reminders'].includes(route.name)) return showHubRegister(route.name);
  if(route.name==='assistant') return showHubAssistant();
  if(['revenue','resources','skills','spocs'].includes(route.name)) return showAnalytics(route.name);
  if(route.name==='monthlyClosures') return showMonthlyClosures();
  if(route.name==='clients') return showClientsHub(route);
  if(route.name==='roster') return showRoster(route.status, route);
  if(route.name==='entity') return showEntity(route.type, route.val);
  if(route.name==='module'){ if(!route.q) delete S.data[route.key]; return showModule(route.key, route.q, route.openRow); }
  if(route.name==='audit') return showAudit();
}
function loading(){ $('#view').innerHTML='<div class="loader"><div class="blob"></div><div class="blob"></div><div class="blob"></div></div>'; }
function emptyState(msg,icn){ return `<div class="empty">${ico(icn||'doc','xl')}<div>${esc(msg)}</div></div>`; }

/* =====================================================================
   DASHBOARD
   ===================================================================== */
async function showDashboard(force){
  $('#pageTitle').textContent='Business Overview';
  if(!S.dash || force){ loading(); S.dash = await api('getDashboard'); }
  const d=S.dash, k=d.kpis||{};
  updateBell();

  const kpi=(key,label,icn,value,foot)=>`
    <button type="button" class="clay kpi kpi-click fade-in" data-dashboard-kpi="${key}" aria-label="View ${label} details">
      <span class="kpi-top"><span class="kpi-label">${label}</span>${ico(icn,'lg')}</span>
      <span class="kpi-value">${value}</span>
      <span class="kpi-foot">${foot}</span>
      <span class="kpi-hint">View details ${ico('arrow-right','xs')}</span>
    </button>`;

  const hour=new Date().getHours();
  const welcome=(hour<12?'Good Morning':hour<17?'Good Afternoon':'Good Evening');
  $('#view').innerHTML = `
    <section class="rh-welcome fade-in"><div class="rh-welcome-kicker">INITIATEFIRST · REVENUE HUB</div><h2>${welcome}, InitiateFirst! ☀️</h2><h3>Welcome to your workspace.</h3><p>Your clients, people and business performance — all in one place.</p></section>
    <div class="kpis">
      ${kpi('clients','Clients','folder',k.clients||0,'Clients with active / NP resources')}
      ${kpi('active','Active resources','user',k.active||0,'Currently active')}
      ${kpi('notice','Notice period','calendar',k.notice||0,'Separate from active headcount')}
      ${kpi('all','Total records','doc',k.totalEver||0,'All employee records')}
    </div>
    <div class="grid">
      <div class="clay card span-6 fade-in">
        <div class="card-h">${ico('dashboard','md')}<div class="grow"><h3>Headcount by BU</h3><div class="sub" id="buChartSubtitle">All clients · Active + notice period</div></div><label class="dash-bu-filter-wrap" title="Filter headcount by client">${ico('filter','xs')}<select id="dashBuClientFilter" class="dash-bu-filter" aria-label="Filter Headcount by BU by client"><option value="">All clients</option>${(d.byClient||[]).map(c=>`<option value="${esc(c.name)}">${esc(c.name)}</option>`).join('')}</select></label></div>
        <div id="dashBuChart">${donut(d.byBU)}</div>
      </div>
      <div class="clay card span-6 fade-in">
        <div class="card-h">${ico('send','md')}<div class="grow"><h3>Recent joiners</h3><div class="sub">Latest client start dates</div></div></div>
        <div class="list">${(d.recent||[]).map(r=>`
          <div class="li" data-open="employees:${r.row}">
            <span class="ini" style="background:${hashColor(r.name)}">${esc(initials(r.name))}</span>
            <div class="grow"><div class="t">${esc(r.name)}</div><div class="s">${ent('client',r.client)} · ${ent('skill',r.skill)}</div></div>
            <span class="chip t-blue">${esc(r.date)}</span></div>`).join('') || emptyState('No recent joiners','user')}
        </div>
      </div>
    </div>`;

  requestAnimationFrame(()=> document.querySelectorAll('[data-h]').forEach(el=>{ el.style.height=el.dataset.h; }));
  requestAnimationFrame(()=> document.querySelectorAll('[data-w]').forEach(el=>{ el.style.width=el.dataset.w; }));
  bindOpeners($('#view'));
  $('#view').querySelectorAll('[data-dashboard-kpi]').forEach(el=>el.addEventListener('click',()=>openDashboardKpi(el.dataset.dashboardKpi)));
  $('#view').querySelectorAll('[data-bu]').forEach(el=>el.addEventListener('click',()=>openEntity('bu',el.dataset.bu)));
  const buFilter=$('#dashBuClientFilter');
  if(buFilter) buFilter.addEventListener('change',()=>updateDashboardBuChart(buFilter.value));
}

async function updateDashboardBuChart(client){
  const chart=$('#dashBuChart'), subtitle=$('#buChartSubtitle');
  if(!chart) return;
  if(!client){ chart.innerHTML=donut((S.dash&&S.dash.byBU)||[]); }
  else {
    chart.innerHTML='<div class="dash-bu-loading">Loading headcount…</div>';
    try{
      const data=await api('getRevenueView',null,null,null,{client:[client],st:['Active','NP']});
      chart.innerHTML=donut(data.byBU||[]);
    }catch(e){ chart.innerHTML=emptyState('Could not load BU headcount for this client','dashboard'); }
  }
  if(subtitle) subtitle.textContent=(client||'All clients')+' · Active + notice period';
  chart.querySelectorAll('[data-bu]').forEach(el=>el.addEventListener('click',()=>go({name:'roster',status:'both',bu:el.dataset.bu,client:client||'all'})));
}

function openDashboardKpi(key){
  if(key==='clients'){ go({name:'clients'}); return; }
  if(key==='all'){ go({name:'module',key:'employees'}); return; }
  go({name:'roster', status:key==='notice'?'np':'active'});
}

async function showAnalytics(section){
  const labels={revenue:'Revenue & Margin',resources:'Resource Management',skills:'Skills',spocs:'SPOCs'};
  $('#pageTitle').textContent=labels[section]||'Revenue';
  $('#view').innerHTML='<div id="rvBox" class="rv"></div>';
  S.rv.page = section==='revenue' ? 'revenue' : 'resources';
  if(section==='revenue'){ if(!['revenue','margin'].includes(S.rv.metric)) S.rv.metric='revenue'; }
  else if(section==='spocs') S.rv.metric='spocs';
  else if(section==='skills') S.rv.metric='skills';
  else S.rv.metric='resources';
  await loadRevenueView();
  if(section==='skills'){
    const d=S.rv.data||{}; const list=(d.facets||[]).find(x=>x.key==='sk');
    const box=$('#rvBox'); if(list) box.insertAdjacentHTML('afterbegin',`<div class="clay card"><h3>Skills in current selection</h3><div class="chip-wrap">${list.values.map(v=>`<button class="chip t-blue" data-skill="${esc(v)}">${esc(v)}</button>`).join('')}</div></div>`);
    box.querySelectorAll('[data-skill]').forEach(b=>b.onclick=()=>{S.rv.sel.sk=[b.dataset.skill];loadRevenueView();});
  }
}

async function showClients(){
  $('#pageTitle').textContent='Clients';
  $('#view').innerHTML='<div id="rvBox" class="rv"></div>';
  await loadRevenueView();
  const d=S.rv.data||{}, box=$('#rvBox');
  box.innerHTML=`<div class="mod-head">${ico('folder','xl')}<div class="grow"><h2>Clients</h2><p>Select a client to explore its BUs, locations and resources · revenue and margin are <b>estimates</b> from All Emp Data, not billed actuals</p></div>${sheetBtn('All Emp Data')}</div><div class="rv-tiles">${(d.tiles||[]).map((t,i)=>`<button class="clay rv-tile" data-client="${esc(t.name)}"><span class="clay-ico md ic-folder">${icon('folder')}</span><b>${esc(t.name)}</b><span class="n">${compact(t.revenue)}</span><span class="sm">${t.headcount} resources · margin ${compact(t.margin)}</span></button>`).join('')}</div>`;
  box.querySelectorAll('[data-client]').forEach(b=>b.onclick=()=>{S.rv.sel.client=[b.dataset.client];rvSave();go({name:'revenue'});});
}

function trendChart(t){
  if(!t || !t.length) return emptyState('No monthly data yet','chart');
  const max=Math.max(...t.map(x=>x.po),1);
  return `<div class="cols">${t.map(x=>`
    <div class="col">
      <div class="tip">${esc(x.label)} · PO ${compact(x.po)} · Margin ${compact(x.margin)} · ${x.heads} people</div>
      <div class="col-bars">
        <div class="bar po" style="height:0" data-h="${(x.po/max*100).toFixed(1)}%"></div>
        <div class="bar mg" style="height:0" data-h="${(Math.max(0,x.margin)/max*100).toFixed(1)}%"></div>
      </div>
      <div class="col-lbl">${esc(x.label)}</div>
    </div>`).join('')}</div>`;
}

function donut(list){
  if(!list || !list.length) return emptyState('No data','dashboard');
  const top=list.slice(0,6), rest=list.slice(6).reduce((a,x)=>a+x.headcount,0);
  if(rest) top.push({name:'Others',headcount:rest});
  const total=top.reduce((a,x)=>a+x.headcount,0); let acc=0;
  const stops=top.map((x,i)=>{ const s=acc/total*360; acc+=x.headcount; return `${PALETTE[i]} ${s}deg ${acc/total*360}deg`; }).join(',');
  return `<div class="donut-wrap">
    <div class="donut" style="background:conic-gradient(${stops})"><div class="donut-c"><div>${total}<small>people</small></div></div></div>
    <div class="dl">${top.map((x,i)=>`<button type="button" class="donut-row" data-bu="${esc(x.name==='Others'?'':x.name)}" ${x.name==='Others'?'disabled':''}><i style="background:${PALETTE[i]}"></i><span>${esc(x.name)}</span><b>${x.headcount}</b></button>`).join('')}</div>
  </div>`;
}

function clientBars(list){
  if(!list || !list.length) return emptyState('No active billing','folder');
  const top=list.slice(0,8), max=Math.max(...top.map(x=>x.revenue),1);
  return `<div class="hbars">${top.map((x,i)=>`
    <div class="hbar"><span class="nm" title="${esc(x.name)}">${esc(x.name)} <span class="chip t-gray">${x.headcount}</span></span>
      <div class="track"><div class="fill" style="background:${PALETTE[i%PALETTE.length]}" data-w="${(x.revenue/max*100).toFixed(1)}%"></div></div>
      <span class="val">${compact(x.revenue)}</span></div>`).join('')}</div>`;
}

function targetBars(list){
  if(!list || !list.length) return emptyState('No targets found','check');
  return `<div class="prog">${list.map((x,i)=>`
    <div class="prog-row">
      <div class="top">${esc(x.client)} <span>₹${x.actual} / ${x.target} Cr · ${x.pct}%</span></div>
      <div class="track"><div class="fill" style="background:${x.pct>=100?C.mint:x.pct>=60?C.blue:C.pink}" data-w="${Math.min(100,x.pct)}%"></div></div>
    </div>`).join('')}</div>`;
}

function alertList(list){
  if(!list.length) return emptyState('All clear — nothing due soon','check');
  return `<div class="list">${list.map(a=>`
    <div class="li" data-open="${a.module}:${a.row}">
      ${ico(a.icon,'md')}
      <div class="grow"><div class="t">${esc(a.title)}</div><div class="s">${esc(a.type)} · ${esc(a.sub)}</div></div>
      ${a.days===null?'<span class="chip t-yellow">Low</span>':`<span class="chip t-${a.days<0?'gray':a.days<=7?'pink':a.tone}">${a.days<0?Math.abs(a.days)+'d ago':a.days===0?'Today':'in '+a.days+'d'}</span>`}
    </div>`).join('')}</div>`;
}

const alertKey=x=>x.module+':'+x.row+':'+x.type;
const alertsLive=()=>{ const gone=new Set(store.get('alertsGone',[])); return (S.dash&&S.dash.alerts||[]).filter(x=>!gone.has(alertKey(x))); };
const alertImportant=x=>x.days===null||x.days<=7;
function updateBell(){
  const n=alertsLive().length, b=$('#bellBadge');
  b.hidden=!n; b.textContent=n>99?'99+':n;
}
function drawAlerts(tab){
  const pop=$('#alertPop'), all=alertsLive(), imp=all.filter(alertImportant), up=all.filter(x=>!alertImportant(x));
  const list=tab==='important'?imp:tab==='upcoming'?up:all;
  pop.innerHTML=`<div class="ap-head"><h4>Alerts</h4><button class="btn btn-coral" id="apClear">Clear all</button></div>
    <div class="ap-tabs">${[['all','All',all.length],['important','Important',imp.length],['upcoming','Upcoming',up.length]].map(t=>`<button data-tab="${t[0]}" class="${tab===t[0]?'on':''}">${t[1]}<span>${t[2]}</span></button>`).join('')}</div>
    <div class="ap-body">${alertList(list)}</div>
    <div class="ap-foot"><button class="btn btn-coral" id="apExit">Exit</button></div>`;
  pop.querySelectorAll('[data-tab]').forEach(b=> b.onclick=e=>{ e.stopPropagation(); drawAlerts(b.dataset.tab); });
  $('#apClear').onclick=e=>{ e.stopPropagation(); store.set('alertsGone',(S.dash.alerts||[]).map(alertKey)); updateBell(); drawAlerts(tab); };
  $('#apExit').onclick=e=>{ e.stopPropagation(); pop.hidden=true; };
  bindOpeners(pop, ()=>pop.hidden=true);
}
async function toggleAlerts(){
  const pop=$('#alertPop');
  if(!pop.hidden){ pop.hidden=true; return; }
  if(!S.dash) S.dash=await api('getDashboard');
  drawAlerts('all'); pop.hidden=false;
}
function bindOpeners(root, after){
  root.querySelectorAll('[data-open]').forEach(el=> el.onclick=()=>{
    const [key,row]=el.dataset.open.split(':'); if(after) after();
    go({name:'module', key, openRow:Number(row)});
  });
}

/* =====================================================================
   MODULE (table) VIEW
   ===================================================================== */
async function showModule(key, q, openRow){
  const meta=S.boot.modules.find(m=>m.key===key);
  $('#pageTitle').textContent=meta?meta.title:key;
  if(!S.data[key]){ loading(); S.data[key]=prep(await api('getModuleData', key)); }
  const m=S.data[key];
  S.ui={ key, q:q||'', page:0, size:25, sort:null, filters:{}, cols: store.get('cols.'+key, m.defaultCols.length?m.defaultCols:m.columns.slice(0,9).map(c=>c.i)) };
  if(q) $('#globalSearch').value=q;

  $('#view').innerHTML = `
    <div class="mod-head fade-in">
      ${ico(m.icon,'xl')}
      <div class="grow"><h2>${esc(m.title)}</h2><p>${esc(m.desc||'')} · sheet “${esc(m.sheet)}”</p></div>
      ${sheetBtn(m.sheet)}
      <button class="btn btn-ghost" id="refreshBtn">${ico('cloud','xs')} Refresh</button>
      ${canEdit()?'<button class="btn btn-mint" id="addBtn">＋ New record</button>':'<span class="chip t-lavender">View only</span>'}
    </div>
    <div class="toolbar fade-in">
      <label class="search-pill">${ico('search','xs')}<input id="modSearch" placeholder="Search ${esc(m.title.toLowerCase())}…" value="${esc(S.ui.q)}"></label>
      ${m.filterCols.map(i=>{ const c=m.columns[i]; const opts=[...new Set(m.rows.map(r=>r.d[i]).filter(Boolean))].sort();
        return `<select class="select" data-filter="${i}"><option value="">${esc(c.name)}: All</option>${opts.map(o=>`<option>${esc(o)}</option>`).join('')}</select>`; }).join('')}
      <span style="flex:1"></span>
      <div style="position:relative"><button class="btn btn-ghost" id="colBtn">${ico('sliders','xs')} Columns</button></div>
      <button class="btn btn-ghost" id="csvBtn">${ico('doc','xs')} Export</button>
    </div>
    <div class="clay table-card fade-in"><div class="table-scroll" id="tableScroll"></div><div class="pager" id="pager"></div></div>`;

  $('#modSearch').oninput=e=>{ S.ui.q=e.target.value; S.ui.page=0; renderTable(); };
  document.querySelectorAll('[data-filter]').forEach(s=> s.onchange=()=>{ S.ui.filters[s.dataset.filter]=s.value; S.ui.page=0; renderTable(); });
  if($('#addBtn')) $('#addBtn').onclick=()=>openRecord(key,null);
  $('#refreshBtn').onclick=async()=>{ delete S.data[key]; await showModule(key, S.ui.q); toast('Refreshed from sheet'); };
  $('#colBtn').onclick=e=>{ e.stopPropagation(); colPicker(); };
  $('#csvBtn').onclick=exportCSV;
  renderTable();
  if(openRow){ openRecord(key, openRow); }
}


/* =====================================================================
   REVENUE HUB 2.0 — SUBMISSIONS, MY ACTIVITIES & CEO REVIEW
   ===================================================================== */
const RH2 = { activities:[], submissions:null, activityPeriod:'all', activityQuery:'' };
function dateISO(d){ const x=d||new Date(); return new Date(x.getTime()-x.getTimezoneOffset()*60000).toISOString().slice(0,10); }
function openSubmission(rec, headers, sheet, stage){
  if(!rec) return;
  const v=i=>rec.values[i]||'';
  const name=v(headers.findIndex(h=>/candidate name/i.test(h)))||'Submission';
  const client=v(headers.findIndex(h=>/^client$/i.test(h)));
  $('#drawer').innerHTML=`
    <div class="dr-head"><span class="ini" style="width:44px;height:44px;border-radius:14px;font-size:14px;background:${hashColor(name)}">${esc(initials(name))}</span>
      <div style="min-width:0"><h3>${esc(name)}</h3><p>${esc(client)} · row ${rec.row} in “${esc(sheet)}”</p>${stage?`<span class="stc stg-blue" style="margin-top:6px">Stage: ${esc(stage)}</span>`:''}</div>
      <button class="close-x" id="drClose" aria-label="Close">×</button></div>
    <div class="dr-body"><div class="detail-grid">${headers.map((h,i)=>h?`<div class="detail-f"><span>${esc(h)}</span><b>${esc(v(i))||'—'}</b></div>`:'').join('')}</div></div>
    <div class="dr-foot"><a class="btn btn-ghost btn-sheet" target="_blank" rel="noopener" href="${esc(rowHref(sheet, rec.row))}">${ico('cloud','xs')} Open this row in Sheet</a><span style="flex:1"></span><button class="btn btn-ghost" id="drDone">Close</button></div>`;
  $('#drClose').onclick=closeDrawer; $('#drDone').onclick=closeDrawer;
  $('#scrim').hidden=false; requestAnimationFrame(()=>$('#drawer').classList.add('open'));
}

function showSubmissions(){
  $('#pageTitle').textContent='Submissions';
  loading();
  return api('getSubmissions').then(data=>{
    RH2.submissions=data;
    if(!data.available){
      $('#view').innerHTML=`<div class="mod-head"><div class="grow"><h2>Submissions</h2><p>Historical candidate submissions and interview feedback</p></div><span class="chip t-yellow">Data tab not found</span></div><div class="clay card"><h3>Google Sheet setup required</h3><p>The backend could not find <b>${esc(data.sheet)}</b>. Add the historical master data tab to the Google Spreadsheet connected to Revenue Hub, then refresh this page.</p></div>`;
      return;
    }
    renderSubmissions();
  }).catch(e=>{$('#view').innerHTML=emptyState(e.message||'Unable to load submissions','doc');});
}
/* =====================================================================
   SUBMISSIONS — status by client & requirement, sortable by date
   Stage rules map the free-text "C- Status" column into clear stages.
   To change a mapping, edit SUB_STAGES (first matching rule wins).
   ===================================================================== */
const SUB_STAGES = [
  { key:'none',     label:'Not updated',          tone:'gray',     test:s=>!s },
  { key:'process',  label:'Interview in process', tone:'blue',     test:s=>/resch|\bresh\b/.test(s) },
  { key:'dropped',  label:'Dropped / No show',    tone:'gray',     test:s=>/drop|no show|not available|not interested|no response|other offer|got offer|dropout|cancel|duplicate/.test(s) },
  { key:'onboarded',label:'Onboarded',            tone:'mint',     test:s=>/^onb|onboard/.test(s) },
  { key:'selected', label:'Selected',             tone:'mint',     test:s=>/select/.test(s) },
  { key:'fbp',      label:'Feedback pending',     tone:'yellow',   test:s=>/fbp|fb pending|feedback pending/.test(s) },
  { key:'rejected', label:'Rejected',             tone:'pink',     test:s=>/\brej|reject|poor|too less|need only/.test(s) },
  { key:'hold',     label:'On hold / Closed',     tone:'lavender', test:s=>/hold|closed|position/.test(s) },
  { key:'process',  label:'Interview in process', tone:'blue',     test:s=>/sch|shortlist|waiting|done/.test(s) },
  { key:'other',    label:'Other',                tone:'gray',     test:()=>true }
];
const SUB_STAGE_ORDER = ['fbp','process','selected','onboarded','rejected','dropped','hold','none','other'];
const SUB_STAGE_INFO = {}; SUB_STAGES.forEach(r=>{ if(!SUB_STAGE_INFO[r.key]) SUB_STAGE_INFO[r.key]={label:r.label,tone:r.tone}; });
function subStage(raw){ const s=String(raw||'').trim().toLowerCase(); return SUB_STAGES.find(r=>r.test(s)).key; }
function reqState(raw){
  const s=String(raw||'').trim().toLowerCase();
  if(!s) return 'Not set';
  if(/^active$/.test(s)) return 'Active';
  if(/hold/.test(s)) return 'On hold';
  if(/^onb|onboard/.test(s)) return 'Onboarded';
  if(/complete/.test(s)) return 'Completed';
  if(/inactive/.test(s)) return 'Inactive';
  if(/closed/.test(s)) return 'Closed';
  return String(raw).trim();
}
const REQ_TONE = { 'Active':'mint','On hold':'yellow','Onboarded':'blue','Completed':'lavender','Closed':'gray','Inactive':'gray','Not set':'gray' };
const MON3 = {jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
function subDate(v){
  const t=String(v||'').trim(); if(!t) return 0;
  let m=/^(\d{1,2})[-\s/]([A-Za-z]{3})[A-Za-z]*[-\s/](\d{2,4})$/.exec(t);
  if(m&&MON3[m[2].toLowerCase()]!==undefined){ let y=+m[3]; if(y<100) y+=2000; return new Date(y,MON3[m[2].toLowerCase()],+m[1]).getTime(); }
  m=/^(\d{4})-(\d{2})-(\d{2})/.exec(t); if(m) return new Date(+m[1],+m[2]-1,+m[3]).getTime();
  m=/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/.exec(t); if(m){ let y=+m[3]; if(y<100) y+=2000; return new Date(y,+m[2]-1,+m[1]).getTime(); }
  const p=Date.parse(t); return isNaN(p)?0:p;
}
const SUBV = { view:store.get('subs.view','list'), sort:store.get('subs.sort','new'), client:'', req:'', reqStatus:store.get('subs.reqStatus',''), stage:'', period:'', q:'' };

function renderSubmissions(){
  const d=RH2.submissions||{headers:[],rows:[]}, H=d.headers||[], raw=d.rows||[];
  const ix=re=>H.findIndex(h=>re.test(String(h).trim()));
  const I={ client:ix(/^client$/i), req:ix(/^requirement$/i), cand:ix(/candidate name/i), date:ix(/date of sub/i), status:ix(/^c-?\s*status$/i),
            rstat:ix(/^req status$/i), spoc:ix(/^spoc$/i), open:ix(/^req open$/i), loc:ix(/^location$/i), l1:ix(/^l1$/i), l2:ix(/^l2$/i), l3:ix(/^l3$/i), scr:ix(/^screening$/i) };
  const val=(r,k)=>I[k]>=0?String(r.values[I[k]]||'').trim():'';
  const rows=raw.map(r=>({ r, client:val(r,'client')||'Unassigned', req:val(r,'req')||'(no requirement)', cand:val(r,'cand'), date:val(r,'date'), t:subDate(val(r,'date')),
    status:val(r,'status'), stage:subStage(val(r,'status')), rstat:reqState(val(r,'rstat')), spoc:val(r,'spoc'), open:val(r,'open'), text:r.values.join(' ').toLowerCase() }));

  // requirements: client|requirement, status from the most recent submission
  const reqs={};
  rows.forEach(x=>{ const k=x.client+'|'+x.req; const g=reqs[k]=reqs[k]||{key:k,client:x.client,req:x.req,rows:[],last:0,first:Infinity,rstat:'Not set',open:'',spoc:''};
    g.rows.push(x); if(x.t>=g.last){ g.last=x.t; g.rstat=x.rstat; g.spoc=x.spoc||g.spoc; g.open=x.open||g.open; } if(x.t&&x.t<g.first) g.first=x.t; });
  const clients=[...new Set(rows.map(x=>x.client))].sort((a,b)=>rows.filter(x=>x.client===b).length-rows.filter(x=>x.client===a).length);
  if(SUBV.client && !clients.includes(SUBV.client)) SUBV.client='';
  const reqList=Object.values(reqs).filter(g=>!SUBV.client||g.client===SUBV.client).sort((a,b)=>b.last-a.last);
  if(SUBV.req && !reqs[SUBV.req]) SUBV.req='';
  const now=Date.now(), DAY=864e5;
  const periodOk=x=>!SUBV.period||(SUBV.period==='year'?new Date(x.t).getFullYear()===new Date().getFullYear():x.t>=now-Number(SUBV.period)*DAY);
  // scope = everything the filters select except the stage card
  const scope=rows.filter(x=>(!SUBV.client||x.client===SUBV.client)&&(!SUBV.req||x.client+'|'+x.req===SUBV.req)&&(!SUBV.reqStatus||reqs[x.client+'|'+x.req].rstat===SUBV.reqStatus)&&periodOk(x)&&(!SUBV.q||x.text.includes(SUBV.q.toLowerCase())));
  const list=scope.filter(x=>!SUBV.stage||x.stage===SUBV.stage).sort((a,b)=>SUBV.sort==='old'?(a.t-b.t):(b.t-a.t));
  const count=(arr,k)=>arr.filter(x=>x.stage===k).length;
  const fmtD=t=>t?new Date(t).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}):'—';
  const stageChip=x=>`<span class="stc stg-${SUB_STAGE_INFO[x.stage].tone}">${esc(SUB_STAGE_INFO[x.stage].label)}</span>`;
  const reqChip=st=>`<span class="stc stg-${REQ_TONE[st]||'gray'}">${esc(st)}</span>`;
  const rStatuses=[...new Set(Object.values(reqs).map(g=>g.rstat))].sort((a,b)=>(a==='Active'?-1:b==='Active'?1:a.localeCompare(b)));
  const selReq=SUBV.req?reqs[SUBV.req]:null;
  const scopeReqs=[...new Set(scope.map(x=>x.client+'|'+x.req))];
  const activeReqs=scopeReqs.filter(k=>reqs[k].rstat==='Active').length;

  // ---- context line (client / requirement summary) ----
  const ctx = selReq
    ? `<div class="sub-ctx clay fade-in"><div><span class="sub-ctx-k">Requirement</span><b>${esc(selReq.req)}</b> · ${esc(selReq.client)} ${reqChip(selReq.rstat)}</div>
        <div class="sub-ctx-meta"><span>Opened <b>${esc(selReq.open||'—')}</b></span><span>Last submission <b>${fmtD(selReq.last)}</b></span><span>SPOC <b>${esc(selReq.spoc||'—')}</b></span><span><b>${selReq.rows.length}</b> profiles submitted</span></div></div>`
    : SUBV.client
    ? `<div class="sub-ctx clay fade-in"><div><span class="sub-ctx-k">Client</span><b>${esc(SUBV.client)}</b></div>
        <div class="sub-ctx-meta"><span><b>${scopeReqs.length}</b> requirement${scopeReqs.length===1?'':'s'}</span><span><b>${activeReqs}</b> active</span><span><b>${scope.length}</b> submissions</span><span>Latest <b>${fmtD(Math.max(0,...scope.map(x=>x.t)))}</b></span></div></div>`
    : '';

  const stageCards=['all'].concat(SUB_STAGE_ORDER).filter(k=>k==='all'||count(scope,k)||['fbp','process','selected','onboarded','rejected'].includes(k)).map(k=>{
    const n=k==='all'?scope.length:count(scope,k), info=k==='all'?{label:'All submissions',tone:'blue'}:SUB_STAGE_INFO[k];
    const on=(k==='all'&&!SUBV.stage)||SUBV.stage===k;
    return `<button type="button" class="stg-card stg-${info.tone}${on?' sel':''}" data-sub-stage="${k}"><span class="stg-label">${esc(info.label)}</span><span class="stg-value">${n}</span>${k!=='all'&&scope.length?`<span class="stg-pct">${Math.round(n/scope.length*100)}%</span>`:''}</button>`;
  }).join('');

  // ---- requirement summary table ----
  const reqRows=scopeReqs.map(k=>{ const g=reqs[k], sc=scope.filter(x=>x.client+'|'+x.req===k); return {g,sc,last:Math.max(0,...sc.map(x=>x.t))}; })
    .sort((a,b)=>SUBV.sort==='old'?a.last-b.last:b.last-a.last);
  const reqTable=reqRows.length?`<table class="roster-table sub-req"><thead><tr><th>Requirement</th><th>Client</th><th>Req status</th><th>Last submission</th><th class="num">Profiles</th><th class="num">FBP</th><th class="num">In process</th><th class="num">Selected</th><th class="num">Onboarded</th><th class="num">Rejected</th><th class="num">Dropped</th></tr></thead><tbody>${
    reqRows.map(({g,sc,last})=>`<tr class="click-row" tabindex="0" data-sub-req="${esc(g.key)}" title="Show the profiles for ${esc(g.req)}"><td><b>${esc(g.req)}</b><div class="sub">${entAny('spoc',g.spoc||'')}</div></td><td>${ent('client',g.client)}</td><td>${reqChip(g.rstat)}</td><td>${fmtD(last)}</td><td class="num"><b>${sc.length}</b></td>${['fbp','process','selected','onboarded','rejected','dropped'].map(k=>{const n=count(sc,k);return `<td class="num">${n?`<span class="num-pill stg-${SUB_STAGE_INFO[k].tone}">${n}</span>`:'<span class="sub">–</span>'}</td>`;}).join('')}</tr>`).join('')}</tbody></table>`:emptyState('No requirements match these filters','search');

  // ---- submissions list ----
  const listTable=list.length?`<table class="roster-table"><thead><tr><th>Date of sub</th><th>Candidate</th><th>Client</th><th>Requirement</th><th>Stage</th><th>Latest status (sheet)</th><th>Req status</th></tr></thead><tbody>${
    list.slice(0,500).map(x=>`<tr class="click-row" tabindex="0" data-sub-row="${x.r.row}" title="Open ${esc(x.cand)}"><td>${fmtD(x.t)}</td><td><b>${esc(x.cand||'—')}</b></td><td>${ent('client',x.client)}</td><td>${esc(x.req)}</td><td>${stageChip(x)}</td><td>${esc(x.status||'—')}</td><td>${reqChip(reqs[x.client+'|'+x.req].rstat)}</td></tr>`).join('')}</tbody></table>${list.length>500?`<div class="sub" style="padding:12px">Showing the first 500 of ${list.length}. Narrow the filters to see the rest.</div>`:''}`:emptyState('No submissions match these filters','search');

  const sel=(id,label,opts)=>`<label class="sub-f${id==='subReq'?' sub-f-wide':''}"><span>${label}</span><select class="select" id="${id}">${opts}</select></label>`;
  $('#view').innerHTML=`
    <div class="mod-head fade-in"><span class="clay-ico xl tone-blue" data-icon="doc"></span><div class="grow"><h2>Submissions & Feedback Tracker</h2><p>${rows.length} profiles · ${Object.keys(reqs).length} requirements · source: ${esc(d.sheet||'Submissions - Master Data')}</p></div>${sheetBtn(d.sheet||'Submissions - Master Data')}<button class="btn btn-ghost" id="subExport">↓ Export</button></div>
    <div class="sub-filters clay fade-in">
      ${sel('subClient','Client',`<option value="">All clients</option>${clients.map(c=>`<option value="${esc(c)}" ${c===SUBV.client?'selected':''}>${esc(c)} (${rows.filter(x=>x.client===c).length})</option>`).join('')}`)}
      ${sel('subReq','Requirement',`<option value="">All requirements (${reqList.length})</option>${reqList.filter(g=>!SUBV.reqStatus||g.rstat===SUBV.reqStatus||g.key===SUBV.req).map(g=>`<option value="${esc(g.key)}" ${g.key===SUBV.req?'selected':''}>${esc(g.req)}${SUBV.client?'':' · '+esc(g.client)} — ${esc(g.rstat)} (${g.rows.length})</option>`).join('')}`)}
      ${sel('subReqStatus','Req status',`<option value="">Any status</option>${rStatuses.map(st=>`<option ${st===SUBV.reqStatus?'selected':''}>${esc(st)}</option>`).join('')}`)}
      ${sel('subPeriod','Submitted',`${[['','Any time'],['7','Last 7 days'],['30','Last 30 days'],['90','Last 90 days'],['year','This year']].map(([v,l])=>`<option value="${v}" ${v===SUBV.period?'selected':''}>${l}</option>`).join('')}`)}
      ${sel('subSort','Sort by date',`<option value="new" ${SUBV.sort==='new'?'selected':''}>Latest first</option><option value="old" ${SUBV.sort==='old'?'selected':''}>Oldest first</option>`)}
      <label class="search-pill sub-search">${ico('search','xs')}<input id="subSearch" placeholder="Candidate, SPOC, status…" value="${esc(SUBV.q)}"></label>
      ${(SUBV.client||SUBV.req||SUBV.reqStatus||SUBV.period||SUBV.stage||SUBV.q)?'<button class="btn btn-ghost btn-xs" id="subClear">Clear filters</button>':''}
    </div>
    ${ctx}
    <div class="stg-strip fade-in">${stageCards}</div>
    <div class="toolbar fade-in"><div class="segmented"><button data-sub-view="list" class="${SUBV.view==='list'?'active':''}">Submissions (${list.length})</button><button data-sub-view="reqs" class="${SUBV.view==='reqs'?'active':''}">By requirement (${scopeReqs.length})</button></div>
      <span class="sub">${SUBV.sort==='old'?'Oldest first':'Latest first'}${SUBV.stage?' · showing '+esc(SUB_STAGE_INFO[SUBV.stage].label):''}</span></div>
    <div class="clay table-card fade-in"><div class="table-scroll">${SUBV.view==='reqs'?reqTable:listTable}</div></div>
    <details class="sub-legend"><summary>How statuses are grouped into stages</summary><div>${SUB_STAGE_ORDER.map(k=>{ const vals=[...new Set(rows.filter(x=>x.stage===k).map(x=>x.status||'(blank)'))]; return vals.length?`<p><span class="stc stg-${SUB_STAGE_INFO[k].tone}">${esc(SUB_STAGE_INFO[k].label)}</span> ${esc(vals.join(' · '))}</p>`:''; }).join('')}</div></details>`;

  const set=(k,v)=>{ SUBV[k]=v; if(['view','sort','reqStatus'].includes(k)) store.set('subs.'+k,v); renderSubmissions(); };
  $('#subClient').onchange=e=>{ SUBV.req=''; set('client',e.target.value); };
  $('#subReq').onchange=e=>{ const k=e.target.value; if(k){ SUBV.client=reqs[k].client; } set('req',k); };
  $('#subReqStatus').onchange=e=>{ SUBV.req=''; set('reqStatus',e.target.value); };
  $('#subPeriod').onchange=e=>set('period',e.target.value);
  $('#subSort').onchange=e=>set('sort',e.target.value);
  $('#subSearch').oninput=e=>{ SUBV.q=e.target.value; renderSubmissions(); const el=$('#subSearch'); el.focus(); el.setSelectionRange(el.value.length,el.value.length); };
  if($('#subClear')) $('#subClear').onclick=()=>{ Object.assign(SUBV,{client:'',req:'',reqStatus:'',period:'',stage:'',q:''}); store.set('subs.reqStatus',''); renderSubmissions(); };
  $('#view').querySelectorAll('[data-sub-stage]').forEach(b=>b.onclick=()=>{ const k=b.dataset.subStage; SUBV.stage=(k==='all'||SUBV.stage===k)?'':k; if(SUBV.stage) SUBV.view='list'; renderSubmissions(); });
  $('#view').querySelectorAll('[data-sub-view]').forEach(b=>b.onclick=()=>set('view',b.dataset.subView));
  $('#view').querySelectorAll('[data-sub-req]').forEach(tr=>{ const go2=()=>{ const g=reqs[tr.dataset.subReq]; SUBV.client=g.client; SUBV.req=g.key; SUBV.view='list'; store.set('subs.view','list'); renderSubmissions(); }; tr.onclick=go2; tr.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); go2(); } }; });
  $('#view').querySelectorAll('[data-sub-row]').forEach(tr=>{ const open=()=>{ const x=rows.find(y=>String(y.r.row)===tr.dataset.subRow); openSubmission(x.r, H, d.sheet, SUB_STAGE_INFO[x.stage].label); }; tr.onclick=open; tr.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); open(); } }; });
  $('#subExport').onclick=()=>{
    const tag=(SUBV.client?SUBV.client.replace(/[^\w]+/g,'_')+'-':'')+(SUBV.view==='reqs'?'by-requirement':'submissions');
    if(SUBV.view==='reqs') downloadCSV(['Requirement','Client','Req status','SPOC','Last submission','Profiles','Feedback pending','In process','Selected','Onboarded','Rejected','Dropped / No show','On hold / Closed','Not updated'],
      reqRows.map(({g,sc,last})=>[g.req,g.client,g.rstat,g.spoc,fmtD(last),sc.length].concat(['fbp','process','selected','onboarded','rejected','dropped','hold','none'].map(k=>count(sc,k)))), `Revenue-Hub-${tag}.csv`);
    else downloadCSV(['Stage'].concat(H), list.map(x=>[SUB_STAGE_INFO[x.stage].label].concat(x.r.values)), `Revenue-Hub-${tag}.csv`);
  };
}
function downloadCSV(headers, rows, filename){
  const q=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
  const csv=[headers.map(q).join(','),...rows.map(r=>r.map(q).join(','))].join('\r\n');
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})); a.download=filename; a.click(); URL.revokeObjectURL(a.href);
}
async function showActivities(){
  $('#pageTitle').textContent='My Activities';
  loading();
  try{ const d=await api('getActivities'); RH2.activities=d.rows||[]; renderActivities(); }
  catch(e){ $('#view').innerHTML=emptyState(e.message||'Unable to load activities','calendar'); }
}
function renderActivities(){
  const rows=RH2.activities||[], today=dateISO(new Date());
  const period=RH2.activityPeriod, q=RH2.activityQuery.toLowerCase();
  const filtered=rows.filter(r=>{
    const dt=String(r['Activity Date']||'');
    const d=new Date(dt), now=new Date(); const start=new Date(now); start.setHours(0,0,0,0);
    if(period==='today' && dt!==today) return false;
    if(period==='overdue' && !(r['Follow-up Date']&&r['Follow-up Date']<today&&!/complete|cancel/i.test(r.Status||''))) return false;
    if(period==='week'){ const day=(now.getDay()+6)%7; start.setDate(now.getDate()-day); const weekStart=dateISO(start); if(dt<weekStart) return false; }
    if(period==='month' && !(d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear())) return false;
    return !q||Object.values(r).join(' ').toLowerCase().includes(q);
  });
  const countToday=rows.filter(r=>r['Activity Date']===today).length;
  const overdue=rows.filter(r=>r['Follow-up Date']&&r['Follow-up Date']<today&&!/complete|cancel/i.test(r.Status||'')).length;
  $('#view').innerHTML=`
    <div class="mod-head fade-in"><span class="clay-ico xl tone-mint" data-icon="calendar"></span><div class="grow"><h2>My Activities</h2><p>Your day-to-day work journal, commitments and follow-ups · saved to the “My Activities” tab</p></div>${sheetBtn('My Activities')}<button class="btn btn-mint" id="newActivity">＋ Log activity</button></div>
    <div class="kpis"><div class="clay kpi kpi-click${period==='today'?' sel':''}" role="button" tabindex="0" data-act-period="today"><span class="kpi-label">Activities today</span><span class="kpi-value">${countToday}</span><span class="kpi-foot">Recorded work entries</span></div><div class="clay kpi kpi-click${period==='all'?' sel':''}" role="button" tabindex="0" data-act-period="all"><span class="kpi-label">Total history</span><span class="kpi-value">${rows.length}</span><span class="kpi-foot">All recorded activities</span></div><div class="clay kpi kpi-click${period==='overdue'?' sel':''}" role="button" tabindex="0" data-act-period="overdue"><span class="kpi-label">Overdue follow-ups</span><span class="kpi-value">${overdue}</span><span class="kpi-foot">Based on follow-up dates</span></div></div>
    <div class="toolbar"><div class="segmented"><button data-period="today" class="${period==='today'?'active':''}">Today</button><button data-period="week" class="${period==='week'?'active':''}">This week</button><button data-period="month" class="${period==='month'?'active':''}">This month</button><button data-period="all" class="${period==='all'?'active':''}">All history</button></div><label class="search-pill">⌕ <input id="activitySearch" placeholder="Search your activities…" value="${esc(RH2.activityQuery)}"></label></div>
    <div class="clay table-card"><div class="table-scroll"><table><thead><tr><th>Date</th><th>Client</th><th>Category</th><th>Activity</th><th>Outcome</th><th>Next action</th><th>Follow-up</th><th>Status</th><th></th></tr></thead><tbody>${filtered.map(r=>`<tr class="click-row" tabindex="0" data-activity-row="${esc(r['Activity ID'])}" title="Open this activity"><td>${esc(r['Activity Date'])}</td><td>${ent('client',r.Client)}</td><td>${esc(r.Category)}</td><td><b>${esc(r['Activity Title'])}</b><div class="sub">${esc(r.Description)}</div></td><td>${esc(r.Outcome)}</td><td>${esc(r['Next Action'])}</td><td>${esc(r['Follow-up Date'])}</td><td>${esc(r.Status)}</td><td><button class="btn btn-ghost btn-xs" data-edit-activity="${esc(r['Activity ID'])}">Edit</button></td></tr>`).join('')||`<tr><td colspan="9" class="sub" style="padding:28px;text-align:center">No activities found for this period. Log your first activity.</td></tr>`}</tbody></table></div></div>`;
  $('#newActivity').onclick=()=>openActivityForm();
  $('#activitySearch').oninput=e=>{RH2.activityQuery=e.target.value;renderActivities();const el=$('#activitySearch');el.focus();el.setSelectionRange(el.value.length,el.value.length);};
  document.querySelectorAll('[data-period]').forEach(b=>b.onclick=()=>{RH2.activityPeriod=b.dataset.period;renderActivities();});
  document.querySelectorAll('[data-edit-activity]').forEach(b=>b.onclick=e=>{e.stopPropagation();openActivityForm(rows.find(r=>r['Activity ID']===b.dataset.editActivity));});
  document.querySelectorAll('[data-activity-row]').forEach(tr=>{const open=()=>openActivityForm(rows.find(r=>r['Activity ID']===tr.dataset.activityRow));tr.onclick=open;tr.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();open();}};});
  document.querySelectorAll('[data-act-period]').forEach(k=>{const set=()=>{RH2.activityPeriod=k.dataset.actPeriod;renderActivities();};k.onclick=set;k.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();set();}};});
}
function openActivityForm(record){
  const r=record||{}, scrim=$('#scrim'), drawer=$('#drawer');
  scrim.hidden=false; drawer.classList.add('open'); drawer.setAttribute('aria-hidden','false');
  drawer.innerHTML=`<div class="drawer-head"><div><h2>${record?'Edit activity':'Log an activity'}</h2><p>Record what you worked on and any next action.</p></div><button class="icon-btn" id="closeActivity">✕</button></div>
  <form id="activityForm" class="drawer-form">
    <label>Activity date<input name="date" type="date" required value="${esc(r['Activity Date']||dateISO(new Date()))}"></label>
    <label>Client<input name="client" placeholder="e.g. Broadcom" value="${esc(r.Client||'')}"></label>
    <label>Category<select name="category"><option>Client Follow-up</option><option>Resource Management</option><option>Recruitment</option><option>Commercial</option><option>Delivery</option><option>PMO</option><option>Internal</option><option>Other</option></select></label>
    <label>Activity title<input name="title" required placeholder="What did you do?" value="${esc(r['Activity Title']||'')}"></label>
    <label>Description<textarea name="description" rows="3" placeholder="Discussion details…">${esc(r.Description||'')}</textarea></label>
    <label>Outcome<textarea name="outcome" rows="2" placeholder="What was the result?">${esc(r.Outcome||'')}</textarea></label>
    <label>Next action<input name="nextAction" placeholder="What needs to happen next?" value="${esc(r['Next Action']||'')}"></label>
    <label>Follow-up date<input name="followUpDate" type="date" value="${esc(r['Follow-up Date']||'')}"></label>
    <label>Status<select name="status">${['Recorded','Open','In Progress','Completed','Cancelled'].map(o=>`<option ${(r.Status||'Recorded')===o?'selected':''}>${o}</option>`).join('')}</select></label>
    <label>Priority<select name="priority">${['Low','Medium','High','Urgent'].map(o=>`<option ${(r.Priority||'Medium')===o?'selected':''}>${o}</option>`).join('')}</select></label>
    <div class="form-actions"><button class="btn btn-ghost" type="button" id="cancelActivity">Cancel</button><button class="btn btn-mint" type="submit">Save activity</button></div>
  </form>`;
  const close=()=>{drawer.classList.remove('open');scrim.hidden=true;drawer.setAttribute('aria-hidden','true');};
  $('#closeActivity').onclick=close; $('#cancelActivity').onclick=close; scrim.onclick=close;
  const sel=$('[name="category"]'); sel.value=r.Category||'Other';
  $('#activityForm').onsubmit=async e=>{
    e.preventDefault(); const f=new FormData(e.target), payload={id:r['Activity ID']||'',date:f.get('date'),time:r['Activity Time']||new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),client:f.get('client'),category:f.get('category'),title:f.get('title'),description:f.get('description'),outcome:f.get('outcome'),nextAction:f.get('nextAction'),followUpDate:f.get('followUpDate'),status:f.get('status')||'Recorded',priority:f.get('priority')||'Medium',createdAt:r['Created At']||new Date().toISOString()};
    try{await api('saveActivity',payload);close();toast('Activity saved');await showActivities();}
    catch(err){toast(err.message||'Could not save activity','pink');}
  };
}
async function showCEOReview(){
  $('#pageTitle').textContent='CEO Review';
  loading();
  try{
    const [emp,sub]=await Promise.all([api('getModuleData','employees'),api('getSubmissions')]);
    const rows=emp.rows||[], cols=emp.columns||[];
    const ix=name=>cols.findIndex(c=>String(c.name||'').toLowerCase()===name.toLowerCase());
    const val=(r,n)=>{const i=ix(n);return i<0?'':r.d[i];};
    const active=rows.filter(r=>/^(active|np)$/i.test(String(val(r,'Status')).trim()));   // exact match: "Inactive" is not counted
    const clients=[...new Set(active.map(r=>val(r,'Client')).filter(Boolean))];
    $('#view').innerHTML=`
      <div class="mod-head"><span class="clay-ico xl tone-lavender" data-icon="dashboard"></span><div class="grow"><h2>CEO Review & Management Meeting</h2><p>Weekly operating review and monthly P&L / OKR agenda</p></div><button class="btn btn-ghost" id="ceoRefresh">↻ Refresh</button></div>
      <div class="grid">
       <div class="clay card span-6"><div class="card-h"><h3>Weekly Review</h3><span class="chip t-blue">50 minutes</span></div>
        <div class="review-item"><b>Resource – 10 mins</b><p>Deployed resources: performance & attrition; onboarding and extensions in next 30–60 days; offboarding; agreed rate changes and pass-through costs.</p><button class="btn btn-ghost btn-xs" data-goto="resources">Open Resource Management</button></div>
        <div class="review-item"><b>Win & Loss – 15 mins</b><p>Requirements analysis: past, current and upcoming.</p><button class="btn btn-ghost btn-xs" data-goto="submissions">Open Submissions</button></div>
        <div class="review-item"><b>Account Mining & Growth – 15 mins</b><p>Client organisation mapping by BU and headcount; POD / solution opportunities; pipeline leads; CEO reference notes.</p><button class="btn btn-ghost btn-xs" data-goto="clients">Open Clients</button></div>
        <div class="review-item"><b>P&L – 10 mins</b><p>Net contribution per client; resources billed vs target margin; bench cost.</p><button class="btn btn-ghost btn-xs" data-goto="revenue">Open Revenue & Margin</button></div>
       </div>
       <div class="clay card span-6"><div class="card-h"><h3>Monthly Review – First Monday</h3></div><div class="review-item"><b>P&L Review</b><p>Net contribution by client, BU and location; attrition; bench cost; below-target margins; lowest-margin resources; revenue trends.</p></div><div class="review-item"><b>OKR Review</b><p>Assigned targets vs achievements.</p></div><div class="sub">Current data snapshot</div><div class="mini-kpis"><button type="button" class="mini-kpi-btn" data-ceo="people"><b>${active.length}</b><span>Active + NP resources</span></button><button type="button" class="mini-kpi-btn" data-ceo="clients"><b>${clients.length}</b><span>Clients represented</span></button><button type="button" class="mini-kpi-btn" data-ceo="submissions"><b>${sub.total||0}</b><span>Submission records</span></button></div><p class="sub">P&L and billed-vs-target figures must be connected to verified billing / cost sources before being reported as actuals.</p></div>
      </div>
      <div class="clay card"><div class="card-h"><h3>Meeting notes & commitments</h3><span class="chip t-lavender">Initial release</span></div><p>Use the Meeting Register to capture discussion notes, decisions, action items and next review dates. Track assigned follow-ups in Tasks & Follow-ups.</p><button class="btn btn-mint" id="openActivities">＋ Record meeting action</button><button class="btn btn-ghost" id="openMeetings">Open Meeting Register</button></div>`;
    $('#ceoRefresh').onclick=showCEOReview; $('#openActivities').onclick=()=>go({name:'meetings'}); $('#openMeetings').onclick=()=>go({name:'meetings'});
    document.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>go({name:b.dataset.goto}));
    document.querySelectorAll('[data-ceo]').forEach(b=>b.onclick=()=>{ const k=b.dataset.ceo; if(k==='submissions') go({name:'submissions'}); else go({name:'roster',status:'both',client:'all',view:k}); });
  }catch(e){$('#view').innerHTML=emptyState(e.message||'Unable to prepare CEO review','dashboard');}
}


/* ---------------------------------------------------------------------
   REVENUE HUB 2.0 — consolidated operating registers and assistant
   --------------------------------------------------------------------- */
const HUB_REGS={
 tasks:{title:'Tasks & Follow-ups',key:'tasks',id:'Task ID',fields:[['Task','title','text'],['Client','client','text'],['BU','bu','text'],['Category','category','select:Resource Management|Client Follow-up|Recruitment|Commercial|Delivery|PMO|Internal|Other'],['Owner','owner','text'],['Due Date','dueDate','date'],['Priority','priority','select:Low|Medium|High|Urgent'],['Status','status','select:Open|In Progress|Waiting|Completed|Cancelled'],['Source','source','text'],['Notes','notes','textarea']]},
 meetings:{title:'Meeting Register',key:'meetings',id:'Meeting ID',fields:[['Meeting Type','meetingType','select:CEO Weekly|CEO Monthly|Client Review|Delivery Review|Recruitment Review|Internal|Other'],['Meeting Date','date','date'],['Title','title','text'],['Attendees','attendees','text'],['Agenda','agenda','textarea'],['Discussion Notes','discussion','textarea'],['Decisions','decisions','textarea'],['Action Items','actions','textarea'],['Next Review Date','nextReviewDate','date'],['Status','status','select:Draft|Finalised|Follow-up Due']]},
 intelligence:{title:'Client Intelligence',key:'intelligence',id:'Intel ID',fields:[['Client','client','text'],['BU','bu','text'],['Topic','topic','text'],['Intelligence Type','intelType','select:Organisation Mapping|Leadership Change|Business Update|Opportunity|Technology|Hiring Signal|Risk|Competitor|Other'],['Summary','summary','textarea'],['Source URL','sourceUrl','url'],['Captured Date','capturedDate','date'],['Follow-up Date','followUpDate','date'],['Status','status','select:New|Reviewing|Action Required|Closed']]},
 reminders:{title:'Reminders',key:'reminders',id:'Reminder ID',fields:[['Title','title','text'],['Related Module','relatedModule','select:Client|Resource|Recruitment|Commercial|Meeting|Task|Other'],['Related ID','relatedId','text'],['Client','client','text'],['Due Date','dueDate','date'],['Reminder Type','reminderType','select:Follow-up|Deadline|Review|Renewal|Other'],['Status','status','select:Open|Completed|Dismissed'],['Notes','notes','textarea']]}
};
async function showHubRegister(key){
 const cfg=HUB_REGS[key]; $('#pageTitle').textContent=cfg.title; loading();
 try{const d=await api('getHubRegister',key); const rows=d.rows||[], today=dateISO(new Date());
 const isOpen=r=>!/complete|closed|cancel|dismiss/i.test(r.Status||''), isOver=r=>{const dt=r['Due Date']||r['Follow-up Date']||r['Next Review Date'];return dt&&dt<today&&isOpen(r);};
 const overdue=rows.filter(isOver).length; let mode='all';
 $('#view').innerHTML=`<div class="mod-head"><span class="clay-ico xl tone-lavender" data-icon="${key==='reminders'?'bell':key==='meetings'?'calendar':key==='intelligence'?'search':'check'}"></span><div class="grow"><h2>${cfg.title}</h2><p>Saved straight to the “${esc(d.sheet)}” tab of your Google Sheet</p></div>${sheetBtn(d.sheet,d.gid)}<button class="btn btn-mint" id="hubNew">＋ Add ${cfg.title.replace(/s$/,'')}</button><button class="btn btn-ghost" id="hubRefresh">↻ Refresh</button></div>
 <div class="kpis"><button type="button" class="clay kpi kpi-click sel" data-hub-mode="all"><span class="kpi-label">Total records</span><span class="kpi-value">${rows.length}</span><span class="kpi-foot">Show all · saved in ${esc(d.sheet)}</span></button><button type="button" class="clay kpi kpi-click" data-hub-mode="open"><span class="kpi-label">Open / active</span><span class="kpi-value">${rows.filter(isOpen).length}</span><span class="kpi-foot">Show items not completed</span></button><button type="button" class="clay kpi kpi-click" data-hub-mode="overdue"><span class="kpi-label">Overdue</span><span class="kpi-value">${overdue}</span><span class="kpi-foot">Show items past due date</span></button></div>
 <div class="toolbar"><label class="search-pill">⌕ <input id="hubSearch" placeholder="Search ${cfg.title.toLowerCase()}…"></label><button class="btn btn-ghost" id="hubExport">↓ Export CSV</button></div><div class="clay table-card"><div class="table-scroll" id="hubTable"></div></div>`;
 const cols=[cfg.id].concat(cfg.fields.map(f=>f[0]));
 const paint=()=>{const q=($('#hubSearch').value||'').toLowerCase(), filtered=rows.filter(r=>(mode==='all'||(mode==='open'?isOpen(r):isOver(r)))&&Object.values(r).join(' ').toLowerCase().includes(q));$('#hubTable').innerHTML=filtered.length?`<table><thead><tr>${cols.map(c=>`<th>${esc(c)}</th>`).join('')}<th>Actions</th></tr></thead><tbody>${filtered.map(r=>`<tr class="click-row" tabindex="0" data-hub-row="${esc(r[cfg.id])}" title="Open this record">${cols.map(c=>`<td>${entTypeForCol(c)?ent(entTypeForCol(c),r[c]):esc(r[c]||'')}</td>`).join('')}<td><button class="btn btn-ghost btn-xs" data-hub-edit="${esc(r[cfg.id])}">Edit</button></td></tr>`).join('')}</tbody></table>`:emptyState('No records yet. Add the first record to start building this register.','doc');};
 paint(); $('#hubSearch').oninput=paint; $('#hubNew').onclick=()=>openHubRecord(key,null); $('#hubRefresh').onclick=()=>showHubRegister(key); $('#hubExport').onclick=()=>downloadCSV(cols,rows.map(r=>cols.map(c=>r[c]||'')),`Revenue-Hub-${key}.csv`); $('#hubTable').onclick=e=>{const b=e.target.closest('[data-hub-edit],[data-hub-row]');if(b){const id=b.dataset.hubEdit||b.dataset.hubRow;openHubRecord(key,rows.find(r=>r[cfg.id]===id));}};
 $('#hubTable').onkeydown=e=>{const b=e.target.closest('[data-hub-row]');if(b&&e.key==='Enter'){e.preventDefault();openHubRecord(key,rows.find(r=>r[cfg.id]===b.dataset.hubRow));}};
 document.querySelectorAll('[data-hub-mode]').forEach(k=>k.onclick=()=>{mode=k.dataset.hubMode;document.querySelectorAll('[data-hub-mode]').forEach(x=>x.classList.toggle('sel',x===k));paint();});
 }catch(e){$('#view').innerHTML=emptyState(e.message||'Unable to load register','doc');}
}
function openHubRecord(key,record){
 const cfg=HUB_REGS[key],r=record||{},drawer=$('#drawer'),scrim=$('#scrim'); scrim.hidden=false;drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');
 const names={'title':'Task','date':'Meeting Date','dueDate':'Due Date','followUpDate':'Follow-up Date','capturedDate':'Captured Date','meetingType':'Meeting Type','intelType':'Intelligence Type','sourceUrl':'Source URL','nextReviewDate':'Next Review Date','discussion':'Discussion Notes','actions':'Action Items'};
 const html=cfg.fields.map(([label,name,type])=>{const v=r[label]||'';if(type.startsWith('select:'))return `<label>${label}<select name="${name}">${type.slice(7).split('|').map(o=>`<option ${v===o?'selected':''}>${esc(o)}</option>`).join('')}</select></label>`;if(type==='textarea')return `<label>${label}<textarea name="${name}" rows="3">${esc(v)}</textarea></label>`;return `<label>${label}<input name="${name}" type="${type}" value="${esc(v)}"></label>`;}).join('');
 drawer.innerHTML=`<div class="drawer-head"><div><h2>${record?'Edit':'Add'} ${cfg.title}</h2><p>Changes are saved straight to your Google Sheet.</p></div><button class="icon-btn" id="hubClose">✕</button></div><form id="hubForm" class="drawer-form">${html}<div class="form-actions"><button class="btn btn-ghost" type="button" id="hubCancel">Cancel</button>${record?'<button class="btn btn-ghost" type="button" id="hubDelete">Delete</button>':''}<button class="btn btn-mint" type="submit">Save</button></div></form>`;
 const close=()=>{drawer.classList.remove('open');scrim.hidden=true;drawer.setAttribute('aria-hidden','true');};$('#hubClose').onclick=close;$('#hubCancel').onclick=close;scrim.onclick=close;
 $('#hubForm').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),p={id:r[cfg.id]||''};cfg.fields.forEach(([label,name])=>p[label]=f.get(name)||'');try{await api('saveHubRegister',key,p);close();toast('Saved');showHubRegister(key);}catch(err){toast(err.message||'Could not save','pink');}};
 if(record)$('#hubDelete').onclick=async()=>{if(!confirm('Delete this record?'))return;try{await api('deleteHubRegister',key,r[cfg.id]);close();toast('Deleted');showHubRegister(key);}catch(err){toast(err.message||'Could not delete','pink');}};
}
async function showHubAssistant(){
 $('#pageTitle').textContent='AI Assistant'; loading();
 $('#view').innerHTML=`<div class="mod-head"><span class="clay-ico xl tone-lavender" data-icon="chat"></span><div class="grow"><h2>Revenue Hub Assistant</h2><p>Search across your saved activities, tasks, meetings, reminders and client intelligence</p></div></div><div class="clay card hub-assistant"><div class="card-h"><h3>Ask about your recorded work</h3><span class="chip t-yellow">Grounded search mode</span></div><p class="sub">This initial assistant searches records stored in Revenue Hub. It does not yet call OpenAI, Gemini or Claude, and it will not invent answers from missing data.</p><form id="hubAskForm"><textarea id="hubQuestion" rows="3" placeholder="Example: What follow-ups are pending for Broadcom?" required></textarea><button class="btn btn-mint" type="submit">Search my Revenue Hub</button></form><div id="hubAnswer" class="hub-answer"></div></div>`;
 $('#hubAskForm').onsubmit=async e=>{e.preventDefault();const q=$('#hubQuestion').value.trim();if(!q)return;$('#hubAnswer').innerHTML='<p>Searching your records…</p>';try{const a=await api('askHubAssistant',q);$('#hubAnswer').innerHTML=`<h3>Response</h3><p>${esc(a.message)}</p>${(a.matches||[]).map(m=>`<div class="review-item"><b>${esc(m.module)} · ${esc(m.record.Title||m.record.Task||m.record['Activity Title']||m.record.Client||'Record')}</b><p>${esc(Object.entries(m.record).filter(([k,v])=>v&&k!=='row').map(([k,v])=>k+': '+v).join(' · '))}</p></div>`).join('')}`;}catch(err){$('#hubAnswer').textContent=err.message||'Search failed.';}};
}

/* =====================================================================
   RESOURCE ROSTER — Active / Notice-period people, client-wise
   Source: "All Emp Data" (Status column). Counts use the same rule as the
   dashboard cards: Status = "Active" or "NP".
   ===================================================================== */
const ROSTER = { status:'active', client:store.get('roster.client','all'), q:'', bu:'', skill:'', view:'people' };
const ROSTER_STATUS = { active:{label:'Active', title:'Active Resources', match:['active']},
                        np:{label:'Notice period', title:'Notice Period', match:['np']},
                        both:{label:'Active + NP', title:'Active & Notice Period', match:['active','np']} };
const ROSTER_COLS = [['Employee Name'],['BU'],['Skill'],['Resource Loc','Location','BU - Location'],['Client Manager','SPOC'],['Client DOJ'],['Status']];

async function showRoster(status, opts){
  ROSTER.status = ROSTER_STATUS[status] ? status : 'active';
  ROSTER.view='people'; ROSTER.bu=''; ROSTER.skill=''; ROSTER.q='';
  opts=opts||{}; if(opts.client){ ROSTER.client=opts.client; store.set('roster.client',opts.client); } if(opts.bu) ROSTER.bu=opts.bu; if(opts.view) ROSTER.view=opts.view;
  $('#pageTitle').textContent = ROSTER_STATUS[ROSTER.status].title;
  loading();
  try{
    delete S.data.employees;                                   // always read the sheet fresh
    S.data.employees = prep(await api('getModuleData','employees'));
    renderRoster();
  }catch(e){ $('#view').innerHTML = emptyState(e.message||'Unable to load resources','user'); }
}

function rosterData(){
  const m=S.data.employees, find=names=>{ for(const n of names){ const i=findColIdx(m,n); if(i>=0) return i; } return -1; };
  const iSt=find(['Status']), iCl=find(['Client']), iName=m.titleCol>=0?m.titleCol:find(['Employee Name']);
  const cols=ROSTER_COLS.map(names=>({name:names[0], i:find(names)})).filter(c=>c.i>=0 && c.i!==iCl);
  const want=ROSTER_STATUS[ROSTER.status].match;
  const people=m.rows.filter(r=>iSt>=0 && want.includes(String(r.d[iSt]||'').trim().toLowerCase()))
    .map(r=>({ r, client:String(r.d[iCl]||'').trim()||'Unassigned', name:String(r.d[iName]||'').trim() }));
  return { m, iSt, iCl, iName, cols, people };
}
function findColIdx(m,name){ const n=String(name).trim().toLowerCase(); return m.columns.findIndex(c=>String(c.name).trim().toLowerCase()===n); }
function tenure(iso){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(iso||'')) return '';
  const d=new Date(iso+'T00:00:00'), now=new Date(); let mo=(now.getFullYear()-d.getFullYear())*12+(now.getMonth()-d.getMonth()); if(now.getDate()<d.getDate()) mo--;
  if(mo<0) return 'Starts soon'; if(mo<1) return '< 1 mo'; if(mo<12) return mo+' mo'; const y=Math.floor(mo/12), r=mo%12; return y+' yr'+(r?' '+r+' mo':'');
}

function renderRoster(){
  const {m, cols, people, iSt} = rosterData();
  const st=ROSTER_STATUS[ROSTER.status];
  if(iSt<0){ $('#view').innerHTML=emptyState('The "Status" column was not found in All Emp Data.','user'); return; }
  const byClient={}; people.forEach(p=>(byClient[p.client]=byClient[p.client]||[]).push(p));
  const clients=Object.keys(byClient).sort((a,b)=>byClient[b].length-byClient[a].length||a.localeCompare(b));
  if(ROSTER.client!=='all' && !byClient[ROSTER.client]) ROSTER.client='all';
  const q=ROSTER.q.trim().toLowerCase();
  const iBU=cols.find(c=>c.name==='BU'), iSkill=cols.find(c=>c.name==='Skill');
  const buOf=p=>iBU?(String(p.r.d[iBU.i]||'').trim()||'Unassigned'):'';
  const skillOf=p=>iSkill?(String(p.r.d[iSkill.i]||'').trim()||'Unassigned'):'';
  const base=(ROSTER.client==='all'?people:byClient[ROSTER.client]).filter(p=>!q||p.r._s.includes(q))
    .filter(p=>!ROSTER.skill||skillOf(p)===ROSTER.skill);
  if(ROSTER.bu && !base.some(p=>buOf(p)===ROSTER.bu)) ROSTER.bu='';
  const shown=base.filter(p=>!ROSTER.bu||buOf(p)===ROSTER.bu);
  const baseGroups={}; base.forEach(p=>(baseGroups[p.client]=baseGroups[p.client]||[]).push(p));
  const groups={}; shown.forEach(p=>(groups[p.client]=groups[p.client]||[]).push(p));
  const order=clients.filter(c=>groups[c]);
  const countBy=(list,fn)=>{ const o={}; list.forEach(p=>{ const k=fn(p); if(k) o[k]=(o[k]||0)+1; }); return Object.entries(o).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])); };
  const buCounts=list=>countBy(list,buOf);
  const nBU=iBU?countBy(shown,buOf).length:0, nSkill=iSkill?countBy(shown,skillOf).length:0;
  const views={people:1,clients:1,bus:!!iBU,skills:!!iSkill};
  if(!views[ROSTER.view]) ROSTER.view='people';
  const V=ROSTER.view;
  const shownCols=cols.filter(c=>!(c.name==='Status' && ROSTER.status!=='both'));
  const cell=(p,c)=>{
    const v=p.r.d[c.i]||'';
    if(c.i===cols[0].i && c.name==='Employee Name') return `<td><div class="name-cell"><span class="ini" style="background:${hashColor(v)}">${esc(initials(v))}</span><b>${esc(v)}</b></div></td>`;
    if(c.name==='Status') return `<td><span class="stc stg-${toneFor(v)}">${esc(v)}</span></td>`;
    if(c.name==='Client DOJ') return `<td>${esc(v)}${tenure(p.r.v[c.i])?`<div class="sub">${tenure(p.r.v[c.i])}</div>`:''}</td>`;
    const et=entTypeForCol(c.name==='Resource Loc'?'Resource Loc':c.name);
    return `<td>${et?entAny(et,v):esc(v)}</td>`;
  };
  const table=list=>`<table class="roster-table"><thead><tr>${shownCols.map(c=>`<th>${esc(c.name==='Resource Loc'?'Location':c.name)}</th>`).join('')}</tr></thead><tbody>${
    list.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(p=>`<tr data-row="${p.r.r}" tabindex="0" title="Open ${esc(p.name)}">${shownCols.map(c=>cell(p,c)).join('')}</tr>`).join('')}</tbody></table>`;
  const mini=list=>list.slice(0,6).map(([k,n])=>`<span class="mini-pill">${esc(k)} <b>${n}</b></span>`).join('')+(list.length>6?`<span class="mini-pill more">+${list.length-6} more</span>`:'');

  // ---- summary views (Clients / BUs / Skills) ----
  let summary=null;
  if(V!=='people'){
    const key = V==='clients'?(p=>p.client):V==='bus'?buOf:skillOf;
    const label = V==='clients'?'Client':V==='bus'?'Business unit':'Skill';
    const rows=countBy(shown,key).map(([k,n])=>{ const list=shown.filter(p=>key(p)===k); return {k,n,
      a:V==='clients'?(iBU?buCounts(list):[]):countBy(list,p=>p.client),
      b:V==='skills'?(iBU?buCounts(list):[]):(iSkill?countBy(list,skillOf):[])}; });
    const max=Math.max(1,...rows.map(r=>r.n));
    const aLabel=V==='clients'?'BU breakdown':'Clients', bLabel=V==='skills'?'Business units':'Skills';
    summary={label,aLabel,bLabel,rows};
    summary.html=rows.length?`<div class="clay table-card roster-group fade-in"><div class="table-scroll"><table class="roster-table roster-sum"><thead><tr><th>${label}</th><th class="num">${esc(st.label)} resources</th><th>${aLabel}</th><th>${bLabel}</th></tr></thead><tbody>${
      rows.map(r=>`<tr data-drill="${esc(r.k)}" tabindex="0" title="Show the people in ${esc(r.k)}"><td><b>${ent(V==='clients'?'client':V==='bus'?'bu':'skill',r.k)}</b></td><td class="num"><div class="bar-cell"><span class="bar"><i style="width:${Math.round(r.n/max*100)}%"></i></span><b>${r.n}</b></div></td><td><div class="mini-pills">${mini(r.a)}</div></td><td>${r.b.length} ${V==='skills'?'BU':'skill'}${r.b.length===1?'':'s'}${r.b.length?`<div class="sub">${esc(r.b.slice(0,3).map(x=>x[0]).join(', '))}${r.b.length>3?'…':''}</div>`:''}</td></tr>`).join('')}</tbody></table></div></div>`
      :emptyState('Nothing to show for the current filters.','user');
  }

  const stat=(view,label,value,foot,icn)=>`<button type="button" class="rs-card${V===view?' sel':''}" data-roster-view="${view}" ${views[view]?'':'disabled'} aria-pressed="${V===view}">
      <span class="rs-ico">${ico(icn,'xs')}</span><span class="rs-txt"><span class="rs-label">${label}</span><span class="rs-value">${value}</span><span class="rs-foot">${foot}</span></span></button>`;
  const filt=[ROSTER.client!=='all'?['client','Client: '+ROSTER.client]:null, ROSTER.bu?['bu','BU: '+ROSTER.bu]:null, ROSTER.skill?['skill','Skill: '+ROSTER.skill]:null].filter(Boolean);

  $('#view').innerHTML=`
    <div class="mod-head fade-in">${ico('user','xl')}<div class="grow"><h2>${esc(st.title)}</h2><p>Status “${esc(st.label)}” in All Emp Data · choose a card to change the view</p></div>
      <button class="btn btn-ghost" id="rosterBack">← Dashboard</button>
      ${sheetBtn(m.sheet)}
      <button class="btn btn-ghost" id="rosterCsv">${ico('doc','xs')} Export</button>
      ${canEdit()?'<button class="btn btn-mint" id="rosterAdd">＋ Add new resource</button>':''}
    </div>
    <div class="roster-stats fade-in">
      ${stat('people',esc(st.label)+' resources',shown.length,'View people','user')}
      ${stat('clients','Clients',order.length,'View by client','folder')}
      ${stat('bus','Business units',nBU,iBU?'View by BU':'No BU column','chart')}
      ${stat('skills','Skills',nSkill,iSkill?'View by skill':'No Skill column','sliders')}
    </div>
    <div class="toolbar fade-in">
      <div class="segmented">${Object.keys(ROSTER_STATUS).map(k=>`<button data-roster-status="${k}" class="${k===ROSTER.status?'active':''}">${esc(ROSTER_STATUS[k].label)}</button>`).join('')}</div>
      <select class="select" id="rosterClient" aria-label="Client"><option value="all">All clients (${people.length})</option>${clients.map(c=>`<option value="${esc(c)}" ${c===ROSTER.client?'selected':''}>${esc(c)} (${byClient[c].length})</option>`).join('')}</select>
      <label class="search-pill">${ico('search','xs')}<input id="rosterSearch" placeholder="Search name, skill, BU…" value="${esc(ROSTER.q)}"></label>
    </div>
    <div class="roster-chips fade-in">${filt.length?filt.map(([k,t])=>`<button class="chip sel" data-roster-clear="${k}" title="Remove this filter">${esc(t)} ✕</button>`).join(''):''}${V==='people'||V==='clients'?`<button class="chip ${ROSTER.client==='all'&&!filt.length?'sel':''}" data-roster-client="all">All clients · ${people.length}</button>${clients.map(c=>`<button class="chip ${c===ROSTER.client?'sel':''}" data-roster-client="${esc(c)}">${esc(c)} · ${byClient[c].length}</button>`).join('')}`:''}</div>
    ${V!=='people'?summary.html:order.length?order.map(c=>`
      <div class="clay table-card roster-group fade-in">
        <div class="roster-gh"><span class="clay-ico md ic-folder">${icon('folder')}</span><div class="roster-gt"><b>${ent('client',c)}</b><div class="sub">${groups[c].length} ${esc(st.label.toLowerCase())} resource${groups[c].length===1?'':'s'}${ROSTER.bu?' in '+esc(ROSTER.bu):''}</div></div>
          ${iBU?`<div class="roster-bus" aria-label="${esc(c)} headcount by BU">${buCounts(baseGroups[c]||[]).map(([b,n])=>`<button type="button" class="bu-pill${ROSTER.bu===b?' sel':''}" data-roster-bu="${esc(b)}" title="${ROSTER.bu===b?'Show all BUs':'Show only '+esc(b)}"><span>${esc(b)}</span><b>${n}</b></button>`).join('')}</div>`:''}</div>
        <div class="table-scroll">${table(groups[c])}</div>
      </div>`).join(''):emptyState(q?'No one matches your search.':`No ${st.label.toLowerCase()} resources for the current filters.`,'user')}`;

  const setClient=c=>{ ROSTER.client=c; ROSTER.bu=''; ROSTER.skill=''; store.set('roster.client',c); renderRoster(); };
  $('#view').querySelectorAll('[data-roster-view]').forEach(b=>b.onclick=()=>{ ROSTER.view=b.dataset.rosterView; renderRoster(); });
  $('#view').querySelectorAll('[data-roster-bu]').forEach(b=>b.onclick=()=>{ ROSTER.bu = ROSTER.bu===b.dataset.rosterBu ? '' : b.dataset.rosterBu; renderRoster(); });
  $('#view').querySelectorAll('[data-roster-clear]').forEach(b=>b.onclick=()=>{ const k=b.dataset.rosterClear; if(k==='client'){ ROSTER.client='all'; store.set('roster.client','all'); } else ROSTER[k]=''; renderRoster(); });
  $('#rosterClient').onchange=e=>setClient(e.target.value);
  $('#view').querySelectorAll('[data-roster-client]').forEach(b=>b.onclick=()=>setClient(b.dataset.rosterClient));
  $('#view').querySelectorAll('[data-roster-status]').forEach(b=>b.onclick=()=>{ S.route={name:'roster',status:b.dataset.rosterStatus}; setActiveNav(); ROSTER.status=b.dataset.rosterStatus; $('#pageTitle').textContent=ROSTER_STATUS[ROSTER.status].title; renderRoster(); });
  $('#rosterSearch').oninput=e=>{ ROSTER.q=e.target.value; renderRoster(); const el=$('#rosterSearch'); el.focus(); el.setSelectionRange(el.value.length,el.value.length); };
  $('#rosterBack').onclick=()=>go({name:'dashboard'});
  if($('#rosterAdd')) $('#rosterAdd').onclick=()=>openRecord('employees',null);
  $('#view').querySelectorAll('tr[data-drill]').forEach(tr=>{
    const drill=()=>{ const k=tr.dataset.drill;
      if(V==='clients'){ ROSTER.client=k; store.set('roster.client',k); }
      else if(V==='bus') ROSTER.bu=k; else ROSTER.skill=k;
      ROSTER.view='people'; renderRoster(); };
    tr.onclick=drill; tr.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); drill(); } };
  });
  $('#rosterCsv').onclick=()=>{
    const tag=`${ROSTER.status}-${V==='people'?'resources':V==='bus'?'by-BU':V==='skills'?'by-skill':'by-client'}${ROSTER.client==='all'?'':'-'+ROSTER.client.replace(/[^\w]+/g,'_')}`;
    if(V!=='people'){
      downloadCSV([summary.label,st.label+' resources',summary.aLabel,summary.bLabel], summary.rows.map(r=>[r.k,r.n,r.a.map(x=>x[0]+' ('+x[1]+')').join('; '),r.b.map(x=>x[0]+' ('+x[1]+')').join('; ')]), `Revenue-Hub-${tag}.csv`);
      return;
    }
    const hdr=['Client'].concat(shownCols.map(c=>c.name==='Resource Loc'?'Location':c.name));
    const rows=order.flatMap(c=>groups[c].map(p=>[p.client].concat(shownCols.map(col=>p.r.d[col.i]||''))));
    downloadCSV(hdr, rows, `Revenue-Hub-${tag}.csv`);
  };
  $('#view').querySelectorAll('tr[data-row]').forEach(tr=>{
    const open=()=>openRecord('employees',Number(tr.dataset.row));
    tr.onclick=open; tr.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); open(); } };
  });
}

/* =====================================================================
   ENTITY 360 — click any client, BU, skill, location or client manager
   anywhere in the app to see all of its data. Names are links built with
   ent(type, value); one document-level handler opens the page.
   ===================================================================== */
const ENT_TYPES = {
  client:{label:'Client',          icon:'folder',  cols:['Client']},
  bu:    {label:'Business unit',   icon:'chart',   cols:['BU']},
  skill: {label:'Skill',           icon:'sliders', cols:['Skill']},
  loc:   {label:'Location',        icon:'send',    cols:['Resource Loc','Location','BU - Location']},
  spoc:  {label:'Client manager',  icon:'chat',    cols:['Client Manager','SPOC'], multi:true}
};
function entTypeForCol(name){
  const n=String(name||'').trim().toLowerCase();
  if(n==='client') return 'client'; if(n==='bu') return 'bu'; if(n==='skill') return 'skill';
  if(n==='resource loc'||n==='location') return 'loc'; if(n==='client manager'||n==='spoc') return 'spoc';
  return '';
}
const splitNames=v=>String(v||'').split(/\s*[,/]\s*/).map(x=>x.trim()).filter(Boolean);
function ent(type,val,text){
  const v=String(val==null?'':val).trim();
  if(!type||!v||/^(unassigned|—|-|n\/a|na)$/i.test(v)) return esc(text==null?v:text);
  return `<a href="#" class="ent" data-ent="${type}" data-ent-val="${esc(v)}" title="Show everything for ${esc(v)}">${esc(text==null?v:text)}</a>`;
}
function entAny(type,val){ return ENT_TYPES[type]&&ENT_TYPES[type].multi ? splitNames(val).map(n=>ent(type,n)).join(', ') : ent(type,val); }
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('[data-ent]'); if(!a) return;
  e.preventDefault(); e.stopPropagation();
  if($('#drawer')&&$('#drawer').classList.contains('open')) closeDrawer();
  openEntity(a.dataset.ent, a.dataset.entVal);
}, true);
const ENTV = { back:null, status:'current' };
function openEntity(type,val){
  if(!ENT_TYPES[type]) return;
  if(!S.route||S.route.name!=='entity'||S.route.type!==type||S.route.val!==val) ENTV.back = S.route&&S.route.name!=='entity' ? S.route : (ENTV.back||{name:'dashboard'});
  go({name:'entity', type, val});
}

async function showEntity(type,val){
  const T=ENT_TYPES[type]; if(!T) return go({name:'dashboard'});
  $('#pageTitle').textContent=val;
  loading();
  try{
    if(!S.data.employees) S.data.employees=prep(await api('getModuleData','employees'));
    let subs=RH2.submissions;
    if(!subs && (type==='client'||type==='spoc')){ try{ subs=RH2.submissions=await api('getSubmissions'); }catch(e){ subs=null; } }
    renderEntity(type,val,subs);
    if(type==='client') loadEntityRegisters(val);
  }catch(e){ $('#view').innerHTML=emptyState(e.message||'Could not load data','search'); }
}

function renderEntity(type,val,subs){
  const T=ENT_TYPES[type], m=S.data.employees;
  const ci=name=>m.columns.findIndex(c=>String(c.name).trim().toLowerCase()===name.toLowerCase());
  const colOf=t=>{ for(const n of ENT_TYPES[t].cols){ const i=ci(n); if(i>=0) return i; } return -1; };
  const I={ st:ci('Status'), name:m.titleCol>=0?m.titleCol:ci('Employee Name'), doj:ci('Client DOJ') };
  Object.keys(ENT_TYPES).forEach(t=>I[t]=colOf(t));
  const low=String(val).toLowerCase();
  const matches=r=>{ const i=I[type]; if(i<0) return false; const v=r.d[i]||''; return T.multi ? splitNames(v).some(x=>x.toLowerCase()===low) : String(v).trim().toLowerCase()===low; };
  const all=m.rows.filter(matches);
  const stOf=r=>String(r.d[I.st]||'').trim().toLowerCase();
  const active=all.filter(r=>stOf(r)==='active'), np=all.filter(r=>stOf(r)==='np'), current=active.concat(np);
  const people = ENTV.status==='active'?active : ENTV.status==='np'?np : ENTV.status==='all'?all : current;
  const breakdown=(t,list)=>{ const i=I[t], o={}; if(i<0) return []; list.forEach(r=>{ const vals=ENT_TYPES[t].multi?splitNames(r.d[i]):[String(r.d[i]||'').trim()]; vals.filter(Boolean).forEach(v=>o[v]=(o[v]||0)+1); }); return Object.entries(o).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])); };
  const others=Object.keys(ENT_TYPES).filter(t=>t!==type&&I[t]>=0);
  const card=(k,label,n,foot)=>`<button type="button" class="rs-card${ENTV.status===k?' sel':''}" data-ent-status="${k}"><span class="rs-txt"><span class="rs-label">${label}</span><span class="rs-value">${n}</span><span class="rs-foot">${foot}</span></span></button>`;
  const firstOther=others[0];
  const dims=others.map(t=>{ const b=breakdown(t,current); return b.length?`<div class="clay ent-dim fade-in"><div class="ent-dim-h"><b>By ${esc(ENT_TYPES[t].label.toLowerCase())}</b><span class="sub">${b.length} · Active + NP</span></div><div class="ent-pills">${b.slice(0,24).map(([v,n])=>`<a href="#" class="bu-pill" data-ent="${t}" data-ent-val="${esc(v)}" title="Show everything for ${esc(v)}"><span>${esc(v)}</span><b>${n}</b></a>`).join('')}${b.length>24?`<span class="sub">+${b.length-24} more</span>`:''}</div></div>`:''; }).join('');
  const pcols=['client','bu','skill','loc'].filter(t=>t!==type&&I[t]>=0);
  const peopleTable=people.length?`<table class="roster-table"><thead><tr><th>Name</th>${pcols.map(t=>`<th>${esc(ENT_TYPES[t].label)}</th>`).join('')}<th>Status</th>${I.doj>=0?'<th>Client DOJ</th>':''}</tr></thead><tbody>${
    people.slice().sort((a,b)=>String(a.d[I.name]).localeCompare(String(b.d[I.name]))).map(r=>`<tr data-row="${r.r}" class="click-row" tabindex="0" title="Open ${esc(r.d[I.name])}"><td><div class="name-cell"><span class="ini" style="background:${hashColor(r.d[I.name])}">${esc(initials(r.d[I.name]))}</span><b>${esc(r.d[I.name])}</b></div></td>${pcols.map(t=>`<td>${entAny(t,r.d[I[t]])}</td>`).join('')}<td><span class="stc stg-${toneFor(r.d[I.st])}">${esc(r.d[I.st]||'—')}</span></td>${I.doj>=0?`<td>${esc(r.d[I.doj]||'')}${tenure(r.v[I.doj])?`<div class="sub">${tenure(r.v[I.doj])}</div>`:''}</td>`:''}</tr>`).join('')}</tbody></table>`
    : emptyState(`No ${ENTV.status==='np'?'notice-period':ENTV.status==='active'?'active':ENTV.status==='all'?'':'active or notice-period'} people for ${val}.`,'user');

  // submissions (client / client manager)
  let subHtml='';
  if(subs&&subs.available&&(type==='client'||type==='spoc')){
    const H=subs.headers||[], hi=re=>H.findIndex(h=>re.test(String(h).trim()));
    const iC=hi(/^client$/i), iR=hi(/^requirement$/i), iS=hi(/^c-?\s*status$/i), iD=hi(/date of sub/i), iRS=hi(/^req status$/i), iSp=hi(/^spoc$/i);
    const sv=(r,i)=>i>=0?String(r.values[i]||'').trim():'';
    const rows=(subs.rows||[]).filter(r=>type==='client'?sv(r,iC).toLowerCase()===low:splitNames(sv(r,iSp)).some(x=>x.toLowerCase()===low));
    if(rows.length){
      const st={}; rows.forEach(r=>{ const k=subStage(sv(r,iS)); st[k]=(st[k]||0)+1; });
      const rq={}; rows.forEach(r=>{ const k=sv(r,iC)+'|'+sv(r,iR); const t=subDate(sv(r,iD)); const g=rq[k]=rq[k]||{k,client:sv(r,iC),req:sv(r,iR),n:0,last:0,rs:'',fbp:0,proc:0,sel:0}; g.n++; if(t>=g.last){g.last=t;g.rs=reqState(sv(r,iRS));} const s2=subStage(sv(r,iS)); if(s2==='fbp')g.fbp++; if(s2==='process')g.proc++; if(s2==='selected'||s2==='onboarded')g.sel++; });
      const reqs=Object.values(rq).sort((a,b)=>(a.rs==='Active'?-1:0)-(b.rs==='Active'?-1:0)||b.last-a.last);
      const fmtD=t=>t?new Date(t).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}):'—';
      subHtml=`<div class="clay table-card fade-in ent-sec"><div class="ent-sec-h"><b>Submissions</b><span class="sub">${rows.length} profiles · ${reqs.length} requirements</span><span class="grow"></span><button class="ent-link-btn" data-ent-subs="">Open in Submissions →</button></div>
        <div class="ent-stages">${SUB_STAGE_ORDER.filter(k=>st[k]).map(k=>`<span class="stc stg-${SUB_STAGE_INFO[k].tone}">${esc(SUB_STAGE_INFO[k].label)} <b>${st[k]}</b></span>`).join('')}</div>
        <div class="table-scroll"><table class="roster-table"><thead><tr><th>Requirement</th>${type==='spoc'?'<th>Client</th>':''}<th>Req status</th><th>Last submission</th><th class="num">Profiles</th><th class="num">FBP</th><th class="num">In process</th><th class="num">Selected / Onb</th></tr></thead><tbody>${
          reqs.slice(0,15).map(g=>`<tr class="click-row" tabindex="0" data-ent-subs="${esc(g.k)}" title="Open ${esc(g.req)} in Submissions"><td><b>${esc(g.req)}</b></td>${type==='spoc'?`<td>${ent('client',g.client)}</td>`:''}<td><span class="stc stg-${REQ_TONE[g.rs]||'gray'}">${esc(g.rs)}</span></td><td>${fmtD(g.last)}</td><td class="num">${g.n}</td><td class="num">${g.fbp||'–'}</td><td class="num">${g.proc||'–'}</td><td class="num">${g.sel||'–'}</td></tr>`).join('')}</tbody></table>${reqs.length>15?`<div class="sub" style="padding:10px 14px">Showing 15 of ${reqs.length} requirements (active first).</div>`:''}</div></div>`;
    }
  }

  $('#view').innerHTML=`
    <div class="mod-head fade-in">${ico(T.icon,'xl')}<div class="grow"><h2>${esc(val)}</h2><p>${esc(T.label)} · everything recorded for it in All Emp Data${type==='client'||type==='spoc'?', Submissions and the registers':''}</p></div>
      <button class="btn btn-ghost" id="entBack">← Back</button>${sheetBtn(m.sheet)}<button class="btn btn-ghost" id="entCsv">${ico('doc','xs')} Export</button></div>
    <div class="roster-stats fade-in">
      ${card('active','Active',active.length,'Show active people')}
      ${card('np','Notice period',np.length,'Show NP people')}
      ${card('current','Active + NP',current.length,'Current workforce')}
      ${card('all','All records',all.length,'Including past / inactive')}
    </div>
    ${all.length?'':`<div class="clay sub-ctx">No rows in All Emp Data have ${esc(T.label)} = “${esc(val)}”.</div>`}
    <div class="ent-dims">${dims}</div>
    ${subHtml}
    <div id="entRegs"></div>
    <div class="clay table-card fade-in ent-sec"><div class="ent-sec-h"><b>People</b><span class="sub">${people.length} · ${ENTV.status==='all'?'all records':ENTV.status==='current'?'Active + NP':ENTV.status==='np'?'notice period':'active'}</span></div><div class="table-scroll">${peopleTable}</div></div>`;

  $('#entBack').onclick=()=>go(ENTV.back||{name:'dashboard'});
  $('#view').querySelectorAll('[data-ent-status]').forEach(b=>b.onclick=()=>{ ENTV.status=b.dataset.entStatus; renderEntity(type,val,subs); });
  $('#view').querySelectorAll('tr[data-row]').forEach(tr=>{ const open=()=>openRecord('employees',Number(tr.dataset.row)); tr.onclick=open; tr.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); open(); } }; });
  $('#view').querySelectorAll('[data-ent-subs]').forEach(b=>b.onclick=()=>{ const k=b.dataset.entSubs;
    Object.assign(SUBV,{client:'',req:'',reqStatus:'',period:'',stage:'',q:''});
    if(k){ SUBV.client=k.split('|')[0]; SUBV.req=k; SUBV.view='list'; } else if(type==='client'){ SUBV.client=val; SUBV.view='reqs'; } else { SUBV.q=val; SUBV.view='list'; }
    go({name:'submissions'}); });
  $('#entCsv').onclick=()=>downloadCSV(['Name'].concat(pcols.map(t=>ENT_TYPES[t].label),['Status','Client DOJ']), people.map(r=>[r.d[I.name]].concat(pcols.map(t=>r.d[I[t]]||''),[r.d[I.st]||'', I.doj>=0?r.d[I.doj]:''])), `Revenue-Hub-${val.replace(/[^\w]+/g,'_')}.csv`);
}

/* Open tasks, reminders, meetings, intelligence and activities for a client (loaded after the page shows). */
async function loadEntityRegisters(client){
  const box=$('#entRegs'); if(!box) return;
  const low=client.toLowerCase(), today=new Date().toISOString().slice(0,10);
  const sources=[['tasks','Tasks & Follow-ups','tasks'],['reminders','Reminders','reminders'],['meetings','Meeting Register','meetings'],['intelligence','Client Intelligence','intelligence']];
  try{
    const res=await Promise.all(sources.map(([k])=>api('getHubRegister',k).catch(()=>({rows:[]})).then(d=>d.rows||[])).concat([api('getActivities').catch(()=>({rows:[]})).then(d=>d.rows||[])]));
    if(!$('#entRegs')||S.route.name!=='entity'||S.route.val!==client) return;
    const items=[];
    res.forEach((rows,i)=>{ const label=i<4?sources[i][1]:'My Activities', route=i<4?sources[i][2]:'activities';
      rows.filter(r=>String(r.Client||'').trim().toLowerCase()===low||Object.values(r).join(' ').toLowerCase().includes(low))
        .forEach(r=>items.push({label,route,title:r.Task||r.Title||r.Topic||r['Activity Title']||'(untitled)',status:r.Status||'',due:r['Due Date']||r['Follow-up Date']||r['Next Review Date']||r['Activity Date']||'',open:!/complete|closed|cancel|dismiss|done/i.test(r.Status||'')})); });
    if(!items.length){ box.innerHTML=''; return; }
    const open=items.filter(x=>x.open).sort((a,b)=>String(a.due||'9').localeCompare(String(b.due||'9')));
    box.innerHTML=`<div class="clay table-card fade-in ent-sec"><div class="ent-sec-h"><b>Tasks, reminders & notes</b><span class="sub">${open.length} open · ${items.length} total mentioning ${esc(client)}</span></div><div class="table-scroll"><table class="roster-table"><thead><tr><th>Item</th><th>Where</th><th>Status</th><th>Due / date</th></tr></thead><tbody>${
      (open.length?open:items).slice(0,20).map(x=>`<tr class="click-row" tabindex="0" data-ent-go="${x.route}"><td><b>${esc(x.title)}</b></td><td>${esc(x.label)}</td><td>${esc(x.status||'—')}</td><td>${esc(x.due||'—')}${x.open&&x.due&&x.due<today?' <span class="stc stg-pink">Overdue</span>':''}</td></tr>`).join('')}</tbody></table></div></div>`;
    box.querySelectorAll('[data-ent-go]').forEach(tr=>tr.onclick=()=>go({name:tr.dataset.entGo}));
  }catch(e){ box.innerHTML=''; }
}

/* =====================================================================
   CLIENT WORKSPACE — client list on the left, six section boxes on the
   right (Client Managers & SPOCs, Resources, Business Units, Revenue &
   Margin, Requirements & Submissions, Tasks & Notes). Clicking a box
   shows its details underneath. Sources: All Emp Data, Submissions and
   the registers. Revenue figures are ESTIMATES from All Emp Data.
   ===================================================================== */
const CL_SECTIONS = [
  { key:'spoc',     title:'Client Managers & SPOCs', icon:'chat',    tone:'lavender' },
  { key:'people',   title:'Resources',               icon:'user',    tone:'blue' },
  { key:'bu',       title:'Business Units',          icon:'chart',   tone:'mint' },
  { key:'revenue',  title:'Revenue & Margin',        icon:'sliders', tone:'yellow' },
  { key:'reqs',     title:'Requirements & Submissions', icon:'doc',  tone:'pink' },
  { key:'tasks',    title:'Tasks & Notes',           icon:'check',   tone:'mint' }
];
const CLV = { client:store.get('cl.client',''), section:store.get('cl.section','people'), status:'current', bu:'', q:'', listQ:'', items:null, itemsFor:null };

async function showClientsHub(route){
  route=route||{};
  if(route.client!==undefined){ CLV.client=route.client; store.set('cl.client',CLV.client); }
  if(route.section){ CLV.section=route.section; }
  CLV.bu=''; CLV.q=''; CLV.items=null; CLV.itemsFor=null;
  $('#pageTitle').textContent='Clients';
  loading();
  try{
    delete S.data.employees;
    const [emp, subs] = await Promise.all([api('getModuleData','employees'), RH2.submissions?Promise.resolve(RH2.submissions):api('getSubmissions').catch(()=>null)]);
    S.data.employees=prep(emp); RH2.submissions=subs;
    renderClientsHub();
  }catch(e){ $('#view').innerHTML=emptyState(e.message||'Could not load clients','folder'); }
}

function clIndex(m){
  const ci=n=>m.columns.findIndex(c=>String(c.name).trim().toLowerCase()===n);
  const first=(...ns)=>{ for(const n of ns){ const i=ci(n); if(i>=0) return i; } return -1; };
  return { name:m.titleCol>=0?m.titleCol:ci('employee name'), st:ci('status'), client:ci('client'), bu:ci('bu'), skill:ci('skill'),
           loc:first('resource loc','location','bu - location'), spoc:first('client manager','spoc'), doj:ci('client doj'), rev:ci('revenue'), mg:ci('margin') };
}
const clNum=v=>typeof v==='number'?v:(parseFloat(String(v||'').replace(/[,₹\s]/g,''))||0);
const clRs=n=>'₹'+nfIN.format(Math.round(n||0));

function renderClientsHub(){
  const m=S.data.employees, I=clIndex(m);
  const stOf=r=>String(r.d[I.st]||'').trim().toLowerCase();
  const isCur=r=>['active','np'].includes(stOf(r));
  const clientOf=r=>String(r.d[I.client]||'').trim()||'Unassigned';
  // client list: clients with current people first, then the rest
  const cm={}; m.rows.forEach(r=>{ const c=clientOf(r); const g=cm[c]=cm[c]||{name:c,active:0,np:0,all:0}; g.all++; if(stOf(r)==='active') g.active++; if(stOf(r)==='np') g.np++; });
  const clients=Object.values(cm).sort((a,b)=>(b.active+b.np)-(a.active+a.np)||a.name.localeCompare(b.name));
  if(CLV.client && !cm[CLV.client]) CLV.client='';
  const C=CLV.client, low=C.toLowerCase();
  const rowsAll=m.rows.filter(r=>!C||clientOf(r)===C);
  const cur=rowsAll.filter(isCur);
  const statusRows={active:rowsAll.filter(r=>stOf(r)==='active'), np:rowsAll.filter(r=>stOf(r)==='np'), current:cur, all:rowsAll};
  const cnt=(list,i,multi)=>{ const o={}; if(i<0) return []; list.forEach(r=>{ (multi?splitNames(r.d[i]):[String(r.d[i]||'').trim()]).filter(Boolean).forEach(v=>o[v]=(o[v]||0)+1); }); return Object.entries(o).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])); };
  const bus=cnt(cur,I.bu), skills=cnt(cur,I.skill), spocsEmp=cnt(cur,I.spoc,true);
  // submissions for this client
  const subs=RH2.submissions&&RH2.submissions.available?RH2.submissions:null;
  let sub={rows:[],reqs:[],stage:{}}, spocSub={};
  if(subs){
    const H=subs.headers||[], hi=re=>H.findIndex(h=>re.test(String(h).trim()));
    const iC=hi(/^client$/i), iR=hi(/^requirement$/i), iS=hi(/^c-?\s*status$/i), iD=hi(/date of sub/i), iRS=hi(/^req status$/i), iSp=hi(/^spoc$/i);
    const sv=(r,i)=>i>=0?String(r.values[i]||'').trim():'';
    sub.rows=(subs.rows||[]).filter(r=>!C||sv(r,iC).toLowerCase()===low);
    const rq={};
    sub.rows.forEach(r=>{ const st=subStage(sv(r,iS)); sub.stage[st]=(sub.stage[st]||0)+1;
      const k=sv(r,iC)+'|'+sv(r,iR), t=subDate(sv(r,iD)); const g=rq[k]=rq[k]||{k,client:sv(r,iC),req:sv(r,iR),n:0,last:0,rs:'',spoc:'',fbp:0,proc:0,sel:0};
      g.n++; if(t>=g.last){ g.last=t; g.rs=reqState(sv(r,iRS)); g.spoc=sv(r,iSp)||g.spoc; } if(st==='fbp')g.fbp++; if(st==='process')g.proc++; if(st==='selected'||st==='onboarded')g.sel++;
      splitNames(sv(r,iSp)).forEach(n=>{ const p=spocSub[n]=spocSub[n]||{reqs:new Set(),n:0}; p.n++; p.reqs.add(k); }); });
    sub.reqs=Object.values(rq).sort((a,b)=>(a.rs==='Active'?-1:0)-(b.rs==='Active'?-1:0)||b.last-a.last);
  }
  const activeReqs=sub.reqs.filter(g=>g.rs==='Active').length;
  const spocNames=[...new Set(spocsEmp.map(x=>x[0]).concat(Object.keys(spocSub)))];
  const rev=I.rev>=0?cur.reduce((a,r)=>a+clNum(r.v[I.rev]),0):null, mg=I.mg>=0?cur.reduce((a,r)=>a+clNum(r.v[I.mg]),0):null;
  const fmtD=t=>t?new Date(t).toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}):'—';

  const boxInfo={
    spoc:   [spocNames.length, spocNames.length===1?'contact':'contacts'],
    people: [cur.length, `${statusRows.active.length} active · ${statusRows.np.length} on notice`],
    bu:     [bus.length, `${skills.length} skills`],
    revenue:[rev==null?'—':compact(rev), 'est. per month'],
    reqs:   [sub.reqs.length, `${activeReqs} active · ${sub.rows.length} profiles`],
    tasks:  [CLV.items&&CLV.itemsFor===C?CLV.items.filter(x=>x.open).length:'…', 'open items']
  };
  const S_=CLV.section;
  const box=sec=>`<button type="button" class="cl-box tone-${sec.tone}${S_===sec.key?' sel':''}" data-cl-sec="${sec.key}" aria-pressed="${S_===sec.key}">
      <span class="cl-box-ico">${ico(sec.icon,'xs')}</span><span class="cl-box-t">${esc(sec.title)}</span>
      <span class="cl-box-n" ${sec.key==='tasks'?'id="clTaskN"':''}>${esc(String(boxInfo[sec.key][0]))}</span><span class="cl-box-f" ${sec.key==='tasks'?'id="clTaskF"':''}>${esc(boxInfo[sec.key][1])}</span></button>`;

  // ---------- detail panels ----------
  const peopleTable=list=>{
    const cols=[['bu','Business unit'],['skill','Skill'],['loc','Location'],['spoc','Client manager']].filter(c=>I[c[0]]>=0);
    return list.length?`<table class="roster-table"><thead><tr><th>Name</th>${C?'':'<th>Client</th>'}${cols.map(c=>`<th>${c[1]}</th>`).join('')}<th>Status</th>${I.doj>=0?'<th>Client DOJ</th>':''}</tr></thead><tbody>${
      list.slice().sort((a,b)=>String(a.d[I.name]).localeCompare(String(b.d[I.name]))).map(r=>`<tr class="click-row" tabindex="0" data-row="${r.r}" title="Open ${esc(r.d[I.name])}"><td><div class="name-cell"><span class="ini" style="background:${hashColor(r.d[I.name])}">${esc(initials(r.d[I.name]))}</span><b>${esc(r.d[I.name])}</b></div></td>${C?'':`<td>${ent('client',clientOf(r))}</td>`}${cols.map(c=>`<td>${entAny(c[0],r.d[I[c[0]]])}</td>`).join('')}<td><span class="chip t-${toneFor(r.d[I.st])}">${esc(r.d[I.st]||'—')}</span></td>${I.doj>=0?`<td>${esc(r.d[I.doj]||'')}${tenure(r.v[I.doj])?`<div class="sub">${tenure(r.v[I.doj])}</div>`:''}</td>`:''}</tr>`).join('')}</tbody></table>`
      : emptyState('No people for this selection.','user');
  };
  let detail='';
  if(S_==='spoc'){
    const rows=spocNames.map(n=>{ const ppl=cur.filter(r=>splitNames(r.d[I.spoc]).includes(n)); const b=[...new Set(ppl.map(r=>String(r.d[I.bu]||'').trim()).filter(Boolean))];
      return {n,ppl:ppl.length,bus:b,reqs:spocSub[n]?spocSub[n].reqs.size:0,profiles:spocSub[n]?spocSub[n].n:0}; }).sort((a,b)=>b.ppl-a.ppl||b.profiles-a.profiles||a.n.localeCompare(b.n));
    detail=`<div class="cl-dh"><h3>Client Managers & SPOCs</h3><span class="sub">From “Client Manager” in All Emp Data and “SPOC” in Submissions</span></div>${rows.length?`<div class="table-scroll"><table class="roster-table"><thead><tr><th>Name</th><th class="num">Resources they manage</th><th>Business units</th><th class="num">Requirements</th><th class="num">Profiles submitted</th></tr></thead><tbody>${
      rows.map(x=>`<tr><td><b>${ent('spoc',x.n)}</b></td><td class="num">${x.ppl||'–'}</td><td>${x.bus.map(b=>ent('bu',b)).join(', ')||'–'}</td><td class="num">${x.reqs||'–'}</td><td class="num">${x.profiles||'–'}</td></tr>`).join('')}</tbody></table></div>`:emptyState('No client managers or SPOCs recorded for this client.','chat')}`;
  } else if(S_==='people'){
    const base=statusRows[CLV.status].filter(r=>!CLV.bu||String(r.d[I.bu]||'').trim()===CLV.bu).filter(r=>!CLV.q||r._s.includes(CLV.q.toLowerCase()));
    detail=`<div class="cl-dh"><h3>Resources</h3><span class="sub">${base.length} shown${CLV.bu?' · BU '+esc(CLV.bu):''}</span><span class="grow"></span>${canEdit()?'<button class="btn btn-mint btn-xs" id="clAdd">＋ Add new resource</button>':''}<button class="btn btn-ghost btn-xs" id="clCsv">↓ Export</button></div>
      <div class="cl-tools"><div class="segmented">${[['active','Active',statusRows.active.length],['np','Notice period',statusRows.np.length],['current','Active + NP',cur.length],['all','All records',rowsAll.length]].map(([k,l,n])=>`<button data-cl-status="${k}" class="${CLV.status===k?'active':''}">${l} (${n})</button>`).join('')}</div>
      ${CLV.bu?`<button class="chip sel cl-clear" data-cl-clearbu>BU: ${esc(CLV.bu)} ✕</button>`:''}<label class="search-pill">${ico('search','xs')}<input id="clSearch" placeholder="Search name, skill, BU…" value="${esc(CLV.q)}"></label></div>
      <div class="table-scroll">${peopleTable(base)}</div>`;
    CLV._people=base;
  } else if(S_==='bu'){
    const max=Math.max(1,...bus.map(x=>x[1]));
    detail=`<div class="cl-dh"><h3>Business Units</h3><span class="sub">Active + notice-period headcount · click a row to see its people</span></div>${bus.length?`<div class="table-scroll"><table class="roster-table roster-sum"><thead><tr><th>Business unit</th><th class="num">Headcount</th><th>Skills</th><th>Client managers</th></tr></thead><tbody>${
      bus.map(([b,n])=>{ const ppl=cur.filter(r=>String(r.d[I.bu]||'').trim()===b); const sk=cnt(ppl,I.skill), sp=cnt(ppl,I.spoc,true);
        return `<tr class="click-row" tabindex="0" data-cl-bu="${esc(b)}" title="Show the people in ${esc(b)}"><td><b>${ent('bu',b)}</b></td><td class="num"><div class="bar-cell"><span class="bar"><i style="width:${Math.round(n/max*100)}%"></i></span><b>${n}</b></div></td><td>${sk.slice(0,3).map(x=>esc(x[0])).join(', ')}${sk.length>3?` +${sk.length-3}`:''}</td><td>${sp.slice(0,3).map(x=>ent('spoc',x[0])).join(', ')||'–'}</td></tr>`; }).join('')}</tbody></table></div>`:emptyState('No business units recorded for current people.','chart')}`;
  } else if(S_==='revenue'){
    const byBU=I.bu>=0&&I.rev>=0?Object.entries(cur.reduce((o,r)=>{ const b=String(r.d[I.bu]||'').trim()||'Unassigned'; const g=o[b]=o[b]||{rev:0,mg:0,n:0}; g.rev+=clNum(r.v[I.rev]); g.mg+=I.mg>=0?clNum(r.v[I.mg]):0; g.n++; return o; },{})).sort((a,b)=>b[1].rev-a[1].rev):[];
    detail=rev==null?emptyState('All Emp Data has no Revenue column.','chart'):`<div class="cl-dh"><h3>Revenue & Margin <span class="stc stg-yellow">Estimate</span></h3><span class="grow"></span><button class="btn btn-ghost btn-xs" id="clRv">Open full Revenue & Margin →</button></div>
      <p class="cl-note">Sum of the Revenue and Margin columns in All Emp Data for current (Active + notice-period) people. This is an estimated monthly run-rate, not billed revenue.</p>
      <div class="cl-money"><div><span>Est. monthly revenue</span><b>${clRs(rev)}</b></div><div><span>Est. monthly margin</span><b>${mg==null?'—':clRs(mg)}</b></div><div><span>Margin %</span><b>${rev&&mg!=null?(Math.round(mg/rev*1000)/10)+'%':'—'}</b></div><div><span>People counted</span><b>${cur.length}</b></div></div>
      ${byBU.length?`<div class="table-scroll"><table class="roster-table"><thead><tr><th>Business unit</th><th class="num">People</th><th class="num">Est. revenue / month</th><th class="num">Est. margin / month</th><th class="num">Margin %</th></tr></thead><tbody>${byBU.map(([b,g])=>`<tr><td><b>${ent('bu',b)}</b></td><td class="num">${g.n}</td><td class="num">${clRs(g.rev)}</td><td class="num">${clRs(g.mg)}</td><td class="num">${g.rev?(Math.round(g.mg/g.rev*1000)/10)+'%':'–'}</td></tr>`).join('')}</tbody></table></div>`:''}`;
  } else if(S_==='reqs'){
    detail=`<div class="cl-dh"><h3>Requirements & Submissions</h3><span class="sub">${sub.reqs.length} requirements · ${sub.rows.length} profiles · active first</span><span class="grow"></span><button class="btn btn-ghost btn-xs" id="clSubs">Open in Submissions →</button></div>
      ${sub.rows.length?`<div class="ent-stages">${SUB_STAGE_ORDER.filter(k=>sub.stage[k]).map(k=>`<span class="stc stg-${SUB_STAGE_INFO[k].tone}">${esc(SUB_STAGE_INFO[k].label)} <b>${sub.stage[k]}</b></span>`).join('')}</div>
      <div class="table-scroll"><table class="roster-table"><thead><tr><th>Requirement</th>${C?'':'<th>Client</th>'}<th>Req status</th><th>SPOC</th><th>Last submission</th><th class="num">Profiles</th><th class="num">FBP</th><th class="num">In process</th><th class="num">Selected / Onb</th></tr></thead><tbody>${
        sub.reqs.slice(0,40).map(g=>`<tr class="click-row" tabindex="0" data-cl-req="${esc(g.k)}" title="Open ${esc(g.req)} in Submissions"><td><b>${esc(g.req)}</b></td>${C?'':`<td>${ent('client',g.client)}</td>`}<td><span class="stc stg-${REQ_TONE[g.rs]||'gray'}">${esc(g.rs)}</span></td><td>${entAny('spoc',g.spoc)||'–'}</td><td>${fmtD(g.last)}</td><td class="num">${g.n}</td><td class="num">${g.fbp||'–'}</td><td class="num">${g.proc||'–'}</td><td class="num">${g.sel||'–'}</td></tr>`).join('')}</tbody></table></div>`
      :emptyState(subs?'No submissions recorded for this client.':'Submissions could not be loaded.','doc')}`;
  } else {
    detail=`<div class="cl-dh"><h3>Tasks & Notes</h3><span class="sub">Open items from Tasks, Reminders, Meeting Register, Client Intelligence and My Activities</span></div><div id="clItems">${CLV.items&&CLV.itemsFor===C?'':'<div class="loader"><div class="blob"></div><div class="blob"></div><div class="blob"></div></div>'}</div>`;
  }

  $('#view').innerHTML=`
    <div class="cl-wrap fade-in">
      <aside class="clay cl-list" aria-label="Clients">
        <label class="search-pill cl-lsearch">${ico('search','xs')}<input id="clListQ" placeholder="Find a client…" value="${esc(CLV.listQ)}"></label>
        <button type="button" class="cl-item${!C?' sel':''}" data-cl-client=""><span class="cl-item-n">All clients</span><span class="cl-item-c">${m.rows.filter(isCur).length}</span></button>
        ${clients.filter(c=>!CLV.listQ||c.name.toLowerCase().includes(CLV.listQ.toLowerCase())).map(c=>`<button type="button" class="cl-item${C===c.name?' sel':''}" data-cl-client="${esc(c.name)}"><span class="cl-item-n">${esc(c.name)}</span><span class="cl-item-c${c.active+c.np?'':' zero'}" title="Active + notice period">${c.active+c.np}</span></button>`).join('')}
      </aside>
      <section class="cl-main">
        <div class="mod-head">${ico('folder','xl')}<div class="grow"><h2>${esc(C||'All clients')}</h2><p>${cur.length} current people · ${bus.length} business units · ${spocNames.length} client managers / SPOCs · ${sub.reqs.length} requirements</p></div>
          ${C?`<button class="btn btn-ghost" id="clProfile">Full profile →</button>`:''}${sheetBtn(m.sheet)}</div>
        <div class="cl-boxes">${CL_SECTIONS.map(box).join('')}</div>
        <div class="clay cl-detail">${detail}</div>
      </section>
    </div>`;

  // ---------- events ----------
  const V=$('#view');
  V.querySelectorAll('[data-cl-client]').forEach(b=>b.onclick=()=>{ CLV.client=b.dataset.clClient; store.set('cl.client',CLV.client); CLV.bu=''; CLV.q=''; renderClientsHub(); });
  $('#clListQ').oninput=e=>{ CLV.listQ=e.target.value; renderClientsHub(); const el=$('#clListQ'); el.focus(); el.setSelectionRange(el.value.length,el.value.length); };
  V.querySelectorAll('[data-cl-sec]').forEach(b=>b.onclick=()=>{ CLV.section=b.dataset.clSec; store.set('cl.section',CLV.section); renderClientsHub(); });
  if($('#clProfile')) $('#clProfile').onclick=()=>openEntity('client',C);
  V.querySelectorAll('[data-cl-status]').forEach(b=>b.onclick=()=>{ CLV.status=b.dataset.clStatus; renderClientsHub(); });
  if($('#clSearch')) $('#clSearch').oninput=e=>{ CLV.q=e.target.value; renderClientsHub(); const el=$('#clSearch'); el.focus(); el.setSelectionRange(el.value.length,el.value.length); };
  if(V.querySelector('[data-cl-clearbu]')) V.querySelector('[data-cl-clearbu]').onclick=()=>{ CLV.bu=''; renderClientsHub(); };
  V.querySelectorAll('[data-cl-bu]').forEach(tr=>{ const go2=()=>{ CLV.bu=tr.dataset.clBu; CLV.section='people'; CLV.status='current'; renderClientsHub(); }; tr.onclick=go2; tr.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); go2(); } }; });
  V.querySelectorAll('tr[data-row]').forEach(tr=>{ const open=()=>openRecord('employees',Number(tr.dataset.row)); tr.onclick=open; tr.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); open(); } }; });
  if($('#clAdd')) $('#clAdd').onclick=()=>openRecord('employees',null);
  if($('#clCsv')) $('#clCsv').onclick=()=>downloadCSV(['Name','Client','Business unit','Skill','Location','Client manager','Status','Client DOJ'], (CLV._people||[]).map(r=>[r.d[I.name],clientOf(r),r.d[I.bu]||'',r.d[I.skill]||'',I.loc>=0?r.d[I.loc]:'',I.spoc>=0?r.d[I.spoc]:'',r.d[I.st]||'',I.doj>=0?r.d[I.doj]:'']), `Revenue-Hub-${(C||'all-clients').replace(/[^\w]+/g,'_')}-resources.csv`);
  if($('#clRv')) $('#clRv').onclick=()=>{ S.rv.sel={client:C?[C]:[]}; S.rv.metric='revenue'; rvSave(); go({name:'revenue'}); };
  const toSubs=(k)=>{ Object.assign(SUBV,{client:C,req:k||'',reqStatus:'',period:'',stage:'',q:'',view:k?'list':'reqs'}); go({name:'submissions'}); };
  if($('#clSubs')) $('#clSubs').onclick=()=>toSubs('');
  V.querySelectorAll('[data-cl-req]').forEach(tr=>tr.onclick=()=>toSubs(tr.dataset.clReq));
  clLoadItems(C);
}

/* Open items (tasks, reminders, meetings, intelligence, activities) for the selected client. */
async function clLoadItems(client){
  const paint=()=>{
    if(!S.route||S.route.name!=='clients'||CLV.client!==client) return;
    const items=CLV.items||[], open=items.filter(x=>x.open);
    if($('#clTaskN')){ $('#clTaskN').textContent=open.length; }
    const box=$('#clItems'); if(!box) return;
    const today=new Date().toISOString().slice(0,10);
    const list=(open.length?open:items).sort((a,b)=>String(a.due||'9').localeCompare(String(b.due||'9')));
    box.innerHTML=list.length?`<div class="table-scroll"><table class="roster-table"><thead><tr><th>Item</th><th>Where</th>${client?'':'<th>Client</th>'}<th>Status</th><th>Due / date</th></tr></thead><tbody>${
      list.slice(0,40).map(x=>`<tr class="click-row" tabindex="0" data-cl-go="${x.route}"><td><b>${esc(x.title)}</b></td><td>${esc(x.label)}</td>${client?'':`<td>${ent('client',x.client)}</td>`}<td>${esc(x.status||'—')}</td><td>${esc(x.due||'—')}${x.open&&x.due&&x.due<today?' <span class="stc stg-pink">Overdue</span>':''}</td></tr>`).join('')}</tbody></table></div>${open.length?'':'<p class="cl-note">Nothing open — showing completed items.</p>'}`
      : emptyState(client?`No tasks or notes mention ${client} yet.`:'No tasks or notes yet.','check');
    box.querySelectorAll('[data-cl-go]').forEach(tr=>tr.onclick=()=>go({name:tr.dataset.clGo}));
  };
  if(CLV.items&&CLV.itemsFor===client){ paint(); return; }
  const low=client.toLowerCase();
  const sources=[['tasks','Tasks & Follow-ups'],['reminders','Reminders'],['meetings','Meeting Register'],['intelligence','Client Intelligence']];
  try{
    const res=await Promise.all(sources.map(([k])=>api('getHubRegister',k).then(d=>d.rows||[]).catch(()=>[])).concat([api('getActivities').then(d=>d.rows||[]).catch(()=>[])]));
    const items=[];
    res.forEach((rows,i)=>{ const label=i<4?sources[i][1]:'My Activities', route=i<4?sources[i][0]:'activities';
      rows.filter(r=>!client||String(r.Client||'').trim().toLowerCase()===low||Object.values(r).join(' ').toLowerCase().includes(low))
        .forEach(r=>items.push({label,route,client:String(r.Client||'').trim(),title:r.Task||r.Title||r.Topic||r['Activity Title']||'(untitled)',status:r.Status||'',due:r['Due Date']||r['Follow-up Date']||r['Next Review Date']||r['Activity Date']||'',open:!/complete|closed|cancel|dismiss|done/i.test(r.Status||'')})); });
    CLV.items=items; CLV.itemsFor=client;
  }catch(e){ CLV.items=[]; CLV.itemsFor=client; }
  paint();
}

/* ---------- Open the matching Google Sheet tab ---------- */
function sheetHref(name,gid){
  const a=(S.boot&&S.boot.app)||{}, tabs=a.tabs||{};
  const g=(gid!==undefined&&gid!==null&&gid!=='')?gid:tabs[name];
  if(!a.url) return '#';
  return a.url.split('#')[0]+(g!==undefined&&g!==null?'#gid='+g:'');
}
function rowHref(name,row){ const h=sheetHref(name); return h==='#'?h:h+(h.includes('#gid=')?'&':'#')+'range=A'+row+':'+row; }
function sheetBtn(name,gid){
  return `<a class="btn btn-ghost btn-sheet" href="${esc(sheetHref(name,gid))}" target="_blank" rel="noopener" title="Open the “${esc(name)}” tab in Google Sheets">${ico('cloud','xs')} Open in Sheet</a>`;
}
async function addResource(){
  if(!canEdit()){ toast('Your role can view but not add records','pink'); return; }
  try{
    if(!S.data.employees){ toast('Opening the new resource form…'); S.data.employees=prep(await api('getModuleData','employees')); }
    openRecord('employees',null);
  }catch(e){ toast(e.message||'Could not open the form','pink'); }
}

function prep(m){
  m.rows.forEach(r=> r._s = r.d.join(' \u0001 ').toLowerCase());
  return m;
}

function filteredRows(){
  const m=S.data[S.ui.key], q=S.ui.q.trim().toLowerCase();
  let rows=m.rows.filter(r=>{
    if(q && !q.split(/\s+/).every(t=>r._s.includes(t))) return false;
    for(const [i,v] of Object.entries(S.ui.filters)) if(v && r.d[i]!==v) return false;
    return true;
  });
  if(S.ui.sort){
    const {i,dir}=S.ui.sort, col=m.columns[i];
    rows=rows.slice().sort((a,b)=>{
      let x=a.v[i], y=b.v[i];
      if(col.type==='number'){ x=+x||0; y=+y||0; return (x-y)*dir; }
      return String(x).localeCompare(String(y),undefined,{numeric:true})*dir;
    });
  }
  return rows;
}

function renderTable(){
  const m=S.data[S.ui.key]; if(!m || !$('#tableScroll')) return;
  const rows=filteredRows(), cols=S.ui.cols.filter(i=>m.columns[i]);
  const pages=Math.max(1,Math.ceil(rows.length/S.ui.size));
  S.ui.page=Math.min(S.ui.page,pages-1);
  const slice=rows.slice(S.ui.page*S.ui.size,(S.ui.page+1)*S.ui.size);

  $('#tableScroll').innerHTML = rows.length ? `<table>
    <thead><tr>${cols.map(i=>`<th data-sort="${i}">${esc(m.columns[i].name)}${m.columns[i].computed?' <span title="Formula">ƒ</span>':''}<span class="arrow">${S.ui.sort&&S.ui.sort.i===i?(S.ui.sort.dir>0?'▲':'▼'):'↕'}</span></th>`).join('')}</tr></thead>
    <tbody>${slice.map(r=>`<tr data-row="${r.r}">${cols.map(i=>cell(m,r,i)).join('')}</tr>`).join('')}</tbody></table>`
    : emptyState('No records match your search or filters','search');

  $('#pager').innerHTML = `<span>Showing ${rows.length?S.ui.page*S.ui.size+1:0}–${Math.min(rows.length,(S.ui.page+1)*S.ui.size)} of ${rows.length}</span>
    <span class="btns"><button id="pgPrev" ${S.ui.page===0?'disabled':''}>‹</button><button disabled style="width:auto;padding:0 12px">${S.ui.page+1} / ${pages}</button><button id="pgNext" ${S.ui.page>=pages-1?'disabled':''}>›</button></span>`;
  if($('#pgPrev')) $('#pgPrev').onclick=()=>{ S.ui.page--; renderTable(); };
  if($('#pgNext')) $('#pgNext').onclick=()=>{ S.ui.page++; renderTable(); };
  document.querySelectorAll('th[data-sort]').forEach(th=> th.onclick=()=>{
    const i=+th.dataset.sort; S.ui.sort = S.ui.sort&&S.ui.sort.i===i ? (S.ui.sort.dir>0?{i,dir:-1}:null) : {i,dir:1}; renderTable();
  });
  document.querySelectorAll('tbody tr[data-row]').forEach(tr=> tr.onclick=()=>openRecord(S.ui.key, +tr.dataset.row));
}

function cell(m,r,i){
  const col=m.columns[i], d=r.d[i];
  if(i===m.titleCol) return `<td><div class="name-cell"><span class="ini" style="background:${hashColor(d)}">${esc(initials(d))}</span>${esc(d)}</div></td>`;
  if(i===m.statusCol) return `<td>${d?`<span class="chip t-${toneFor(d)}">${esc(d)}</span>`:''}</td>`;
  const cls=[col.type==='number'?'num':'', r.fx.includes(i)?'fx':''].join(' ');
  const et=entTypeForCol(col.name);
  return `<td class="${cls}" title="${esc(d)}">${et?entAny(et,d):esc(d)}</td>`;
}

function colPicker(){
  const old=$('.colpicker'); if(old){ old.remove(); return; }
  const m=S.data[S.ui.key], el=document.createElement('div');
  el.className='clay colpicker'; el.style.right='0'; el.style.top='48px';
  el.innerHTML=`<div style="display:flex;gap:6px;margin-bottom:8px"><button class="btn btn-ghost" data-all="1" style="padding:6px 10px">All</button><button class="btn btn-ghost" data-all="0" style="padding:6px 10px">Reset</button></div>`+
    m.columns.map(c=>`<label><input type="checkbox" value="${c.i}" ${S.ui.cols.includes(c.i)?'checked':''}> ${esc(c.name)} <span style="color:var(--ink-3);margin-left:auto">${c.letter}</span></label>`).join('');
  $('#colBtn').parentElement.appendChild(el);
  const apply=()=>{ store.set('cols.'+S.ui.key,S.ui.cols); renderTable(); };
  el.querySelectorAll('input').forEach(cb=> cb.onchange=()=>{
    S.ui.cols = [...el.querySelectorAll('input:checked')].map(x=>+x.value); apply();
  });
  el.querySelectorAll('[data-all]').forEach(b=> b.onclick=()=>{
    S.ui.cols = b.dataset.all==='1' ? m.columns.map(c=>c.i) : (m.defaultCols.length?m.defaultCols:m.columns.slice(0,9).map(c=>c.i));
    el.querySelectorAll('input').forEach(cb=> cb.checked=S.ui.cols.includes(+cb.value)); apply();
  });
}

function exportCSV(){
  const m=S.data[S.ui.key], cols=S.ui.cols, rows=filteredRows();
  const q=v=>`"${String(v==null?'':v).replace(/"/g,'""')}"`;
  const csv=[cols.map(i=>q(m.columns[i].name)).join(','), ...rows.map(r=>cols.map(i=>q(r.d[i])).join(','))].join('\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['﻿'+csv],{type:'text/csv'}));
  a.download=`${m.title.replace(/\s+/g,'_')}_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  toast(`Exported ${rows.length} rows`);
}

/* =====================================================================
   RECORD DRAWER (view / create / edit / delete)
   ===================================================================== */
function openRecord(key,rowNum){
  const m=S.data[key]; const rec=rowNum?m.rows.find(r=>r.r===rowNum):null;
  if(rowNum && !rec){ toast('Record not found — try Refresh','pink'); return; }
  const isNew=!rec;
  const title=isNew?`New ${m.title.replace(/s$/,'').toLowerCase()}`:(rec.d[m.titleCol]||`Row ${rec.r}`);
  const sub=isNew?`Adds a row to “${m.sheet}” · formulas fill automatically`:`${rec.d[m.subCol]||''} · row ${rec.r} in “${m.sheet}”`;

  const fieldHtml=m.columns.map(c=>{
    const locked = rec ? rec.fx.includes(c.i) : c.computed;
    const ro = canEdit() ? '' : ' readonly disabled';
    const id='f_'+c.i, wide=c.type==='longtext'?' wide':'';
    const raw = rec ? rec.v[c.i] : '';
    const disp = rec ? rec.d[c.i] : '';
    let input;
    if(locked) input=`<input class="input" readonly value="${esc(isNew?'Auto-calculated':disp)}">`;
    else if(c.type==='date') input=`<input class="input" type="date" id="${id}" value="${esc(raw)}"${ro}>`;
    else if(c.type==='number') input=`<input class="input" inputmode="decimal" id="${id}" value="${esc(raw)}"${ro}>`;
    else if(c.type==='longtext') input=`<textarea class="input" id="${id}"${ro}>${esc(raw)}</textarea>`;
    else input=`<input class="input" id="${id}" value="${esc(raw)}" ${c.options.length?`list="dl_${c.i}"`:''}${ro}>${c.options.length?`<datalist id="dl_${c.i}">${c.options.map(o=>`<option value="${esc(o)}">`).join('')}</datalist>`:''}`;
    return `<div class="field${wide}"><label>${esc(c.name)} ${locked?'<span class="lk">ƒ formula</span>':''}</label>${input}</div>`;
  }).join('');

  $('#drawer').innerHTML=`
    <div class="dr-head">
      ${rec&&m.titleCol>-1?`<span class="ini" style="width:52px;height:52px;border-radius:18px;font-size:16px;background:${hashColor(title)}">${esc(initials(title))}</span>`:ico(m.icon,'lg')}
      <div style="min-width:0"><h3>${esc(title)}</h3><p>${esc(sub)}</p>${rec?`<a class="row-link" target="_blank" rel="noopener" href="${esc(rowHref(m.sheet, rec.r))}">${ico('cloud','xs')} Open row ${rec.r} in Sheet</a>`:''}</div>
      <button class="close-x" id="drClose" aria-label="Close">×</button>
    </div>
    ${rec&&m.statusCol>-1&&rec.d[m.statusCol]?`<div style="padding:0 22px 10px"><span class="chip t-${toneFor(rec.d[m.statusCol])}">${esc(rec.d[m.statusCol])}</span></div>`:''}
    <div class="dr-body"><div class="fields">${fieldHtml}</div></div>
    <div class="dr-foot">
      ${rec&&canDelete()?`<button class="btn btn-pink" id="drDel">Delete</button>`:''}
      <span class="grow"></span>
      <button class="btn btn-ghost" id="drCancel">Cancel</button>
      ${canEdit()?`<button class="btn btn-primary" id="drSave">${isNew?'Create':'Save changes'}</button>`:''}
    </div>`;
  $('#scrim').hidden=false; requestAnimationFrame(()=>$('#drawer').classList.add('open'));
  $('#drClose').onclick=$('#drCancel').onclick=closeDrawer;

  if($('#drSave')) $('#drSave').onclick=async()=>{
    const values={};
    m.columns.forEach(c=>{
      const el=document.getElementById('f_'+c.i); if(!el) return;
      const orig = rec ? String(rec.v[c.i]??'') : '';
      if(el.value!==orig) values[c.i]=el.value;
    });
    if(!Object.keys(values).length){ toast('No changes to save'); return; }
    const btn=$('#drSave'); btn.disabled=true; btn.textContent='Saving…';
    try{
      await api('saveRecord', key, { row: rec?rec.r:null, values });
      toast(isNew?'Record created':'Changes saved');
      closeDrawer(); delete S.data[key]; S.dash=null;
      if(S.route&&S.route.name==='module') await showModule(key, S.ui.q); else go(S.route);
    }catch(e){ btn.disabled=false; btn.textContent=isNew?'Create':'Save changes'; }
  };

  if($('#drDel')) $('#drDel').onclick=async(e)=>{
    const b=e.currentTarget;
    if(!b.dataset.arm){ b.dataset.arm=1; b.textContent='Tap again to delete'; setTimeout(()=>{ if(b.isConnected){ delete b.dataset.arm; b.textContent='Delete'; } },3500); return; }
    b.disabled=true; b.textContent='Deleting…';
    try{
      await api('deleteRecord', key, rec.r);
      toast('Record deleted · logged in audit sheet');
      closeDrawer(); delete S.data[key]; S.dash=null;
      if(S.route&&S.route.name==='module') await showModule(key, S.ui.q); else go(S.route);
    }catch(err){ b.disabled=false; b.textContent='Delete'; }
  };
}

function closeDrawer(){
  $('#drawer').classList.remove('open'); $('#scrim').hidden=true;
}

/* =====================================================================
   MONTHLY CLOSURES — client onboardings only
   ===================================================================== */
const MC = {
  month: store.get('mc.month', String(new Date().getMonth()+1)),
  year: store.get('mc.year', String(new Date().getFullYear())),
  client: store.get('mc.client',''),
  view: 'summary'
};
const mcMonthNames=['January','February','March','April','May','June','July','August','September','October','November','December'];
function mcDate(v){
  if(!v) return null;
  const s=String(v).trim();
  const iso=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if(iso) return new Date(Number(iso[1]),Number(iso[2])-1,Number(iso[3]));
  const m=s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})$/);
  if(m){ const y=Number(m[3])<100?2000+Number(m[3]):Number(m[3]); return new Date(y,Number(m[2])-1,Number(m[1])); }
  const d=new Date(s); return isNaN(d)?null:d;
}
function mcCol(m,names){ const wanted=names.map(x=>x.toLowerCase()); return m.columns.findIndex(c=>wanted.includes(String(c.name).trim().toLowerCase())); }
function mcVal(m,row,names){ const i=mcCol(m,names); return i<0?'':row.d[i]||''; }
function mcInPeriod(v){ const d=mcDate(v); return !!d && d.getFullYear()===Number(MC.year) && d.getMonth()+1===Number(MC.month); }
function mcClientOk(v){ return !MC.client || String(v||'').trim()===MC.client; }
async function showMonthlyClosures(){
  $('#pageTitle').textContent='Monthly Closures';
  loading();
  try{ S.mcEmployees=prep(await api('getModuleData','employees')); S.data.employees=S.mcEmployees; }
  catch(e){ S.mcEmployees=null; }
  renderMonthlyClosures();
}
function renderMonthlyClosures(){
  const emp=S.mcEmployees;
  const allRows=emp?.rows||[];
  const clientNames=[...new Set(allRows.map(r=>mcVal(emp,r,['Client'])).filter(Boolean))].sort();
  const monthOptions=mcMonthNames.map((n,i)=>`<option value="${i+1}" ${Number(MC.month)===i+1?'selected':''}>${n}</option>`).join('');
  const years=[...new Set([String(new Date().getFullYear()),String(new Date().getFullYear()-1),String(new Date().getFullYear()+1),...allRows.map(r=>{const x=mcDate(mcVal(emp,r,['Client DOJ']));return x?String(x.getFullYear()):'';})].filter(Boolean))].sort().reverse();
  const yearOptions=years.map(y=>`<option value="${y}" ${String(MC.year)===y?'selected':''}>${y}</option>`).join('');
  const onboard=allRows.filter(r=>mcClientOk(mcVal(emp,r,['Client'])) && mcInPeriod(mcVal(emp,r,['Client DOJ'])));
  const filterBar=`<div class="toolbar fade-in"><label class="field"><span>Month</span><select class="select" id="mcMonth">${monthOptions}</select></label><label class="field"><span>Year</span><select class="select" id="mcYear">${yearOptions}</select></label><label class="field"><span>Client</span><select class="select" id="mcClient"><option value="">All Clients</option>${clientNames.map(c=>`<option value="${esc(c)}" ${MC.client===c?'selected':''}>${esc(c)}</option>`).join('')}</select></label></div>`;
  let content='';
  if(MC.view==='summary'){
    content=`<button type="button" class="clay kpi kpi-click mc-onboarding-kpi fade-in" id="mcOpenOnboardings" aria-label="Open ${onboard.length} client onboardings"><span class="kpi-top"><span class="kpi-label">Client Onboardings</span>${ico('user','lg')}</span><span class="kpi-value">${onboard.length}</span><span class="kpi-foot">Resources with Client DOJ in ${mcMonthNames[Number(MC.month)-1]} ${MC.year}</span><span class="kpi-hint">View employee list ${ico('arrow-right','xs')}</span></button>`;
  } else {
    const cols=[['Employee Name'],['Client'],['BU'],['Skill'],['Recruiter'],['Client Manager','SPOC'],['Client DOJ']].map(names=>({names,i:mcCol(emp||{columns:[]},names)})).filter(x=>x.i>=0);
    content=`<div class="clay card fade-in"><div class="card-h"><button type="button" class="btn btn-ghost" id="mcBack">${ico('arrow-left','xs')} Back</button><div class="grow"><h3>Client Onboardings</h3><div class="sub">${onboard.length} resources · ${mcMonthNames[Number(MC.month)-1]} ${MC.year}${MC.client?' · '+esc(MC.client):' · All Clients'}</div></div></div>${!emp?'<div class="empty">Unable to load employee records. Please refresh and try again.</div>':!onboard.length?'<div class="empty">No client onboardings found for this month and client selection.</div>':`<div class="table-scroll"><table><thead><tr>${cols.map(c=>`<th>${esc(emp.columns[c.i].name==='Client Manager'?'SPOC':emp.columns[c.i].name)}</th>`).join('')}</tr></thead><tbody>${onboard.map(r=>`<tr class="mc-resource-row" data-resource-row="${r.r}" tabindex="0" role="button" aria-label="Open ${esc(mcVal(emp,r,['Employee Name']))}">${cols.map(c=>`<td>${esc(r.d[c.i]||'—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`}</div>`;
  }
  $('#view').innerHTML=`<div class="mod-head fade-in">${ico('calendar','xl')}<div class="grow"><h2>Monthly Closures</h2><p>Track resources who actually started working with clients.</p></div><div class="row-actions"><button class="btn btn-ghost" id="mcRefresh">${ico('cloud','xs')} Refresh</button></div></div>${filterBar}<div id="mcContent">${content}</div>`;
  $('#mcMonth').onchange=e=>{MC.month=e.target.value;store.set('mc.month',MC.month);renderMonthlyClosures();};
  $('#mcYear').onchange=e=>{MC.year=e.target.value;store.set('mc.year',MC.year);renderMonthlyClosures();};
  $('#mcClient').onchange=e=>{MC.client=e.target.value;store.set('mc.client',MC.client);renderMonthlyClosures();};
  $('#mcRefresh').onclick=()=>showMonthlyClosures();
  if($('#mcOpenOnboardings')) $('#mcOpenOnboardings').onclick=()=>{MC.view='list';renderMonthlyClosures();};
  if($('#mcBack')) $('#mcBack').onclick=()=>{MC.view='summary';renderMonthlyClosures();};
  $('#view').querySelectorAll('[data-resource-row]').forEach(tr=>{
    const open=()=>openRecord('employees',Number(tr.dataset.resourceRow));
    tr.addEventListener('click',open);
    tr.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});
  });
}

/* =====================================================================
   ACTIVITY LOG
   ===================================================================== */
async function showAudit(){
  $('#pageTitle').textContent='Activity log'; loading();
  const log=await api('getAuditLog');
  $('#view').innerHTML=`
    <div class="mod-head fade-in">${ico('gear','xl')}<div class="grow"><h2>Activity log</h2><p>Every create, update and delete made through the app</p></div></div>
    <div class="clay card fade-in">${log.length?`<div class="list">${log.map(l=>`
      <div class="li" style="cursor:default">${ico(l.action==='DELETE'?'bell':l.action==='CREATE'?'check':'sliders','md')}
        <div class="grow"><div class="t">${esc(l.action)} · ${esc(l.sheet)} row ${esc(l.row)}</div><div class="s" title="${esc(l.details)}">${esc(l.user)} · ${esc(l.details)}</div></div>
        <span class="chip t-lavender">${esc(l.ts)}</span></div>`).join('')}</div>`:emptyState('No activity yet','chat')}</div>`;
}

/* =====================================================================
   REVENUE EXPLORER  (cascading multi-select filters + revenue | margin switch)
   Data comes from getRevenueView in Code.gs
   ===================================================================== */
S.rv = { sel: store.get('rvsel2', {}), metric: store.get('rvmetric2', 'revenue'), open: store.get('rvopen2', true), data: null, openKey: null };
function rvSave(){ const f=S.rv; store.set('rvsel2',f.sel); store.set('rvmetric2',f.metric); store.set('rvopen2',f.open); }

async function loadRevenueView(){
  const box=$('#rvBox'); if(!box) return;
  const f=S.rv;
  if(f.data) box.style.opacity='.55'; else box.innerHTML='<div class="loader"><div class="blob"></div><div class="blob"></div><div class="blob"></div></div>';
  try{ f.data = await api('getRevenueView', null, null, null, f.sel); }
  catch(e){ box.style.opacity=''; box.innerHTML = emptyState('Could not load the revenue view: '+((e&&e.message)||'error')+'. Check that the latest Code.gs is deployed as a new version.','chart'); return; }
  f.sel = f.data.sel; rvSave(); box.style.opacity='';
  renderRevenueView();
}

const rvSum = a => !a.length ? 'All' : a.length===1 ? a[0] : a[0]+' +'+(a.length-1);
const rvKey = a => [...a].sort().join('\u0001');
function rvVals(ms){ return [...ms.querySelectorAll('input[type=checkbox]:checked')].map(i=>i.value); }
function rvClose(ms){ ms.classList.remove('open'); ms.querySelector('.ms-pop').hidden=true; }
function rvApply(ms){
  const f=S.rv, key=ms.dataset.ms, vals=rvVals(ms);
  if(rvKey(vals)===rvKey(f.sel[key]||[])){ rvClose(ms); return false; }
  f.sel[key]=vals; loadRevenueView(); return true;
}
if(!window.__rvDoc){
  window.__rvDoc=true;
  document.addEventListener('click', e=>{
    const box=document.getElementById('rvBox'); if(!box) return;
    box.querySelectorAll('.ms.open').forEach(ms=>{ if(!ms.contains(e.target)) rvApply(ms); });
  });
}

function rvBars(list, metric, plain){
  if(!list || !list.length) return emptyState('No data for this selection','chart');
  const top=[...list].sort((a,b)=>b[metric]-a[metric]).slice(0,8);
  const max=Math.max(...top.map(x=>Math.abs(x[metric])),1);
  return `<div class="hbars">${top.map((x,i)=>`
    <div class="hbar"><span class="nm" title="${esc(x.name)}">${esc(x.name)}${x.headcount?` <span class="chip t-gray">${x.headcount}</span>`:''}</span>
      <div class="track"><div class="fill" style="background:${x[metric]<0?C.pink:PALETTE[i%PALETTE.length]}" data-w="${(Math.abs(x[metric])/max*100).toFixed(1)}%"></div></div>
      <span class="val">${plain?x[metric]:compact(x[metric])}</span></div>`).join('')}</div>`;
}

function rvEmpty(d, picked){
  const st=d.stats||{}, names=(picked.length?picked:Object.keys(st)).filter(n=>st[n]).slice(0,8);
  const why=s=>[s.noDate?s.noDate+' without a Client DOJ date':'', s.noRev?s.noRev+' with no Revenue/Margin':'', s.noEnd?s.noEnd+' inactive without a last working date':''].filter(Boolean).join(', ');
  const lines=names.map(n=>{ const s=st[n]; return `<div>${esc(n)}: ${s.used} of ${s.total} employees counted${why(s)?' — not counted: '+esc(why(s)):''}</div>`; }).join('');
  return `<div class="clay card fade-in rv-empty"><b>Nothing to show for this selection.</b><div class="sub">Try “Reset all filters”, or pick another year or month. A client only shows revenue once its employees have a Client DOJ date and Revenue/Margin in the sheet.</div>${lines?`<div class="sub" style="margin-top:8px">${lines}</div>`:''}</div>`;
}

const RV_GRAD=['linear-gradient(145deg,#6FA3FF,#3B63F0)','linear-gradient(145deg,#52E38C,#16B35F)','linear-gradient(145deg,#A892FF,#6A4DF0)','linear-gradient(145deg,#FFB067,#FF6A2B)','linear-gradient(145deg,#FF7BC8,#E0309F)'];

function rvPeople(list, noMoney){
  if(!list || !list.length) return emptyState('No resources for this selection','user');
  return `<div class="rv-search"><input class="input" id="rvq" type="search" placeholder="Search by name, BU, location or skill…"></div>
    <div class="list">${list.map(x=>`
      <div class="li rv-li" data-open="employees:${x.row}" data-q="${esc([x.name,x.client,x.bu,x.loc,x.skill].join(' ').toLowerCase())}">
        <span class="ini" style="background:${hashColor(x.name)}">${esc(initials(x.name))}</span>
        <div class="grow"><div class="t">${esc(x.name)}</div><div class="s">${[['client',x.client],['bu',x.bu],['loc',x.loc],['skill',x.skill]].filter(p=>p[1]).map(p=>ent(p[0],p[1])).join(' · ')}</div></div>
        ${noMoney?`<span class="chip ${String(x.status).toLowerCase()==='np'?'t-yellow':'t-mint'}">${esc(x.status||'—')}</span>`:`<div class="rv-vals"><b>${compact(x.revenue)}</b><span>margin ${compact(x.margin)}</span></div>`}</div>`).join('')}</div>`;
}
function rvSpocs(list, noMoney){
  if(!list || !list.length) return emptyState('No client managers found for this selection','chat');
  return `<div class="list">${list.map(x=>`
    <div class="li rv-li" data-spoc="${esc(x.name)}" role="button" tabindex="0">
      <span class="ini" style="background:${hashColor(x.name)}">${esc(initials(x.name))}</span>
      <div class="grow"><div class="t">${esc(x.name)} <span class="chip t-gray">${esc(x.client)}</span></div>
        <div class="s">${esc(x.bus.join(', ')||'No BU')} · ${x.count} resource${x.count===1?'':'s'}</div>
        <div class="s">${esc(x.names.slice(0,5).join(', '))}${x.names.length>5?' +'+(x.names.length-5)+' more':''}</div></div>
      ${noMoney?`<div class="rv-vals"><b>${x.count}</b><span>${x.count===1?'person':'people'}</span></div>`:`<div class="rv-vals"><b>${compact(x.revenue)}</b><span>team revenue</span></div>`}</div>`).join('')}</div>`;
}

function renderRevenueView(){
  const box=$('#rvBox'), f=S.rv, d=f.data; if(!box||!d) return;
  const RM = f.page==='resources';
  if(RM){ if(!['resources','bus','skills','spocs'].includes(f.metric)) f.metric='resources'; }
  else if(!['revenue','margin'].includes(f.metric)) f.metric='revenue';
  const m=f.metric, mv=m==='margin'?'margin':'revenue', k=d.kpi, sel=d.sel, fcs=d.facets;
  const pick=key=>sel[key]||[];
  const when=`${pick('month').length?pick('month').join(', '):'Full year'} ${pick('year').length?pick('year').join(', '):'(all years)'}`;
  const period=`${pick('client').length?pick('client').join(', '):'All clients'} · ${when}`;
  const active=fcs.filter(fc=>pick(fc.key).length && !(fc.key==='year' && pick('year').length===1 && pick('year')[0]===d.latestYear));
  const tiles=d.tiles||[], tot=tiles.reduce((a,t)=>({r:a.r+t.revenue,g:a.g+t.margin,h:a.h+t.headcount}),{r:0,g:0,h:0});

  const msField=fc=>{
    const s=pick(fc.key);
    return `<div class="ms" data-ms="${esc(fc.key)}"><span class="ms-l">${esc(fc.label)}</span>
      <button type="button" class="ms-btn${s.length?' has':''}" data-msb><span>${esc(rvSum(s))}</span><svg viewBox="0 0 24 24" width="16" height="16"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <div class="ms-pop" hidden>${fc.values.length>8?'<input class="ms-q" type="search" placeholder="Search…">':''}
        <div class="ms-list">${fc.values.map(v=>`<label class="ms-o"><input type="checkbox" value="${esc(v)}"${s.includes(v)?' checked':''}><span>${esc(v)}</span></label>`).join('')||'<div class="ms-none">No options</div>'}</div>
        <div class="ms-a"><span><button type="button" class="lnk" data-msall>Select all</button><button type="button" class="lnk" data-msnone>Clear</button></span><button type="button" class="btn btn-coral" data-msapply>Apply</button></div>
      </div></div>`;
  };
  const tile=(t,i)=>{
    const on=pick('client').includes(t.name), big=mv==='margin'?t.margin:t.revenue, small=mv==='margin'?'revenue '+compact(t.revenue):'margin '+compact(t.margin);
    return `<button type="button" class="clay rv-tile${on?' sel':''}${t.revenue===0?' zero':''}" data-tile="${esc(t.name)}">
      <span class="clay-ico md ic-folder" style="--tile:${RV_GRAD[i%RV_GRAD.length]}">${icon('folder')}</span>
      <b>${esc(t.name)}</b><span class="n">${compact(big)}</span><span class="sm">${t.headcount} resources · ${small}</span></button>`;
  };
  const mb=(key,label,icn,grad,sub)=>`<button type="button" class="clay rv-mb${m===key?' sel':''}" data-mb="${key}">
      <span class="clay-ico md ic-${icn}" style="--tile:${grad}">${icon(icn)}</span><b>${label}</b><span class="sm">${sub}</span></button>`;
  const kpi=(label,icn,value,foot,on)=>`
    <div class="clay kpi fade-in${on?' sel':''}"><div class="kpi-top"><span class="kpi-label">${label}</span>${ico(icn,'lg')}</div>
      <div class="kpi-value">${value}</div><div class="kpi-foot">${foot}</div></div>`;
  const card=(span,icn,title,sub,body)=>`<div class="clay card span-${span} fade-in"><div class="card-h">${ico(icn,'md')}<div class="grow"><h3>${title}</h3><div class="sub">${sub}</div></div></div>${body}</div>`;
  const hasSBU=d.bySBU.some(x=>x.name!=='Unassigned');
  const tr=d.trend.map(x=>({label:x.label, po:x.revenue, margin:x.margin, heads:x.heads}));
  const empty=(k.revenue===0 && !d.trend.length);

  let panel='';
  const ppl=d.resources||[];
  const countBy=key=>{ const o={}; ppl.forEach(p=>{ const v=p[key]||'Not set'; o[v]=(o[v]||0)+1; }); return Object.keys(o).map(n=>({name:n,n:o[n]})); };
  const stOf=p=>String(p.status||'').toLowerCase();
  const nAct=ppl.filter(p=>stOf(p)==='active').length, nNp=ppl.filter(p=>stOf(p)==='np').length;
  const uniq=key=>new Set(ppl.map(p=>p[key]).filter(Boolean)).size;
  const pl=(n,one,many)=>n+' '+(n===1?one:many);
  if(m==='resources') panel=card(12,'user','People',`${esc(period)} · ${ppl.length} people`,rvPeople(ppl,true));
  else if(m==='bus') panel=`<div class="grid rv-grid">${card(6,'dashboard','Headcount by business unit',esc(period),rvBars(countBy('bu'),'n',true))}${card(6,'cloud','Headcount by location',esc(period),rvBars(countBy('loc'),'n',true))}</div>`;
  else if(m==='skills') panel=`<div class="grid rv-grid">${card(6,'sliders','Headcount by skill',esc(period),rvBars(countBy('skill'),'n',true))}${card(6,'folder','Headcount by client',esc(period),rvBars(countBy('client'),'n',true))}</div>`;
  else if(m==='spocs') panel=card(12,'chat','SPOCs (client managers)',`${esc(period)} · ${(d.spocs||[]).length} contacts`,rvSpocs(d.spocs,RM));
  else panel=`
    ${empty?rvEmpty(d,pick('client')):''}
    <div class="kpis">
      ${kpi('Revenue','chart',compact(k.revenue),inr(k.revenue),m==='revenue')}
      ${kpi('Margin','check',compact(k.margin),inr(k.margin),m==='margin')}
      ${kpi('Margin %','dashboard',k.pct+'%','of revenue',false)}
      ${kpi('Consultants','user',k.heads,'billing in period',false)}
    </div>
    <div class="grid rv-grid">
      ${card(12,'chart','Monthly trend',esc(period),trendChart(tr))}
      ${d.byBU.length?card(6,'dashboard',`BU-wise ${mv}`,'Business unit',rvBars(d.byBU,mv)):''}
      ${d.byLoc.length?card(6,'cloud',`Location-wise ${mv}`,'Resource location',rvBars(d.byLoc,mv)):''}
      ${pick('client').length!==1?card(6,'folder',`Client-wise ${mv}`,'Clients',rvBars(d.byClient,mv)):''}
      ${hasSBU?card(6,'sliders',`Sub BU-wise ${mv}`,'Sub business unit',rvBars(d.bySBU,mv)):''}
      ${card(6,'user',`Top consultants by ${mv}`,'Top 8',rvBars(d.people,mv))}
    </div>`;

  const tileP=(t,i)=>{ const on=pick('client').includes(t.name);
    return `<button type="button" class="clay rv-tile${on?' sel':''}${t.headcount===0?' zero':''}" data-tile="${esc(t.name)}">
      <span class="clay-ico md ic-folder" style="--tile:${RV_GRAD[i%RV_GRAD.length]}">${icon('folder')}</span>
      <b>${esc(t.name)}</b><span class="n">${t.headcount}</span><span class="sm">${t.headcount===1?'person':'people'}</span></button>`; };
  const sumHtml = RM ? `
    <div class="clay rv-sum fade-in">
      <div class="rv-cap">Workforce · ${esc(when)}</div>
      <div class="r2"><div><div class="sm">People</div><div class="num big">${ppl.length}</div></div>
        <div class="right"><div class="sm">Active · Notice period</div><div class="num mid">${nAct} · ${nNp}</div></div></div>
      <div class="sm">${pl(uniq('client'),'client','clients')} · ${pl(uniq('bu'),'business unit','business units')} · ${pl(uniq('skill'),'skill','skills')} · ${pl(uniq('loc'),'location','locations')}</div>
    </div>
    <div class="rv-tiles">
      <button type="button" class="clay rv-tile${pick('client').length?'':' sel'}" data-tile="">
        <span class="clay-ico md ic-dashboard">${icon('dashboard')}</span><b>All clients</b><span class="n">${tot.h}</span><span class="sm">${tot.h===1?"person":"people"}</span></button>
      ${tiles.map(tileP).join('')}
    </div>` : '';
  const mbsHtml = RM ? `
      ${mb('resources','People','user',RV_GRAD[0],pl(ppl.length,'person','people'))}
      ${mb('bus','Business units','dashboard',RV_GRAD[2],pl(uniq('bu'),'BU','BUs')+' · '+pl(uniq('loc'),'location','locations'))}
      ${mb('skills','Skills','sliders',RV_GRAD[1],pl(uniq('skill'),'skill','skills'))}
      ${mb('spocs','Client managers','chat',RV_GRAD[4],pl((d.spocs||[]).length,'contact','contacts'))}` : `
      ${mb('revenue','Revenue','chart',RV_GRAD[2],compact(k.revenue))}
      ${mb('margin','Margin','check',RV_GRAD[1],k.pct+'% of revenue')}`;
  const restHtml = `
    <div class="clay rv-filters fade-in">
      <div class="rv-fh" data-toggle>
        ${ico('sliders','md')}
        <div class="grow"><b>Filters</b><div class="sub">${active.length?active.length+' active':'Options narrow as you select'}</div></div>
        <span class="rv-chev${f.open?' up':''}"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
      </div>
      <div class="rv-fp${f.open?' open':''}"><div class="rv-fpi">
        <div class="rv-fgrid">${fcs.map(msField).join('')}</div>
        <div class="rv-fa"><button class="btn btn-ghost" data-reset>Reset all filters</button></div>
      </div></div>
      ${active.length?`<div class="rv-chips">${active.map(fc=>`<button class="chip t-lavender" data-clear="${esc(fc.key)}">${esc(fc.label)}: ${esc(pick(fc.key).join(', '))} ✕</button>`).join('')}</div>`:''}
    </div>

    <div class="rv-top"><div><div class="rv-h">${esc(period)}</div>${d.note&&!RM?`<div class="rv-note">${esc(d.note)}</div>`:''}</div><div class="rv-actions">${RM&&canEdit()?'<button type="button" class="btn btn-mint" data-add-resource>＋ Add new resource</button>':''}${sheetBtn('All Emp Data')}</div></div>
    <div class="rv-mbs${RM?"":" two"}">${mbsHtml}
    </div>
    ${panel}`;
  box.innerHTML = RM ? sumHtml + restHtml : `
    <div class="clay rv-sum fade-in">
      <div class="rv-cap">All clients · ${esc(when)}</div>
      <div class="r2"><div><div class="sm">Revenue</div><div class="num big">${inr(tot.r)}</div></div>
        <div class="right"><div class="sm">Margin</div><div class="num mid pos">${inr(tot.g)}</div></div></div>
      <div class="sm">${tot.h} consultants · ${tot.r?Math.round(tot.g/tot.r*1000)/10:0}% margin</div>
    </div>
    <div class="rv-tiles">
      <button type="button" class="clay rv-tile${pick('client').length?'':' sel'}" data-tile="">
        <span class="clay-ico md ic-dashboard">${icon('dashboard')}</span><b>All clients</b><span class="n">${compact(mv==='margin'?tot.g:tot.r)}</span><span class="sm">${tot.h} resources</span></button>
      ${tiles.map(tile).join('')}
    </div>

${restHtml}`;

  box.onclick = e=>{
    const t=e.target;
    if(t.closest('[data-add-resource]')){ addResource(); return; }
    const spoc=t.closest('[data-spoc]'); if(spoc){ S.rv.sel.sp=[spoc.dataset.spoc]; rvSave(); loadRevenueView(); return; }
    const tl=t.closest('[data-tile]'); if(tl){ f.sel.client=tl.dataset.tile?[tl.dataset.tile]:[]; loadRevenueView(); return; }
    const mbt=t.closest('[data-mb]'); if(mbt){ f.metric=mbt.dataset.mb; rvSave(); renderRevenueView(); return; }
    if(t.closest('[data-toggle]')){
      f.open=!f.open; rvSave();
      box.querySelector('.rv-fp').classList.toggle('open',f.open);
      box.querySelector('.rv-chev').classList.toggle('up',f.open); return;
    }
    const ms=t.closest('.ms');
    if(t.closest('[data-msb]')){
      if(ms.classList.contains('open')){ rvApply(ms); return; }
      const other=[...box.querySelectorAll('.ms.open')].find(x=>x!==ms);
      if(other){ f.openKey=ms.dataset.ms; if(rvApply(other)) return; f.openKey=null; }
      ms.classList.add('open'); ms.querySelector('.ms-pop').hidden=false;
      const q=ms.querySelector('.ms-q'); if(q) q.focus(); return;
    }
    if(t.closest('[data-msall]')){ ms.querySelectorAll('.ms-o:not([hidden]) input').forEach(i=>i.checked=true); return; }
    if(t.closest('[data-msnone]')){ ms.querySelectorAll('input[type=checkbox]').forEach(i=>i.checked=false); return; }
    if(t.closest('[data-msapply]')){ rvApply(ms); return; }
    const clr=t.closest('[data-clear]'); if(clr){ f.sel[clr.dataset.clear]=[]; loadRevenueView(); return; }
    if(t.closest('[data-reset]')){ f.sel={}; loadRevenueView(); }
  };
  box.oninput = e=>{
    const q=e.target.closest('.ms-q');
    if(q){ const text=q.value.toLowerCase(); q.closest('.ms').querySelectorAll('.ms-o').forEach(o=>{ o.hidden=!o.textContent.toLowerCase().includes(text); }); return; }
    const rq=e.target.closest('#rvq');
    if(rq){ const text=rq.value.toLowerCase(); box.querySelectorAll('.rv-li').forEach(li=>{ li.hidden=!(li.dataset.q||'').includes(text); }); }
  };
  bindOpeners(box);
  if(f.openKey){
    const ms=box.querySelector('.ms[data-ms="'+f.openKey+'"]');
    if(ms){ ms.classList.add('open'); ms.querySelector('.ms-pop').hidden=false; }
    f.openKey=null;
  }
  requestAnimationFrame(()=>{
    box.querySelectorAll('[data-h]').forEach(el=>{ el.style.height=el.dataset.h; });
    box.querySelectorAll('[data-w]').forEach(el=>{ el.style.width=el.dataset.w; });
  });
}
