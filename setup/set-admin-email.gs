function zzSetAdminEmail() {
  setUserField_("admin", "email", cleanEmail_("headmastergumma@gmail.com, rakeshkumarpanda118@gmail.com"));
  log_("system", "set email", "admin");
  Logger.log("admin email = " + maskEmail_(readTable_("users").filter(function (u) { return u.username === "admin"; })[0].email));
}
