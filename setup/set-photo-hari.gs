function zzSetPhotoHari() {
  let n = 0;
  readTable_("staff").forEach(function (s) { if (String(s.name).trim().toLowerCase() === "harikrushna nayak") { saveRow_("staff", { id: s.id, photo: "images/staff/harikrushna-nayak.jpg" }, "system"); n++; } });
  clearContentCache_(); Logger.log("Photos set " + n);
}
