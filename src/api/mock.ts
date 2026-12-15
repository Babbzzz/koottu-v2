// Mock adapter: serves the seed data with a short delay, the same shape the real API returns.
import type { KoottuApi } from './port';
import { DEALS, EVENTS, SHOPS, VENUES } from '../data/seed';
import { km } from './geo';

const wait = <T,>(v: T, ms = 120) => new Promise<T>((r) => setTimeout(() => r(v), ms));

export const mockApi: KoottuApi = {
  listEvents: (city) => wait(EVENTS.filter((e) => e.cityId === city).sort((a, b) => a.startsAt.localeCompare(b.startsAt))),
  getEvent: (id) => wait(EVENTS.find((e) => e.id === id)),
  listVenues: (city) => wait(VENUES.filter((v) => v.cityId === city)),
  listDeals: (city) => wait(DEALS.map((d) => ({ ...d, shop: SHOPS.find((s) => s.id === d.shopId)! })).filter((d) => d.shop.cityId === city)),
  nearby: (city, at, radiusKm) => {
    const items = [
      ...EVENTS.filter((e) => e.cityId === city).map((e) => {
        const v = VENUES.find((x) => x.id === e.venueId)!;
        return { kind: 'event' as const, id: e.id, title: e.title, subtitle: v.name, photo: e.photo, lat: v.lat, lng: v.lng, distanceKm: km(at, v) };
      }),
      ...DEALS.map((d) => {
        const s = SHOPS.find((x) => x.id === d.shopId)!;
        return { kind: 'deal' as const, id: d.id, title: d.badge + ' at ' + s.name, subtitle: d.title, photo: s.photo, lat: s.lat, lng: s.lng, distanceKm: km(at, s) };
      }),
    ];
    return wait(items.filter((i) => i.distanceKm <= radiusKm).sort((a, b) => a.distanceKm - b.distanceKm));
  },
};
