// Drive Life page behaviour: phone menu, instructor-lane line (signature), phone call bar.
// The page is complete without this script; it only adds states.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- menu (phone and tablet) ----
const header = document.querySelector<HTMLElement>(".site-header");
const toggle = header?.querySelector<HTMLButtonElement>(".menu-toggle");
if (header && toggle) {
  const label = toggle.querySelector<HTMLElement>(".menu-toggle__label");
  const setOpen = (open: boolean) => {
    header.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (label) label.textContent = open ? "Закрити" : "Меню";
    document.documentElement.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setOpen(!header.classList.contains("is-open")));
  header.querySelectorAll<HTMLAnchorElement>(".site-nav a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 1240px)").addEventListener("change", (m) => { if (m.matches) setOpen(false); });
}

// ---- instructor lane: one line per block (effect 2) ----
const lanes = document.querySelector<HTMLElement>("[data-strip-lines]");
const line = document.querySelector<HTMLElement>("[data-strip-line]");
if (lanes && line && "IntersectionObserver" in window) {
  let lines: Record<string, string> = {};
  try { lines = JSON.parse(lanes.dataset.stripLines ?? "{}"); } catch { lines = {}; }
  const sections = Object.keys(lines)
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);
  let current = "hero";
  const show = (id: string) => {
    const text = lines[id];
    if (!text || id === current) return;
    current = id;
    line.textContent = text;
    if (!reduce) {
      line.classList.remove("is-swapped");
      void line.offsetWidth;
      line.classList.add("is-swapped");
    }
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) if (e.isIntersecting) show(e.target.id);
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
  );
  sections.forEach((s) => io.observe(s));
}

// ---- phone call bar: after the first screen, hidden over the contacts field ----
const bar = document.querySelector<HTMLElement>("[data-callbar]");
const hero = document.getElementById("hero");
const contacts = document.getElementById("kontakty");
if (bar && hero && contacts && "IntersectionObserver" in window) {
  let heroVisible = true;
  let contactsVisible = false;
  const update = () => {
    const shown = !heroVisible && !contactsVisible;
    bar.classList.toggle("is-shown", shown);
  };
  new IntersectionObserver(([e]) => { heroVisible = !!e?.isIntersecting; update(); }, { threshold: 0 }).observe(hero);
  new IntersectionObserver(([e]) => { contactsVisible = !!e?.isIntersecting; update(); }, { threshold: 0 }).observe(contacts);
} else if (bar) {
  bar.classList.add("is-shown");
}
