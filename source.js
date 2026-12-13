// Where did this visitor come from? Remembers the first and the latest tagged visit (utm_* link tags or an
// outside referrer) in this browser only, and adds them as hidden fields to the site's Formspree forms, so an
// access request arrives saying e.g. "linkedin / social / 2026-W51 / profile → /blog/… (2026-12-17)".
// Nothing is sent anywhere unless the visitor submits a form.
(function () {
  var KEY = "sp-source", DAYS = 90;
  var now = new Date(), today = now.toISOString().slice(0, 10);
  var q = new URLSearchParams(location.search);
  var tags = ["utm_source", "utm_medium", "utm_campaign", "utm_content"].map(function (k) { return (q.get(k) || "").slice(0, 60); });
  var ref = "";
  try { var r = document.referrer && new URL(document.referrer); if (r && r.hostname !== location.hostname) ref = r.hostname.replace(/^www\./, ""); } catch (e) {}
  var visit = null;
  if (tags[0]) visit = tags.filter(Boolean).join(" / ");
  else if (ref) visit = "referral / " + ref;
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  if (saved.first && (now - new Date(saved.first.date)) / 864e5 > DAYS) saved = {};
  if (visit) {
    var hit = { src: visit, page: location.pathname, date: today };
    if (!saved.first) saved.first = hit;
    saved.last = hit;
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
  }
  var fmt = function (h) { return h ? h.src + " → " + h.page + " (" + h.date + ")" : ""; };
  function fill() {
    var forms = document.querySelectorAll('form[action*="formspree.io"]');
    Array.prototype.forEach.call(forms, function (f) {
      [["source_first", fmt(saved.first) || "direct"], ["source_last", fmt(saved.last) || "direct"], ["source_page", location.pathname]].forEach(function (p) {
        var el = f.querySelector('input[name="' + p[0] + '"]');
        if (!el) { el = document.createElement("input"); el.type = "hidden"; el.name = p[0]; f.appendChild(el); }
        el.value = p[1];
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fill); else fill();
})();
