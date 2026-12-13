
import { Text, TextProps, StyleProp, TextStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { C, FALLBACK, FONT_FAMILY, TYPE, TypeStyle } from '../theme/tokens';

/** All text goes through T. Baloo Chettan 2, sizes from TYPE, never below 14 px. */
export function T({ v = 'body', color = C.ink, style, ...p }: TextProps & { v?: TypeStyle; color?: string; style?: StyleProp<TextStyle> }) {
  const t = TYPE[v];
  return <Text {...p} style={[{ fontFamily: FONT_FAMILY[t.w] + FALLBACK, fontSize: t.size, lineHeight: t.line, color }, style]} />;
}

/** Icons are decorative; the control around them carries the label. */
export function Icon({ name, size = 20, color = C.ink }: { name: keyof typeof Ionicons.glyphMap; size?: number; color?: string }) {
  return <Ionicons name={name} size={size} color={color} aria-hidden importantForAccessibility="no" />;
}
