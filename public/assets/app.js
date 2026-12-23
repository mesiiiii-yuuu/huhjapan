/* Huh?! Japan — shared behaviour (v3) */
(function () {
  "use strict";
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ICON_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-3.5-3.5"></path></svg>';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* no storage */ } }
  };
  let lastFocus = null;
  /* Japanese text: "|" in the data marks where a line may break, so phrases never split mid-word */
  function jpNodes(el, text) {
    el.textContent = "";
    text.split("|").forEach((part, i) => {
      if (i) el.appendChild(document.createElement("wbr"));
      el.appendChild(document.createTextNode(part));
    });
  }
  window.HUH = window.HUH || {};
  HUH.jpNodes = jpNodes;

  /* Menu */
  const menuBtn = $(".menu-btn"), nav = $(".nav");
  if (menuBtn && nav) menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  /* Search overlay */
  const overlay = document.createElement("div");
  overlay.className = "overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Search Huh?! Japan");
  overlay.innerHTML = '<div class="search-panel"><div class="bar">' + ICON_SEARCH +
    '<input type="search" id="site-q" placeholder="Where are you stuck? Try: tipping, onsen, bill" autocomplete="off" aria-label="Search">' +
    '<button type="button" class="x" data-close>Close</button></div><ul class="results" id="site-results"></ul></div>';
  document.body.appendChild(overlay);
  const sInput = $("#site-q", overlay), sResults = $("#site-results", overlay);
  const index = (window.HUH && HUH.searchIndex) ? HUH.searchIndex() : [];
  let sel = 0;
  function renderResults() {
    const words = sInput.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let hits;
    if (words.length) {
      hits = index.map(it => {
        const hay = (it.title + " " + it.text).toLowerCase();
        if (!words.every(w => hay.includes(w))) return null;
        return { it, s: it.title.toLowerCase().includes(words[0]) ? 2 : 1 };
      }).filter(Boolean).sort((a, b) => b.s - a.s).map(x => x.it).slice(0, 12);
    } else {
      hits = index.slice(0, 6);
    }
    sel = 0;
    sResults.innerHTML = "";
    const hint = t => { const li = document.createElement("li"); li.className = "hint"; li.textContent = t; sResults.appendChild(li); };
    if (!hits.length) { hint("Nothing yet. Try a simpler word, like \"train\" or \"food\". Still stuck? Ask on Instagram @huhjapan."); return; }
    if (!words.length) hint("Start here");
    hits.forEach((h, i) => {
      const li = document.createElement("li"), a = document.createElement("a");
      a.href = h.url; if (i === 0) a.classList.add("sel");
      const rt = document.createElement("span"); rt.className = "rt"; rt.textContent = h.type;
      const tt = document.createElement("span"); tt.className = "rtitle"; tt.textContent = h.title;
      a.append(rt, tt); a.addEventListener("click", closeSearch);
      li.appendChild(a); sResults.appendChild(li);
    });
  }
  function openSearch(q) {
    lastFocus = document.activeElement;
    overlay.classList.add("open"); document.body.classList.add("lock");
    sInput.value = q || ""; renderResults();
    setTimeout(() => sInput.focus(), 10);
  }
  function closeSearch() {
    overlay.classList.remove("open"); document.body.classList.remove("lock");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  sInput.addEventListener("input", renderResults);
  sInput.addEventListener("keydown", e => {
    const links = $$("a", sResults);
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && links.length) {
      e.preventDefault(); links[sel].classList.remove("sel");
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
      links[sel].classList.add("sel"); links[sel].scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && links[sel]) { e.preventDefault(); closeSearch(); location.href = links[sel].href; }
  });
  overlay.addEventListener("click", e => { if (e.target === overlay || e.target.closest("[data-close]")) closeSearch(); });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-open-search]");
    if (b) openSearch(b.dataset.q || "");
  });

  /* Show-to-staff */
  const show = document.createElement("div");
  show.className = "show-panel";
  show.setAttribute("role", "dialog"); show.setAttribute("aria-modal", "true"); show.setAttribute("aria-label", "Phrase to show staff");
  show.innerHTML = '<div class="bar"><span>Show this to staff</span><button type="button" class="close">Close</button></div><div class="body"><div class="s-jp" lang="ja"></div><div class="s-r"></div><div class="s-en"></div><div class="s-hint">Turn your phone toward the person you are talking to.</div></div>';
  document.body.appendChild(show);
  function openShow(p) {
    lastFocus = document.activeElement;
    jpNodes($(".s-jp", show), p.jp); $(".s-r", show).textContent = p.r; $(".s-en", show).textContent = p.en;
    show.classList.add("open"); document.body.classList.add("lock"); $(".close", show).focus();
  }
  HUH.openShow = function (p) { show.classList.toggle("long", !!p.long); openShow(p); };
  function closeShow() { show.classList.remove("open"); document.body.classList.remove("lock"); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  $(".close", show).addEventListener("click", closeShow);
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-show]");
    if (!b || !window.HUH) return;
    const p = HUH.phrases.find(x => x.id === b.dataset.show);
    if (p) { show.classList.remove("long"); openShow(p); }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { if (show.classList.contains("open")) closeShow(); else if (overlay.classList.contains("open")) closeSearch(); return; }
    const typing = /input|textarea|select/i.test((document.activeElement || {}).tagName || "");
    if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) { e.preventDefault(); openSearch(""); }
  });

  /* Saved guides */
  function syncSaved() {
    const saved = store.get("huh-saved", []);
    $$("[data-save]").forEach(b => {
      const on = saved.includes(b.dataset.save);
      b.setAttribute("aria-pressed", String(on));
      const l = $(".l", b); if (l) l.textContent = on ? "Saved" : "Save";
    });
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-save]"); if (!b) return;
    let saved = store.get("huh-saved", []);
    saved = saved.includes(b.dataset.save) ? saved.filter(x => x !== b.dataset.save) : saved.concat(b.dataset.save);
    store.set("huh-saved", saved); syncSaved();
  });
  syncSaved();

  /* Progress + route highlight */
  const bar = $(".progress");
  const stops = $$(".route a");
  const heads = stops.map(a => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
  if (bar || heads.length) {
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      const h = document.documentElement;
      if (bar) bar.style.width = Math.min(100, h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + "%";
      let cur = heads[0];
      heads.forEach(el => { if (el.getBoundingClientRect().top < 160) cur = el; });
      stops.forEach(a => {
        const on = !!cur && a.getAttribute("href") === "#" + cur.id;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();
  }

  /* Departure board: highlight moves every few seconds */
  const board = $("[data-board]");
  if (board && !reduce) {
    const rows = $$("li", board);
    let i = 0;
    const labels = ["Now", "Next", "Later", "Later", "Later"];
    const paint = () => {
      rows.forEach((li, n) => {
        const pos = (n - i + rows.length) % rows.length;
        li.classList.toggle("now", pos === 0);
        const s = $(".s", li);
        const txt = labels[pos] || "Later";
        if (s.textContent !== txt) { s.textContent = txt; s.classList.remove("flip"); void s.offsetWidth; s.classList.add("flip"); }
      });
    };
    let timer = setInterval(() => { i = (i + 1) % rows.length; paint(); }, 3200);
    board.addEventListener("mouseenter", () => clearInterval(timer));
    board.addEventListener("mouseleave", () => { clearInterval(timer); timer = setInterval(() => { i = (i + 1) % rows.length; paint(); }, 3200); });
  }

  /* Japan clock */
  const clock = $("[data-clock]");
  if (clock) {
    const day = $("[data-clock-day]"), tipEl = $("[data-clock-tip]");
    const tick = () => {
      const now = new Date();
      clock.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit" }).format(now);
      if (day) day.textContent = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", weekday: "short", month: "short", day: "numeric" }).format(now);
      if (tipEl) {
        const hr = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Tokyo", hour: "2-digit", hour12: false }).format(now)) % 24;
        let tip = "Shops and restaurants are open. Go explore.";
        if (hr >= 23 || hr < 1) tip = "Last trains usually leave around midnight. Check yours now.";
        else if (hr < 5) tip = "Trains aren't running. Konbini are open, and so are some izakaya.";
        else if (hr < 7) tip = "First trains start running around 5am.";
        else if (hr < 9) tip = "Morning rush hour. Trains are packed, so travel light.";
        else if (hr >= 17 && hr < 19) tip = "Evening rush hour. Izakaya start filling up.";
        tipEl.textContent = tip;
      }
    };
    tick(); setInterval(tick, 20000);
  }

  /* Quiz */
  const quiz = $("#quiz");
  if (quiz && window.HUH) {
    const qEl = $(".quiz-q", quiz), res = $(".quiz-result", quiz), sc = $(".score", quiz), next = $("[data-next]", quiz);
    const opts = $$(".quiz-opts button", quiz);
    const LABEL = { ok: "OK", avoid: "Avoid", depends: "It depends" };
    const order = HUH.rude.map((_, i) => i).sort(() => Math.random() - 0.5);
    let n = 0, right = 0, done = 0, cur;
    const load = () => {
      cur = HUH.rude[order[n % order.length]];
      qEl.textContent = "Is it rude: " + cur.q.charAt(0).toLowerCase() + cur.q.slice(1) + "?";
      res.textContent = "";
      opts.forEach(o => { o.disabled = false; o.classList.remove("right", "wrong"); });
      next.hidden = true;
    };
    opts.forEach(o => o.addEventListener("click", () => {
      const ok = o.dataset.v === cur.v; done++; if (ok) right++;
      opts.forEach(x => { x.disabled = true; if (x.dataset.v === cur.v) x.classList.add("right"); });
      if (!ok) o.classList.add("wrong");
      res.innerHTML = ""; const b = document.createElement("b"); b.textContent = (ok ? "Nice. " : "Not quite. ") + LABEL[cur.v] + ". ";
      res.append(b, document.createTextNode(cur.a));
      sc.textContent = right + " of " + done + " right";
      next.hidden = false; next.focus();
    }));
    next.addEventListener("click", () => { n++; load(); opts[0].focus(); });
    load();
  }

  /* Split-flap text: letters flip in one by one, like a station board */
  function flapText(el, text) {
    if (reduce) { el.textContent = text; return; }
    el.textContent = "";
    el.setAttribute("aria-label", text);
    Array.from(text).forEach((ch, k) => {
      const s = document.createElement("span");
      s.className = "flap-ch"; s.setAttribute("aria-hidden", "true");
      s.style.animationDelay = (k * 22) + "ms";
      s.textContent = ch === " " ? "\u00a0" : ch;
      el.appendChild(s);
    });
  }
  HUH.flapText = flapText;
  if (board && !reduce) {
    const titles = $$(".t", board).map(t => ({ node: t.firstChild, text: t.firstChild.textContent }));
    const holders = titles.map(t => { const s = document.createElement("span"); t.node.replaceWith(s); s.textContent = t.text; return s; });
    const obs = new MutationObserver(() => {
      $$("li", board).forEach((li, k) => { if (li.classList.contains("now") && !li.dataset.flapped) { flapText(holders[k], titles[k].text); li.dataset.flapped = "1"; } if (!li.classList.contains("now")) delete li.dataset.flapped; });
    });
    obs.observe(board, { subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  /* Today's Huh?! (changes every day, Japan time) */
  const today = $("[data-today]");
  if (today && window.HUH) {
    const now = new Date();
    const ymd = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo" }).format(now);
    const dayNum = Math.floor(Date.parse(ymd + "T00:00:00Z") / 86400000);
    const item = HUH.rude[(dayNum * 7) % HUH.rude.length];
    const LABEL = { ok: "OK", avoid: "Avoid", depends: "It depends" };
    $("[data-today-date]", today).textContent = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", month: "short", day: "numeric" }).format(now);
    $("[data-today-q]", today).textContent = "Is it rude: " + item.q.charAt(0).toLowerCase() + item.q.slice(1) + "?";
    const ans = $("[data-today-a]", today), btn = $("[data-today-reveal]", today), link = $("[data-today-link]", today);
    link.href = "/is-this-rude/#" + item.id;
    btn.addEventListener("click", () => {
      ans.innerHTML = ""; const v = document.createElement("span"); v.className = "verdict v-" + item.v; v.textContent = LABEL[item.v];
      ans.append(v, document.createTextNode(" " + item.a)); ans.hidden = false; btn.hidden = true; link.hidden = false;
    });
  }

  /* Pronounce Japanese with the device's own voice */
  const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  function jaVoice() { return canSpeak ? speechSynthesis.getVoices().find(v => /^ja/i.test(v.lang)) : null; }
  if (canSpeak) { speechSynthesis.getVoices(); speechSynthesis.addEventListener && speechSynthesis.addEventListener("voiceschanged", () => {}); }
  function speak(text, btn) {
    const label = btn && (btn.querySelector(".l") || btn);
    const original = label ? label.textContent : "";
    const setLabel = t => { if (label) label.textContent = t; };
    if (!canSpeak) { setLabel("No voice here"); setTimeout(() => setLabel(original), 2200); return; }
    const voices = speechSynthesis.getVoices(), v = jaVoice();
    if (voices.length && !v) { setLabel("No Japanese voice"); setTimeout(() => setLabel(original), 2200); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/\|/g, ""));
    u.lang = "ja-JP"; u.rate = 0.85; if (v) u.voice = v;
    if (btn) { btn.classList.add("playing"); u.onend = u.onerror = () => btn.classList.remove("playing"); }
    speechSynthesis.speak(u);
  }
  HUH.speak = speak;
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-speak]");
    if (b) speak(b.dataset.speak, b);
  });
})();

/* v3.2 spot-the-rule arrows */
(function () {
  var list = document.querySelector('[data-spots]');
  if (!list) return;
  document.querySelectorAll('[data-spot]').forEach(function (b) {
    b.addEventListener('click', function () {
      var item = list.querySelector('.spot');
      var step = item ? item.getBoundingClientRect().width + 12 : 300;
      list.scrollBy({ left: step * Number(b.getAttribute('data-spot')), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
})();

/* v3.5 offline: service worker + add-to-home-screen hint */
(function () {
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
  }
  var tip = document.querySelector("[data-install]");
  if (!tip) return;
  var standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (standalone) return;
  var btn = tip.querySelector("[data-install-btn]"), ios = tip.querySelector("[data-install-ios]"), deferred = null;
  if (/iphone|ipad|ipod/i.test(navigator.userAgent)) { ios.hidden = false; tip.classList.add("show"); }
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault(); deferred = e; btn.hidden = false; tip.classList.add("show");
  });
  btn.addEventListener("click", function () {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.finally(function () { deferred = null; tip.classList.remove("show"); });
  });
})();

/* v3.6 "Huh?! / Knew it" votes */
(function () {
  var KEY = "huh-votes", VKEY = "huh-voter";
  function get(k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function voter() {
    var id = get(VKEY, null);
    if (!id) { id = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + "-" + Math.random().toString(36).slice(2, 12)); set(VKEY, id); }
    return id;
  }
  function result(box, c, mine) {
    var total = (c.huh || 0) + (c.knew || 0);
    var pct = total ? Math.round((c.huh || 0) / total * 100) : 0;
    box.classList.add("voted");
    box.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.v === mine)); });
    var r = box.querySelector(".hv-result");
    r.innerHTML = "";
    var bar = document.createElement("div"); bar.className = "hv-bar"; bar.setAttribute("aria-hidden", "true");
    var fill = document.createElement("span"); bar.appendChild(fill);
    var txt = document.createElement("p"); txt.className = "hv-txt";
    if (total < 3) txt.textContent = "Thanks! You're one of the first to answer this one.";
    else txt.innerHTML = "<b>" + pct + "%</b> said Huh?! · " + total.toLocaleString("en-US") + " answers";
    r.append(bar, txt); r.hidden = false;
    requestAnimationFrame(function () { fill.style.width = (total ? pct : (mine === "huh" ? 100 : 0)) + "%"; });
  }
  HUH.vote = function (id) {
    var box = document.createElement("div"); box.className = "hv";
    box.innerHTML = '<p class="hv-q">Did you know this?</p><div class="hv-btns"><button type="button" class="hv-b huh" data-v="huh" aria-pressed="false">Huh?! No idea</button><button type="button" class="hv-b knew" data-v="knew" aria-pressed="false">Knew it</button></div><div class="hv-result" aria-live="polite" hidden></div>';
    var mine = get(KEY, {})[id];
    function send(v) {
      var all = get(KEY, {}); all[id] = v; set(KEY, all);
      box.classList.add("busy");
      fetch("/api/vote", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: id, v: v, voter: voter() }) })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (c) { result(box, c, v); })
        .catch(function () {
          result(box, { huh: 0, knew: 0 }, v);
          box.querySelector(".hv-txt").textContent = "Saved on your phone. We couldn't load everyone's answers right now.";
        })
        .then(function () { box.classList.remove("busy"); });
    }
    box.querySelectorAll(".hv-b").forEach(function (b) { b.addEventListener("click", function () { send(b.dataset.v); }); });
    if (mine) {
      fetch("/api/votes?ids=" + encodeURIComponent(id)).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (all) { result(box, all[id] || { huh: 0, knew: 0 }, mine); })
        .catch(function () { result(box, { huh: 0, knew: 0 }, mine); box.querySelector(".hv-txt").textContent = "You answered: " + (mine === "huh" ? "Huh?!" : "Knew it"); });
    }
    return box;
  };
  /* Today's Huh?! on the home page */
  var today = document.querySelector("[data-today]");
  if (today) {
    var btn = today.querySelector("[data-today-reveal]"), link = today.querySelector("[data-today-link]");
    if (btn) btn.addEventListener("click", function () {
      var id = (link.getAttribute("href") || "").split("#")[1];
      if (id && !today.querySelector(".hv")) today.querySelector("[data-today-a]").after(HUH.vote(id));
    });
  }
})();

/* Copy a promo code */
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-copy-code]");
  if (!b) return;
  const l = b.querySelector("i");
  try { await navigator.clipboard.writeText(b.dataset.copyCode); l.textContent = "Copied"; }
  catch (err) { getSelection().selectAllChildren(b.querySelector("code")); l.textContent = "Selected"; }
  setTimeout(() => { l.textContent = "Copy"; }, 2000);
});

/* Tokyo area picker */
(() => {
  const f = document.querySelector("[data-area-picker]");
  if (!f) return;
  f.hidden = false;
  const out = f.querySelector("[data-pick-out]"), order = ["ueno", "tokyo", "shinjuku", "asakusa", "shibuya"];
  f.addEventListener("submit", e => e.preventDefault());
  f.addEventListener("change", () => {
    const on = [...f.querySelectorAll("input:checked")];
    if (on.length < 3) return;
    const s = {};
    on.forEach(i => i.value.split(",").forEach(x => { const [k, v] = x.split(":"); s[k] = (s[k] || 0) + +v; }));
    const best = order.slice().sort((a, b) => (s[b] || 0) - (s[a] || 0) || order.indexOf(a) - order.indexOf(b));
    const c = document.getElementById(best[0]), alt = document.getElementById(best[1]);
    const name = c.querySelector("h3").textContent, book = c.querySelector(".btn").cloneNode(true);
    out.textContent = "";
    const im = c.querySelector(".area-img img").cloneNode(); im.className = "pick-img"; im.alt = ""; im.loading = "eager"; out.append(im);
    const p = (cls, txt) => { const e = document.createElement("p"); e.className = cls; e.textContent = txt; out.append(e); return e; };
    p("", "Your area:"); p("pick-name", name);
    p("", "Good if " + c.querySelector(".y").textContent.replace("Stay here if", "").trim() + " Also look at " + alt.querySelector("h3").textContent + ".");
    const row = document.createElement("div"); row.className = "btn-row";
    const more = document.createElement("a"); more.className = "btn btn-line btn-sm"; more.href = "#" + best[0]; more.textContent = "See the downsides first";
    row.append(book, more); out.append(row);
    const sm = document.createElement("small"); sm.textContent = "Partner link to Klook, nearest hotels first."; out.append(sm);
  });
})();
