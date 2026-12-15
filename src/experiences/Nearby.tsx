// Nearby: everything around you in one view. It sits to the LEFT of the mode screens; swipe
// right (or tap the map button) to open it. A light map stand-in for now (pins placed by
// coordinates); MapLibre with OpenStreetMap tiles comes later. People are never pins.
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
      <View style={{ paddingHorizontal: S[5], paddingTop: S[2], paddingBottom: S[3], gap: 2 }}>
        <T v="meta" color={C.ink3}>Events, offers and spaces within {RADIUS} km</T>
        <T v="title" accessibilityRole="header">Nearby</T>
      </View>
      <View style={s.map} accessibilityLabel={`Map with ${items.length} things near you`}>
        {[...Array(7)].map((_, i) => <View key={i} style={[s.road, { top: `${10 + i * 13}%`, transform: [{ rotate: `${(i % 3) * 9 - 9}deg` }] }]} />)}
        {[...Array(4)].map((_, i) => <View key={'v' + i} style={[s.roadV, { left: `${15 + i * 24}%`, transform: [{ rotate: `${(i % 2) * 6 - 3}deg` }] }]} />)}
        <View style={[s.me, { left: '50%', top: '50%' }]} accessibilityLabel="You are here" />
        {items.map((i) => {
          const m = i.kind === 'deal' ? { bg: C.sun, fg: C.ink, icon: 'pricetag' } : { bg: MODE.join.color, fg: C.white, icon: 'people' };
          return (
            <View key={i.id} style={[s.pin, SHADOW[1], pos(i), { backgroundColor: m.bg }]} accessibilityLabel={i.title}>
              <Icon name={m.icon as any} size={16} color={m.fg} />
            </View>
          );
        })}
      </View>
      <View style={{ paddingHorizontal: S[5], paddingTop: S[2] }}>
        {items.map((i) => (
          <Row key={i.id} photo={i.photo} mode={i.kind === 'deal' ? 'explore' : 'join'}
            title={i.title} subtitle={i.subtitle} right={`${i.distanceKm.toFixed(1)} km`} />
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  map: { height: 280, marginHorizontal: S[5], backgroundColor: C.map, borderRadius: R.lg, overflow: 'hidden' },
  road: { position: 'absolute', left: -20, right: -20, height: 4, backgroundColor: C.canvas },
  roadV: { position: 'absolute', top: -20, bottom: -20, width: 3, backgroundColor: C.canvas },
  me: { position: 'absolute', width: 16, height: 16, marginLeft: -8, marginTop: -8, borderRadius: 8, backgroundColor: C.join, borderWidth: 3, borderColor: C.white },
  pin: { position: 'absolute', width: SIZE.pin, height: SIZE.pin, marginLeft: -SIZE.pin / 2, marginTop: -SIZE.pin / 2, borderRadius: R.pill, borderWidth: 2.5, borderColor: C.white, alignItems: 'center', justifyContent: 'center' },
});
