export default function Gear({ groups }) {
  return (
    <div className="gear">
      {groups.map((g) => (
        <section className="gear__group" key={g.title}>
          <h3 className={`gear__title gear__title--${g.color || "sky"}`}>{g.title}</h3>
          <ol className="gear__list">
            {g.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
