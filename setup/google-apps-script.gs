/**
 * PM SHRI Govt. Higher Secondary School, Gumma — Website backend (Google Sheets + Drive)
 *
 * ONE-TIME SETUP:
 *  1. Choose "setup" in the toolbar function list and press ▶ Run. Allow the permissions.
 *  2. Deploy → New deployment → type "Web app" → Execute as: Me → Who has access: Anyone → Deploy.
 *  3. Copy the Web app URL (ends with /exec) and put it in config.js on the website.
 *  4. Open the website's Staff Login page: the first time, it asks you to create the first login.
 */

const TABLES = {
  notices: ["id","date","tag","heading","title","summary","subject","body","signed_by","attachment_url","table_data","is_new","popup","popup_until","visible","created_at","updated_at","updated_by","show_until"],
  gallery: ["id","src","caption","size","sort","visible","created_at","album"],
  staff:   ["id","name","designation","subject","sort","created_at","photo"],
  users:   ["username","salt","hash","created_at","email"],
  achievements: ["id","title","detail","year","icon","sort","visible","created_at"],
  events:  ["id","date","end_date","title","type","detail","visible","created_at"],
  downloads: ["id","title","category","file_url","date","visible","created_at"],
  videos:  ["id","title","youtube","date","sort","visible","created_at"],
  showcase: ["id","title","category","description","image","student","class_name","date","visible","created_at"],
  alumni:  ["id","name","batch","occupation","place","message","approved","created_at"],
  settings: ["id","key","value","created_at"]
};
const CONTENT_TABLES = ["notices","gallery","staff","achievements","events","downloads","videos","showcase","alumni","settings"];
const SCHOOL_EMAIL = "headmastergumma@gmail.com"; // gets password-reset codes for logins that have no email of their own
const BOOL = ["is_new","popup","visible","approved"], JSONF = ["table_data"], INT = ["sort"];
const SEED = {
 "notices": [
  {
   "date": "2026-12-21",
   "tag": "Holiday",
   "heading": "IMPORTANT NOTICE",
   "title": "Christmas Holidays from 22.12.2026 to 31.12.2026 — Classes I to X suspended; Classes XI & XII continue",
   "summary": "Christmas Holidays (with Visitor's Holiday on 22.12.2026) from 22.12.2026 to 31.12.2026. Classes I–X suspended; Classes XI and XII continue as per timetable.",
   "subject": "Declaration of Christmas Holidays from 22.12.2026 to 31.12.2026 and suspension of classes for Classes I to X – Reg.",
   "body": "In pursuance of the Office Order No. 7387 dated 21.12.2026 issued by the District Education Officer, Gajapati, regarding prefixing of Visitor's Holiday with Christmas Holidays, it is hereby notified to all concerned that the scheduled Christmas Holidays from *23.12.2026 to 31.12.2026* shall be prefixed with one Visitor's Holiday on *22.12.2026*, as the said Visitor's Holiday has not been availed during the current calendar year.\n\nAccordingly, the Christmas Holidays shall be observed from *22nd December 2026 to 31st December 2026*.\n\nThe following instructions are hereby issued for strict compliance:\n\n1. *Classes I to X:* All regular classes for students of Classes I to X shall remain suspended from 22.12.2026 to 31.12.2026 on account of the Christmas Holidays.\n\n2. *Classes XI and XII:* Higher Secondary classes (Classes XI and XII) shall continue as per their prescribed timetable and academic schedule. The students and concerned teachers must attend classes accordingly.\n\n3. *Government and Official Duties:* All teaching and non-teaching staff are hereby instructed that, during the above holiday period, if any Government duty, Census-related duty, official training, emergency work or any other urgent Government assignment is entrusted to them by the Government or competent higher authorities, they must attend and discharge the assigned responsibilities without fail, as per the instructions issued from time to time.\n\n4. *Communication and Availability:* All staff members must remain in regular contact with the Headmaster/competent higher authorities and remain available for any official communication or instructions regarding Government work or other urgent official assignments during the holiday period.\n\nAll concerned are directed to take note of the above instructions and ensure strict compliance.",
   "signed_by": "*By Order of the Headmaster-cum-Principal*\n\n*A. Ravi Kumar*\nPrincipal-cum-Headmaster\nPM SHRI Government Higher Secondary School, Gumma\nGajapati, Odisha",
   "attachment_url": "",
   "table_data": "",
   "is_new": true,
   "popup": true,
   "popup_until": "2026-12-31",
   "visible": true
  },
  {
   "date": "2026-12-21",
   "tag": "Exam",
   "heading": "NOTICE",
   "title": "Class XII (Arts) Internal Examination 2026 — 22.12.2026 to 24.12.2026 (two shifts daily)",
   "summary": "Internal Examination 2026 for Class XII (Arts) from 22/12/2026 to 24/12/2026 on the school premises, in two shifts each day. See the full timetable.",
   "subject": "Internal Examination 2026 – Class XII (Arts)",
   "body": "All students of *Class XII (Arts)* are informed that the *Internal Examination 2026* will be held from *22/12/2026 to 24/12/2026* on the school premises. Exams will be held in *two shifts* each day, as per the timetable below.",
   "signed_by": "*Principal-cum-Headmaster*\nPM SHRI Government Higher Secondary School, Gumma",
   "attachment_url": "",
   "table_data": {
    "head": [
     "Date",
     "Day",
     "Morning Shift<br>(10:20 AM – 11:05 AM)",
     "Afternoon Shift<br>(12:00 PM – 12:45 PM)"
    ],
    "rows": [
     [
      "22/12/2026",
      "Tuesday",
      "MIL (Odia)",
      "History"
     ],
     [
      "23/12/2026",
      "Wednesday",
      "English",
      "Political Science"
     ],
     [
      "24/12/2026",
      "Thursday",
      "Economics",
      "Optional Odia"
     ]
    ]
   },
   "is_new": true,
   "popup": false,
   "popup_until": "",
   "visible": true
  },
  {
   "date": "2026-12-21",
   "tag": "Teachers",
   "heading": "IMPORTANT INSTRUCTION TO ALL CONCERNED TEACHERS",
   "title": "PRAYAS Special Classes for Class X to be held daily from 21.12.2026 — instruction to all concerned teachers",
   "summary": "All concerned subject teachers must conduct the PRAYAS Special Classes for Class X daily as per the approved weekly timetable, with immediate effect from 21.12.2026.",
   "subject": "Strict Compliance with the Scheduled PRAYAS Special Classes for Class X with Immediate Effect.",
   "body": "All the concerned subject teachers are hereby instructed to conduct the *PRAYAS Special Classes for Class X* regularly on a daily basis, strictly as per the approved weekly timetable and schedule, with immediate effect, i.e., *from today onwards (21.12.2026)*.\n\nAll teachers assigned to the respective subjects must ensure that the scheduled classes are conducted without fail, maintain punctuality, and provide effective academic guidance and examination-oriented preparation to the students for the forthcoming Annual HSC Board Examination.\n\nNo scheduled class shall be cancelled or left unattended without prior permission from the undersigned.\n\n*Strict compliance is expected from all concerned teachers.*",
   "signed_by": "*Principal-cum-Headmaster*\nPM SHRI Government Higher Secondary School, Gumma",
   "attachment_url": "",
   "table_data": "",
   "is_new": true,
   "popup": false,
   "popup_until": "",
   "visible": true
  },
  {
   "date": "2026-12-21",
   "tag": "General",
   "heading": "IMPORTANT NOTICE",
   "title": "Our school website is now live",
   "summary": "Our school now has its own website. Notices and events will be posted here.",
   "subject": "",
   "body": "",
   "signed_by": "",
   "attachment_url": "",
   "table_data": "",
   "is_new": false,
   "popup": false,
   "popup_until": "",
   "visible": true
  }
 ],
 "gallery": [
  {
   "src": "images/main-building.jpg",
   "caption": "Main school building",
   "size": "wide",
   "sort": 1,
   "visible": true
  },
  {
   "src": "images/scouts.jpg",
   "caption": "Scouts on Independence Day",
   "size": "tall",
   "sort": 2,
   "visible": true
  },
  {
   "src": "images/campus-garden.jpg",
   "caption": "School garden and campus",
   "size": "",
   "sort": 3,
   "visible": true
  },
  {
   "src": "images/assembly.jpg",
   "caption": "Students at the school assembly",
   "size": "wide",
   "sort": 4,
   "visible": true
  },
  {
   "src": "images/sports-kabaddi.jpg",
   "caption": "Kabaddi match on the school ground",
   "size": "",
   "sort": 5,
   "visible": true
  },
  {
   "src": "images/campus-playground.jpg",
   "caption": "Evening games on the playground",
   "size": "wide",
   "sort": 6,
   "visible": true
  },
  {
   "src": "images/main-gate.jpg",
   "caption": "School main gate",
   "size": "wide",
   "sort": 7,
   "visible": true
  }
 ],
 "staff": [
  {
   "name": "Ampolu Ravi Kumar",
   "designation": "Principal-cum-Headmaster",
   "subject": "M.Sc., B.Ed., M.A. (Education), M.Sc. (Psychology)",
   "sort": 1
  },
  {
   "name": "Rakesh Kumar Panda",
   "designation": "Robotic Trainer",
   "subject": "Robotics",
   "sort": 2
  }
 ]
};

/* ------------------------------ setup ------------------------------ */
function setup() {
  const P = PropertiesService.getScriptProperties();
  let ss;
  if (P.getProperty("SHEET_ID")) ss = SpreadsheetApp.openById(P.getProperty("SHEET_ID"));
  else { ss = SpreadsheetApp.create("PM SHRI Gumma — Website Data"); P.setProperty("SHEET_ID", ss.getId()); }
  if (!P.getProperty("FOLDER_ID")) P.setProperty("FOLDER_ID", DriveApp.createFolder("PM SHRI Gumma — Website Uploads").getId());
  Object.keys(TABLES).forEach(function (t) {
    let sh = ss.getSheetByName(t);
    if (!sh) sh = ss.insertSheet(t);
    sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns()).setNumberFormat("@");
    sh.getRange(1, 1, 1, TABLES[t].length).setValues([TABLES[t]]).setFontWeight("bold").setBackground("#e8f3ec");
    sh.setFrozenRows(1);
  });
  const def = ss.getSheetByName("Sheet1"); if (def && ss.getSheets().length > 1) ss.deleteSheet(def);
  if (readTable_("notices").length === 0 && readTable_("gallery").length === 0) {
    SEED.notices.forEach(function (r) { saveRow_("notices", r, "setup"); });
    SEED.gallery.forEach(function (r) { saveRow_("gallery", r, "setup"); });
    SEED.staff.forEach(function (r) { saveRow_("staff", r, "setup"); });
  }
  Logger.log("✅ Setup done. Sheet: " + ss.getUrl());
  Logger.log("Now: Deploy → New deployment → Web app → Execute as: Me → Who has access: Anyone");
}

/* ------------------------------ web endpoints ------------------------------ */
function doGet(e) {
  const a = (e && e.parameter && e.parameter.action) || "content";
  if (a === "content") {
    let visits = 0;
    if (e.parameter.count === "1") {
      const l = LockService.getScriptLock();
      try { l.waitLock(5000); const P = PropertiesService.getScriptProperties(); visits = (+P.getProperty("VISITS") || 0) + 1; P.setProperty("VISITS", String(visits)); } catch (err) {} finally { try { l.releaseLock(); } catch (e2) {} }
    } else visits = +PropertiesService.getScriptProperties().getProperty("VISITS") || 0;
    const cache = CacheService.getScriptCache();
    let data = null;
    try { const c = cache.get("content_v2_" + Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMdd")); if (c) data = JSON.parse(c); } catch (err) {}
    if (!data) { data = publicContent_(); try { cache.put("content_v2_" + Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMdd"), JSON.stringify(data), 600); } catch (err) {} }
    data.visits = visits;
    return out_({ ok: true, data: data });
  }
  return out_({ ok: true, msg: "PM SHRI Gumma website backend is running." });
}

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: "Bad request" }); }
  try {
    if (req.action === "login") return out_(login_(req.username, req.password));
    if (req.action === "status") return out_({ ok: true, needsFirstUser: readTable_("users").length === 0 });
    if (req.action === "alumniSubmit") return out_(alumniSubmit_(req));
    if (req.action === "forgotPassword") return out_(forgotPassword_(req.username));
    if (req.action === "resetPassword") return out_(resetPassword_(req.username, req.code, req.password));
    if (req.action === "createFirstUser") {
      const lock0 = LockService.getScriptLock(); lock0.waitLock(20000);
      try {
        if (readTable_("users").length > 0) return out_({ ok: false, error: "A login already exists. Please log in." });
        if (!req.username || !req.password || String(req.password).length < 8) return out_({ ok: false, error: "Username and a password of at least 8 characters are needed" });
        addUser_(req.username, req.password);
      } finally { lock0.releaseLock(); }
      return out_(login_(req.username, req.password));
    }
    const user = checkToken_(req.token);
    if (!user) return out_({ ok: false, error: "Session expired. Please log in again.", auth: false });
    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      switch (req.action) {
        case "list":    return out_({ ok: true, data: readTable_(table_(req.table)) });
        case "save":    { const d = saveRow_(table_(req.table), req.row, user); clearContentCache_(); return out_({ ok: true, data: d }); }
        case "delete":  deleteRow_(table_(req.table), req.id); clearContentCache_(); return out_({ ok: true });
        case "reorder": reorder_(table_(req.table), req.ids); clearContentCache_(); return out_({ ok: true });
        case "upload":  return out_({ ok: true, data: upload_(req) });
        case "deleteFile": deleteFile_(req.url); return out_({ ok: true });
        case "logout":  CacheService.getScriptCache().remove("t_" + req.token); return out_({ ok: true });
        case "changePassword": return out_(changePassword_(user, req.old, req.new));
        case "users":   return out_({ ok: true, data: readTable_("users").map(function (u) { return { username: u.username, created_at: u.created_at, email: u.email || "" }; }) });
        case "setEmail": setUserField_(req.username && req.username !== user ? req.username : user, "email", cleanEmail_(req.email)); return out_({ ok: true });
        case "addUser": if (!req.username || !req.password || String(req.password).length < 8) throw new Error("Username and a password of at least 8 characters are needed");
                        if (readTable_("users").some(function (u) { return u.username.toLowerCase() === String(req.username).toLowerCase(); })) throw new Error("That username already exists");
                        addUser_(req.username, req.password, cleanEmail_(req.email)); return out_({ ok: true });
        case "removeUser": if (req.username === user) throw new Error("You cannot remove yourself");
                        deleteWhere_("users", "username", req.username); return out_({ ok: true });
        default: return out_({ ok: false, error: "Unknown action" });
      }
    } finally { lock.releaseLock(); }
  } catch (err) { return out_({ ok: false, error: String(err.message || err) }); }
}

/* ------------------------------ auth ------------------------------ */
function hash_(salt, pw) { return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + "|" + pw, Utilities.Charset.UTF_8)); }
function addUser_(username, pw, email) { const salt = Utilities.getUuid(); appendRaw_("users", { username: String(username).trim(), salt: salt, hash: hash_(salt, pw), created_at: new Date().toISOString(), email: email || "" }); }
function cleanEmail_(e) { e = String(e || "").trim(); if (e && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(e)) throw new Error("Please enter a valid email address"); return e; }
function setUserField_(username, field, value) {
  const sh = sheet_("users"), rows = sh.getDataRange().getValues(), h = rows[0], c = h.indexOf(field);
  if (c < 0) throw new Error("Please run setup once in Apps Script to add the " + field + " column");
  for (let i = 1; i < rows.length; i++) if (String(rows[i][h.indexOf("username")]).toLowerCase() === String(username).toLowerCase()) { sh.getRange(i + 1, c + 1).setNumberFormat("@").setValue(value); return; }
  throw new Error("User not found");
}
function maskEmail_(e) { const p = String(e).split("@"); return p[0].slice(0, 2) + "•••@" + p[1]; }
function forgotPassword_(username) {
  const c = CacheService.getScriptCache(), name = String(username || "").trim().toLowerCase();
  if (!name) return { ok: false, error: "Please enter your username" };
  const rk = "resetrate_" + name, n = +(c.get(rk) || 0);
  if (n >= 3) return { ok: false, error: "Too many requests. Please try again after an hour." };
  c.put(rk, String(n + 1), 3600);
  const u = readTable_("users").filter(function (x) { return x.username.toLowerCase() === name; })[0];
  const generic = { ok: true, msg: "If this username exists, a 6-digit reset code has been sent to its registered email. The code works for 15 minutes." };
  if (!u) { Utilities.sleep(800); return generic; }
  const to = u.email || SCHOOL_EMAIL, code = String(Math.floor(100000 + Math.random() * 900000));
  c.put("reset_" + name, JSON.stringify({ code: code, tries: 0 }), 900);
  MailApp.sendEmail({ to: to, subject: "Password reset code – PM SHRI Gumma school website",
    body: "Password reset code for staff login \"" + u.username + "\":\n\n    " + code + "\n\nThis code works for 15 minutes. If you did not ask to reset the password, ignore this email.\n\nPM SHRI Government Higher Secondary School, Gumma – website" });
  generic.msg = "A 6-digit reset code has been sent to " + maskEmail_(to) + ". It works for 15 minutes.";
  return generic;
}
function resetPassword_(username, code, pw) {
  const c = CacheService.getScriptCache(), name = String(username || "").trim().toLowerCase(), k = "reset_" + name;
  if (!pw || String(pw).length < 8) return { ok: false, error: "New password must be at least 8 characters" };
  let r = null; try { r = JSON.parse(c.get(k) || "null"); } catch (e) {}
  if (!r) return { ok: false, error: "The code has expired. Please ask for a new code." };
  if (String(code || "").trim() !== r.code) {
    r.tries++; if (r.tries >= 5) c.remove(k); else c.put(k, JSON.stringify(r), 900);
    return { ok: false, error: r.tries >= 5 ? "Too many wrong codes. Please ask for a new code." : "Wrong code. Please check the email and try again." };
  }
  const salt = Utilities.getUuid();
  setUserField_(name, "salt", salt); setUserField_(name, "hash", hash_(salt, pw));
  c.remove(k); c.remove("fail_" + name);
  return { ok: true };
}
function login_(username, pw) {
  const cache = CacheService.getScriptCache(), key = "fail_" + String(username).toLowerCase();
  const fails = +(cache.get(key) || 0);
  if (fails >= 5) return { ok: false, error: "Too many wrong attempts. Try again in 15 minutes." };
  const u = readTable_("users").filter(function (x) { return x.username.toLowerCase() === String(username || "").trim().toLowerCase(); })[0];
  if (!u || hash_(u.salt, pw) !== u.hash) { cache.put(key, String(fails + 1), 900); Utilities.sleep(800); return { ok: false, error: "Wrong username or password" }; }
  cache.remove(key);
  const token = Utilities.getUuid() + Utilities.getUuid();
  cache.put("t_" + token, u.username, 21600);
  return { ok: true, token: token, username: u.username };
}
function checkToken_(t) { if (!t) return null; const c = CacheService.getScriptCache(), u = c.get("t_" + t); if (u) c.put("t_" + t, u, 21600); return u; }
function changePassword_(user, oldPw, newPw) {
  if (!newPw || String(newPw).length < 8) return { ok: false, error: "New password must be at least 8 characters" };
  const sh = sheet_("users"), rows = sh.getDataRange().getValues(), h = rows[0];
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][h.indexOf("username")] === user) {
      if (hash_(rows[i][h.indexOf("salt")], oldPw) !== rows[i][h.indexOf("hash")]) return { ok: false, error: "Current password is wrong" };
      const salt = Utilities.getUuid();
      sh.getRange(i + 1, h.indexOf("salt") + 1).setValue(salt);
      sh.getRange(i + 1, h.indexOf("hash") + 1).setValue(hash_(salt, newPw));
      return { ok: true };
    }
  }
  return { ok: false, error: "User not found" };
}

/* ------------------------------ data ------------------------------ */
function table_(t) { if (CONTENT_TABLES.indexOf(t) < 0) throw new Error("Unknown table"); return t; }
function ensureSheet_(t) {
  const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SHEET_ID"));
  let sh = ss.getSheetByName(t);
  if (!sh) { sh = ss.insertSheet(t); sh.getRange(1, 1, sh.getMaxRows(), sh.getMaxColumns()).setNumberFormat("@"); sh.setFrozenRows(1); }
  const cols = TABLES[t], cur = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0];
  if (cur.join("|") !== cols.join("|").slice(0, cur.join("|").length) || cur.length < cols.length) sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight("bold").setBackground("#e8eef8");
  return sh;
}
function alumniSubmit_(req) {
  if (req.website) return { ok: true }; // spam trap
  const clean = function (v, n) { return String(v || "").replace(/[<>]/g, "").trim().slice(0, n); };
  const row = { name: clean(req.name, 80), batch: clean(req.batch, 20), occupation: clean(req.occupation, 100), place: clean(req.place, 80), message: clean(req.message, 400), approved: false };
  if (!row.name || !row.batch) return { ok: false, error: "Please enter your name and passing-out year" };
  const c = CacheService.getScriptCache(), n = +(c.get("alumni_rate") || 0);
  if (n > 20) return { ok: false, error: "Too many submissions right now. Please try again later." };
  c.put("alumni_rate", String(n + 1), 600);
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { saveRow_("alumni", row, "public"); clearContentCache_(); } finally { lock.releaseLock(); }
  return { ok: true };
}
let SS_ = null;
function ss_() { return SS_ || (SS_ = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty("SHEET_ID"))); }
function sheet_(t) { return ss_().getSheetByName(t) || ensureSheet_(t); }
function clearContentCache_() { try { CacheService.getScriptCache().remove("content_v2_" + Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMdd")); } catch (e) {} }
function fromCell_(k, v) {
  if (BOOL.indexOf(k) >= 0) return v === true || String(v).toLowerCase() === "true";
  if (JSONF.indexOf(k) >= 0) { if (!v) return null; try { return JSON.parse(v); } catch (e) { return null; } }
  if (INT.indexOf(k) >= 0) return Number(v) || 0;
  return v === null || v === undefined ? "" : String(v);
}
function toCell_(k, v) {
  if (BOOL.indexOf(k) >= 0) return v ? "true" : "false";
  if (JSONF.indexOf(k) >= 0) return v ? JSON.stringify(v) : "";
  return v === null || v === undefined ? "" : String(v);
}
function readTable_(t) {
  const rows = sheet_(t).getDataRange().getValues(), h = rows[0];
  if (rows.length < 2) return [];
  return rows.slice(1).filter(function (r) { return r.join("") !== ""; }).map(function (r) {
    const o = {}; h.forEach(function (k, i) { o[k] = fromCell_(k, r[i]); }); return o;
  });
}
function appendRaw_(t, obj) {
  const sh = sheet_(t), cols = TABLES[t], r = sh.getLastRow() + 1;
  sh.getRange(r, 1, 1, cols.length).setNumberFormat("@").setValues([cols.map(function (k) { return obj[k] === undefined ? "" : obj[k]; })]);
}
function saveRow_(t, row, user) {
  const cols = TABLES[t], sh = sheet_(t), now = new Date().toISOString();
  row = row || {};
  if (t === "notices") { row.updated_at = now; row.updated_by = user; }
  if (row.id) {
    const ids = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(function (x) { return x[0]; });
    const i = ids.indexOf(row.id);
    if (i > 0) {
      const cur = sh.getRange(i + 1, 1, 1, cols.length).getValues()[0];
      const vals = cols.map(function (k, j) { return row.hasOwnProperty(k) ? toCell_(k, row[k]) : cur[j]; });
      sh.getRange(i + 1, 1, 1, cols.length).setNumberFormat("@").setValues([vals]);
      const full = {}; cols.forEach(function (k, j) { full[k] = fromCell_(k, vals[j]); });
      return full;
    }
  }
  row.id = row.id || Utilities.getUuid(); row.created_at = now;
  const o = {}; cols.forEach(function (k) { o[k] = toCell_(k, row[k]); }); appendRaw_(t, o);
  const full = {}; cols.forEach(function (k) { full[k] = fromCell_(k, o[k]); });
  return full;
}
function deleteRow_(t, id) { deleteWhere_(t, "id", id); }
function deleteWhere_(t, col, val) {
  const sh = sheet_(t), rows = sh.getDataRange().getValues(), c = rows[0].indexOf(col);
  for (let i = rows.length - 1; i >= 1; i--) if (rows[i][c] === val) sh.deleteRow(i + 1);
}
function reorder_(t, ids) {
  const sh = sheet_(t), rows = sh.getDataRange().getValues(), h = rows[0], ci = h.indexOf("id"), cs = h.indexOf("sort");
  for (let i = 1; i < rows.length; i++) { const p = ids.indexOf(rows[i][ci]); if (p >= 0) sh.getRange(i + 1, cs + 1).setValue(String(p + 1)); }
}
function publicContent_() {
  const today = Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd");
  const settings = {}; readTable_("settings").forEach(function (x) { if (x.key) settings[x.key] = x.value; });
  const bySort = function (a, b) { return (a.sort - b.sort) || String(a.created_at).localeCompare(String(b.created_at)); };
  return {
    notices: readTable_("notices").filter(function (n) { return n.visible && (!n.show_until || n.show_until >= today); }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)) || String(b.created_at).localeCompare(String(a.created_at)); }),
    gallery: readTable_("gallery").filter(function (g) { return g.visible; }).sort(bySort),
    staff: readTable_("staff").sort(bySort),
    achievements: readTable_("achievements").filter(function (x) { return x.visible; }).sort(bySort),
    events: readTable_("events").filter(function (x) { return x.visible; }).sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); }),
    downloads: readTable_("downloads").filter(function (x) { return x.visible; }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }),
    videos: readTable_("videos").filter(function (x) { return x.visible; }).sort(bySort),
    showcase: readTable_("showcase").filter(function (x) { return x.visible; }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }),
    settings: settings,
    alumni: readTable_("alumni").filter(function (x) { return x.approved; }).map(function (x) { return { name: x.name, batch: x.batch, occupation: x.occupation, place: x.place, message: x.message }; })
  };
}

/* ------------------------------ files ------------------------------ */
function upload_(req) {
  if (!req.data) throw new Error("No file");
  const blob = Utilities.newBlob(Utilities.base64Decode(req.data), req.mime || "application/octet-stream", req.name || "file");
  if (blob.getBytes().length > 10 * 1024 * 1024) throw new Error("File is larger than 10 MB");
  const f = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty("FOLDER_ID")).createFile(blob);
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const id = f.getId(), isImg = String(req.mime).indexOf("image/") === 0;
  return { id: id, url: isImg ? "https://lh3.googleusercontent.com/d/" + id + "=w1600" : "https://drive.google.com/file/d/" + id + "/view" };
}
function deleteFile_(url) {
  const m = String(url || "").match(/\/d\/([\w-]{20,})/); if (!m) return;
  try { DriveApp.getFileById(m[1]).setTrashed(true); } catch (e) {}
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
