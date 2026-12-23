function zzSeedNonTeaching2026() {
  // Non-teaching staff, UDISE list 23.12.2026. [sl.no, name, designation, role]
  const S = [
    [23, "Pravat Sabar", "Night Watchman / Security Guard", "Non-Teaching Staff"],
    [24, "Basudev Behera", "Junior Clerk (LDC / JOA)", "Non-Teaching Staff"],
    [25, "Saraswati Paik", "Shishu Sevika", "Non-Teaching Staff"]];
  const have = {}; readTable_("staff").forEach(function (s) { have[String(s.name).toLowerCase().trim()] = s; });
  let added = 0;
  S.forEach(function (x) {
    const old = have[x[1].toLowerCase()];
    if (old) saveRow_("staff", { id: old.id, sort: x[0] }, "system");
    else { saveRow_("staff", { name: x[1], designation: x[2], subject: x[3], sort: x[0], photo: "" }, "system"); added++; }
  });
  clearContentCache_(); log_("system", "non-teaching staff added", String(added));
  Logger.log("Added " + added);
}
