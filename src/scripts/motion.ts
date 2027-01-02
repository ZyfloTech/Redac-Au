import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

const glide = CustomEase.create('glide', '0.44,0,0.56,1');
const wipe = CustomEase.create('wipe', '0.4,0,0.2,1');
const soft = 'power2.inOut';

type El = HTMLElement;
const all = <T extends El = El>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const one = <T extends El = El>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel)!;
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const desktop = matchMedia('(min-width: 992px) and (hover: hover)').matches;
const speed = reduced ? 0 : 1;

/** A tween that replaces whatever the element was doing. Instant for visitors who prefer less motion. */
const to = (el: gsap.TweenTarget, duration: number, vars: gsap.TweenVars, ease: gsap.EaseFunction | string = glide, delay = 0) =>
  gsap.to(el, { duration: duration * speed, delay: delay * speed, ease, overwrite: true, ...vars });
/** Plays once, when the element scrolls into view */
const once = (trigger: Element, start = 'top 85%') => ({ trigger, start, once: true });

/* ---------- Menu ---------- */
function menu() {
  const nav = one('.nav');
  const btn = one('.nav-btn');
  const logo = one('.nav-logo');
  const isOpen = () => nav.classList.contains('open');
  let scrolled = false;
  const open = gsap
    .timeline({ paused: true, defaults: { ease: soft, duration: 0.45 } })
    .set('.nav-menu', { display: 'grid' }, 0)
    .fromTo('.nav-bg', { height: '0vh' }, { height: '100vh' }, 0)
    .fromTo('.nav-address', { opacity: 0 }, { opacity: 1 }, 0.3)
    .fromTo('.nav-link', { opacity: 0, yPercent: 40 }, { opacity: 1, yPercent: 0, stagger: 0.05, ease: 'power2.out' }, 0.3)
    .fromTo('.nav-info', { opacity: 0 }, { opacity: 1, ease: 'power2.out' }, 0.5)
    .fromTo('.nav-lines', { opacity: 1 }, { opacity: 0, duration: 0.25 }, 0)
    .fromTo('.nav-close', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3 }, 0.1);

  // The logo steps aside on scroll and the button gains its own dark tab
  const settle = () => {
    const hideLogo = scrolled && !isOpen();
    logo.toggleAttribute('inert', hideLogo);
    to(logo, 0.45, { opacity: +!hideLogo }, soft);
    to('.nav-btn-bg', 0.3, { opacity: +hideLogo }, soft);
  };
  const toggle = (state: boolean) => {
    nav.classList.toggle('open', state);
    root.classList.toggle('menu-open', state);
    btn.setAttribute('aria-expanded', String(state));
    btn.setAttribute('aria-label', state ? 'Close menu' : 'Open menu');
    if (reduced) open.progress(+state);
    else if (state) open.timeScale(1).play();
    else open.timeScale(1.4).reverse();
    settle();
  };

  btn.addEventListener('click', () => toggle(!isOpen()));
  // A click anywhere outside the links closes the menu, and so does Escape
  nav.addEventListener('click', (e) => isOpen() && !(e.target as El).closest('a, button') && toggle(false));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !isOpen()) return;
    toggle(false);
    btn.focus();
  });
  // Keep keyboard focus inside the open menu
  nav.addEventListener('focusout', (e) => isOpen() && e.relatedTarget && !nav.contains(e.relatedTarget as Node) && btn.focus());

  if (desktop && !reduced) {
    const spin = gsap.quickTo('.nav-close', 'rotation', { duration: 0.4, ease: soft });
    btn.addEventListener('mouseenter', () => spin(90));
    btn.addEventListener('mouseleave', () => spin(0));
  }

  const onScroll = () => {
    if (scrollY > 80 === scrolled) return;
    scrolled = !scrolled;
    nav.classList.toggle('scrolled', scrolled);
    settle();
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Text and media reveals ---------- */
function reveals() {
  all('[data-reveal]').forEach((el) => {
    const kind = el.dataset.reveal;
    el.classList.add('ready');
    if (kind === 'words' || kind === 'lines') {
      // Letters rise one after another. The text is only cut up when it is about to show, which keeps the page
      // quick to open. Loose letters are slightly wider, so the line breaks are fixed first.
      gsap.set(el, { opacity: 0 });
      const onEnter = () => {
        const whole = SplitText.create(el, { type: 'lines' });
        gsap.set(whole.lines, { whiteSpace: 'nowrap' });
        const { chars } = SplitText.create(whole.lines, { type: 'words,chars', aria: 'none' });
        gsap.set(el, { clearProps: 'opacity' });
        gsap.from(chars, {
          opacity: 0,
          yPercent: 45,
          duration: 0.5,
          delay: 0.1,
          stagger: { amount: Math.min(0.9, chars.length * 0.016) },
          ease: 'power2.out',
          onComplete: () => whole.revert(),
        });
      };
      ScrollTrigger.create({ ...once(el), onEnter });
    } else gsap.from(el, { ...(kind === 'dim' ? { opacity: 0.5 } : { opacity: 0, y: 8 }), duration: 0.5, delay: 0.1, ease: glide, scrollTrigger: once(el) });
  });

  all('.curtain').forEach((el) => gsap.fromTo(el, { scaleY: 1 }, { scaleY: 0, duration: 0.6, delay: 0.1, ease: wipe, scrollTrigger: once(el.parentElement!) }));
  all('.tiles').forEach((row) => gsap.from(row.children, { opacity: 0, y: 32, duration: 0.6, stagger: 0.15, ease: glide, scrollTrigger: once(row, 'top 80%') }));
  all('.trust-cell').forEach((trigger) => {
    const scrollTrigger = { trigger, start: 'top 85%', end: 'bottom 15%', toggleActions: 'play reverse play reverse' };
    gsap.fromTo(all('.trust-fill i', trigger), { scaleY: 0 }, { scaleY: 1, duration: 0.45, delay: 0.1, stagger: 0.1, ease: wipe, scrollTrigger });
  });

  // Figures count up once. The real number is always in the HTML.
  all('[data-count]').forEach((el) => {
    const n = { v: 0 };
    gsap.to(n, { v: Number(el.dataset.count), duration: 1.6, ease: 'power2.out', onUpdate: () => void (el.textContent = String(Math.round(n.v))), scrollTrigger: once(el, 'top 88%') });
  });
}

/* ---------- Scroll-linked movement ---------- */
function scrubbed() {
  const scrub = (el: gsap.TweenTarget, from: gsap.TweenVars, vars: gsap.TweenVars, trigger: Element, end: string, lag = 0.5) =>
    gsap.fromTo(el, from, { ...vars, ease: 'none', scrollTrigger: { trigger, start: 'top bottom', end, scrub: lag } });

  // Phones have less room between sections, so the band lifts less
  const phone = matchMedia('(max-width: 767px)').matches;
  all('.band, .band-full').forEach((el) => {
    const low = el.classList.contains('low');
    // the trigger is the parent, not the band: a trigger must not move with its own animation
    scrub(el, { skewY: 0, y: 0 }, { skewY: low ? -4 : -7, y: phone ? -56 : low ? -140 : -220 }, el.parentElement!, 'top top', 0.3);
  });
  all('.wide').forEach((el) => {
    scrub('.wide-in', { rotation: 0 }, { rotation: -12 }, el, 'center 30%');
    scrub('.wide-in img', { rotation: 0, scale: 1.1 }, { rotation: 12, scale: 1.1 }, el, 'center 30%');
  });
  all('.belief').forEach((el) => scrub('.belief .wheel', { rotation: -90 }, { rotation: -450 }, el, 'bottom top'));
  all('.cta .wheel').forEach((el) => {
    const end = el.matches('.l') ? -90 : 90;
    gsap.fromTo(el, { rotation: end - 90 }, { rotation: end, duration: 0.95, ease: wipe, scrollTrigger: once(el.parentElement!, 'top 75%') });
  });
}

/* ---------- Home hero ---------- */
function hero() {
  if (!one('.hero')) return;
  const split = SplitText.create('[data-hero="title"]', { type: 'lines' });
  all('[data-hero], .hero-shade').forEach((el) => el.classList.add('ready'));
  gsap
    .timeline({ defaults: { duration: 0.4, ease: glide } })
    .fromTo('.hero-shade', { scaleY: 1 }, { scaleY: 0, duration: 0.7, ease: wipe }, 0.2)
    .from('[data-hero="note"]', { opacity: 0, y: 5 }, 0.4)
    .from('[data-hero="label"]', { opacity: 0, y: 5 }, 0.7)
    .from(split.lines, { opacity: 0, yPercent: 40, duration: 0.7, stagger: 0.1 }, 0.7)
    .from('[data-hero="button"]', { opacity: 0 }, 1.2)
    .add(() => split.revert());
}

/* ---------- Pinned values: four scenes, the wheel turns a quarter each time ---------- */
function values() {
  const trigger = one('.values');
  if (!trigger) return;
  const dots = all('.values-dots i');
  let current = 0;
  const show = (i: number) => {
    if (i === current) return;
    current = i;
    all('[data-slide]').forEach((s) => to(s, 0.45, { opacity: +(s.dataset.slide === String(i)) }, wipe));
    dots.forEach((d, n) => d.classList.toggle('on', n === i));
    to('.values-wheel .wheel', 0.45, { rotation: i * 90 }, wipe);
  };
  ScrollTrigger.create({ trigger, start: 'top top', end: 'bottom bottom', onUpdate: (self) => show(Math.min(3, Math.floor(self.progress * 4))) });
}

/* ---------- Hover ---------- */
function hovers() {
  const pair = (el: El, enter: () => void, leave: () => void) => {
    for (const e of ['mouseenter', 'focus']) el.addEventListener(e, enter);
    for (const e of ['mouseleave', 'blur']) el.addEventListener(e, leave);
  };
  all('.tile').forEach((el) => {
    const go = (on: number) => {
      to(one('.tile-media', el), 0.4, { opacity: 1 - on }, glide, 0.1);
      to(one(':scope > p', el), 0.4, { opacity: on }, glide, 0.1);
    };
    pair(el, () => go(1), () => go(0));
  });

  // The frame closes in from below while the picture eases forward
  const crop = (el: El, frame: string, inner: string, by: number) => {
    const box = one(frame, el);
    const art = all(inner, el);
    let full = 0;
    pair(
      el,
      () => {
        if (!gsap.isTweening(box)) full = box.offsetHeight;
        to(box, 0.6, { height: full - by });
        to(art, 0.6, { scale: 1.05 });
      },
      () => {
        to(box, 0.6, { height: full, clearProps: 'height' });
        to(art, 0.6, { scale: 1 });
      },
    );
  };
  if (!reduced) {
    all('.card').forEach((el) => crop(el, '.media', 'img', el.matches('.small') ? 64 : 88));
    all('.person-btn').forEach((el) => crop(el, '.portrait', '.portrait b, .wheel', 88));
  }

  // A soft light follows the pointer across a card
  all('[data-glow]').forEach((el) =>
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }),
  );
}

/* ---------- Components ---------- */
function sliders() {
  all('.slider').forEach((el) => {
    const slides = all('.slide', el);
    const dots = all('.slider-dots button', el);
    let at = 0;
    let x = 0;
    const go = (i: number) => {
      at = (i + slides.length) % slides.length;
      one('.slider-track', el).style.transform = `translateX(${-100 * at}%)`;
      slides.forEach((s, n) => s.toggleAttribute('inert', n !== at));
      dots.forEach((d, n) => d.setAttribute('aria-current', String(n === at)));
    };
    one('.prev', el).addEventListener('click', () => go(at - 1));
    one('.next', el).addEventListener('click', () => go(at + 1));
    dots.forEach((d, n) => d.addEventListener('click', () => go(n)));
    el.addEventListener('touchstart', (e) => (x = e.touches[0].clientX), { passive: true });
    el.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - x;
      if (Math.abs(dx) > 40) go(at - Math.sign(dx));
    });
    go(0);
  });
}

function faqs() {
  all('.faq-q').forEach((q) => {
    const answer = document.getElementById(q.getAttribute('aria-controls')!)!;
    q.addEventListener('click', () => {
      const open = q.getAttribute('aria-expanded') !== 'true';
      q.setAttribute('aria-expanded', String(open));
      to(answer, 0.4, {
        height: open ? 'auto' : 0,
        onStart: () => void (open && (answer.style.visibility = 'visible')),
        onComplete: () => {
          if (!open) answer.style.visibility = 'hidden';
          ScrollTrigger.refresh();
        },
      });
      to(q.querySelector('svg'), 0.4, { rotation: open ? 45 : 0 });
    });
  });
}

function profiles() {
  all('.person-btn').forEach((btn) => {
    const sheet = document.getElementById(btn.dataset.sheet!) as HTMLDialogElement;
    const panel = one('.sheet-copy', sheet);
    const face = one('.portrait', sheet);
    const close = () => gsap.to([panel, face], { opacity: 0, duration: 0.3 * speed, ease: 'power1.out', onComplete: () => sheet.close() });
    btn.addEventListener('click', () => {
      sheet.showModal();
      root.classList.add('menu-open');
      gsap.set([panel, face], { opacity: 1 });
      gsap.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.4 * speed, ease: glide });
      gsap.fromTo(face, { opacity: 0 }, { opacity: 1, duration: 0.3 * speed });
    });
    for (const el of [one('.sheet-x', sheet), face]) el.addEventListener('click', close);
    sheet.addEventListener('cancel', (e) => {
      e.preventDefault();
      close();
    });
    sheet.addEventListener('close', () => root.classList.remove('menu-open'));
  });
}

function filters() {
  const buttons = all<HTMLButtonElement>('.filter button');
  const cards = all('[data-category]');
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      buttons.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
      cards.forEach((c) => (c.hidden = !!b.value && c.dataset.category !== b.value));
      if (!reduced) gsap.fromTo(cards.filter((c) => !c.hidden), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: glide });
      ScrollTrigger.refresh();
    }),
  );
}

/* The moving list of services keeps the focused link in view for keyboard users */
function rail() {
  const run = one('.rail-run');
  // The list stops where it is, so shift it until the focused service sits in the middle
  run?.addEventListener('focusin', (e) => {
    const link = e.target as El;
    if (!link.matches(':focus-visible')) return;
    const at = new DOMMatrix(getComputedStyle(run).transform).m42;
    const middle = link.getBoundingClientRect().top - run.getBoundingClientRect().top + link.offsetHeight / 2;
    run.style.translate = `0 ${run.parentElement!.clientHeight / 2 - middle - at}px`;
  });
  run?.addEventListener('focusout', () => run.style.removeProperty('translate'));
}

/* ---------- Only while on screen ---------- */
function onScreen() {
  // With reduced motion the poster image stays in place
  const videos = new IntersectionObserver((seen) =>
    seen.forEach(({ isIntersecting, target }) => {
      const v = target as HTMLVideoElement;
      if (isIntersecting) v.play().catch(() => {});
      else v.pause();
    }),
  );
  all('video').forEach((v) => videos.observe(v));
}

/* The blue silk behind the call to action loads only when it is close */
function silk() {
  const canvas = one<HTMLCanvasElement>('.cta canvas');
  if (!canvas) return;
  const io = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import('./silk').then((m) => m.start(canvas));
    },
    { rootMargin: '300px' },
  );
  io.observe(canvas);
}

menu();
values();
sliders();
faqs();
profiles();
filters();
if (desktop) hovers();

if (!reduced) {
  onScreen();
  rail();
  // Line splitting needs final font metrics, but never wait on a slow font
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 700))]).then(() => {
    scrubbed();
    hero();
    reveals();
    silk();
    ScrollTrigger.refresh();
  });
}
