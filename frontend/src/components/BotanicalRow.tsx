import Box from '@mui/material/Box';
import { BOTANICALS, type BotanicalProps } from './botanical';

interface Props {
  height?: number;
  gap?: number;
  opacity?: number;
  /** Show only the first n illustrations — useful on narrow screens. */
  count?: number;
  /** Which marks to draw. Defaults to the full cutlery-and-herbs row. */
  marks?: readonly React.ComponentType<BotanicalProps>[];
}

/** The row of cutlery and herbs that anchors the business card. */
export default function BotanicalRow({
  height = 110,
  gap = 3.5,
  opacity = 0.85,
  marks = BOTANICALS,
  count = marks.length,
}: Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        gap,
        color: 'text.primary',
        opacity,
      }}
    >
      {marks.slice(0, count).map((Item, i) => (
        <Item
          key={i}
          height={i % 2 === 0 ? height : height * 0.94}
          sx={{ display: { xs: i > 2 ? 'none' : 'block', sm: 'block' } }}
        />
      ))}
    </Box>
  );
}
