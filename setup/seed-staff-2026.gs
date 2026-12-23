function zzSeedStaff2026() {
  // From UDISE staff list dated 23.12.2026 (deputation staff left out). [sl.no, name, designation]
  const S = [
    [1, "Ampolu Ravi Kumar", "Principal-cum-Headmaster"],
    [2, "K Anand Kumar", "TGT (Trained Graduate Teacher)"],
    [3, "Manoj Kumar Pattanayak", "TGT (Trained Graduate Teacher)"],
    [4, "Mesiel Gamango", "TGT (Trained Graduate Teacher)"],
    [5, "Garikipati Lingaraju", "TGT (Trained Graduate Teacher)"],
    [6, "Kalyani Sabara", "TGT (Trained Graduate Teacher)"],
    [7, "Debananda Baikar", "TGT (Trained Graduate Teacher)"],
    [8, "Bighnaraj Mallik", "TGT (Trained Graduate Teacher)"],
    [9, "Bishnu Santosh Dash", "TGT (Trained Graduate Teacher)"],
    [10, "Vasudeva Reddy", "PRT (Primary Teacher)"],
    [11, "Mruduhasini Limma", "PRT (Primary Teacher)"],
    [12, "Harikrushna Nayak", "PRT (Primary Teacher)"],
    [13, "Turangi Murali", "PRT (Primary Teacher)"],
    [14, "V Bhagya Prabha", "PRT (Primary Teacher)"],
    [15, "Samita Sahu", "NTT (Pre-Primary Teacher)"],
    [16, "Sujata Kumari Mali", "PRT (Primary Teacher)"],
    [17, "Santosh Kumar Limma", "PRT (Primary Teacher)"],
    [18, "Pindas Beborta", "PRT (Primary Teacher)"],
    [19, "Jeetendra Kumar Pani", "PRT (Primary Teacher)"],
    [20, "Sanjukta Kumari Raju", "PRT (Primary Teacher)"],
    [21, "Namita Mohanty", "PRT (Primary Teacher)"],
    [22, "Lokanath Panda", "Instructor (Guest Faculty)"]];
  const have = {}; readTable_("staff").forEach(function (s) { have[String(s.name).toLowerCase().replace(/\s+/g, " ").trim()] = s; });
  let added = 0, updated = 0;
  S.forEach(function (x) {
    const old = have[x[1].toLowerCase()];
    if (old) { saveRow_("staff", { id: old.id, sort: x[0] }, "system"); updated++; }
    else { saveRow_("staff", { name: x[1], designation: x[2], subject: "", sort: x[0], photo: "" }, "system"); added++; }
  });
  clearContentCache_(); log_("system", "staff list imported", added + " added, " + updated + " re-ordered");
  Logger.log("Added " + added + ", re-ordered " + updated);
}
