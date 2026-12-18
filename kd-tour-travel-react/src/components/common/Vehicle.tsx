import { useState } from 'react';
import { vehiclePhotos, newTab, type VehicleKind } from '../../data/site';
import VehicleArt from './VehicleArt';

/** Real photo when one is set and loads; otherwise the line artwork. */
export default function Vehicle({ kind, label }: { kind: VehicleKind; label: string }) {
  const item = vehiclePhotos.fleet[kind];
  const [failed, setFailed] = useState(false);
  if (!item || failed) return <VehicleArt kind={kind} label={label} />;
  return (
    <>
      <img className="vehicle-photo" src={item.src} alt={`${label}, representative photo`} loading="lazy" onError={() => setFailed(true)} />
      {/* {item.credit && <a className="credit stage-credit" href={item.credit} {...newTab}>Photo: Wikimedia Commons</a>} */}
    </>
  );
}
