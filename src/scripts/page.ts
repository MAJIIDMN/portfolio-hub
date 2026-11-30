// Pages are swapped in place by Astro's client router, so a page script runs once per
// session, not once per visit. onPage() runs `init` every time a matching page is shown and
// undoes its window/document listeners and store subscriptions before the next swap.

type Cleanup = (fn: () => void) => void;

export function onPage(matches: () => boolean, init: (signal: AbortSignal, cleanup: Cleanup) => void) {
  document.addEventListener("astro:page-load", () => {
    if (!matches()) return;
    const ac = new AbortController();
    const fns: (() => void)[] = [];
    document.addEventListener("astro:before-swap", () => { ac.abort(); fns.forEach((f) => f()); }, { once: true });
    init(ac.signal, (f) => fns.push(f));
  });
}
