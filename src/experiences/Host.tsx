import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { api, Venue } from '../api';
import { BORDER, C, R, S } from '../theme/tokens';
import { Button, Row, T } from '../ui';

const KIND = { public: { icon: 'leaf', label: 'Public place, free' }, space: { icon: 'cafe', label: 'Event space' }, sports: { icon: 'football', label: 'Sports venue via Playspots' } } as const;

export function Host() {
  const [venues, setVenues] = useState<Venue[]>([]);
  useEffect(() => { api.listVenues('trivandrum').then(setVenues); }, []);
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
      <View style={s.header}>
        <T v="title" color={C.white} accessibilityRole="header">Host an event</T>
        <T color={C.nightInk2}>Pick a space, invite friends from past events first, and Koottu fills the rest in rounds.</T>
        <View style={s.stats}>
          {[['Standing', 'Good'], ['Upcoming', '2'], ['Tickets', '17']].map(([k, v]) => (
            <View key={k} style={s.stat}><T v="caption" color={C.nightInk2}>{k}</T><T v="heading" color={C.white}>{v}</T></View>
          ))}
        </View>
        <Button label="Create an event" mode="host" icon="add" />
      </View>
      <View style={{ padding: S[6], gap: S[2] }}>
        <T v="heading" accessibilityRole="header">Pick a space</T>
        {venues.map((v) => (
          <Row key={v.id} mode="host" icon={KIND[v.kind].icon} title={v.name} subtitle={`${v.area} · ${KIND[v.kind].label}`}
            right={v.pricePerHour ? `₹${v.pricePerHour}/hr` : v.kind === 'public' ? 'Free' : 'Ask'} />
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  header: { backgroundColor: C.night, padding: S[6], paddingTop: S[4], gap: S[4], borderBottomLeftRadius: R.xl, borderBottomRightRadius: R.xl },
  stats: { flexDirection: 'row', gap: S[2] },
  stat: { flex: 1, backgroundColor: C.night2, borderColor: C.nightLine, borderWidth: BORDER.card, borderRadius: R.md, padding: S[3] },
});
