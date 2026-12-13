import {
  Leaf,
  ArrowRight,
  ScanLine,
  Refrigerator,
  Apple,
  Minus,
  Plus,
  Sparkles,
  Clock,
  Heart,
} from 'lucide-react';
import { BrandLogo, Button, Card, MagicBento } from '../components/ui/index.js';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=80';

const FEATURE_RECIPES = [
  {
    title: 'Lemon garlic pasta',
    meta: '25 min · 2 servings',
    badge: 'Ready',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Tomato & white bean toast',
    meta: '15 min · 1 serving',
    badge: 'Ready',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=400&q=80',
  },
  {
    title: 'Green veggie frittata',
    meta: '30 min · 4 servings',
    badge: 'Missing 1 item',
    expiring: true,
    image:
      'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=400&q=80',
  },
];

export default function LandingPage({ onSignIn, onGetStarted }) {
  return (
    <div className="min-h-[100dvh] w-full bg-light-surface text-light-on-surface flex flex-col">
      {/* Frosted Top Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-light-outline bg-light-surface/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-md">
          <a
            href="#top"
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-lg"
            aria-label="PantryPal home"
          >
            <BrandLogo className="h-6 w-auto text-light-on-surface" />
          </a>

          <nav
            aria-label="Website navigation"
            className="hidden md:flex items-center gap-gutter-xl"
          >
            <a
              href="#features"
              className="font-title text-title-md text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="font-title text-title-md text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              How it works
            </a>
            <a
              href="#recipes"
              className="font-title text-title-md text-light-on-surface-variant hover:text-light-on-surface transition-colors"
            >
              Recipes
            </a>
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <Button variant="secondary" size="sm" onClick={onSignIn}>
              Sign in
            </Button>
            <Button variant="primary" size="sm" onClick={onGetStarted}>
              Get started
            </Button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 w-full">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl py-gutter-xl md:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-fresh-bg text-on-fresh self-start">
              <Leaf className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="font-label text-label-md">Zero-waste kitchen companion</span>
            </div>

            <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface text-balance">
              Make something good with what you have.
            </h1>

            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Scan groceries from a photo, track freshness before ingredients spoil, and cook
              recipes built around what is already in your pantry.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md">
              <Button variant="primary" size="lg" onClick={onGetStarted}>
                <span>Open PantryPal</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-light-surface text-light-primary border border-light-outline font-title text-title-md hover:bg-light-surface-variant transition-colors"
              >
                See how it works
              </a>
            </div>

            <div className="grid grid-cols-3 gap-gutter-md pt-gutter-lg border-t border-light-outline">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  182
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Pantry items tracked
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  25 min
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Average cook time
                </span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
                  30%
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant">
                  Less weekly waste
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div className="rounded-xl overflow-hidden border border-light-outline shadow-sm bg-light-surface-variant">
              <img
                src={HERO_IMAGE}
                alt="Fresh vegetables, greens, and groceries on a kitchen counter"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            <Card
              as="div"
              variant="glass"
              className="flex items-center justify-between gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <div className="w-10 h-10 rounded-lg bg-fresh-bg text-on-fresh flex items-center justify-center shrink-0">
                  <Refrigerator className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-light-on-surface truncate">
                    Baby spinach &amp; 4 more
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                    Extracted from grocery scan · Ready to save
                  </span>
                </div>
              </div>
              <span className="px-gutter-sm py-gutter-xs rounded-full bg-fresh-bg text-on-fresh font-label text-label-md shrink-0">
                Fresh
              </span>
            </Card>
          </div>
        </section>

        {/* Asymmetric Feature Bento Grid */}
        <section
          id="features"
          className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl py-gutter-xl md:py-section flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Built for fast weeknight cooking
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Keep your fridge organized without manual spreadsheets. Every tool works together from
              scan to plate.
            </p>
          </div>

          <MagicBento
            theme="light"
            glowColor="#6CC000"
            columns={4}
            rowHeight={190}
            gap={16}
            radius={20}
            autoHeight
            enableBorderGlow
            enableSpotlight
            spotlightRadius={320}
            clickEffect
            items={[
              {
                id: 'smart-scan',
                colSpan: 2,
                rowSpan: 2,
                content: (
                  <div className="flex flex-col justify-between gap-gutter-lg h-full">
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="w-10 h-10 rounded-lg bg-light-surface border border-light-outline flex items-center justify-center text-light-on-surface">
                        <ScanLine className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        Snap groceries, skip typing
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                        Upload a photo of your groceries and review extracted item names, quantities,
                        and purchase dates before saving them to your pantry.
                      </p>
                    </div>

                    <div className="flex flex-col gap-gutter-sm">
                      {[
                        { name: 'Honeycrisp apples', date: 'Fresh · 5 pcs', qty: 5, icon: Apple },
                        { name: 'Baby spinach', date: 'Fresh · 2 packs', qty: 2, icon: Leaf },
                      ].map(({ name, date, qty, icon: IconComp }) => (
                        <div
                          key={name}
                          className="flex items-center justify-between gap-gutter-md px-gutter-md py-gutter-sm rounded-lg bg-fresh-bg border border-light-outline"
                        >
                          <div className="flex items-center gap-gutter-sm min-w-0">
                            <div className="w-9 h-9 rounded-lg bg-lime text-on-lime flex items-center justify-center shrink-0">
                              <IconComp className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <div className="flex flex-col min-w-0">
                              <span className="font-title text-title-md text-on-fresh truncate">
                                {name}
                              </span>
                              <span className="font-body text-body-sm text-on-fresh">{date}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-gutter-sm shrink-0">
                            <span className="w-7 h-7 rounded-full bg-light-surface border border-light-outline flex items-center justify-center text-light-on-surface">
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span className="font-title text-title-md text-on-fresh tabular-nums">
                              {qty}
                            </span>
                            <span className="w-7 h-7 rounded-full bg-light-surface border border-light-outline flex items-center justify-center text-light-on-surface">
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ),
              },
              {
                id: 'freshness-priority',
                colSpan: 2,
                surface: '#99F63C',
                content: (
                  <div className="flex flex-col justify-between gap-gutter-md h-full">
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="w-10 h-10 rounded-lg bg-on-lime/10 flex items-center justify-center text-on-lime">
                        <Clock className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-headline text-headline-md text-on-lime">
                        Know what to cook first
                      </h3>
                      <p className="font-body text-body-md text-on-lime-tint">
                        Color-coded freshness labels surface items that need attention before they
                        expire, so nothing gets forgotten in the fridge.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-gutter-xs">
                      <span className="px-gutter-md py-gutter-xs rounded-full bg-fresh-bg text-on-fresh font-label text-label-md">
                        Fresh
                      </span>
                      <span className="px-gutter-md py-gutter-xs rounded-full bg-good-bg text-on-good font-label text-label-md">
                        Good
                      </span>
                      <span className="px-gutter-md py-gutter-xs rounded-full bg-expiring-bg text-on-expiring font-label text-label-md">
                        Expiring
                      </span>
                    </div>
                  </div>
                ),
              },
              {
                id: 'waste-trends',
                colSpan: 1,
                title: 'Waste trends',
                description: 'Track weekly savings across every shelf',
                visual: 'analytics',
              },
              {
                id: 'kitchen-sync',
                colSpan: 1,
                title: 'Private sync',
                description: 'Your pantry stays backed up everywhere',
                visual: 'security',
              },
            ]}
          />
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl py-gutter-xl md:py-section flex flex-col gap-gutter-lg"
        >
          <h2 className="font-headline text-headline-lg text-light-on-surface">How it works</h2>
          <MagicBento
            theme="light"
            glowColor="#6CC000"
            columns={2}
            rowHeight={156}
            gap={16}
            radius={20}
            autoHeight
            enableBorderGlow
            enableSpotlight
            clickEffect
            items={[
              {
                id: 'step-01',
                content: (
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">01</span>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      Add groceries your way
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Snap a photo with Smart Input or add ingredients manually with zones,
                      quantities, and expiry dates.
                    </p>
                  </div>
                ),
              },
              {
                id: 'step-02',
                content: (
                  <div className="flex flex-col gap-gutter-sm">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">02</span>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      Cook from your shelves
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Discover matches and AI recipes prioritized around ingredients that are
                      expiring soon.
                    </p>
                  </div>
                ),
              },
            ]}
          />
        </section>

        {/* Recipes Preview */}
        <section
          id="recipes"
          className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl py-gutter-xl md:py-section flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-wrap items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <div className="inline-flex items-center gap-gutter-xs text-light-on-surface-variant font-label text-label-md">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Pantry-first recipes</span>
              </div>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Ideas ready to cook tonight
              </h2>
            </div>
            <Button variant="secondary" size="sm" onClick={onGetStarted}>
              Explore recipes
            </Button>
          </div>

          <MagicBento
            theme="light"
            glowColor="#6CC000"
            columns={3}
            rowHeight={104}
            gap={16}
            radius={20}
            autoHeight
            enableBorderGlow
            enableSpotlight
            clickEffect
            onItemClick={onGetStarted}
            items={FEATURE_RECIPES.map((r) => ({
              id: r.title,
              title: r.title,
              contentClassName: 'p-gutter-sm',
              content: (
                <div className="flex items-center justify-between gap-gutter-sm h-full">
                  <div className="flex items-center gap-gutter-sm min-w-0">
                    <img
                      src={r.image}
                      alt={r.title}
                      className="w-16 h-16 rounded-md object-cover shrink-0 border border-light-outline"
                      loading="lazy"
                    />
                    <div className="flex flex-col gap-1 min-w-0">
                      <h3 className="font-title text-title-md text-light-on-surface truncate">
                        {r.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`px-2 py-0.5 rounded-full font-label text-label-sm ${
                            r.expiring
                              ? 'bg-expiring-bg text-on-expiring'
                              : 'bg-lime text-on-lime'
                          }`}
                        >
                          {r.badge}
                        </span>
                        <span className="font-body text-body-sm text-light-on-surface-variant">
                          {r.meta}
                        </span>
                      </div>
                    </div>
                  </div>
                  <Heart
                    className="w-5 h-5 text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  />
                </div>
              ),
            }))}
          />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-light-outline bg-light-surface-variant">
        <div className="max-w-7xl mx-auto px-page-margin sm:px-gutter-xl py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
          <BrandLogo className="h-5 w-auto text-light-on-surface" />
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Smart pantry tracking &amp; zero-waste cooking companion.
          </p>
          <Button variant="primary" size="sm" onClick={onGetStarted}>
            Get started
          </Button>
        </div>
      </footer>
    </div>
  );
}
