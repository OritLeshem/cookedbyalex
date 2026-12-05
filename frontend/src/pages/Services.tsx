import { Fragment } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { PALETTE } from '../brand';
import { ALSO_AVAILABLE, DIETS, DIET_NOTE, FAQS, PROCESS, WEEKLY } from '../content';
import Frame from '../components/Frame';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import PageHeader from './PageHeader';
import { HERBS } from '../components/botanical';
import Seo from '../components/Seo';
import { PAGE_SEO, breadcrumbJsonLd, faqJsonLd, weeklyServiceJsonLd } from '../seo';
import { fonts } from '../theme';

export default function ServicesPage() {
  return (
    <>
      <Seo
        {...PAGE_SEO.services}
        jsonLd={[
          weeklyServiceJsonLd(),
          faqJsonLd(),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
        ]}
      />
      <PageHeader
        marks={HERBS}
        eyebrow="Services"
        title="One afternoon a week, and dinners are handled"
        intro="Alex's main work is cooking a week of dinners in your own kitchen — the shopping, the cooking and the clean-up included. Private dinners and events carry on alongside, in smaller numbers."
      />

      <Section>
        <Box
          id={WEEKLY.slug}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: { xs: 4, md: 7 },
            alignItems: 'stretch',
          }}
        >
          <Frame sx={{ p: 0, display: 'flex', overflow: 'hidden' }}>
            <Box
              component="img"
              src={WEEKLY.image}
              alt={WEEKLY.imageAlt}
              sx={{
                display: 'block',
                width: '100%',
                height: { xs: 'auto', md: '100%' },
                aspectRatio: { xs: '3 / 2', md: 'auto' },
                minHeight: { md: 360 },
                objectFit: 'cover',
                backgroundColor: PALETTE.parchmentDeep,
              }}
            />
          </Frame>

          <Box>
            <Typography variant="caption" component="p" sx={{ mb: 1.5 }}>
              {WEEKLY.lede}
            </Typography>
            <Typography variant="h2" component="h2" sx={{ mb: 2.5 }}>
              {WEEKLY.title}
            </Typography>
            <Typography sx={{ mb: 3 }}>{WEEKLY.body}</Typography>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 0.75, sm: 3 }}
              sx={{ pt: 2.5, borderTop: `1px solid ${PALETTE.ruleSoft}` }}
            >
              {WEEKLY.points.map((point) => (
                <Typography key={point} variant="caption" component="p">
                  {point}
                </Typography>
              ))}
            </Stack>
          </Box>
        </Box>

        <Box sx={{ mt: { xs: 7, md: 10 }, textAlign: 'center' }}>
          <Typography variant="h2" component="h2" sx={{ mb: 2.5 }}>
            {DIET_NOTE.title}
          </Typography>
          <Typography
            variant="subtitle1"
            sx={{ maxWidth: 640, mx: 'auto', color: 'text.secondary', mb: 3.5 }}
          >
            {DIET_NOTE.body}
          </Typography>
          {/*
            * Set as a line of terms rather than chips. Outlined chips look like
            * buttons, and nothing happens when you press one — ten of them in a
            * row read as a toolbar. As type they read as what they are: a list
            * of the ways Alex cooks.
            */}
          <Typography
            component="p"
            sx={{
              mt: { xs: 3.5, md: 4.5 },
              mx: 'auto',
              maxWidth: 760,
              textAlign: 'center',
              fontFamily: fonts.DISPLAY,
              fontSize: { xs: '0.78rem', md: '0.85rem' },
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              lineHeight: 2.1,
              color: 'text.secondary',
            }}
          >
            {DIETS.map((diet, i) => (
              <Fragment key={diet}>
                {/*
                  * The spaces around the separator matter: two inline elements
                  * with no whitespace between them give the browser nowhere to
                  * break the line, and the row runs off the edge.
                  */}
                {i > 0 && (
                  <Box component="span" aria-hidden sx={{ color: PALETTE.rule }}>
                    {' · '}
                  </Box>
                )}
                <Box component="span" sx={{ whiteSpace: 'nowrap' }}>
                  {diet}
                </Box>
              </Fragment>
            ))}
          </Typography>
        </Box>

        <Box
          sx={{
            mt: { xs: 5, md: 7 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {WEEKLY.includes.map((item) => (
            <Frame key={item.title} sx={{ p: 3.5 }}>
              <Typography variant="h5" component="h3" sx={{ mb: 1.5 }}>
                {item.title}
              </Typography>
              <Typography variant="body2">{item.body}</Typography>
            </Frame>
          ))}
        </Box>

        <Stack alignItems="center" sx={{ mt: { xs: 5, md: 7 } }}>
          <Button component={RouterLink} to="/contact" variant="contained">
            Talk to Alex
          </Button>
        </Stack>
      </Section>

      <Section tone="deep" maxWidth="md">
        <SectionHeading
          eyebrow="Also available"
          title="Dinners, events and lessons"
          intro="These are fitted around the weekly cooking, so the earlier you ask, the more likely your date is still free."
        />
        <Box
          sx={{
            mt: { xs: 5, md: 8 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
          }}
        >
          {ALSO_AVAILABLE.map((service) => (
            <Frame key={service.slug} id={service.slug} sx={{ p: 0, overflow: 'hidden' }}>
              {/* Only Alex's own photographs appear here; a service without one
                  shows as type rather than borrowing a stock picture. */}
              {service.image && (
                <Box
                  component="img"
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  sx={{
                    display: 'block',
                    width: '100%',
                    aspectRatio: '3 / 2',
                    objectFit: 'cover',
                    backgroundColor: PALETTE.parchmentDeep,
                  }}
                />
              )}
              <Box sx={{ p: { xs: 2.5, md: 3 } }}>
                <Typography variant="h4" component="h3" sx={{ mb: 1.5 }}>
                  {service.title}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2.5 }}>
                  {service.body}
                </Typography>
                <Stack direction="row" spacing={2.5} flexWrap="wrap" useFlexGap>
                  {service.points.map((point) => (
                    <Typography key={point} variant="caption" component="p">
                      {point}
                    </Typography>
                  ))}
                </Stack>
              </Box>
            </Frame>
          ))}
        </Box>
      </Section>

      <Section>
        <SectionHeading eyebrow="The process" title="How it actually works" />
        <Box
          sx={{
            mt: { xs: 5, md: 8 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: 4,
          }}
        >
          {PROCESS.map((item) => (
            <Frame key={item.step} sx={{ p: 3.5 }}>
              <Typography variant="caption" component="p" sx={{ mb: 1.5 }}>
                Step {item.step}
              </Typography>
              <Typography variant="h4" component="h3" sx={{ mb: 1.5 }}>
                {item.title}
              </Typography>
              <Typography variant="body2">{item.body}</Typography>
            </Frame>
          ))}
        </Box>
      </Section>

      <Section maxWidth="md">
        <SectionHeading eyebrow="Good to know" title="The questions people ask first" />
        <Box sx={{ mt: { xs: 5, md: 7 } }}>
          {FAQS.map((faq) => (
            <Accordion
              key={faq.q}
              disableGutters
              elevation={0}
              sx={{
                backgroundColor: 'transparent',
                borderTop: `1px solid ${PALETTE.ruleSoft}`,
                '&:last-of-type': { borderBottom: `1px solid ${PALETTE.ruleSoft}` },
                '&::before': { display: 'none' },
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ px: 0, py: 1.5 }}>
                <Typography variant="h5" component="h3">
                  {faq.q}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 0, pb: 3 }}>
                <Typography variant="body2">{faq.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
        <Stack alignItems="center" sx={{ mt: 6 }}>
          <Button component={RouterLink} to="/contact" variant="contained">
            Ask Alex something else
          </Button>
        </Stack>
      </Section>
    </>
  );
}
