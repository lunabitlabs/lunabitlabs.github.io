// Aan's page: its rings follow the scroll, and Snooze, typing and alerts play once, when they come into view. Snooze then works:
// tap its clock and choose. With Reduce Motion on nothing plays, and Snooze still works. Without this script the page reads the same.
(() => {
  const one = (selector, from = document) => from.querySelector(selector);
  const all = (selector, from = document) => [...from.querySelectorAll(selector)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const onceSeen = (node, play) => {
    const watch = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      watch.disconnect();
      play();
    }, { threshold: 0.55 });
    watch.observe(node);
  };

  // The rings of the day: ticked above, glowing where you are, open below.
  const feats = all('.feat');
  const rings = () => {
    let glowing = false;
    feats.forEach((feat, i) => {
      const next = feats[i + 1] || one('.anytime');
      const done = next.getBoundingClientRect().top < innerHeight * 0.3 + 90;
      feat.classList.toggle('done', done);
      feat.classList.toggle('now', !done && !glowing);
      if (!done) glowing = true;
    });
  };
  addEventListener('scroll', rings, { passive: true });
  addEventListener('resize', rings);
  rings();

  // Snooze.
  const snooze = one('.snooze');
  if (snooze) {
    const menu = one('.menu', snooze), clock = one('.clock', snooze), items = all('.menu-item', menu), toast = one('.toast', snooze);
    const first = one('.slot-first', snooze), later = one('.slot-later', snooze), time = one('.row-time', first), said = one('span', toast);
    const due = time.textContent, snoozedTo = one('b', said);
    let playing = true, hiding;

    const state = (name) => {
      snooze.dataset.state = name;
      for (const item of items) item.classList.remove('picked');
      clock.setAttribute('aria-expanded', name === 'menu');
      if (name === 'menu' && !still) menu.animate([{ opacity: 0, transform: 'scale(.86)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.2,.9,.25,1.1)' });
    };
    const places = () => new Map(all('.snooze-list > .row, .snooze-list > .group, .slot', snooze).filter((n) => n.offsetParent).map((n) => [n, n.getBoundingClientRect().top]));

    // -1 puts it back; 0 to 2 are later this morning, 3 lands under the next reminder, 4 and 5 are other days, 6 only closes.
    function move(choice) {
      const before = places(), from = first.getBoundingClientRect().top;
      clearTimeout(hiding);
      time.textContent = due;
      first.hidden = false;
      first.classList.remove('moved');
      toast.classList.remove('shown');
      if (choice < 0 || choice > 5) state('rest');
      else {
        const when = one('small', items[choice]).textContent;
        said.replaceChildren(snoozedTo, ' ' + when);
        state(choice === 3 ? 'later' : 'moved');
        if (choice < 3) { time.textContent = when; first.classList.add('moved'); }
        if (choice > 3) first.hidden = true;
        toast.classList.add('shown');
        if (!still) toast.animate([{ opacity: 0, translate: '0 14px' }, { opacity: 1, translate: '0 0' }], { duration: 300, easing: 'ease-out' });
        hiding = setTimeout(() => toast.classList.remove('shown'), 5200);
      }
      if (still) return;
      for (const [node, top] of places()) {
        const old = node === later ? from : before.get(node);
        if (old !== undefined && old !== top) node.animate([{ transform: `translateY(${old - top}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.3,.8,.25,1)' });
      }
    }

    clock.addEventListener('click', () => { playing = false; state(snooze.dataset.state === 'menu' ? 'rest' : 'menu'); });
    items.forEach((item, i) => item.addEventListener('click', () => { playing = false; move(i); }));
    one('button', toast).addEventListener('click', () => { playing = false; move(-1); });
    document.addEventListener('click', (event) => {
      if (snooze.dataset.state === 'menu' && !event.target.closest('.menu, .clock')) { playing = false; state('rest'); }
    });
    snooze.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && snooze.dataset.state === 'menu') { playing = false; state('rest'); clock.focus(); }
    });
    state('rest');
    if (!still) onceSeen(snooze, async () => {
      await wait(900);
      if (!playing) return;
      clock.animate([{ background: 'rgba(0,136,255,.25)' }, { background: 'transparent' }], 420);
      await wait(160);
      if (!playing) return;
      state('menu');
      await wait(1500);
      if (!playing) return;
      items[3].classList.add('picked');
      await wait(520);
      if (playing) move(3);
    });
  }

  // Typing: each sentence letter by letter, then its date. They stay.
  const typing = one('.typing');
  if (typing && !still) {
    const lines = all('.line', typing).map((node) => ({ node, title: one('.title', node), mark: one('mark', node), date: one('.date', node) }));
    for (const line of lines) {
      line.words = [line.title.textContent, line.mark.textContent];
      line.node.style.minHeight = line.node.offsetHeight + 'px';
      line.title.textContent = line.mark.textContent = '';
      line.mark.classList.add('unread');
      line.date.classList.add('to-come');
    }
    onceSeen(typing, async () => {
      await wait(350);
      for (const line of lines) {
        line.node.classList.add('typed-now');
        for (const [node, words] of [[line.title, line.words[0]], [line.mark, line.words[1]]]) {
          for (let i = 1; i <= words.length; i++) { node.textContent = words.slice(0, i); await wait(36 + Math.random() * 34); }
        }
        line.mark.classList.remove('unread');
        line.date.classList.remove('to-come');
        line.date.animate([{ opacity: 0, transform: 'translateY(-5px) scale(.94)' }, { opacity: 1, transform: 'none' }], { duration: 280, easing: 'ease-out' });
        await wait(620);
        line.node.classList.remove('typed-now');
      }
    });
  }

  // Alerts: one after another.
  const alerts = one('.alerts');
  if (alerts && !still) {
    const each = all('.alert', alerts);
    for (const alert of each) alert.classList.add('to-come');
    onceSeen(alerts, async () => {
      for (const alert of each) {
        alert.classList.remove('to-come');
        alert.animate([{ opacity: 0, transform: 'translateY(-16px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
        await wait(850);
      }
    });
  }
})();
