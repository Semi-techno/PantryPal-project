import { useState, useRef, useLayoutEffect } from 'react';
import {
  LayoutDashboard,
  Refrigerator,
  Compass,
  Heart,
  Home,
  Plus,
  Menu,
  LogOut,
} from 'lucide-react';
import { BrandLogo, GlassSurface } from './ui/index.js';

const SIDEBAR_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'pantry', label: 'Pantry', icon: Refrigerator },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'saved', label: 'Saved', icon: Heart },
];

export default function AppShell({
  activeView,
  onSelectView,
  onPrimaryAdd,
  onLogout,
  user,
  account,
  children,
}) {
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const sidebarNavRef = useRef(null);
  const sidebarItemRefs = useRef({});
  const [sidebarIndicator, setSidebarIndicator] = useState({ top: 0, height: 0, ready: false });

  const mobileNavRef = useRef(null);
  const homeBtnRef = useRef(null);
  const recipesBtnRef = useRef(null);
  const [mobileIndicator, setMobileIndicator] = useState({ left: 0, width: 56, height: 56, ready: false });

  const displayName =
    user?.user_metadata?.full_name ||
    account?.name ||
    user?.name ||
    (user?.email ? user.email.split('@')[0] : 'Maya');
  const displayEmail = user?.email || account?.email || 'guest@pantrypal.app';
  const initial = (displayName.trim()[0] || 'P').toUpperCase();

  const isHomeSection = activeView === 'dashboard' || activeView === 'pantry';
  const isRecipeSection = activeView === 'discover' || activeView === 'saved';

  const mobileTabs = isHomeSection
    ? [
        { id: 'dashboard', label: 'Dashboard' },
        { id: 'pantry', label: 'Pantry' },
      ]
    : [
        { id: 'discover', label: 'Discover' },
        { id: 'saved', label: 'Saved' },
      ];

  const activeMobileTabIndex = Math.max(
    0,
    mobileTabs.findIndex((tab) => tab.id === activeView)
  );

  useLayoutEffect(() => {
    const updateSidebarIndicator = () => {
      const activeEl = sidebarItemRefs.current[activeView];
      if (!activeEl) return;
      setSidebarIndicator({
        top: activeEl.offsetTop,
        height: activeEl.offsetHeight,
        ready: true,
      });
    };

    updateSidebarIndicator();
    window.addEventListener('resize', updateSidebarIndicator);
    return () => window.removeEventListener('resize', updateSidebarIndicator);
  }, [activeView]);

  useLayoutEffect(() => {
    const updateMobileIndicator = () => {
      const activeEl = isHomeSection ? homeBtnRef.current : recipesBtnRef.current;
      const navEl = mobileNavRef.current;
      if (!activeEl || !navEl) return;
      setMobileIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        height: activeEl.offsetHeight,
        ready: true,
      });
    };

    updateMobileIndicator();
    window.addEventListener('resize', updateMobileIndicator);
    return () => window.removeEventListener('resize', updateMobileIndicator);
  }, [isHomeSection, isRecipeSection]);

  return (
    <div className="min-h-[100dvh] w-full bg-light-surface flex flex-col md:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 border-r border-light-outline bg-light-surface flex-col justify-between p-gutter-lg sticky top-0 h-[100dvh]">
        <div className="flex flex-col gap-gutter-lg">
          {/* Brand Mark */}
          <div className="pb-gutter-md border-b border-light-outline flex items-center">
            <button
              type="button"
              onClick={() => onSelectView('dashboard')}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-lg"
              aria-label="Go to PantryPal dashboard"
            >
              <BrandLogo className="h-6 w-auto text-light-on-surface" />
            </button>
          </div>

          {/* Current Account */}
          <div className="flex items-center gap-gutter-sm p-gutter-sm rounded-xl bg-light-surface-variant border border-light-outline">
            <div className="w-10 h-10 rounded-full bg-lime text-on-lime flex items-center justify-center font-label text-label-md shrink-0">
              <span>{initial}</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-title text-title-md text-light-on-surface truncate">
                {displayName}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant truncate">
                {displayEmail}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav
            ref={sidebarNavRef}
            aria-label="Primary navigation"
            className="relative flex flex-col gap-gutter-xs"
          >
            {sidebarIndicator.ready && (
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-0 rounded-xl pointer-events-none transition-[transform,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateY(${sidebarIndicator.top}px)`,
                  height: sidebarIndicator.height,
                }}
              >
                <span className="absolute inset-0 rounded-xl bg-light-surface-variant pointer-events-none" />
                <GlassSurface
                  width="100%"
                  height="100%"
                  borderRadius={12}
                  distortionScale={-24}
                  displace={0.4}
                  backgroundOpacity={0.16}
                  saturation={1.25}
                  borderWidth={0.12}
                  blur={0}
                  className="!absolute inset-0 pointer-events-none"
                />
              </div>
            )}
            {SIDEBAR_ITEMS.map(({ id, label, icon: IconComp }) => {
              const active = activeView === id;
              return (
                <button
                  key={id}
                  ref={(el) => {
                    sidebarItemRefs.current[id] = el;
                  }}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onSelectView(id)}
                  className={`relative z-[1] flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-xl font-title text-title-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary text-left ${
                    active
                      ? 'text-light-on-surface'
                      : 'text-light-on-surface-variant hover:bg-light-surface-variant/60 hover:text-light-on-surface'
                  }`}
                >
                  <IconComp className="relative z-[1] w-5 h-5 shrink-0" aria-hidden="true" />
                  <span className="relative z-[1]">{label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sign Out */}
        {onLogout && (
          <button
            type="button"
            onClick={onLogout}
            className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg font-title text-title-md text-light-on-surface-variant hover:bg-light-surface-variant hover:text-light-on-surface transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <LogOut className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        )}
      </aside>

      {/* Mobile Sticky Frosted Header + Two-Tab Bar */}
      <header className="md:hidden sticky top-0 z-30 bg-light-surface/80 backdrop-blur-md border-b border-light-outline px-page-margin pt-gutter-md">
        <div className="flex items-center justify-between mb-gutter-sm relative">
          <button
            type="button"
            aria-label="Account profile"
            aria-expanded={accountMenuOpen}
            onClick={() => setAccountMenuOpen((prev) => !prev)}
            className="w-9 h-9 rounded-full bg-lime text-on-lime flex items-center justify-center font-label text-label-md transition-transform duration-state-change active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span>{initial}</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('dashboard')}
            aria-label="PantryPal home"
            className="flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-lg"
          >
            <BrandLogo className="h-7 w-auto text-light-on-surface" />
          </button>

          <div className="w-9 h-9" aria-hidden="true" />

          {/* Mobile Account Popover */}
          {accountMenuOpen && (
            <div className="absolute left-0 top-12 z-50 w-60 rounded-xl bg-light-surface border border-light-outline shadow-lg p-gutter-sm flex flex-col gap-gutter-sm">
              <div className="px-gutter-sm py-1">
                <p className="font-title text-title-md text-light-on-surface truncate">
                  {displayName}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                  {displayEmail}
                </p>
              </div>
              {onLogout && (
                <button
                  type="button"
                  onClick={() => {
                    setAccountMenuOpen(false);
                    onLogout();
                  }}
                  className="flex items-center gap-gutter-sm px-gutter-sm py-2 rounded-lg text-light-on-surface-variant hover:bg-light-surface-variant hover:text-light-on-surface font-title text-body-md transition-colors"
                >
                  <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Sign out</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Two-Tab Bar matching mobile stitch exports */}
        <nav
          aria-label={isHomeSection ? 'Home sections' : 'Recipe sections'}
          className="relative grid grid-cols-2"
        >
          {mobileTabs.map((tab) => {
            const active = activeView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectView(tab.id)}
                className={`py-gutter-sm font-title text-title-md transition-colors duration-state-change focus-visible:outline-none ${
                  active
                    ? 'text-light-on-surface'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 w-1/2 h-0.5 bg-light-on-surface pointer-events-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ transform: `translateX(${activeMobileTabIndex * 100}%)` }}
          />
        </nav>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 bg-light-surface px-page-margin pt-gutter-md pb-28 md:p-gutter-xl flex flex-col gap-gutter-lg">
        {children}
      </main>

      {/* Mobile Floating Liquid Glass Bottom Navbar (replaces sidebar on mobile) */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 z-40 pointer-events-none">
        <div className="max-w-md mx-auto px-page-margin pb-gutter-md flex items-center justify-center">
          <GlassSurface
            width="auto"
            height="auto"
            borderRadius={36}
            distortionScale={-160}
            displace={0.5}
            backgroundOpacity={0.18}
            saturation={1.2}
            borderWidth={0.08}
            blur={11}
            className="pointer-events-auto"
          >
            <nav
              ref={mobileNavRef}
              aria-label="Mobile primary navigation"
              className="relative inline-flex items-center gap-gutter-lg px-gutter-xs py-0.5"
            >
              {mobileIndicator.ready && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0.5 rounded-full bg-light-surface-variant/80 pointer-events-none transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: mobileIndicator.width,
                    height: mobileIndicator.height,
                    transform: `translateX(${mobileIndicator.left}px)`,
                  }}
                />
              )}
              <button
                ref={homeBtnRef}
                type="button"
                aria-label="Home"
                aria-current={isHomeSection ? 'page' : undefined}
                onClick={() => onSelectView(isHomeSection ? activeView : 'dashboard')}
                className={`relative z-[1] w-14 h-14 rounded-full inline-flex items-center justify-center transition-colors duration-state-change active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isHomeSection
                    ? 'text-light-on-surface'
                    : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-variant/60'
                }`}
              >
                <Home className="w-7 h-7" aria-hidden="true" />
              </button>

              <button
                type="button"
                aria-label="Add ingredient or recipe"
                onClick={onPrimaryAdd}
                className="relative z-[1] w-14 h-14 rounded-full bg-light-on-surface text-light-surface inline-flex items-center justify-center shadow-sm transition-transform duration-state-change active:scale-95 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
              >
                <Plus className="w-8 h-8" aria-hidden="true" />
              </button>

              <button
                ref={recipesBtnRef}
                type="button"
                aria-label="Recipes menu"
                aria-current={isRecipeSection ? 'page' : undefined}
                onClick={() => onSelectView(isRecipeSection ? activeView : 'discover')}
                className={`relative z-[1] w-14 h-14 rounded-full inline-flex items-center justify-center transition-colors duration-state-change active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                  isRecipeSection
                    ? 'text-light-on-surface'
                    : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-variant/60'
                }`}
              >
                <Menu className="w-7 h-7" aria-hidden="true" />
              </button>
            </nav>
          </GlassSurface>
        </div>
      </footer>
    </div>
  );
}
