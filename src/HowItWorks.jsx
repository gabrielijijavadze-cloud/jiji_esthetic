import { BOOKING_STEPS } from "./services.js";
import { useReveal } from "./useReveal.js";

export default function HowItWorks() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="how-it-works"
      ref={ref}
      className={visible ? "how-it-works reveal" : "how-it-works reveal reveal-hidden"}
    >
      <div className="container">
        <h2>როგორ მუშაობს ჩაწერა</h2>

        <ol className="steps">
          {BOOKING_STEPS.map((step) => (
            <li key={step.number} className="step">
              <span className="step-num" aria-hidden="true">
                {step.number}
              </span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
