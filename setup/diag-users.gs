function zzDiagUsers() {
  // Read-only check: usernames, roles and the shape of stored hashes (no secrets printed).
  readTable_("users").forEach(function (u) {
    const h = String(u.hash || "");
    Logger.log(JSON.stringify({ user: "[" + u.username + "]", type: typeof u.username, role: u.role, email: u.email ? "set" : "none",
      hashKind: h.slice(0, 7), hashLen: h.length, saltLen: String(u.salt || "").length }));
  });
  Logger.log("LAST " + JSON.stringify(readTable_("activity").slice(-12).map(function (a) { return [a.time || a.created_at, a.user, a.action, a.detail]; })));
}
