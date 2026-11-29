/**
 * IPH website — nav, hero, who we are, services.
 * Accordion uses native <details name="…">; light fallback for exclusive open.
 */

document.documentElement.dataset.ready = "true";

const supportsExclusiveDetails =
  typeof HTMLDetailsElement !== "undefined" &&
  "name" in HTMLDetailsElement.prototype;

if (!supportsExclusiveDetails) {
  const groups = new Map<string, HTMLDetailsElement[]>();

  document.querySelectorAll<HTMLDetailsElement>("details[name]").forEach((el) => {
    const name = el.getAttribute("name");
    if (!name) return;
    const list = groups.get(name) ?? [];
    list.push(el);
    groups.set(name, list);
  });

  for (const items of groups.values()) {
    items.forEach((item) => {
      item.addEventListener("toggle", () => {
        if (!item.open) return;
        items.forEach((other) => {
          if (other !== item) other.open = false;
        });
      });
    });
  }
}
