import { Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BRAND, PALETTE } from '../brand';
import { ABOUT } from '../content';
import { fonts } from '../theme';
import Portrait from '../components/Portrait';
import Seo from '../components/Seo';
import { PAGE_SEO, breadcrumbJsonLd } from '../seo';

export default function AboutPage() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Seo
        {...PAGE_SEO.about}
        type="profile"
        jsonLd={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />
      <Container maxWidth="md">
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '0.9fr 1.1fr' },
            gap: { xs: 5, md: 8 },
            alignItems: 'center',
          }}
        >
          <Portrait
            alt="Alex, the chef behind Cooked by Alex, in the kitchen"
            sx={{ transform: { md: 'rotate(-1.2deg)' } }}
          />

          <Box>
            <Typography variant="caption" component="p" sx={{ mb: 2 }}>
              About
            </Typography>
            <Typography
              component="h1"
              sx={{
                fontFamily: fonts.SCRIPT,
                fontSize: 'clamp(2.4rem, 6vw, 3.6rem)',
                lineHeight: 1.2,
                m: 0,
                mb: 3,
              }}
            >
              {ABOUT.heading}
            </Typography>

            <Stack spacing={2.5}>
              {ABOUT.paragraphs.map((p) => (
                <Typography key={p.slice(0, 24)}>{p}</Typography>
              ))}
            </Stack>

            <Typography
              sx={{
                fontFamily: fonts.SCRIPT,
                fontSize: '2.4rem',
                mt: 4,
                color: 'text.primary',
              }}
            >
              {ABOUT.signature}
            </Typography>

            {/* A quiet close. The footer below carries the contact details,
                so this does not repeat them. */}
            <Box sx={{ mt: 5, pt: 4, borderTop: `1px solid ${PALETTE.ruleSoft}` }}>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5 }}>
                Cooking in {BRAND.serviceAreaShort}.
              </Typography>
              <Button component={RouterLink} to="/contact" variant="contained">
                Get in touch
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
