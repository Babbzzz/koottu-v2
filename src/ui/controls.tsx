import { Animated, Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { BORDER, C, MODE, Mode, R, S, SIZE } from '../theme/tokens';
import { usePress } from '../theme/motion';
import { T, Icon } from './text';

/** Chunky pill button: 52 px face sitting on a 4 px lower edge in the mode's deep colour. */
export function Button({ label, onPress, mode = 'join', kind = 'main', icon, style, hint, compact }: {
  label: string; onPress?: () => void; mode?: Mode; kind?: 'main' | 'secondary'; icon?: any; style?: ViewStyle; hint?: string; compact?: boolean;
}) {
  const p = usePress('sink');
  const m = MODE[mode];
  const main = kind === 'main';
  return (
    <Pressable onPress={onPress} onPressIn={p.onPressIn} onPressOut={p.onPressOut} accessibilityRole="button" accessibilityLabel={label} accessibilityHint={hint}
      style={[{ height: SIZE.button + 4, borderRadius: R.pill, backgroundColor: main ? m.deep : C.line, alignSelf: compact ? 'flex-start' : 'stretch' }, style]}>
      <Animated.View style={[s.face, { backgroundColor: main ? m.color : C.canvas, borderWidth: main ? 0 : BORDER.control, borderColor: C.line }, p.style]}>
        {icon ? <Icon name={icon} color={main ? C.white : C.ink} size={18} /> : null}
        <T v="label" color={main ? C.white : C.ink}>{label}</T>
      </Animated.View>
    </Pressable>
  );
}

/** Filter chip: 36 px tall with 12 px corners; hitSlop keeps the touch area at 44 px. */
export function Chip({ label, selected, onPress, mode = 'join', icon }: { label: string; selected?: boolean; onPress?: () => void; mode?: Mode; icon?: any }) {
  const m = MODE[mode];
  return (
    <Pressable onPress={onPress} hitSlop={{ top: 4, bottom: 4 }} accessibilityRole="button" accessibilityState={{ selected: !!selected }} accessibilityLabel={label}
      style={[s.chip, selected ? { backgroundColor: m.tint, borderColor: m.color } : { backgroundColor: C.canvas, borderColor: C.line }]}>
      {icon ? <Icon name={icon} size={16} color={selected ? m.deep : C.ink2} /> : null}
      <T v="subhead" color={selected ? m.deep : C.ink2}>{label}</T>
    </Pressable>
  );
}

/** Small accent tag in Baloo. pop and sun always carry ink text. */
export function Badge({ label, tone = 'light', icon }: { label: string; tone?: 'light' | 'pop' | 'sun' | 'night' | 'success'; icon?: any }) {
  const bg = { light: 'rgba(255,255,255,0.94)', pop: C.pop, sun: C.sun, night: C.night, success: C.success }[tone];
  const fg = tone === 'night' || tone === 'success' ? C.white : C.ink;
  return (
    <View style={[s.badge, { backgroundColor: bg }]}>
      {icon ? <Icon name={icon} size={14} color={fg} /> : null}
      <T v="tag" color={fg}>{label}</T>
    </View>
  );
}

/** Marks the build as version 2 until launch. Shown only inside Profile. */
export function V2Badge() {
  return <View style={[s.badge, { backgroundColor: C.night }]} accessibilityLabel="Koottu version 2 preview"><T v="tag" color={C.pop}>v2 preview</T></View>;
}

const s = StyleSheet.create({
  face: { height: SIZE.button, borderRadius: R.pill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: S[2], paddingHorizontal: S[5] },
  chip: { height: SIZE.chip, borderRadius: R.sm, paddingHorizontal: S[3], flexDirection: 'row', alignItems: 'center', gap: S[1], borderWidth: 1.5 },
  badge: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 4, borderRadius: R.xs, paddingHorizontal: S[2], paddingVertical: 1 },
});
