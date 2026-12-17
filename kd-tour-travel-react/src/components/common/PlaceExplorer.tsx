import { useState } from 'react';
import { Box, Map as MapIcon, Navigation } from 'lucide-react';
import { newTab } from '../../data/site';

/** Satellite map loaded on demand, plus Google Earth 3D and directions links. */
export default function PlaceExplorer({ title, query }: { title: string; query: string }) {
  const [on, setOn] = useState(false);
  const q = encodeURIComponent(query);
  return (
    <div className="explorer">
      <div className="explorer-view">
        {on ? (
          <iframe title={`Satellite map of ${title}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen
            src={`https://www.google.com/maps?q=${q}&t=k&z=12&output=embed`} />
        ) : (
          <button type="button" className="explorer-load" onClick={() => setOn(true)}>
            <MapIcon size={28} aria-hidden="true" />
            <strong>Explore {title} from above</strong>
            <span>Load the interactive satellite map</span>
          </button>
        )}
      </div>
      <div className="explorer-links">
        <a className="btn btn-ink" href={`https://earth.google.com/web/search/${q}`} {...newTab}><Box size={16} aria-hidden="true" /> 3D in Google Earth</a>
        <a className="btn" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} {...newTab}><Navigation size={16} aria-hidden="true" /> Directions</a>
      </div>
    </div>
  );
}
