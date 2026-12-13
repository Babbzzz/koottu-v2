// The app shell. First screen = the current mode (Join, Host or Explore). A left swipe slides
// to Nearby, the view of everything around you; a right swipe comes back. The mode tab on the
// right edge names the next mode. Only transform is animated.
import { useRef, useState } from 'react';
import { Animated, PanResponder, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, MODE, Mode, R, S, SHADOW } from './theme/tokens';
import { haptic, spring, useReducedMotion } from './theme/motion';
import { Icon, T, V2Badge } from './ui';
import { Join } from './experiences/Join';
import { Host } from './experiences/Host';
import { Explore } from './experiences/Explore';
import { Nearby } from './experiences/Nearby';
import { EventSheet } from './experiences/EventSheet';
import type { KEvent } from './api';

const ORDER: Mode[] = ['join', 'host', 'explore'];

export function Shell() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>('join');
  const [page, setPage] = useState<0 | 1>(0); // 0 = mode screen, 1 = Nearby
  const [open, setOpen] = useState<KEvent | null>(null);
  const x = useRef(new Animated.Value(0)).current;

  const go = (p: 0 | 1) => { setPage(p); haptic.select(); reduce ? x.setValue(-p * width) : spring(x, -p * width, 'screen').start(); };
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 14 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
    onPanResponderMove: (_, g) => x.setValue(Math.min(0, Math.max(-width, -pageRef.current * width + g.dx))),
    onPanResponderRelease: (_, g) => go(g.dx < -width * 0.2 || g.vx < -0.5 ? 1 : g.dx > width * 0.2 || g.vx > 0.5 ? 0 : pageRef.current),
  })).current;
  const pageRef = useRef(page); pageRef.current = page;

  const next = ORDER[(ORDER.indexOf(mode) + 1) % ORDER.length];
  const m = MODE[mode];

  return (
    <View style={{ flex: 1, backgroundColor: C.canvas, paddingTop: insets.top }}>
      <View style={s.top}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: S[2] }}>
          <T v="heading" color={C.join}>koottu</T><V2Badge />
        </View>
        <View style={s.tabs} accessibilityRole="tablist">
          {(['Here', 'Nearby'] as const).map((l, i) => (
            <Pressable key={l} onPress={() => go(i as 0 | 1)} accessibilityRole="tab" accessibilityState={{ selected: page === i }} style={[s.tab, page === i && { backgroundColor: C.ink }]}>
              <T v="label" color={page === i ? C.white : C.ink2}>{i === 0 ? m.label : l}</T>
            </Pressable>
          ))}
        </View>
      </View>
      <View style={{ flex: 1, overflow: 'hidden' }} {...pan.panHandlers}>
        <Animated.View style={{ flexDirection: 'row', width: width * 2, flex: 1, transform: [{ translateX: x }] }}>
          <View style={{ width }}>
            {mode === 'join' ? <Join onOpen={setOpen} /> : mode === 'host' ? <Host /> : <Explore />}
          </View>
          <View style={{ width }}><Nearby /></View>
        </Animated.View>
      </View>
      {page === 0 ? (
        <Pressable onPress={() => { setMode(next); haptic.tap(); }} accessibilityRole="button" accessibilityLabel={`Switch to ${MODE[next].label}`}
          style={[s.modeTab, SHADOW[2], { backgroundColor: MODE[next].color, bottom: insets.bottom + S[6] }]}>
          <T v="label" color={C.white}>{MODE[next].label}</T><Icon name="chevron-forward" color={C.white} size={18} />
        </Pressable>
      ) : null}
      {open ? <EventSheet e={open} onClose={() => setOpen(null)} /> : null}
    </View>
  );
}

const s = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: S[6], paddingVertical: S[2] },
  tabs: { flexDirection: 'row', backgroundColor: C.surface, borderRadius: R.pill, padding: 3 },
  tab: { minHeight: 40, minWidth: 64, paddingHorizontal: S[3], borderRadius: R.pill, alignItems: 'center', justifyContent: 'center' },
  modeTab: { position: 'absolute', right: 0, minHeight: 52, paddingLeft: S[5], paddingRight: S[4], borderTopLeftRadius: R.pill, borderBottomLeftRadius: R.pill, flexDirection: 'row', alignItems: 'center', gap: S[1] },
});
