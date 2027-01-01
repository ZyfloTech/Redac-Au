import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

const glide = CustomEase.create('glide', '0.44,0,0.56,1');
const wipe = CustomEase.create('wipe', '0.4,0,0.2,1');

const all = <T extends HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const one = <T extends HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const desktop = matchMedia('(min-width: 992px) and (hover: hover)').matches;
const speed = reduced ? 0 : 1;

/* ---------- Menu ---------- */
function menu() {
  const nav = one('.nav');
  const btn = one<HTMLButtonElement>('.nav-btn');
  const logo = one('.nav-logo');
  if (!nav || !btn || !logo) return;

  let scrolled = false;
  const open = gsap
    .timeline({ paused: true, defaults: { ease: 'power2.inOut', duration: 0.45 } })
    .set('.nav-menu', { display: 'grid' }, 0)
    .fromTo('.nav-bg', { height: '0vh' }, { height: '100vh' }, 0)
    .fromTo('.nav-address', { opacity: 0 }, { opacity: 1 }, 0.3)
    .fromTo('.nav-link', { opacity: 0, yPercent: 40 }, { opacity: 1, yPercent: 0, stagger: 0.05, ease: 'power2.out' }, 0.3)
    .fromTo('.nav-info', { opacity: 0 }, { opacity: 1, ease: 'power2.out' }, 0.5)
    .fromTo('.nav-lines', { opacity: 1 }, { opacity: 0, duration: 0.25 }, 0)
    .fromTo('.nav-close', { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.3 }, 0.1);

  /* The logo steps aside on scroll and the button gains its own dark tab */
  const settle = () => {
    const isOpen = nav.classList.contains('open');
    const showLogo = isOpen || !scrolled;
    logo.toggleAttribute('inert', !showLogo);
    gsap.to(logo, { opacity: showLogo ? 1 : 0, duration: 0.45 * speed, ease: 'power2.inOut', overwrite: true });
    gsap.to('.nav-btn-bg', { opacity: scrolled && !isOpen ? 1 : 0, duration: 0.3 * speed, ease: 'power2.inOut', overwrite: true });
  };

  const toggle = (state: boolean) => {
    nav.classList.toggle('open', state);
    document.documentElement.classList.toggle('menu-open', state);
    btn.setAttribute('aria-expanded', String(state));
    btn.setAttribute('aria-label', state ? 'Close menu' : 'Open menu');
    if (reduced) open.progress(state ? 1 : 0);
    else if (state) open.timeScale(1).play();
    else open.timeScale(1.4).reverse();
    settle();
  };

  btn.addEventListener('click', () => toggle(!nav.classList.contains('open')));
  // A click anywhere outside the links closes the menu
  nav.addEventListener('click', (e) => {
    if (nav.classList.contains('open') && !(e.target as HTMLElement).closest('a, button')) toggle(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      toggle(false);
      btn.focus();
    }
  });
  // Keep keyboard focus inside the open menu
  nav.addEventListener('focusout', (e) => {
    const to = e.relatedTarget as Node | null;
    if (nav.classList.contains('open') && to && !nav.contains(to)) btn.focus();
  });

  if (desktop && !reduced) {
    const spin = gsap.quickTo('.nav-close', 'rotation', { duration: 0.4, ease: 'power2.inOut' });
    btn.addEventListener('mouseenter', () => spin(90));
    btn.addEventListener('mouseleave', () => spin(0));
  }

  const onScroll = () => {
    const next = scrollY > 80;
    if (next === scrolled) return;
    scrolled = next;
    nav.classList.toggle('scrolled', scrolled);
    settle();
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ---------- Text and media reveals ---------- */
function reveals() {
  const trigger = (el: HTMLElement) => ({ trigger: el, start: 'top 85%', once: true });

  all('[data-reveal]').forEach((el) => {
    const kind = el.dataset.reveal;
    el.classList.add('ready');
    if (kind === 'words' || kind === 'lines') {
      // Letters rise one after another. Words stay whole, so lines never break in the middle of one.
      const split = SplitText.create(el, { type: 'words,chars' });
      gsap.from(split.chars, {
        opacity: 0,
        yPercent: 45,
        duration: 0.5,
        delay: 0.1,
        stagger: { amount: Math.min(0.9, split.chars.length * 0.016) },
        ease: 'power2.out',
        scrollTrigger: trigger(el),
        onComplete: () => split.revert(),
      });
    } else if (kind === 'dim') {
      gsap.from(el, { opacity: 0.5, duration: 0.5, delay: 0.1, ease: glide, scrollTrigger: trigger(el) });
    } else {
      gsap.from(el, { opacity: 0, y: 8, duration: 0.5, delay: 0.1, ease: glide, scrollTrigger: trigger(el) });
    }
  });

  all('.curtain').forEach((el) =>
    gsap.fromTo(el, { scaleY: 1 }, { scaleY: 0, duration: 0.6, delay: 0.1, ease: wipe, scrollTrigger: trigger(el.parentElement!) }),
  );

  all('.tiles').forEach((row) =>
    gsap.from(row.children, { opacity: 0, y: 32, duration: 0.6, stagger: 0.15, ease: glide, scrollTrigger: { trigger: row, start: 'top 80%', once: true } }),
  );

  all('.trust-cell').forEach((cell) =>
    gsap.fromTo(
      all('.trust-fill i', cell),
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 0.45,
        delay: 0.1,
        stagger: 0.1,
        ease: wipe,
        scrollTrigger: { trigger: cell, start: 'top 85%', end: 'bottom 15%', toggleActions: 'play reverse play reverse' },
      },
    ),
  );
}

/* ---------- Scroll-linked movement ---------- */
function scrubbed() {
  all('.band, .band-full').forEach((el) => {
    const low = el.classList.contains('low');
    // Phones have less room between sections, so the band lifts less
    const lift = matchMedia('(max-width: 767px)').matches ? 56 : low ? 140 : 220;
    gsap.fromTo(
      el,
      { skewY: 0, y: 0 },
      {
        skewY: low ? -4 : -7,
        y: -lift,
        ease: 'none',
        // the parent, not the band: a trigger must not move with its own animation
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'top top', scrub: 0.3 },
      },
    );
  });

  all('.wide').forEach((el) => {
    const st = { trigger: el, start: 'top bottom', end: 'center 30%', scrub: 0.5 };
    gsap.fromTo('.wide-in', { rotation: 0 }, { rotation: -12, ease: 'none', scrollTrigger: st });
    gsap.fromTo('.wide-in img', { rotation: 0, scale: 1.1 }, { rotation: 12, scale: 1.1, ease: 'none', scrollTrigger: { ...st } });
  });

  all('.belief').forEach((el) =>
    gsap.fromTo(
      '.belief .wheel',
      { rotation: -90 },
      { rotation: -450, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5 } },
    ),
  );

  all('.cta').forEach((el) => {
    const st = { trigger: el, start: 'top 75%', once: true };
    gsap.fromTo(one('.wheel.l', el), { rotation: -180 }, { rotation: -90, duration: 0.95, ease: wipe, scrollTrigger: st });
    gsap.fromTo(one('.wheel.r', el), { rotation: 0 }, { rotation: 90, duration: 0.95, ease: wipe, scrollTrigger: { ...st } });
  });
}

/* ---------- Home hero ---------- */
function hero() {
  const root = one('.hero');
  if (!root) return;
  const title = one('[data-hero="title"]', root)!;
  const split = SplitText.create(title, { type: 'lines' });
  [...all('[data-hero]', root), one('.hero-shade', root)!].forEach((el) => el.classList.add('ready'));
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
  const root = one('.values');
  if (!root) return;
  const slides = all('[data-slide]', root);
  const dots = all('.values-dots i', root);
  let current = 0;
  const show = (i: number) => {
    if (i === current) return;
    current = i;
    slides.forEach((s) =>
      gsap.to(s, { opacity: Number(s.dataset.slide) === i ? 1 : 0, duration: 0.45 * speed, ease: wipe, overwrite: true }),
    );
    dots.forEach((d, n) => d.classList.toggle('on', n === i));
    gsap.to('.values-wheel .wheel', { rotation: i * 90, duration: 0.45 * speed, ease: wipe, overwrite: true });
  };
  ScrollTrigger.create({
    trigger: root,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => show(Math.min(3, Math.floor(self.progress * 4))),
  });
}

/* ---------- Hover ---------- */
function hovers() {
  if (!desktop) return;
  const pair = (el: HTMLElement, enter: () => void, leave: () => void) => {
    el.addEventListener('mouseenter', enter);
    el.addEventListener('mouseleave', leave);
    el.addEventListener('focus', enter);
    el.addEventListener('blur', leave);
  };

  all('.tile').forEach((el) => {
    const go = (on: number) => {
      gsap.to(one('.tile-media', el), { opacity: 1 - on, duration: 0.4 * speed, delay: 0.1 * speed, ease: glide, overwrite: true });
      gsap.to(one(':scope > p', el), { opacity: on, duration: 0.4 * speed, delay: 0.1 * speed, ease: glide, overwrite: true });
    };
    pair(el, () => go(1), () => go(0));
  });

  if (reduced) return;

  // The frame closes in from below while the picture eases forward
  const crop = (el: HTMLElement, frame: string, inner: string, by: number) => {
    const box = one(frame, el)!;
    let full = 0;
    pair(
      el,
      () => {
        if (!gsap.isTweening(box)) full = box.offsetHeight;
        gsap.to(box, { height: full - by, duration: 0.6, ease: glide, overwrite: true });
        gsap.to(all(inner, el), { scale: 1.05, duration: 0.6, ease: glide, overwrite: true });
      },
      () => {
        gsap.to(box, { height: full, duration: 0.6, ease: glide, overwrite: true, clearProps: 'height' });
        gsap.to(all(inner, el), { scale: 1, duration: 0.6, ease: glide, overwrite: true });
      },
    );
  };
  all('.card').forEach((el) => crop(el, '.media', '.media img', el.classList.contains('small') ? 64 : 88));
  all('.person-btn').forEach((el) => crop(el, '.portrait', '.portrait b, .portrait .wheel', 88));
}

/* ---------- Components ---------- */
function sliders() {
  all('.slider').forEach((root) => {
    const track = one('.slider-track', root)!;
    const slides = all('.slide', root);
    const dots = all('.slider-dots button', root);
    let at = 0;
    const go = (i: number) => {
      at = (i + slides.length) % slides.length;
      track.style.transform = `translateX(${-100 * at}%)`;
      slides.forEach((s, n) => s.toggleAttribute('inert', n !== at));
      dots.forEach((d, n) => d.setAttribute('aria-current', String(n === at)));
    };
    one('.prev', root)!.addEventListener('click', () => go(at - 1));
    one('.next', root)!.addEventListener('click', () => go(at + 1));
    dots.forEach((d, n) => d.addEventListener('click', () => go(n)));
    let x = 0;
    root.addEventListener('touchstart', (e) => (x = e.touches[0].clientX), { passive: true });
    root.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - x;
      if (Math.abs(dx) > 40) go(at + (dx < 0 ? 1 : -1));
    });
    go(0);
  });
}

function faqs() {
  all<HTMLButtonElement>('.faq-q').forEach((q) => {
    const a = document.getElementById(q.getAttribute('aria-controls')!)!;
    q.addEventListener('click', () => {
      const open = q.getAttribute('aria-expanded') !== 'true';
      q.setAttribute('aria-expanded', String(open));
      gsap.to(a, {
        height: open ? 'auto' : 0,
        duration: 0.4 * speed,
        ease: glide,
        overwrite: true,
        onStart: () => void (open && (a.style.visibility = 'visible')),
        onComplete: () => {
          if (!open) a.style.visibility = 'hidden';
          ScrollTrigger.refresh();
        },
      });
      gsap.to(q.querySelector('svg'), { rotation: open ? 45 : 0, duration: 0.4 * speed, ease: glide });
    });
  });
}

function profiles() {
  all<HTMLButtonElement>('.person-btn').forEach((btn) => {
    const sheet = document.getElementById(btn.dataset.sheet!) as HTMLDialogElement;
    const panel = one('.sheet-copy', sheet)!;
    const face = one('.portrait', sheet)!;
    const close = () =>
      gsap.to([panel, face], { opacity: 0, duration: 0.3 * speed, ease: 'power1.out', onComplete: () => sheet.close() });
    btn.addEventListener('click', () => {
      sheet.showModal();
      document.documentElement.classList.add('menu-open');
      gsap.set([panel, face], { opacity: 1 });
      gsap.fromTo(panel, { xPercent: 100 }, { xPercent: 0, duration: 0.4 * speed, ease: glide });
      gsap.fromTo(face, { opacity: 0 }, { opacity: 1, duration: 0.3 * speed });
    });
    one('.sheet-x', sheet)!.addEventListener('click', close);
    face.addEventListener('click', close);
    sheet.addEventListener('cancel', (e) => {
      e.preventDefault();
      close();
    });
    sheet.addEventListener('close', () => document.documentElement.classList.remove('menu-open'));
  });
}

function filters() {
  const buttons = all<HTMLButtonElement>('.filter button');
  const cards = all('[data-category]');
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      buttons.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
      const shown = cards.filter((c) => {
        c.hidden = b.value !== '' && c.dataset.category !== b.value;
        return !c.hidden;
      });
      if (!reduced) gsap.fromTo(shown, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: glide });
      ScrollTrigger.refresh();
    }),
  );
}

/* Background video plays only while it is on screen */
function videos() {
  // With reduced motion the poster image stays in place
  if (reduced) return;
  const io = new IntersectionObserver((seen) =>
    seen.forEach(({ isIntersecting, target }) => {
      const v = target as HTMLVideoElement;
      if (isIntersecting) v.play().catch(() => {});
      else v.pause();
    }),
  );
  all<HTMLVideoElement>('video[data-loop]').forEach((v) => io.observe(v));
}

/* The moving list of services keeps the focused link in view for keyboard users */
function rail() {
  const view = one('.rail-view');
  const run = one('.rail-run');
  if (reduced || !view || !run) return;

  // The list stops where it is, so shift it until the focused service sits in the middle
  run.addEventListener('focusin', (e) => {
    const link = e.target as HTMLElement;
    if (!link.matches(':focus-visible')) return;
    const at = new DOMMatrix(getComputedStyle(run).transform).m42;
    const middle = link.getBoundingClientRect().top - run.getBoundingClientRect().top + link.offsetHeight / 2;
    run.style.translate = `0 ${view.clientHeight / 2 - middle - at}px`;
  });
  run.addEventListener('focusout', () => run.style.removeProperty('translate'));
}

/* A soft light follows the pointer across a card */
function glow() {
  if (!desktop) return;
  all('[data-glow]').forEach((el) =>
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }),
  );
}

/* Figures count up once. The real number is always in the HTML. */
function counters() {
  all('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const n = { v: 0 };
    gsap.to(n, {
      v: end,
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => void (el.textContent = String(Math.round(n.v))),
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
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
glow();
values();
sliders();
faqs();
profiles();
filters();
videos();
rail();
hovers();

if (!reduced) {
  // Line splitting needs final font metrics, but never wait on a slow font
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 700))]).then(() => {
    scrubbed();
    hero();
    reveals();
    counters();
    silk();
    ScrollTrigger.refresh();
  });
}

addEventListener('load', () => ScrollTrigger.refresh());
