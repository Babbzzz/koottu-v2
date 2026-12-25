// Cards follow the photo guide (docs/PHOTOS.md): photo on top, words below on white,
// one accent tag on the photo at most. Airbnb-style, not text over a scrim.
import React from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { C, MODE, Mode, R, S, SIZE } from '../theme/tokens';
import { usePress } from '../theme/motion';
import { T, Icon } from './text';
import { Badge } from './controls';
import { Photo } from './photo';
import type { Deal, KEvent, Photo as P, Shop, Venue } from '../api/types';
import { priceWithFee } from '../api/types';
import { dayTime } from './format';

export function PhotoCard({ photo, kicker, title, line, badge, onPress, label, height = 168 }: {
  photo: P; kicker: string; title: string; line: React.ReactNode; badge?: React.ReactNode; onPress?: () => void; label: string; height?: number;
}) {
  const p = usePress('scale');
  return (
    <Pressable onPress={onPress} onPressIn={p.onPressIn} onPressOut={p.onPressOut} accessibilityRole="button" accessibilityLabel={label}>
      <Animated.View style={p.style}>
        <View>
          <Photo p={photo} height={height} style={s.photo} />
          {badge ? <View style={s.badge}>{badge}</View> : null}
        </View>
        <View style={s.words}>
          <T v="meta" color={C.ink3} numberOfLines={1}>{kicker}</T>
          <T v="heading" numberOfLines={2}>{title}</T>
          {line}
        </View>
      </Animated.View>
    </Pressable>
  );
}

export function EventCard({ e, venue, onPress }: { e: KEvent; venue?: Venue; onPress?: () => void }) {
  const price = e.price ? `₹${priceWithFee(e.price).total.toFixed(2)}` : 'Free';
  const where = venue ? `${venue.name}, ${venue.area}` : '';
  const people = e.source === 'partner' ? `${e.going} going · find people to go with` : `${e.going} of ${e.spots} going`;
  return (
    <PhotoCard photo={e.photo} kicker={dayTime(e.startsAt)} title={e.title} onPress={onPress}
      label={`${e.title}. ${dayTime(e.startsAt)}. ${where}. ${price}. ${people}.`}
      badge={e.source === 'partner' ? <Badge label={`By ${e.host}`} /> : <Badge label="Open to join" tone="pop" />}
      line={<>
        <T v="caption" color={C.ink2} numberOfLines={1}>{where}</T>
        <View style={s.meta}>
          <T v="subhead">{price}</T>
          <T v="caption" color={C.ink3}>·</T>
          <Icon name="people-outline" size={16} color={C.ink3} />
          <T v="caption" color={C.ink3} numberOfLines={1} style={{ flexShrink: 1 }}>{people}</T>
        </View>
      </>} />
  );
}

export function DealCard({ d, onPress }: { d: Deal & { shop: Shop }; onPress?: () => void }) {
  return (
    <PhotoCard photo={d.shop.photo} kicker={`${d.shop.kind} · ${d.shop.area}`} title={d.shop.name} onPress={onPress} height={140}
      label={`${d.badge} at ${d.shop.name}. ${d.title}. Until ${d.endsAt}.`}
      badge={<Badge label={d.badge} tone="sun" icon="pricetag" />}
      line={<T v="caption" color={C.ink2} numberOfLines={2}>{d.title}. {d.detail}</T>} />
  );
}

/** List row with a photo thumbnail. */
export function Row({ photo, title, subtitle, right, mode = 'join', icon, onPress }: { photo?: P; icon?: any; title: string; subtitle: string; right?: string; mode?: Mode; onPress?: () => void }) {
  const m = MODE[mode];
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${title}. ${subtitle}. ${right ?? ''}`} style={s.row}>
      {photo ? <Photo p={photo} width={SIZE.thumb} height={SIZE.thumb} style={{ borderRadius: R.sm }} />
        : <View style={[s.rowIcon, { backgroundColor: m.tint }]}><Icon name={icon} color={m.deep} size={20} /></View>}
      <View style={{ flex: 1, gap: 2 }}>
        <T v="subhead" numberOfLines={1}>{title}</T>
        <T v="meta" color={C.ink3} numberOfLines={1}>{subtitle}</T>
      </View>
      {right ? <T v="caption" color={C.ink2}>{right}</T> : null}
    </Pressable>
  );
}

const s = StyleSheet.create({
  photo: { borderRadius: R.lg },
  badge: { position: 'absolute', left: S[3], top: S[3] },
  words: { paddingTop: S[2], paddingHorizontal: 2, gap: 2 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: S[3], minHeight: 72, paddingVertical: S[2], borderBottomWidth: 1, borderColor: C.line },
  rowIcon: { width: SIZE.thumb, height: SIZE.thumb, borderRadius: R.sm, alignItems: 'center', justifyContent: 'center' },
});
