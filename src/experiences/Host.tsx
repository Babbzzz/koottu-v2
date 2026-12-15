import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { api, Venue } from '../api';
import { C, R, S } from '../theme/tokens';
import { Button, Row, T } from '../ui';

const KIND = { public: 'Public place · free', space: 'Event space', sports: 'Sports venue · via Playspots' } as const;

export function Host() {
  const [venues, setVenues] = useState<Venue[]>([]);
  useEffect(() => { api.listVenues('trivandrum').then(setVenues); }, []);
  return (
    <ScrollView contentContainerStyle={{ paddingHorizontal: S[5], paddingTop: S[2], paddingBottom: 120, gap: S[4] }}>
      <View style={{ gap: 2 }}>
        <T v="meta" color={C.host}>Invite friends first · we fill the rest</T>
        <T v="title" accessibilityRole="header">Host</T>
      </View>
      <View style={s.stats}>
        {[['Standing', 'Good'], ['Upcoming', '2'], ['Tickets sold', '17']].map(([k, v]) => (
          <View key={k} style={s.stat}><T v="meta" color={C.ink3}>{k}</T><T v="heading" color={C.hostDeep}>{v}</T></View>
        ))}
      </View>
      <Button label="Create an event" mode="host" icon="add" />
      <T v="heading" accessibilityRole="header" style={{ marginTop: S[2] }}>Pick a space</T>
      <View>
        {venues.map((v) => (
          <Row key={v.id} mode="host" photo={v.photo} title={v.name} subtitle={`${v.area} · ${KIND[v.kind]}`}
            right={v.pricePerHour ? `₹${v.pricePerHour}/hr` : v.kind === 'public' ? 'Free' : 'Ask'} />
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  stats: { flexDirection: 'row', gap: S[2] },
  stat: { flex: 1, backgroundColor: C.hostTint, borderRadius: R.md, paddingHorizontal: S[3], paddingVertical: S[2] },
});
