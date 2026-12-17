/** Approximate road distances from Bhuj. Indicative only; the exact route and distance are confirmed at enquiry. */
export const oneWayRoutes = [
  { name: 'Ahmedabad', lat: 23.02, lon: 72.57, km: 335 },
  { name: 'Surat', lat: 21.17, lon: 72.83, km: 620 },
  { name: 'Vadodara', lat: 22.31, lon: 73.18, km: 440 },
  { name: 'Rajkot', lat: 22.3, lon: 70.8, km: 245 },
  { name: 'Mumbai', lat: 19.08, lon: 72.88, km: 850 },
];

export const aroundKutch = [
  { name: 'Mandvi', km: 60 },
  { name: 'White Rann, Dhordo', km: 85 },
  { name: 'Kala Dungar', km: 95 },
];

export type OneWayCar = { name: string; kind: 'sedan' | 'suv'; photo: boolean; seats: string; fit: string; points: string[] };
export const oneWayCars: OneWayCar[] = [
  { name: 'Swift Dzire', kind: 'sedan', photo: true, seats: 'Typically up to 4 passengers', fit: 'Couples, solo travellers and small families', points: ['Comfortable for a city to city drive', 'Boot space for a few bags', 'Air conditioned'] },
  { name: 'Ertiga', kind: 'suv', photo: false, seats: 'Typically up to 6 passengers', fit: 'Families and small groups with luggage', points: ['Three rows of seating', 'More room for bags than a sedan', 'Air conditioned'] },
  { name: 'Innova Crysta', kind: 'suv', photo: true, seats: 'Typically 6 or 7 passengers', fit: 'Larger families and long highway trips', points: ['Roomy, comfortable seating', 'Suited to long one way trips', 'Air conditioned'] },
];
