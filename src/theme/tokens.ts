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
  successTint: '#E6F4EC',
  map: '#ECE8E1',
  white: '#FFFFFF',
} as const;

export type Mode = 'join' | 'host' | 'explore';
export const MODE: Record<Mode, { color: string; deep: string; tint: string; label: string; icon: string }> = {
  join: { color: C.join, deep: C.joinDeep, tint: C.joinTint, label: 'Join', icon: 'people' },
  host: { color: C.host, deep: C.hostDeep, tint: C.hostTint, label: 'Host', icon: 'flag' },
  explore: { color: C.explore, deep: C.exploreDeep, tint: C.exploreTint, label: 'Explore', icon: 'pricetag' },
};

// Font pair (15 Dec): the phone's own font for everything people read, Baloo Chettan 2
// only for small accents (tags, dates, subtitles, "By host").
export const SYSTEM_FONT = Platform.select({ web: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif', default: undefined });
export const ACCENT_FONT = {
  medium: 'BalooChettan2_500Medium',
  semibold: 'BalooChettan2_600SemiBold',
  bold: 'BalooChettan2_700Bold',
} as const;
export const FALLBACK = Platform.select({ web: ', system-ui, sans-serif', default: '' });

type Face = { size: number; line: number; weight: '400' | '500' | '600' | '700' | '800'; accent?: keyof typeof ACCENT_FONT; spacing?: number };
export const TYPE = {
  display: { size: 28, line: 34, weight: '800', spacing: -0.4 },
  title: { size: 22, line: 28, weight: '700', spacing: -0.3 },
  heading: { size: 17, line: 22, weight: '700', spacing: -0.2 },
  subhead: { size: 15, line: 20, weight: '600' },
  body: { size: 15, line: 22, weight: '400' },
  label: { size: 15, line: 20, weight: '600' },
  caption: { size: 14, line: 18, weight: '400' }, // never smaller than 14
  // Baloo accents
  tag: { size: 14, line: 18, weight: '600', accent: 'semibold' },
  meta: { size: 14, line: 18, weight: '500', accent: 'medium' },
  kicker: { size: 15, line: 20, weight: '700', accent: 'bold' },
} as const satisfies Record<string, Face>;
export type TypeStyle = keyof typeof TYPE;

export const S = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40 } as const;
export const R = { xs: 8, sm: 12, md: 16, lg: 20, xl: 28, pill: 999 } as const;
export const SIZE = { tap: 44, button: 52, chip: 36, pin: 36, thumb: 56, fab: 52 } as const;
export const BORDER = { control: 2, card: 1.5, selected: 2 } as const;

export const SHADOW = {
  1: { boxShadow: '0px 1px 2px rgba(22,20,26,0.06), 0px 4px 12px rgba(22,20,26,0.06)' } as object,
  2: { boxShadow: '0px 8px 28px rgba(22,20,26,0.14)' } as object,
  3: { boxShadow: '0px 16px 48px rgba(22,20,26,0.22)' } as object,
};
