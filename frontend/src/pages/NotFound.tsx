import { Link as RouterLink } from 'react-router-dom';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { fonts } from '../theme';
import BotanicalRow from '../components/BotanicalRow';
import Seo from '../components/Seo';
import { PAGE_SEO } from '../seo';

export default function NotFound() {
  return (
    <Container maxWidth="sm" sx={{ py: { xs: 10, md: 18 } }}>
      <Seo {...PAGE_SEO.notFound} />
      <Stack spacing={4} alignItems="center" textAlign="center">
        <BotanicalRow height={80} gap={3} count={3} />
        <Typography sx={{ fontFamily: fonts.SCRIPT, fontSize: '3rem' }}>
          Nothing on this plate
        </Typography>
        <Typography sx={{ color: 'text.secondary' }}>
          That page has been cleared away. The menus are still where you left them.
        </Typography>
        <Button component={RouterLink} to="/" variant="outlined">
          Back to the start
        </Button>
      </Stack>
    </Container>
  );
}
