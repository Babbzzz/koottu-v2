// The one interface the app talks to. Adapters: mock (now), http (our API on Supabase Edge
// Functions, later anywhere). Swapping a vendor means writing one adapter, not touching screens.
import type { CityId, Deal, KEvent, NearbyItem, Shop, Venue } from './types';

export interface KoottuApi {
  listEvents(city: CityId): Promise<KEvent[]>;
  getEvent(id: string): Promise<KEvent | undefined>;
  listVenues(city: CityId): Promise<Venue[]>;
  listDeals(city: CityId): Promise<(Deal & { shop: Shop })[]>;
  nearby(city: CityId, at: { lat: number; lng: number }, radiusKm: number): Promise<NearbyItem[]>;
}
