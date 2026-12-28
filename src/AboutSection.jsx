import { ABOUT_PHOTO } from "./images.js";
import { useReveal } from "./useReveal.js";

export default function AboutSection() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`about-section reveal${visible ? "" : " reveal-hidden"}`}
      aria-labelledby="about-title"
    >
      <div className="container about-layout">
        <div className="about-copy">
          <h2 id="about-title">სალონის შესახებ</h2>
          <p>
            ჯიჯი ესთეტიკი მუშაობს ჩაქვში და გთავაზობთ ლაზერული ეპილაციის
            პროცედურებს თანამედროვე და ჰიგიენურ გარემოში. კაბინეტი შექმნილია
            კომფორტული და უსაფრთხო პროცედურისთვის.
          </p>
        </div>

        <figure className="about-photo">
          {ABOUT_PHOTO.src ? (
            <img
              src={ABOUT_PHOTO.src}
              srcSet={ABOUT_PHOTO.srcSet || undefined}
              sizes={ABOUT_PHOTO.sizes}
              width={ABOUT_PHOTO.width}
              height={ABOUT_PHOTO.height}
              alt={ABOUT_PHOTO.alt}
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div
              className="photo-placeholder"
              style={{ aspectRatio: `${ABOUT_PHOTO.width} / ${ABOUT_PHOTO.height}` }}
            >
              <span className="placeholder-title">{ABOUT_PHOTO.placeholderTitle}</span>
              <span className="placeholder-meta">
                TODO: დაამატე რეალური ფოტო და აღწერა.
              </span>
            </div>
          )}
        </figure>
      </div>
    </section>
  );
}
