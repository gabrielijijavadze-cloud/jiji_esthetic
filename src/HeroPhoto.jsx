import { HERO_PHOTO } from "./images.js";

export default function HeroPhoto() {
  const hasImage = Boolean(HERO_PHOTO.src);

  return (
    <figure className="hero-media">
      {hasImage ? (
        <img
          src={HERO_PHOTO.src}
          srcSet={HERO_PHOTO.srcSet || undefined}
          sizes={HERO_PHOTO.sizes}
          width={HERO_PHOTO.width}
          height={HERO_PHOTO.height}
          alt={HERO_PHOTO.alt}
          decoding="async"
          fetchPriority="high"
        />
      ) : (
        <div className="photo-placeholder hero-placeholder">
          <span className="placeholder-title">{HERO_PHOTO.placeholderTitle}</span>
          <span className="placeholder-meta">{HERO_PHOTO.placeholderMeta}</span>
        </div>
      )}
    </figure>
  );
}
