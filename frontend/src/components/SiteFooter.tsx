import { Link as RouterLink } from 'react-router-dom';
import InstagramIcon from '@mui/icons-material/Instagram';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import PhoneIcon from '@mui/icons-material/Phone';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BRAND, PALETTE } from '../brand';
import BotanicalRow from './BotanicalRow';
import Wordmark from './Wordmark';

export default function SiteFooter() {
  return (
    <Box
      component="footer"
      sx={{ backgroundColor: PALETTE.parchmentDeep, pt: { xs: 8, md: 11 }, pb: 5 }}
    >
      <Container maxWidth="md">
        <Stack spacing={4} alignItems="center" textAlign="center">
          <BotanicalRow height={72} gap={2.5} opacity={0.7} />
          <Wordmark size="2.8rem" />

          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={{ xs: 1.5, sm: 4 }}
            alignItems="center"
            sx={{ fontSize: '1.02rem' }}
          >
            <Link
              href={`mailto:${BRAND.email}`}
              sx={{ display: 'flex', alignItems: 'center', gap: 1, '&:hover': { opacity: 0.7 } }}
            >
              <MailOutlineIcon sx={{ fontSize: 18 }} /> {BRAND.email}
            </Link>
            <Box sx={{ display: { xs: 'none', sm: 'block' }, width: '1px', height: 18, backgroundColor: PALETTE.rule }} />
            <Link
              href={`tel:${BRAND.phoneHref}`}
              sx={{ display: 'flex', alignItems: 'center', gap: 1, '&:hover': { opacity: 0.7 } }}
            >
              <PhoneIcon sx={{ fontSize: 17 }} /> {BRAND.phoneDisplay}
            </Link>
            <Box sx={{ display: { xs: 'none', sm: 'block' }, width: '1px', height: 18, backgroundColor: PALETTE.rule }} />
            <Link
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ display: 'flex', alignItems: 'center', gap: 1, '&:hover': { opacity: 0.7 } }}
            >
              <InstagramIcon sx={{ fontSize: 18 }} /> {BRAND.instagramHandle}
            </Link>
          </Stack>

          <Typography variant="caption" component="p" sx={{ pt: 2 }}>
            {BRAND.serviceAreaShort}
          </Typography>

          <Stack
            direction="row"
            spacing={{ xs: 2, sm: 3 }}
            flexWrap="wrap"
            useFlexGap
            sx={{
              pt: 4,
              borderTop: `1px solid ${PALETTE.rule}`,
              width: '100%',
              justifyContent: 'center',
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              © {new Date().getFullYear()} {BRAND.name}
            </Typography>
            <Link
              component={RouterLink}
              to="/privacy"
              sx={{
                fontSize: '0.9rem',
                color: 'text.secondary',
                '&:hover': { color: 'text.primary', textDecoration: 'underline' },
              }}
            >
              Privacy &amp; terms
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
