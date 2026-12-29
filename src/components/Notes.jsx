import { Prompt } from "./Panel.jsx";

export default function Notes({ notes }) {
  return (
    <section id="notes" className="section">
      <Prompt>scratch --show</Prompt>
      <ul className="notes">
        {notes.map((n) => (
          <li className="note" key={n}>
            {n}
          </li>
        ))}
      </ul>
    </section>
  );
}
