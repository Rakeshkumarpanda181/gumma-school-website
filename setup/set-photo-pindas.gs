function zzSetPhotoPindas() {
  let n = 0;
  readTable_("staff").forEach(function (s) { if (String(s.name).trim().toLowerCase() === "pindas beborta") { saveRow_("staff", { id: s.id, photo: "images/staff/pindas-beborta.jpg" }, "system"); n++; } });
  clearContentCache_(); Logger.log("Photos set " + n);
}
