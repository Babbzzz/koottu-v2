// Event page as a sheet.
// Koottu events: an open breakdown of the payment (Razorpay's fee, Koottu's share, what you pay),
// what the money is for, and why it's safe. Partner events: booked with their own host; here
// you RSVP to "Find people to go with" (a small group of others going, about 4).
import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Switch, View, useWindowDimensions } from 'react-native';
import { KEvent, priceWithFee } from '../api';
import { C, R, S, SHADOW } from '../theme/tokens';
import { spring, useReducedMotion } from '../theme/motion';
import { Badge, Button, Icon, Photo, T, day, dayTime } from '../ui';

export function EventSheet({ e, onClose }: { e: KEvent; onClose: () => void }) {
  const { height } = useWindowDimensions();
  const y = useRef(new Animated.Value(height)).current;
  const reduce = useReducedMotion();
  useEffect(() => { reduce ? y.setValue(0) : spring(y, 0, 'screen').start(); }, []);
  const close = () => (reduce ? onClose() : spring(y, height, 'screen').start(onClose));
  const partner = e.source === 'partner';
  return (
    <View style={StyleSheet.absoluteFill} accessibilityViewIsModal>
      <Pressable style={[StyleSheet.absoluteFill, { backgroundColor: 'rgba(22,20,26,0.45)' }]} onPress={close} accessibilityLabel="Close" />
      <Animated.View style={[s.sheet, SHADOW[3], { transform: [{ translateY: y }] }]}>
        <ScrollView contentContainerStyle={{ paddingBottom: S[8] }}>
          <Photo p={e.photo} height={200} label={e.photo.alt} />
          <Pressable onPress={close} style={s.close} accessibilityRole="button" accessibilityLabel="Close"><Icon name="close" color={C.ink} size={20} /></Pressable>
          <View style={{ paddingHorizontal: S[5], paddingTop: S[4], gap: S[3] }}>
            <View style={{ gap: 2 }}>
              <T v="meta" color={C.join}>{dayTime(e.startsAt)}</T>
              <T v="title" accessibilityRole="header">{e.title}</T>
              <T v="meta" color={C.ink3}>{partner ? `By ${e.host}` : `Hosted by ${e.host} on Koottu`}</T>
            </View>
            {partner ? <GoWithPeople e={e} /> : <Pay e={e} />}
            <T v="caption" color={C.ink3}>Photo: {e.photo.credit}</T>
          </View>
        </ScrollView>
      </Animated.View>
    </View>
  );
}

/** Partner events: RSVP, get matched into a small temporary group, plan in a group chat, meet at the venue. */
function GoWithPeople({ e }: { e: KEvent }) {
  const [size, setSize] = useState(e.groupSuggested ?? 4);
  const [oneOnOne, setOneOnOne] = useState(false);
  const [mixed, setMixed] = useState(false);
  const [rsvp, setRsvp] = useState(false);
  const n = oneOnOne ? 2 : size;
  const chatDay = day(e.startsAt, -1);
  const gone = day(e.startsAt, 7);
  if (rsvp) {
    return (
      <View style={[s.box, { backgroundColor: C.joinTint, gap: S[2] }]}>
        <Badge label="You're going" tone="pop" icon="checkmark" />
        <T v="heading">We're finding {n - 1 === 1 ? 'one person' : `${n - 1} people`} to go with you</T>
        <T color={C.ink2}>Your group chat opens on {chatDay}. Plan where to meet, then meet at the venue.</T>
        <T v="caption" color={C.ink3}>Book your own spot with {e.host} too ({e.bookOutside}).</T>
        <Button label="Cancel my RSVP" kind="secondary" onPress={() => setRsvp(false)} />
      </View>
    );
  }
  return (
    <>
      <View style={s.box}>
        <View style={s.lineRow}><Icon name="ticket-outline" size={18} color={C.ink2} /><T v="subhead">Book with the host</T></View>
        <T color={C.ink2}>{e.bookOutside}. {e.price ? `₹${e.price}, paid to them.` : 'Free.'} {e.going} people on Koottu are going.</T>
      </View>

      <T v="heading" style={{ marginTop: S[2] }}>Find people to go with</T>
      <T color={C.ink2}>Don't want to walk in alone? Go with a small group of others who are going too.</T>
      <View style={{ gap: S[2] }}>
        {[
          ['hand-left-outline', 'RSVP now', 'Tell us you are going.'],
          ['people-outline', 'Get matched', 'Best fit first, then wider. About 4 people.'],
          ['chatbubbles-outline', `Group chat opens ${chatDay}`, 'Say hi and plan where to meet.'],
          ['location-outline', 'Meet at the venue', 'We tell you right away if someone cancels.'],
          ['heart-outline', 'After the event', 'Would you go out with them again? Why, or why not?'],
        ].map(([icon, k, v], i) => (
          <View key={k} style={s.step}>
            <View style={s.stepIcon}><Icon name={icon as any} size={18} color={C.joinDeep} /></View>
            <View style={{ flex: 1 }}><T v="subhead">{i + 1}. {k}</T><T v="caption" color={C.ink3}>{v}</T></View>
          </View>
        ))}
      </View>
      <T v="meta" color={C.ink3}>The group chat is separate from the host's and is deleted on {gone}, 7 days after the event.</T>

      <View style={s.stepper}>
        <T v="subhead" style={{ flex: 1 }}>Group size</T>
        <Step label="Fewer people" icon="remove" onPress={() => setSize(Math.max(e.groupMin ?? 2, size - 1))} disabled={oneOnOne} />
        <View style={{ alignItems: 'center', minWidth: 72 }}><T v="heading">{n}</T><T v="meta" color={C.ink3}>{oneOnOne ? '1 on 1' : n === 4 ? 'recommended' : 'people'}</T></View>
        <Step label="More people" icon="add" onPress={() => setSize(Math.min(8, size + 1))} disabled={oneOnOne} />
      </View>
      <Toggle label="Match me 1 on 1" hint="Only if the other person opts in too. First meet in a public place before 9 pm." value={oneOnOne} onChange={setOneOnOne} />
      <Toggle label="Open to a different gender" hint="Used only because you asked. Never used to rank anyone." value={mixed} onChange={setMixed} />
      <Button label="RSVP and find people" icon="people" onPress={() => setRsvp(true)} />
    </>
  );
}

/** Koottu events: open payment breakdown, what you pay for, and trust signals. */
function Pay({ e }: { e: KEvent }) {
  const f = priceWithFee(e.price);
  const t = e.hostTrust;
  const rs = (n: number) => `₹${n.toFixed(2)}`;
  return (
    <>
      {t ? (
        <View style={s.host}>
          <View style={s.avatar}><T v="kicker" color={C.joinDeep}>{e.host.split(' ').map((w) => w[0]).filter((c) => /[A-Z]/.test(c)).join('')}</T></View>
          <View style={{ flex: 1 }}>
            <View style={s.lineRow}><T v="subhead">{e.host}</T>{t.verified ? <Icon name="shield-checkmark" size={16} color={C.success} /> : null}</View>
            <T v="meta" color={C.ink3}>{t.verified ? 'ID-verified host · ' : ''}{t.events} events · {t.rating.toFixed(1)} ★</T>
          </View>
        </View>
      ) : null}

      <View style={s.box}>
        <Line k="Ticket" v={rs(f.ticket)} />
        <Line k="Razorpay fee (2% + GST)" v={rs(f.razorpay)} />
        <Line k="Koottu pays our share" v={`−${rs(f.koottuPays)}`} color={C.success} />
        <View style={s.rule} />
        <Line k="You pay" v={rs(f.total)} bold />
        <T v="meta" color={C.ink3}>You cover 1% of the payment cost. We cover the other {(f.koottuPays / f.ticket * 100).toFixed(2)}%.</T>
      </View>

      <T v="heading" style={{ marginTop: S[2] }}>What you're paying for</T>
      {[
        ['football-outline', 'Your spot in the game', `One of ${e.spots} places, held for you.`],
        ['business-outline', 'The venue', 'Turf booking, lights and the ball.'],
        ['person-outline', "The host's time", 'They organise, bring the kit and run the game.'],
        ['lock-closed-outline', 'Secure payment', 'Held by Razorpay until the event happens.'],
      ].map(([icon, k, v]) => (
        <View key={k} style={s.step}>
          <View style={s.stepIcon}><Icon name={icon as any} size={18} color={C.joinDeep} /></View>
          <View style={{ flex: 1 }}><T v="subhead">{k}</T><T v="caption" color={C.ink3}>{v}</T></View>
        </View>
      ))}

      <View style={s.trust}>
        {[
          ['id-card-outline', 'Members are ID-checked'],
          ['refresh-outline', 'Full refund up to 24 h before'],
          ['shield-checkmark-outline', 'Paid via Razorpay'],
          ['people-outline', `${e.going} of ${e.spots} going`],
        ].map(([icon, k]) => (
          <View key={k} style={s.trustItem}><Icon name={icon as any} size={16} color={C.success} /><T v="caption" color={C.ink2}>{k}</T></View>
        ))}
      </View>
      <Button label={`Pay ${rs(f.total)} and join`} icon="lock-closed" />
    </>
  );
}

function Step({ label, icon, onPress, disabled }: { label: string; icon: any; onPress: () => void; disabled?: boolean }) {
  return <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} style={[s.stepBtn, disabled && { opacity: 0.4 }]}><Icon name={icon} size={20} /></Pressable>;
}
function Toggle({ label, hint, value, onChange }: { label: string; hint: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <View style={s.toggle}>
      <View style={{ flex: 1 }}><T v="subhead">{label}</T><T v="caption" color={C.ink3}>{hint}</T></View>
      <Switch value={value} onValueChange={onChange} accessibilityLabel={label} trackColor={{ true: C.join, false: C.sunken }} thumbColor={C.white} />
    </View>
  );
}
function Line({ k, v, bold, color }: { k: string; v: string; bold?: boolean; color?: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
      <T v={bold ? 'heading' : 'body'} color={color ?? (bold ? C.ink : C.ink2)}>{k}</T>
      <T v={bold ? 'heading' : 'body'} color={color ?? C.ink}>{v}</T>
    </View>
  );
}

const s = StyleSheet.create({
  sheet: { position: 'absolute', left: 0, right: 0, bottom: 0, top: 40, backgroundColor: C.canvas, borderTopLeftRadius: R.xl, borderTopRightRadius: R.xl, overflow: 'hidden' },
  close: { position: 'absolute', right: S[4], top: S[4], width: 40, height: 40, borderRadius: R.pill, backgroundColor: 'rgba(255,255,255,0.94)', alignItems: 'center', justifyContent: 'center' },
  box: { backgroundColor: C.surface, borderRadius: R.md, padding: S[4], gap: S[1] },
  rule: { height: 1, backgroundColor: C.line, marginVertical: S[1] },
  lineRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  step: { flexDirection: 'row', alignItems: 'center', gap: S[3] },
  stepIcon: { width: 36, height: 36, borderRadius: R.sm, backgroundColor: C.joinTint, alignItems: 'center', justifyContent: 'center' },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: S[2], borderWidth: 1.5, borderColor: C.line, borderRadius: R.md, paddingVertical: S[2], paddingHorizontal: S[3] },
  stepBtn: { width: 44, height: 44, borderRadius: R.pill, backgroundColor: C.surface, alignItems: 'center', justifyContent: 'center' },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: S[3], minHeight: 56 },
  host: { flexDirection: 'row', alignItems: 'center', gap: S[3], borderWidth: 1.5, borderColor: C.line, borderRadius: R.md, padding: S[3] },
  avatar: { width: 44, height: 44, borderRadius: R.pill, backgroundColor: C.joinTint, alignItems: 'center', justifyContent: 'center' },
  trust: { flexDirection: 'row', flexWrap: 'wrap', gap: S[2], marginTop: S[2] },
  trustItem: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: C.successTint, borderRadius: R.sm, paddingHorizontal: S[2], paddingVertical: 6 },
});
