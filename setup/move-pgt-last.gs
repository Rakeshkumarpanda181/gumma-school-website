function zzMovePgtLast() {
  const P = ["kumari manonita mandal", "pravat kumar sahoo", "sahadev bhuyan", "madhusmita gaudo", "limi bhuyan", "pabitra mandal"];
  const rows = readTable_("staff").slice().sort(function (a, b) { return (Number(a.sort) || 0) - (Number(b.sort) || 0); });
  const others = rows.filter(function (s) { return P.indexOf(String(s.name).toLowerCase().trim()) < 0; });
  const pgts = P.map(function (n) { return rows.filter(function (s) { return String(s.name).toLowerCase().trim() === n; })[0]; }).filter(Boolean);
  let k = 0;
  others.concat(pgts).forEach(function (s, i) { if (Number(s.sort) !== i + 1) { saveRow_("staff", { id: s.id, sort: i + 1 }, "system"); k++; } });
  clearContentCache_(); log_("system", "PGT staff moved to end", String(pgts.length));
  Logger.log("Reordered " + k);
}
