import { useEffect, useRef, useState } from "react";
import Panel from "./Panel.jsx";
import { linkProps, prefersReducedMotion, prettyUrl } from "../lib/utils.js";
import { useCopy } from "../lib/hooks.js";

const EASTER = {
  sudo: "  nice try.",
  ls: "  links  pubs  projects  notes",
  exit: "  there is no escape. (try `help`)",
  hello: "  hi there!",
};
const CHIPS = ["help", "whoami", "links", "email", "theme"];

let nextId = 0;
const line = (text, kind) => ({ id: nextId++, text, kind });

export default function Shell({ site, theme, onToggleTheme }) {
  const copy = useCopy();
  const [lines, setLines] = useState(() => [line("arubigoreng shell — type `help` or tap a command.")]);
  const [value, setValue] = useState("");
  const history = useRef([]);
  const histIdx = useRef(0);
  const out = useRef(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    out.current.scrollTop = out.current.scrollHeight;
  }, [lines]);

  const go = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });

  // Each command returns an array of output lines, or null to clear.
  const commands = {
    help: ["list commands", () => Object.entries(commands).map(([k, [desc]]) => line(`  ${k.padEnd(10)}${desc}`))],
    whoami: ["about me", () => [line(`${site.name} (@${site.handle})`), line(site.role), line(site.bio)]],
    links: ["where to find me", () => site.links.map((l) => line(`  ${`[${l.tag}]`.padEnd(6)}`, { url: l.url }))],
    pubs: [
      "publications",
      () => {
        go("pubs");
        return site.publications.map((p) => line(`  ${p.year}  ${p.title}`));
      },
    ],
    projects: ["things I built", () => site.projects.map((p) => line(`  ${p.name} — ${p.desc}`))],
    email: [
      "copy my email",
      () => {
        copy(site.email, "email");
        return [line(`  ${site.email}`)];
      },
    ],
    theme: [
      "toggle light/dark",
      () => {
        onToggleTheme();
        return [line(`  theme: ${themeRef.current === "dark" ? "light" : "dark"}`)];
      },
    ],
    clear: ["clear the screen", () => null],
  };

  function exec(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    history.current.push(raw);
    histIdx.current = history.current.length;
    const name = cmd.split(/\s+/)[0];

    let result;
    if (commands[name]) result = commands[name][1]();
    else if (EASTER[name]) result = [line(EASTER[name])];
    else result = [line(`  command not found: ${name} — try \`help\``, "err")];

    if (result === null) setLines([]);
    else setLines((prev) => [...prev, line(raw, "in"), ...result]);
  }

  function onKeyDown(e) {
    const h = history.current;
    if (e.key === "ArrowUp" && histIdx.current > 0) {
      e.preventDefault();
      setValue(h[--histIdx.current]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      histIdx.current = Math.min(h.length, histIdx.current + 1);
      setValue(h[histIdx.current] || "");
    }
  }

  return (
    <Panel
      id="shell"
      className="shell"
      title={
        <>
          shell — try <kbd>help</kbd>
        </>
      }
    >
      <div className="shell__out" ref={out} role="log" aria-live="polite">
        {lines.map((l) => {
          const kind = typeof l.kind === "string" ? l.kind : "";
          const url = typeof l.kind === "object" ? l.kind.url : null;
          return (
            <div key={l.id} className={kind}>
              {l.text}
              {url && <a {...linkProps(url)}>{prettyUrl(url)}</a>}
            </div>
          );
        })}
      </div>
      <form
        className="shell__form"
        autoComplete="off"
        onSubmit={(e) => {
          e.preventDefault();
          exec(value);
          setValue("");
        }}
      >
        <label className="prompt__sigil" htmlFor="shell-in">
          &gt;
        </label>
        <input
          id="shell-in"
          className="shell__in"
          type="text"
          spellCheck={false}
          autoCapitalize="off"
          enterKeyHint="send"
          placeholder="type a command…"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
        />
      </form>
      <div className="shell__chips">
        {CHIPS.map((c) => (
          <button key={c} className="chip" type="button" onClick={() => exec(c)}>
            {c}
          </button>
        ))}
      </div>
    </Panel>
  );
}
