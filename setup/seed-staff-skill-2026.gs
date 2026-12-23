function zzSeedSkill2026() {
  // Skill education staff, UDISE list 23.12.2026. [sl.no, name, designation, role]
  const S = [
    [26, "Dushmant Kumar Behera", "Vocational Trainer", "Skill Education"],
    [27, "Rakesh Kumar Panda", "Robotics Trainer", "Skill Education"],
    [28, "Pranita Kumari Panda", "Vocational Trainer", "Skill Education"]];
  const have = {}; readTable_("staff").forEach(function (s) { have[String(s.name).toLowerCase().trim()] = s; });
  let added = 0;
  S.forEach(function (x) {
    const old = have[x[1].toLowerCase()];
    if (old) saveRow_("staff", { id: old.id, sort: x[0], designation: x[2], subject: x[3] }, "system");
    else { saveRow_("staff", { name: x[1], designation: x[2], subject: x[3], sort: x[0], photo: "" }, "system"); added++; }
  });
  clearContentCache_(); log_("system", "skill staff added", String(added));
  Logger.log("Added " + added);
}
