import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { copyText } from "./utils.js";

/* ---------- theme ---------- */
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0e120f" : "#f4f1e8");
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  return [theme, toggle];
}

/* ---------- toast ---------- */
export const ToastContext = createContext(() => {});
export const useToast = () => useContext(ToastContext);

export function useToastState() {
  const [msg, setMsg] = useState("");
  const [show, setShow] = useState(false);
  const timer = useRef();
  const toast = useCallback((m) => {
    setMsg(m);
    setShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 1800);
  }, []);
  return { msg, show, toast };
}

/** Returns copy(text, label) that copies and shows a toast. */
export function useCopy() {
  const toast = useToast();
  return useCallback(
    (text, label = "text") =>
      copyText(text).then(
        () => toast(`${label} copied`),
        () => toast("copy failed")
      ),
    [toast]
  );
}

/* ---------- scroll spy ---------- */
const SPY_OFFSET = 120; // px from the viewport top; clears the sticky tabs

/** Returns [activeId, select]. `tabs` must be a stable array of { id }. */
export function useActiveSection(tabs) {
  const [active, setActive] = useState(null);
  // A clicked tab stays active until the user scrolls by hand. Short sections
  // near the page end can never reach the top, so position alone is not enough.
  const locked = useRef(false);

  useEffect(() => {
    const update = () => {
      if (locked.current) return;
      const root = document.documentElement;
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      const passed = tabs.filter(({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= SPY_OFFSET);
      setActive((atEnd ? tabs.at(-1) : passed.at(-1))?.id ?? null);
    };
    const unlock = () => {
      locked.current = false;
    };
    const inputs = ["wheel", "touchmove", "pointerdown", "keydown"];

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    inputs.forEach((e) => window.addEventListener(e, unlock, { passive: true }));
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      inputs.forEach((e) => window.removeEventListener(e, unlock));
    };
  }, [tabs]);

  const select = useCallback((id) => {
    locked.current = true;
    setActive(id);
  }, []);

  return [active, select];
}
