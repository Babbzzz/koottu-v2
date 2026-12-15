// Domain types shared by the app, the API and every adapter. Keep these vendor-free.
export type CityId = 'trivandrum' | 'kochi';
export type EventSource = 'koottu' | 'partner';
export type VenueKind = 'public' | 'space' | 'sports';

/** Photos are stored by Unsplash id; the app picks a small, compressed size (see src/ui/photo.ts and docs/PHOTOS.md). */
export interface Photo { id: string; credit: string; color: string; alt: string }
export interface Venue { id: string; cityId: CityId; name: string; area: string; kind: VenueKind; lat: number; lng: number; pricePerHour?: number; capacity?: number; photo: Photo }
export interface KEvent {
  id: string; cityId: CityId; source: EventSource; title: string; host: string; venueId: string;
  startsAt: string; endsAt?: string; price: number; spots?: number; going: number;
  tags: string[]; photo: Photo; bookOutside?: string; // how partner events are booked ("DM to book")
  groupMin?: number; groupSuggested?: number; vibe: 1 | 2 | 3 | 4 | 5;
  hostTrust?: { verified: boolean; events: number; rating: number };
}
export interface Shop { id: string; cityId: CityId; name: string; kind: string; area: string; lat: number; lng: number; photo: Photo; handle?: string }
export interface Deal { id: string; shopId: string; title: string; detail: string; badge: string; endsAt: string; via?: 'famto' | 'store' }
export interface NearbyItem { kind: 'event' | 'deal' | 'venue'; id: string; title: string; subtitle: string; lat: number; lng: number; distanceKm: number; photo: Photo }

/** Payment maths in one place. Razorpay charges 2% + 18% GST = 2.36%. Member pays 1%, Koottu pays the rest. */
const r2 = (n: number) => Math.round(n * 100) / 100;
export function priceWithFee(ticket: number) {
  const razorpay = r2(ticket * 0.0236);
  const fee = r2(ticket * 0.01);
  return { ticket, razorpay, koottuPays: r2(razorpay - fee), fee, total: r2(ticket + fee) };
}
