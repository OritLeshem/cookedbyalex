import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { BRAND, PALETTE } from '../brand';
import { ALSO_AVAILABLE, DIETS, DIET_NOTE, PROCESS, WEEKLY } from '../content';
import { FEATURED_MENUS } from '../data';
import { fonts } from '../theme';
import BotanicalRow from '../components/BotanicalRow';
import Frame from '../components/Frame';
import MenuCard from '../components/MenuCard';
import Portrait from '../components/Portrait';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import Seo from '../components/Seo';
import { PAGE_SEO, websiteJsonLd } from '../seo';

/**
 * The hero.
 *
 * Hierarchy, in three steps: a short title at real scale, the promise beneath
 * it as a subhead, then the photograph full width.
 *
 * The reference this follows (Monarch Culinary) works because of scale and
 * emptiness — one short title, very large, then a photograph. An earlier
 * version set the whole promise sentence as the title, which is 24 words: too
 * long to be monumental and too large to be read as a subhead, so it sat
 * between the two and no arrangement of it ever looked designed. Splitting it
 * into a title and a subhead gives the page something to be big about.
 */
function Hero() {
  return (
    <Box component="header">
      <Box sx={{ px: { xs: 3, md: 6 }, pt: { xs: 7, md: 10 }, pb: { xs: 6, md: 8 } }}>
        <Container maxWidth="md">
          <Stack spacing={{ xs: 3, md: 4 }} alignItems="center" textAlign="center">
            <Typography
              component="h1"
              sx={{
                m: 0,
                fontFamily: fonts.DISPLAY,
                fontSize: 'clamp(1.85rem, 3.6vw, 2.9rem)',
                fontWeight: 400,
                lineHeight: 1.18,
                letterSpacing: '-0.005em',
              }}
            >
              {BRAND.promise}
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 0.5 }}>
              <Button component={RouterLink} to="/contact" variant="contained">
                Talk to Alex
              </Button>
              <Button component={RouterLink} to="/menus" variant="outlined">
                See the plans
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Box
        component="img"
          src="/services/meal-prep.jpg"
        alt="Six glass containers of a week of dinners cooked by Alex — salmon with lemon, chicken stir-fry, roasted potatoes with broccoli, stuffed peppers, rice and a green salad"
        sx={{
          display: 'block',
          width: '100%',
          height: { xs: 300, md: 'min(52vh, 520px)' },
          objectFit: 'cover',
          objectPosition: 'center 78%',
        }}
      />
    </Box>
  );
}

function Services() {
  return (
    <Section tone="deep">
      <SectionHeading
        eyebrow="What Alex does"
        title="A chef in your kitchen"
        intro="Alex plans the week with you, buys every ingredient herself, and cooks it all in one afternoon in your own kitchen — then leaves a week of dinners in your fridge, portioned and labelled, built around exactly how you eat."
      />

      {/* The weekly service, given the room it earns. */}
      <Frame sx={{ mt: { xs: 6, md: 9 }, p: 0, overflow: 'hidden' }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1.15fr' },
            /* No gap: the photograph runs to the card's edges and the text
             * column carries the padding instead. */
            gap: 0,
            alignItems: 'stretch',
          }}
        >
          <Box
            component="img"
            src={WEEKLY.image}
            alt={WEEKLY.imageAlt}
            loading="lazy"
            sx={{
              display: 'block',
              width: '100%',
              // Fills the panel on desktop; keeps a sane shape on phones.
              height: { xs: 'auto', md: '100%' },
              aspectRatio: { xs: '3 / 2', md: 'auto' },
              minHeight: { md: 420 },
              objectFit: 'cover',
              backgroundColor: PALETTE.parchmentDeep,
            }}
          />

          <Box sx={{ px: { xs: 3, md: 5 }, py: { xs: 4, md: 5 } }}>
            <Typography variant="caption" component="p" sx={{ mb: 1.5 }}>
              {WEEKLY.lede}
            </Typography>
            <Typography variant="h2" component="h3" sx={{ mb: 2 }}>
              {WEEKLY.title}
            </Typography>
            <Typography sx={{ mb: 3.5 }}>{WEEKLY.body}</Typography>

            <Stack spacing={2.5} sx={{ mb: 3.5 }}>
              {WEEKLY.includes.map((item) => (
                <Box key={item.title}>
                  <Typography
                    component="span"
                    sx={{
                      display: 'block',
                      fontSize: '0.68rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'text.secondary',
                      mb: 0.5,
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography variant="body2">{item.body}</Typography>
                </Box>
              ))}
              <Box>
                <Typography
                  component="span"
                  sx={{
                    display: 'block',
                    fontSize: '0.68rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'text.secondary',
                    mb: 0.5,
                  }}
                >
                  {DIET_NOTE.title}
                </Typography>
                <Typography variant="body2">
                  {DIETS.slice(0, 6).join(', ')} — or several of them at one table.
                </Typography>
              </Box>
            </Stack>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 0.75, sm: 3 }}
              sx={{ pt: 2.5, borderTop: `1px solid ${PALETTE.ruleSoft}`, mb: 3.5 }}
            >
              {WEEKLY.points.map((point) => (
                <Typography key={point} variant="caption" component="p">
                  {point}
                </Typography>
              ))}
            </Stack>

            <Button component={RouterLink} to="/contact" variant="contained">
              Talk to Alex
            </Button>
          </Box>
        </Box>
      </Frame>

      {/* Everything else, deliberately quieter. */}
      <Box sx={{ mt: { xs: 7, md: 10 } }}>
        <Typography
          variant="caption"
          component="p"
          sx={{ textAlign: 'center', mb: 4 }}
        >
          Also available
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: { xs: 3, md: 4 },
            maxWidth: 840,
            mx: 'auto',
          }}
        >
          {ALSO_AVAILABLE.map((service) => (
            <Box
              key={service.slug}
              sx={{ borderTop: `1px solid ${PALETTE.rule}`, pt: 3 }}
            >
              <Typography variant="h4" component="h3" sx={{ mb: 1.5 }}>
                {service.title}
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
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
          ))}
        </Box>
      </Box>

      <Stack alignItems="center" sx={{ mt: { xs: 5, md: 7 } }}>
        <Button component={RouterLink} to="/services" endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}>
          How it all works
        </Button>
      </Stack>
    </Section>
  );
}

function FeaturedMenus() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Weekly plans"
        title="Three dinners a week, or five"
        intro="Plus the lunches and sauces if you want them. Every plan is priced for you after a conversation — never a fixed package, and always confirmed in writing before anything is booked."
      />
      <Box
        sx={{
          mt: { xs: 6, md: 9 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          gap: { xs: 3, md: 4 },
        }}
      >
        {FEATURED_MENUS.map((menu) => (
          <MenuCard key={menu.slug} menu={menu} compact />
        ))}
      </Box>
      <Stack alignItems="center" sx={{ mt: { xs: 5, md: 7 } }}>
        <Button component={RouterLink} to="/menus" variant="outlined">
          All plans & menus
        </Button>
      </Stack>
    </Section>
  );
}

function Process() {
  return (
    <Section tone="ink">
      <Box sx={{ textAlign: 'center', maxWidth: 680, mx: 'auto' }}>
        <Typography variant="caption" component="p" sx={{ color: PALETTE.rule, mb: 1.5 }}>
          How it works
        </Typography>
        <Typography variant="h2" sx={{ color: PALETTE.parchment }}>
          Four steps, and three of them are Alex's
        </Typography>
      </Box>
      <Box
        sx={{
          mt: { xs: 6, md: 9 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
          gap: { xs: 4, md: 5 },
        }}
      >
        {PROCESS.map((item) => (
          <Box key={item.step}>
            <Typography
              sx={{
                fontFamily: fonts.DISPLAY,
                fontSize: '2.6rem',
                fontWeight: 300,
                color: PALETTE.rule,
                lineHeight: 1,
                mb: 2,
              }}
            >
              {item.step}
            </Typography>
            <Box sx={{ width: 28, height: '1px', backgroundColor: 'rgba(247,243,234,0.4)', mb: 2.5 }} />
            <Typography variant="h4" component="h3" sx={{ color: PALETTE.parchment, mb: 1.5 }}>
              {item.title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(247,243,234,0.78)' }}>
              {item.body}
            </Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}

function MeetAlex() {
  return (
    <Section>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '0.85fr 1.15fr' },
          gap: { xs: 5, md: 8 },
          alignItems: 'center',
        }}
      >
        <Portrait alt="Alex, the chef behind Cooked by Alex, in the kitchen" />
        <Box>
          <Typography variant="caption" component="p" sx={{ mb: 2 }}>
            The chef
          </Typography>
          <Typography sx={{ fontFamily: fonts.SCRIPT, fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', mb: 3 }}>
            Hello — I'm Alex.
          </Typography>
          <Typography sx={{ mb: 2.5 }}>
            I cook for people in their own homes — in your kitchen, with your music on, while the
            people you invited get to stay at the table.
          </Typography>
          <Typography sx={{ mb: 3.5, color: 'text.secondary' }}>
            Every menu is built around the table it's cooked for: the allergies, the picky eater,
            the one who only wants the potatoes.
          </Typography>
          <Button component={RouterLink} to="/about" variant="outlined">
            More about Alex
          </Button>
        </Box>
      </Box>
    </Section>
  );
}

function ClosingCta() {
  return (
    <Section tone="deep" maxWidth="md">
      <Frame sx={{ p: { xs: 4, md: 7 }, textAlign: 'center' }}>
        <Stack spacing={3} alignItems="center">
          <BotanicalRow height={64} gap={2} count={3} opacity={0.6} />
          <Typography variant="h2">Want your week cooked?</Typography>
          <Typography variant="subtitle1" sx={{ color: 'text.secondary', maxWidth: 520 }}>
            Tell Alex how many of you there are, what you love and what nobody will touch. She'll
            come back with a week and a clear quote.
          </Typography>
          <Button component={RouterLink} to="/contact" variant="contained">
            Start the conversation
          </Button>
        </Stack>
      </Frame>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Seo
        {...PAGE_SEO.home}
        brandSuffix={false}
        title={`${PAGE_SEO.home.title} | Cooked by Alex`}
        jsonLd={[websiteJsonLd()]}
      />
      <Hero />
      <Services />
      <FeaturedMenus />
      <Process />
      <MeetAlex />
      <ClosingCta />
    </>
  );
}
