// components/TrimmedImage.tsx
// Drop-in replacement for next/image on small, fixed-size images.
//
// Why: when `sizes` contains only px values (e.g. "(max-width: 640px) 128px,
// 208px"), next/image emits EVERY configured width in srcset (16 entries,
// 16w … 3840w). On the homepage that was ~240 KB of raw HTML across ~130
// thumbnails. Only a handful of those widths can ever be chosen.
//
// What: render through getImageProps() (same optimizer URLs, loading,
// decoding, style) and keep only the candidates between
//   smallest width >= min(px) * 1   and   smallest width >= max(px) * 3.
// For any device pixel ratio from 1 to 3 the browser picks exactly the same
// file as before. `sizes` with vw units is left untouched.
//
// Works in Server and Client Components (no hooks).
import { getImageProps, type ImageProps } from 'next/image';

const PX_VALUE = /(\d+(?:\.\d+)?)px/g;
const MIN_DPR = 1;
const MAX_DPR = 3;

type Candidate = { url: string; w: number };

function parseSrcSet(srcSet: string): Candidate[] {
  return srcSet.split(', ').map((entry) => {
    const i = entry.lastIndexOf(' ');
    return { url: entry.slice(0, i), w: parseInt(entry.slice(i + 1), 10) };
  });
}

/** Returns the trimmed candidate list, or null when trimming does not apply. */
export function trimCandidates(
  srcSet: string | undefined,
  sizes: string | undefined
): Candidate[] | null {
  if (!srcSet || !sizes || /vw/.test(sizes) || !/\d+w$/.test(srcSet)) return null;
  // Slot widths only: drop media conditions such as "(max-width: 640px)",
  // whose px values are viewport breakpoints, not image widths.
  const slots = sizes.replace(/\([^)]*\)/g, '');
  const px = [...slots.matchAll(PX_VALUE)].map((m) => parseFloat(m[1]));
  if (px.length === 0) return null;

  const all = parseSrcSet(srcSet).sort((a, b) => a.w - b.w);
  const pick = (needed: number) => (all.find((c) => c.w >= needed) ?? all[all.length - 1]).w;
  const lo = pick(Math.min(...px) * MIN_DPR);
  const hi = pick(Math.max(...px) * MAX_DPR);
  return all.filter((c) => c.w >= lo && c.w <= hi);
}

export default function TrimmedImage({ onError, onLoad, ...rest }: ImageProps) {
  const { props } = getImageProps(rest);
  const kept = trimCandidates(props.srcSet, props.sizes);
  const srcSet = kept ? kept.map((c) => `${c.url} ${c.w}w`).join(', ') : props.srcSet;
  // Fallback src = largest kept candidate (next/image defaults to the 3840w URL).
  const src = kept && kept.length > 0 ? kept[kept.length - 1].url : props.src;

  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...props} src={src} srcSet={srcSet} onError={onError} onLoad={onLoad} />;
}
