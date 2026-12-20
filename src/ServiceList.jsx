import { SERVICE_GROUPS } from "./services.js";

function getRowDelay(groupIndex, itemIndex) {
  const precedingItems = SERVICE_GROUPS.slice(0, groupIndex).reduce(
    (count, group) => count + group.items.length,
    0
  );
  return Math.min(120 + (precedingItems + itemIndex) * 55, 420);
}

export default function ServiceList({ selected, onSelect }) {
  return (
    <section id="prices" className="service-list" aria-labelledby="prices-title">
      <h2 id="prices-title">პროცედურები და ფასები</h2>

      {SERVICE_GROUPS.map((group, groupIndex) => (
        <div className="price-group" key={group.title}>
          <h3>{group.title}</h3>
          <ul className="prices">
            {group.items.map((service, itemIndex) => {
              const rowDelay = getRowDelay(groupIndex, itemIndex);
              const leaderDelay = rowDelay + 60;

              return (
                <li
                  className="price-item"
                  key={service.n}
                  style={{ animationDelay: `${rowDelay}ms` }}
                >
                  <button
                    type="button"
                    className={service.n === selected ? "row on" : "row"}
                    aria-pressed={service.n === selected}
                    onClick={() => onSelect(service.n)}
                  >
                    <span className="row-label">
                      <span className="row-name">{service.n}</span>
                      {service.includes && (
                        <span className="row-includes">{service.includes}</span>
                      )}
                    </span>
                    <span
                      className="leader"
                      aria-hidden="true"
                      style={{ animationDelay: `${leaderDelay}ms` }}
                    />
                    <strong>{service.p} ₾</strong>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
