import { GALLERY_PHOTOS } from "./images.js";
import { useReveal } from "./useReveal.js";

export default function GallerySection() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="gallery"
      ref={ref}
      className={`gallery-section reveal${visible ? "" : " reveal-hidden"}`}
      aria-labelledby="gallery-title"
    >
      <div className="container">
        <div className="procedure-intro">
          <div>
            <h2 id="gallery-title">ჩაქვი</h2>
            <p className="gallery-note">
              სამსხივიანი ლაზერული ეპილაციის აპარატი.
            </p>
          </div>
          <ul className="procedure-facts" aria-label="სერვისის უპირატესობები">
            <li>გერმანული ტექნოლოგია</li>
            <li>საუკეთესო გარემო</li>
            <li>საუკეთესო შედეგი</li>
          </ul>
        </div>
        <p className="procedure-result">შედეგი თავად გამოსცადე.</p>

        <div className="gallery-layout">
          {GALLERY_PHOTOS.map((photo) => (
            <figure
              className={`gallery-item gallery-${photo.span}`}
              key={photo.id}
            >
              {photo.src ? (
                <img
                  src={photo.src}
                  srcSet={photo.srcSet || undefined}
                  sizes={photo.sizes}
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div
                  className="photo-placeholder gallery-placeholder"
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                >
                  <span className="placeholder-title">{photo.placeholderTitle}</span>
                  <span className="placeholder-meta">TODO: რეალური ფოტო</span>
                </div>
              )}
              {photo.caption && photo.src && (
                <figcaption>{photo.caption}</figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
