import { useState } from 'react';
import { HiPhotograph } from 'react-icons/hi';

/**
 * Poster/backdrop image that:
 * - Uses no-referrer so TMDB/Amazon don't block the request
 * - Shows a fallback placeholder if the image fails to load
 */
export default function PosterImage({ src, alt, className = '', fallbackIcon = true }) {
  const [error, setError] = useState(false);

  if (!src || error) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-800 text-gray-600 ${className}`}
        aria-hidden
      >
        {fallbackIcon && <HiPhotograph className="h-10 w-10 md:h-12 md:w-12" />}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setError(true)}
    />
  );
}
