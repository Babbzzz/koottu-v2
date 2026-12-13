import { useEffect, useState } from 'react';
import { ScrollView } from 'react-native';
import { api, Deal, Shop } from '../api';
import { C, S } from '../theme/tokens';
import { DealCard, T } from '../ui';

export function Explore() {
  const [deals, setDeals] = useState<(Deal & { shop: Shop })[]>([]);
  useEffect(() => { api.listDeals('trivandrum').then(setDeals); }, []);
  return (
    <ScrollView contentContainerStyle={{ padding: S[6], paddingBottom: 120, gap: S[4] }}>
      <T v="title" accessibilityRole="header">Local shops, local offers</T>
      <T color={C.ink2}>Small businesses near you. Offers are the same for everyone.</T>
      {deals.map((d) => <DealCard key={d.id} d={d} />)}
    </ScrollView>
  );
}
