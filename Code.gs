/**
 * ============================================================================
 *  REVENUE HUB — Google Apps Script web app for "Revenue Master Data"
 *  Theme: soft pastel clay (3D) UI
 * ----------------------------------------------------------------------------
 *  BACKEND-ONLY version: this file is the JSON API. The front end
 *  (index.html, styles.css, app.js, config.js) is hosted on GitHub Pages /
 *  Cloudflare Pages and calls this script with fetch().
 *
 *  Deploy:  Extensions ▸ Apps Script (from the Google Sheet) → paste this file →
 *           Deploy ▸ New deployment ▸ Web app
 *             Execute as: Me      Who has access: Anyone
 *           Access is protected by the login below (sheet "App Users").
 * ============================================================================
 */

/* ------------------------------------------------------------------------- */
/*  CONFIGURATION                                                             */
/* ------------------------------------------------------------------------- */
const CONFIG = {
  APP_NAME: 'Revenue Hub',
  COMPANY: 'InitiateFirst',
  SPREADSHEET_ID: '',            // leave blank when the script is bound to the sheet
  AUDIT_SHEET: 'App Audit Log',  // created automatically on first write
  ALERT_WINDOW_DAYS: 45,         // look-ahead for PO end / LWD / rate revision alerts
  ALERT_LOOKBACK_DAYS: 15,       // keep showing items that lapsed this many days ago
  PO_LOW_BALANCE: 5000,          // flag active POs with a leftover balance below this
  TREND_MONTHS: 12,              // months shown in the revenue trend chart
  FRONTEND_URL: '',              // e.g. https://yourname.github.io/revenue-hub/ (used by the sheet menu)
  USERS_SHEET: 'App Users',      // who may log in (created by setup())
  SESSION_HOURS: 6,              // login session length (max 6 — CacheService limit)
  MAX_LOGIN_TRIES: 5,            // per email, per 15 minutes
  REQUIRE_LOGIN: false,          // false = no sign-in screen; everyone with the link gets OPEN_ACCESS_ROLE
  OPEN_ACCESS_ROLE: 'editor'     // 'viewer' (read only) | 'editor' (add/edit) | 'admin' (also delete)
};

/**
 * Each module = one tab of the workbook exposed as a screen in the app.
 * Field names refer to header text (case / extra-space insensitive).
 */
const MODULES = [
  { key: 'employees',    sheet: 'All Emp Data',    title: 'Employees',       icon: 'user',     tone: 'blue',
    desc: 'Consultant roster, billing, cost & margin', headerRow: 1,
    titleField: 'Employee Name', subField: 'Client', statusField: 'Status',
    filters: ['Status', 'Client', 'BU'],
    columns: ['Employee Name', 'Status', 'Client', 'BU', 'Skill', 'Client DOJ', 'Rate', 'Revenue', 'Cost to IF', 'Margin'] },

  { key: 'revenue',      sheet: 'Master Data',     title: 'Revenue Ledger',  icon: 'chart',    tone: 'lavender',
    desc: 'Monthly PO, salary, cost and margin per consultant', headerRow: 1,
    titleField: 'Consultant', subField: 'Client', filters: ['Client', 'Year', 'Month', 'BU'],
    columns: ['Client', 'Consultant', 'Month', 'Year', 'Project ID', 'PO', 'Salaries', 'Cost to IF', 'Margin', 'Delivery Manager'] },

  { key: 'relievings',   sheet: 'Relievings',      title: 'Relievings',      icon: 'send',     tone: 'pink',
    desc: 'Exits, extensions and asset handover', headerRow: 1,
    titleField: 'Name', subField: 'Client', statusField: 'Status', filters: ['Client', 'Status', 'BU'] },

  { key: 'poBalance',    sheet: 'PO Bal Sheet',    title: 'PO Balance',      icon: 'folder',   tone: 'mint',
    desc: 'PO utilisation and leftover balance', headerRow: 1,
    titleField: 'Employee Name', subField: 'Client', statusField: 'Status', filters: ['Client', 'BU', 'Status'],
    columns: ['Client', 'BU', 'Client Manager', 'Employee Name', 'PO #', 'Start Date', 'End Date', 'Rate/Hr', 'PO Cost', 'Utilised PO', 'Leftover PO Balance', 'Status'] },

  { key: 'poExtension',  sheet: 'PO Extension',    title: 'PO Extensions',   icon: 'calendar', tone: 'pink',
    desc: 'Upcoming PO end dates and follow-ups', headerRow: 1,
    titleField: 'Employee Name', subField: 'Client BU', statusField: 'Status', filters: ['Client', 'Client BU', 'Status'] },

  { key: 'rateRevision', sheet: 'Rate Revision',   title: 'Rate Revisions',  icon: 'sliders',  tone: 'blue',
    desc: 'Rate history and next revision dates', headerRow: 1,
    titleField: 'Name', subField: 'Client', statusField: 'Revision Status', filters: ['Client', 'BU', 'Currency', 'Revision Status'] },

  { key: 'laptops',      sheet: 'Laptop Sheet',    title: 'Laptops',         icon: 'lock',     tone: 'mint',
    desc: 'Laptop issue register', headerRow: 1,
    titleField: 'Name', subField: 'Client', statusField: 'Status', filters: ['Client', 'Status', 'Type'] },

  { key: 'targets',      sheet: 'Target FY 25-26', title: 'FY Targets',      icon: 'check',    tone: 'yellow',
    desc: 'Bookings & billing targets (INR Crores)', headerRow: 2,
    titleField: 'Clients', subField: 'Delivery Manager', filters: ['BD Manager', 'Delivery Manager'] },

  { key: 'manhattan',    sheet: 'Manhattan',       title: 'Manhattan Model', icon: 'doc',      tone: 'lavender',
    desc: 'PO revision & CTC impact model', headerRow: 3, maxCols: 15,
    titleField: 'Employee Name', subField: 'Skill', filters: ['Skill'] }
];

/* ------------------------------------------------------------------------- */
/*  JSON API — every request is a POST with a text/plain JSON body:            */
/*     { action: 'getDashboard', token: '…', args: [...] }                    */
/* ------------------------------------------------------------------------- */
let CURRENT_USER = null;

/** Actions the front end may call, and the minimum role required. */
const ACTIONS = {
  getBootstrap:  { fn: function () { return getBootstrap(); },                 role: 'viewer' },
  getDashboard:  { fn: function () { return getDashboard(); },                 role: 'viewer' },
  getRevenueView: { fn: function (a) { return getRevenueView(a[0], a[1], a[2], a[3]); }, role: 'viewer' },
  getModuleData: { fn: function (a) { return getModuleData(a[0]); },           role: 'viewer' },
  getAuditLog:   { fn: function () { return getAuditLog(); },                  role: 'viewer' },
  saveRecord:    { fn: function (a) { return saveRecord(a[0], a[1]); },        role: 'editor' },
  deleteRecord:  { fn: function (a) { return deleteRecord(a[0], a[1]); },      role: 'admin'  }
};
const ROLE_RANK = { viewer: 1, editor: 2, admin: 3 };

function doPost(e) {
  let req = {};
  try {
    req = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (req.action === 'login')  return json_({ ok: true, data: login_(req.email, req.password) });
    if (req.action === 'logout') { if (req.token) CacheService.getScriptCache().remove('s_' + req.token); return json_({ ok: true }); }
    if (req.action === 'ping')   return json_({ ok: true, data: 'pong' });

    const def = ACTIONS[req.action];
    if (!def) throw new Error('Unknown action: ' + req.action);
    CURRENT_USER = session_(req.token) ||
      (CONFIG.REQUIRE_LOGIN ? null : { email: 'open-access', name: 'Team', role: CONFIG.OPEN_ACCESS_ROLE });
    if (!CURRENT_USER) return json_({ ok: false, auth: true, error: 'Session expired — please sign in again.' });
    if (ROLE_RANK[CURRENT_USER.role] < ROLE_RANK[def.role]) {
      throw new Error('Your role (' + CURRENT_USER.role + ') cannot perform this action.');
    }
    return json_({ ok: true, data: def.fn(req.args || []) });
  } catch (err) {
    return json_({ ok: false, error: err && err.message ? err.message : String(err) });
  }
}

/** Opening the /exec URL in a browser just shows a health check. */
function doGet() {
  return json_({ ok: true, app: CONFIG.APP_NAME, message: 'API is running. Use the front-end site to sign in.' });
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ------------------------------------------------------------------------- */
/*  AUTH — users live in the "App Users" sheet                                */
/*  Columns: Email | Name | Role (admin/editor/viewer) | Active (Yes/No) |     */
/*           Set Password | Password Hash                                     */
/*  To add or reset a user: type a password in "Set Password". It is hashed    */
/*  and cleared automatically on the next login (or run hashPasswords()).     */
/* ------------------------------------------------------------------------- */
function login_(email, password) {
  email = clean_(email).toLowerCase();
  if (!email || !password) throw new Error('Enter your email and password.');
  const cache = CacheService.getScriptCache();
  const triesKey = 'try_' + email;
  const tries = Number(cache.get(triesKey) || 0);
  if (tries >= CONFIG.MAX_LOGIN_TRIES) throw new Error('Too many attempts. Try again in 15 minutes.');

  hashPasswords();
  const u = usersTable_().filter(function (x) { return x.email === email; })[0];
  const ok = u && u.active && u.hash && u.hash === hash_(email, password);
  if (!ok) {
    cache.put(triesKey, String(tries + 1), 900);
    throw new Error('Incorrect email or password.');
  }
  cache.remove(triesKey);
  const token = Utilities.getUuid() + Utilities.getUuid().replace(/-/g, '');
  const user = { email: u.email, name: u.name || prettyName_(u.email), role: u.role };
  cache.put('s_' + token, JSON.stringify(user), Math.min(6, CONFIG.SESSION_HOURS) * 3600);
  return { token: token, user: user };
}

function session_(token) {
  if (!token) return null;
  const s = CacheService.getScriptCache().get('s_' + token);
  return s ? JSON.parse(s) : null;
}

function usersSheet_() {
  const ss = getSS_();
  let sh = ss.getSheetByName(CONFIG.USERS_SHEET);
  if (!sh) {
    sh = ss.insertSheet(CONFIG.USERS_SHEET);
    sh.getRange(1, 1, 1, 6).setValues([['Email', 'Name', 'Role', 'Active', 'Set Password', 'Password Hash']])
      .setFontWeight('bold').setBackground('#E9E4F7');
    sh.setFrozenRows(1);
    sh.getRange('C2:C500').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['admin', 'editor', 'viewer']).build());
    sh.getRange('D2:D500').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(['Yes', 'No']).build());
  }
  return sh;
}

function usersTable_() {
  const sh = usersSheet_();
  if (sh.getLastRow() < 2) return [];
  return sh.getRange(2, 1, sh.getLastRow() - 1, 6).getValues().map(function (r, i) {
    return { row: i + 2, email: clean_(r[0]).toLowerCase(), name: clean_(r[1]),
             role: ROLE_RANK[norm_(r[2])] ? norm_(r[2]) : 'viewer',
             active: norm_(r[3]) !== 'no', plain: String(r[4] || ''), hash: String(r[5] || '') };
  }).filter(function (u) { return u.email; });
}

/** Hashes any password typed into "Set Password" and clears the plain text. */
function hashPasswords() {
  const sh = usersSheet_();
  usersTable_().forEach(function (u) {
    if (!u.plain) return;
    sh.getRange(u.row, 5, 1, 2).setValues([['', hash_(u.email, u.plain)]]);
  });
}

function hash_(email, password) {
  const props = PropertiesService.getScriptProperties();
  let pepper = props.getProperty('PEPPER');
  if (!pepper) { pepper = Utilities.getUuid(); props.setProperty('PEPPER', pepper); }
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, pepper + '|' + email + '|' + password, Utilities.Charset.UTF_8);
  return bytes.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}

/**
 * RUN ONCE from the editor (select "setup" ▸ Run).
 * Creates the "App Users" sheet and adds you as admin.
 * Then type your password in "Set Password" for your row.
 */
function setup() {
  const sh = usersSheet_();
  const me = (Session.getEffectiveUser().getEmail() || '').toLowerCase();
  if (me && !usersTable_().some(function (u) { return u.email === me; })) {
    sh.appendRow([me, prettyName_(me), 'admin', 'Yes', '', '']);
  }
  SpreadsheetApp.flush();
  Logger.log('Setup done. Open the "' + CONFIG.USERS_SHEET + '" tab and type a password in "Set Password" for each user.');
}

/* ------------------------------------------------------------------------- */
/*  SHEET MENU                                                                */
/* ------------------------------------------------------------------------- */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('✦ ' + CONFIG.APP_NAME)
    .addItem('Open app', 'openAppDialog')
    .addItem('Hash new passwords now', 'hashPasswords')
    .addToUi();
}

function openAppDialog() {
  const url = CONFIG.FRONTEND_URL;
  const html = url
    ? '<div style="font-family:Arial;padding:8px 4px"><p>Open <b>' + CONFIG.APP_NAME + '</b> in a new tab:</p>' +
      '<a href="' + url + '" target="_blank" style="display:inline-block;padding:10px 18px;border-radius:14px;' +
      'background:#8C9EE6;color:#fff;text-decoration:none;font-weight:700">Launch ' + CONFIG.APP_NAME + '</a></div>'
    : '<p style="font-family:Arial">Set CONFIG.FRONTEND_URL in Code.gs to your GitHub Pages address.</p>';
  SpreadsheetApp.getUi().showModalDialog(HtmlService.createHtmlOutput(html).setWidth(340).setHeight(140), CONFIG.APP_NAME);
}

/* ------------------------------------------------------------------------- */
/*  API IMPLEMENTATION                                                        */
/* ------------------------------------------------------------------------- */

/** App shell data: modules + current user. */
function getBootstrap() {
  const ss = getSS_();
  const u = CURRENT_USER || { email: '', name: 'Guest', role: 'viewer' };
  return {
    app: { name: CONFIG.APP_NAME, company: CONFIG.COMPANY, spreadsheet: ss.getName(), url: ss.getUrl() },
    user: u,
    requireLogin: CONFIG.REQUIRE_LOGIN,
    modules: MODULES.map(function (m) {
      const sh = ss.getSheetByName(m.sheet);
      return {
        key: m.key, title: m.title, icon: m.icon, tone: m.tone, desc: m.desc, sheet: m.sheet,
        available: !!sh,
        count: sh ? Math.max(0, sh.getLastRow() - (m.headerRow || 1)) : 0
      };
    })
  };
}

/** Full table for one module (headers, column meta, rows). */
function getModuleData(key) {
  const mod = getModule_(key);
  const t = readTable_(getSheet_(mod.sheet), mod);
  return {
    key: mod.key, title: mod.title, desc: mod.desc, icon: mod.icon, tone: mod.tone, sheet: mod.sheet,
    titleCol: findCol_(t.columns, mod.titleField),
    subCol: findCol_(t.columns, mod.subField),
    statusCol: findCol_(t.columns, mod.statusField),
    filterCols: (mod.filters || []).map(function (f) { return findCol_(t.columns, f); }).filter(function (i) { return i > -1; }),
    defaultCols: (mod.columns || []).map(function (f) { return findCol_(t.columns, f); }).filter(function (i) { return i > -1; }),
    columns: t.columns,
    rows: t.rows.map(function (r) { return { r: r.r, d: r.d, v: r.v, fx: r.fx }; })
  };
}

/**
 * Create or update a record.
 * payload = { row: <sheet row number | null for new>, values: { <colIndex>: <value> } }
 * Formula cells are never overwritten; on new rows formulas are copied from the row above.
 */
function saveRecord(key, payload) {
  const lock = LockService.getDocumentLock();
  lock.waitLock(20000);
  try {
    const mod = getModule_(key);
    const sh = getSheet_(mod.sheet);
    const t = readTable_(sh, mod);
    const nCols = t.columns.length;
    const isNew = !payload.row;
    let row = Number(payload.row);

    if (isNew) {
      row = Math.max(t.lastDataRow, mod.headerRow || 1) + 1;
      // Bring formula columns forward from the nearest row that has them.
      t.columns.forEach(function (c) {
        if (!c.computed) return;
        const src = formulaSourceRow_(t, c.i);
        if (src) sh.getRange(src, c.i + 1).copyTo(sh.getRange(row, c.i + 1), SpreadsheetApp.CopyPasteType.PASTE_FORMULA, false);
      });
    } else if (row <= (mod.headerRow || 1) || row > sh.getLastRow()) {
      throw new Error('Row ' + row + ' is outside the data range of "' + mod.sheet + '".');
    }

    const range = sh.getRange(row, 1, 1, nCols);
    const formulas = range.getFormulas()[0];
    const before = range.getDisplayValues()[0];
    const changes = [];

    Object.keys(payload.values || {}).forEach(function (k) {
      const i = Number(k);
      const col = t.columns[i];
      if (!col || formulas[i]) return;                 // never overwrite formulas
      const val = parseValue_(payload.values[k], col.type);
      const cell = sh.getRange(row, i + 1);
      cell.setValue(val);
      if (col.type === 'date' && val instanceof Date) cell.setNumberFormat('dd-mmm-yyyy');
      changes.push(col.name + ': "' + before[i] + '" → "' + payload.values[k] + '"');
    });

    SpreadsheetApp.flush();
    audit_(isNew ? 'CREATE' : 'UPDATE', mod.sheet, row, isNew ? JSON.stringify(payload.values) : changes.join(' | '));
    return { ok: true, row: row, isNew: isNew };
  } finally {
    lock.releaseLock();
  }
}

/** Delete a record (a snapshot is written to the audit log first). */
function deleteRecord(key, row) {
  const lock = LockService.getDocumentLock();
  lock.waitLock(20000);
  try {
    const mod = getModule_(key);
    const sh = getSheet_(mod.sheet);
    row = Number(row);
    if (row <= (mod.headerRow || 1) || row > sh.getLastRow()) throw new Error('Invalid row ' + row);
    const nCols = mod.maxCols || sh.getLastColumn();
    const snapshot = sh.getRange(row, 1, 1, nCols).getDisplayValues()[0];
    audit_('DELETE', mod.sheet, row, JSON.stringify(snapshot));
    sh.deleteRow(row);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

/** Dashboard compatibility endpoint. Reads only All Emp Data. */
function getDashboard() {
  const out = { generatedAt: new Date().toISOString(), kpis: {}, byClient: [], byBU: [], trend: [], targets: [], alerts: [], recent: [] };
  const emp = records_('employees');
  if (!emp) return out;
  const sum = function (arr, field) { return arr.reduce(function (a, r) { return a + num_(r.get(field)); }, 0); };
  const billable = emp.recs.filter(function (r) {
    const status = String(r.get('Status')).toLowerCase().trim();
    return status === 'active' || status === 'np';
  });
  const revenue = sum(billable, 'Revenue'), margin = sum(billable, 'Margin');
  out.kpis = {
    active: billable.filter(function (r) { return String(r.get('Status')).toLowerCase().trim() === 'active'; }).length,
    notice: billable.filter(function (r) { return String(r.get('Status')).toLowerCase().trim() === 'np'; }).length,
    totalEver: emp.recs.length, revenue: Math.round(revenue), margin: Math.round(margin),
    marginPct: revenue ? Math.round(margin / revenue * 1000) / 10 : 0,
    clients: unique_(billable.map(function (r) { return clean_(r.get('Client')); })).length
  };
  const byClient = groupBy_(billable, function (r) { return clean_(r.get('Client')) || 'Unassigned'; });
  out.byClient = Object.keys(byClient).map(function (k) {
    const g = byClient[k]; return { name: k, headcount: g.length, revenue: Math.round(sum(g, 'Revenue')), margin: Math.round(sum(g, 'Margin')) };
  }).sort(function (a, b) { return b.revenue - a.revenue; });
  const byBU = groupBy_(billable, function (r) { return clean_(r.get('BU')) || 'Unassigned'; });
  out.byBU = Object.keys(byBU).map(function (k) { return { name: k, headcount: byBU[k].length }; }).sort(function (a, b) { return b.headcount - a.headcount; });
  out.recent = billable.map(function (r) { return { r: r, d: asDate_(r.get('Client DOJ')) || asDate_(r.get('IF DOJ')) }; })
    .filter(function (x) { return x.d; }).sort(function (a, b) { return b.d - a.d; }).slice(0, 6)
    .map(function (x) { return { name: clean_(x.r.get('Employee Name')), client: clean_(x.r.get('Client')), skill: clean_(x.r.get('Skill')), date: fmtDate_(x.d), row: x.r.row }; });
  return out;
}

/* ------------------------------------------------------------------------- */
/*  REVENUE EXPLORER — built from the "All Emp Data" tab                      */
/*                                                                            */
/*  Each employee is counted in every month between Client DOJ and Client LWD */
/*  (still-active employees run to the end of the current month; inactive     */
/*  employees without a Client LWD use IF LWD). Part months are pro-rated by  */
/*  days. Revenue and Margin per month are the Revenue / Margin columns on    */
/*  the employee's row, so this is an ESTIMATE, not billed actuals.           */
/*                                                                            */
/*    client: 'All' or a client name                                          */
/*    year:   'All', '' (latest year in the data) or a number such as 2026    */
/*    month:  'All' / '' or a full month name such as 'April'                 */
/*    filters: { bu: 'IMS', loc: 'Pune', ... }  any key from RV_FILTERS       */
/*  To add another filter, add a line to RV_FILTERS with its column header.   */
/* ------------------------------------------------------------------------- */
const RV_SHEETS = ['All Emp Data'];
const RV_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const RV_FILTERS = [
  { key: 'st',  label: 'Status',           cols: ['status'] },
  { key: 'loc', label: 'Resource Location', cols: ['resource loc'] },
  { key: 'bul', label: 'BU - Location',    cols: ['bu - location'] },
  { key: 'bu',  label: 'BU',               cols: ['bu'] },
  { key: 'sb',  label: 'Sub BU',           cols: ['sub bu', 'sbu'] },     // appears automatically once the column exists
  { key: 'sk',  label: 'Skill',            cols: ['skill'] },
  { key: 'rc',  label: 'Recruiter',        cols: ['recruiter'] },
  { key: 'sp',  label: 'Client Manager',   cols: ['client manager'], multi: true },   // "A, B" counts for both A and B
  { key: 'bc',  label: 'Billing',          cols: ['billing'] },
  { key: 'jm',  label: 'Joining Month',    cols: ['month'] },
  { key: 'jy',  label: 'Joining Year',     cols: ['year'] },
  { key: 'n',   label: 'Employee',         cols: ['employee name'] }
];

function rv_col_(col, names) { for (let i = 0; i < names.length; i++) if (names[i] in col) return col[names[i]]; return -1; }
function rv_num_(x) { return typeof x === 'number' ? x : (parseFloat(String(x).replace(/,/g, '')) || 0); }
function rv_str_(x, d) { const s = String(x == null ? '' : x).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim(); return s || d; }
function rv_date_(x) { return (x instanceof Date && !isNaN(x)) ? x : null; }

/** Calls push(year, monthIndex, revenueShare, marginShare) for every month from s to e, pro-rated by days. */
function rv_expand_(s, e, rev, mg, push) {
  const sd = Date.UTC(s.getFullYear(), s.getMonth(), s.getDate()), ed = Date.UTC(e.getFullYear(), e.getMonth(), e.getDate());
  if (ed < sd) return;
  let y = s.getFullYear(), m = s.getMonth();
  const ey = e.getFullYear(), em = e.getMonth();
  while ((y < ey || (y === ey && m <= em)) && y < 2100) {
    const dim = new Date(y, m + 1, 0).getDate();
    const a = Math.max(sd, Date.UTC(y, m, 1)), b = Math.min(ed, Date.UTC(y, m, dim));
    if (b >= a) { const frac = ((b - a) / 86400000 + 1) / dim; push(y, m, rev * frac, mg * frac); }
    m++; if (m > 11) { m = 0; y++; }
  }
}

function getRevenueView(client, year, month, filters) {
  const ss = getSS_();
  let sh = null;
  RV_SHEETS.some(function (n) { sh = ss.getSheetByName(n); return !!sh; });
  if (!sh) throw new Error('Tab not found. Edit RV_SHEETS in Code.gs (currently: ' + RV_SHEETS.join(', ') + ')');
  const v = sh.getDataRange().getValues(), col = {};
  v[0].forEach(function (h, i) { const k = String(h).replace(/\u00a0/g, ' ').trim().toLowerCase(); if (!(k in col)) col[k] = i; });
  const iC = rv_col_(col, ['client']), iN = rv_col_(col, ['employee name']), iS = rv_col_(col, ['client doj']),
        iE = rv_col_(col, ['client lwd']), iE2 = rv_col_(col, ['if lwd']), iT = rv_col_(col, ['status']),
        iP = rv_col_(col, ['revenue']), iG = rv_col_(col, ['margin']);
  if (iC < 0 || iN < 0 || iS < 0 || iP < 0) throw new Error('"All Emp Data" needs Employee Name, Client, Client DOJ and Revenue columns');

  const defs = [];
  RV_FILTERS.forEach(function (d) {
    const i = rv_col_(col, d.cols);
    if (i >= 0) defs.push({ key: d.key, label: d.label, i: i, multi: !!d.multi });
  });

  // ---- one row per employee per month ----
  const now = new Date(), monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  const rows = [], info = {};
  let total = 0, used = 0, noDate = 0, noRev = 0, noEnd = 0, errRev = 0;
  v.slice(1).forEach(function (r, idx) {
    const name = rv_str_(r[iN], ''), c = rv_str_(r[iC], '');
    if (!name || !c) return;
    total++;
    const ci = info[c] = info[c] || { total: 0, used: 0, noDate: 0, noRev: 0, noEnd: 0 };
    ci.total++;
    const rev = rv_num_(r[iP]), mg = iG < 0 ? 0 : rv_num_(r[iG]);
    if (typeof r[iP] === 'string' && /^#/.test(r[iP])) errRev++;
    const s = rv_date_(r[iS]);
    if (!s) { noDate++; ci.noDate++; return; }
    if (!rev && !mg) { noRev++; ci.noRev++; return; }
    const status = iT < 0 ? '' : rv_str_(r[iT], '').toLowerCase();
    let e = rv_date_(r[iE]);
    if (!e) e = (status === 'active' || status === 'np') ? monthEnd : rv_date_(iE2 < 0 ? null : r[iE2]);
    if (!e) { noEnd++; ci.noEnd++; return; }
    const f = {};
    defs.forEach(function (d) {
      const raw = rv_str_(r[d.i], 'Unassigned');
      const list = d.multi ? raw.split(',').map(function (x) { return x.trim(); }).filter(Boolean) : [raw];
      f[d.key] = list.length ? list : ['Unassigned'];
    });
    let any = false;
    rv_expand_(s, e, rev, mg, function (y, m, rv, mv) { rows.push({ c: c, y: y, m: m, rev: rv, mg: mv, f: f, n: name, row: idx + 2, doj: s }); any = true; });
    if (any) { used++; ci.used++; }
  });

  // ---- filter dimensions (client, year, month + every column in RV_FILTERS) ----
  const dims = [
    { key: 'client', label: 'Client', get: function (r) { return [r.c]; } },
    { key: 'year',   label: 'Year',   get: function (r) { return [String(r.y)]; } },
    { key: 'month',  label: 'Month',  get: function (r) { return [RV_MONTHS[r.m]]; } }
  ].concat(defs.map(function (d) { return { key: d.key, label: d.label, get: function (r) { return r.f[d.key]; } }; }));

  // selections: arrays of strings. Empty = no restriction. (client/year/month also accepted as the first 3 arguments)
  const want = filters && typeof filters === 'object' ? filters : {};
  const asArr = function (x) {
    return (x == null || x === '' ? [] : (Array.isArray(x) ? x : [x])).map(String).filter(function (s) { return s && s !== 'All'; });
  };
  const req = {};
  dims.forEach(function (d) { req[d.key] = asArr(want[d.key]); });
  if (want.client === undefined) req.client = asArr(client);
  if (want.month === undefined) req.month = asArr(month);
  if (want.year === undefined) req.year = asArr(year);
  const yearGiven = want.year !== undefined || (year !== undefined && year !== null && year !== '');
  // A client-specific dashboard is always scoped to current workforce (Active + NP).
  // All Clients is the consolidated view and may include historical/inactive records.
  if (req.client.length && defs.some(function (d) { return d.key === 'st'; })) {
    const allowed = {};
    rows.forEach(function (r) {
      if (req.client.indexOf(r.c) < 0) return;
      const status = (r.f.st || []).map(function (x) { return String(x).toLowerCase(); });
      if (status.indexOf('active') >= 0 || status.indexOf('np') >= 0) (r.f.st || []).forEach(function (x) { allowed[x] = 1; });
    });
    req.st = Object.keys(allowed);
    if (!req.st.length) req.st = ['__NO_ACTIVE_RESOURCES__'];
  }
  let latest = 0; rows.forEach(function (r) { if (r.y > latest) latest = r.y; });
  if (!yearGiven && latest) req.year = [String(latest)];       // first load: default to the latest year in the data

  // ---- cascading options: a value is offered only if rows exist for it under the OTHER selections ----
  const passAll = function (r, skip) {
    for (let i = 0; i < dims.length; i++) {
      const d = dims[i], sel = req[d.key];
      const vals = d.get(r);
      if (req.client.length && d.key === 'st' && !vals.some(function (x) { return /^(active|np)$/i.test(String(x)); })) return false;
      if (d.key === skip || !sel.length) continue;
      let hit = false;
      for (let j = 0; j < vals.length; j++) if (sel.indexOf(vals[j]) >= 0) { hit = true; break; }
      if (!hit) return false;
    }
    return true;
  };
  // a selection must still exist under the selections of the filters listed before it (earlier filters win)
  dims.forEach(function (d, i) {
    if (i < 3 || !req[d.key].length || (d.key === 'st' && req.client.length)) return;
    const vals = {};
    rows.forEach(function (r) {
      for (let k = 0; k < i; k++) {
        const sel = req[dims[k].key];
        if (sel.length && !dims[k].get(r).some(function (x) { return sel.indexOf(x) >= 0; })) return;
      }
      d.get(r).forEach(function (x) { vals[x] = 1; });
    });
    req[d.key] = req[d.key].filter(function (x) { return vals[x]; });
  });
  // options offered: Client, Year and Month always show their full lists; the other filters narrow to what exists under the other selections
  const facets = {};
  dims.forEach(function (d) {
    const vals = {};
    if (d.key === 'client') rows.forEach(function (r) { if (passAll(r, 'client')) vals[r.c] = 1; }); // clients available under current status / other filters
    else if (d.key === 'month') RV_MONTHS.forEach(function (x) { vals[x] = 1; });                 // all 12 months
    else if (d.key === 'year') rows.forEach(function (r) { vals[String(r.y)] = 1; });             // every year with data
    else if (d.key === 'st' && req.client.length) {
      rows.forEach(function (r) {
        if (req.client.indexOf(r.c) < 0) return;
        (r.f.st || []).forEach(function (x) { if (/^(active|np)$/i.test(String(x))) vals[x] = 1; });
      });
    }
    else rows.forEach(function (r) { if (passAll(r, d.key)) d.get(r).forEach(function (x) { vals[x] = 1; }); });
    req[d.key].forEach(function (x) { if (x !== '__NO_ACTIVE_RESOURCES__') vals[x] = 1; });
    facets[d.key] = vals;
  });
  const sortVals = function (key, map) {
    const list = Object.keys(map);
    if (key === 'year') return list.sort(function (a, b) { return Number(b) - Number(a); });
    if (key === 'month') return list.sort(function (a, b) { return RV_MONTHS.indexOf(a) - RV_MONTHS.indexOf(b); });
    return list.sort(function (a, b) { return a.localeCompare(b); });
  };

  const base = rows.filter(function (r) { return passAll(r, 'month'); });   // trend ignores the month selection
  const cur = rows.filter(function (r) { return passAll(r, null); });

  function group(list, getKey) {
    const m = {};
    list.forEach(function (r) {
      const k = getKey(r), g = m[k] = m[k] || { name: k, revenue: 0, margin: 0, h: {} };
      g.revenue += r.rev; g.margin += r.mg; g.h[r.n] = 1;
    });
    return Object.keys(m).map(function (k) {
      const g = m[k];
      return { name: g.name, revenue: Math.round(g.revenue), margin: Math.round(g.margin), headcount: Object.keys(g.h).length };
    }).sort(function (a, b) { return b.revenue - a.revenue; });
  }
  const fk = function (key) { return function (r) { return r.f[key] ? r.f[key][0] : 'Unassigned'; }; };
  const hasDim = function (key) { return defs.some(function (d) { return d.key === key; }); };
  const tot = { revenue: 0, margin: 0 }, heads = {};
  cur.forEach(function (r) { tot.revenue += r.rev; tot.margin += r.mg; heads[r.n] = 1; });

  const tm = {};
  base.forEach(function (r) {
    const k = r.y * 100 + r.m;
    const g = tm[k] = tm[k] || { k: k, label: RV_MONTHS[r.m].slice(0, 3) + ' ' + String(r.y).slice(2), revenue: 0, margin: 0, h: {} };
    g.revenue += r.rev; g.margin += r.mg; g.h[r.n] = 1;
  });
  const trend = Object.keys(tm).map(Number).sort(function (a, b) { return a - b; }).map(function (k) {
    const g = tm[k];
    return { label: g.label, revenue: Math.round(g.revenue), margin: Math.round(g.margin), heads: Object.keys(g.h).length };
  });

  // ---- client tiles: every client, totals under all filters EXCEPT the client filter ----
  const tiles = group(rows.filter(function (r) { return passAll(r, 'client'); }), function (r) { return r.c; });
  // Preserve zero-resource client tiles only when no status filter is active.
  // When the user selects Active (or another status), hide clients with no matching employees.
  if (!req.st.length) Object.keys(info).forEach(function (c) {
    if (!tiles.some(function (t) { return t.name === c; })) tiles.push({ name: c, revenue: 0, margin: 0, headcount: 0 });
  });
  tiles.sort(function (a, b) { return (b.revenue - a.revenue) || a.name.localeCompare(b.name); });

  // ---- resources and SPOCs for the selected clients / period ----
  const first = function (f, k) { return f[k] ? f[k][0] : ''; };
  const rm = {}, sm = {};
  cur.forEach(function (r) {
    const p = rm[r.n + '|' + r.c] = rm[r.n + '|' + r.c] || { name: r.n, client: r.c, bu: first(r.f, 'bu'), loc: first(r.f, 'loc'),
      skill: first(r.f, 'sk'), status: first(r.f, 'st'), row: r.row, revenue: 0, margin: 0 };
    p.revenue += r.rev; p.margin += r.mg;
    (r.f.sp || []).forEach(function (n) {
      if (!n || n === 'Unassigned') return;
      const s = sm[n + '|' + r.c] = sm[n + '|' + r.c] || { name: n, client: r.c, bus: {}, who: {}, revenue: 0, margin: 0 };
      s.revenue += r.rev; s.margin += r.mg; s.who[r.n] = 1;
      const b = first(r.f, 'bu'); if (b && b !== 'Unassigned') s.bus[b] = 1;
    });
  });
  const resources = Object.keys(rm).map(function (k) {
    const p = rm[k]; p.revenue = Math.round(p.revenue); p.margin = Math.round(p.margin); return p;
  }).sort(function (a, b) { return b.revenue - a.revenue; }).slice(0, 400);
  const spocs = Object.keys(sm).map(function (k) {
    const s = sm[k];
    return { name: s.name, client: s.client, bus: Object.keys(s.bus), names: Object.keys(s.who), count: Object.keys(s.who).length,
             revenue: Math.round(s.revenue), margin: Math.round(s.margin) };
  }).sort(function (a, b) { return b.revenue - a.revenue; });

  const recentMap = {};
  cur.forEach(function (r) {
    const key = r.n + '|' + r.c;
    if (!recentMap[key] || r.doj > recentMap[key].doj) recentMap[key] = r;
  });
  const recent = Object.keys(recentMap).map(function (key) {
    const r = recentMap[key];
    return { name: r.n, client: r.c, skill: r.f.sk ? r.f.sk[0] : '', date: rv_date_(r.doj) ? Utilities.formatDate(r.doj, tz_(), 'dd MMM yyyy') : '',
             row: r.row, dojKey: rv_date_(r.doj) ? r.doj.getTime() : 0 };
  }).sort(function (a, b) { return b.dojKey - a.dojKey; }).slice(0, 6).map(function (r) {
    delete r.dojKey; return r;
  });

  return {
    tiles: tiles, resources: resources, spocs: spocs, recent: recent,
    facets: dims.map(function (d) { return { key: d.key, label: d.label, values: sortVals(d.key, facets[d.key]) }; }),
    sel: req,
    kpi: { revenue: Math.round(tot.revenue), margin: Math.round(tot.margin),
           pct: tot.revenue ? Math.round(tot.margin / tot.revenue * 1000) / 10 : 0, heads: Object.keys(heads).length },
    byClient: group(cur, function (r) { return r.c; }), byBU: hasDim('bu') ? group(cur, fk('bu')) : [],
    bySBU: hasDim('sb') ? group(cur, fk('sb')) : [], byLoc: hasDim('loc') ? group(cur, fk('loc')) : [],
    trend: trend, people: group(cur, function (r) { return r.n; }).slice(0, 15),
    latestYear: latest ? String(latest) : '',
    stats: info,
    note: (req.client.length
      ? 'Client view: Active + NP resources only. Revenue and Margin are estimated from joining / last-working dates and the current monthly values in All Emp Data.'
      : 'All Clients view: includes all statuses. Revenue and Margin are estimated from joining / last-working dates and the current monthly values in All Emp Data. ' + used + ' of ' + total + ' employees counted' +
        (noDate + noRev + noEnd ? ' — not counted: ' + [
          noDate ? noDate + ' without a Client DOJ date' : '',
          noRev ? noRev + ' with no Revenue/Margin' + (errRev ? ' (' + errRev + ' show an error such as #REF!)' : '') : '',
          noEnd ? noEnd + ' inactive without a last working date' : ''].filter(Boolean).join('; ') : '') + '.')
  };
}

/**
 * HEALTH CHECK - run once from the Apps Script editor: choose "diagnose" in the toolbar, click Run,
 * then open View > Logs (or the Execution log) and copy what it prints.
 */
function diagnose() {
  const ss = getSS_(), sh = ss.getSheetByName(RV_SHEETS[0]);
  if (!sh) { Logger.log('Tab "' + RV_SHEETS[0] + '" was not found. Tabs in this file: ' + ss.getSheets().map(function (x) { return x.getName(); }).join(', ')); return; }
  const v = sh.getDataRange().getValues(), col = {};
  v[0].forEach(function (h, i) { const k = String(h).replace(/\u00a0/g, ' ').trim().toLowerCase(); if (!(k in col)) col[k] = i; });
  Logger.log('Tab "%s": %s data rows, %s columns', sh.getName(), v.length - 1, v[0].length);
  const need = ['employee name', 'status', 'client', 'client doj', 'client lwd', 'if lwd', 'revenue', 'margin'];
  Logger.log('Missing headers: %s', need.filter(function (k) { return !(k in col); }).join(', ') || 'none');
  const g = function (r, k) { return k in col ? r[col[k]] : ''; };
  const per = {}, status = {};
  let errs = 0;
  v.slice(1).forEach(function (r) {
    const c = rv_str_(g(r, 'client'), '(blank client)'), st = rv_str_(g(r, 'status'), '(blank)');
    status[st] = (status[st] || 0) + 1;
    const p = per[c] = per[c] || { rows: 0, active: 0, doj: 0, rev: 0, err: 0 };
    p.rows++;
    if (/^(active|np)$/i.test(st)) p.active++;
    if (rv_date_(g(r, 'client doj'))) p.doj++;
    const rv = g(r, 'revenue');
    if (typeof rv === 'string' && /^#/.test(rv)) { p.err++; errs++; } else if (rv_num_(rv) > 0) p.rev++;
  });
  Logger.log('Status counts: %s', JSON.stringify(status));
  Object.keys(per).sort().forEach(function (c) {
    const p = per[c];
    Logger.log('%s -> rows %s | Active/NP %s | with Client DOJ %s | Revenue > 0: %s | Revenue errors: %s', c, p.rows, p.active, p.doj, p.rev, p.err);
  });
  Logger.log('Revenue cells showing an error (#REF!, #VALUE! ...): %s', errs);
  const act = v.slice(1).filter(function (r) { return /^(active|np)$/i.test(rv_str_(g(r, 'status'), '')); }).slice(0, 3);
  act.forEach(function (r) {
    Logger.log('Sample active row: %s | %s | DOJ=%s | LWD=%s | Revenue=%s | Margin=%s', g(r, 'employee name'), g(r, 'client'), g(r, 'client doj'), g(r, 'client lwd'), g(r, 'revenue'), g(r, 'margin'));
  });
  try { const r = getRevenueView(null, null, null, {}); Logger.log('Explorer result -> revenue %s, margin %s, consultants %s. %s', r.kpi.revenue, r.kpi.margin, r.kpi.heads, r.note); }
  catch (e) { Logger.log('Explorer error: %s', e.message); }
}
/* ------------------------------------------------------------------------- */
/*  SHEET READING HELPERS                                                     */
/* ------------------------------------------------------------------------- */
function getSS_() {
  return CONFIG.SPREADSHEET_ID ? SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
}

/**
 * Time zone used for every date. Some sheets converted from Excel report an
 * empty time zone, which makes Utilities.formatDate fail with
 * "Invalid argument: timeZone", so fall back to the script's, then IST.
 */
let TZ_CACHE_ = null;
function tz_() {
  if (TZ_CACHE_) return TZ_CACHE_;
  let tz = '';
  try { tz = getSS_().getSpreadsheetTimeZone(); } catch (e) {}
  if (!tz) { try { tz = Session.getScriptTimeZone(); } catch (e) {} }
  TZ_CACHE_ = tz || 'Asia/Kolkata';
  return TZ_CACHE_;
}

function getSheet_(name) {
  const sh = getSS_().getSheetByName(name);
  if (!sh) throw new Error('Sheet "' + name + '" was not found. Check MODULES in Code.gs.');
  return sh;
}

function getModule_(key) {
  const m = MODULES.filter(function (x) { return x.key === key; })[0];
  if (!m) throw new Error('Unknown module: ' + key);
  return m;
}

/** Reads a tab into { columns, rows, lastDataRow } with type detection. */
function readTable_(sh, mod) {
  const tz = tz_();
  const hr = mod.headerRow || 1;
  const lastRow = sh.getLastRow();
  let lastCol = mod.maxCols || sh.getLastColumn();
  if (lastCol < 1) return { columns: [], rows: [], lastDataRow: hr };

  const headerVals = sh.getRange(hr, 1, 1, lastCol).getValues()[0];
  while (lastCol > 1 && isBlank_(headerVals[lastCol - 1])) lastCol--;

  const n = Math.max(0, lastRow - hr);
  let values = [], display = [], formulas = [];
  if (n > 0) {
    const rg = sh.getRange(hr + 1, 1, n, lastCol);
    values = rg.getValues();
    display = rg.getDisplayValues();
    formulas = rg.getFormulas();
  }

  const columns = [];
  for (let c = 0; c < lastCol; c++) {
    let nDate = 0, nNum = 0, nTxt = 0, nFx = 0, nonBlank = 0;
    const counts = {};
    for (let r = 0; r < values.length; r++) {
      const v = values[r][c];
      if (formulas[r][c]) nFx++;
      if (isBlank_(v)) continue;
      nonBlank++;
      if (v instanceof Date) nDate++;
      else if (typeof v === 'number') nNum++;
      else nTxt++;
      const key = clean_(display[r][c]);
      counts[key] = (counts[key] || 0) + 1;
    }
    let type = 'text';
    if (nDate && nDate >= nNum && nDate >= nTxt) type = 'date';
    else if (nNum && nNum >= nTxt) type = 'number';
    const name = headerText_(headerVals[c], tz) || ('Column ' + colLetter_(c + 1));
    if (/remark|comment|note/i.test(name)) type = 'longtext';
    const opts = Object.keys(counts);
    columns.push({
      i: c,
      name: name,
      letter: colLetter_(c + 1),
      type: type,
      // formula-driven column: ≥10% of rows hold a formula (ignores one-off overrides)
      computed: nFx >= Math.max(2, values.length * 0.1),
      options: (type === 'text' && opts.length > 0 && opts.length <= 40 && nonBlank > opts.length) ? opts.sort() : []
    });
  }

  const rows = [];
  let lastDataRow = hr;
  for (let r = 0; r < values.length; r++) {
    const d = display[r].map(clean_);
    if (d.every(function (x) { return x === ''; })) continue;
    lastDataRow = hr + 1 + r;
    const fx = [];
    for (let c = 0; c < lastCol; c++) if (formulas[r][c]) fx.push(c);
    rows.push({
      r: hr + 1 + r,
      d: d,
      v: values[r].map(function (v) { return serialize_(v, tz); }),
      raw: values[r],
      fx: fx
    });
  }
  return { columns: columns, rows: rows, lastDataRow: lastDataRow };
}

/** Rows as objects with get('Header Name') access on raw values. */
function records_(key) {
  const mod = getModule_(key);
  const sh = getSS_().getSheetByName(mod.sheet);
  if (!sh) return null;
  const t = readTable_(sh, mod);
  const idx = {};
  t.columns.forEach(function (c) { const k = norm_(c.name); if (!(k in idx)) idx[k] = c.i; });
  return {
    columns: t.columns,
    recs: t.rows.map(function (row) {
      return { row: row.r, get: function (name) { const i = idx[norm_(name)]; return i === undefined ? '' : row.raw[i]; } };
    })
  };
}

function findCol_(columns, name) {
  if (!name) return -1;
  const n = norm_(name);
  for (let i = 0; i < columns.length; i++) if (norm_(columns[i].name) === n) return i;
  return -1;
}

function formulaSourceRow_(t, colIndex) {
  for (let i = t.rows.length - 1; i >= 0; i--) if (t.rows[i].fx.indexOf(colIndex) > -1) return t.rows[i].r;
  return null;
}

/* ------------------------------------------------------------------------- */
/*  AUDIT LOG                                                                 */
/* ------------------------------------------------------------------------- */
function audit_(action, sheetName, row, details) {
  const ss = getSS_();
  let sh = ss.getSheetByName(CONFIG.AUDIT_SHEET);
  if (!sh) {
    sh = ss.insertSheet(CONFIG.AUDIT_SHEET);
    sh.appendRow(['Timestamp', 'User', 'Action', 'Sheet', 'Row', 'Details']);
    sh.getRange('A1:F1').setFontWeight('bold').setBackground('#E9E4F7');
    sh.setFrozenRows(1);
  }
  sh.appendRow([new Date(), (CURRENT_USER && CURRENT_USER.email) || 'unknown', action, sheetName, row, String(details).slice(0, 45000)]);
}

/** Last 50 audit entries, newest first. */
function getAuditLog() {
  const sh = getSS_().getSheetByName(CONFIG.AUDIT_SHEET);
  if (!sh || sh.getLastRow() < 2) return [];
  const n = Math.min(50, sh.getLastRow() - 1);
  const tz = tz_();
  return sh.getRange(sh.getLastRow() - n + 1, 1, n, 6).getValues().reverse().map(function (r) {
    return { ts: r[0] instanceof Date ? Utilities.formatDate(r[0], tz, 'dd MMM yyyy, HH:mm') : String(r[0]),
             user: r[1], action: r[2], sheet: r[3], row: r[4], details: String(r[5]).slice(0, 300) };
  });
}

/* ------------------------------------------------------------------------- */
/*  SMALL UTILITIES                                                           */
/* ------------------------------------------------------------------------- */
const MONTHS_ = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function clean_(v) {
  if (v === null || v === undefined) return '';
  return String(v).replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}
function norm_(v) { return clean_(v).toLowerCase(); }
function isBlank_(v) { return clean_(v instanceof Date ? 'd' : v) === ''; }

function num_(v) {
  if (typeof v === 'number') return v;
  const n = parseFloat(clean_(v).replace(/[,$₹\s]/g, ''));
  return isNaN(n) ? 0 : n;
}

function asDate_(v) {
  if (v instanceof Date && !isNaN(v)) return v;
  return null;
}

function startOfDay_(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; }

function fmtDate_(d) {
  return Utilities.formatDate(d, tz_(), 'dd MMM yyyy');
}

function serialize_(v, tz) {
  if (v instanceof Date) return isNaN(v) ? '' : Utilities.formatDate(v, tz, 'yyyy-MM-dd');
  if (typeof v === 'number' || typeof v === 'boolean') return v;
  return clean_(v);
}

function parseValue_(v, type) {
  if (v === null || v === undefined || v === '') return '';
  if (type === 'date' && /^\d{4}-\d{2}-\d{2}$/.test(v)) {
    const p = v.split('-').map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  if (type === 'number') {
    const n = Number(String(v).replace(/,/g, ''));
    return isNaN(n) ? v : n;
  }
  return v;
}

function headerText_(h, tz) {
  if (h instanceof Date) return Utilities.formatDate(h, tz, 'MMM-yy');
  return clean_(h);
}

function colLetter_(n) {
  let s = '';
  while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
  return s;
}

function monthIndex_(v) {
  const s = norm_(v).slice(0, 3);
  return MONTHS_.map(function (m) { return m.toLowerCase(); }).indexOf(s);
}

function unique_(arr) { return arr.filter(function (v, i, a) { return v && a.indexOf(v) === i; }); }

function groupBy_(arr, fn) {
  return arr.reduce(function (acc, x) { const k = fn(x); (acc[k] = acc[k] || []).push(x); return acc; }, {});
}

/** "Target FY 25-26" → 2025 ; falls back to the current fiscal year. */
function fyStartFromSheet_() {
  const m = /(\d{2})\s*-\s*(\d{2})/.exec(getModule_('targets').sheet);
  if (m) return 2000 + Number(m[1]);
  const now = new Date();
  return now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;
}

function prettyName_(email) {
  return email.split('@')[0].split(/[._-]/).map(function (p) { return p.charAt(0).toUpperCase() + p.slice(1); }).join(' ');
}
