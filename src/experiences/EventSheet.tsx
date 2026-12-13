// Event page as a sheet. Koottu events: price with the 1% fee, then join.
// Partner events: booked with the host outside Koottu; here you plan to go as a group.
import { useEffect, useRef, useState } from 'react';
import { Animated, Image, Pressable, ScrollView, StyleSheet, Switch, View, useWindowDimensions } from 'react-native';
import { KEvent, priceWithFee } from '../api';
import { BORDER, C, R, S, SHADOW } from '../theme/tokens';
import { spring, useReducedMotion } from '../theme/motion';
import { Badge, Button, Icon, T, dayTime } from '../ui';

export function EventSheet({ e, onClose }: { e: KEvent; onClose: () => void }) {
  const { height } = useWindowDimensions();
  const y = useRef(new Animated.Value(height)).current;
  const reduce = useReducedMotion();
  const [size, setSize] = useState(e.groupSuggested ?? 4);
  const [oneOnOne, setOneOnOne] = useState(false);
  const [mixed, setMixed] = useState(false);
  useEffect(() => { reduce ? y.setValue(0) : spring(y, 0, 'screen').start(); }, []);
  const close = () => (reduce ? onClose() : spring(y, height, 'screen').start(onClose));
  const fee = priceWithFee(e.price);
  const partner = e.source === 'partner';
  return (
    <View style={StyleSheet.absoluteFill} accessibilityViewIsModal>
      <Pressable style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(22,20,26,0.5)' }]} onPress={close} accessibilityLabel="Close" />
      <Animated.View style={[s.sheet, SHADOW[3], { transform: [{ translateY: y }] }]}>
        <ScrollView contentContainerStyle={{ paddingBottom: S[8] }}>
          <Image source={{ uri: e.photo.url }} style={s.photo} alt="" />
          <Pressable onPress={close} style={s.close} accessibilityRole="button" accessibilityLabel="Close"><Icon name="close" color={C.white} /></Pressable>
          <View style={{ padding: S[6], gap: S[3] }}>
            {partner ? <Badge label={`Hosted by ${e.host}`} tone="night" /> : <Badge label="Open to join" />}
            <T v="title" accessibilityRole="header">{e.title}</T>
            <T color={C.ink2}>{dayTime(e.startsAt)}</T>
            {partner ? (
              <>
                <View style={s.box}>
                  <T v="subhead">Book with the host</T>
                  <T color={C.ink2}>{e.bookOutside}. Koottu helps you find people to go with.</T>
                </View>
                <T v="heading">Go as a group</T>
                <View style={s.stepper}>
                  <Step label="Fewer people" icon="remove" onPress={() => setSize(Math.max(oneOnOne ? 2 : e.groupMin ?? 2, size - 1))} />
                  <View style={{ alignItems: 'center', flex: 1 }}><T v="title">{oneOnOne ? 2 : size}</T><T v="caption" color={C.ink3}>{oneOnOne ? '1 on 1' : size === 4 ? 'Recommended' : 'people'}</T></View>
                  <Step label="More people" icon="add" onPress={() => setSize(Math.min(8, size + 1))} />
                </View>
                <Toggle label="Match me 1 on 1" hint="Both people must opt in. First meet in a public place before 9 pm." value={oneOnOne} onChange={setOneOnOne} />
                <Toggle label="Open to a different gender" hint="Used only because you asked. Never used to rank anyone." value={mixed} onChange={setMixed} />
                <T v="caption" color={C.ink3}>We'll tell your group right away if someone cancels at the last minute.</T>
                <Button label={oneOnOne ? 'Find me one person' : `Find ${size - 1} people to go with`} />
              </>
            ) : (
              <>
                <View style={s.box}>
                  <Line k="Ticket" v={`₹${fee.ticket.toFixed(2)}`} />
                  <Line k="Payment fee (1%)" v={`₹${fee.fee.toFixed(2)}`} />
                  <Line k="You pay" v={`₹${fee.total.toFixed(2)}`} bold />
                  <T v="caption" color={C.ink3}>Koottu covers the rest of the payment cost. Full refund up to 24 hours before.</T>
                </View>
                <T color={C.ink2}>{e.going} of {e.spots} going. Hosted by {e.host}.</T>
                <Button label={`Join for ₹${fee.total.toFixed(2)}`} />
              </>
            )}
            <T v="caption" color={C.ink3}>Photo: {e.photo.credit}</T>
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
}

function Step({ label, icon, onPress }: { label: string; icon: any; onPress: () => void }) {
  return <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} style={s.step}><Icon name={icon} size={22} /></Pressable>;
}
function Toggle({ label, hint, value, onChange }: { label: string; hint: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={s.toggle}>
      <View style={{ flex: 1 }}><T v="subhead">{label}</T><T v="caption" color={C.ink3}>{hint}</T></View>
      <Switch value={value} onValueChange={onChange} accessibilityLabel={label} trackColor={{ true: C.join, false: C.sunken }} thumbColor={C.white} />
    </View>
  );
}
function Line({ k, v, bold }: { k: string; v: string; bold?: boolean }) {
  return <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><T v={bold ? 'subhead' : 'body'} color={bold ? C.ink : C.ink2}>{k}</T><T v={bold ? 'subhead' : 'body'}>{v}</T></View>;
}

const s = StyleSheet.create({
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, top: 48, backgroundColor: C.canvas, borderTopLeftRadius: R.xl, borderTopRightRadius: R.xl, overflow: 'hidden' },
  photo: { height: 220, backgroundColor: C.night },
  close: { position: 'absolute', right: S[4], top: S[4], width: 44, height: 44, borderRadius: R.pill, backgroundColor: 'rgba(22,20,26,0.6)', alignItems: 'center', justifyContent: 'center' },
  box: { backgroundColor: C.surface, borderRadius: R.md, padding: S[4], gap: S[1] },
  stepper: { flexDirection: 'row', alignItems: 'center', borderWidth: BORDER.control, borderColor: C.line, borderRadius: R.lg, padding: S[2] },
  step: { width: 52, height: 52, borderRadius: R.pill, backgroundColor: C.surface, alignItems: 'center', justifyContent: 'center' },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: S[3], minHeight: 56 },
});
