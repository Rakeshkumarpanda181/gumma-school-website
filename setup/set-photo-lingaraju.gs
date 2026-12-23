function zzSetPhotoLingaraju() {
  let n = 0;
  readTable_("staff").forEach(function (s) { if (String(s.name).trim().toLowerCase() === "garikipati lingaraju") { saveRow_("staff", { id: s.id, photo: "images/staff/garikipati-lingaraju.jpg" }, "system"); n++; } });
  clearContentCache_(); Logger.log("Photos set " + n);
}
