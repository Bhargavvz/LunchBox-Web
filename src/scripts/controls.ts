import gsap from 'gsap';

const LETTERS = 'ABCDEFGHJKLMNPRSTUVWXYZ';
const DIGITS = '23456789';
const pick = (from: string) => from[Math.floor(Math.random() * from.length)]!;

/** "Who sees what": a tab list that paints over the facts that person does not get. */
export function initPrivacyBoard() {
  const root = document.querySelector<HTMLElement>('[data-privacy]')!;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const facts = [...root.querySelectorAll<HTMLElement>('[data-fact]')];
  const board = root.querySelector<HTMLElement>('[role="tabpanel"]')!;
  const end = board.querySelector<HTMLElement>('[data-end]')!;
  facts.forEach((f, i) => f.style.setProperty('--i', String(i)));
  const show = (tab: HTMLButtonElement, focus = false) => {
    for (const t of tabs) { t.setAttribute('aria-selected', String(t === tab)); t.tabIndex = t === tab ? 0 : -1; }
    board.setAttribute('aria-labelledby', tab.id);
    [...tab.dataset.sees!].forEach((s, i) => { facts[i]!.dataset.state = s; });
    end.textContent = tab.dataset.end!;
    if (focus) tab.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(tab));
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      const to = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : step ? (i + step + tabs.length) % tabs.length : -1;
      if (to >= 0) { e.preventDefault(); show(tabs[to]!, true); }
    });
  });
}

/** The lid painter. Marks use the app's letters and digits (no I, O, Q, 0 or 1, which are easily misread). */
export function initLidPainter(motion: boolean) {
  const root = document.querySelector<HTMLElement>('[data-lids]')!;
  const form = root.querySelector<HTMLFormElement>('[data-paint-form]')!;
  const mark = root.querySelector<SVGTextElement>('[data-mark]')!, ink = root.querySelector<SVGGElement>('[data-ink]')!, name = root.querySelector<SVGTextPathElement>('[data-name-out]')!;
  const wipe = root.querySelector<SVGRectElement>('[data-wipe]')!;
  const stroke = () => { if (motion) gsap.fromTo(wipe, { attr: { width: 0 } }, { attr: { width: 520 }, duration: 1.1, ease: 'power1.inOut', overwrite: true }); };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const typed = new FormData(form).get('name')?.toString().trim() ?? '';
    mark.textContent = pick(LETTERS) + pick(LETTERS) + pick(DIGITS) + pick(DIGITS);
    name.textContent = typed || 'Aarav';
    stroke();
  });
  form.addEventListener('change', (e) => { const t = e.target as HTMLInputElement; if (t.name === 'paint') { ink.style.color = t.value; stroke(); } });
}

/** The request form writes an email in the visitor's own mail app. The website itself sends and stores nothing. */
export function initForms() {
  const form = document.querySelector<HTMLFormElement>('[data-ask]')!;
  const status = form.querySelector<HTMLElement>('[data-ask-status]')!;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.toString().trim()])) as Record<string, string>;
    const lines = ['Hello,', '', `I am writing as a ${d.who}. We would like Priya LunchBox at our school.`, '', `School: ${d.school}`, `Area: ${d.area}`, ...(d.more ? ['', d.more] : []), '', 'Thank you'];
    location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(`Priya LunchBox for ${d.school}`)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
    status.textContent = `Your email app should be open now, with the message ready to send. If nothing opened, copy our address and write to ${form.dataset.to}.`;
  });
  form.querySelector<HTMLButtonElement>('[data-copy]')!.addEventListener('click', async (e) => {
    const address = (e.currentTarget as HTMLButtonElement).dataset.copy!;
    try { await navigator.clipboard.writeText(address); status.textContent = `Copied: ${address}`; } catch { status.textContent = `Our address is ${address}`; }
  });
}
