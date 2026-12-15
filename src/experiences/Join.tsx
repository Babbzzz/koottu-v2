import { useEffect, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { api, KEvent, Venue } from '../api';
import { C, S } from '../theme/tokens';
import { Chip, EventCard, T } from '../ui';

const FILTERS = ['All', 'Games', 'Sport', 'Art and music', 'Free'] as const;
const match = (e: KEvent, f: (typeof FILTERS)[number]) =>
  f === 'All' || (f === 'Free' && e.price === 0) || (f === 'Games' && e.tags.some((t) => /game|billiards|roleplay/.test(t)))
  || (f === 'Sport' && e.tags.includes('sport')) || (f === 'Art and music' && e.tags.some((t) => /art|music|dance|pottery|open mic/.test(t)));

export function Join({ onOpen }: { onOpen: (e: KEvent) => void }) {
  const [events, setEvents] = useState<KEvent[]>([]);
  const [venues, setVenues] = useState<Venue[]>([]);
  const [f, setF] = useState<(typeof FILTERS)[number]>('All');
  useEffect(() => { api.listEvents('trivandrum').then(setEvents); api.listVenues('trivandrum').then(setVenues); }, []);
  const shown = useMemo(() => events.filter((e) => match(e, f)), [events, f]);
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
      <View style={{ paddingHorizontal: S[5], paddingTop: S[2], gap: 2 }}>
        <T v="meta" color={C.join}>Trivandrum · this week</T>
        <T v="title" accessibilityRole="header">What's on</T>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: S[2], paddingHorizontal: S[5], paddingVertical: S[3] }}>
        {FILTERS.map((x) => <Chip key={x} label={x} selected={x === f} onPress={() => setF(x)} />)}
      </ScrollView>
      <View style={{ paddingHorizontal: S[5], gap: S[6] }}>
        {shown.map((e) => <EventCard key={e.id} e={e} venue={venues.find((v) => v.id === e.venueId)} onPress={() => onOpen(e)} />)}
        {events.length > 0 && shown.length === 0 ? <T color={C.ink3}>Nothing here yet. Try another filter.</T> : null}
      </View>
    </ScrollView>
  );
}
