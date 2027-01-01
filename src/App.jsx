import { useEffect, useState } from "react";
import Header from "./Header.jsx";
import HeroPhoto from "./HeroPhoto.jsx";
import ServiceList from "./ServiceList.jsx";
import BookingForm from "./BookingForm.jsx";
import HowItWorks from "./HowItWorks.jsx";
import AboutSection from "./AboutSection.jsx";
import GallerySection from "./GallerySection.jsx";
import FAQSection from "./FAQSection.jsx";
import Footer from "./Footer.jsx";
import { CONTACT_INFO, DEMO_BUSY_SLOTS, SERVICES } from "./services.js";

function formatPhoneForDisplay(phone) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 9
    ? `${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`
    : phone;
}

export default function App() {
  const [service, setService] = useState("");
  const [bookingVisible, setBookingVisible] = useState(
    () => !("IntersectionObserver" in window)
  );
  // მრიცხველი იზრდება მხოლოდ ფასების სიიდან არჩევისას, რომ ფორმის ველი წამიერად აინთოს
  const [selectionTick, setSelectionTick] = useState(0);
  const selectedService = SERVICES.find((item) => item.n === service);

  useEffect(() => {
    const booking = document.getElementById("booking");
    if (!booking || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setBookingVisible(entry.isIntersecting),
      { threshold: 0.08 }
    );
    observer.observe(booking);

    return () => observer.disconnect();
  }, []);

  function handleSelectFromList(chosenService) {
    setService(chosenService);
    setSelectionTick((prev) => prev + 1);
  }

  return (
    <>
      <Header />

      <main className="main">
        <div className="container layout">
          <div>
            <div className="hero-head">
              <h1>ლაზერული ეპილაცია ჩაქვში</h1>
              <p className="intro">
                ჯიჯი ესთეტიკი. აირჩიე ზონა ან კომბინაცია და ნახე მისი ფასი.
              </p>
            </div>

            <HeroPhoto />

            <div className="hero-actions">
              <a className="btn" href="#booking">ჩაწერა</a>
              {CONTACT_INFO.phone ? (
                <a className="contact-placeholder" href={`tel:${CONTACT_INFO.phone}`}>
                  {formatPhoneForDisplay(CONTACT_INFO.phone)}
                </a>
              ) : (
                <a className="contact-placeholder" href="#contact">
                  ტელეფონის ნომერი ჯერ მითითებული არ არის.
                </a>
              )}
            </div>

            <ServiceList selected={service} onSelect={handleSelectFromList} />
          </div>

          <BookingForm
            service={service}
            onService={setService}
            busySlots={DEMO_BUSY_SLOTS}
            selectionTick={selectionTick}
          />
        </div>

        <HowItWorks />
      </main>

      <AboutSection />
      <GallerySection />
      <FAQSection />
      <Footer />

      {selectedService && !bookingVisible && (
        <aside className="summary-bar" aria-label="არჩეული მომსახურება">
          <div className="summary-bar-copy" role="status" aria-live="polite">
            <span>{selectedService.n}</span>
            <strong>{selectedService.p} ₾</strong>
          </div>
          <a className="btn summary-bar-button" href="#booking">
            ჩაწერა
          </a>
        </aside>
      )}
    </>
  );
}
