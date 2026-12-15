// Coach balloons on first use: point at the map button (Nearby) and the mode switcher.
// Shown once; remembered on the web in localStorage (native storage comes with phase 1).
import { useEffect, useRef, useState } from 'react';
import { Animated, Platform, Pressable, StyleSheet, View } from 'react-native';
import { C, R, S, SHADOW } from '../theme/tokens';
import { NATIVE, useReducedMotion } from '../theme/motion';
import { Icon, T } from './text';

const KEY = 'koottu-v2-coach';
const seen = () => Platform.OS === 'web' && typeof localStorage !== 'undefined' && localStorage.getItem(KEY) === '1';
const remember = () => { if (Platform.OS === 'web' && typeof localStorage !== 'undefined') localStorage.setItem(KEY, '1'); };

const STEPS = [
  { side: 'left' as const, icon: 'hand-right-outline', title: 'See what is nearby', body: 'Swipe right from any screen, or tap the map, to see events and offers around you.' },
  { side: 'right' as const, icon: 'swap-horizontal', title: 'Join, Host or Explore', body: 'Switch what you are doing here: join an event, host one, or find local offers.' },
];

export function Coach({ bottom }: { bottom: number }) {
  const [step, setStep] = useState(() => (seen() ? -1 : 0));
  const nudge = useRef(new Animated.Value(0)).current;
  const reduce = useReducedMotion();
  useEffect(() => {
    if (step !== 0 || reduce) return;
    const loop = Animated.loop(Animated.sequence([
      Animated.timing(nudge, { toValue: 1, duration: 700, useNativeDriver: NATIVE }),
      Animated.timing(nudge, { toValue: 0, duration: 700, useNativeDriver: NATIVE }),
    ]));
    loop.start();
    return () => loop.stop();
  }, [step, reduce]);
  if (step < 0) return null;
  const st = STEPS[step];
  const next = () => { if (step + 1 < STEPS.length) setStep(step + 1); else { remember(); setStep(-1); } };
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      <Pressable style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(22,20,26,0.35)' }]} onPress={next} accessibilityLabel="Dismiss tip" />
      <View style={[s.balloon, SHADOW[2], { bottom: bottom + 72 }, st.side === 'left' ? { left: S[4] } : { right: S[4] }]} accessibilityLiveRegion="polite">
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: S[2] }}>
          <Animated.View style={{ transform: [{ translateX: nudge.interpolate({ inputRange: [0, 1], outputRange: [0, 8] }) }] }}>
            <Icon name={st.icon as any} size={20} color={C.pop} />
          </Animated.View>
          <T v="heading" color={C.white}>{st.title}</T>
        </View>
        <T color={C.nightInk2}>{st.body}</T>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <T v="meta" color={C.nightInk2}>{step + 1} of {STEPS.length}</T>
          <Pressable onPress={next} accessibilityRole="button" style={s.ok}><T v="label" color={C.ink}>{step + 1 < STEPS.length ? 'Next' : 'Got it'}</T></Pressable>
        </View>
        <View style={[s.tail, st.side === 'left' ? { left: 18 } : { right: 40 }]} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  balloon: { position: 'absolute', maxWidth: 300, backgroundColor: C.night, borderRadius: R.md, padding: S[4], gap: S[2] },
  ok: { minHeight: 44, paddingHorizontal: S[4], borderRadius: R.pill, backgroundColor: C.pop, alignItems: 'center', justifyContent: 'center' },
  tail: { position: 'absolute', bottom: -7, width: 16, height: 16, backgroundColor: C.night, transform: [{ rotate: '45deg' }] },
});
