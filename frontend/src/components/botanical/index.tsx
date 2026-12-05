import type { SxProps, Theme } from '@mui/material';
import Box from '@mui/material/Box';

export interface BotanicalProps {
  /** Rendered height in px (or any CSS length). Width follows the aspect ratio. */
  height?: number | string;
  strokeWidth?: number;
  sx?: SxProps<Theme>;
  title?: string;
}

const VIEW = '0 0 40 160';

function Svg({
  height = 120,
  strokeWidth = 1.5,
  sx,
  title,
  children,
}: BotanicalProps & { children: React.ReactNode }) {
  return (
    <Box
      component="svg"
      viewBox={VIEW}
      role={title ? 'img' : 'presentation'}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      sx={{
        height,
        width: 'auto',
        display: 'block',
        color: 'inherit',
        flexShrink: 0,
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        ...sx,
      }}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </Box>
  );
}

/**
 * A pointed leaf (a lens shape) from base A to tip B, bulging symmetrically
 * either side of its own axis — so leaves stay leaf-shaped at any angle.
 */
function leafPath(ax: number, ay: number, bx: number, by: number, bulge = 0.3): string {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  const mx = (ax + bx) / 2;
  const my = (ay + by) / 2;
  const nx = -dy / len;
  const ny = dx / len;
  const b = len * bulge;
  return [
    `M${ax.toFixed(1)} ${ay.toFixed(1)}`,
    `Q${(mx + nx * b).toFixed(1)} ${(my + ny * b).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`,
    `Q${(mx - nx * b).toFixed(1)} ${(my - ny * b).toFixed(1)} ${ax.toFixed(1)} ${ay.toFixed(1)}`,
    'Z',
  ].join(' ');
}

/** Dinner fork — four tines over a long tapered handle. */
export function Fork(props: BotanicalProps) {
  const tines = [11, 17, 23, 29];
  return (
    <Svg title="Fork" {...props}>
      {tines.map((x) => (
        <path key={x} d={`M${x} 14 L${x} 44`} />
      ))}
      <path d="M11 44 C11 54 17 56 18 62 L18 146 C18 150 22 150 22 146 L22 62 C23 56 29 54 29 44" />
      <path d="M20 58 L20 44" opacity={0.5} />
    </Svg>
  );
}

/** Table knife — rounded blade, bolster, tapered handle. */
export function Knife(props: BotanicalProps) {
  return (
    <Svg title="Knife" {...props}>
      <path d="M20 10 C26 18 28 30 28 46 L28 72 L13 72 L13 46 C13 30 15 18 20 10 Z" />
      <path d="M20 18 L20 68" opacity={0.4} />
      <path d="M13 76 L28 76" />
      <path d="M14 80 L27 80" />
      <path d="M15 84 C15 112 16 132 17 146 C17 150 24 150 24 146 C25 132 26 112 26 84 Z" />
    </Svg>
  );
}

/** Rosemary — upright woody stem with long, fine, angled needles. */
export function Rosemary(props: BotanicalProps) {
  const rows = Array.from({ length: 19 }, (_, i) => 22 + i * 6.8);
  return (
    <Svg strokeWidth={1.1} title="Rosemary" {...props}>
      <path d="M20 152 C19 112 19 56 20 12" />
      {rows.map((y, i) => {
        // Needles shorten and tighten towards the growing tip.
        const t = i / (rows.length - 1);
        const len = 9 + (1 - t) * 8;
        const lift = len * 0.72;
        const reach = len * 0.78;
        return (
          <g key={y}>
            <path d={`M20 ${y} C ${20 - reach * 0.4} ${(y - lift * 0.25).toFixed(1)} ${(20 - reach * 0.8).toFixed(1)} ${(y - lift * 0.6).toFixed(1)} ${(20 - reach).toFixed(1)} ${(y - lift).toFixed(1)}`} />
            <path d={`M20 ${y + 1.6} C ${20 + reach * 0.4} ${(y + 1.6 - lift * 0.25).toFixed(1)} ${(20 + reach * 0.8).toFixed(1)} ${(y + 1.6 - lift * 0.6).toFixed(1)} ${(20 + reach).toFixed(1)} ${(y + 1.6 - lift).toFixed(1)}`} />
          </g>
        );
      })}
      <path d="M20 12 C18.5 8 19.2 5 20 3" />
      <path d="M20 12 C21.5 8 20.8 5 20 3" />
    </Svg>
  );
}

/** Basil — paired, veined leaves on an upright stem. */
export function Basil(props: BotanicalProps) {
  const pairs = [
    { y: 138, w: 20, h: 26 },
    { y: 104, w: 18, h: 25 },
    { y: 72, w: 15, h: 22 },
    { y: 44, w: 11, h: 17 },
  ];
  return (
    <Svg strokeWidth={1.2} title="Basil" {...props}>
      <path d="M20 154 C19 120 19 70 20 30" />
      {pairs.map(({ y, w, h }) => (
        <g key={y}>
          {[-1, 1].map((dir) => {
            const tipX = 20 + dir * w;
            const tipY = y - h;
            return (
              <g key={dir}>
                <path d={leafPath(20, y, tipX, tipY, 0.34)} />
                <path d={`M20 ${y} Q${20 + dir * w * 0.45} ${y - h * 0.62} ${tipX} ${tipY}`} opacity={0.4} />
              </g>
            );
          })}
        </g>
      ))}
      {/* Crown */}
      <path d={leafPath(20, 30, 13, 12, 0.3)} />
      <path d={leafPath(20, 30, 27, 12, 0.3)} />
      <path d={leafPath(20, 26, 20, 6, 0.26)} />
    </Svg>
  );
}

/**
 * Thyme — a leafy sprig on a softly curved stem.
 *
 * Two earlier attempts failed for the same reason: thyme's real leaves are so
 * small and so many that drawn faithfully they turn into texture, and the mark
 * read as a thinner rosemary rather than a plant of its own.
 *
 * The drawing is only about 11px wide at the size it is used, so a leaf has to
 * be a third of the viewBox before it has any shape at all. Hence eight medium
 * pairs: fewer and longer than real thyme, but still visibly denser and
 * narrower than basil's four broad pairs, and nothing like rosemary's needles.
 */
export function Thyme(props: BotanicalProps) {
  const rows = Array.from({ length: 8 }, (_, i) => 140 - i * 15.6);
  /** The stem's gentle lean, so the leaves sit on a curve like the others. */
  const stemX = (y: number) => 20 + Math.sin((150 - y) / 150 * Math.PI) * 1.6;
  return (
    <Svg strokeWidth={1.2} title="Thyme" {...props}>
      <path d="M20 154 C21.4 122 21.6 70 20 22" />
      {rows.map((y, i) => {
        const t = i / (rows.length - 1);
        const reach = 13.4 - t * 6;
        const lift = reach * 0.7;
        const x = stemX(y);
        return (
          <g key={y}>
            <path d={leafPath(x, y, x - reach, y - lift, 0.6)} />
            <path d={leafPath(x, y, x + reach, y - lift, 0.6)} />
          </g>
        );
      })}
      <path d={leafPath(20, 22, 20, 10, 0.5)} />
    </Svg>
  );
}

export const BOTANICALS = [Fork, Rosemary, Basil, Thyme, Knife] as const;

/** The herbs on their own, for pages where cutlery is the wrong note. */
export const HERBS = [Rosemary, Basil, Thyme] as const;
