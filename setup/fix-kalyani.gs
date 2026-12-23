function zzFixKalyani() {
  let n = 0;
  readTable_("staff").forEach(function (s) {
    if (String(s.name).trim().toLowerCase() === "kalyani sabara") { saveRow_("staff", { id: s.id, designation: "TGT (CBZ)", subject: "Chemistry, Botany & Zoology" }, "system"); n++; }
  });
  clearContentCache_(); Logger.log("Changed " + n);
}
