/* Opticos by NYMO: interactive product screens (made-up patients only).
   Called by <NymoBehaviour/> after initCore, once per page view. Every listener is tied to `signal`,
   so nothing runs on after the visitor leaves the page.
   Each block is driven by a data-attribute and works without the others. */
import { initDemo } from "./demo.js";

export function initSite(signal) {
  "use strict";
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var track = function (e, x) { window.nymoTrack && window.nymoTrack(e, x || {}); };
  var on = function (el, ev, fn) { if (el) el.addEventListener(ev, fn, { signal: signal }); };
  function flash(el) { if (reduce || !el) return; el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  function nowTime() { var t = new Date(); return ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2); }
  function press(group, btn) { group.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); }); }
  function pressed(b) { return b.getAttribute("aria-pressed") === "true"; }
  function toggle(b) { b.setAttribute("aria-pressed", pressed(b) ? "false" : "true"); }

  /* ---------- tabs: arrows, Home and End move between tabs, select follows focus ---------- */
  $$("[data-tabset]").forEach(function (s) {
    var tabs = $$('[role="tab"]', s), panels = $$('[role="tabpanel"]', s);
    function select(i) {
      tabs.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach(function (p, k) { p.hidden = k !== i; });
    }
    tabs.forEach(function (t, i) {
      on(t, "click", function () { select(i); });
      on(t, "keydown", function (e) {
        var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); n = (n + tabs.length) % tabs.length; select(n); tabs[n].focus();
      });
    });
  });

  /* ---------- small parts: ticks, one-off actions, filters ---------- */
  $$("[data-tick]").forEach(function (t) { on(t, "click", function () { toggle(t); }); });
  $$("[data-do]").forEach(function (b) {
    on(b, "click", function () { var p = $(".done-msg", b.parentNode); p.hidden = false; $("span", p).textContent = b.dataset.do; flash(p); b.disabled = true; });
  });
  $$("[data-filter]").forEach(function (s) {
    var btns = $$("[data-f]", s), rows = $$("[data-s]", s);
    btns.forEach(function (b) { on(b, "click", function () { press(btns, b); rows.forEach(function (r) { r.hidden = b.dataset.f !== "all" && r.dataset.s !== b.dataset.f; }); }); });
  });

  /* ---------- choose one: figures, prices and bars change together ---------- */
  $$("[data-pick]").forEach(function (s) {
    var btns = $$("[data-pick-btn]", s), outs = $$("[data-out]", s), bars = $$("[data-bar]", s);
    btns.forEach(function (b) {
      on(b, "click", function () {
        var v = JSON.parse(b.dataset.pickBtn); press(btns, b);
        outs.forEach(function (o) { o.textContent = v[o.dataset.out]; });
        bars.forEach(function (x) { x.style[x.dataset.barH === undefined ? "width" : "height"] = v[x.dataset.bar]; });
      });
    });
  });

  /* ---------- the two-eye record: one visit, both eyes ---------- */
  $$("[data-er]").forEach(function (s) {
    var btns = $$("[data-er-visit]", s), texts = $$("[data-er-t]", s), dots = $$("[data-er-dot]", s);
    btns.forEach(function (b, i) {
      on(b, "click", function () {
        press(btns, b);
        texts.forEach(function (t) { t.textContent = JSON.parse(t.dataset.erT)[i]; });
        dots.forEach(function (c) { var p = JSON.parse(c.dataset.pts)[i]; c.setAttribute("cx", p[0]); c.setAttribute("cy", p[1]); });
        track("two_eye_visit", {});
      });
    });
  });

  /* ---------- clinic flow board: a patient moves on one stage; the last stage goes back to the first ---------- */
  $$("[data-flow]").forEach(function (s) {
    var cols = $$("[data-stage]", s), live = $("[data-flow-live]", s);
    on(s, "click", function (e) {
      var b = e.target.closest("[data-pt]"); if (!b) return;
      var i = cols.indexOf(b.parentNode), to = cols[(i + 1) % cols.length];
      $("small", b).textContent = "Moved at " + nowTime(); to.appendChild(b);
      cols.forEach(function (c) { $("[data-n]", c).textContent = $$("[data-pt]", c).length; });
      live.textContent = b.dataset.pt + ": " + to.dataset.stage; b.focus({ preventScroll: true }); flash(b);
    });
  });

  /* ---------- scans: compare today with an earlier visit ---------- */
  $$("[data-oct]").forEach(function (s) {
    var btns = $$("[data-oct-btn]", s);
    btns.forEach(function (b) {
      on(b, "click", function () {
        press(btns, b);
        $$("[data-oct-past]", s).forEach(function (f) { f.hidden = f.dataset.octPast !== b.dataset.octBtn; });
        $$("[data-oct-text]", s).forEach(function (f) { f.hidden = f.dataset.octText !== b.dataset.octBtn; });
      });
    });
  });

  /* ---------- injection intervals, 4 to 16 weeks, one eye at a time ---------- */
  $$("[data-gap]").forEach(function (s) {
    var v = JSON.parse(s.dataset.gap), btns = $$("[data-gap-by]", s);
    btns.forEach(function (b) {
      on(b, "click", function () {
        v.gap = Math.max(4, Math.min(16, v.gap + +b.dataset.gapBy));
        $("[data-gap-text]", s).textContent = v.gap + " weeks";
        $("[data-gap-next]", s).style.left = ((v.last + v.gap) / 38) * 100 + "%";
        btns.forEach(function (x) { x.setAttribute("aria-disabled", (+x.dataset.gapBy < 0 ? v.gap <= 4 : v.gap >= 16) ? "true" : "false"); });
      });
    });
  });

  /* ---------- theatre check: the marked eye has to match the plan ---------- */
  $$("[data-eyecheck]").forEach(function (s) {
    var btns = $$("[data-eye-btn]", s), msg = $("[data-eye-msg]", s);
    btns.forEach(function (b) {
      on(b, "click", function () {
        var ok = b.dataset.eyeBtn === s.dataset.eyecheck; press(btns, b);
        s.classList.toggle("ok", ok); s.classList.toggle("stop", !ok);
        msg.textContent = ok ? "Matches the plan: right eye. Recorded at " + nowTime() : "Stop. The plan and the consent record say right eye.";
        track("demo_eye_check", { match: ok });
      });
    });
  });

  /* ---------- cooling-off: the earliest date moves with the clinic's own period ---------- */
  $$("[data-cool]").forEach(function (s) {
    var btns = $$("[data-days]", s), out = $("[data-cool-out]", s);
    btns.forEach(function (b) {
      on(b, "click", function () {
        var t = new Date(s.dataset.cool + "T12:00:00Z"); t.setUTCDate(t.getUTCDate() + +b.dataset.days); press(btns, b);
        out.textContent = t.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).replace(",", "");
      });
    });
  });

  /* ---------- patient answers and drop schedule ---------- */
  $$("[data-prom]").forEach(function (s) {
    var btns = $$("[data-prom-btn]", s);
    btns.forEach(function (b) { on(b, "click", function () { press(btns, b); $("[data-prom-bar]", s).style.width = b.dataset.promBtn + "%"; $("[data-prom-text]", s).textContent = b.textContent; }); });
  });
  $$("[data-drops]").forEach(function (s) {
    var all = $$("[data-drop]", s);
    all.forEach(function (b) { on(b, "click", function () { toggle(b); $("[data-drops-n]", s).textContent = all.filter(pressed).length + " of " + all.length; }); });
  });

  /* ---------- AI scribe: a draft until the clinician approves it ---------- */
  $$("[data-ai]").forEach(function (a) {
    var state = $("[data-ai-state]", a), stamp = $("[data-approved]", a), wait = $("[data-ai-wait]", a), appr = $("[data-approve]", a), reset = $("[data-ai-reset]", a);
    on(reset, "click", function () { stamp.hidden = true; wait.hidden = false; state.textContent = "Draft, not approved"; state.className = "pill pill-info"; a.classList.add("is-waiting"); appr.focus(); });
    on(appr, "click", function () {
      $("[data-approved-time]", a).textContent = "Today, " + nowTime();
      state.textContent = "Approved"; state.className = "pill pill-ok"; stamp.hidden = false; wait.hidden = true; a.classList.remove("is-waiting");
      flash(stamp); reset.focus(); track("demo_ai_approved", {});
    });
  });

  /* ---------- AI receptionist: the call plays line by line. The full text is always in the page ---------- */
  $$("[data-call]").forEach(function (s) {
    var lines = $$(".chat p", s).concat($(".booked", s)), timers = [];
    function stop() { timers.forEach(clearTimeout); timers = []; }
    function play() {
      stop(); if (reduce) return;
      s.classList.add("playing"); lines.forEach(function (l) { l.classList.remove("in"); });
      lines.forEach(function (l, i) { timers.push(setTimeout(function () { l.classList.add("in"); if (i === lines.length - 1) s.classList.remove("playing"); }, 300 + i * 1100)); });
    }
    on($("[data-call-again]", s), "click", play);
    if (reduce) { $("[data-call-again]", s).hidden = true; return; }
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); play(); } }, { threshold: 0.35 });
    io.observe(s);
    signal.addEventListener("abort", function () { io.disconnect(); stop(); });
  });

  initDemo(signal);
}
