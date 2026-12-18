const forceUrbania = '/force-urbania.png';
const miniBus = '/mini-bus.png';

export const PHONE_MAIN = '+91 76218 13464';
export const PHONE_ALT = '+91 99245 09219';
export const TEL_MAIN = 'tel:+917621813464';
export const TEL_ALT = 'tel:+919924509219';

export const wa = (message: string) => `https://wa.me/917621813464?text=${encodeURIComponent(message)}`;
export const enquire = (subject: string) =>
  wa(`Hello KD Tours & Travels, I would like to enquire about ${subject}. Please share details.`);
export const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Tour Package', href: '/tour-packages' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Fleet', href: '/fleet' },
 // { label: 'Rann Utsav', href: '/rann-utsav' },
  { label: 'Contact', href: '/contact' },
];

export type VehicleKind = 'sedan' | 'suv' | 'ertiga' | 'innova' | 'traveller' | 'urbania' | 'bus' | 'taxi' | 'tent' | 'desert' | 'group';

export const services: { title: string; art: VehicleKind; text: string }[] = [
  { title: 'Car Rental', art: 'sedan', text: 'Comfortable rides for local sightseeing, transfers and outstation travel.' },
  { title: 'Self Drive Car', art: 'suv', text: 'Take the wheel and explore Kutch and Gujarat at your own pace.' },
  { title: 'Tempo Traveller', art: 'traveller', text: 'Shared road travel for family holidays, friends and excursions.' },
  { title: 'Force Urbania', art: 'urbania', text: 'A premium group travel option for comfortable road journeys.' },
  { title: 'Mini Bus', art: 'bus', text: 'Transport for larger groups attending events or going on tour.' },
  { title: 'One Way Taxi', art: 'taxi', text: 'A point-to-point ride for the route and destination you choose.' },
  { title: 'Kutch Tour Package', art: 'desert', text: 'Explore the White Rann, Bhuj heritage, Mandvi coast and the living culture of Kutch.' },
  { title: 'Rann Utsav Booking', art: 'tent', text: 'Get help planning your White Rann festival visit, including travel to Dhordo.' },
  { title: 'Chhapaiya Dham Yatra', art: 'group', text: 'Pilgrimage travel arranged for families and groups.' },
  { title: 'Nepal Yatra', art: 'group', text: 'Yatra and tour travel to Nepal for families and groups.' },
  { title: 'Chardham Yatra', art: 'group', text: 'Travel arranged for the Chardham pilgrimage.' },
  { title: 'Group Booking', art: 'group', text: 'Coordinated travel for families, friends and organised groups.' },
];

const commons = (file: string, width = 1200) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;
export const photo = (file: string, width?: number) => ({
  src: commons(file, width),
  credit: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, '_'))}`,
});


export const destinations = [
  { title: 'Great Rann of Kutch', ...photo('Rann of Kutch - White Desert.jpg'), alt: 'The salt flats of the Great Rann of Kutch', text: 'A vast salt marsh that defines the northern edge of Kutch.' },
  { title: 'White Desert', ...photo('White Rann Longview.jpg'), alt: 'Long view across the White Rann of Kutch', text: 'Open salt stretching to the horizon, loved for sunsets and moonlit views.' },
  { title: 'Bhuj', ...photo('Prag Mahal Palace Bhuj.jpg'), alt: 'Prag Mahal palace in Bhuj', text: 'The district headquarters, with palaces, old bazaars and Kutchi craft.' },
  { title: 'Mandvi', ...photo('Mandvi Beach.jpg'), alt: 'Mandvi beach on the coast of Kutch', text: 'A coastal town known for its beach and wooden shipbuilding.' },
  { title: 'Kala Dungar', ...photo('Rann of Kutch from Kala Dungar.jpg'), alt: 'View of the Rann of Kutch from Kala Dungar', text: 'The Black Hill, with wide views across the Rann.' },
  { title: 'Aina Mahal', ...photo('Aina Mahal 01.jpg'), alt: 'Aina Mahal in Bhuj', text: 'The palace of mirrors in Bhuj, known for its ornate interiors.' },
  { title: 'Vijay Vilas Palace', ...photo('Vijay Vilas Palace.jpg'), alt: 'Vijay Vilas Palace near Mandvi', text: 'A royal summer palace near Mandvi with domes and carved stonework.' },
];

/**
 * Representative Wikimedia Commons vehicle photos. To use KD's own, put the file in
 * public/photos/ and set { src: '/photos/innova.jpg' }.
 */
type VehiclePhoto = { src: string; credit?: string };
export const vehiclePhotos: { fleet: Partial<Record<VehicleKind, VehiclePhoto>> } = {
  fleet: {
    sedan: { src: '/swift-kd.jpg' },
    suv: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Toyota_Innova_Crysta.jpg/1280px-Toyota_Innova_Crysta.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Toyota_Innova_Crysta.jpg' },
    ertiga: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Suzuki_Ertiga.jpg/1280px-Suzuki_Ertiga.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Suzuki_Ertiga.jpg' },
    innova: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Toyota_Innova_Crysta.jpg/1280px-Toyota_Innova_Crysta.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Toyota_Innova_Crysta.jpg' },
    traveller: { src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Force_Traveller_Luxury.jpg/1280px-Force_Traveller_Luxury.jpg', credit: 'https://commons.wikimedia.org/wiki/File:Force_Traveller_Luxury.jpg' },
    urbania: { src: forceUrbania },
    bus: { src: miniBus },
  },
};
