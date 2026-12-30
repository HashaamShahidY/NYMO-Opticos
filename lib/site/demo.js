/* Opticos demo clinic websites. Everything stays on the page: no booking is made, nothing is sent and nothing is charged. */
export function initDemo(signal) {
  "use strict";
  var site = document.querySelector("[data-demo-site]"); if (!site) return;
  var $ = function (s, c) { return (c || site).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || site).querySelectorAll(s)); };
  var on = function (el, ev, fn) { if (el) el.addEventListener(ev, fn, { signal: signal }); };
  var track = function (e, x) { window.nymoTrack && window.nymoTrack(e, x || {}); };
  var name = site.dataset.demoSite;
  track("demo_site_view", { demo: name });
  on($("[data-demo-cta]"), "click", function () { track("demo_site_cta", { demo: name }); });

  var f = $("[data-book]"), go = $("[data-book-go]", f), pay = $("[data-pay]", f), done = $("[data-done]", f), sum = $("[data-book-sum]", f), cost = $("[data-book-cost]", f);
  function chosen(n) { return $('input[name="' + n + '"]:checked', f); }
  function update() {
    var c = +chosen("s").dataset.cost;
    sum.textContent = chosen("s").value + ", " + chosen("d").value + " January at " + chosen("t").value;
    cost.textContent = c ? "£" + c : "Free"; go.textContent = c ? "Continue to payment" : "Confirm booking";
    pay.hidden = true; done.hidden = true; go.hidden = false;
  }
  function finish() { $("[data-done-text]", f).textContent = "Booked: " + sum.textContent; pay.hidden = true; go.hidden = true; done.hidden = false; $("[data-book-reset]", f).focus({ preventScroll: true }); track("demo_booking", { demo: name }); }
  on(f, "change", update);
  on(f, "submit", function (e) { e.preventDefault(); if (+chosen("s").dataset.cost) { go.hidden = true; pay.hidden = false; pay.focus({ preventScroll: true }); } else finish(); });
  on($("[data-pay-go]", f), "click", finish);
  on($("[data-book-reset]", f), "click", function () { f.reset(); update(); chosen("s").focus(); });

  var chat = $("[data-chat]"), tog = $("[data-chat-tog]"), box = $("#dm-chat-in"), log = $("[data-chat-log]");
  function open(v) { box.hidden = !v; tog.setAttribute("aria-expanded", v ? "true" : "false"); chat.classList.toggle("open", v); if (v) $("[data-q]").focus({ preventScroll: true }); else tog.focus({ preventScroll: true }); }
  function add(text, me) { var p = document.createElement("p"); if (me) p.className = "me"; p.textContent = text; log.appendChild(p); log.scrollTop = log.scrollHeight; }
  on(tog, "click", function () { open(box.hidden); });
  on($("[data-chat-close]"), "click", function () { open(false); });
  on(chat, "keydown", function (e) { if (e.key === "Escape" && !box.hidden) open(false); });
  $$("[data-q]").forEach(function (b) { on(b, "click", function () { add(b.textContent, true); add(b.dataset.q); }); });
}
