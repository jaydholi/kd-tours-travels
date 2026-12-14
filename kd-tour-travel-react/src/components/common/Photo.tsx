import { useState } from 'react';

/** Lazy image that degrades to a quiet desert horizon instead of a broken icon. */
export default function Photo({ src, alt, eager }: { src: string; alt: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="photo photo-missing" role="img" aria-label={alt} />;
  return (
    <img className="photo" src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />
  );
}
