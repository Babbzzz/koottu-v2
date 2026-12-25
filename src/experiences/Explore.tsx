import { useEffect, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { api, Deal, Shop } from '../api';
import { C, S } from '../theme/tokens';
import { DealCard, T } from '../ui';

export function Explore() {
  const [deals, setDeals] = useState<(Deal & { shop: Shop })[]>([]);
  useEffect(() => { api.listDeals('trivandrum').then(setDeals); }, []);
  return (
    <ScrollView contentContainerStyle={{ paddingHorizontal: S[5], paddingTop: S[2], paddingBottom: 120, gap: S[6] }}>
      <View style={{ gap: 2 }}>
        <T v="meta" color={C.explore}>Local shops · same offer for everyone</T>
        <T v="title" accessibilityRole="header">Explore</T>
      </View>
      {deals.map((d) => <DealCard key={d.id} d={d} />)}
    </ScrollView>
  );
}
