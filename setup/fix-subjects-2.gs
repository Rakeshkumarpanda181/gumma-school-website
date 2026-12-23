function zzFixSubjects2() {
  let n = 0;
  readTable_("staff").forEach(function (s) {
    const name = String(s.name).trim().toLowerCase(), d = String(s.designation);
    if (name === "ampolu ravi kumar") { saveRow_("staff", { id: s.id, subject: "Administration & Supervision" }, "system"); n++; }
    else if (name === "kalyani sabara" && d !== "TGT (CBZ)") { saveRow_("staff", { id: s.id, designation: "TGT (CBZ)", subject: "Chemistry, Botany & Zoology" }, "system"); n++; }
    else if (d === "Asst. Teacher") { saveRow_("staff", { id: s.id, subject: "All Subjects" }, "system"); n++; }
  });
  clearContentCache_(); log_("system", "staff subjects updated", String(n));
  Logger.log("Changed " + n);
}
