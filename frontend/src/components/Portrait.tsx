import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material';
import { PALETTE } from '../brand';
import Frame from './Frame';

interface Props {
  alt: string;
  sx?: SxProps<Theme>;
}

/**
 * Alex's portrait, shown exactly as supplied — no filter, no blur, no crop.
 *
 * The photograph, its 3:4 frame and the part kept if anything ever crops are
 * all fixed here rather than passed in: there is one portrait on this site, in
 * two places, and both want it the same way.
 */
export default function Portrait({ alt, sx }: Props) {
  return (
    <Frame sx={{ p: 0, overflow: 'hidden', backgroundColor: PALETTE.paper, ...sx }}>
      <Box
        component="img"
        src="/brand/alex.png"
        alt={alt}
        sx={{
          display: 'block',
          width: '100%',
          aspectRatio: '3 / 4',
          objectFit: 'cover',
          objectPosition: '50% 30%',
          backgroundColor: PALETTE.parchmentDeep,
        }}
      />
    </Frame>
  );
}
