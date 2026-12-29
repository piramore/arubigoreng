export const isExternal = (url) => /^https?:\/\//.test(url);

/** Props for an <a>: external links open in a new tab safely. */
export const linkProps = (url) =>
  isExternal(url) ? { href: url, target: "_blank", rel: "noopener noreferrer" } : { href: url };

export const prettyUrl = (url) =>
  url.replace(/^mailto:/, "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.cssText = "position:fixed;opacity:0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  if (!ok) throw new Error("copy failed");
}
