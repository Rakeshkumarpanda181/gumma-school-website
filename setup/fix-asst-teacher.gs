function zzFixAsstTeacher() {
  let n = 0;
  readTable_("staff").forEach(function (s) {
    if (/^PRT\b|Primary Teacher/i.test(String(s.designation)) && !/Pre-Primary/i.test(String(s.designation))) { saveRow_("staff", { id: s.id, designation: "Asst. Teacher" }, "system"); n++; }
  });
  clearContentCache_(); log_("system", "designation changed", n + " × Primary Teacher → Asst. Teacher");
  Logger.log("Changed " + n);
}
