import { Link as RouterLink } from 'react-router-dom';
import InstagramIcon from '@mui/icons-material/Instagram';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import PhoneIcon from '@mui/icons-material/Phone';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BRAND, PALETTE } from '../brand';
import { fonts } from '../theme';
import Frame from '../components/Frame';
import PageHeader from './PageHeader';
import Seo from '../components/Seo';
import { PAGE_SEO, breadcrumbJsonLd } from '../seo';

/** What to tell Alex, so the first reply can be a useful one. */
const WHAT_TO_SAY = [
  'How many of you there are',
  'Three dinners a week, or five',
  'Where you are',
  'Any allergies, and how each of you eats',
  'Roughly when you would like to start',
];

interface Channel {
  label: string;
  value: string;
  href: string;
  icon: React.ReactNode;
  note: string;
  external?: boolean;
}

const CHANNELS: Channel[] = [
  {
    label: 'Call or text',
    value: BRAND.phoneDisplay,
    href: `tel:${BRAND.phoneHref}`,
    icon: <PhoneIcon />,
    note: 'The quickest way to get an answer.',
  },
  {
    label: 'Email',
    value: BRAND.email,
    href: `mailto:${BRAND.email}?subject=${encodeURIComponent('Cooking enquiry')}`,
    icon: <MailOutlineIcon />,
    note: 'Best if you have a few details to send.',
  },
  {
    label: 'Instagram',
    value: BRAND.instagramHandle,
    href: BRAND.instagramUrl,
    icon: <InstagramIcon />,
    note: 'See what Alex has been cooking, and message her there.',
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <Seo
        {...PAGE_SEO.contact}
        jsonLd={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <PageHeader
        eyebrow="Get in touch"
        title="Talk to Alex"
        intro="No forms and no waiting on a reply from a website — call her, email her, or send a message on Instagram."
      />

      <Container maxWidth="md" sx={{ py: { xs: 6, md: 9 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {CHANNELS.map((channel) => (
            <Frame
              key={channel.label}
              component="a"
              href={channel.href}
              {...(channel.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              sx={{
                p: { xs: 3, md: 4 },
                textAlign: 'center',
                textDecoration: 'none',
                color: 'inherit',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transition: 'background-color .2s ease, box-shadow .2s ease',
                '&:hover': {
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 2px 18px -8px rgba(21, 19, 15, 0.28)',
                },
              }}
            >
              <Box sx={{ mb: 2, color: 'text.primary', display: 'flex' }}>{channel.icon}</Box>
              <Typography variant="caption" component="p" sx={{ mb: 1.5 }}>
                {channel.label}
              </Typography>
              <Typography
                sx={{
                  fontFamily: fonts.DISPLAY,
                  // Small enough that the email address stays on one line.
                  fontSize: 'clamp(0.95rem, 1.45vw, 1.1rem)',
                  overflowWrap: 'anywhere',
                  mb: 1.5,
                }}
              >
                {channel.value}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {channel.note}
              </Typography>
            </Frame>
          ))}
        </Box>

        <Frame sx={{ mt: { xs: 5, md: 7 }, p: { xs: 3.5, md: 5 } }}>
          <Typography variant="h3" component="h2" sx={{ mb: 2 }}>
            What to tell her
          </Typography>
          <Typography sx={{ color: 'text.secondary', mb: 3 }}>
            A couple of lines is plenty to start. The more of this you can
            include, the more useful Alex's first reply will be.
          </Typography>
          <Box component="ul" sx={{ m: 0, pl: 3 }}>
            {WHAT_TO_SAY.map((item) => (
              <Typography component="li" key={item} sx={{ mb: 1 }}>
                {item}
              </Typography>
            ))}
          </Box>

          <Box sx={{ mt: 4, pt: 3, borderTop: `1px solid ${PALETTE.ruleSoft}` }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Alex cooks across {BRAND.serviceArea}, with no travel charge.
              Nothing is booked and no deposit is taken until she has sent you a
              plan and a price in writing.
            </Typography>
          </Box>
        </Frame>

        <Stack alignItems="center" sx={{ mt: { xs: 5, md: 7 } }}>
          <Button component={RouterLink} to="/menus" variant="outlined">
            See the plans first
          </Button>
        </Stack>

        <Typography variant="body2" sx={{ textAlign: 'center', mt: 4, color: 'text.secondary' }}>
          Prefer to write?{' '}
          <Link href={`mailto:${BRAND.email}`} sx={{ textDecoration: 'underline' }}>
            {BRAND.email}
          </Link>
        </Typography>
      </Container>
    </>
  );
}
