import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { BRAND } from '../brand';
import { fonts } from '../theme';

interface Props {
  size?: number | string;
  showTagline?: boolean;
  align?: 'center' | 'left';
  /** Renders the name as a real heading. Every page needs exactly one h1. */
  headingLevel?: 'h1' | 'h2' | 'h3';
}

/** "Cooked by Alex" in the card's brush script, with the serif tagline beneath. */
export default function Wordmark({
  size = '3rem',
  showTagline = true,
  align = 'center',
  headingLevel,
}: Props) {
  return (
    <Box sx={{ textAlign: align }}>
      <Typography
        component={headingLevel ?? 'span'}
        sx={{
          display: 'block',
          m: 0,
          fontFamily: fonts.SCRIPT,
          fontSize: size,
          lineHeight: 1.15,
          color: 'text.primary',
          // The script sits low on the baseline; nudge it back optically.
          pr: '0.08em',
        }}
      >
        {BRAND.name}
      </Typography>
      {showTagline && (
        <Typography
          component="span"
          sx={{
            display: 'block',
            fontFamily: fonts.DISPLAY,
            fontSize: `calc(${typeof size === 'number' ? `${size}px` : size} * 0.3)`,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'text.secondary',
            mt: 1.25,
          }}
        >
          {BRAND.tagline}
        </Typography>
      )}
    </Box>
  );
}
