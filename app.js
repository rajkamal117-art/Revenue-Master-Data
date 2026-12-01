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
    const hr=new Date().getHours();
    $('#greetHi').textContent = (hr<12?'Good morning':hr<17?'Good afternoon':'Good evening') + ', ' + S.boot.user.name.split(' ')[0] + ' 👋';
    renderNav();
    go({name:'dashboard'});
  }catch(e){
    if($('#login').hidden) $('#view').innerHTML = emptyState('Could not load the app. Check API_URL in config.js and the sheet names in Code.gs.','lock');
  }
}

function bindChrome(){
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
  const core=[['dashboard','Dashboard','dashboard'],['clients','Clients','folder'],['revenue','Revenue & Margin','chart'],['resources','Resources','user'],['skills','Skills','sliders'],['spocs','SPOCs','chat'],['monthlyClosures','Monthly Closures','calendar']];
  $('#nav').innerHTML = core.map(([key,label,ic])=>`<button class="nav-item" data-nav="${key}">${ico(ic,'sm')}<span>${label}</span></button>`).join('')+
    `<div class="nav-label">Data management</div>`+
    mods.filter(m=>!['employees','recruitmentClosures','commercialClosures'].includes(m.key)).map(m=>`<button class="nav-item" data-nav="${m.key}">${ico(m.icon,'sm')}<span>${esc(m.title)}</span><span class="count">${m.count}</span></button>`).join('');
  $('#nav').querySelectorAll('[data-nav]').forEach(b=> b.onclick=()=>{
    const k=b.dataset.nav;
    if(['dashboard','clients','revenue','resources','skills','spocs','monthlyClosures'].includes(k)) go({name:k});
    else go({name:'module',key:k});
  });
}

function setActiveNav(){
  document.querySelectorAll('.nav-item').forEach(b=>{
    const k=b.dataset.nav||b.dataset.route;
    b.classList.toggle('active', (S.route.name==='module'&&k===S.route.key)||(S.route.name!=='module'&&k===S.route.name));
  });
}

function go(route){
  S.route=route; setActiveNav(); $('#sidebar').classList.remove('open');
  if(route.name!=='module') $('#globalSearch').value='';
  if(route.name==='dashboard') return showDashboard(true);
  if(['revenue','resources','skills','spocs'].includes(route.name)) return showAnalytics(route.name);
  if(route.name==='monthlyClosures') return showMonthlyClosures();
  if(route.name==='clients') return showClients();
  if(route.name==='module'){ if(!route.q) delete S.data[route.key]; return showModule(route.key, route.q, route.openRow); }
  if(route.name==='audit') return showAudit();
}
function loading(){ $('#view').innerHTML='<div class="loader"><div class="blob"></div><div class="blob"></div><div class="blob"></div></div>'; }
function emptyState(msg,icn){ return `<div class="empty">${ico(icn||'doc','xl')}<div>${esc(msg)}</div></div>`; }

/* =====================================================================
   DASHBOARD
   ===================================================================== */
async function showDashboard(force){
  $('#pageTitle').textContent='Dashboard';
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

  $('#view').innerHTML = `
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
            <div class="grow"><div class="t">${esc(r.name)}</div><div class="s">${esc(r.client)} · ${esc(r.skill)}</div></div>
            <span class="chip t-blue">${esc(r.date)}</span></div>`).join('') || emptyState('No recent joiners','user')}
        </div>
      </div>
    </div>`;

  requestAnimationFrame(()=> document.querySelectorAll('[data-h]').forEach(el=>{ el.style.height=el.dataset.h; }));
  requestAnimationFrame(()=> document.querySelectorAll('[data-w]').forEach(el=>{ el.style.width=el.dataset.w; }));
  bindOpeners($('#view'));
  $('#view').querySelectorAll('[data-dashboard-kpi]').forEach(el=>el.addEventListener('click',()=>openDashboardKpi(el.dataset.dashboardKpi)));
  $('#view').querySelectorAll('[data-bu]').forEach(el=>el.addEventListener('click',()=>{S.rv.sel={bu:[el.dataset.bu]};rvSave();go({name:'resources'});}));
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
  chart.querySelectorAll('[data-bu]').forEach(el=>el.addEventListener('click',()=>{S.rv.sel={client:client?[client]:[],bu:[el.dataset.bu],st:['Active','NP']};rvSave();go({name:'resources'});}));
}

function openDashboardKpi(key){
  if(key==='clients'){ go({name:'clients'}); return; }
  if(key==='all'){ go({name:'module',key:'employees'}); return; }
  S.rv.sel = {st:[key==='notice'?'NP':'Active']};
  rvSave();
  go({name:'resources'});
}

async function showAnalytics(section){
  const labels={revenue:'Revenue & Margin',resources:'Resources',skills:'Skills',spocs:'SPOCs'};
  $('#pageTitle').textContent=labels[section]||'Revenue';
  $('#view').innerHTML='<div id="rvBox" class="rv"></div>';
  if(section==='revenue') S.rv.metric='revenue';
  else if(section==='resources') S.rv.metric='resources';
  else if(section==='spocs') S.rv.metric='spocs';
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
  box.innerHTML=`<div class="mod-head">${ico('folder','xl')}<div class="grow"><h2>Clients</h2><p>Select a client to explore its BUs, locations and resources</p></div></div><div class="rv-tiles">${(d.tiles||[]).map((t,i)=>`<button class="clay rv-tile" data-client="${esc(t.name)}"><span class="clay-ico md ic-folder">${icon('folder')}</span><b>${esc(t.name)}</b><span class="n">${compact(t.revenue)}</span><span class="sm">${t.headcount} resources · margin ${compact(t.margin)}</span></button>`).join('')}</div>`;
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
  return `<td class="${cls}" title="${esc(d)}">${esc(d)}</td>`;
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
      <div style="min-width:0"><h3>${esc(title)}</h3><p>${esc(sub)}</p></div>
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
      await showModule(key, S.ui.q);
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
      await showModule(key, S.ui.q);
    }catch(err){ b.disabled=false; b.textContent='Delete'; }
  };
}

function closeDrawer(){
  $('#drawer').classList.remove('open'); $('#scrim').hidden=true;
}

/* =====================================================================
   MONTHLY CLOSURES — recruitment, onboarding, commercial and revenue
   ===================================================================== */
const MC = { month: store.get('mc.month', String(new Date().getMonth()===0?12:new Date().getMonth())), year: store.get('mc.year', String(new Date().getMonth()===0?new Date().getFullYear()-1:new Date().getFullYear())), client: store.get('mc.client',''), category: store.get('mc.category','all') };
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
function mcRow(label,value,sub){ return `<div class="clay kpi"><div class="kpi-top"><span class="kpi-label">${label}</span></div><div class="kpi-value">${value}</div><div class="kpi-foot">${sub||''}</div></div>`; }
async function showMonthlyClosures(){
  $('#pageTitle').textContent='Monthly Closures';
  loading();
  const available=(S.boot.modules||[]).map(x=>x.key);
  const jobs=[['employees',true],['recruitmentClosures',(S.boot.modules||[]).some(x=>x.key==='recruitmentClosures'&&x.available)],['commercialClosures',(S.boot.modules||[]).some(x=>x.key==='commercialClosures'&&x.available)]];
  const results={};
  for(const [key,on] of jobs){
    if(!on){ results[key]=null; continue; }
    try{ results[key]=prep(await api('getModuleData',key)); S.data[key]=results[key]; }
    catch(e){ results[key]=null; }
  }
  S.mcData=results;
  try{ S.mcRevenue=await api('getRevenueView', MC.client||null, String(MC.year), mcMonthNames[Number(MC.month)-1], {}); }catch(e){ S.mcRevenue=null; }
  renderMonthlyClosures();
}
function renderMonthlyClosures(){
  const d=S.mcData||{}, emp=d.employees, rec=d.recruitmentClosures, com=d.commercialClosures;
  const clientNames=[...new Set([...(emp?.rows||[]).map(r=>mcVal(emp,r,['Client'])),...(rec?.rows||[]).map(r=>mcVal(rec,r,['Client'])),...(com?.rows||[]).map(r=>mcVal(com,r,['Client']))].filter(Boolean))].sort();
  const monthOptions=mcMonthNames.map((n,i)=>`<option value="${i+1}" ${Number(MC.month)===i+1?'selected':''}>${n}</option>`).join('');
  const years=[...new Set([String(new Date().getFullYear()),String(new Date().getFullYear()-1),String(new Date().getFullYear()+1),...((emp?.rows||[]).map(r=>{const x=mcDate(mcVal(emp,r,['Client DOJ']));return x?String(x.getFullYear()):'';}))].filter(Boolean))].sort().reverse();
  const yearOptions=years.map(y=>`<option value="${y}" ${String(MC.year)===y?'selected':''}>${y}</option>`).join('');
  const empRows=(emp?.rows||[]).filter(r=>mcClientOk(mcVal(emp,r,['Client'])));
  const onboard=empRows.filter(r=>mcInPeriod(mcVal(emp,r,['Client DOJ'])));
  const recRows=(rec?.rows||[]).filter(r=>mcClientOk(mcVal(rec,r,['Client'])) && mcInPeriod(mcVal(rec,r,['Selection Date','Selected Date'])));
  const comRows=(com?.rows||[]).filter(r=>{ const st=String(mcVal(com,r,['Status'])||'').toLowerCase(); const closed=!st || /approved|signed|closed|completed|executed/.test(st); return closed && mcClientOk(mcVal(com,r,['Client'])) && mcInPeriod(mcVal(com,r,['Closure Date','Approval Date','Signed Date'])); });
  const categories=[['all','All'],['recruitment','Recruitment'],['onboarding','Onboardings'],['commercial','Commercial'],['revenue','Revenue']];
  const hasRec=!!rec, hasCom=!!com, revenue=S.mcRevenue||null;
  let detail='';
  if(MC.category==='recruitment') detail=mcTable(rec,recRows,[['Candidate Name'],['Position / Skill','Role'],['Client'],['BU'],['Recruiter'],['Client Manager','SPOC'],['Selection Date','Selected Date'],['Recruitment Status','Status']],'Recruitment tracker');
  else if(MC.category==='onboarding') detail=mcTable(emp,onboard,[['Employee Name'],['Client'],['BU'],['Skill'],['Recruiter'],['Client Manager'],['Client DOJ'],['Status']],'Employee onboarding details');
  else if(MC.category==='commercial') detail=mcTable(com,comRows,[['Client'],['BU'],['Closure Type'],['SOW Number','SOW #'],['PO Number','PO #'],['Closure Date','Approval Date','Signed Date'],['Contract Value'],['Currency'],['Status']],'Commercial closure details');
  else if(MC.category==='revenue') detail=`<div class="clay card"><b>Estimated revenue and margin contribution</b><p class="sub">Revenue: ${revenue?compact(revenue.kpi.revenue):'Unavailable'} · Margin: ${revenue?compact(revenue.kpi.margin):'Unavailable'} · ${esc(revenue?.note||'The existing sheet does not contain invoice-level actual billing history.')}</p><button class="btn btn-primary" id="mcGoRevenue">Open Revenue & Margin</button></div>`;
  else detail=`<div class="grid"><div class="clay card span-6"><h3>Recruitment selections</h3>${mcTable(rec,recRows,[['Candidate Name'],['Client'],['BU'],['Recruiter'],['Selection Date','Selected Date'],['Recruitment Status','Status']],'Recruitment tracker')}</div><div class="clay card span-6"><h3>Actual client onboardings</h3>${mcTable(emp,onboard,[['Employee Name'],['Client'],['BU'],['Recruiter'],['Client DOJ'],['Status']],'Employee onboarding details')}</div><div class="clay card span-12"><h3>Commercial closures</h3>${mcTable(com,comRows,[['Client'],['Closure Type'],['SOW Number','SOW #'],['PO Number','PO #'],['Closure Date','Approval Date','Signed Date'],['Contract Value'],['Status']],'Commercial closure details')}</div></div>`;
  const revenueFoot=revenue?`Estimated for ${mcMonthNames[Number(MC.month)-1]} ${MC.year}`:'Estimate unavailable';
  $('#view').innerHTML=`<div class="mod-head fade-in">${ico('calendar','xl')}<div class="grow"><h2>Monthly Closure Report</h2><p>Recruitment selections, actual client onboardings, commercial events and revenue contribution</p></div><div class="row-actions"><button class="btn btn-ghost" id="mcManageRecruitment">Manage Recruitment</button><button class="btn btn-ghost" id="mcManageCommercial">Manage Commercial</button><button class="btn btn-ghost" id="mcRefresh">${ico('cloud','xs')} Refresh</button></div></div>
    <div class="toolbar fade-in"><label class="field"><span>Month</span><select class="select" id="mcMonth">${monthOptions}</select></label><label class="field"><span>Year</span><select class="select" id="mcYear">${yearOptions}</select></label><label class="field"><span>Client</span><select class="select" id="mcClient"><option value="">All Clients</option>${clientNames.map(c=>`<option ${MC.client===c?'selected':''}>${esc(c)}</option>`).join('')}</select></label></div>
    <div class="kpis fade-in">${mcRow('Recruitment selections',rec?recRows.length:'—',rec?'Based on Selection Date':'Recruitment Tracker tab not configured')}${mcRow('Actual client onboardings',onboard.length,'Based on Client DOJ')}${mcRow('Commercial closures',com?comRows.length:'—',com?'Based on approved / signed closure date':'Commercial Register tab not configured')}${mcRow('Estimated revenue contribution',revenue?compact(revenue.kpi.revenue):'—',revenueFoot)}${mcRow('Estimated margin contribution',revenue?compact(revenue.kpi.margin):'—','Derived from existing Revenue and Margin fields')}</div>
    <div class="clay card fade-in"><div class="card-h"><div class="grow"><h3>Closure category</h3><div class="sub">Select a category to see the underlying records below</div></div></div><div class="seg" id="mcCats">${categories.map(([k,l])=>`<button type="button" data-mccat="${k}" class="${MC.category===k?'on':''}">${l}</button>`).join('')}</div></div>
    ${(!hasRec||!hasCom)?`<div class="clay card fade-in"><b>Tracker setup required</b><p class="sub">Create the Recruitment Tracker and Commercial Closure Register tabs using the headers in the included setup guide. Until then, those two categories remain unavailable; no closure values are assumed.</p></div>`:''}
    <div id="mcDetails" class="fade-in">${detail}</div>`;
  $('#mcMonth').onchange=e=>{MC.month=e.target.value;store.set('mc.month',MC.month);renderMonthlyClosures();};
  $('#mcYear').onchange=e=>{MC.year=e.target.value;store.set('mc.year',MC.year);renderMonthlyClosures();};
  $('#mcClient').onchange=e=>{MC.client=e.target.value;store.set('mc.client',MC.client);renderMonthlyClosures();};
  $('#mcCats').querySelectorAll('[data-mccat]').forEach(b=>b.onclick=()=>{MC.category=b.dataset.mccat;store.set('mc.category',MC.category);renderMonthlyClosures();});
  $('#mcRefresh').onclick=()=>showMonthlyClosures();
  $('#mcManageRecruitment').onclick=()=>go({name:'module',key:'recruitmentClosures'});
  $('#mcManageCommercial').onclick=()=>go({name:'module',key:'commercialClosures'});
  if($('#mcGoRevenue')) $('#mcGoRevenue').onclick=()=>go({name:'revenue'});
}
function mcTable(mod,rows,fields,title){
  if(!mod) return `<div class="empty">${esc(title)} is not configured yet. Add the tracker tab and redeploy the updated Code.gs.</div>`;
  const cols=fields.map(f=>mcCol(mod,f)).filter(i=>i>=0);
  if(!rows.length) return `<div class="empty">No ${esc(title.toLowerCase())} found for this month and client selection.</div>`;
  return `<div class="table-scroll"><table><thead><tr>${cols.map(i=>`<th>${esc(mod.columns[i].name)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${cols.map(i=>`<td>${esc(r.d[i]||'—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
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

function rvBars(list, metric){
  if(!list || !list.length) return emptyState('No data for this selection','chart');
  const top=[...list].sort((a,b)=>b[metric]-a[metric]).slice(0,8);
  const max=Math.max(...top.map(x=>Math.abs(x[metric])),1);
  return `<div class="hbars">${top.map((x,i)=>`
    <div class="hbar"><span class="nm" title="${esc(x.name)}">${esc(x.name)}${x.headcount?` <span class="chip t-gray">${x.headcount}</span>`:''}</span>
      <div class="track"><div class="fill" style="background:${x[metric]<0?C.pink:PALETTE[i%PALETTE.length]}" data-w="${(Math.abs(x[metric])/max*100).toFixed(1)}%"></div></div>
      <span class="val">${compact(x[metric])}</span></div>`).join('')}</div>`;
}

function rvEmpty(d, picked){
  const st=d.stats||{}, names=(picked.length?picked:Object.keys(st)).filter(n=>st[n]).slice(0,8);
  const why=s=>[s.noDate?s.noDate+' without a Client DOJ date':'', s.noRev?s.noRev+' with no Revenue/Margin':'', s.noEnd?s.noEnd+' inactive without a last working date':''].filter(Boolean).join(', ');
  const lines=names.map(n=>{ const s=st[n]; return `<div>${esc(n)}: ${s.used} of ${s.total} employees counted${why(s)?' — not counted: '+esc(why(s)):''}</div>`; }).join('');
  return `<div class="clay card fade-in rv-empty"><b>Nothing to show for this selection.</b><div class="sub">Try “Reset all filters”, or pick another year or month. A client only shows revenue once its employees have a Client DOJ date and Revenue/Margin in the sheet.</div>${lines?`<div class="sub" style="margin-top:8px">${lines}</div>`:''}</div>`;
}

const RV_GRAD=['linear-gradient(145deg,#6FA3FF,#3B63F0)','linear-gradient(145deg,#52E38C,#16B35F)','linear-gradient(145deg,#A892FF,#6A4DF0)','linear-gradient(145deg,#FFB067,#FF6A2B)','linear-gradient(145deg,#FF7BC8,#E0309F)'];

function rvPeople(list){
  if(!list || !list.length) return emptyState('No resources for this selection','user');
  return `<div class="rv-search"><input class="input" id="rvq" type="search" placeholder="Search by name, BU, location or skill…"></div>
    <div class="list">${list.map(x=>`
      <div class="li rv-li" data-open="employees:${x.row}" data-q="${esc([x.name,x.client,x.bu,x.loc,x.skill].join(' ').toLowerCase())}">
        <span class="ini" style="background:${hashColor(x.name)}">${esc(initials(x.name))}</span>
        <div class="grow"><div class="t">${esc(x.name)}</div><div class="s">${esc([x.client,x.bu,x.loc,x.skill].filter(Boolean).join(' · '))}</div></div>
        <div class="rv-vals"><b>${compact(x.revenue)}</b><span>margin ${compact(x.margin)}</span></div></div>`).join('')}</div>`;
}
function rvSpocs(list){
  if(!list || !list.length) return emptyState('No client managers found for this selection','chat');
  return `<div class="list">${list.map(x=>`
    <div class="li rv-li" data-spoc="${esc(x.name)}" role="button" tabindex="0">
      <span class="ini" style="background:${hashColor(x.name)}">${esc(initials(x.name))}</span>
      <div class="grow"><div class="t">${esc(x.name)} <span class="chip t-gray">${esc(x.client)}</span></div>
        <div class="s">${esc(x.bus.join(', ')||'No BU')} · ${x.count} resource${x.count===1?'':'s'}</div>
        <div class="s">${esc(x.names.slice(0,5).join(', '))}${x.names.length>5?' +'+(x.names.length-5)+' more':''}</div></div>
      <div class="rv-vals"><b>${compact(x.revenue)}</b><span>team revenue</span></div></div>`).join('')}</div>`;
}

function renderRevenueView(){
  const box=$('#rvBox'), f=S.rv, d=f.data; if(!box||!d) return;
  if(!['revenue','margin','resources','spocs'].includes(f.metric)) f.metric='revenue';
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
  if(m==='resources') panel=card(12,'user','Resources',`${esc(period)} · ${(d.resources||[]).length} people`,rvPeople(d.resources));
  else if(m==='spocs') panel=card(12,'chat','SPOCs (client managers)',`${esc(period)} · ${(d.spocs||[]).length} contacts`,rvSpocs(d.spocs));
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

  box.innerHTML = `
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

    <div class="rv-top"><div><div class="rv-h">${esc(period)}</div>${d.note?`<div class="rv-note">${esc(d.note)}</div>`:''}</div></div>
    <div class="rv-mbs">
      ${mb('revenue','Revenue','chart',RV_GRAD[2],compact(k.revenue))}
      ${mb('margin','Margin','check',RV_GRAD[1],k.pct+'% of revenue')}
      ${mb('resources','Resources','user',RV_GRAD[0],(d.resources||[]).length+' people')}
      ${mb('spocs','SPOCs','chat',RV_GRAD[4],(d.spocs||[]).length+' contacts')}
    </div>
    ${panel}`;

  box.onclick = e=>{
    const t=e.target;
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
