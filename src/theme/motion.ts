// Low-cost motion: only transform and opacity, springs for movement, native driver off web.
import { AccessibilityInfo, Animated, Platform } from 'react-native';
import { useEffect, useRef, useState } from 'react';
import * as Haptics from 'expo-haptics';

export const NATIVE = Platform.OS !== 'web';
export const SPRING = {
  snappy: { stiffness: 420, damping: 36, mass: 1 },
  screen: { stiffness: 260, damping: 30, mass: 1 },
  gentle: { stiffness: 170, damping: 22, mass: 1 },
} as const;

export function spring(v: Animated.Value, toValue: number, preset: keyof typeof SPRING = 'snappy', velocity?: number) {
  return Animated.spring(v, { toValue, ...SPRING[preset], velocity, overshootClamping: preset === 'screen', useNativeDriver: NATIVE });
}

export const haptic = {
  tap: () => { if (NATIVE) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {}); },
  select: () => { if (NATIVE) Haptics.selectionAsync().catch(() => {}); },
};

export function useReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled?.().then((v) => alive && setReduce(!!v)).catch(() => {});
    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', (v: boolean) => setReduce(!!v));
    return () => { alive = false; sub?.remove?.(); };
  }, []);
  return reduce;
}

/** Press feedback: the chunky button sinks onto its lower edge (translateY), cards scale to 0.97. */
export function usePress(kind: 'sink' | 'scale' = 'scale') {
  const v = useRef(new Animated.Value(0)).current;
  const reduce = useReducedMotion();
  const style = kind === 'sink'
    ? { transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [0, 4] }) }] }
    : { transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [1, 0.97] }) }] };
  return {
    pressed: v,
    style,
    onPressIn: () => { if (!reduce) spring(v, 1).start(); haptic.tap(); },
    onPressOut: () => { if (!reduce) spring(v, 0, 'gentle').start(); },
  };
}
