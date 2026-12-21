import { services, type VehicleKind } from './site';

export type ServicePageData = {
  slug: string; title: string; art: VehicleKind; bg: string; headline: string; intro: string;
  goodFor: string[]; share: string[]; note?: string;
  gallery?: { file: string; alt: string }[]; highlights?: { title: string; items: string[] }; places?: string[];
};

type Extra = Omit<ServicePageData, 'title' | 'art'>;

/** Copy stays general on purpose: no prices, capacities, timings or terms that KD has not confirmed. */
const extra: Record<string, Extra> = {
  'Car Rental': {
    slug: 'car-rental', bg: '/swift-kd.png', headline: 'Comfortable car rental in Bhuj and Kutch',
    intro: 'Hire a car for local sightseeing, airport or station transfers and outstation travel across Kutch and Gujarat.',
    goodFor: ['Sightseeing around Bhuj', 'Transfers', 'Outstation trips', 'Family travel'],
    share: ['Pickup point and destination', 'Travel date and time', 'Number of passengers', 'One-way or return'],
    gallery: [{ file: '/swift-kd.png', alt: 'KD Tours sedan for car rental' }, { file: '/innova-kd.png', alt: 'Innova for family and outstation travel' }, { file: '/WHITE-RANN.png', alt: 'White Rann destination for Kutch road trips' }],
    highlights: { title: 'Common car rental uses', items: ['Bhuj local sightseeing', 'Airport and railway station transfers', 'Bhuj to Mandvi and the coast', 'Bhuj to the White Rann and Kala Dungar', 'Outstation trips within Gujarat'] },
    places: ['bhuj', 'mandvi'],
  },
  'Self Drive Car': {
    slug: 'self-drive-car', bg: '/KALA-DUNGR.png', headline: 'Self drive car for exploring at your own pace',
    intro: 'Take the wheel and plan your own stops across Kutch and Gujarat, from viewpoints to villages.',
    goodFor: ['Independent travellers', 'Flexible itineraries', 'Small groups and families', 'Longer stays'],
    share: ['Pickup date and return date', 'Number of travellers', 'Preferred car type', 'Where you plan to go'],
    gallery: [{ file: '/innova-kd.png', alt: 'Innova for independent road travel' }, { file: '/KALA-DUNGR.png', alt: 'View across Kutch from Kala Dungar' }, { file: '/rann-kd.png', alt: 'Landscape of the Rann of Kutch' }],
    highlights: { title: 'Drives people plan', items: ['Bhuj to Mandvi along the coast', 'Bhuj towards Dhordo and the White Rann', 'Kala Dungar viewpoint', 'Stops at villages and craft markets'] },
    places: ['kala-dungar', 'mandvi'],
    note: 'Rental terms, required documents and any deposit are confirmed by KD Tours & Travels when you enquire.',
  },
  'Tempo Traveller': {
    slug: 'tempo-traveller', bg: '/tempo-traveller-kd.png', headline: 'Tempo Traveller for families and friends',
    intro: 'A shared road vehicle for holidays, excursions and group trips where everyone travels together.',
    goodFor: ['Family holidays', 'Friends and excursions', 'Kutch group tours', 'Pilgrimage and event travel'],
    share: ['Route and dates', 'Group size', 'Pickup location', 'Any luggage you will carry'],
    gallery: [{ file: '/tempo-traveller-kd.png', alt: 'Tempo Traveller for group journeys' }, { file: '/minibus-kd.png', alt: 'Mini bus fleet option' }, { file: '/WHITE-RANN.png', alt: 'White Rann destination' }],
    highlights: { title: 'Why groups choose it', items: ['Everyone travels in one vehicle', 'Room for luggage on longer trips', 'One driver and one plan for the group', 'Comfortable for family and friends tours'] },
    places: ['white-desert', 'bhuj'],
  },
  'Force Urbania': {
    slug: 'force-urbania', bg: '/urbania-kd.png', headline: 'Force Urbania for premium group travel',
    intro: 'A premium group vehicle for longer road journeys, functions and events when comfort matters.',
    goodFor: ['Premium group travel', 'Functions and events', 'Gujarat road journeys', 'Corporate groups'],
    share: ['Route and dates', 'Group size', 'Pickup location', 'Purpose of the trip'],
    gallery: [{ file: '/urbania-kd.png', alt: 'Force Urbania premium group vehicle' }, { file: '/tempo-traveller-kd.png', alt: 'Group travel vehicle option' }],
    highlights: { title: 'Typical uses', items: ['Premium group road journeys', 'Weddings and functions', 'Corporate and event groups', 'Long routes across Gujarat'] },
    places: ['bhuj', 'vijay-vilas-palace'],
  },
  'Mini Bus': {
    slug: 'mini-bus', bg: '/minibus-kd.png', headline: 'Mini bus for larger groups',
    intro: 'Move bigger groups together for events, weddings, school or office outings and group tours.',
    goodFor: ['Larger groups', 'Events and functions', 'Group tours', 'Day outings'],
    share: ['Group size', 'Route and dates', 'Pickup and drop points', 'Single day or multi-day'],
    gallery: [{ file: '/minibus-kd.png', alt: 'Mini bus for group transport' }, { file: '/tempo-traveller-kd.png', alt: 'Tempo Traveller for group trips' }, { file: '/WHITE-RANN.png', alt: 'Kutch group tour destination' }],
    highlights: { title: 'Typical uses', items: ['School and college outings', 'Office and community trips', 'Wedding guest transport', 'Group tours of Kutch'] },
    places: ['mandvi', 'bhuj'],
  },
  'One Way Taxi': {
    slug: 'one-way-taxi', bg: '/swift-kd.png', headline: 'One way taxi between the places you choose',
    intro: 'A point-to-point ride for the route and destination you pick, without planning a return journey.',
    goodFor: ['Airport and station drops', 'City to city travel', 'Kutch to elsewhere in Gujarat', 'Single-direction trips'],
    share: ['Pickup point', 'Drop point', 'Date and time', 'Number of passengers'],
    gallery: [{ file: '/swift-kd.png', alt: 'KD Tours sedan for one-way taxi journeys' }, { file: '/innova-kd.png', alt: 'Innova option for one-way group travel' }, { file: '/WHITE-RANN.png', alt: 'White Rann destination in Kutch' }],
    highlights: { title: 'Special one-way routes', items: ['Bhuj to Ahmedabad', 'Bhuj to Surat', 'Bhuj to Vadodara', 'Bhuj to Rajkot', 'Bhuj to Mumbai', 'Airport or station transfers in Bhuj'] },
    places: ['bhuj', 'great-rann-of-kutch'],
  },
  'Kutch Tour Package': {
    slug: 'kutch-tour-package', bg: '/WHITE-RANN.png', headline: 'Kutch tour packages planned around you',
    intro: 'Plan a trip around the landscapes, heritage and living culture of Kutch, with travel arranged by KD Tours & Travels.',
    goodFor: ['Families and couples', 'First-time visitors', 'Photography trips', 'Small and large groups'],
    share: ['Preferred dates', 'Number of days', 'Places you want to see', 'Group size'],
    gallery: [{ file: '/WHITE-RANN.png', alt: 'White Rann salt desert in Kutch' }, { file: '/KALA-DUNGR.png', alt: 'Panoramic view from Kala Dungar' }, { file: '/RANN.jfif', alt: 'Great Rann of Kutch' }, { file: '/rann-kd.png', alt: 'Rann of Kutch landscape' }],
    highlights: { title: 'Places a Kutch tour can include', items: ['Bhuj: Aina Mahal and Prag Mahal', 'Mandvi beach and Vijay Vilas Palace', 'Kala Dungar viewpoint', 'The White Rann at sunset', 'Craft villages, as time allows'] },
    places: ['bhuj', 'mandvi', 'kala-dungar', 'white-desert'],
  },
  'Rann Utsav Booking': {
    slug: 'rann-utsav-booking', bg: '/WHITE-RANN.png', headline: 'Rann Utsav booking and travel assistance',
    intro: 'Ask us about travel and booking help for your White Rann experience, including the journey there and back.',
    goodFor: ['Families and friends', 'Group visits', 'Sunset and salt-desert trips', 'Visitors from outside Kutch'],
    share: ['Dates you prefer', 'Number of guests', 'Where you are travelling from', 'Whether you need a vehicle'],
    gallery: [{ file: '/RANN.jfif', alt: 'Aerial view of the Great Rann of Kutch' }, { file: '/WHITE-RANN.png', alt: 'White Desert salt flats' }, { file: '/rann-kd.png', alt: 'Rann landscape in Kutch' }],
    highlights: { title: 'What to know before you go', items: ['The festival runs in a season, not all year', 'The Rann is far from Bhuj, so plan the day', 'Sunset is the busiest and most scenic time', 'Carry water, sun protection and light warm wear'] },
    places: ['great-rann-of-kutch', 'white-desert'],
    note: 'Festival dates and availability change each season, so they are confirmed with you at enquiry.',
  },
  'Chhapaiya Dham Yatra': {
    slug: 'chhapaiya-yatra', bg: '/CHAPPIYA.png', headline: 'Chhapaiya Dham Yatra travel for families and groups',
    intro: 'Pilgrimage travel arranged by KD Tours & Travels, so your group can focus on the yatra and not on the logistics.',
    goodFor: ['Families and elders', 'Satsang and community groups', 'Group pilgrimages', 'Travellers starting from Kutch or Gujarat'],
    share: ['Preferred dates', 'Group size', 'Starting point', 'Vehicle preference, if any'],
    gallery: [{ file: '/CHAPPIYA.png', alt: 'Chhapaiya Dham temple in Uttar Pradesh' }],
    highlights: { title: 'About Chhapaiya', items: ['A village in Gonda district, Uttar Pradesh', 'The birthplace of Bhagwan Swaminarayan', 'Holy sites include Shri Swaminarayan Mandir, Ghanshyam Bhavan and Narayan Sarovar', 'A long journey from Gujarat, so planning matters'] },
    places: ['chhapaiya'],
    note: 'Route, number of days and rates are confirmed with you when you enquire.',
  },
  'Nepal Yatra': {
    slug: 'nepal-yatra', bg: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pashupatinath%20Temple%20-%20Kathmandu%2C%20Nepal.jpg?width=1600', headline: 'Discover Nepal’s sacred sites, Himalayan views and beautiful tour destinations',
    intro: 'Plan a Nepal yatra or holiday for families and groups, with Kathmandu’s temples, Pokhara’s lakes and mountain scenery, peaceful Lumbini and Nepal’s natural highlights arranged into one comfortable journey.',
    goodFor: ['Family yatras and holidays', 'Group tours from Kutch and Gujarat', 'Temple visits and spiritual journeys', 'Himalayan sightseeing and nature trips'],
    share: ['Preferred travel dates and trip duration', 'Number of travellers', 'Starting point and preferred route', 'Places you wish to include'],
    gallery: [
      { file: 'https://commons.wikimedia.org/wiki/Special:FilePath/Pashupatinath%20Temple%20-%20Kathmandu%2C%20Nepal.jpg?width=1280', alt: 'Pashupatinath Temple, a major Shiva pilgrimage site in Kathmandu, Nepal' },
      { file: 'https://commons.wikimedia.org/wiki/Special:FilePath/Boudhanath_Stupa,_Kathmandu.jpg?width=1280', alt: 'Boudhanath Stupa, Kathmandu, Nepal' },
      { file: 'https://commons.wikimedia.org/wiki/Special:FilePath/Phewa_Lake,_Pokhara.jpg?width=1280', alt: 'Phewa Lake and mountain scenery in Pokhara, Nepal' },
      { file: 'https://commons.wikimedia.org/wiki/Special:FilePath/Maya_Devi_Temple,_Lumbini.jpg?width=1280', alt: 'Maya Devi Temple at the Buddha birthplace in Lumbini, Nepal' },
      { file: 'https://commons.wikimedia.org/wiki/Special:FilePath/Chitwan_National_Park,_Nepal.jpg?width=1280', alt: 'Green landscape of Chitwan National Park, Nepal' },
      { file: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nagarkot,_Nepal.jpg?width=1280', alt: 'Himalayan mountain views from Nagarkot, Nepal' },
    ],
    highlights: { title: 'Places to explore on a Nepal yatra', items: ['Kathmandu: Pashupatinath Temple, Boudhanath Stupa and heritage sights', 'Pokhara: Phewa Lake, lakeside views and Himalayan scenery', 'Lumbini: Maya Devi Temple and the sacred garden', 'Chitwan: national park, nature and wildlife experiences', 'Nagarkot: peaceful hill views and Himalayan sunrise', 'Optional extensions based on your dates, route and interests'] },
    places: ['pashupatinath-nepal', 'boudhanath-nepal', 'pokhara-nepal', 'lumbini-nepal', 'chitwan-nepal', 'nagarkot-nepal'],
    note: 'Nepal entry-document requirements, border arrangements, site access and seasonal travel conditions are confirmed before departure. The itinerary is tailored to your dates and group.',
  },
  'Chardham Yatra': {
    slug: 'chardham-yatra', bg: '/BADRINATH.png', headline: 'Chardham Yatra travel with a team that plans ahead',
    intro: 'Travel arranged for the Chardham pilgrimage, which covers Yamunotri, Gangotri, Kedarnath and Badrinath.',
    goodFor: ['Families and senior travellers', 'Group pilgrimages', 'Multi-day yatra journeys', 'Travellers from Kutch and Gujarat'],
    share: ['Preferred dates', 'Group size', 'Starting point', 'Any needs for elders or children'],
    gallery: [{ file: '/YAMNOTRI.png', alt: 'Yamunotri temple' }, { file: '/gangotri-kd.png', alt: 'Gangotri temple' }, { file: '/KEDARNATH.png', alt: 'Kedarnath temple' }, { file: '/BADRINATH.png', alt: 'Badrinath temple' }],
    highlights: { title: 'The four dhams', items: ['Yamunotri: source region of the Yamuna', 'Gangotri: on the Bhagirathi river', 'Kedarnath: Himalayan Shiva temple', 'Badrinath: temple town on the Alaknanda'] },
    places: ['yamunotri', 'gangotri', 'kedarnath', 'badrinath'],
    note: 'Route, days and rates are confirmed with you when you enquire. The photo is representative.',
  },
  'Group Booking': {
    slug: 'group-booking', bg: '/tempo-traveller-kd.png', headline: 'Group booking for coordinated travel',
    intro: 'Coordinated travel for families, friends and organised groups, with the right vehicle for your numbers.',
    goodFor: ['Family gatherings', 'Friends and clubs', 'Organised tours', 'Events'],
    share: ['Group size', 'Route and dates', 'Pickup locations', 'Vehicle preference, if any'],
    gallery: [{ file: '/tempo-traveller-kd.png', alt: 'Tempo Traveller for group travel' }, { file: '/minibus-kd.png', alt: 'Mini bus for larger groups' }, { file: '/WHITE-RANN.png', alt: 'Kutch group travel destination' }],
    highlights: { title: 'We plan around your group', items: ['The right vehicle for your numbers', 'Several pickup points, if needed', 'One plan for the whole trip', 'Family, friends, community and event groups'] },
  },
};

export const servicePages: ServicePageData[] = services.map((s) => ({ title: s.title, art: s.art, ...extra[s.title] }));
export const servicePath = (title: string) => `/services/${extra[title].slug}`;
export const bySlug = (slug?: string) => servicePages.find((p) => p.slug === slug);

export const packageDetails: ServicePageData[] = [
  {
    slug: 'gujarat-tour-package', title: 'Gujarat Tour Package', art: 'group', bg: '/CHAPPIYA.png', headline: 'Gujarat tours planned around your dates',
    intro: 'Temples, coast and cities across Gujarat, with the travel arranged by KD Tours & Travels for families, couples and groups.',
    goodFor: ['Families and couples', 'Pilgrimage and heritage trips', 'Group tours', 'Multi-day road journeys'],
    share: ['Places you want to visit', 'Number of days', 'Group size', 'Starting point and dates'],
    note: 'Itineraries and rates are shared with you at enquiry, not fixed on this page.',
  },
  {
    slug: 'kutch-tour-package', title: 'Kutch Tour Package', art: 'desert', bg: '/WHITE-RANN.png', headline: 'Kutch tours around Bhuj, Mandvi and the Rann',
    intro: 'Bhuj palaces, Mandvi, Kala Dungar and the salt desert in a route that suits your time and group.',
    goodFor: ['First-time visitors', 'Photography trips', 'Families and friends', 'Short and longer stays'],
    share: ['Preferred dates', 'Number of days', 'Group size', 'Places on your list'],
    note: 'Itineraries and rates are shared with you at enquiry, not fixed on this page.',
  },
  {
    slug: 'kutch-rann-utsav-package', title: 'Kutch Rann Utsav Package', art: 'tent', bg: '/RANN.jfif', headline: 'Experience the White Desert of Kutch during Rann Utsav 2026–27',
    intro: 'Discover the White Rann with cultural performances, Kutchi cuisine, tent accommodation, sunset experiences and a memorable stay at Dhordo.',
    goodFor: ['Families and friends', 'Couples and groups', 'White Desert and full-moon experiences', 'Visitors from outside Kutch'],
    share: ['Dates you prefer', 'Number of guests', 'Where you travel from', 'Vehicle needed or not'],
    note: 'Festival dates and availability change each season and are confirmed at enquiry.',
  },
];
export const packagePath = (slug: string) => `/tour-packages/${slug}`;
const pkgSlug: Record<string, string> = { 'Gujarat Tour Package': 'gujarat-tour-package', 'Kutch Tour Package': 'kutch-tour-package', 'Kutch Rann Utsav Package': 'kutch-rann-utsav-package' };
export const packageSlugFor = (title: string) => pkgSlug[title];

export const packagePages = [
  { title: 'Gujarat Tour Package', file: 'Somnath temple Gujarat India.jpg', alt: 'Somnath Temple in Gujarat', text: 'Temples, coast and cities across Gujarat, planned around the dates and the people travelling.' },
  { title: 'Kutch Tour Package', file: '/WHITE-RANN.png', alt: 'White Rann salt desert in Kutch', text: 'Bhuj palaces, Mandvi, Kala Dungar and the salt desert, in a route that suits your time.' },
  { title: 'Kutch Rann Utsav Package', file: '/RANN.jfif', alt: 'Rann Utsav and the White Rann of Kutch', text: 'The White Rann festival season with the journey there and back arranged for you.' },
];

/** Plain-language notes on each place. Kept general: no opening hours, fees or distances. */
export const placeFacts: Record<string, string[]> = {
  'Great Rann of Kutch': ['A very large seasonal salt marsh in Kutch', 'Looks like white salt flats in the dry season', 'Best seen around sunrise and sunset', 'Rann Utsav is held here in the festival season'],
  'White Desert': ['Open salt stretching to the horizon', 'Popular for sunset and moonlit viewing', 'Wide open, so carry water and sun protection', 'Conditions change with the season'],
  Bhuj: ['The main city and district headquarters of Kutch', 'Home to the Aina Mahal and Prag Mahal palaces', 'A good base for planning trips across Kutch', 'Local markets with traditional crafts'],
  Mandvi: ['A coastal town on the Gulf of Kutch side', 'Known for its beach and Vijay Vilas Palace', 'Wooden shipbuilding is part of its history', 'A relaxed stop between Bhuj and the coast'],
  'Kala Dungar': ['Known as the Black Hill', 'One of the highest points in Kutch', 'Wide view over the Great Rann', 'Usually visited together with the White Rann'],
  'Aina Mahal': ['The palace of mirrors in Bhuj', 'Ornate interiors and old Kutch craftsmanship', 'Best visited on a Bhuj city day', 'Photography rules are set at the site'],
  'Vijay Vilas Palace': ['A royal summer palace near Mandvi', 'Set close to the sea', 'Often combined with a Mandvi beach visit', 'Seen from outside and inside, as the site allows'],
};
