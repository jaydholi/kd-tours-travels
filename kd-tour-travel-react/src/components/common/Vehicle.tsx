import { ownPhotos, type VehicleKind } from '../../data/site';
import VehicleArt from './VehicleArt';

export default function Vehicle({ kind, label }: { kind: VehicleKind; label: string }) {
  const src = ownPhotos.vehicles[kind];
  return src ? <img className="vehicle-photo" src={src} alt={label} loading="lazy" /> : <VehicleArt kind={kind} label={label} />;
}
