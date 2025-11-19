import { useEffect, useMemo, useState } from "react";

export default function ImageCarousel({ interval = 3000 }) {
  // Automatically build /image1.jpg â€¦ /image10.jpg
  const images = useMemo(
    () => Array.from({ length: 3 }, (_, i) => `/image${i + 1}.png`),
    []
  );

  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIdx((i) => (i + 1) % images.length);
    }, interval);
    return () => clearInterval(id);
  }, [images.length, interval]);

  return (
    <div className="carousel" aria-label="Campaign previews">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`WhatsApp campaign preview ${i + 1}`}
          className={`carousel__img ${i === idx ? "is-active" : ""}`}
          loading="lazy"
        />
      ))}
      <div className="carousel__dots">
        {images.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            className={`dot ${i === idx ? "is-active" : ""}`}
            onClick={() => setIdx(i)}
          />
        ))}
      </div>
    </div>
  );
}

