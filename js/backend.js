/* ============================================================
   Connection to the market's database (Supabase, project "pfm-website", Singapore).
   The address and the key below are PUBLIC by design: every visitor's browser needs them.
   What each person may read or change is decided by the lock rules in the database
   (supabase/schema.sql), not by this file. Never put the secret key or a password here.
   ============================================================ */
(function () {
  "use strict";
  var BASE = "https://fcyuhgqxydbyndkzrfjs.supabase.co";
  var KEY = "sb_publishable_71ScNcxOtrREUl260sqPaQ_M3Pm_n7H";
  var SKEY = "pfm_session";            // the signed-in staff member, kept in this browser

  function call(method, path, body, token, headers, keepalive) {
    var h = { apikey: KEY }, blob = typeof Blob !== "undefined" && body instanceof Blob;
    if (token) h.Authorization = "Bearer " + token;
    if (body !== undefined && !blob) h["Content-Type"] = "application/json";
    if (headers) Object.keys(headers).forEach(function (k) { h[k] = headers[k]; });
    return fetch(BASE + path, { method: method, headers: h, keepalive: !!keepalive,
      body: body === undefined ? undefined : (blob ? body : JSON.stringify(body)) })
      .then(function (r) {
        return r.text().then(function (t) {
          var d = null; try { d = t ? JSON.parse(t) : null; } catch (e) {}
          if (!r.ok) {
            var err = new Error((d && (d.msg || d.message || d.error_description || d.error)) || ("HTTP " + r.status));
            err.status = r.status; err.code = d && (d.error_code || d.code); throw err;
          }
          return d;
        });
      });
  }

  /* ---------- session ---------- */
  function getS() { try { return JSON.parse(localStorage.getItem(SKEY) || "null"); } catch (e) { return null; } }
  function setS(s) { try { if (s) localStorage.setItem(SKEY, JSON.stringify(s)); else localStorage.removeItem(SKEY); } catch (e) {} }
  function keep(d) {
    if (!d || !d.access_token) return null;
    var s = { access_token: d.access_token, refresh_token: d.refresh_token,
      expires_at: d.expires_at || Math.floor(Date.now() / 1000) + (d.expires_in || 3600),
      user: d.user ? { id: d.user.id, email: d.user.email } : null };
    setS(s); return s;
  }
  var refreshing = null;
  function token() {                    // a valid access token, or null when nobody is signed in
    var s = getS();
    if (!s) return Promise.resolve(null);
    if (s.expires_at * 1000 - Date.now() > 60000) return Promise.resolve(s.access_token);
    if (!refreshing) {
      refreshing = call("POST", "/auth/v1/token?grant_type=refresh_token", { refresh_token: s.refresh_token })
        .then(function (d) { refreshing = null; var n = keep(d); return n ? n.access_token : null; },
              function (e) { refreshing = null; if (e.status >= 400 && e.status < 500) { setS(null); return null; } throw e; });
    }
    return refreshing;
  }
  function authed(method, path, body, headers) {
    return token().then(function (t) {
      if (!t) { var e = new Error("Not signed in"); e.status = 401; throw e; }
      return call(method, path, body, t, headers);
    });
  }

  window.PFM_DB = {
    /* public (no login): what any visitor may do */
    read: function (path) { return call("GET", "/rest/v1/" + path); },
    /* online payment: the server function supabase/functions/pay (it holds the secret key; the browser never does) */
    pay: function (body) { return call("POST", "/functions/v1/pay", body); },
    add: function (table, row) { return call("POST", "/rest/v1/" + table, row, null, { Prefer: "return=minimal" }, true); },

    /* staff */
    session: getS,
    signIn: function (email, password) { return call("POST", "/auth/v1/token?grant_type=password", { email: email, password: password }).then(keep); },
    signUp: function (email, password, back) {
      return call("POST", "/auth/v1/signup" + (back ? "?redirect_to=" + encodeURIComponent(back) : ""), { email: email, password: password }).then(keep);
    },
    recover: function (email, back) { return call("POST", "/auth/v1/recover" + (back ? "?redirect_to=" + encodeURIComponent(back) : ""), { email: email }); },
    /* the owner opens an account for a team member (email + password). The new person's session is NOT kept: the owner stays signed in.
       Works without any email only when "Confirm email" is off in Supabase; `settings` tells (mailer_autoconfirm). */
    settings: function () { return call("GET", "/auth/v1/settings"); },
    createUser: function (email, password) { return call("POST", "/auth/v1/signup", { email: email, password: password }); },
    setPassword: function (password) { return authed("PUT", "/auth/v1/user", { password: password }); },
    signOut: function () {
      var s = getS(); setS(null);
      return s ? call("POST", "/auth/v1/logout?scope=local", undefined, s.access_token).catch(function () {}) : Promise.resolve();
    },
    /* a link from a confirmation or reset email comes back with the session in the address (#access_token=...) */
    fromLink: function () {
      var h = new URLSearchParams((location.hash || "").replace(/^#/, ""));
      if (!h.get("access_token")) return Promise.resolve(null);
      var d = { access_token: h.get("access_token"), refresh_token: h.get("refresh_token"), expires_in: +h.get("expires_in") || 3600 }, type = h.get("type");
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
      return call("GET", "/auth/v1/user", undefined, d.access_token).then(function (u) { d.user = u; keep(d); return type || "link"; });
    },
    rpc: function (fn, args) { return authed("POST", "/rest/v1/rpc/" + fn, args || {}); },
    get: function (path) { return authed("GET", "/rest/v1/" + path); },
    insert: function (table, row) { return authed("POST", "/rest/v1/" + table, row, { Prefer: "return=minimal" }); },
    upsert: function (table, row) { return authed("POST", "/rest/v1/" + table, row, { Prefer: "resolution=merge-duplicates,return=minimal" }); },
    update: function (path, row) { return authed("PATCH", "/rest/v1/" + path, row, { Prefer: "return=minimal" }); },
    remove: function (path) { return authed("DELETE", "/rest/v1/" + path, undefined, { Prefer: "return=minimal" }); },
    upload: function (name, blob) {
      return authed("POST", "/storage/v1/object/photos/" + name, blob, { "Content-Type": blob.type || "image/jpeg", "Cache-Control": "max-age=31536000" })
        .then(function () { return BASE + "/storage/v1/object/public/photos/" + name; });
    }
  };
})();
