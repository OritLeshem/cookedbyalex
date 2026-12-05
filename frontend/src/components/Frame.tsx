import Box, { type BoxProps } from '@mui/material/Box';

interface FrameProps extends BoxProps {
  tone?: 'paper' | 'transparent';
  /** Lets a frame render as a link, a form, a section… */
  component?: React.ElementType;
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
}

/**
 * A card: a panel of paper, no outline.
 *
 * The business card has a hairline rectangle with a second rule set inside it.
 * Both were drawn here at first, but repeated across every card on every page
 * they read as clutter rather than as a detail. The cards are now told apart
 * from the page by their paper alone.
 */
export default function Frame({
  tone = 'paper',
  children,
  sx,
  ...rest
}: FrameProps) {
  return (
    <Box
      {...rest}
      sx={{
        position: 'relative',
        backgroundColor: tone === 'paper' ? 'background.paper' : 'transparent',
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
