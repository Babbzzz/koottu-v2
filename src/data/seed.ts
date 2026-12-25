// Seed data for the demo and the mock API. Partner events come from Abhilash's
// What's Happening in TVM samples (13 Dec 2026). Coordinates are approximate.
// Offers on Rivah and ART-ery are sample offers for the demo, not real ones.
import type { Deal, KEvent, Shop, Venue } from '../api/types';

const u = (id: string, credit: string, color: string, alt: string) => ({ id, credit: `${credit} / Unsplash`, color, alt });
// All in the private Unsplash collection "Koottu". color = dominant colour shown while loading.
export const PHOTOS = {
  cricket: u('photo-1706102005390-2d1f41fdddcd', 'Speedy Sandy', '#3d5a40', 'Players mid-game on a cricket ground'),
  boardgame: u('photo-1792848546792-c13c4d16c8be', 'Matej Slazansky', '#5a3d2b', 'Friends around a board game table'),
  billiards: u('photo-1761591847985-2184afaab747', 'Geoffrey Moffett', '#1f3b2e', 'A billiards table under warm lights'),
  pottery: u('photo-1595351298020-038700609878', 'Taylor Heery', '#8c6f5a', 'Hands shaping clay on a wheel'),
  cafe: u('photo-1795899073231-4fdb662ebe21', 'Omar', '#4a3428', 'A warm cafe with people talking'),
  dance: u('photo-1463592177119-bab2a00f3ccb', 'pavan gupta', '#6b2a2a', 'A classical dancer on stage'),
  ttrpg: u('photo-1659480142923-0cd01191e0e9', 'Fox & Hyde', '#2b2a33', 'Dice and character sheets on a table'),
  christmas: u('photo-1546512347-3ad629c193c5', 'Eugene Zhyvchik', '#7a2430', 'Christmas lights and gifts'),
  jewellery: u('photo-1626784215013-13322cb0e471', 'Mayank Gehlot', '#8a6a3a', 'Traditional gold jewellery'),
  gifts: u('photo-1598305762558-328f599df683', 'Phil Hearing', '#a1866b', 'Wrapped gifts with ribbons'),
  turf: u('photo-1431324155629-1a6deb1dec8d', 'Abigail Keenan', '#0c2626', 'A floodlit football turf at night'),
};

export const VENUES: Venue[] = [
  { id: 'eves', cityId: 'trivandrum', name: "Eve's Coffee", area: 'Anayara', kind: 'space', lat: 8.5150, lng: 76.9020, capacity: 30, photo: PHOTOS.cafe },
  { id: 'cpa', cityId: 'trivandrum', name: 'Centre for Performing Arts', area: 'Varkala', kind: 'space', lat: 8.7379, lng: 76.7163, photo: PHOTOS.dance },
  { id: 'readingroom', cityId: 'trivandrum', name: 'The Reading Room', area: 'Trivandrum', kind: 'space', lat: 8.5080, lng: 76.9560, photo: PHOTOS.cafe },
  { id: 'goldenhub', cityId: 'trivandrum', name: 'Golden Hub', area: 'Kesavadasapuram', kind: 'space', lat: 8.5333, lng: 76.9330, photo: PHOTOS.billiards },
  { id: 'detour', cityId: 'trivandrum', name: 'Detour', area: 'Trivandrum', kind: 'space', lat: 8.5050, lng: 76.9480, photo: PHOTOS.christmas },
  { id: 'boxturf', cityId: 'trivandrum', name: 'Box turf', area: 'Kowdiar', kind: 'sports', lat: 8.5230, lng: 76.9600, pricePerHour: 1200, capacity: 14, photo: PHOTOS.turf },
  { id: 'kanakakkunnu', cityId: 'trivandrum', name: 'Kanakakkunnu grounds', area: 'Kanakakkunnu', kind: 'public', lat: 8.5100, lng: 76.9550, photo: PHOTOS.cricket },
  { id: 'cafeback', cityId: 'trivandrum', name: 'Café back room', area: 'Vazhuthacaud', kind: 'space', lat: 8.4990, lng: 76.9600, pricePerHour: 500, capacity: 16, photo: PHOTOS.boardgame },
];

const partner = { source: 'partner' as const, groupMin: 2, groupSuggested: 4 };
export const EVENTS: KEvent[] = [
  { id: 'cricket', cityId: 'trivandrum', source: 'koottu', title: 'Sunday morning cricket, 7-a-side', host: 'Arun and Meera', venueId: 'boxturf', startsAt: '2026-12-20T07:00:00+05:30', endsAt: '2026-12-20T09:00:00+05:30', price: 120, spots: 14, going: 9, tags: ['cricket', 'sport', 'morning'], photo: PHOTOS.cricket, vibe: 4, hostTrust: { verified: true, events: 12, rating: 4.8 } },
  { id: 'clay', cityId: 'trivandrum', ...partner, title: 'Wabi-Sabi through clay', host: 'Nomadique Studio', venueId: 'eves', startsAt: '2026-12-13T10:00:00+05:30', endsAt: '2026-12-13T12:30:00+05:30', price: 0, going: 6, tags: ['pottery', 'art', 'calm'], photo: PHOTOS.pottery, bookOutside: 'Register with the host', vibe: 2 },
  { id: 'blitz', cityId: 'trivandrum', ...partner, title: 'Blitz: a superhero TTRPG one-shot', host: 'GM Saurav', venueId: 'eves', startsAt: '2026-12-13T12:30:00+05:30', price: 0, going: 4, tags: ['games', 'roleplay'], photo: PHOTOS.ttrpg, bookOutside: 'Scan the QR on the poster', vibe: 3 },
  { id: 'billiards', cityId: 'trivandrum', ...partner, title: 'Billiards Social', host: 'Billiards Social', venueId: 'goldenhub', startsAt: '2026-12-13T14:00:00+05:30', endsAt: '2026-12-13T15:00:00+05:30', price: 60, spots: 12, going: 7, tags: ['billiards', 'games'], photo: PHOTOS.billiards, bookOutside: 'DM to book', vibe: 3 },
  { id: 'openmic', cityId: 'trivandrum', ...partner, title: 'Open mic at The Reading Room', host: 'The Reading Room', venueId: 'readingroom', startsAt: '2026-12-13T17:00:00+05:30', endsAt: '2026-12-13T20:00:00+05:30', price: 0, going: 11, tags: ['music', 'open mic'], photo: PHOTOS.cafe, bookOutside: 'Just turn up', vibe: 3 },
  { id: 'catan', cityId: 'trivandrum', ...partner, title: 'Catan board game night', host: "Eve's Coffee", venueId: 'eves', startsAt: '2026-12-13T17:30:00+05:30', price: 0, going: 8, tags: ['board games', 'games'], photo: PHOTOS.boardgame, bookOutside: 'Registration needed', vibe: 3 },
  { id: 'odissi', cityId: 'trivandrum', ...partner, title: 'Odissi performance', host: 'Centre for Performing Arts', venueId: 'cpa', startsAt: '2026-12-13T18:00:00+05:30', endsAt: '2026-12-13T19:30:00+05:30', price: 0, going: 5, tags: ['dance', 'culture'], photo: PHOTOS.dance, bookOutside: 'Seats at the venue', vibe: 1 },
  { id: 'santa', cityId: 'trivandrum', ...partner, title: "Santa's treasure hunt", host: 'FiTribe', venueId: 'detour', startsAt: '2026-12-20T16:00:00+05:30', endsAt: '2026-12-20T18:00:00+05:30', price: 0, going: 12, tags: ['christmas', 'games', 'outdoors'], photo: PHOTOS.christmas, bookOutside: "Comment 'HUNT' on their post", vibe: 5 },
];

export const SHOPS: Shop[] = [
  { id: 'rivah', cityId: 'trivandrum', name: 'Rivah Jewellery', kind: 'Jewellery', area: 'Trivandrum', lat: 8.5060, lng: 76.9520, photo: PHOTOS.jewellery, handle: '@rivah.jewellery' },
  { id: 'artery', cityId: 'trivandrum', name: 'ART-ery', kind: 'Gifts', area: 'Trivandrum', lat: 8.5120, lng: 76.9580, photo: PHOTOS.gifts, handle: '@shopartery' },
];

export const DEALS: Deal[] = [
  { id: 'rivah-10', shopId: 'rivah', title: 'Antitarnish traditional sets', detail: 'Waterproof, minimal pieces for sarees and salwars.', badge: '10% off', endsAt: '2026-12-31', via: 'store' },
  { id: 'artery-wrap', shopId: 'artery', title: 'Holiday gifting guide', detail: 'Earrings, oxidised silver, armcuffs and scarves.', badge: 'Free gift wrap', endsAt: '2026-12-25', via: 'store' },
];
