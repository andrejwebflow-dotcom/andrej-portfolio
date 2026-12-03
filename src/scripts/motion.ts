/**
 * Animation system, ported from docs/design/prototype.html.
 *
 * Runs only when the inline <head> script in BaseLayout armed the page ([data-anim] on <html>): that
 * script checks for IntersectionObserver and prefers-reduced-motion, so neither needs checking here.
 * Hidden states live in src/styles/motion.css and the components' own styles.
 */

const root = document.documentElement;

/** How long after a reveal starts its transitions are dropped (longest reveal: rule, 0.9s + 1.2s). */
const REVEAL_DONE_MS = 2200;
/** Elements already on screen at load wait for the hero sequence to get going. */
const INITIAL_REVEAL_DELAY_MS = 700;

/** Hero sequence timing (ms). Word, card and button delays are in Hero.astro's CSS. */
const TYPING_START_MS = 550;
const MS_PER_CHAR = 17;

function initReveals(): void {
  const elements = document.querySelectorAll<HTMLElement>('[data-rv]');
  if (elements.length === 0) return;

  const reveal = (el: HTMLElement) => {
    // --d is always set inline, so reading it from the style attribute avoids a forced style recalc.
    const delay = parseFloat(el.style.getPropertyValue('--d')) || 0;
    el.setAttribute('data-in', '');
    window.setTimeout(() => el.setAttribute('data-rv-done', ''), delay + REVEAL_DONE_MS);
  };

  let initialBatch = true;
  const observer = new IntersectionObserver(
    (entries) => {
      const delay = initialBatch ? INITIAL_REVEAL_DELAY_MS : 0;
      initialBatch = false;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        if (delay) window.setTimeout(() => reveal(el), delay);
        else reveal(el);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );

  elements.forEach((el) => observer.observe(el));
}

type BadgeState = 'draft' | 'editing' | 'published';

function initHero(): void {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const text = hero?.querySelector<HTMLElement>('[data-typing]');
  const badge = hero?.querySelector<HTMLElement>('[data-badge]');
  const badgeLabel = badge?.querySelector<HTMLElement>('[data-badge-label]');
  if (!hero || !text || !badge || !badgeLabel) return;

  const setBadge = (state: BadgeState) => {
    badge.dataset.state = state;
    badgeLabel.textContent = badge.dataset[state] ?? '';
  };

  // The full sentence stays in the paragraph the whole time (screen readers, SEO, no layout shift):
  // the part not yet typed is only made transparent. The caret is absolutely positioned, so it adds
  // no width and no line-break opportunity inside a word.
  const sentence = (text.textContent ?? '').trim();
  const typed = document.createTextNode('');
  const caret = document.createElement('span');
  caret.className = 'cms__caret';
  caret.setAttribute('aria-hidden', 'true');
  const rest = document.createElement('span');
  rest.className = 'cms__rest';
  rest.textContent = sentence;
  text.replaceChildren(typed, caret, rest);

  setBadge('draft');

  const type = () => {
    setBadge('editing');
    const start = performance.now();
    const step = (now: number) => {
      const count = Math.min(sentence.length, Math.floor((now - start) / MS_PER_CHAR) + 1);
      // Taken out and put back around each step: a caret that moves counts as a layout shift (CLS),
      // a newly inserted one does not.
      caret.remove();
      typed.data = sentence.slice(0, count);
      rest.textContent = sentence.slice(count);
      text.insertBefore(caret, rest);
      if (count < sentence.length) requestAnimationFrame(step);
      else setBadge('published');
    };
    requestAnimationFrame(step);
  };

  const play = () => {
    hero.setAttribute('data-play', '');
    window.setTimeout(type, TYPING_START_MS);
  };

  // Start when the hero is visible (it may not be after a reload further down the page).
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      play();
    },
    { threshold: 0.1 },
  );
  observer.observe(hero);
}

function initTimeline(): void {
  const timeline = document.querySelector<HTMLElement>('[data-timeline]');
  const line = timeline?.querySelector<HTMLElement>('[data-timeline-line]');
  if (!timeline || !line) return;
  const items = Array.from(timeline.querySelectorAll<HTMLElement>('[data-timeline-item]'));

  // The line's tip follows a point at 60% of the viewport height; items light up once it passes them.
  const update = () => {
    scheduled = false;
    const box = timeline.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.6 - box.top) / box.height));
    line.style.setProperty('--p', String(progress));
    const reach = progress * box.height;
    for (const item of items) item.toggleAttribute('data-lit', item.offsetTop + 40 <= reach);
  };

  let scheduled = false;
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  };

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  // First update in the next frame, not during module evaluation (that would force a layout).
  schedule();
}

if (root.hasAttribute('data-anim')) {
  // Tells the <head> script's safety timer that the module loaded.
  root.setAttribute('data-motion', '');
  initHero();
  initReveals();
  initTimeline();
}
