import { Text, TextProps, StyleProp, TextStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { ACCENT_FONT, C, FALLBACK, SYSTEM_FONT, TYPE, TypeStyle } from '../theme/tokens';

/** All text goes through T. System font for reading; tag, meta and kicker use Baloo Chettan 2. Never below 14 px. */
export function T({ v = 'body', color = C.ink, style, ...p }: TextProps & { v?: TypeStyle; color?: string; style?: StyleProp<TextStyle> }) {
  const t = TYPE[v] as (typeof TYPE)[TypeStyle] & { accent?: keyof typeof ACCENT_FONT; spacing?: number };
  const face: TextStyle = t.accent
    ? { fontFamily: ACCENT_FONT[t.accent] + FALLBACK }
    : { fontFamily: SYSTEM_FONT, fontWeight: t.weight };
  return <Text {...p} style={[face, { fontSize: t.size, lineHeight: t.line, letterSpacing: t.spacing ?? 0, color }, style]} />;
}

/** Icons are decorative; the control around them carries the label. */
export function Icon({ name, size = 20, color = C.ink }: { name: keyof typeof Ionicons.glyphMap; size?: number; color?: string }) {
  return <Ionicons name={name} size={size} color={color} aria-hidden importantForAccessibility="no" />;
}
