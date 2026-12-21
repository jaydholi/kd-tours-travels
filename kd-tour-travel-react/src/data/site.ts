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


export const nepalDestinations = [
  { title: 'Pashupatinath Temple', ...photo('Pashupatinath Temple - Kathmandu, Nepal.jpg'), alt: 'Pashupatinath Temple beside the Bagmati River in Kathmandu', text: 'Nepal’s revered Shiva temple and an essential spiritual stop in Kathmandu.' },
  { title: 'Boudhanath Stupa', ...photo('Boudhanath Temple Kathmandu.jpg'), alt: 'Boudhanath Buddhist stupa in Kathmandu, Nepal', text: 'A landmark Buddhist stupa surrounded by prayer wheels, monasteries and local life.' },
  { title: 'Pokhara & Phewa Lake', ...photo('Phewa Lake in Pokhara, Nepal.jpg'), alt: 'Phewa Lake with mountain reflections in Pokhara, Nepal', text: 'A relaxed lakeside city with boating, mountain views and beautiful scenery.' },
  { title: 'Lumbini', ...photo('MayaDevi Temple, Lumbini.jpg'), alt: 'Maya Devi Temple in the sacred garden at Lumbini, Nepal', text: 'A peaceful Buddhist pilgrimage site traditionally recognised as the Buddha’s birthplace.' },
  { title: 'Chitwan National Park', ...photo('Chitwan National Park.jpg'), alt: 'Landscape of Chitwan National Park in Nepal', text: 'Explore Nepal’s lowland nature, forests and wildlife with authorised local guides.' },
  { title: 'Nagarkot', ...photo('Nagarkot Himalayas.jpg'), alt: 'Himalayan mountain range seen from Nagarkot, Nepal', text: 'A hilltop escape near Kathmandu known for sunrise and Himalayan panoramas on clear days.' },
];

export const chhapaiyaDestinations = [
  { title: 'Shree Swaminarayan Mandir', ...photo('Swaminarayan Ghanshyam Chappaiya.jpg'), alt: 'Swaminarayan pilgrimage site in Chhapaiya, Uttar Pradesh', text: 'The sacred temple at the birthplace of Bhagwan Swaminarayan in Chhapaiya.' },
  { title: 'Ghanshyam Bhavan', ...photo('Swaminarayan Ghanshyam Chappaiya.jpg'), alt: 'Sacred birthplace associated with Ghanshyam Maharaj in Chhapaiya', text: 'Visit the revered birthplace memorial and learn about the early life of Ghanshyam Maharaj.' },
  { title: 'Narayan Sarovar', src: 'https://www.chhapaiya.com/_next/image?q=75&url=%2Fuploads%2Fe878ce0c-b7f8-4ce4-b95a-e9369e08041a-chhapiya.jpg&w=1200', credit: 'https://www.chhapaiya.com/narayan-sarovar', alt: 'Narayan Sarovar sacred pond at Chhapaiya', text: 'A sacred pond beside the temple associated with the childhood pastimes of Ghanshyam Maharaj.' },
  { title: 'Meen Sarovar', src: 'https://www.chhapaiya.com/_next/image?q=75&url=%2Fuploads%2Fc1d797a7-3ac5-4695-b3be-fa640984de56-chhapiya.png&w=1200', credit: 'https://www.chhapaiya.com/meen-sarovar-the-sacred-lake-of-fish', alt: 'Meen Sarovar in Chhapaiya, Uttar Pradesh', text: 'A local pilgrimage stop connected with stories from Bhagwan Swaminarayan’s childhood.' },
  { title: 'Hanuman Garhi, Ayodhya', ...photo('Hanuman Garhi Temple, a major religious site in Ayodhya utter pradesh.jpg'), alt: 'Hanuman Garhi Temple in Ayodhya, Uttar Pradesh', text: 'A well-known Hanuman shrine and popular pilgrimage stop in nearby Ayodhya.' },
  { title: 'Saryu River & Ram Ki Paidi', ...photo('Saryu River Bank, Ayodhya, Faizabad, (U.P.), India..JPG'), alt: 'Saryu riverfront and ghats in Ayodhya', text: 'Spend time along Ayodhya’s sacred riverfront and visit its historic bathing ghats.' },
];


export const chardhamDestinations = [
  { title: 'Yamunotri Temple', ...photo('Yamunotri Temple Uttarakhand.jpg'), alt: 'Yamunotri Temple in the Garhwal Himalayas', text: 'The source shrine of the Yamuna, set among the high Himalayan mountains.' },
  { title: 'Gangotri Temple', ...photo('Gangotri Temple Uttarakhand.jpg'), alt: 'Gangotri Temple in Uttarakhand', text: 'A revered temple near the origin of the River Ganga.' },
  { title: 'Kedarnath Temple', ...photo('Kedarnath Temple Uttarakhand.jpg'), alt: 'Kedarnath Temple with Himalayan peaks behind it', text: 'One of the twelve Jyotirlingas, surrounded by dramatic Himalayan scenery.' },
  { title: 'Badrinath Temple', ...photo('Badrinath Temple Uttarakhand.jpg'), alt: 'Badrinath Temple in Uttarakhand', text: 'The sacred Vishnu temple on the banks of the Alaknanda River.' },
  { title: 'Mana Village', ...photo('Mana village Uttarakhand.jpg'), alt: 'Mana village near Badrinath in Uttarakhand', text: 'A Himalayan village near the Indo-Tibetan border, with traditional sites and mountain views.' },
  { title: 'Rishikesh', ...photo('Lakshman Jhula Rishikesh.jpg'), alt: 'Ganges river and suspension bridge in Rishikesh', text: 'A riverside spiritual town known for its ashrams, ghats and Ganga views.' },
  { title: 'Haridwar', ...photo('Har Ki Pauri Haridwar.jpg'), alt: 'Har Ki Pauri ghat on the Ganges in Haridwar', text: 'A major pilgrimage city known for its sacred Ganga ghats and evening aarti.' },
];

export const destinations = [
  { title: 'Great Rann of Kutch', src: '/RANN.jfif', credit: '', alt: 'Aerial view of the Great Rann of Kutch', text: 'A vast salt marsh that defines the northern edge of Kutch.' },
  { title: 'White Desert', src: '/WHITE-RANN.png', credit: '', alt: 'White Desert salt flats of Kutch', text: 'Open salt stretching to the horizon, loved for sunsets and moonlit views.' },
  { title: 'Bhuj', ...photo('Prag Mahal Palace Bhuj.jpg'), alt: 'Prag Mahal palace in Bhuj', text: 'The district headquarters, with palaces, old bazaars and Kutchi craft.' },
  { title: 'Mandvi', ...photo('Mandvi Beach.jpg'), alt: 'Mandvi beach on the coast of Kutch', text: 'A coastal town known for its beach and wooden shipbuilding.' },
  { title: 'Kala Dungar', src: '/KALA-DUNGR.png', credit: '', alt: 'View of the Rann of Kutch from Kala Dungar', text: 'The Black Hill, with wide views across the Rann.' },
  { title: 'Aina Mahal', ...photo('Aina Mahal 01.jpg'), alt: 'Aina Mahal in Bhuj', text: 'The palace of mirrors in Bhuj, known for its ornate interiors.' },
  { title: 'Vijay Vilas Palace', ...photo('Vijay Vilas Palace.jpg'), alt: 'Vijay Vilas Palace near Mandvi', text: 'A royal summer palace near Mandvi with domes and carved stonework.' },
];

/**
 * Central fleet photo map. Local KD fleet assets are served from public/ so the
 * Home and Fleet sections always use the same images and do not depend on Commons.
 */
type VehiclePhoto = { src: string; credit?: string };
export const vehiclePhotos: { fleet: Partial<Record<VehicleKind, VehiclePhoto>> } = {
  fleet: {
    sedan: { src: '/swift-kd.png' },
    ertiga: { src: '/ertiga-kd.png' },
    innova: { src: '/innova-kd.png' },
    // The SUV category uses the available KD Innova fleet photo.
    suv: { src: '/innova-kd.png' },
    urbania: { src: '/urbania-kd.png' },
    bus: { src: '/minibus-kd.png' },
    traveller: { src: '/tempo-traveller-kd.png' },
  },
};
