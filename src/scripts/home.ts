import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { initForms, initLidPainter, initPrivacyBoard } from './controls';

const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];

// These work for everyone, with or without motion.
initPrivacyBoard();
initForms();
const moving = document.documentElement.classList.contains('motion');
initLidPainter(moving);
initMascots(moving);
if (moving) animate();

/** The tiffin character: eyes follow the pointer, a tap opens the lid. */
function initMascots(motion: boolean) {
  for (const button of $$<HTMLButtonElement>('[data-mascot]')) {
    const part = (n: string) => $<SVGGElement>(`[data-part="${n}"]`, button)!;
    const lid = part('lid'), steam = part('steam'), food = part('food'), bits = $$<SVGGElement>('.bit', button);
    gsap.set(steam, { autoAlpha: 0 });
    const pop = gsap.timeline({ paused: true })
      .to(lid, { y: -150, rotation: -17, x: -26, transformOrigin: '20% 100%', duration: motion ? .5 : .01, ease: 'back.out(2.2)' }, 0)
      .fromTo(steam, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: -46, duration: motion ? .7 : .01, ease: 'power2.out' }, .1)
      .to(food, { attr: { transform: 'translate(0 6)' }, duration: motion ? .4 : .01, ease: 'back.out(2)' }, .06);
    if (motion) {
      pop.to(bits, { keyframes: [{ y: (i) => -120 - (i % 3) * 46, x: (i) => (i - 1.5) * 34, rotation: (i) => (i - 1.5) * 70, duration: .48, ease: 'power2.out' }, { y: 0, x: 0, rotation: 0, duration: .44, ease: 'power2.in' }], stagger: .05 }, .1);
    }
    let closing: gsap.core.Tween | undefined;
    button.addEventListener('click', () => {
      closing?.kill();
      pop.timeScale(1).play();
      button.setAttribute('aria-label', 'The lunchbox is open');
      closing = gsap.delayedCall(2.6, () => { pop.timeScale(1.7).reverse(); button.setAttribute('aria-label', 'Open the lunchbox'); }) as unknown as gsap.core.Tween;
    });
    if (!motion) continue;
    gsap.timeline({ repeat: -1, repeatDelay: 3.4 }).to(part('eyes'), { scaleY: .08, transformOrigin: '50% 50%', duration: .07, yoyo: true, repeat: 1 }, 2);
    gsap.to(part('heart'), { scale: 1.09, transformOrigin: '50% 50%', duration: .5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to(part('arm-right'), { rotation: 13, transformOrigin: '0% 100%', duration: .55, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    if (matchMedia('(pointer: fine)').matches) {
      const x = gsap.quickTo(part('pupils'), 'x', { duration: .35, ease: 'power3' }), y = gsap.quickTo(part('pupils'), 'y', { duration: .35, ease: 'power3' });
      let box: DOMRect | null = null;
      const forget = () => { box = null; };
      addEventListener('scroll', forget, { passive: true }); addEventListener('resize', forget);
      addEventListener('pointermove', (e) => {
        box ??= button.getBoundingClientRect();
        if (box.bottom < 0 || box.top > innerHeight) return;
        const dx = e.clientX - (box.left + box.width / 2), dy = e.clientY - (box.top + box.height * .4), d = Math.hypot(dx, dy) || 1, r = Math.min(1, d / 260);
        x((dx / d) * 13 * r - 5); y((dy / d) * 14 * r);
      }, { passive: true });
    }
  }
}

function animate() {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const fine = matchMedia('(pointer: fine)').matches;
  if (fine) {
    const lenis = new Lenis({ lerp: .115, anchors: { offset: 0 } });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    Object.assign(window, { __lenis: lenis });
  }
  for (const w of $$<SVGGElement>('[data-part="wheel"]')) gsap.set(w, { transformOrigin: '50% 50%' });

  hero(); trio(); journey(); tiers(); lid(); riders(); frames(); ticker();
  void document.fonts.ready.then(() => ScrollTrigger.refresh());
}

function hero() {
  const root = $('[data-hero]')!, rider = $('[data-hero-rider]', root)!, title = $('[data-title]', root)!, tiffin = $('[data-mascot]', root)!;
  const wheels = $$('[data-part="wheel"]', rider);
  const split = SplitText.create(title, { type: 'chars', aria: 'auto' });
  const w = () => rider.getBoundingClientRect().width;
  // One opening moment: the sign is hung letter by letter, the tiffin lands, the rider arrives.
  gsap.timeline({ defaults: { ease: 'back.out(1.7)' } })
    .from(split.chars, { yPercent: -70, rotation: () => gsap.utils.random(-28, 28), scale: 0, duration: .75, stagger: .045 }, .05)
    .from(tiffin, { yPercent: 118, duration: .85, ease: 'back.out(1.35)' }, .35)
    .from(tiffin, { scaleY: .82, scaleX: 1.1, transformOrigin: '50% 100%', duration: .5, ease: 'elastic.out(1, .45)' }, .92)
    .from($$('[data-rise]', root), { autoAlpha: 0, y: 24, duration: .5, stagger: .08, ease: 'power3.out' }, .6)
    .from(rider, { x: () => -w() * 2.4, duration: 1.7, ease: 'power3.out' }, .55)
    .from(wheels, { rotation: -900, duration: 1.7, ease: 'power3.out' }, .55);
  gsap.to($$('[data-part="crate"], [data-part="head"]', rider), { y: -5, duration: .19, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  // Leaving the hero: the rider drives off down the street.
  gsap.timeline({ scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: .5 } })
    .fromTo(rider, { left: 0 }, { left: '104%', ease: 'power1.in' }, 0).to(wheels, { rotation: '+=1500', ease: 'power1.in' }, 0)
    .to('.hero .far', { yPercent: 16, ease: 'none' }, 0).to('.hero .rays', { yPercent: 6, ease: 'none' }, 0);
}

function trio() {
  for (const row of $$('[data-paint]')) {
    gsap.fromTo($('.fill', row), { clipPath: 'inset(-10% 104% -20% -5%)' }, { clipPath: 'inset(-10% -4% -20% -5%)', ease: 'none', scrollTrigger: { trigger: row, start: 'top 74%', end: 'top 26%', scrub: .4 } });
    gsap.fromTo($('[data-drift]', row), { yPercent: -15 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true } });
  }
  gsap.fromTo('.plate > div', { rotation: -40 }, { rotation: 14, ease: 'none', scrollTrigger: { trigger: '.plate', start: 'top bottom', end: 'bottom top', scrub: .6 } });
}

/** The morning, tied to the scroll: clock, sky, street, rider and phone all move together. */
function journey() {
  const root = $('[data-journey]')!, stage = $('.stage', root)!, steps = $$('[data-step]', root), screens = $$('[data-big] [data-screen]', root);
  const track = $('[data-track]', root)!, rider = $('[data-rider]', root)!, wheels = $$('[data-part="wheel"]', rider), porch = $('[data-porch]', root)!, bell = $('[data-part="bell"]', root)!;
  const hour = $('[data-hour]', root)!, minute = $('[data-minute]', root)!, digits = $('[data-digits]', root)!;
  const mins = steps.map((s) => Number(s.dataset.mins));
  // Where on the 6400-unit street the home door and the school gate stand.
  const unit = () => track.getBoundingClientRect().height / 560;
  const at = (x: number, share: number) => innerWidth * share - x * unit();
  const park = () => (innerWidth < 900 ? .015 : .2);
  const riderX = () => innerWidth * park();
  const porchAt = () => (innerWidth < 900 ? .4 : park() + .13);
  const shift = (from: number, to: number) => Math.abs(to - from);
  const clock = { m: mins[0]! };
  const showTime = () => {
    const m = Math.round(clock.m);
    digits.textContent = `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
    gsap.set(hour, { rotation: clock.m / 2, svgOrigin: '98 98' }); gsap.set(minute, { rotation: clock.m * 6, svgOrigin: '98 98' });
  };
  showTime();
  gsap.set(screens, { yPercent: (i) => (i ? 101 : 0) });
  gsap.to($$('[data-part="crate"], [data-part="head"]', rider), { y: -5, duration: .19, repeat: -1, yoyo: true, ease: 'sine.inOut' });

  const home = 690, gate = 5000;
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: .55, invalidateOnRefresh: true } });
  const swap = (i: number, t: number) => {
    tl.to(steps[i - 1]!, { autoAlpha: 0, y: -46, duration: .22, ease: 'power2.in' }, t).fromTo(steps[i]!, { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: .3, ease: 'power3.out' }, t + .2)
      .to(screens[i]!, { yPercent: 0, duration: .42, ease: 'power3.inOut' }, t + .02).to(clock, { m: mins[i], duration: .6, ease: 'power2.inOut', onUpdate: showTime }, t - .08);
  };
  tl.set(track, { x: () => at(home, porchAt()) }, 0)
    .fromTo(rider, { x: () => -rider.offsetWidth * 1.3 }, { x: riderX, duration: .85, ease: 'power2.out' }, .55).to(wheels, { rotation: 700, duration: .85, ease: 'power2.out' }, .55);
  swap(1, 1.1);
  // The box hops from the doorstep into the crate.
  tl.to(porch, { keyframes: [{ y: -230, x: () => -shift(home, home + 60) * 2.1, rotation: -40, duration: .22, ease: 'power2.out' }, { y: -170, x: () => -shift(home, home + 60) * 3.3, rotation: -14, scale: .5, autoAlpha: 0, duration: .2, ease: 'power2.in' }], transformOrigin: '50% 50%' }, 1.62);
  tl.to(track, { x: () => at(gate, park() + .24), duration: 2.25, ease: 'power1.inOut' }, 2.05).to(wheels, { rotation: '+=5200', duration: 2.25, ease: 'power1.inOut' }, 2.05)
    .to('[data-dashes]', { x: () => -Math.floor((at(home, porchAt()) - at(gate, park() + .24)) / 116) * 116 % 116 - 116, duration: 2.25 }, 2.05)
    .fromTo('[data-far]', { x: 0 }, { x: () => -innerWidth * .62, duration: 2.25, ease: 'power1.inOut' }, 2.05);
  swap(2, 2.25); swap(3, 3.9); swap(4, 4.85);
  tl.to(bell, { keyframes: { rotation: [0, 28, -28, 26, -26, 22, -20, 14, 0] }, svgOrigin: '380 -446', duration: .7 }, 5.05);
  // Sky: pink early, gold as the rider sets out, clear blue by noon.
  tl.fromTo(stage, { '--sky-now': '#ffc9d8' }, { '--sky-now': '#ffcf6b', duration: 1.5 }, .5).to(stage, { '--sky-now': '#a9dcec', duration: 1.7 }, 2.4)
    .fromTo('[data-sun]', { x: '-22vw', y: '-30svh' }, { x: '6vw', y: '-96svh', duration: 4.4, ease: 'sine.out' }, .2);
  tl.to({}, { duration: .35 });
}

function tiers() {
  for (const [i, tier] of $$('[data-tier]').entries()) {
    const side = i === 1 ? -1 : 1;
    gsap.timeline({ scrollTrigger: { trigger: $('.see', tier), start: 'top 66%', end: 'top 14%', scrub: .6 } })
      .to($('[data-lid]', tier), { xPercent: -74 * side, yPercent: -46, rotation: -190 * side, ease: 'power1.inOut', duration: 1 }, 0)
      .fromTo($('[data-food]', tier), { rotation: -24 * side }, { rotation: 0, ease: 'none', duration: 1 }, 0)
      .from($('[data-main]', tier), { yPercent: 46, rotation: 16 * side, ease: 'power2.out', duration: .8 }, .2)
      .from($$('[data-extra]', tier), { yPercent: 60, rotation: -22 * side, autoAlpha: 0, ease: 'power2.out', duration: .6 }, .4);
  }
}

function lid() {
  const plate = $('[data-plate]')!;
  gsap.fromTo(plate, { rotation: -80, xPercent: -55 }, { rotation: 0, xPercent: 0, ease: 'power2.out', scrollTrigger: { trigger: plate, start: 'top 98%', end: 'top 34%', scrub: .6 } });
  if (matchMedia('(pointer: fine)').matches) $('[data-lids]')!.addEventListener('pointermove', (e) => gsap.to(plate, { '--spin': `${(e.clientX / innerWidth - .5) * 50}deg`, duration: .8, overwrite: 'auto' }), { passive: true });
}

function riders() {
  const [left, right] = $$('[data-fan] > div');
  gsap.from([left!, right!], { rotation: (i) => (i ? -12 : 12), xPercent: (i) => (i ? -52 : 52), ease: 'none', scrollTrigger: { trigger: '[data-fan]', start: 'top 82%', end: 'top 26%', scrub: .6 } });
  // The takeover: the second rider pulls up, the boxes change scooters, lunch rides on.
  const scene = $('[data-swap]')!, crateA = $('.one [data-part="crate"]', scene)!, crateB = $('.two [data-part="crate"]', scene)!, two = $('.two', scene)!, code = $('.code', scene)!;
  gsap.to($$('.puff circle', scene), { y: -16, scale: 1.18, transformOrigin: '50% 50%', duration: .8, stagger: .2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  gsap.timeline({ scrollTrigger: { trigger: scene, start: 'top 58%', toggleActions: 'play none none none' } })
    .set(crateB, { autoAlpha: 0 }, 0).from(two, { xPercent: 130, duration: 1, ease: 'power3.out' }, 0).from($$('.two [data-part="wheel"]', scene), { rotation: 700, duration: 1, ease: 'power3.out' }, 0)
    .from(code, { scale: 0, duration: .45, ease: 'back.out(2.2)' }, 1).to(crateA, { keyframes: [{ y: -150, x: 150, rotation: 16, duration: .32, ease: 'power2.out' }, { y: -60, x: 330, rotation: 30, autoAlpha: 0, duration: .26, ease: 'power1.in' }], transformOrigin: '50% 50%' }, 1.75)
    .fromTo(crateB, { autoAlpha: 0, y: -130 }, { autoAlpha: 1, y: 0, duration: .5, ease: 'bounce.out' }, 2.2);
}

function frames() {
  gsap.fromTo('[data-tilt] figure', { rotationX: 34, scale: .86, y: 60 }, { rotationX: 0, scale: 1, y: 0, ease: 'none', scrollTrigger: { trigger: '[data-tilt]', start: 'top 96%', end: 'top 26%', scrub: .5 } });
}

/** The painted tape runs a little faster while the page is moving. */
function ticker() {
  const run = $('[data-ticker]')?.getAnimations()[0];
  if (!run) return;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => { const v = { r: 1 + Math.min(6, Math.abs(self.getVelocity()) / 420) }; run.playbackRate = v.r; gsap.to(v, { r: 1, duration: .9, onUpdate: () => { run.playbackRate = v.r; }, overwrite: true }); } });
}
