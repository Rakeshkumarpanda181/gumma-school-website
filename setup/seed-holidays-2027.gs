function zzSeedHolidays2027() {
  const H = [
    ["2027-01-01","","New Year's Day",""],["2027-01-14","","Makar Sankranti",""],
    ["2027-01-23","","Subash Chandra Bose Jayanti / Vir Surendrasai Jayanti","O"],["2027-01-26","","Republic Day","O"],
    ["2027-02-11","","Basanta Panchami","O"],["2027-03-06","","Maha Shibaratri",""],["2027-03-10","","Id-ul-Fitr",""],
    ["2027-03-22","","Dola Purnima",""],["2027-03-23","","Holi",""],["2027-03-26","","Good Friday",""],
    ["2027-04-01","","Utkal Divas","O"],["2027-04-14","","Maha Bishuba Sankranti / Dr. B.R. Ambedkar Jayanti",""],
    ["2027-04-15","","Shree Rama Navami",""],["2027-05-05","2027-06-17","Summer Vacation","38 days"],
    ["2027-07-05","","Ratha Yatra",""],["2027-07-13","","Bahuda Yatra",""],
    ["2027-08-15","","Independence Day / Birthday of Prophet Mohammad","O"],["2027-08-17","","Jhulana Purnima",""],
    ["2027-08-24","","Janmastami",""],["2027-09-04","","Ganesh Puja","O"],["2027-09-05","","Guru Dibas","O"],
    ["2027-09-06","","Day Following Nuakhai",""],["2027-09-30","","Mahalaya",""],["2027-10-02","","Gandhi Jayanti","O"],
    ["2027-10-06","2027-10-16","Puja Vacation","10 days"],["2027-10-29","","Diwali",""],["2027-11-12","","Badaosha",""],
    ["2027-11-14","","Sishu Dibas","O"],["2027-12-09","","Manabasa Sesa Gurabara",""],["2027-12-23","2027-12-31","Winter Vacation","8 days"]];
  const have = {}; readTable_("events").forEach(function (e) { have[e.date + "|" + e.title] = 1; });
  let n = 0;
  H.forEach(function (h) {
    if (have[h[0] + "|" + h[2]]) return;
    saveRow_("events", { date: h[0], end_date: h[1], title: h[2], type: "Holiday", detail: h[3] === "O" ? "Observation in school" : h[3], visible: true }, "system"); n++;
  });
  clearContentCache_(); Logger.log("Added " + n);
}
