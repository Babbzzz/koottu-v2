
import { Animated, Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { BORDER, C, MODE, Mode, R, S, SIZE } from '../theme/tokens';
import { usePress } from '../theme/motion';
import { T, Icon } from './text';

/** Chunky pill button: 52 px, 4 px lower edge in the mode's deep colour that the face sinks onto. */
export function Button({ label, onPress, mode = 'join', kind = 'main', icon, style, hint }: {
  label: string; onPress?: () => void; mode?: Mode; kind?: 'main' | 'secondary'; icon?: any; style?: ViewStyle; hint?: string;
}) {
  const p = usePress('sink');
  const m = MODE[mode];
  const main = kind === 'main';
  return (
    <Pressable onPress={onPress} onPressIn={p.onPressIn} onPressOut={p.onPressOut} accessibilityRole="button" accessibilityLabel={label} accessibilityHint={hint}
      style={[{ height: SIZE.button + 4, borderRadius: R.pill, backgroundColor: main ? m.deep : C.line }, style]}>
      <Animated.View style={[s.face, { backgroundColor: main ? m.color : C.canvas, borderWidth: main ? 0 : BORDER.control, borderColor: C.ink3 }, p.style]}>
        {icon ? <Icon name={icon} color={main ? C.white : C.ink} size={20} /> : null}
        <T v="label" color={main ? C.white : C.ink}>{label}</T>
      </Animated.View>
    </Pressable>
  );
}

export function Chip({ label, selected, onPress, mode = 'join', icon }: { label: string; selected?: boolean; onPress?: () => void; mode?: Mode; icon?: any }) {
  const m = MODE[mode];
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityState={{ selected: !!selected }} accessibilityLabel={label}
      style={[s.chip, { backgroundColor: selected ? m.color : C.surface, borderColor: selected ? m.color : C.surface }]}>
      {icon ? <Icon name={icon} size={18} color={selected ? C.white : C.ink2} /> : null}
      <T v="label" color={selected ? C.white : C.ink2}>{label}</T>
    </Pressable>
  );
}

/** Small highlight badge. pop and sun always carry ink text (contrast 10:1 and up). */
export function Badge({ label, tone = 'pop' }: { label: string; tone?: 'pop' | 'sun' | 'night' | 'success' }) {
  const bg = { pop: C.pop, sun: C.sun, night: C.night, success: C.success }[tone];
  const fg = tone === 'pop' || tone === 'sun' ? C.ink : C.white;
  return <View style={[s.badge, { backgroundColor: bg }]}><T v="caption" color={fg}>{label}</T></View>;
}

/** Marks the whole app as the new version until launch. */
export function V2Badge() {
  return <View style={[s.badge, { backgroundColor: C.night }]} accessibilityLabel="Koottu version 2 preview"><T v="caption" color={C.pop}>v2 preview</T></View>;
}

const s = StyleSheet.create({
  face: { height: SIZE.button, borderRadius: R.pill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: S[2], paddingHorizontal: S[6] },
  chip: { minHeight: SIZE.tap, borderRadius: R.pill, paddingHorizontal: S[4], flexDirection: 'row', alignItems: 'center', gap: S[1], borderWidth: BORDER.control },
  badge: { alignSelf: 'flex-start', borderRadius: R.sm, paddingHorizontal: S[2], paddingVertical: 2 },
});
