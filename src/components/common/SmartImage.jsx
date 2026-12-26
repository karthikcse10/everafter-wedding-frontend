import { useState } from 'react';

/** Image with graceful gradient fallback if the remote photo fails to load. */
export default function SmartImage({ src, alt, className = '', style = {} }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={className}
        style={{
          background: 'linear-gradient(135deg, #e8d3a5, #8aa58f)',
          display: 'grid',
          placeItems: 'center',
          fontSize: '2.2rem',
          minHeight: 160,
          ...style,
        }}
      >
        💐
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      style={{ objectFit: 'cover', width: '100%', height: '100%', ...style }}
      onError={() => setFailed(true)}
    />
  );
}
