import { destinations, photo } from './site';

export type Place = {
  id: string; title: string; group: 'kutch' | 'yatra'; region: string; text: string;
  points: string[]; reach: [string, string][]; query: string;
  img?: { src: string; credit: string; alt: string };
};

const kutchImg = (t: string) => { const d = destinations.find((x) => x.title === t)!; return { src: d.src, credit: d.credit, alt: d.alt }; };
const img = (file: string, alt: string) => file.startsWith('/') ? { src: file, credit: '', alt } : ({ ...photo(file, 1400), alt });

/**
 * Distances are approximate road distances and change with routes and conditions.
 * Entry rules, permits, fees and seasons are confirmed with you at enquiry.
 */
export const places: Place[] = [
  {
    id: 'great-rann-of-kutch', title: 'Great Rann of Kutch', group: 'kutch', region: 'Kutch, Gujarat', query: 'Great Rann of Kutch, Gujarat',
    text: 'A vast seasonal salt marsh that turns into white salt flats in the dry season. The Rann Utsav festival is held in this region.',
    points: ['Very large, flat and open landscape', 'Best around sunrise and sunset', 'Rann Utsav is held here in the festival season', 'Carry water and sun protection'],
    reach: [['From Bhuj', 'Around 80 to 90 km by road via Dhordo, roughly 1.5 to 2 hours. Approximate.'], ['Permits', 'Entry permits or tickets may apply near Dhordo. We guide you on the current process.'], ['With us', 'We arrange the vehicle and the pickup from Bhuj or your hotel.']],
    img: kutchImg('Great Rann of Kutch'),
  },
  {
    id: 'white-desert', title: 'White Desert', group: 'kutch', region: 'Near Dhordo, Kutch', query: 'White Rann, Dhordo, Kutch, Gujarat',
    text: 'Open white salt stretching to the horizon. A popular place for sunset and moonlit viewing.',
    points: ['Sunset and moonlit viewing', 'Wide open with little shade', 'Conditions change with the season', 'Often combined with Kala Dungar'],
    reach: [['From Bhuj', 'Around 80 to 90 km by road, usually reached through Dhordo. Approximate.'], ['Best plan', 'Leave Bhuj in the afternoon to reach for sunset, then return.'], ['With us', 'Car, Tempo Traveller or mini bus with a driver who knows the route.']],
    img: kutchImg('White Desert'),
  },
  {
    id: 'bhuj', title: 'Bhuj', group: 'kutch', region: 'Bhuj, Kutch', query: 'Bhuj, Gujarat',
    text: 'The main city and district headquarters of Kutch, and the usual starting point for trips across the region.',
    points: ['Home to Aina Mahal and Prag Mahal', 'Markets with Kutch crafts', 'Airport and railway station', 'Base for Rann and coast trips'],
    reach: [['By air', 'Bhuj has an airport with domestic flights.'], ['By train', 'Bhuj railway station connects to other cities in Gujarat and beyond.'], ['By road', 'Well connected by road within Gujarat. We arrange pickup and drop.']],
    img: kutchImg('Bhuj'),
  },
  {
    id: 'mandvi', title: 'Mandvi', group: 'kutch', region: 'Mandvi, Kutch', query: 'Mandvi Beach, Kutch, Gujarat',
    text: 'A coastal town known for its beach, wooden shipbuilding history and Vijay Vilas Palace.',
    points: ['Beach and sea breeze', 'Wooden shipbuilding heritage', 'Vijay Vilas Palace nearby', 'A relaxed stop from Bhuj'],
    reach: [['From Bhuj', 'Around 60 km by road, roughly 1 to 1.5 hours. Approximate.'], ['Best plan', 'A day trip from Bhuj, or a stop on a longer Kutch tour.'], ['With us', 'One way taxi or a return car, as you prefer.']],
    img: kutchImg('Mandvi'),
  },
  {
    id: 'kala-dungar', title: 'Kala Dungar', group: 'kutch', region: 'North Kutch', query: 'Kala Dungar, Kutch, Gujarat',
    text: 'The Black Hill, one of the highest points in Kutch, with a wide view over the Great Rann.',
    points: ['Panoramic view over the Rann', 'Good for photography', 'Usually visited with the White Rann', 'Road trip through open country'],
    reach: [['From Bhuj', 'Around 90 to 100 km by road, roughly 2 hours. Approximate.'], ['Best plan', 'Combine with the White Rann in one day.'], ['With us', 'A vehicle and driver for the full day.']],
    img: kutchImg('Kala Dungar'),
  },
  {
    id: 'aina-mahal', title: 'Aina Mahal', group: 'kutch', region: 'Bhuj, Kutch', query: 'Aina Mahal, Bhuj, Gujarat',
    text: 'The palace of mirrors in Bhuj, known for its ornate interiors and old Kutch craftsmanship.',
    points: ['Mirror-work interiors', 'In the old town of Bhuj', 'Close to Prag Mahal', 'Fits a Bhuj city day'],
    reach: [['In Bhuj', 'In the old part of the city. We can drop you at the nearest road access.'], ['Visiting', 'Opening days and ticket rules are set by the site.'], ['With us', 'Local sightseeing by car in Bhuj.']],
    img: kutchImg('Aina Mahal'),
  },
  {
    id: 'vijay-vilas-palace', title: 'Vijay Vilas Palace', group: 'kutch', region: 'Near Mandvi, Kutch', query: 'Vijay Vilas Palace, Mandvi, Kutch',
    text: 'A royal summer palace near Mandvi, set close to the sea.',
    points: ['Royal summer palace', 'Near the sea', 'Often combined with Mandvi beach', 'Good for photographs'],
    reach: [['From Mandvi', 'A short drive of a few kilometres. Approximate.'], ['From Bhuj', 'Around 1 to 1.5 hours via Mandvi.'], ['Visiting', 'Entry rules are set by the site, so we check before your trip.']],
    img: kutchImg('Vijay Vilas Palace'),
  },
  {
    id: 'pashupatinath-nepal', title: 'Pashupatinath, Kathmandu (Nepal)', group: 'yatra', region: 'Kathmandu, Nepal', query: 'Pashupatinath Temple, Kathmandu, Nepal',
    text: 'A major Shiva temple complex on the Bagmati river in Kathmandu, and a well-known stop on a Nepal yatra.',
    points: ['Large temple complex on the Bagmati river', 'Kathmandu is the usual base', 'Often combined with other Kathmandu sights', 'Travel documents are needed for the border crossing'],
    reach: [['By air', 'Kathmandu has Tribhuvan International Airport.'], ['By road', 'Overland routes cross the India to Nepal border. We plan the route with you.'], ['With us', 'Vehicle and route planning for the Nepal yatra. Document rules are confirmed at enquiry.']],
    img: img('The Pashupatinath Temple 27.jpg', 'Pashupatinath Temple in Kathmandu, Nepal'),
  },
  {
    id: 'chhapaiya', title: 'Chhapaiya', group: 'yatra', region: 'Gonda district, Uttar Pradesh', query: 'Chhapaiya, Gonda, Uttar Pradesh',
    text: 'A village in Gonda district, Uttar Pradesh, known as the birthplace of Bhagwan Swaminarayan and a pilgrimage place for his followers.',
    points: ['Birthplace of Bhagwan Swaminarayan', 'Shri Swaminarayan Mandir and Ghanshyam Bhavan', 'Narayan Sarovar', 'Popular with satsang groups from Gujarat'],
    reach: [['From Gujarat', 'A long journey by road, rail or air plus road. We plan the best mix for your group.'], ['Gateways', 'Ayodhya and Lucknow are common gateways. We confirm the route with you.'], ['With us', 'Group vehicle and route planning for the Chhapaiya Dham Yatra.']],
    img: img('/CHAPPIYA.png', 'Chhapaiya Dham temple in Uttar Pradesh'),
  },
  {
    id: 'kedarnath', title: 'Kedarnath', group: 'yatra', region: 'Uttarakhand', query: 'Kedarnath Temple, Uttarakhand',
    text: 'A Himalayan Shiva temple and one of the four Chardham sites in Uttarakhand.',
    points: ['One of the Chardham sites', 'High Himalayan setting', 'The final stretch is on foot or by other local arrangements', 'Weather and road status change quickly'],
    reach: [['Gateways', 'Haridwar, Rishikesh and Dehradun are the usual starting points.'], ['Last stretch', 'Roads end before the temple, so the final part is covered locally. Check current arrangements before you go.'], ['With us', 'Vehicle and route planning as part of the Chardham Yatra.']],
    img: img('/KEDARNATH.png', 'Kedarnath temple in Uttarakhand'),
  },
  {
    id: 'badrinath', title: 'Badrinath', group: 'yatra', region: 'Uttarakhand', query: 'Badrinath Temple, Uttarakhand',
    text: 'A temple town on the Alaknanda river in Uttarakhand and one of the four Chardham sites.',
    points: ['One of the Chardham sites', 'Reached by road', 'Mountain scenery along the way', 'Weather and road status change quickly'],
    reach: [['Gateways', 'Haridwar and Rishikesh are the usual starting points.'], ['By road', 'A long mountain drive. Plan extra time for road conditions.'], ['With us', 'Vehicle and route planning as part of the Chardham Yatra.']],
    img: img('/BADRINATH.png', 'Badrinath temple in Uttarakhand'),
  },
  {
    id: 'gangotri', title: 'Gangotri', group: 'yatra', region: 'Uttarakhand', query: 'Gangotri Temple, Uttarakhand',
    text: 'A temple town in the Himalaya on the Bhagirathi river, one of the four Chardham sites.',
    points: ['One of the Chardham sites', 'Linked with the source region of the Ganga', 'Reached by road', 'Cold, so carry warm clothes'],
    reach: [['Gateways', 'Rishikesh, Haridwar and Dehradun are the usual starting points.'], ['By road', 'A mountain drive of a full day from the plains. Approximate.'], ['With us', 'Vehicle and route planning as part of the Chardham Yatra.']],
    img: img('/gangotri-kd.png', 'Gangotri temple in Uttarakhand'),
  },
  {
    id: 'yamunotri', title: 'Yamunotri', group: 'yatra', region: 'Uttarakhand', query: 'Yamunotri Temple, Uttarakhand',
    text: 'The temple at the source region of the Yamuna river and the first stop on many Chardham routes.',
    points: ['One of the Chardham sites', 'Often the first stop of the circuit', 'A trek or local arrangement covers the last stretch', 'Weather and road status change quickly'],
    reach: [['Gateways', 'Dehradun, Rishikesh and Haridwar are the usual starting points.'], ['Last stretch', 'The road ends before the temple, so the final part is covered on foot or locally.'], ['With us', 'Vehicle and route planning as part of the Chardham Yatra.']],
    img: img('/YAMNOTRI.png', 'Yamunotri temple in Uttarakhand'),
  },
];

export const placeBy = (id: string) => places.find((p) => p.id === id);
