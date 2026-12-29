/** Pixel "window" with a striped title bar. */
export default function Panel({ id, title, className = "", children }) {
  return (
    <section id={id} className={`panel ${className}`}>
      <div className="panel__title">
        <span>{title}</span>
        <span className="stripes" aria-hidden="true" />
      </div>
      {children}
    </section>
  );
}

/** `$ command` style section heading. */
export function Prompt({ children }) {
  return (
    <h2 className="prompt">
      <span className="prompt__sigil">$</span> {children}
    </h2>
  );
}
