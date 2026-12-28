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
  users:   ["username","salt","hash","created_at","email","role"],
  activity: ["time","user","action","detail"],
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
  if (!req || typeof req !== "object") return out_({ ok: false, error: "Bad request" });
  try {
    if (req.action === "login") return out_(login_(req.username, req.password));
    if (req.action === "status") return out_({ ok: true, needsFirstUser: readTable_("users").length === 0 });
    if (req.action === "forgotPassword") return out_(forgotPassword_(req.username));
    if (req.action === "resetPassword") return out_(resetPassword_(req.username, req.code, req.password));
    if (req.action === "createFirstUser") {
      const lock0 = LockService.getScriptLock(); lock0.waitLock(20000);
      try {
        if (readTable_("users").length > 0) return out_({ ok: false, error: "A login already exists. Please log in." });
        checkNewPassword_(req.username, req.password);
        addUser_(req.username, req.password, "", "admin");
      } finally { lock0.releaseLock(); }
      return out_(login_(req.username, req.password));
    }
    const user = checkToken_(req.token);
    if (!user) return out_({ ok: false, error: "Session expired. Please log in again.", auth: false });
    const admin = isAdmin_(user);
    const needAdmin = function () { if (!admin) throw new Error("Only an admin login can do this. Please ask the Headmaster or the website admin."); };
    const lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      switch (req.action) {
        case "me":      return out_({ ok: true, data: { username: user, role: admin ? "admin" : "staff" } });
        case "list":    return out_({ ok: true, data: readTable_(table_(req.table)) });
        case "save":    { const t = table_(req.table); if (t === "settings") needAdmin();
                          const row = cleanRow_(t, req.row); const d = saveRow_(t, row, user); clearContentCache_();
                          log_(user, row.id ? "edit" : "add", t + ": " + titleOf_(d)); return out_({ ok: true, data: d }); }
        case "delete":  { const t = table_(req.table); if (t === "settings") needAdmin();
                          const old = readTable_(t).filter(function (x) { return x.id === req.id; })[0];
                          deleteRow_(t, req.id); clearContentCache_(); log_(user, "delete", t + ": " + (old ? titleOf_(old) : req.id)); return out_({ ok: true }); }
        case "reorder": reorder_(table_(req.table), Array.isArray(req.ids) ? req.ids : []); clearContentCache_(); return out_({ ok: true });
        case "upload":  { const f = upload_(req); log_(user, "upload", String(req.name || "").slice(0, 80)); return out_({ ok: true, data: f }); }
        case "deleteFile": deleteFile_(req.url); return out_({ ok: true });
        case "logout":  CacheService.getScriptCache().remove("t_" + req.token); return out_({ ok: true });
        case "logoutAll": bumpSession_(user); log_(user, "logout everywhere", ""); return out_({ ok: true });
        case "changePassword": { const r = changePassword_(user, req.old, req.new); if (r.ok) log_(user, "change password", ""); return out_(r); }
        case "users":   return out_({ ok: true, data: readTable_("users").map(function (u) { return { username: u.username, created_at: u.created_at, email: admin || u.username === user ? (u.email || "") : "", role: roleOf_(u) }; }) });
        case "setEmail": { const who = req.username && req.username !== user ? (needAdmin(), req.username) : user;
                          setUserField_(who, "email", cleanEmail_(req.email)); log_(user, "set email", who); return out_({ ok: true }); }
        case "addUser": needAdmin(); checkNewPassword_(req.username, req.password);
                        if (!/^[A-Za-z0-9._-]{3,30}$/.test(String(req.username))) throw new Error("Username: 3–30 letters, numbers, dot, dash or underscore");
                        if (readTable_("users").some(function (u) { return u.username.toLowerCase() === String(req.username).toLowerCase(); })) throw new Error("That username already exists");
                        addUser_(req.username, req.password, cleanEmail_(req.email), req.role === "admin" ? "admin" : "staff");
                        log_(user, "add login", req.username + " (" + (req.role === "admin" ? "admin" : "staff") + ")"); return out_({ ok: true });
        case "setRole": needAdmin(); if (req.username === user) throw new Error("You cannot change your own role");
                        if (req.role !== "admin" && adminCount_() <= 1 && isAdmin_(req.username)) throw new Error("At least one admin login is needed");
                        setUserField_(req.username, "role", req.role === "admin" ? "admin" : "staff"); bumpSession_(req.username);
                        log_(user, "change role", req.username + " → " + (req.role === "admin" ? "admin" : "staff")); return out_({ ok: true });
        case "removeUser": needAdmin(); if (req.username === user) throw new Error("You cannot remove yourself");
                        deleteWhere_("users", "username", req.username); bumpSession_(req.username); log_(user, "remove login", req.username); return out_({ ok: true });
        case "activity": needAdmin(); return out_({ ok: true, data: readTable_("activity").slice(-300).reverse() });
        default: return out_({ ok: false, error: "Unknown action" });
      }
    } finally { lock.releaseLock(); }
  } catch (err) { return out_({ ok: false, error: String(err.message || err) }); }
}

/* ------------------------------ auth ------------------------------ */
const HASH_ROUNDS = 2000;
function digest_(s) { return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, s, Utilities.Charset.UTF_8); }
function hashOld_(salt, pw) { return Utilities.base64Encode(digest_(salt + "|" + pw)); }
// stretched hash: many rounds of SHA-256 make guessing passwords from a stolen sheet very slow
function hash_(salt, pw) {
  let h = Utilities.base64Encode(digest_(salt + "|" + pw));
  for (let i = 0; i < HASH_ROUNDS; i++) h = Utilities.base64Encode(digest_(h + "|" + salt));
  return "v2$" + HASH_ROUNDS + "$" + h;
}
function checkHash_(u, pw) {
  const stored = String(u.hash || "");
  if (stored.indexOf("v2$") === 0) return hash_(u.salt, pw) === stored;
  return hashOld_(u.salt, pw) === stored;
}
function checkNewPassword_(username, pw) {
  pw = String(pw || "");
  if (!username || pw.length < 8) throw new Error("Password must be at least 8 characters");
  if (!/[A-Za-z]/.test(pw) || !/[0-9]/.test(pw)) throw new Error("Password must have both letters and numbers");
  if (pw.toLowerCase().indexOf(String(username).toLowerCase()) >= 0) throw new Error("Password must not contain the username");
  if (/^(password|12345678|qwerty|school|gumma|pmshri)/i.test(pw)) throw new Error("This password is too easy to guess");
}
function roleOf_(u) { return u.role === "staff" ? "staff" : "admin"; } // logins made before roles existed stay admin
function isAdmin_(username) { const u = readTable_("users").filter(function (x) { return x.username.toLowerCase() === String(username).toLowerCase(); })[0]; return !!u && roleOf_(u) === "admin"; }
function adminCount_() { return readTable_("users").filter(function (u) { return roleOf_(u) === "admin"; }).length; }
function addUser_(username, pw, email, role) { const salt = Utilities.getUuid(); appendRaw_("users", { username: String(username).trim(), salt: salt, hash: hash_(salt, pw), created_at: new Date().toISOString(), email: email || "", role: role || "staff" }); }
function cleanEmail_(e) { // one or more emails, separated by commas – reset codes go to all of them
  const list = String(e || "").split(/[\s,;]+/).filter(Boolean), seen = {};
  const out = list.filter(function (x) { x = x.toLowerCase(); if (seen[x]) return false; seen[x] = 1; return true; });
  out.forEach(function (x) { if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(x)) throw new Error("Please enter a valid email address: " + x); });
  if (out.length > 3) throw new Error("Please enter at most 3 emails");
  return out.join(", ").slice(0, 250);
}
function setUserField_(username, field, value) {
  const sh = sheet_("users"), rows = sh.getDataRange().getValues(), h = rows[0], c = h.indexOf(field);
  if (c < 0) throw new Error("Please run setup once in Apps Script to add the " + field + " column");
  for (let i = 1; i < rows.length; i++) if (String(rows[i][h.indexOf("username")]).toLowerCase() === String(username).toLowerCase()) { sh.getRange(i + 1, c + 1).setNumberFormat("@").setValue(value); return; }
  throw new Error("User not found");
}
function maskEmail_(e) { return String(e).split(/\s*,\s*/).filter(Boolean).map(function (x) { const p = x.split("@"); return p[0].slice(0, 2) + "•••@" + p[1]; }).join(" and "); }
function randomCode_() { const b = digest_(Utilities.getUuid() + Utilities.getUuid() + Date.now()); let n = 0; for (let i = 0; i < 6; i++) n = n * 256 + (b[i] & 255); return String(100000 + (n % 900000)); }
function forgotPassword_(username) {
  const c = CacheService.getScriptCache(), name = String(username || "").trim().toLowerCase();
  if (!name) return { ok: false, error: "Please enter your username" };
  const rk = "resetrate_" + name, n = +(c.get(rk) || 0);
  if (n >= 3) return { ok: false, error: "Too many requests. Please try again after an hour." };
  c.put(rk, String(n + 1), 3600);
  const u = readTable_("users").filter(function (x) { return x.username.toLowerCase() === name; })[0];
  const generic = { ok: true, msg: "If this username exists, a 6-digit reset code has been sent to its registered email. The code works for 15 minutes." };
  if (!u) { Utilities.sleep(800); return generic; }
  const to = u.email || SCHOOL_EMAIL, code = randomCode_();
  c.put("reset_" + name, JSON.stringify({ code: code, tries: 0 }), 900);
  MailApp.sendEmail({ to: to, subject: "Password reset code – PM SHRI Gumma school website",
    body: "Password reset code for staff login \"" + u.username + "\":\n\n    " + code + "\n\nThis code works for 15 minutes. If you did not ask to reset the password, ignore this email — your password stays the same.\n\nPM SHRI Government Higher Secondary School, Gumma – website" });
  log_(u.username, "reset code sent", maskEmail_(to));
  generic.msg = "A 6-digit reset code has been sent to " + maskEmail_(to) + ". It works for 15 minutes.";
  return generic;
}
function resetPassword_(username, code, pw) {
  const c = CacheService.getScriptCache(), name = String(username || "").trim().toLowerCase(), k = "reset_" + name;
  let r = null; try { r = JSON.parse(c.get(k) || "null"); } catch (e) {}
  if (!r) return { ok: false, error: "The code has expired. Please ask for a new code." };
  if (String(code || "").trim() !== r.code) {
    r.tries++; if (r.tries >= 5) c.remove(k); else c.put(k, JSON.stringify(r), 900);
    log_(name, "wrong reset code", "");
    return { ok: false, error: r.tries >= 5 ? "Too many wrong codes. Please ask for a new code." : "Wrong code. Please check the email and try again." };
  }
  try { checkNewPassword_(name, pw); } catch (e) { return { ok: false, error: e.message }; }
  const salt = Utilities.getUuid();
  setUserField_(name, "salt", salt); setUserField_(name, "hash", hash_(salt, pw));
  c.remove(k); c.remove("fail_" + name); bumpSession_(name);
  log_(name, "password reset by email code", "");
  return { ok: true };
}
function login_(username, pw) {
  const cache = CacheService.getScriptCache(), name = String(username || "").trim().toLowerCase(), key = "fail_" + name;
  const fails = +(cache.get(key) || 0), all = +(cache.get("fail_all") || 0);
  if (fails >= 5) return { ok: false, error: "Too many wrong attempts. Try again in 15 minutes, or use “Forgot password”." };
  if (all >= 40) return { ok: false, error: "Too many wrong attempts on this website. Please try again in 15 minutes." };
  const u = readTable_("users").filter(function (x) { return x.username.toLowerCase() === name; })[0];
  if (!u || !checkHash_(u, String(pw || ""))) {
    cache.put(key, String(fails + 1), 900); cache.put("fail_all", String(all + 1), 900);
    log_(name || "?", "failed login", fails + 1 >= 5 ? "login locked for 15 min" : ""); Utilities.sleep(800);
    return { ok: false, error: "Wrong username or password" };
  }
  cache.remove(key);
  if (String(u.hash).indexOf("v2$") !== 0) { const salt = Utilities.getUuid(); setUserField_(u.username, "salt", salt); setUserField_(u.username, "hash", hash_(salt, pw)); } // upgrade old hash
  const token = Utilities.getUuid() + Utilities.getUuid();
  cache.put("t_" + token, JSON.stringify({ u: u.username, v: sessionVer_(u.username) }), 14400);
  log_(u.username, "login", "");
  return { ok: true, token: token, username: u.username, role: roleOf_(u) };
}
function sessionVer_(user) { return +(PropertiesService.getScriptProperties().getProperty("sv_" + String(user).toLowerCase()) || 0); }
function bumpSession_(user) { const P = PropertiesService.getScriptProperties(), k = "sv_" + String(user).toLowerCase(); P.setProperty(k, String((+(P.getProperty(k) || 0)) + 1)); }
function checkToken_(t) {
  if (!t || typeof t !== "string" || t.length > 100) return null;
  const c = CacheService.getScriptCache(), raw = c.get("t_" + t);
  if (!raw) return null;
  let s; try { s = JSON.parse(raw); } catch (e) { s = { u: raw, v: 0 }; }
  if (!s || !s.u || s.v !== sessionVer_(s.u)) { c.remove("t_" + t); return null; } // password changed / logged out everywhere
  c.put("t_" + t, raw, 14400); // stays signed in 4 hours after the last action
  return s.u;
}
function changePassword_(user, oldPw, newPw) {
  try { checkNewPassword_(user, newPw); } catch (e) { return { ok: false, error: e.message }; }
  const u = readTable_("users").filter(function (x) { return x.username === user; })[0];
  if (!u) return { ok: false, error: "User not found" };
  if (!checkHash_(u, String(oldPw || ""))) return { ok: false, error: "Current password is wrong" };
  const salt = Utilities.getUuid();
  setUserField_(user, "salt", salt); setUserField_(user, "hash", hash_(salt, newPw));
  bumpSession_(user);
  return { ok: true, relogin: true };
}

/* ------------------------------ activity log ------------------------------ */
function log_(user, action, detail) {
  try {
    const sh = ss_().getSheetByName("activity"); if (!sh) return;
    sh.appendRow([Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyy-MM-dd HH:mm:ss"), String(user).slice(0, 40), String(action).slice(0, 40), String(detail || "").slice(0, 200)]);
    if (sh.getLastRow() > 3000) sh.deleteRows(2, 1000); // keep the latest ~2000 entries
  } catch (e) {}
}
function titleOf_(r) { return String((r && (r.title || r.name || r.caption || r.key)) || "").slice(0, 120); }

/* ------------------------------ input checks ------------------------------ */
const URL_FIELDS = ["attachment_url", "src", "photo", "file_url", "image", "value"];
const DATE_FIELDS = ["date", "end_date", "popup_until", "show_until"];
function safeUrl_(v) {
  v = String(v || "").trim();
  if (!v) return "";
  if (/^https:\/\/[^\s"'<>]+$/i.test(v) || /^(images|docs)\/[\w.\-\/]+$/.test(v)) return v.slice(0, 500);
  throw new Error("Only https:// links or uploaded files are allowed");
}
function cleanRow_(t, row) {
  if (!row || typeof row !== "object" || Array.isArray(row)) throw new Error("Bad data");
  const out = {}, cols = TABLES[t];
  Object.keys(row).forEach(function (k) {
    if (cols.indexOf(k) < 0 || k === "created_at" || k === "updated_at" || k === "updated_by") return;
    let v = row[k];
    if (k === "id") { if (v && !/^[\w-]{8,60}$/.test(String(v))) throw new Error("Bad id"); out.id = v || ""; return; }
    if (BOOL.indexOf(k) >= 0) { out[k] = !!v; return; }
    if (INT.indexOf(k) >= 0) { out[k] = Math.max(0, Math.min(100000, Number(v) || 0)); return; }
    if (JSONF.indexOf(k) >= 0) {
      if (!v) { out[k] = null; return; }
      if (!Array.isArray(v.head) || !Array.isArray(v.rows) || v.rows.length > 200) throw new Error("Bad table");
      out[k] = { head: v.head.slice(0, 20).map(function (c) { return String(c).slice(0, 200); }),
                 rows: v.rows.map(function (r) { return (Array.isArray(r) ? r : []).slice(0, 20).map(function (c) { return String(c).slice(0, 500); }); }) };
      return;
    }
    v = String(v === null || v === undefined ? "" : v);
    if (URL_FIELDS.indexOf(k) >= 0 && !(t === "settings" && k === "value" && !/^(https?:|images\/)/i.test(v) && v)) { out[k] = safeUrl_(v); return; }
    if (DATE_FIELDS.indexOf(k) >= 0) { if (v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) throw new Error("Bad date: " + k); out[k] = v; return; }
    if (k === "youtube") { if (v && !/^(https:\/\/(www\.)?(youtube\.com|youtu\.be|m\.youtube\.com)\/[\w?=&\/.-]+|[\w-]{11})$/.test(v)) throw new Error("Please paste a YouTube link"); out[k] = v; return; }
    if (t === "settings" && k === "key") { if (!/^[a-z_]{3,40}$/.test(v)) throw new Error("Bad setting"); out[k] = v; return; }
    out[k] = v.slice(0, 20000);
  });
  return out;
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
const UPLOAD_TYPES = { "image/jpeg": [0xFF, 0xD8, 0xFF], "image/png": [0x89, 0x50, 0x4E, 0x47], "image/gif": [0x47, 0x49, 0x46], "image/webp": [0x52, 0x49, 0x46, 0x46], "application/pdf": [0x25, 0x50, 0x44, 0x46] };
function upload_(req) {
  if (!req.data || typeof req.data !== "string") throw new Error("No file");
  const mime = String(req.mime || "").toLowerCase(), sig = UPLOAD_TYPES[mime];
  if (!sig) throw new Error("Only photos (JPG, PNG, WEBP, GIF) and PDF files can be uploaded");
  if (req.data.length > 14 * 1024 * 1024) throw new Error("File is larger than 10 MB");
  const bytes = Utilities.base64Decode(req.data);
  if (bytes.length > 10 * 1024 * 1024) throw new Error("File is larger than 10 MB");
  for (let i = 0; i < sig.length; i++) if ((bytes[i] & 255) !== sig[i]) throw new Error("This file is not a real " + (mime === "application/pdf" ? "PDF" : "photo"));
  const ext = { "image/jpeg": ".jpg", "image/png": ".png", "image/gif": ".gif", "image/webp": ".webp", "application/pdf": ".pdf" }[mime];
  const name = String(req.name || "file").replace(/\.[^.]*$/, "").replace(/[^\w\- ]+/g, "").slice(0, 60) + ext;
  const f = DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty("FOLDER_ID")).createFile(Utilities.newBlob(bytes, mime, name));
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  const id = f.getId();
  return { id: id, url: mime.indexOf("image/") === 0 ? "https://lh3.googleusercontent.com/d/" + id + "=w1600" : "https://drive.google.com/file/d/" + id + "/view" };
}
function deleteFile_(url) {
  const m = String(url || "").match(/\/d\/([\w-]{20,})/); if (!m) return;
  try {
    const f = DriveApp.getFileById(m[1]), folder = PropertiesService.getScriptProperties().getProperty("FOLDER_ID");
    const parents = f.getParents(); let inside = false;
    while (parents.hasNext()) if (parents.next().getId() === folder) inside = true;
    if (inside) f.setTrashed(true); // only files uploaded through the website can be removed
  } catch (e) {}
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/* --------------------------- keep it fast --------------------------- */
// A timer runs keepWarm() every 10 minutes, all day, every day. It rebuilds the
// public content cache so the website never waits for a "cold" backend, even after
// days without visitors. Run setupKeepWarm() once from the editor to switch it on.
function keepWarm() {
  try {
    CacheService.getScriptCache().put("content_v2_" + Utilities.formatDate(new Date(), "Asia/Kolkata", "yyyyMMdd"), JSON.stringify(publicContent_()), 900);
  } catch (e) {}
}
function setupKeepWarm() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === "keepWarm") ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("keepWarm").timeBased().everyMinutes(10).create();
  keepWarm();
  Logger.log("Keep-warm timer on: every 10 minutes");
}
