function zzFixTgtSubjects() {
  const M = {
    "anand kumar": ["TGT (CBZ)", "Chemistry, Botany & Zoology"],
    "kalyani sabara": ["TGT (CBZ)", "Chemistry, Botany & Zoology"],
    "mesiel gamango": ["TGT (PCM)", "Physics, Chemistry & Mathematics"],
    "manoj kumar pattanayak": ["TGT (PCM)", "Physics, Chemistry & Mathematics"],
    "garikipati lingaraju": ["TGT (Arts)", "Arts"],
    "debananda baikar": ["TGT (Arts)", "Arts"],
    "bighnaraj mallik": ["TGT (Hindi)", "Hindi"],
    "bishnu santosh dash": ["Classical Teacher (Sanskrit)", "Sanskrit"]};
  let n = 0;
  readTable_("staff").forEach(function (s) {
    const key = String(s.name).toLowerCase().replace(/^k\.?\s*/, "").replace(/\s+/g, " ").trim();
    const v = M[key];
    if (v) { saveRow_("staff", { id: s.id, designation: v[0], subject: v[1] }, "system"); n++; }
  });
  clearContentCache_(); log_("system", "TGT posts updated", String(n));
  Logger.log("Changed " + n);
}
