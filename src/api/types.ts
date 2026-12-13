// Domain types shared by the app, the API and every adapter. Keep these vendor-free.
export type CityId = 'trivandrum' | 'kochi';
export type EventSource = 'koottu' | 'partner';
export type VenueKind = 'public' | 'space' | 'sports';

export interface Photo { url: string; credit: string }
export interface Venue { id: string; cityId: CityId; name: string; area: string; kind: VenueKind; lat: number; lng: number; pricePerHour?: number; capacity?: number }
export interface KEvent {
  id: string; cityId: CityId; source: EventSource; title: string; host: string; venueId: string;
  startsAt: string; endsAt?: string; price: number; spots?: number; going: number;
  tags: string[]; photo: Photo; bookOutside?: string; // how partner events are booked ("DM to book")
  groupMin?: number; groupSuggested?: number; vibe: 1 | 2 | 3 | 4 | 5;
}
export interface Shop { id: string; cityId: CityId; name: string; kind: string; area: string; lat: number; lng: number; photo: Photo; handle?: string }
export interface Deal { id: string; shopId: string; title: string; detail: string; badge: string; endsAt: string; via?: 'famto' | 'store' }
export interface NearbyItem { kind: 'event' | 'deal' | 'venue'; id: string; title: string; subtitle: string; lat: number; lng: number; distanceKm: number }

/** Payment maths in one place. Member pays 1%, Koottu absorbs 1.36% (Razorpay 2% + 18% GST). */
export function priceWithFee(ticket: number) {
  const fee = Math.round(ticket * 0.01 * 100) / 100;
  return { ticket, fee, total: Math.round((ticket + fee) * 100) / 100 };
}
