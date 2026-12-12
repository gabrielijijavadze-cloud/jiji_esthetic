import { SERVICES } from "./services.js";

export default function ServiceList({ selected, onSelect }) {
  return (
    <section id="prices">
      <h2>პროცედურები და ფასები</h2>

      <ul className="prices">
        {SERVICES.map((s) => (
          <li key={s.n}>
            <button
              type="button"
              className={s.n === selected ? "row on" : "row"}
              aria-pressed={s.n === selected}
              onClick={() => onSelect(s.n)}
            >
              <span>{s.n}</span>
              <span className="leader" />
              <strong>{s.p} ₾</strong>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}