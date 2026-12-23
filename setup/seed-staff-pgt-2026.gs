function zzSeedPgt2026() {
  // PGTs (+2 Arts), added 23.12.2026 — placed right after the Principal-cum-Headmaster.
  const S = [
    ["Kumari Manonita Mandal", "PGT (English) – Guest Faculty", "English"],
    ["Pravat Kumar Sahoo", "PGT (Economics)", "Economics"],
    ["Sahadev Bhuyan", "PGT (History)", "History"],
    ["Madhusmita Gaudo", "PGT (Odia)", "Odia"],
    ["Limi Bhuyan", "PGT (Odia)", "Odia"],
    ["Pabitra Mandal", "PGT (Political Science)", "Political Science"]];
  const rows = readTable_("staff"); const have = {};
  rows.forEach(function (s) { have[String(s.name).toLowerCase().trim()] = s; });
  const todo = S.filter(function (x) { return !have[x[0].toLowerCase()]; });
  if (!todo.length) { Logger.log("Added 0"); return; }
  rows.forEach(function (s) { const n = Number(s.sort) || 0; if (n >= 2) saveRow_("staff", { id: s.id, sort: n + todo.length }, "system"); });
  todo.forEach(function (x, i) { saveRow_("staff", { name: x[0], designation: x[1], subject: x[2], sort: 2 + i, photo: "" }, "system"); });
  clearContentCache_(); log_("system", "PGT staff added", String(todo.length));
  Logger.log("Added " + todo.length);
}
