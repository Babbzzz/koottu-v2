// Koottu v2 design tokens, from the v2 design system (tokens.json v4).
// Colours, type, spacing, radii and shadows come only from here.
import { Platform } from 'react-native';

export const C = {
  canvas: '#FFFFFF',
  surface: '#F6F4F1',
  sunken: '#EEEBE6',
  line: '#E3DFD9',
  ink: '#16141A',
  ink2: '#45414D',
  ink3: '#66616E',
  join: '#5E3AE6', // was "attend"; also the logo purple
  joinDeep: '#4523C9',
  joinTint: '#F2EEFF',
  host: '#0E6E61',
  hostDeep: '#0A5248',
  hostTint: '#E3F4F0',
  explore: '#A84F00', // was "nearby" (deals)
  exploreDeep: '#7E3B00',
  exploreTint: '#FFF1E0',
  pop: '#C6F25C',
  sun: '#FFB547',
  night: '#16141A',
  night2: '#2A2730',
  nightInk2: '#B9B4C0',
  nightLine: '#6E6878',
  safety: '#C42F37',
  success: '#12784C',
  white: '#FFFFFF',
} as const;

export type Mode = 'join' | 'host' | 'explore';
export const MODE: Record<Mode, { color: string; deep: string; tint: string; label: string; icon: string }> = {
  join: { color: C.join, deep: C.joinDeep, tint: C.joinTint, label: 'Join', icon: 'people' },
  host: { color: C.host, deep: C.hostDeep, tint: C.hostTint, label: 'Host', icon: 'flag' },
  explore: { color: C.explore, deep: C.exploreDeep, tint: C.exploreTint, label: 'Explore', icon: 'pricetag' },
};

export const FONT_FAMILY = {
  regular: 'BalooChettan2_400Regular',
  medium: 'BalooChettan2_500Medium',
  semibold: 'BalooChettan2_600SemiBold',
  bold: 'BalooChettan2_700Bold',
  heavy: 'BalooChettan2_800ExtraBold',
} as const;
export const FALLBACK = Platform.select({ web: ', system-ui, -apple-system, Roboto, sans-serif', default: '' });

export const TYPE = {
  display: { size: 34, line: 40, w: 'heavy' },
  title: { size: 26, line: 32, w: 'heavy' },
  heading: { size: 20, line: 26, w: 'bold' },
  subhead: { size: 17, line: 24, w: 'bold' },
  body: { size: 16, line: 24, w: 'regular' },
  label: { size: 15, line: 20, w: 'semibold' },
  caption: { size: 14, line: 20, w: 'medium' }, // never smaller than 14
} as const;
export type TypeStyle = keyof typeof TYPE;

export const S = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40 } as const;
export const R = { sm: 10, md: 16, lg: 24, xl: 32, pill: 999 } as const;
export const SIZE = { tap: 44, button: 52, pin: 40 } as const;
export const BORDER = { control: 2, card: 1.5, selected: 2 } as const;

export const SHADOW = {
  1: { boxShadow: '0px 1px 2px rgba(22,20,26,0.06), 0px 4px 12px rgba(22,20,26,0.06)' } as object,
  2: { boxShadow: '0px 8px 28px rgba(22,20,26,0.14)' } as object,
  3: { boxShadow: '0px 16px 48px rgba(22,20,26,0.22)' } as object,
};
