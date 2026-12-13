import React from 'react';
import { Animated, Image, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BORDER, C, MODE, Mode, R, S, SHADOW } from '../theme/tokens';
import { usePress } from '../theme/motion';
import { T, Icon } from './text';
import { Badge } from './controls';
import type { Deal, KEvent, Shop, Venue } from '../api/types';
import { priceWithFee } from '../api/types';
import { dayTime } from './format';

/** Photo card with a night scrim under the text, like the v2 design (Zomato-style photo, chunky details). */
export function PhotoCard({ photo, title, lines, badges, onPress, label }: {
  photo: { url: string; credit: string }; title: string; lines: string[]; badges?: React.ReactNode; onPress?: () => void; label: string;
}) {
  const p = usePress('scale');
  return (
    <Pressable onPress={onPress} onPressIn={p.onPressIn} onPressOut={p.onPressOut} accessibilityRole="button" accessibilityLabel={label}>
      <Animated.View style={[s.card, SHADOW[1], p.style]}>
        <Image source={{ uri: photo.url }} style={StyleSheet.absoluteFill} resizeMode="cover" accessibilityIgnoresInvertColors alt="" />
        <LinearGradient colors={['rgba(22,20,26,0)', 'rgba(22,20,26,0.55)', 'rgba(22,20,26,0.92)']} locations={[0.25, 0.55, 1]} style={StyleSheet.absoluteFill} />
        <View style={s.top}>{badges}</View>
        <View style={s.bottom}>
          <T v="heading" color={C.white} numberOfLines={2}>{title}</T>
          {lines.map((l, i) => <T key={i} v="caption" color={C.nightInk2} numberOfLines={1}>{l}</T>)}
        </View>
      </Animated.View>
    </Pressable>
  );
}

export function EventCard({ e, venue, onPress, mode = 'join' }: { e: KEvent; venue?: Venue; onPress?: () => void; mode?: Mode }) {
  const price = e.price ? `₹${priceWithFee(e.price).total.toFixed(2)} with 1% fee` : 'Free';
  const where = venue ? `${venue.name}, ${venue.area}` : '';
  const group = e.source === 'partner' ? `Go as a group: ${e.groupSuggested} recommended` : `${e.going} of ${e.spots} going`;
  return (
    <PhotoCard photo={e.photo} title={e.title} onPress={onPress}
      label={`${e.title}. ${dayTime(e.startsAt)}. ${where}. ${price}. ${group}.`}
      lines={[`${dayTime(e.startsAt)} · ${where}`, `${price} · ${group}`]}
      badges={<View style={{ flexDirection: 'row', gap: S[2] }}>
        {e.source === 'partner' ? <Badge label={`By ${e.host}`} tone="night" /> : <Badge label="Open to join" tone="pop" />}
        {mode === 'join' && e.going >= 8 ? <Badge label={`${e.going} going`} tone="sun" /> : null}
      </View>} />
  );
}

export function DealCard({ d, onPress }: { d: Deal & { shop: Shop }; onPress?: () => void }) {
  return (
    <PhotoCard photo={d.shop.photo} title={d.shop.name} onPress={onPress}
      label={`${d.badge} at ${d.shop.name}. ${d.title}. Until ${d.endsAt}.`}
      lines={[d.title, `${d.shop.kind} · ${d.shop.area}`]}
      badges={<Badge label={d.badge} tone="sun" />} />
  );
}

/** Flat list row for venues and Nearby lists. */
export function Row({ icon, title, subtitle, right, mode = 'join', onPress }: { icon: any; title: string; subtitle: string; right?: string; mode?: Mode; onPress?: () => void }) {
  const m = MODE[mode];
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${title}. ${subtitle}. ${right ?? ''}`} style={s.row}>
      <View style={[s.rowIcon, { backgroundColor: m.tint }]}><Icon name={icon} color={m.deep} size={20} /></View>
      <View style={{ flex: 1 }}>
        <T v="subhead" numberOfLines={1}>{title}</T>
        <T v="caption" color={C.ink3} numberOfLines={1}>{subtitle}</T>
      </View>
      {right ? <T v="caption" color={C.ink2}>{right}</T> : null}
    </Pressable>
  );
}

const s = StyleSheet.create({
  card: { height: 280, borderRadius: R.lg, overflow: 'hidden', backgroundColor: C.night, justifyContent: 'space-between' },
  top: { padding: S[4] },
  bottom: { padding: S[5], gap: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: S[3], minHeight: 64, paddingVertical: S[2], borderBottomWidth: BORDER.card, borderColor: C.line },
  rowIcon: { width: 44, height: 44, borderRadius: R.md, alignItems: 'center', justifyContent: 'center' },
});
