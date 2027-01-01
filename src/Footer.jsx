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
            {CONTACT_INFO.address || "მისამართი დასაზუსტებელია."}
          </p>
          <p className="footer-detail">
            {CONTACT_INFO.workingHours || "სამუშაო საათები დაზუსტდება."}
          </p>
        </div>

        <div className="contact-links" aria-label="საკონტაქტო გზები">
          {CONTACT_INFO.phone ? (
            <a className="phone" href={`tel:${CONTACT_INFO.phone}`}>
              555 05 05 29
            </a>
          ) : (
            <p>ტელეფონის ნომერი ჯერ მითითებული არ არის.</p>
          )}
          {whatsappNumber ? (
            <a href={`https://wa.me/${whatsappNumber}`}>WhatsApp</a>
          ) : (
            <p>WhatsApp-ის ნომერი ჯერ მითითებული არ არის.</p>
          )}
          {CONTACT_INFO.mapUrl ? (
            <a href={CONTACT_INFO.mapUrl}>რუკაზე ნახვა</a>
          ) : (
            <p>რუკის ბმული ჯერ მითითებული არ არის.</p>
          )}
        </div>

        <div className="footer-menu">
          <h3>გვერდი</h3>
          <nav className="footer-nav" aria-label="დამატებითი სექციები">
            <a href="#how-it-works">როგორ მუშაობს ჩაწერა</a>
            <a href="#about">სალონის შესახებ</a>
            <a href="#gallery">შედეგები</a>
            <a href="#faq">ხშირი კითხვები</a>
            <a href="#prices">ფასები</a>
          </nav>
        </div>
      </div>

      <section
        id="privacy-policy"
        className="container privacy-policy"
        aria-labelledby="privacy-title"
      >
        <h2 id="privacy-title">პერსონალური მონაცემების დამუშავება</h2>
        <p>
          ჩაწერის ფორმით იგზავნება სახელი, ტელეფონის ნომერი, არჩეული
          პროცედურა, სასურველი თარიღი და დრო.
        </p>
        <p>
          ეს მონაცემები გამოიყენება ჩაწერის მოთხოვნის დასამუშავებლად და
          ვიზიტის დასადასტურებლად. ფორმის ინფორმაცია Supabase-ის მონაცემთა
          ბაზაში იგზავნება.
        </p>
        <p className="privacy-confirmation">
          დასადასტურებელია: მონაცემთა დამუშავებაზე პასუხისმგებელი პირის სახელი,
          მონაცემების შენახვის ვადა, სხვა პირებთან გაზიარების წესი, მონაცემებზე
          წვდომისა და წაშლის მოთხოვნის გზა და საკონტაქტო ინფორმაცია.
        </p>
      </section>

      <div className="container footer-base">
        <p>© {copyrightYear} ჯიჯი ესთეტიკი</p>
        <a href="#privacy-policy">კონფიდენციალურობის პოლიტიკა</a>
      </div>
    </footer>
  );
}
