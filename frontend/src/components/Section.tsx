import Box, { type BoxProps } from '@mui/material/Box';
import Container from '@mui/material/Container';
import { PALETTE } from '../brand';

interface Props extends BoxProps {
  tone?: 'default' | 'deep' | 'ink';
  maxWidth?: 'sm' | 'md' | 'lg';
}

export default function Section({
  tone = 'default',
  maxWidth = 'lg',
  children,
  sx,
  ...rest
}: Props) {
  const background =
    tone === 'deep' ? PALETTE.parchmentDeep : tone === 'ink' ? PALETTE.ink : 'transparent';
  return (
    <Box
      component="section"
      {...rest}
      sx={{
        py: { xs: 8, md: 13 },
        backgroundColor: background,
        color: tone === 'ink' ? PALETTE.parchment : 'text.primary',
        ...sx,
      }}
    >
      <Container maxWidth={maxWidth}>{children}</Container>
    </Box>
  );
}
