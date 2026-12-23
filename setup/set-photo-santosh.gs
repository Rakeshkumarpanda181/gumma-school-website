function zzSetPhotoSantosh() {
  let n = 0;
  readTable_("staff").forEach(function (s) { if (String(s.name).trim().toLowerCase() === "santosh kumar limma") { saveRow_("staff", { id: s.id, photo: "images/staff/santosh-kumar-limma.jpg" }, "system"); n++; } });
  clearContentCache_(); Logger.log("Photos set " + n);
}
