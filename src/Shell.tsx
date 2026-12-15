// The app shell. Top bar: the Koottu logo only. Nearby sits to the LEFT of the mode screen:
// swipe right (like the old Mac Dashboard) or tap the map button to open it, swipe left to
// come back. Bottom line: map button on the left, floating mode switcher on the right.
// Only transform is animated.
import { useRef, useState } from 'react';
import { Animated, Image, PanResponder, Pressable, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { C, MODE, Mode, R, S, SHADOW, SIZE } from './theme/tokens';
import { haptic, spring, useReducedMotion } from './theme/motion';
import { Coach, Icon, T } from './ui';
import { Join } from './experiences/Join';
import { Host } from './experiences/Host';
import { Explore } from './experiences/Explore';
import { Nearby } from './experiences/Nearby';
import { EventSheet } from './experiences/EventSheet';
import type { KEvent } from './api';

const ORDER: Mode[] = ['join', 'host', 'explore'];
type Page = 'nearby' | 'mode';

export function Shell() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>('join');
  const [page, setPage] = useState<Page>('mode');
  const [open, setOpen] = useState<KEvent | null>(null);
  const x = useRef(new Animated.Value(-width)).current;
  const at = (p: Page) => (p === 'nearby' ? 0 : -width);

  const go = (p: Page) => { setPage(p); haptic.select(); reduce ? x.setValue(at(p)) : spring(x, at(p), 'screen').start(); };
  const pageRef = useRef(page); pageRef.current = page;
  const pan = useRef(PanResponder.create({
    onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 14 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
    onPanResponderMove: (_, g) => x.setValue(Math.min(0, Math.max(-width, at(pageRef.current) + g.dx))),
    onPanResponderRelease: (_, g) => go(g.dx > width * 0.2 || g.vx > 0.5 ? 'nearby' : g.dx < -width * 0.2 || g.vx < -0.5 ? 'mode' : pageRef.current),
  })).current;

  const bottom = insets.bottom + S[4];
  const onNearby = page === 'nearby';

  return (
    <View style={{ flex: 1, backgroundColor: C.canvas, paddingTop: insets.top }}>
      <View style={s.top} accessibilityRole="header" accessibilityLabel="Koottu">
        <Image source={require('../assets/brand/logo-mark.png')} style={{ width: 34, height: 25 }} resizeMode="contain" alt="" />
        <Image source={require('../assets/brand/logo-word.png')} style={{ width: 82, height: 20 }} resizeMode="contain" alt="" />
      </View>
      <View style={{ flex: 1, overflow: 'hidden' }} {...pan.panHandlers}>
        <Animated.View style={{ flexDirection: 'row', width: width * 2, flex: 1, transform: [{ translateX: x }] }}>
          <View style={{ width }} accessibilityElementsHidden={!onNearby} importantForAccessibility={onNearby ? 'auto' : 'no-hide-descendants'}><Nearby /></View>
          <View style={{ width }} accessibilityElementsHidden={onNearby} importantForAccessibility={onNearby ? 'no-hide-descendants' : 'auto'}>
            {mode === 'join' ? <Join onOpen={setOpen} /> : mode === 'host' ? <Host /> : <Explore />}
          </View>
        </Animated.View>
      </View>

      <View style={[s.bar, { bottom }]} pointerEvents="box-none">
        <MapButton nearby={onNearby} onPress={() => go(onNearby ? 'mode' : 'nearby')} back={MODE[mode].label} />
        {!onNearby ? <ModeSwitch mode={mode} onChange={(m) => { setMode(m); haptic.tap(); }} /> : null}
      </View>

      {open ? <EventSheet e={open} onClose={() => setOpen(null)} /> : null}
      {!open ? <Coach bottom={bottom} /> : null}
    </View>
  );
}

/** Small rounded-square button on the bottom left: opens Nearby, or goes back from it. */
function MapButton({ nearby, onPress, back }: { nearby: boolean; onPress: () => void; back: string }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={nearby ? `Back to ${back}` : 'Open Nearby map'}
      style={[s.mapBtn, SHADOW[2], nearby && { backgroundColor: C.night }]}>
      <Icon name={nearby ? 'arrow-forward' : 'map'} size={22} color={nearby ? C.white : C.ink} />
    </Pressable>
  );
}

/** Floating pill: three modes, the current one in its colour with its name. */
function ModeSwitch({ mode, onChange }: { mode: Mode; onChange: (m: Mode) => void }) {
  return (
    <View style={[s.switch, SHADOW[2]]} accessibilityRole="tablist">
      {ORDER.map((m) => {
        const on = m === mode;
        const k = MODE[m];
        return (
          <Pressable key={m} onPress={() => onChange(m)} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={k.label}
            style={[s.seg, on && { backgroundColor: k.color, paddingHorizontal: S[4] }]}>
            <Icon name={(on ? k.icon : k.icon + '-outline') as any} size={18} color={on ? C.white : C.ink2} />
            {on ? <T v="label" color={C.white}>{k.label}</T> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: S[5], height: 48 },
  bar: { position: 'absolute', left: S[4], right: S[4], flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  mapBtn: { width: SIZE.fab, height: SIZE.fab, borderRadius: R.md, backgroundColor: C.canvas, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: C.line },
  switch: { flexDirection: 'row', alignItems: 'center', gap: 2, padding: 4, borderRadius: R.pill, backgroundColor: C.canvas, borderWidth: 1, borderColor: C.line },
  seg: { height: 44, minWidth: 44, borderRadius: R.pill, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: S[3] },
});
