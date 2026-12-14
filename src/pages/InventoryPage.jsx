import { useMemo, useState } from 'react';
import {
  Plus,
  ScanLine,
  Search,
  SlidersHorizontal,
  ClockAlert,
  Leaf,
  Sparkles,
  History,
  Refrigerator,
  Compass,
  Heart,
  X,
  Clock,
  Users,
} from 'lucide-react';
import AppShell from '../components/AppShell.jsx';
import {
  Button,
  JellyRadio,
  EmptyState,
  IngredientRow,
  RecipeListCard,
  FreshnessDonutChart,
  MonthlyStockChart,
  MagicBento,
} from '../components/ui/index.js';
import SmartInputModal from '../components/SmartInputModal.jsx';
import AddItemModal from '../components/AddItemModal.jsx';
import RecipeModal from '../components/RecipeModal.jsx';
import RecipeHistoryModal from '../components/RecipeHistoryModal.jsx';
import ReserveModal from '../components/ReserveModal.jsx';
import {
  availableQty,
  hasReservation,
  reserveItem,
  clearReservation,
  cookReserved,
  ensureQtyFields,
} from '../utils/inventory.js';

const INITIAL_ITEMS = [
  { id: 'i1', name: 'Button Mushrooms', meta: 'Produce & Fresh · White Whole', location: 'Fridge Crisper', zone: 'Fridge', qty: '250g', qtyValue: 250, totalQty: 250, reservedQty: 0, qtyUnit: 'g', status: 'Expires in 48h', freshness: 'Expiring Soon', tone: 'danger', expiry: '2026-10-23' },
  { id: 'i2', name: 'Baby Spinach', meta: 'Produce & Fresh · Washed Pre-packed', location: 'Fridge Crisper', zone: 'Fridge', qty: '150g', qtyValue: 150, totalQty: 150, reservedQty: 0, qtyUnit: 'g', status: 'Expires Tomorrow', freshness: 'Expiring Soon', tone: 'danger', expiry: '2026-10-22' },
  { id: 'i3', name: 'Organic Heavy Cream', meta: 'Dairy & Eggs · Grassfed 36%', location: 'Fridge Door', zone: 'Fridge', qty: '200ml', qtyValue: 200, totalQty: 200, reservedQty: 150, reservedNote: 'Pasta Night', qtyUnit: 'ml', status: 'Expires in 3 days', freshness: 'Expiring Soon', tone: 'danger', expiry: '2026-10-24' },
  { id: 'i4', name: 'Arborio Rice', meta: 'Grains & Pasta · Risotto Grade', location: 'Dry Pantry Shelf 2', zone: 'Main Pantry', qty: '1200g', qtyValue: 1200, totalQty: 1200, reservedQty: 0, qtyUnit: 'g', status: 'Good for 6 mos', freshness: 'Well Stocked', tone: 'ok', expiry: '2027-04-15' },
  { id: 'i5', name: 'Cannellini Beans', meta: 'Canned & Jarred · White Kidney', location: 'Dry Pantry Shelf 1', zone: 'Main Pantry', qty: '2 cans', qtyValue: 2, totalQty: 2, reservedQty: 2, reservedNote: 'Weekend Chili', qtyUnit: 'can', status: 'Pantry Staple', freshness: 'Well Stocked', tone: 'ok', expiry: '2027-12-01' },
  { id: 'i6', name: 'Extra Virgin Olive Oil', meta: 'Oils & Condiments · Cold Pressed', location: 'Countertop / Pantry', zone: 'Main Pantry', qty: '750ml', qtyValue: 750, totalQty: 750, reservedQty: 0, qtyUnit: 'ml', status: 'Well Stocked', freshness: 'Well Stocked', tone: 'ok', expiry: '2027-02-10' },
  { id: 'i7', name: 'Garlic & Shallots', meta: 'Produce & Fresh · Purple French', location: 'Cool Dark Bin', zone: 'Main Pantry', qty: '4 pcs', qtyValue: 4, totalQty: 4, reservedQty: 0, qtyUnit: 'pcs', status: 'Good for 2 wks', freshness: 'Low Stock', tone: 'ok', expiry: '2026-11-04' },
  { id: 'i8', name: 'Red Lentils', meta: 'Grains & Pasta · Split Dried', location: 'Dry Pantry Shelf 2', zone: 'Main Pantry', qty: '500g', qtyValue: 500, totalQty: 500, reservedQty: 0, qtyUnit: 'g', status: 'Good for 8 mos', freshness: 'Well Stocked', tone: 'ok', expiry: '2027-06-20' },
  { id: 'i9', name: 'Puff Pastry Sheets', meta: 'Freezer · All-Butter Rolled', location: 'Freezer Drawer', zone: 'Freezer', qty: '1 pack', qtyValue: 1, totalQty: 1, reservedQty: 0, qtyUnit: 'pack', status: 'Frozen', freshness: 'Well Stocked', tone: 'frozen', expiry: '2027-01-30' },
  { id: 'i10', name: 'Fresh Rosemary', meta: 'Herbs · Sprigs', location: 'Fridge', zone: 'Spices', qty: '1 pcs', qtyValue: 1, totalQty: 1, reservedQty: 0, qtyUnit: 'pcs', status: 'Use this week', freshness: 'Low Stock', tone: 'muted', expiry: '' },
];

const INITIAL_RECIPES = [
  {
    id: 'r1',
    title: 'Lemon garlic pasta',
    subtitle: 'Bright, silky and pantry-friendly',
    time: '25 min',
    minutes: 25,
    servings: '2 servings',
    missingCount: 0,
    featured: true,
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80',
    ingredients: [
      '200g dry pasta or Arborio base',
      '2 cloves garlic, finely sliced',
      '2 tbsp extra virgin olive oil',
      'Zest and juice of 1 lemon',
      'Salt and cracked black pepper',
    ],
    steps: [
      'Cook pasta in salted water until al dente. Reserve half a cup of pasta water.',
      'Warm olive oil and garlic over low heat for 1 to 2 minutes, then stir in lemon zest.',
      'Toss pasta with lemon juice and a splash of pasta water until silky.',
    ],
  },
  {
    id: 'r2',
    title: 'Tomato & white bean toast',
    subtitle: 'Crisp, savory and ready in minutes',
    time: '15 min',
    minutes: 15,
    servings: '1 serving',
    missingCount: 0,
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      '1 can cannellini beans, drained',
      '2 slices sourdough or crusty bread',
      '1 tbsp extra virgin olive oil',
      '1 clove garlic',
      'Fresh rosemary sprigs',
    ],
    steps: [
      'Toast bread until golden and rub lightly with fresh garlic.',
      'Mash cannellini beans with olive oil, salt, and chopped rosemary.',
      'Pile warm beans onto toast and finish with cracked pepper.',
    ],
  },
  {
    id: 'r3',
    title: 'Green veggie frittata',
    subtitle: 'Great for clearing out the crisper drawer',
    time: '30 min',
    minutes: 30,
    servings: '4 servings',
    missingCount: 1,
    image:
      'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      '150g baby spinach',
      '250g button mushrooms, sliced',
      '6 eggs (missing)',
      '50ml organic heavy cream',
      '1 tbsp olive oil',
    ],
    steps: [
      'Saute mushrooms and baby spinach in olive oil until tender.',
      'Whisk eggs with heavy cream, salt, and pepper, then pour over vegetables.',
      'Cook gently until edges set and finish under the broiler for 2 minutes.',
    ],
  },
  {
    id: 'r4',
    title: 'Creamy mushroom risotto',
    subtitle: 'Comforting weeknight bowl from pantry staples',
    time: '35 min',
    minutes: 35,
    servings: '3 servings',
    missingCount: 0,
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80',
    ingredients: [
      '250g button mushrooms',
      '250g Arborio rice',
      '2 cloves garlic & shallots',
      '50ml organic heavy cream',
      'Fresh rosemary',
    ],
    steps: [
      'Soften chopped garlic, shallots, and mushrooms in olive oil.',
      'Stir in Arborio rice for 2 minutes until lightly toasted.',
      'Add warm broth gradually, stirring until creamy, then finish with cream and rosemary.',
    ],
  },
];

const ZONE_LABELS = ['All Items', 'Main Pantry', 'Fridge', 'Spices', 'Freezer'];

const TONE_SURFACES = {
  fresh: '#D9FEB4',
  good: '#F9FEB4',
  expiring: '#FFDBCF',
  frozen: '#F2F2F2',
};

function mapFreshnessBucket(item) {
  if (item.freshness === 'Expiring Soon' || item.tone === 'danger') return 'expiring';
  if (item.freshness === 'Low Stock' || item.tone === 'warn') return 'good';
  return 'fresh';
}

function formatStepAmount(unit) {
  if (unit === 'g' || unit === 'ml') return 50;
  return 1;
}

export default function InventoryPage({ account, user, onLogout }) {
  const [activeView, setActiveView] = useState('dashboard'); // dashboard | pantry | discover | saved
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [savedRecipeIds, setSavedRecipeIds] = useState(['r1', 'r2']);
  const [savedFilter, setSavedFilter] = useState('all'); // all | quick | ready
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const [smartInputOpen, setSmartInputOpen] = useState(false);
  const [addItemOpen, setAddItemOpen] = useState(false);
  const [recipeOpen, setRecipeOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [historyVersion, setHistoryVersion] = useState(0);
  const [reserveItemId, setReserveItemId] = useState(null);

  const [query, setQuery] = useState('');
  const [zoneFilter, setZoneFilter] = useState('All Items');
  const [freshnessFilter, setFreshnessFilter] = useState('all'); // all | fresh | good | expiring
  const [toast, setToast] = useState('');

  const flashToast = (msg) => {
    setToast(msg);
    window.clearTimeout(flashToast._t);
    flashToast._t = window.setTimeout(() => setToast(''), 2800);
  };

  // Freshness counts & percentages for Dashboard and Pantry chips
  const freshnessStats = useMemo(() => {
    let fresh = 0;
    let good = 0;
    let expiring = 0;
    for (const it of items) {
      const bucket = mapFreshnessBucket(it);
      if (bucket === 'expiring') expiring += 1;
      else if (bucket === 'good') good += 1;
      else fresh += 1;
    }
    const total = items.length || 1;
    return {
      total: items.length,
      fresh,
      good,
      expiring,
      freshPct: items.length ? Math.round((fresh / total) * 100) : 0,
      goodPct: items.length ? Math.round((good / total) * 100) : 0,
      expiringPct: items.length ? Math.round((expiring / total) * 100) : 0,
    };
  }, [items]);

  const expiringItems = useMemo(
    () => items.filter((it) => mapFreshnessBucket(it) === 'expiring').slice(0, 3),
    [items]
  );

  // Filtered pantry list
  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      const zoneOk = zoneFilter === 'All Items' || it.zone === zoneFilter;
      const bucket = mapFreshnessBucket(it);
      const freshnessOk = freshnessFilter === 'all' || bucket === freshnessFilter;
      const searchOk =
        !q ||
        it.name.toLowerCase().includes(q) ||
        (it.meta || '').toLowerCase().includes(q) ||
        (it.zone || '').toLowerCase().includes(q);
      return zoneOk && freshnessOk && searchOk;
    });
  }, [items, zoneFilter, freshnessFilter, query]);

  // Saved recipes list
  const savedRecipes = useMemo(() => {
    return INITIAL_RECIPES.filter((r) => {
      if (!savedRecipeIds.includes(r.id)) return false;
      if (savedFilter === 'quick') return r.minutes <= 20;
      if (savedFilter === 'ready') return r.missingCount === 0;
      return true;
    });
  }, [savedRecipeIds, savedFilter]);

  const featuredRecipe = INITIAL_RECIPES.find((r) => r.featured) || INITIAL_RECIPES[0];
  const moreRecipes = INITIAL_RECIPES.filter((r) => r.id !== featuredRecipe?.id);

  // Inventory actions
  const handleAddItems = (newItems) => {
    const normalized = newItems.map((it) => ensureQtyFields(it));
    setItems((prev) => [...normalized, ...prev]);
    flashToast(`Added ${normalized.length} ingredient${normalized.length === 1 ? '' : 's'} to pantry`);
  };

  const handleAdjustQty = (item, deltaSign) => {
    const step = formatStepAmount(item.qtyUnit);
    setItems((prev) =>
      prev.map((it) => {
        if (it.id !== item.id) return it;
        const current = it.totalQty ?? it.qtyValue ?? 0;
        const nextTotal = Math.max(0, current + deltaSign * step);
        const unit = it.qtyUnit || 'pcs';
        const formattedQty =
          unit === 'g' || unit === 'ml'
            ? `${nextTotal}${unit}`
            : `${nextTotal} ${unit}${nextTotal === 1 || unit === 'pcs' ? '' : 's'}`;
        return {
          ...it,
          totalQty: nextTotal,
          qtyValue: nextTotal,
          qty: formattedQty,
        };
      })
    );
  };

  const handleRemoveItem = (id) => {
    const target = items.find((it) => it.id === id);
    setItems((prev) => prev.filter((it) => it.id !== id));
    if (target) flashToast(`Removed ${target.name}`);
  };

  const handleConfirmReserve = (id, amount, note) => {
    setItems((prev) => prev.map((it) => (it.id === id ? reserveItem(it, amount, note) : it)));
    setReserveItemId(null);
    flashToast('Ingredient reserved for upcoming meal');
  };

  const handleClearReserve = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? clearReservation(it) : it)));
    setReserveItemId(null);
    flashToast('Reservation cleared');
  };

  const handleCookReserved = (id) => {
    setItems((prev) => prev.map((it) => (it.id === id ? cookReserved(it) : it)));
    setReserveItemId(null);
    flashToast('Marked reserved amount as cooked');
  };

  const handleToggleSaveRecipe = (recipeId) => {
    setSavedRecipeIds((prev) =>
      prev.includes(recipeId) ? prev.filter((id) => id !== recipeId) : [...prev, recipeId]
    );
  };

  const activeReserveTarget = useMemo(
    () => items.find((it) => it.id === reserveItemId) || null,
    [items, reserveItemId]
  );

  const handlePrimaryAdd = () => {
    if (activeView === 'discover' || activeView === 'saved') {
      setRecipeOpen(true);
    } else {
      setAddItemOpen(true);
    }
  };

  return (
    <AppShell
      activeView={activeView}
      onSelectView={setActiveView}
      onPrimaryAdd={handlePrimaryAdd}
      onLogout={onLogout}
      user={user}
      account={account}
    >
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-24 md:bottom-6 right-4 md:right-6 z-50 rounded-full bg-light-primary text-light-on-primary px-4 py-2.5 font-label text-label-md shadow-lg animate-fade-in-up"
        >
          {toast}
        </div>
      )}

      {/* VIEW: DASHBOARD */}
      {activeView === 'dashboard' && (
        <>
          <header className="hidden md:flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-lg text-light-on-surface">Dashboard</h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Overview of your pantry freshness and monthly stock.
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Button variant="secondary" size="md" onClick={() => setSmartInputOpen(true)}>
                <ScanLine className="w-4 h-4" aria-hidden="true" />
                <span>Smart scan</span>
              </Button>
              <Button variant="primary" size="md" onClick={() => setAddItemOpen(true)}>
                <Plus className="w-5 h-5" aria-hidden="true" />
                <span>Add ingredient</span>
              </Button>
            </div>
          </header>

          {items.length === 0 ? (
            <EmptyState
              icon={Refrigerator}
              title="Your pantry is empty"
              description="Add your first groceries manually or scan a photo to start tracking freshness."
              actionLabel="Add ingredient"
              onAction={() => setAddItemOpen(true)}
              secondaryActionLabel="Smart photo scan"
              onSecondaryAction={() => setSmartInputOpen(true)}
            />
          ) : (
            <section aria-label="Pantry dashboard overview">
              <MagicBento
                theme="light"
                glowColor="#6CC000"
                columns={4}
                rowHeight={200}
                gap={16}
                radius={20}
                autoHeight
                enableBorderGlow
                enableSpotlight
                spotlightRadius={320}
                clickEffect
                items={[
                  {
                    id: 'pantry-freshness',
                    colSpan: 2,
                    content: (
                      <div className="flex items-center justify-between gap-gutter-md h-full">
                        <div className="flex flex-col gap-gutter-xs min-w-0">
                          <h2 className="font-headline text-headline-md text-light-on-surface">
                            Pantry freshness
                          </h2>
                          <span className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface tabular-nums">
                            {freshnessStats.total}
                          </span>
                          <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant">
                            tracked ingredients
                          </p>

                          <ul className="flex flex-wrap items-center gap-x-gutter-md gap-y-gutter-xs pt-gutter-sm">
                            <li className="flex items-center gap-gutter-xs">
                              <span className="w-2.5 h-2.5 rounded-full bg-fresh shrink-0" aria-hidden="true" />
                              <span className="font-body text-body-sm text-light-on-surface tabular-nums">
                                Fresh ({freshnessStats.freshPct}%)
                              </span>
                            </li>
                            <li className="flex items-center gap-gutter-xs">
                              <span className="w-2.5 h-2.5 rounded-full bg-good shrink-0" aria-hidden="true" />
                              <span className="font-body text-body-sm text-light-on-surface tabular-nums">
                                Good ({freshnessStats.goodPct}%)
                              </span>
                            </li>
                            <li className="flex items-center gap-gutter-xs">
                              <span className="w-2.5 h-2.5 rounded-full bg-expiring shrink-0" aria-hidden="true" />
                              <span className="font-body text-body-sm text-light-on-surface tabular-nums">
                                Expiring ({freshnessStats.expiringPct}%)
                              </span>
                            </li>
                          </ul>
                        </div>

                        <FreshnessDonutChart
                          freshPct={freshnessStats.freshPct}
                          goodPct={freshnessStats.goodPct}
                          expiringPct={freshnessStats.expiringPct}
                        />
                      </div>
                    ),
                  },
                  {
                    id: 'use-now',
                    colSpan: 1,
                    surface: '#99F63C',
                    content: (
                      <div className="flex flex-col justify-between h-full min-h-[10rem]">
                        <header>
                          <div className="flex items-center justify-between gap-gutter-xs mb-gutter-xs">
                            <h2 className="font-headline text-headline-md text-on-lime">use now!</h2>
                            <ClockAlert className="w-5 h-5 text-on-lime shrink-0" aria-hidden="true" />
                          </div>
                          <p className="font-body text-body-sm text-on-lime-tint">Priority items</p>
                        </header>
                        <ul className="flex flex-col gap-1 pt-gutter-md">
                          {expiringItems.length > 0 ? (
                            expiringItems.map((it) => (
                              <li
                                key={it.id}
                                className="font-body text-body-sm md:text-body-md text-on-lime truncate"
                              >
                                • {it.name}
                              </li>
                            ))
                          ) : (
                            <li className="font-body text-body-sm text-on-lime-tint">
                              Nothing expiring soon!
                            </li>
                          )}
                        </ul>
                      </div>
                    ),
                  },
                  {
                    id: 'fresh-count',
                    colSpan: 1,
                    surface: '#D9FEB4',
                    content: (
                      <div className="flex flex-col justify-between h-full min-h-[10rem]">
                        <header className="flex items-center justify-between gap-gutter-xs">
                          <h2 className="font-headline text-headline-md text-on-fresh">fresh</h2>
                          <Leaf className="w-5 h-5 text-on-fresh shrink-0" aria-hidden="true" />
                        </header>
                        <div className="flex flex-col">
                          <span className="font-display text-display-lg-mobile md:text-display-lg text-on-fresh tabular-nums">
                            {freshnessStats.fresh}
                          </span>
                          <span className="font-body text-body-sm md:text-body-md text-on-fresh">
                            stocked &amp; fresh
                          </span>
                        </div>
                      </div>
                    ),
                  },
                  {
                    id: 'monthly-stock',
                    colSpan: 4,
                    content: (
                      <div className="flex flex-col h-full">
                        <header className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-lg">
                          <h2 className="font-headline text-headline-md text-light-on-surface">
                            Monthly stock
                          </h2>
                          <div className="flex items-center gap-gutter-lg shrink-0">
                            <div className="flex items-center gap-gutter-xs">
                              <span className="w-3 h-3 rounded-sm bg-lime shrink-0" aria-hidden="true" />
                              <span className="font-label text-label-md text-light-on-surface">Used</span>
                            </div>
                            <div className="flex items-center gap-gutter-xs">
                              <span className="w-3 h-3 rounded-sm bg-good shrink-0" aria-hidden="true" />
                              <span className="font-label text-label-md text-light-on-surface">
                                Remaining
                              </span>
                            </div>
                          </div>
                        </header>
                        <MonthlyStockChart />
                      </div>
                    ),
                  },
                ]}
              />
            </section>
          )}
        </>
      )}

      {/* VIEW: PANTRY */}
      {activeView === 'pantry' && (
        <>
          <header className="hidden md:flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-lg text-light-on-surface">Pantry</h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Track ingredient freshness and quantities across your kitchen.
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Button variant="secondary" size="md" onClick={() => setSmartInputOpen(true)}>
                <ScanLine className="w-4 h-4" aria-hidden="true" />
                <span>Smart scan</span>
              </Button>
              <Button variant="primary" size="md" onClick={() => setAddItemOpen(true)}>
                <Plus className="w-5 h-5" aria-hidden="true" />
                <span>Add ingredient</span>
              </Button>
            </div>
          </header>

          {/* Search & Freshness Filter Chips */}
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex flex-col sm:flex-row gap-gutter-sm items-stretch sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  placeholder="Search ingredients or zones…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-full bg-light-surface-variant border border-light-outline pl-10 pr-4 py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-2 focus:ring-lime focus:bg-light-surface transition-colors"
                />
              </div>

              <div className="flex md:hidden items-center gap-gutter-xs">
                <Button
                  variant="secondary"
                  size="sm"
                  className="flex-1"
                  onClick={() => setSmartInputOpen(true)}
                >
                  <ScanLine className="w-4 h-4" aria-hidden="true" />
                  <span>Scan</span>
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  className="flex-1"
                  onClick={() => setAddItemOpen(true)}
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add</span>
                </Button>
              </div>
            </div>

            <div className="overflow-x-auto -mx-1 px-1">
              <JellyRadio
                ariaLabel="Filter by freshness"
                value={freshnessFilter}
                onChange={(val) => setFreshnessFilter(val)}
                size="sm"
                gap={8}
                radius={14}
                swell={0.14}
                barge={4}
                shrink={0.04}
                chipColor="#F2F2F2"
                activeColor="#1A1A1A"
                textColor="#5C6159"
                activeTextColor="#FFFFFF"
                items={[
                  {
                    value: 'all',
                    chipColor: '#F2F2F2',
                    activeColor: '#1A1A1A',
                    textColor: '#1A1A1A',
                    activeTextColor: '#FFFFFF',
                    label: (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full inline-flex items-center justify-center font-label text-label-sm tabular-nums bg-light-surface text-light-on-surface">
                          {freshnessStats.total}
                        </span>
                        <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>All</span>
                      </span>
                    ),
                  },
                  {
                    value: 'fresh',
                    chipColor: '#D9FEB4',
                    activeColor: '#99F63C',
                    textColor: '#2A5000',
                    activeTextColor: '#1A1A1A',
                    label: (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full inline-flex items-center justify-center font-label text-label-sm tabular-nums bg-fresh/90 text-on-lime">
                          {freshnessStats.fresh}
                        </span>
                        <span>fresh</span>
                      </span>
                    ),
                  },
                  {
                    value: 'good',
                    chipColor: '#F9FEB4',
                    activeColor: '#F6E73C',
                    textColor: '#353100',
                    activeTextColor: '#1A1A1A',
                    label: (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full inline-flex items-center justify-center font-label text-label-sm tabular-nums bg-good/90 text-on-good">
                          {freshnessStats.good}
                        </span>
                        <span>good</span>
                      </span>
                    ),
                  },
                  {
                    value: 'expiring',
                    chipColor: '#FFDBCF',
                    activeColor: '#F66E3C',
                    textColor: '#5C1900',
                    activeTextColor: '#1A1A1A',
                    label: (
                      <span className="inline-flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full inline-flex items-center justify-center font-label text-label-sm tabular-nums bg-expiring/90 text-on-lime">
                          {freshnessStats.expiring}
                        </span>
                        <span>expiring</span>
                      </span>
                    ),
                  },
                ]}
              />
            </div>

            {/* Zone Filter Pills */}
            <div className="overflow-x-auto pb-1 -mx-1 px-1">
              <JellyRadio
                ariaLabel="Filter by storage zone"
                value={zoneFilter}
                onChange={(val) => setZoneFilter(val)}
                items={ZONE_LABELS}
                size="sm"
                gap={8}
                radius={14}
                swell={0.14}
                barge={4}
                shrink={0.04}
                chipColor="#F2F2F2"
                activeColor="#1A1A1A"
                textColor="#5C6159"
                activeTextColor="#FFFFFF"
              />
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <EmptyState
              icon={Refrigerator}
              title="No matching ingredients"
              description="Try clearing your filters or add a new ingredient to your pantry."
              actionLabel="Add ingredient"
              onAction={() => setAddItemOpen(true)}
              secondaryActionLabel="Clear filters"
              onSecondaryAction={() => {
                setQuery('');
                setZoneFilter('All Items');
                setFreshnessFilter('all');
              }}
            />
          ) : (
            <section aria-label="Pantry ingredients">
              <MagicBento
                theme="light"
                glowColor="#6CC000"
                columns={2}
                minCellWidth={300}
                minPairWidth={300}
                rowHeight={124}
                gap={16}
                radius={18}
                autoHeight
                enableBorderGlow
                enableSpotlight
                spotlightRadius={280}
                clickEffect
                items={filteredItems.map((it) => {
                  const statusTone = it.tone === 'frozen' ? 'frozen' : mapFreshnessBucket(it);
                  return {
                    id: it.id,
                    surface: TONE_SURFACES[statusTone] || TONE_SURFACES.fresh,
                    contentClassName: 'p-gutter-md',
                    content: (
                      <IngredientRow
                        item={it}
                        embedded
                        statusTone={statusTone}
                        reservedAmount={hasReservation(it) ? it.reservedQty : 0}
                        displayExpiry={it.expiry ? `Exp ${it.expiry}` : it.status}
                        onDecrement={(row) => handleAdjustQty(row, -1)}
                        onIncrement={(row) => handleAdjustQty(row, 1)}
                        onReserve={(row) => setReserveItemId(row.id)}
                        onRemove={handleRemoveItem}
                      />
                    ),
                  };
                })}
              />
            </section>
          )}
        </>
      )}

      {/* VIEW: DISCOVER */}
      {activeView === 'discover' && (
        <>
          <header className="hidden md:flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-lg text-light-on-surface">Discover</h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Make something good with what you have.
              </p>
            </div>
            <div className="flex items-center gap-gutter-sm">
              <Button variant="secondary" size="md" onClick={() => setHistoryOpen(true)}>
                <History className="w-4 h-4" aria-hidden="true" />
                <span>History</span>
              </Button>
              <Button variant="primary" size="md" onClick={() => setRecipeOpen(true)}>
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>Generate recipe</span>
              </Button>
            </div>
          </header>

          {/* Mobile quick AI recipe action bar */}
          <div className="flex md:hidden items-center gap-gutter-xs">
            <Button variant="primary" size="sm" className="flex-1" onClick={() => setRecipeOpen(true)}>
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>AI Recipe</span>
            </Button>
            <Button variant="secondary" size="sm" onClick={() => setHistoryOpen(true)}>
              <History className="w-4 h-4" aria-hidden="true" />
              <span>History</span>
            </Button>
          </div>

          {!featuredRecipe ? (
            <EmptyState
              icon={Compass}
              title="No recipes yet"
              description="Generate a pantry-matched recipe using what is on your shelves."
              actionLabel="Generate recipe"
              onAction={() => setRecipeOpen(true)}
            />
          ) : (
            <>
            <section aria-label="Discover recipes">
              <MagicBento
                theme="light"
                glowColor="#6CC000"
                columns={2}
                minCellWidth={300}
                minPairWidth={300}
                rowHeight={108}
                gap={16}
                radius={20}
                autoHeight
                enableBorderGlow
                enableSpotlight
                spotlightRadius={300}
                clickEffect
                items={[
                  {
                    id: `featured-${featuredRecipe.id}`,
                    colSpan: 2,
                    surface: '#F2F2F2',
                    contentClassName: 'p-0',
                    onClick: () => setSelectedRecipe(featuredRecipe),
                    content: (
                      <div className="grid grid-cols-1 md:grid-cols-12 h-full">
                        <div className="md:col-span-5">
                          <img
                            src={featuredRecipe.image}
                            alt={featuredRecipe.title}
                            className="w-full h-52 md:h-full object-cover"
                          />
                        </div>
                        <div className="md:col-span-7 p-gutter-lg flex flex-col justify-between gap-gutter-md">
                          <div className="flex flex-col gap-gutter-xs">
                            <div className="flex items-center justify-between gap-gutter-sm">
                              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                                FEATURED RECIPE
                              </span>
                              <span className="px-gutter-sm py-gutter-xs rounded-full bg-lime text-on-lime font-label text-label-sm uppercase shrink-0 tabular-nums">
                                {featuredRecipe.time}
                              </span>
                            </div>
                            <h2 className="font-headline text-headline-lg text-light-on-surface">
                              {featuredRecipe.title}
                            </h2>
                            <p className="font-body text-body-md text-light-on-surface-variant">
                              {featuredRecipe.subtitle}
                            </p>
                          </div>
                          <div className="flex flex-wrap items-center gap-gutter-xs">
                            <span className="px-gutter-sm py-0.5 rounded-full bg-lime text-on-lime font-label text-label-sm shrink-0">
                              Ready
                            </span>
                            <span className="font-body text-body-sm text-light-on-surface-variant">
                              {featuredRecipe.time} · {featuredRecipe.servings}
                            </span>
                          </div>
                        </div>
                      </div>
                    ),
                  },
                  ...moreRecipes.map((recipe) => ({
                    id: recipe.id,
                    surface: '#F2F2F2',
                    contentClassName: 'p-gutter-sm',
                    content: (
                      <RecipeListCard
                        recipe={recipe}
                        embedded
                        saved={savedRecipeIds.includes(recipe.id)}
                        onToggleSave={handleToggleSaveRecipe}
                        onOpen={setSelectedRecipe}
                      />
                    ),
                  })),
                ]}
              />
            </section>
            </>
          )}
        </>
      )}

      {/* VIEW: SAVED */}
      {activeView === 'saved' && (
        <>
          <header className="hidden md:flex items-center justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                Saved recipes
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Your go-to meals, ready whenever you are.
              </p>
            </div>
            <span className="px-gutter-md py-gutter-xs rounded-full bg-light-surface-variant border border-light-outline font-label text-label-md text-light-on-surface-variant tabular-nums shrink-0">
              {savedRecipeIds.length} saved
            </span>
          </header>

          {/* Filter Chips */}
          <div className="overflow-x-auto -mx-1 px-1">
            <JellyRadio
              ariaLabel="Filter saved recipes"
              value={savedFilter}
              onChange={(val) => setSavedFilter(val)}
              size="sm"
              gap={8}
              radius={14}
              swell={0.14}
              barge={4}
              shrink={0.04}
              chipColor="#F2F2F2"
              activeColor="#99F63C"
              textColor="#5C6159"
              activeTextColor="#1A1A1A"
              items={[
                { value: 'all', label: 'All' },
                { value: 'quick', label: 'Under 20m' },
                { value: 'ready', label: 'Ready' },
              ]}
            />
          </div>

          {savedRecipes.length === 0 ? (
            <EmptyState
              icon={Heart}
              title="No saved recipes here"
              description="Tap the heart icon on any recipe in Discover to keep it handy for weeknights."
              actionLabel="Browse Discover"
              onAction={() => setActiveView('discover')}
            />
          ) : (
            <section aria-label="Saved recipes list">
              <MagicBento
                theme="light"
                glowColor="#6CC000"
                columns={2}
                minCellWidth={300}
                minPairWidth={300}
                rowHeight={108}
                gap={16}
                radius={20}
                autoHeight
                enableBorderGlow
                enableSpotlight
                spotlightRadius={280}
                clickEffect
                items={savedRecipes.map((recipe) => ({
                  id: recipe.id,
                  surface: '#F2F2F2',
                  contentClassName: 'p-gutter-sm',
                  content: (
                    <RecipeListCard
                      recipe={recipe}
                      embedded
                      saved
                      onToggleSave={handleToggleSaveRecipe}
                      onOpen={setSelectedRecipe}
                    />
                  ),
                }))}
              />
            </section>
          )}
        </>
      )}

      {/* Recipe Detail Sheet Modal */}
      {selectedRecipe && (
        <div
          className="fixed inset-0 z-50 bg-light-surface/95 backdrop-blur-md overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-recipe-title"
        >
          <div className="max-w-2xl mx-auto min-h-[100dvh] bg-light-surface flex flex-col">
            <div className="relative">
              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.title}
                className="w-full h-64 sm:h-80 object-cover"
              />
              <button
                type="button"
                aria-label="Close recipe"
                onClick={() => setSelectedRecipe(null)}
                className="absolute top-4 left-4 w-10 h-10 rounded-full bg-light-surface/90 backdrop-blur-md border border-light-outline flex items-center justify-center text-light-on-surface hover:bg-light-surface shadow-sm"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={savedRecipeIds.includes(selectedRecipe.id) ? 'Remove from saved' : 'Save recipe'}
                onClick={() => handleToggleSaveRecipe(selectedRecipe.id)}
                className={`absolute top-4 right-4 w-10 h-10 rounded-full bg-light-surface/90 backdrop-blur-md border border-light-outline flex items-center justify-center shadow-sm ${
                  savedRecipeIds.includes(selectedRecipe.id)
                    ? 'text-danger'
                    : 'text-light-on-surface'
                }`}
              >
                <Heart
                  className={`w-5 h-5 ${savedRecipeIds.includes(selectedRecipe.id) ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="p-gutter-lg sm:p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <h2 id="detail-recipe-title" className="font-headline text-headline-lg text-light-on-surface">
                  {selectedRecipe.title}
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {selectedRecipe.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-gutter-md pt-2 text-body-sm text-light-on-surface-variant">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    {selectedRecipe.time}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-4 h-4" aria-hidden="true" />
                    {selectedRecipe.servings}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h3 className="font-headline text-headline-md text-light-on-surface">Ingredients</h3>
                <ul className="flex flex-col gap-2">
                  {selectedRecipe.ingredients.map((ing) => (
                    <li
                      key={ing}
                      className="rounded-lg bg-light-surface-variant border border-light-outline px-4 py-2.5 font-body text-body-md text-light-on-surface"
                    >
                      {ing}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-gutter-sm pb-8">
                <h3 className="font-headline text-headline-md text-light-on-surface">Method</h3>
                <ol className="flex flex-col gap-3">
                  {selectedRecipe.steps.map((step, index) => (
                    <li key={step} className="flex items-start gap-gutter-sm">
                      <span className="w-6 h-6 rounded-full bg-lime text-on-lime font-label text-label-sm inline-flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <p className="font-body text-body-md text-light-on-surface">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Existing Functional Modals */}
      <SmartInputModal
        open={smartInputOpen}
        onClose={() => setSmartInputOpen(false)}
        onAddItems={(newItems) => {
          handleAddItems(newItems);
          setSmartInputOpen(false);
        }}
      />

      <AddItemModal
        open={addItemOpen}
        onClose={() => setAddItemOpen(false)}
        onAdd={(item) => {
          handleAddItems([item]);
          setAddItemOpen(false);
        }}
      />

      <RecipeModal
        open={recipeOpen}
        onClose={() => setRecipeOpen(false)}
        items={items.map((it) => ({
          ...it,
          availableQty: availableQty(it),
        }))}
        onRecipeSaved={() => setHistoryVersion((v) => v + 1)}
      />

      <RecipeHistoryModal
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        refreshKey={historyVersion}
      />

      <ReserveModal
        open={Boolean(activeReserveTarget)}
        item={activeReserveTarget}
        onClose={() => setReserveItemId(null)}
        onReserve={handleConfirmReserve}
        onClear={handleClearReserve}
        onCook={handleCookReserved}
      />
    </AppShell>
  );
}
