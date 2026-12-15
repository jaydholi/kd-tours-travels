export const PHONE_MAIN = '+91 76218 13464';
export const PHONE_ALT = '+91 99245 09219';
export const TEL_MAIN = 'tel:+917621813464';
export const TEL_ALT = 'tel:+919924509219';

export const wa = (message: string) => `https://wa.me/917621813464?text=${encodeURIComponent(message)}`;
export const enquire = (subject: string) =>
  wa(`Hello KD Tours & Travels, I would like to enquire about ${subject}. Please share details.`);
export const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Tour Package', href: '#packages' },
  { label: 'Tourism', href: '#destinations' },
  { label: 'Contact Us', href: '#contact' },
];

export type VehicleKind = 'sedan' | 'suv' | 'traveller' | 'urbania' | 'bus' | 'taxi' | 'tent' | 'desert' | 'group';

export const services: { title: string; art: VehicleKind; text: string }[] = [
  { title: 'Car Rental', art: 'sedan', text: 'Comfortable rides for local sightseeing, transfers and outstation travel.' },
  { title: 'Self Drive Car', art: 'suv', text: 'Take the wheel and explore Kutch and Gujarat at your own pace.' },
  { title: 'Tempo Traveller', art: 'traveller', text: 'Shared road travel for family holidays, friends and excursions.' },
  { title: 'Force Urbania', art: 'urbania', text: 'A premium group travel option for comfortable road journeys.' },
  { title: 'Mini Bus', art: 'bus', text: 'Transport for larger groups attending events or going on tour.' },
  { title: 'One Way Taxi', art: 'taxi', text: 'A point-to-point ride for the route and destination you choose.' },
  { title: 'Kutch Tour Package', art: 'desert', text: 'Plan a trip around the landscapes, heritage and living culture of Kutch.' },
  { title: 'Rann Utsav Booking', art: 'tent', text: 'Travel and booking assistance for your White Rann experience.' },
  { title: 'Group Booking', art: 'group', text: 'Coordinated travel for families, friends and organised groups.' },
];

const commons = (file: string, width = 1200) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
export const photo = (file: string, width?: number) => ({
  src: commons(file, width),
  credit: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`,
});

