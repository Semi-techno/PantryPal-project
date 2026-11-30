import Icon from '../components/Icon.jsx';
import logoImg from '../assets/logo.png';

const FEATURES = [
  {
    icon: 'qr_code_scanner',
    tag: 'AUTO-INGEST',
    title: 'Barcode & Receipt Smart Scan',
    body: 'Digitize physical supermarket receipts or scan product barcodes in seconds to instantly populate shelf inventory without tedious manual typing.',
  },
  {
    icon: 'notifications_active',
    tag: 'PREVENT SPOILAGE',
    title: 'Smart 48h Expiry Radar',
    body: 'Proactive, gentle notifications alert you 48 hours before dairy, fresh produce, and herbs pass their culinary peak, keeping waste at zero.',
  },
  {
    icon: 'menu_book',
    tag: 'CULINARY SYNERGY',
    title: 'Zero-Waste Recipe Matching',
    body: 'Instantly generates balanced, chef-crafted recipes using only ingredients already sitting on your shelves, turning potential waste into dinner.',
  },
  {
    icon: 'donut_large',
    tag: 'HEALTH TELEMETRY',
    title: 'Macro & Micronutrient Tracking',
    body: 'Automatically monitor dietary balance and freshness indexes across your entire pantry inventory with surgical, data-driven precision.',
  },
];

const STATS = [
  { label: 'Annual Household Savings', value: '$1,200+' },
  { label: 'Food Waste Eliminated', value: '94%' },
  { label: 'Active Mindful Cooks', value: '15,000+' },
  { label: 'Average User Rating', value: '4.9 / 5.0' },
];

export default function LandingPage({ onSignIn, onGetStarted }) {
  return (
    <div className="min-h-screen w-full bg-surface text-on-surface antialiased font-body-md selection:bg-volt selection:text-volt-dark">
      {/* Top Navigation */}
      <header className="w-full border-b border-outline-variant/30 bg-surface/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          <a className="flex items-center gap-3 group" href="#" aria-label="Pantry Pal Home">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-surface-container-lowest p-1.5 flex items-center justify-center shadow-sm border border-outline-variant/30 group-hover:scale-105 transition-transform">
              <img src={logoImg} alt="Pantry Pal Logo" className="w-full h-full object-contain" />
            </div>
            <span className="font-space-grotesk text-headline-sm uppercase tracking-wider text-inverse-surface font-bold">
              PANTRY PAL
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8 font-space-grotesk text-xs uppercase tracking-wider font-semibold text-outline">
            <a className="text-inverse-surface hover:text-primary transition-colors" href="#features">
              Features
            </a>
            <a className="hover:text-inverse-surface transition-colors" href="#telemetry">
              Telemetry
            </a>
            <a className="hover:text-inverse-surface transition-colors" href="#stats">
              Impact
            </a>
            <a className="hover:text-inverse-surface transition-colors" href="#testimonial">
              Testimonial
            </a>
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              className="text-xs sm:text-sm font-space-grotesk font-semibold text-on-surface hover:text-primary transition-colors px-2 py-1.5"
              onClick={onSignIn}
              type="button"
            >
              Sign In
            </button>
            <button
              className="inline-flex items-center gap-2 bg-volt hover:bg-volt-dim text-volt-dark font-space-grotesk text-xs uppercase tracking-wider font-bold px-4 sm:px-5 py-2.5 rounded-xl shadow-sm hover:shadow transition-all active:translate-y-0.5"
              onClick={onGetStarted}
              type="button"
            >
              <span>Get Started</span>
              <Icon name="arrow_forward" className="text-[16px]" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24 overflow-hidden">
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-volt/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            {/* Minimal Eyebrow */}
            <div className="inline-block text-xs font-space-grotesk uppercase tracking-widest font-bold text-outline">
              Smart Kitchen Telemetry · Zero Food Waste
            </div>

            {/* Display Headline */}
            <h1 className="font-space-grotesk text-4xl sm:text-5xl lg:text-6xl font-bold text-inverse-surface tracking-tight leading-[1.1] max-w-4xl mx-auto">
              Eat smarter, waste zero, track nutrients.
            </h1>

            {/* Grounded Subtext */}
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-outline leading-relaxed">
              Organize your kitchen inventory with surgical precision. Synchronize pantry stock, stop
              spoilage before it happens with 48-hour alerts, and turn shelf ingredients into wholesome meals.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
              <button
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-volt hover:bg-volt-dim text-volt-dark font-space-grotesk text-sm uppercase tracking-wider font-bold shadow-md hover:shadow-lg transition-all active:translate-y-0.5"
                onClick={onGetStarted}
                type="button"
              >
                <span>Start Free 14-Day Trial</span>
                <Icon name="arrow_forward" className="text-[18px]" />
              </button>
              <button
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-surface-container-low hover:bg-surface-container border border-outline-variant/40 text-on-surface font-space-grotesk text-sm font-semibold transition-colors active:scale-[0.98]"
                onClick={onSignIn}
                type="button"
              >
                <span>Try Instant Guest Demo</span>
              </button>
            </div>
          </div>
        </section>

        {/* Live Telemetry Showcase Frame */}
        <section id="telemetry" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
          <div className="bg-inverse-surface text-white rounded-2xl p-6 sm:p-10 border border-white/10 shadow-2xl relative overflow-hidden">
            {/* Ambient Lighting */}
            <div className="absolute -right-24 -top-24 w-96 h-96 bg-volt/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -left-16 bottom-0 w-80 h-80 bg-volt/5 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-8">
              {/* Header inside Showcase */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-white/10 gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-surface-container-lowest p-1.5 flex items-center justify-center shadow">
                    <img src={logoImg} alt="Pantry Pal Emblem" className="w-full h-full object-contain" />
                  </div>
                  <div>
                    <h2 className="font-space-grotesk text-lg font-bold text-white leading-tight">
                      Live Kitchen Telemetry
                    </h2>
                    <p className="text-xs text-white/70">Continuous shelf monitoring active</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-space-grotesk text-white/80 font-medium bg-white/5 px-3 py-1.5 rounded-full border border-white/10 self-start sm:self-auto">
                  <span className="w-2 h-2 rounded-full bg-volt animate-pulse" />
                  <span>Real-time Pantry Status</span>
                </div>
              </div>

              {/* 3 Telemetry Live Metric Bento Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Metric 1 */}
                <div className="bg-white/5 backdrop-blur-md rounded-xl p-5 space-y-3 border border-white/10">
                  <div className="flex items-center justify-between text-white font-space-grotesk text-xs uppercase tracking-wider font-semibold">
                    <span>Macro Balance</span>
                    <Icon name="donut_large" className="text-volt text-[18px]" />
                  </div>
                  <div className="font-space-grotesk text-3xl font-bold text-volt">94%</div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="bg-volt h-full w-[94%]" />
                  </div>
                  <div className="text-xs text-white/80">Optimal nutrition synthesis ratio</div>
                </div>

                {/* Metric 2 */}
                <div className="bg-white/5 backdrop-blur-md rounded-xl p-5 space-y-3 border border-white/10">
                  <div className="flex items-center justify-between text-white font-space-grotesk text-xs uppercase tracking-wider font-semibold">
                    <span>Fresh Produce</span>
                    <Icon name="eco" className="text-volt text-[18px]" />
                  </div>
                  <div className="font-space-grotesk text-3xl font-bold text-white">8 Items</div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="bg-white h-full w-[80%]" />
                  </div>
                  <div className="text-xs text-white/80">Peak freshness inspection window</div>
                </div>

                {/* Metric 3 */}
                <div className="bg-white/5 backdrop-blur-md rounded-xl p-5 space-y-3 border border-white/10">
                  <div className="flex items-center justify-between text-white font-space-grotesk text-xs uppercase tracking-wider font-semibold">
                    <span>Zero-Waste Streak</span>
                    <Icon name="local_fire_department" className="text-volt text-[18px]" />
                  </div>
                  <div className="font-space-grotesk text-3xl font-bold text-volt">14 Days</div>
                  <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="bg-volt h-full w-[100%]" />
                  </div>
                  <div className="text-xs text-white/80">Continuous active culinary streak</div>
                </div>
              </div>

              {/* Radar & Meal Pairing Cards */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
                {/* Expiry Radar Preview */}
                <div className="bg-white/5 rounded-xl p-5 border border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs font-space-grotesk font-semibold text-white">
                    <div className="flex items-center gap-2">
                      <Icon name="schedule" className="text-volt text-[18px]" />
                      <span>Smart Expiry Radar</span>
                    </div>
                    <span className="text-volt bg-volt/10 px-2 py-0.5 rounded text-[11px]">
                      2 Alerts Active
                    </span>
                  </div>
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 text-xs">
                      <div>
                        <div className="font-semibold text-white">Organic Greek Yogurt</div>
                        <div className="text-white/60 text-[11px]">Fridge Door · 500g</div>
                      </div>
                      <span className="font-space-grotesk font-bold text-volt">Tomorrow</span>
                    </div>
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 text-xs">
                      <div>
                        <div className="font-semibold text-white">Baby Spinach</div>
                        <div className="text-white/60 text-[11px]">Crisper Bin · 200g</div>
                      </div>
                      <span className="font-space-grotesk font-bold text-white/80">In 2 days</span>
                    </div>
                  </div>
                </div>

                {/* Recipe Synergy Preview */}
                <div className="bg-white/5 rounded-xl p-5 border border-white/10 flex flex-col justify-between space-y-3">
                  <div className="flex items-center justify-between text-xs font-space-grotesk font-semibold text-white">
                    <div className="flex items-center gap-2">
                      <Icon name="restaurant" className="text-volt text-[18px]" />
                      <span>Zero-Waste Recipe Synergy</span>
                    </div>
                    <span className="text-white/70 text-[11px]">Chef Curated</span>
                  </div>

                  <div className="p-3 rounded-lg bg-white/5 space-y-1.5">
                    <div className="text-sm font-space-grotesk font-bold text-white">
                      Creamy Spinach &amp; Lentil Dahl
                    </div>
                    <p className="text-xs text-white/70">
                      Utilizes 4 items expiring within 48 hours directly from your crisper and pantry staples.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onGetStarted}
                    className="w-full py-2 px-3 rounded-lg bg-white/10 hover:bg-white/15 text-white font-space-grotesk text-xs uppercase tracking-wider font-semibold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Cook From Your Shelf</span>
                    <Icon name="arrow_forward" className="text-[14px]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Impact Bar */}
        <section id="stats" className="border-y border-outline-variant/30 bg-surface-container-low py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {STATS.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="font-space-grotesk text-3xl sm:text-4xl font-bold text-inverse-surface">
                    {stat.value}
                  </div>
                  <div className="text-xs text-outline font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Pillars / Feature Bento Grid */}
        <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="text-center space-y-3 mb-12">
            <div className="text-xs font-space-grotesk uppercase tracking-widest font-bold text-outline">
              Comprehensive Kitchen Engine
            </div>
            <h2 className="font-space-grotesk text-3xl sm:text-4xl font-bold text-inverse-surface tracking-tight">
              Built for high-performance home pantries
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 border border-outline-variant/40 shadow-sm hover:shadow-md transition-shadow space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-surface-container-low flex items-center justify-center text-inverse-surface border border-outline-variant/30">
                    <Icon name={feature.icon} className="text-[24px]" />
                  </div>
                  <span className="font-space-grotesk text-[10px] font-bold tracking-widest uppercase text-outline">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="font-space-grotesk text-xl font-bold text-inverse-surface">
                  {feature.title}
                </h3>
                <p className="text-sm text-outline leading-relaxed">{feature.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Editorial Testimonial Proof */}
        <section id="testimonial" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
          <div className="bg-inverse-surface text-white rounded-2xl p-8 sm:p-12 border border-white/10 shadow-xl relative overflow-hidden">
            <div className="flex items-start gap-4 sm:gap-6">
              <Icon name="format_quote" className="text-volt text-[36px] sm:text-[44px] shrink-0" />
              <div className="space-y-4">
                <p className="font-space-grotesk text-base sm:text-xl font-medium text-white italic leading-relaxed">
                  “Pantry Pal transformed how we eat clean and prioritize fresh wholesome groceries. We
                  eliminated grocery waste completely within our first three weeks.”
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pt-2 border-t border-white/10 gap-2">
                  <div>
                    <div className="font-space-grotesk text-sm font-bold text-volt">
                      Dr. Elena Ward
                    </div>
                    <div className="text-xs text-white/70">Functional Nutritionist &amp; Author</div>
                  </div>
                  <div className="flex text-volt">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Icon
                        key={i}
                        name="star"
                        className="text-[18px]"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Call to Action */}
        <section className="bg-surface-container-lowest border-t border-outline-variant/30 py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
            <h2 className="font-space-grotesk text-3xl sm:text-4xl font-bold text-inverse-surface tracking-tight">
              Start orchestrating your kitchen today
            </h2>
            <p className="text-sm sm:text-base text-outline max-w-xl mx-auto">
              Join thousands of mindful home cooks preventing food waste, saving over $1,200 annually,
              and tracking optimal daily nutrition.
            </p>
            <div className="pt-2">
              <button
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-volt hover:bg-volt-dim text-volt-dark font-space-grotesk text-sm uppercase tracking-wider font-bold shadow-md hover:shadow-lg transition-all active:translate-y-0.5"
                onClick={onGetStarted}
                type="button"
              >
                <span>Start Free 14-Day Trial</span>
                <Icon name="arrow_forward" className="text-[18px]" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-outline-variant/30 bg-surface py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-outline text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-space-grotesk font-bold text-inverse-surface">PANTRY PAL</span>
            <span>© 2026 Pantry Pal Technologies Inc. All rights reserved.</span>
          </div>
          <nav className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 font-space-grotesk text-[11px] font-semibold uppercase tracking-wider">
            <a className="hover:text-inverse-surface transition-colors" href="#">
              Privacy
            </a>
            <a className="hover:text-inverse-surface transition-colors" href="#">
              Terms
            </a>
            <a className="hover:text-inverse-surface transition-colors" href="#">
              Security
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
