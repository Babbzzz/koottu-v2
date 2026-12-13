// Nearby: everything around you in one view. A light map stand-in for now (pins placed by
// coordinates); phase 4 swaps in MapLibre with OpenStreetMap tiles. People are never pins.
import { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { api, NearbyItem } from '../api';
import { C, MODE, R, S, SHADOW, SIZE } from '../theme/tokens';
import { Icon, Row, T } from '../ui';

const HERE = { lat: 8.5100, lng: 76.9450 };
const RADIUS = 6;

export function Nearby() {
  const [items, setItems] = useState<NearbyItem[]>([]);
  useEffect(() => { api.nearby('trivandrum', HERE, RADIUS).then(setItems); }, []);
  const box = useMemo(() => {
    const d = RADIUS / 111;
    return { minLat: HERE.lat - d / 1.6, maxLat: HERE.lat + d / 1.6, minLng: HERE.lng - d / 1.6, maxLng: HERE.lng + d / 1.6 };
  }, []);
  const pos = (i: NearbyItem) => ({
    left: `${((i.lng - box.minLng) / (box.maxLng - box.minLng)) * 100}%` as const,
    top: `${(1 - (i.lat - box.minLat) / (box.maxLat - box.minLat)) * 100}%` as const,
  });
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
      <View style={s.map} accessibilityLabel={`Map with ${items.length} things near you`}>
        {[...Array(6)].map((_, i) => <View key={i} style={[s.road, { top: `${15 + i * 14}%`, transform: [{ rotate: `${(i % 3) * 8 - 8}deg` }] }]} />)}
        <View style={[s.me, { left: '50%', top: '50%' }]} accessibilityLabel="You are here" />
        {items.map((i) => {
          const m = i.kind === 'deal' ? { bg: C.sun, fg: C.ink, icon: 'pricetag' } : { bg: MODE.join.color, fg: C.white, icon: 'people' };
          return (
            <View key={i.id} style={[s.pin, SHADOW[2], pos(i), { backgroundColor: m.bg }]} accessibilityLabel={i.title}>
              <Icon name={m.icon as any} size={18} color={m.fg} />
            </View>
          );
        })}
        <View style={s.mapTitle}><T v="heading" color={C.white} accessibilityRole="header">Nearby</T><T v="caption" color={C.nightInk2}>Events, offers and spaces within {RADIUS} km</T></View>
      </View>
      <View style={{ padding: S[6], gap: S[1] }}>
        {items.map((i) => (
          <Row key={i.id} icon={i.kind === 'deal' ? 'pricetag' : 'people'} mode={i.kind === 'deal' ? 'explore' : 'join'}
            title={i.title} subtitle={i.subtitle} right={`${i.distanceKm.toFixed(1)} km`} />
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  map: { height: 380, backgroundColor: '#23202B', borderBottomLeftRadius: R.xl, borderBottomRightRadius: R.xl, overflow: 'hidden' },
  road: { position: 'absolute', left: -20, right: -20, height: 3, backgroundColor: C.night2 },
  me: { position: 'absolute', width: 18, height: 18, marginLeft: -9, marginTop: -9, borderRadius: 9, backgroundColor: C.pop, borderWidth: 3, borderColor: C.white },
  pin: { position: 'absolute', width: SIZE.pin, height: SIZE.pin, marginLeft: -SIZE.pin / 2, marginTop: -SIZE.pin / 2, borderRadius: R.pill, borderWidth: 3, borderColor: C.white, alignItems: 'center', justifyContent: 'center' },
  mapTitle: { position: 'absolute', left: S[6], bottom: S[5] },
});
