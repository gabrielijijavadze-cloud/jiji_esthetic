import { FAQ_ITEMS } from "./services.js";
import { useReveal } from "./useReveal.js";

export default function FAQSection() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="faq"
      ref={ref}
      className={`faq-section reveal${visible ? "" : " reveal-hidden"}`}
      aria-labelledby="faq-title"
    >
      <div className="container">
        <h2 id="faq-title">ხშირი კითხვები</h2>
        <div className="faq-list">
          {FAQ_ITEMS.map((item) => (
            <details className="faq-item" key={item.id}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
