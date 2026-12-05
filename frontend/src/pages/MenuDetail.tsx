import { Link as RouterLink, useParams } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { PALETTE } from '../brand';
import { MENUS } from '../data';
import { KIND_LABEL } from '../labels';
import BotanicalRow from '../components/BotanicalRow';
import Frame from '../components/Frame';
import Section from '../components/Section';
import Seo from '../components/Seo';
import { PAGE_SEO, breadcrumbJsonLd, menuSeo } from '../seo';

export default function MenuDetail() {
  const { slug = '' } = useParams();
  const menu = MENUS.find((m) => m.slug === slug.toLowerCase());

  if (!menu) {
    return (
      <Section maxWidth="sm">
        <Seo {...PAGE_SEO.notFound} />
        <Stack spacing={3} alignItems="center" textAlign="center">
          <Typography variant="h2">We couldn't find that menu</Typography>
          <Typography sx={{ color: 'text.secondary' }}>
            It may have been renamed. All the current plans and menus are here.
          </Typography>
          <Button component={RouterLink} to="/menus" variant="outlined">
            Back to all menus
          </Button>
        </Stack>
      </Section>
    );
  }

  return (
    <Box sx={{ py: { xs: 5, md: 8 } }}>
      <Seo
        {...(menuSeo(menu.slug) ?? PAGE_SEO.menus)}
        jsonLd={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Plans & menus', path: '/menus' },
            { name: menu.title, path: `/menus/${menu.slug}` },
          ]),
        ]}
      />
      <Container maxWidth="md">
        <Button
          component={RouterLink}
          to="/menus"
          startIcon={<ArrowBackIcon sx={{ fontSize: 16 }} />}
          sx={{ mb: 4, px: 0 }}
        >
          All menus
        </Button>

        <Frame sx={{ px: { xs: 3, md: 9 }, py: { xs: 5, md: 8 } }}>
          <Stack spacing={2.5} alignItems="center" textAlign="center">
            <BotanicalRow height={56} gap={2} count={3} opacity={0.6} />
            <Stack direction="row" spacing={1}>
              <Chip label={KIND_LABEL[menu.kind]} size="small" variant="outlined" />
              <Chip label={menu.season} size="small" variant="outlined" />
            </Stack>
            <Typography variant="h1" component="h1" sx={{ fontSize: 'clamp(2.2rem, 5vw, 3.4rem)' }}>
              {menu.title}
            </Typography>
            <Typography variant="subtitle1" sx={{ color: 'text.secondary', maxWidth: 560 }}>
              {menu.blurb}
            </Typography>
          </Stack>

          {menu.imageUrl && (
            <Box
              component="img"
              src={menu.imageUrl}
              alt={menu.imageAlt}
              sx={{
                display: 'block',
                width: '100%',
                aspectRatio: '3 / 2',
                objectFit: 'cover',
                backgroundColor: PALETTE.parchmentDeep,
                mt: { xs: 4, md: 5 },
              }}
            />
          )}

          <Box sx={{ my: { xs: 5, md: 7 }, borderTop: `1px solid ${PALETTE.ruleSoft}` }} />

          <Stack spacing={{ xs: 4, md: 5 }} sx={{ maxWidth: 560, mx: 'auto' }}>
            {menu.courses.map((course) => (
              <Box key={`${course.course}-${course.name}`} sx={{ textAlign: 'center' }}>
                <Typography variant="caption" component="p" sx={{ mb: 1 }}>
                  {course.course}
                </Typography>
                <Typography variant="h3" component="h2" sx={{ fontStyle: 'italic', mb: 1 }}>
                  {course.name}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {course.description}
                </Typography>
              </Box>
            ))}
          </Stack>

          <Box sx={{ mt: { xs: 5, md: 7 }, pt: 4, borderTop: `1px solid ${PALETTE.ruleSoft}` }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={3}
              justifyContent="space-between"
              alignItems="center"
            >
              <Box sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
                <Typography sx={{ fontSize: '1.15rem' }}>
                  {menu.priceFrom
                    ? `From $${menu.priceFrom} ${menu.priceUnit}`
                    : 'Priced for you'}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {menu.minGuests > 1
                    ? `Minimum ${menu.minGuests} guests`
                    : 'Sized to you'}
                  {menu.dietary.length > 0 && ` · ${menu.dietary.join(' · ')}`}
                </Typography>
              </Box>
              <Button
                component={RouterLink}
                to={`/contact?menu=${encodeURIComponent(menu.title)}`}
                variant="contained"
              >
                {menu.kind === 'Meal prep' ? 'Start this plan' : 'Book this menu'}
              </Button>
            </Stack>
          </Box>
        </Frame>

        <Typography variant="body2" sx={{ textAlign: 'center', mt: 4, color: 'text.secondary' }}>
          Final pricing depends on headcount and ingredients, and is always confirmed in writing
          before a booking is held.
        </Typography>
      </Container>
    </Box>
  );
}
