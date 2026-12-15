// Data-light photos. We ask Unsplash's image CDN for the exact size we draw (rounded up to a
// few fixed widths so caches hit), at quality 60, in WebP or AVIF when the phone supports it.
// The dominant colour fills the box until the photo arrives. See docs/PHOTOS.md.
import { Dimensions, Image, ImageStyle, PixelRatio, StyleProp, View, ViewStyle } from 'react-native';
import type { Photo as P } from '../api/types';

const WIDTHS = [160, 320, 480, 720, 960];
export function photoUrl(p: P, width: number, height?: number) {
  const px = Math.min(PixelRatio.get(), 2) * width;
  const w = WIDTHS.find((x) => x >= px) ?? WIDTHS[WIDTHS.length - 1];
  const h = height ? `&h=${Math.round((w / width) * height)}` : '';
  return `https://images.unsplash.com/${p.id}?w=${w}${h}&q=60&auto=format&fit=crop`;
}

/** A photo in a box. Decorative unless `label` is given; the card around it carries the words. */
export function Photo({ p, width, height, style, label }: { p: P; width?: number; height: number; style?: StyleProp<ViewStyle>; label?: string }) {
  const w = width ?? Math.min(Dimensions.get('window').width, 480);
  return (
    <View style={[{ width: width ?? '100%', height, backgroundColor: p.color, overflow: 'hidden' }, style]}>
      <Image source={{ uri: photoUrl(p, w, height), cache: 'force-cache' }} style={{ width: '100%', height: '100%' } as ImageStyle}
        resizeMode="cover" accessibilityIgnoresInvertColors alt={label ?? ''} accessible={!!label} accessibilityLabel={label} />
    </View>
  );
}
