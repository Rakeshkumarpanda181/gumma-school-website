function zzSetStaffPhotos() {
  const P = [
    ["mruduhasini limma", "images/staff/mruduhasini-limma.jpg"],
    ["rakesh kumar panda", "images/staff/rakesh-kumar-panda.jpg"],
    ["ampolu ravi kumar", "images/staff/ampolu-ravi-kumar.jpg"],
    ["manoj kumar pattanayak", "images/staff/manoj-kumar-pattanayak.jpg"],
    ["k anand kumar", "images/staff/k-anand-kumar.jpg"],
    ["bishnu santosh dash", "images/staff/bishnu-santosh-dash.jpg"],
    ["bighnaraj mallik", "images/staff/bighnaraj-mallik.jpg"],
    ["pranita kumari panda", "images/staff/pranita-kumari-panda.jpg"],
    ["namita mohanty", "images/staff/namita-mohanty.jpg"],
    ["v bhagya prabha", "images/staff/v-bhagya-prabha.jpg"],
    ["samita sahu", "images/staff/samita-sahu.jpg"],
    ["sujata kumari mali", "images/staff/sujata-kumari-mali.jpg"],
    ["kalyani sabara", "images/staff/kalyani-sabara.jpg"],
    ["jeetendra kumar pani", "images/staff/jeetendra-kumar-pani.jpg"],
    ["mesiel gamango", "images/staff/mesiel-gamango.jpg"],
    ["dushmant kumar behera", "images/staff/dushmant-kumar-behera.jpg"],
    ["sanjukta kumari raju", "images/staff/sanjukta-kumari-raju.jpg"],
    ["k.vasudeva reddy", "images/staff/k-vasudeva-reddy.jpg"],
    ["turangi murali", "images/staff/turangi-murali.jpg"],
    ["basudev behera", "images/staff/basudev-behera.jpg"],
    ["debananda baikar", "images/staff/debananda-baikar.jpg"]];
  const map = {}; P.forEach(function (p) { map[p[0]] = p[1]; });
  let n = 0;
  readTable_("staff").forEach(function (s) {
    const url = map[String(s.name).trim().toLowerCase()];
    if (url) { saveRow_("staff", { id: s.id, photo: url }, "system"); n++; }
  });
  clearContentCache_(); log_("system", "staff photos added", String(n));
  Logger.log("Photos set " + n);
}
