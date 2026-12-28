import { CONTACT_INFO } from "./services.js";

export default function Footer() {
  const whatsappNumber = CONTACT_INFO.whatsapp.replace(/\D/g, "");
  const copyrightYear = new Date().getFullYear();

  return (
    <footer id="contact" className="footer">
      <div className="container footer-main">
        <div className="contact-intro">
          <h2>კონტაქტი</h2>
          <strong className="f-name">ჯიჯი ესთეტიკი</strong>
          <p className="footer-detail">
            {CONTACT_INFO.address || "TODO: დაამატე სალონის მისამართი."}
          </p>
          <p className="footer-detail">
            {CONTACT_INFO.workingHours || "TODO: დაამატე სამუშაო საათები."}
          </p>
        </div>

        <div className="contact-links" aria-label="საკონტაქტო გზები">
          {CONTACT_INFO.phone ? (
            <a className="phone" href={`tel:${CONTACT_INFO.phone}`}>
              555 05 05 29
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

        <div className="footer-menu">
          <h3>გვერდი</h3>
          <nav className="footer-nav" aria-label="დამატებითი სექციები">
            <a href="#how-it-works">როგორ მუშაობს ჩაწერა</a>
            <a href="#about">სალონის შესახებ</a>
            <a href="#gallery">ფოტოები</a>
            <a href="#faq">ხშირი კითხვები</a>
            <a href="#prices">ფასები</a>
          </nav>
        </div>
      </div>

      <div className="container footer-base" id="privacy-policy">
        <p>© {copyrightYear} ჯიჯი ესთეტიკი</p>
        <a href="#privacy-policy">კონფიდენციალურობის პოლიტიკა</a>
      </div>
    </footer>
  );
}
