/*
 * CSP shim for ported interactive posts. The site's CSP blocks style="" attributes, so markup that
 * scripts build uses data-style instead, and this observer applies it through the CSSOM (which CSP
 * allows) as soon as the nodes are added. Import it first in the post's script.
 */
// Anything a script already set on the element comes last, so it still wins.
const apply = (el) => {
  el.style.cssText = `${el.getAttribute('data-style')};${el.style.cssText}`;
  el.removeAttribute('data-style');
};
const applyAll = (root) => {
  if (root.nodeType !== 1) return;
  if (root.hasAttribute('data-style')) apply(root);
  for (const el of root.querySelectorAll('[data-style]')) apply(el);
};
new MutationObserver((records) => {
  for (const r of records) for (const n of r.addedNodes) applyAll(n);
}).observe(document.documentElement, { childList: true, subtree: true });
applyAll(document.documentElement);
