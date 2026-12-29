import { useActiveSection } from "../lib/hooks.js";

/** Sticky section menu. `tabs`: [{ id, label }], where id matches a <Section id>. */
export default function Tabs({ tabs }) {
  const [active, select] = useActiveSection(tabs);

  return (
    <nav className="tabs" aria-label="Sections">
      {tabs.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={() => select(id)}>
          {label}
        </a>
      ))}
    </nav>
  );
}
