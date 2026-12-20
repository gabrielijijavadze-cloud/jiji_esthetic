import { CONTACT_INFO } from "./services.js";

export default function Footer() {
  const whatsappNumber = CONTACT_INFO.whatsapp.replace(/\D/g, "");

  return (
    <footer id="contact" className="footer">
      <div className="container contact-layout">
        <div className="contact-intro">
          <h2>კონტაქტი</h2>
          <strong className="f-name">ჯიჯი ესთეტიკი</strong>
          <p>
            {CONTACT_INFO.address || "TODO: დაამატე სალონის მისამართი."}
          </p>
          <p>
            {CONTACT_INFO.workingHours || "TODO: დაამატე სამუშაო საათები."}
          </p>
        </div>

        <div className="contact-links" aria-label="საკონტაქტო გზები">
          {CONTACT_INFO.phone ? (
            <a className="phone" href={`tel:${CONTACT_INFO.phone}`}>
              დარეკვა · 555 05 05 29
            </a>
          ) : (
            <p>TODO: დაამატე ტელეფონის ნომერი.</p>
          )}
          {whatsappNumber ? (
            <a href={`https://wa.me/${whatsappNumber}`}>WhatsApp</a>
          ) : (
            <p>TODO: დაამატე WhatsApp-ის ნომერი.</p>
          )}
          {CONTACT_INFO.mapUrl ? (
            <a href={CONTACT_INFO.mapUrl}>რუკაზე ნახვა</a>
          ) : (
            <p>TODO: დაამატე რუკის ბმული.</p>
          )}
        </div>

        <nav className="footer-nav" aria-label="დამატებითი სექციები">
          <a href="#how-it-works">როგორ მუშაობს ჩაწერა</a>
          <a href="#about">სალონის შესახებ</a>
          <a href="#gallery">ფოტოები</a>
          <a href="#faq">ხშირი კითხვები</a>
          <a href="#prices">ფასებზე დაბრუნება</a>
        </nav>
      </div>
    </footer>
  );
}
