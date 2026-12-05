import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { PALETTE } from '../brand';
import BotanicalRow from '../components/BotanicalRow';
import type { BotanicalProps } from '../components/botanical';

interface Props {
  eyebrow: string;
  title: string;
  intro?: string;
  /** Override the marks above the title — see HERBS in components/botanical. */
  marks?: readonly React.ComponentType<BotanicalProps>[];
}

export default function PageHeader({ eyebrow, title, intro, marks }: Props) {
  return (
    <Box
      component="header"
      sx={{
        pt: { xs: 6, md: 9 },
        pb: { xs: 6, md: 8 },
        borderBottom: `1px solid ${PALETTE.ruleSoft}`,
      }}
    >
      <Container maxWidth="md">
        <Stack spacing={3} alignItems="center" textAlign="center">
          <BotanicalRow height={60} gap={2.5} count={3} opacity={0.65} marks={marks} />
          <Typography variant="caption" component="p">
            {eyebrow}
          </Typography>
          <Typography variant="h1" component="h1" sx={{ mt: '0 !important' }}>
            {title}
          </Typography>
          {intro && (
            <Typography variant="subtitle1" sx={{ color: 'text.secondary', maxWidth: 620 }}>
              {intro}
            </Typography>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
