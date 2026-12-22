import { useState } from 'react';

/**
 * Lazy-loaded responsive image with skeleton placeholder to avoid layout shifts (CLS).
 */
export function OptimizedImage({
  src,
  alt,
  width,
  height,
  className = '',
  containerClassName = '',
  eager = false,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-brand-cream-dark/60 ${containerClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer absolute inset-0 bg-brand-cream-dark"
        />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}
