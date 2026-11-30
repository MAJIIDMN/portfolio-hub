// The visitor's plan: an ordered list of project slugs.
// Lives in localStorage (a per-visitor convenience) and can be shared as ?plan=a,b,c.

type Listener = (slugs: string[]) => void;

const KEY = "portfolio-hub:plan";
const listeners = new Set<Listener>();
let known = new Set<string>();
let slugs: string[] = [];

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === "string") : [];
  } catch {
    return [];
  }
}

function write() {
  try {
    localStorage.setItem(KEY, JSON.stringify(slugs));
  } catch {
    /* storage blocked: the plan still works for this page view */
  }
}

function emit() {
  write();
  for (const fn of listeners) fn([...slugs]);
}

const clean = (list: string[]) => [...new Set(list)].filter((s) => known.has(s));

export const plan = {
  /** Call once per page with every valid slug. Returns true if a shared plan was loaded from the URL. */
  init(allSlugs: string[]): boolean {
    known = new Set(allSlugs);
    slugs = clean(read());
    const shared = new URLSearchParams(location.search).get("plan");
    if (shared !== null) {
      slugs = clean(shared.split(",").map((s) => s.trim()));
      const url = new URL(location.href);
      url.searchParams.delete("plan");
      history.replaceState(history.state, "", url);
      emit();
      return true;
    }
    emit();
    return false;
  },
  get: () => [...slugs],
  has: (slug: string) => slugs.includes(slug),
  toggle(slug: string) {
    slugs = slugs.includes(slug) ? slugs.filter((s) => s !== slug) : [...slugs, slug];
    emit();
  },
  set(list: string[]) {
    slugs = clean(list);
    emit();
  },
  move(slug: string, delta: number) {
    const i = slugs.indexOf(slug);
    const j = i + delta;
    if (i < 0 || j < 0 || j >= slugs.length) return;
    const next = [...slugs];
    [next[i], next[j]] = [next[j], next[i]];
    slugs = next;
    emit();
  },
  shareUrl() {
    const url = new URL("/", location.origin);
    url.searchParams.set("plan", slugs.join(","));
    return url.toString();
  },
  subscribe(fn: Listener) {
    listeners.add(fn);
    fn([...slugs]);
    return () => listeners.delete(fn);
  },
};

/** Keep every [data-plan-toggle] button in sync with the plan. */
export function bindPlanToggles(root: ParentNode = document) {
  root.addEventListener("click", (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>("[data-plan-toggle]");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    plan.toggle(btn.dataset.planToggle!);
  });
  const sync = (list: string[]) => {
    for (const btn of document.querySelectorAll<HTMLButtonElement>("[data-plan-toggle]")) {
      const on = list.includes(btn.dataset.planToggle!);
      btn.setAttribute("aria-pressed", String(on));
      const label = btn.querySelector("[data-label]");
      if (label) label.textContent = on ? "In plan" : "Add to plan";
    }
  };
  plan.subscribe(sync);
  // Pages swapped in by the client router bring new buttons.
  document.addEventListener("astro:page-load", () => sync(plan.get()));
}
