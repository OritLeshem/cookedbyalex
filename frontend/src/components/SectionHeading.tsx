import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { PALETTE } from '../brand';

interface Props {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: 'center' | 'left';
  id?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'center',
  id,
}: Props) {
  return (
    <Box
      sx={{
        textAlign: align,
        maxWidth: align === 'center' ? 680 : 620,
        mx: align === 'center' ? 'auto' : 0,
      }}
    >
      {eyebrow && (
        <Typography variant="caption" component="p" sx={{ mb: 1.5 }}>
          {eyebrow}
        </Typography>
      )}
      <Typography variant="h2" component="h2" id={id}>
        {title}
      </Typography>
      <Box
        sx={{
          width: 54,
          height: '1px',
          backgroundColor: PALETTE.rule,
          my: 3,
          mx: align === 'center' ? 'auto' : 0,
        }}
      />
      {intro && (
        <Typography variant="subtitle1" sx={{ color: 'text.secondary' }}>
          {intro}
        </Typography>
      )}
    </Box>
  );
}
