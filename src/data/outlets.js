import { PHOTOGRAPHY } from './media';

export const FEATURED_OUTLET = {
  id: 'rdc-ghaziabad',
  name: 'Blue Tokai RDC Ghaziabad',
  shortName: 'RDC Ghaziabad',
  city: 'Ghaziabad',
  type: 'Cafe & Coffee Roastery',
  address: 'R/1/78, Ground Floor, Sector 1, Raj Nagar Extension, Ghaziabad, UP 201002',
  phone: '+91 92114 46516',
  telHref: 'tel:+919211446516',
  hours: '7 AM – 11 PM daily',
  openHour: 7,
  closeHour: 23,
  rating: '4.7',
  reviews: 244,
  coords: '28.6727,77.4404',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Blue+Tokai+Coffee+Roasters+RDC+Ghaziabad+R%2F1%2F78+Raj+Nagar+Extension',
  image: PHOTOGRAPHY.cafeGhaziabad,
  highlights: ['Manual Brew Bar', 'Fresh Bakery', 'Whole Bean Shelf', 'Refractometer-Dialed Espresso'],
};

export const OUTLETS = [
  FEATURED_OUTLET,
  {
    id: 'ihc-indirapuram',
    name: 'Blue Tokai – IHC Indirapuram',
    shortName: 'IHC Indirapuram',
    city: 'Ghaziabad',
    type: 'Specialty Cafe',
    address: 'Indirapuram Habitat Centre, Ahinsa Khand 1, Ghaziabad 201014',
    phone: '085270 14477',
    telHref: 'tel:+918527014477',
    hours: '7 AM – 11 PM daily',
    openHour: 7,
    closeHour: 23,
    rating: null,
    reviews: null,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Blue+Tokai+Indirapuram+Habitat+Centre+Ghaziabad',
    coords: '28.6414,77.3676',
    image: PHOTOGRAPHY.cafeIndirapuram,
    highlights: ['All-Day Espresso', 'Cold Brew on Tap', 'Sandwiches & Bakery'],
  },
  {
    id: 'boulevard-walk',
    name: 'Blue Tokai – Boulevard Walk',
    shortName: 'Boulevard Walk, Greater Noida West',
    city: 'Greater Noida',
    type: 'Specialty Cafe',
    address: 'Boulevard Walk, Greater Noida West, Uttar Pradesh',
    phone: '92178 47648',
    telHref: 'tel:+919217847648',
    hours: '7 AM – 11 PM daily',
    openHour: 7,
    closeHour: 23,
    rating: null,
    reviews: null,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Blue+Tokai+Boulevard+Walk+Greater+Noida+West',
    coords: '28.6001,77.4342',
    image: PHOTOGRAPHY.cafeGreaterNoida,
    highlights: ['Single-Estate Pour Overs', 'Vietnamese Iced Coffee', 'Retail Coffee Wall'],
  },
  {
    id: 'pks-town-central',
    name: 'Blue Tokai – PKS Town Central',
    shortName: 'PKS Town Central, Noida',
    city: 'Noida',
    type: 'Specialty Cafe',
    address: 'PKS Town Central, Noida, Uttar Pradesh',
    phone: '92170 01468',
    telHref: 'tel:+919217001468',
    hours: '7 AM – 11 PM daily',
    openHour: 7,
    closeHour: 23,
    rating: null,
    reviews: null,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Blue+Tokai+PKS+Town+Central+Noida',
    coords: '28.5988,77.4281',
    image: PHOTOGRAPHY.cafeNoida,
    highlights: ['Espresso Bar', 'Bakery Counter', 'Work-Friendly Seating'],
  },
  {
    id: 'golden-i',
    name: 'Blue Tokai – Golden I',
    shortName: 'Golden I, Greater Noida',
    city: 'Greater Noida',
    type: 'Specialty Cafe',
    address: 'Golden I, Greater Noida, Uttar Pradesh',
    phone: '92178 45672',
    telHref: 'tel:+919217845672',
    hours: '7 AM – 11 PM daily',
    openHour: 7,
    closeHour: 23,
    rating: null,
    reviews: null,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Blue+Tokai+Golden+I+Greater+Noida',
    coords: '28.5966,77.4472',
    image: PHOTOGRAPHY.cafeCounter,
    highlights: ['Iced Lattes & Cold Brew', 'Fresh Bakes', 'Freshly Roasted Packs'],
  },
];

export const ROASTERIES = [
  {
    city: 'Gurgaon',
    title: 'Gurgaon Roastery & Cupping Lab',
    detail: 'Small-batch roasting twice a week, quality control cupping table, and roastery tours available on request.',
    image: PHOTOGRAPHY.roasterDrum,
  },
  {
    city: 'Bangalore',
    title: 'Bangalore Roastery & Barista Training Centre',
    detail: 'Close to South India’s coffee-growing estates, housing our cupping lab, roasters, and barista training programmes. Tours on request.',
    image: PHOTOGRAPHY.cafeRoastery,
  },
];

export const OUTLET_CITIES = ['All Cities', 'Ghaziabad', 'Noida', 'Greater Noida'];

export function isOutletOpenIST(openHour = 7, closeHour = 23) {
  try {
    const now = new Date();
    const istParts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);
    const hour = Number(istParts.find((p) => p.type === 'hour')?.value ?? 12);
    const minute = Number(istParts.find((p) => p.type === 'minute')?.value ?? 0);
    const decimal = hour + minute / 60;
    const isOpen = decimal >= openHour && decimal < closeHour;
    const formattedTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')} IST`;
    return { isOpen, formattedTime };
  } catch {
    return { isOpen: true, formattedTime: 'IST' };
  }
}
