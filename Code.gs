// JEN HEPE backend. Paste this whole file into Google Sheets > Extensions > Apps Script.
// Change the secret word below to your own private word.
const SECRET = 'CHANGE-THIS-TO-YOUR-OWN-WORD';

const SCHEMA = {
  products: ['id','name','sku','cost','price','qty'],
  orders: ['id','date','cust','type','pid','name','qty','price','cost','st','reason'],
  infl: ['id','name','handle','pid','pname','cost','date','st','link'],
  tasks: ['id','kind','title','due','st'],
  cap: ['id','p','amount','date','note'],
  exp: ['id','cat','amount','by','date','note'],
  settings: ['key','value']
};

function tab_(n) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(n);
  if (!s) {
    s = ss.insertSheet(n);
    s.getRange('A:Z').setNumberFormat('@');
    s.getRange(1, 1, 1, SCHEMA[n].length).setValues([SCHEMA[n]]).setFontWeight('bold');
    s.setFrozenRows(1);
  }
  return s;
}

function put_(n, row, idk) {
  const s = tab_(n), cols = SCHEMA[n];
  const vals = cols.map(k => String(row[k] == null ? '' : row[k]));
  const last = s.getLastRow();
  if (last > 1) {
    const ids = s.getRange(2, 1, last - 1, 1).getValues();
    for (let i = 0; i < ids.length; i++) {
      if (String(ids[i][0]) === String(row[idk])) {
        s.getRange(i + 2, 1, 1, cols.length).setValues([vals]);
        return;
      }
    }
  }
  s.getRange(last + 1, 1, 1, cols.length).setValues([vals]);
}

function del_(n, id) {
  const s = tab_(n), last = s.getLastRow();
  if (last < 2) return;
  const ids = s.getRange(2, 1, last - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === String(id)) { s.deleteRow(i + 2); return; }
  }
}

function apply_(op) {
  if (op.t === 'set') { put_('settings', { key: op.k, value: op.v }, 'key'); return; }
  if (!SCHEMA[op.c] || op.c === 'settings') return;
  if (op.t === 'put') put_(op.c, op.row, 'id');
  if (op.t === 'del') del_(op.c, op.id);
}

function all_() {
  const out = {};
  Object.keys(SCHEMA).forEach(n => {
    const s = tab_(n), last = s.getLastRow();
    const rows = last > 1 ? s.getRange(2, 1, last - 1, SCHEMA[n].length).getValues() : [];
    if (n === 'settings') {
      out.settings = {};
      rows.forEach(r => { if (r[0] !== '') out.settings[r[0]] = String(r[1]); });
      return;
    }
    out[n] = rows.filter(r => r[0] !== '').map(r => {
      const o = {};
      SCHEMA[n].forEach((k, i) => { o[k] = r[i]; });
      return o;
    });
  });
  return out;
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput('JEN HEPE backend is running.');
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (x) { return out_({ error: 'bad request' }); }
  if (d.key !== SECRET) return out_({ error: 'bad key' });
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    (d.ops || []).forEach(apply_);
    return out_(all_());
  } finally {
    lock.releaseLock();
  }
}
