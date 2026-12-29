import { linkProps } from "../lib/utils.js";

/** Highlights `me` inside the author list. */
function Authors({ authors, me }) {
  if (!me || !authors.includes(me)) return authors;
  const parts = authors.split(me);
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && <mark>{me}</mark>}
    </span>
  ));
}

export default function Publications({ pubs, me }) {
  const sorted = [...pubs].sort((a, b) => (b.year || 0) - (a.year || 0));
  return (
    <ol className="pubs">
      {sorted.map((p) => (
        <li key={p.title}>
          <a className="pub" {...linkProps(p.url || "#")}>
            <span className="pub__year">{p.year}</span>
            <span className="pub__title">{p.title}</span>
            <span className="pub__meta">
              <Authors authors={p.authors || ""} me={me.trim()} /> — <em>{p.venue}</em>
            </span>
          </a>
        </li>
      ))}
    </ol>
  );
}
