// Aan's page: a sample day on the icon's line, set to the reader's own clock. Tick a circle and the
// reminder is done; snooze the one that's due and it moves, as in the app. Nothing here reads anyone's
// reminders: the day is made up, and it starts again on every visit. The words are the app's
// (Localizable.xcstrings), in Arabic on a page with lang="ar", with Arabic-Indic digits as the app writes them.
(function () {
  "use strict";
  var tile = document.querySelector("[data-day]");
  if (!tile) return;
  var list = tile.querySelector("[data-list]");
  var clock = tile.querySelector("[data-clock]");
  var dateLine = tile.querySelector("[data-date]");
  var status = tile.querySelector("[data-status]");
  var again = document.querySelector("[data-again]");
  var AR = document.documentElement.lang === "ar";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var W = AR ? {
    bill: "ادفع فاتورة الكهرباء", bank: "اتصل بالبنك", dentist: "طبيب الأسنان",
    cleaning: "استلم الملابس من المصبغة", plants: "اسقِ النباتات",
    parts: ["صباحًا", "بعد الظهر", "المساء"], yesterday: "أمس",
    snooze: ["١٥ دقيقة", "ساعة", "غدًا"],
    snoozeGroup: function (t) { return "تأجيل «" + t + "»"; },
    done: function (t) { return "تعليم «" + t + "» كمنجز"; },
    completed: function (t) { return "اكتمل «" + t + "»."; },
    snoozedTo: function (w) { return "أُجِّل إلى " + w + "."; },
    snoozedTomorrow: function (w) { return "أُجِّل إلى الغد " + w + "، وتجده في «القادم»."; },
    clear: "لا شيء متبقٍّ لهذا اليوم",
    locale: "ar-u-nu-arab"
  } : {
    bill: "Pay the electricity bill", bank: "Call the bank", dentist: "Dentist",
    cleaning: "Pick up the dry cleaning", plants: "Water the plants",
    parts: ["Morning", "Afternoon", "Evening"], yesterday: "Yesterday",
    snooze: ["15 min", "1 hr", "Tomorrow"],
    snoozeGroup: function (t) { return "Snooze “" + t + "”"; },
    done: function (t) { return "Mark “" + t + "” as done"; },
    completed: function (t) { return "Completed “" + t + "”."; },
    snoozedTo: function (w) { return "Snoozed to " + w + "."; },
    snoozedTomorrow: function (w) { return "Snoozed to tomorrow, " + w + ". It’s in Upcoming."; },
    clear: "You’re clear for today",
    locale: "en-US"
  };
  var timeFmt = new Intl.DateTimeFormat(W.locale, { hour: "numeric", minute: "2-digit" });
  var dateFmt = new Intl.DateTimeFormat(W.locale, { weekday: "long", month: "long", day: "numeric" });

  function minutesNow() { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  function at(m) { var d = new Date(); d.setHours(0, 0, 0, 0); d.setMinutes(m); return d; }
  function time(m) { return timeFmt.format(at(m)); }
  function range(a, b) {
    try { return timeFmt.formatRange(at(a), at(b)); } catch (e) { return time(a) + " – " + time(b); }
  }
  function partOf(m) { return m < 720 ? 0 : m < 1020 ? 1 : 2; }

  // The day, around now: one reminder late, one due a few minutes ago (it glows), an event as context,
  // then two more. Late at night the rest of the day closes in, and what won't fit before midnight is left out.
  function sampleDay() {
    var m = minutesNow();
    var items = [];
    var late = Math.floor((m - 180) / 30) * 30;
    items.push({ id: "bill", kind: "r", title: W.bill, at: late, late: true });
    items.push({ id: "bank", kind: "r", title: W.bank, at: Math.max(0, Math.floor(m / 5) * 5 - 5), due: true });
    var later = [
      { id: "dentist", kind: "e", title: W.dentist, len: 45, off: 75 },
      { id: "cleaning", kind: "r", title: W.cleaning, off: 150 },
      { id: "plants", kind: "r", title: W.plants, off: 270 }
    ];
    var room = 1430 - m, k = room < 300 ? room / 300 : 1, prev = m;
    later.forEach(function (it) {
      var step = k < 1 ? 5 : 15;
      var t = Math.ceil((m + it.off * k) / step) * step;
      if (t - prev < 10 || t + (it.len || 0) > 1439) return;
      it.at = t; prev = t; items.push(it);
    });
    return items;
  }

  var items = sampleDay();
  var changed = false;
  var busy = false;

  function say(text) { status.textContent = text; }

  function make(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }

  function rowFor(it) {
    var li = make("li", "row");
    li.dataset.key = it.id;
    var bar = make("span", "bar");
    bar.appendChild(make("span", "t", it.title));
    var when;
    if (it.kind === "e") {
      li.classList.add("is-event");
      li.appendChild(make("span", "dot"));
      when = range(it.at, it.at + it.len);
    } else {
      var ring = make("button", "ring");
      ring.type = "button";
      ring.setAttribute("aria-label", W.done(it.title));
      ring.addEventListener("click", function () { complete(it, li); });
      li.appendChild(ring);
      when = it.at < 0 ? W.yesterday : time(it.at);
      if (it.late) li.classList.add("is-late");
      if (it.due) li.classList.add("is-due");
    }
    bar.appendChild(make("span", "when", when));
    li.appendChild(bar);
    if (it.due) {
      var group = make("span", "snooze");
      group.setAttribute("role", "group");
      group.setAttribute("aria-label", W.snoozeGroup(it.title));
      [15, 60, "tomorrow"].forEach(function (how, i) {
        var b = make("button", null, W.snooze[i]);
        b.type = "button";
        b.addEventListener("click", function () { snooze(it, li, how); });
        group.appendChild(b);
      });
      li.appendChild(group);
    }
    return li;
  }

  function render(animate) {
    var before = {};
    if (animate && !reduce) {
      Array.prototype.forEach.call(list.children, function (li) { before[li.dataset.key] = li.getBoundingClientRect().top; });
    }
    var frag = document.createDocumentFragment();
    var today = items.filter(function (it) { return it.at < 1440; });
    var lates = today.filter(function (it) { return it.late; }).sort(function (a, b) { return a.at - b.at; });
    var rest = today.filter(function (it) { return !it.late; }).sort(function (a, b) {
      return a.at - b.at || (a.kind === "e" ? -1 : 1);
    });
    lates.forEach(function (it) { frag.appendChild(rowFor(it)); });
    var part = -1;
    rest.forEach(function (it) {
      var p = partOf(it.at);
      if (p !== part) {
        part = p;
        var li = make("li", "part");
        li.dataset.key = "part-" + p;
        li.appendChild(make("span", null, W.parts[p]));
        frag.appendChild(li);
      }
      frag.appendChild(rowFor(it));
    });
    if (!today.some(function (it) { return it.kind === "r"; })) {
      var clear = make("li", "clear");
      clear.dataset.key = "clear";
      clear.appendChild(make("span", null, W.clear));
      frag.appendChild(clear);
    }
    list.textContent = "";
    list.appendChild(frag);
    Array.prototype.forEach.call(list.children, function (li, i) {
      li.style.setProperty("--i", i);
      if (!animate || reduce) return;
      var was = before[li.dataset.key];
      if (was == null) {
        li.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "ease-out" });
      } else {
        var dy = was - li.getBoundingClientRect().top;
        if (Math.abs(dy) > 1) li.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], { duration: 460, easing: "cubic-bezier(.2, .7, .2, 1)" });
      }
    });
  }

  function leave(li, then) {
    if (reduce) { then(); return; }
    var a = li.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateX(" + (AR ? -28 : 28) + "px)" }],
      { duration: 280, easing: "ease-in", fill: "forwards" });
    a.onfinish = then;
  }

  function focusRing(key) {
    var el = key && list.querySelector('[data-key="' + key + '"] .ring');
    el = el || list.querySelector(".ring");
    if (el) el.focus({ preventScroll: true });
  }

  function touched() {
    changed = true;
    if (again) again.hidden = false;
  }

  function complete(it, li) {
    if (busy) return;
    busy = true;
    touched();
    li.classList.add("is-done");
    say(W.completed(it.title));
    var next = li.nextElementSibling;
    while (next && !next.querySelector(".ring")) next = next.nextElementSibling;
    var nextKey = next && next.dataset.key;
    setTimeout(function () {
      leave(li, function () {
        items = items.filter(function (x) { return x !== it; });
        render(true);
        focusRing(nextKey);
        busy = false;
      });
    }, reduce ? 250 : 600);
  }

  function snooze(it, li, how) {
    if (busy) return;
    busy = true;
    touched();
    it.due = false;
    if (how === "tomorrow") {
      say(W.snoozedTomorrow(time(it.at)));
      it.at += 1440;
      leave(li, function () { render(true); focusRing(); busy = false; });
      return;
    }
    var to = minutesNow() + how;
    if (to >= 1440) {
      say(W.snoozedTomorrow(time(to - 1440)));
      it.at = to;
      leave(li, function () { render(true); focusRing(); busy = false; });
      return;
    }
    it.at = to;
    say(W.snoozedTo(time(to)));
    render(true);
    focusRing(it.id);
    busy = false;
  }

  function tick() {
    var m = minutesNow();
    var text = time(m);
    if (clock.textContent !== text) clock.textContent = text;
    var d = dateFmt.format(new Date());
    if (dateLine.textContent !== d) dateLine.textContent = d;
  }

  if (again) {
    again.addEventListener("click", function () {
      items = sampleDay();
      changed = false;
      again.hidden = true;
      say("");
      render(true);
      focusRing();
    });
  }

  tick();
  setInterval(tick, 15000);
  render(false);
  setTimeout(function () { tile.classList.remove("is-intro"); }, 1800);
})();
