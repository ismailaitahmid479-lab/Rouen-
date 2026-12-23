import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  Pause,
  Play,
  Plus,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  DELIVERY_ZONES,
  HERO_SLIDES,
  ITEMS_PER_PAGE,
  PRODUCTS,
  type CartItem,
  type Category,
  type DeliveryZone,
  type Product,
  formatPrice,
} from './data/catalog';
import { ProductArtwork } from './components/ProductArtwork';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { OrdersAdminPanel } from './components/OrdersAdminPanel';
import {
  buildStoreWhatsAppUrl,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_TEL,
} from './lib/whatsapp';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const CART_STORAGE_KEY = 'rouen_bay_night_cart_v2';
const ZONE_STORAGE_KEY = 'rouen_bay_night_zone_v1';
const MAX_INITIAL_PAGES = Math.max(1, Math.ceil(PRODUCTS.length / ITEMS_PER_PAGE));

function readInitialPage(): number {
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('store-page-zydoZY') || params.get('page');
    const parsed = raw ? Number.parseInt(raw, 10) : 1;
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= MAX_INITIAL_PAGES) {
      return parsed;
    }
  } catch {
    // Ignore URL parsing errors
  }
  return 1;
}

function readInitialCart(): CartItem[] {
  try {
    const saved = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readInitialZone(): DeliveryZone {
  try {
    const savedId = window.localStorage.getItem(ZONE_STORAGE_KEY);
    const match = DELIVERY_ZONES.find((z) => z.id === savedId);
    if (match) return match;
  } catch {
    // Ignore storage errors
  }
  return DELIVERY_ZONES[0];
}

function getPaginationRange(
  current: number,
  total: number
): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  if (current > 3) {
    pages.push('ellipsis');
  }
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i += 1) {
    pages.push(i);
  }
  if (current < total - 2) {
    pages.push('ellipsis');
  }
  pages.push(total);
  return pages;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Tous');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [currentPage, setCurrentPage] = useState<number>(readInitialPage);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>(readInitialCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState<DeliveryZone>(readInitialZone);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [isHeroPlaying, setIsHeroPlaying] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isOrdersPanelOpen, setIsOrdersPanelOpen] = useState(() => {
    try {
      const url = new URL(window.location.href);
      return (
        url.hash === '#commandes' || url.searchParams.get('commandes') === '1'
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!isHeroPlaying) return;
    const timer = window.setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [isHeroPlaying]);

  const catalogRef = useRef<HTMLElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ZONE_STORAGE_KEY, selectedZone.id);
    } catch {
      // Ignore quota errors
    }
  }, [selectedZone]);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (currentPage === 1) {
        url.searchParams.delete('store-page-zydoZY');
      } else {
        url.searchParams.set('store-page-zydoZY', String(currentPage));
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history API errors in restricted contexts
    }
  }, [currentPage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCat =
        selectedCategory === 'Tous' ||
        product.categories.includes(selectedCategory);
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.categories.some((c) => c.toLowerCase().includes(query)) ||
        product.description.toLowerCase().includes(query) ||
        product.volume.toLowerCase().includes(query)
      );
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        sorted.sort((a, b) => a.name.localeCompare(b.name, 'fr'));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
        break;
    }
    return sorted;
  }, [selectedCategory, searchQuery, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);

  const visibleProducts = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, safePage]);

  const paginationItems = useMemo(
    () => getPaginationRange(safePage, totalPages),
    [safePage, totalPages]
  );

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCategoryChange = (category: Category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleQuickNavCategory = (category: Category) => {
    setSelectedCategory(category);
    setSearchQuery('');
    setCurrentPage(1);
    setIsMobileMenuOpen(false);
    scrollToCatalog();
  };

  const handlePageChange = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    scrollToCatalog();
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    const key = product.id;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          category: product.category,
          categories: product.categories,
          unitLabel: product.volume,
          price: product.price,
          quantity,
          image: product.image,
        },
      ];
    });

    showToast(`${product.name} ajouté au panier`);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleResetFilters = () => {
    setSelectedCategory('Tous');
    setSearchQuery('');
    setSortBy('featured');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-[#f7f9fc] text-[#0d1b2a]">
      {/* TOP BAR CONTRACT: 3 zones, single row, whitespace-nowrap */}
      <header className="sticky top-0 z-40 border-b border-[#0d1b2a]/8 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-serif text-2xl font-semibold tracking-tight text-[#0d1b2a] whitespace-nowrap shrink-0"
          >
            Rouen Bay Night
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-7 text-sm font-medium text-[#334155] md:flex"
          >
            <button
              type="button"
              onClick={() => handleQuickNavCategory('Tous')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0f52ba]"
            >
              Catalogue
            </button>
            <button
              type="button"
              onClick={() => handleQuickNavCategory('Alcools (Tous)')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0f52ba]"
            >
              Alcools
            </button>
            <button
              type="button"
              onClick={() => handleQuickNavCategory('Champagnes')}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0f52ba]"
            >
              Champagnes
            </button>
            <a
              href="#livraison"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0f52ba]"
            >
              Livraison
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#0f52ba]"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 primary action (+ mobile menu toggle) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="flex h-10 items-center gap-2 rounded-md bg-[#0f52ba] px-4 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#0a3f94] whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">Panier ({totalCartItems})</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((v) => !v)}
              aria-label={
                isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'
              }
              aria-expanded={isMobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#0d1b2a]/15 text-[#0d1b2a] md:hidden"
            >
              {isMobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation */}
        {isMobileMenuOpen && (
          <div className="border-t border-[#0d1b2a]/8 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-1 text-sm font-medium text-[#334155]">
              <button
                type="button"
                onClick={() => handleQuickNavCategory('Tous')}
                className="py-2.5 text-left hover:text-[#0f52ba]"
              >
                Catalogue complet
              </button>
              <button
                type="button"
                onClick={() => handleQuickNavCategory('Alcools (Tous)')}
                className="py-2.5 text-left hover:text-[#0f52ba]"
              >
                Alcools &amp; Spiritueux
              </button>
              <button
                type="button"
                onClick={() => handleQuickNavCategory('Champagnes')}
                className="py-2.5 text-left hover:text-[#0f52ba]"
              >
                Champagnes
              </button>
              <button
                type="button"
                onClick={() => handleQuickNavCategory('Sodas Jus Eaux')}
                className="py-2.5 text-left hover:text-[#0f52ba]"
              >
                Sodas, Jus &amp; Eaux
              </button>
              <a
                href="#livraison"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 text-left hover:text-[#0f52ba]"
              >
                Zones de livraison
              </a>
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-2.5 text-left hover:text-[#0f52ba]"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="accueil">
        {/* HERO: Deep midnight navy split seamlessly framing the night-shift supermarket banner */}
        <section className="bg-[#0d1b2a] text-white">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-stretch lg:grid-cols-12">
            <div className="flex flex-col justify-center px-4 py-12 sm:px-6 lg:col-span-5 lg:py-16 lg:pr-10 lg:pl-8">
              <p className="text-xs font-medium tracking-[0.04em] text-[#7dd3fc]">
                Rouen &amp; Métropole · 18h00 – 05h00
              </p>

              <h1 className="mt-3 font-serif text-[clamp(2.35rem,4.1vw,3.55rem)] font-semibold leading-[1.08] tracking-tight text-white text-balance">
                Épicerie de nuit &amp; livraison à Rouen
              </h1>

              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#cbd5e1]">
                Retrouvez nos {PRODUCTS.length} références — alcools, champagnes,
                vins, bières, sodas, jus, eaux, café &amp; thé, crèmerie &amp;
                frais, pâtes, épicerie salée &amp; sucrée, boulangerie et
                hygiène &amp; maison — livrées 7j/7 sur Rouen et ses alentours.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={scrollToCatalog}
                  className="h-12 rounded-md bg-[#1d4ed8] px-7 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#2563eb] whitespace-nowrap shrink-0"
                >
                  Voir les produits
                </button>
                <a
                  href="#livraison"
                  className="border-b border-white/40 pb-0.5 text-sm font-medium text-white transition-colors hover:border-[#7dd3fc] hover:text-[#7dd3fc] whitespace-nowrap shrink-0"
                >
                  Zones de livraison
                </a>
              </div>

              <p className="mt-5 text-xs font-medium text-[#cbd5e1]">
                Paiement uniquement à la livraison ·{' '}
                <span className="text-[#fcd34d]">
                  Carte bancaire (TPE) ou espèces
                </span>
              </p>
            </div>

            <div className="relative min-h-[270px] overflow-hidden bg-[#172c44] sm:min-h-[370px] lg:col-span-7 lg:min-h-[450px]">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === heroSlideIndex;
                const panClass =
                  idx % 2 === 0 ? 'animate-hero-pan-a' : 'animate-hero-pan-b';
                return (
                  <img
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    referrerPolicy="no-referrer"
                    aria-hidden={!isActive}
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ease-out ${
                      isActive
                        ? `opacity-100 ${isHeroPlaying ? panClass : ''}`
                        : 'opacity-0 pointer-events-none'
                    }`}
                  />
                );
              })}

              {/* Subtle bottom control bar for the animated sequence */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-[#0d1b2a]/85 via-[#0d1b2a]/40 to-transparent px-4 pb-3.5 pt-12 text-xs text-white">
                <div className="flex items-center gap-3.5 overflow-x-auto">
                  {HERO_SLIDES.map((slide, idx) => {
                    const active = idx === heroSlideIndex;
                    return (
                      <button
                        key={slide.step}
                        type="button"
                        onClick={() => setHeroSlideIndex(idx)}
                        className={`flex flex-col items-start gap-1 text-left transition-opacity whitespace-nowrap shrink-0 ${
                          active
                            ? 'opacity-100 font-medium'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                        <span>
                          {idx + 1}. {slide.step}
                        </span>
                        <span className="relative h-0.5 w-full overflow-hidden bg-white/30">
                          {active && (
                            <span
                              key={`prog-${heroSlideIndex}-${isHeroPlaying ? 'play' : 'pause'}`}
                              className={`block h-full w-full bg-[#7dd3fc] ${
                                isHeroPlaying ? 'animate-hero-progress' : ''
                              }`}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setIsHeroPlaying((p) => !p)}
                  aria-label={
                    isHeroPlaying
                      ? 'Mettre en pause l’animation'
                      : 'Reprendre l’animation'
                  }
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/35"
                >
                  {isHeroPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5 ml-0.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* 4-column crisp white service reassurance row */}
          <div className="border-b border-[#0d1b2a]/8 bg-white text-[#0d1b2a]">
            <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-[#0d1b2a]/8 sm:grid-cols-4 sm:divide-y-0">
              <div className="px-4 py-5 sm:px-6 lg:px-8">
                <p className="text-sm font-semibold text-[#0d1b2a] tabular-nums">
                  18h00 – 05h00
                </p>
                <p className="mt-0.5 text-xs text-[#526277]">
                  Ouvert 7 jours sur 7
                </p>
              </div>
              <div className="px-4 py-5 sm:px-6 lg:px-8">
                <p className="text-sm font-semibold text-[#0d1b2a] tabular-nums">
                  Livraison dès 40 €
                </p>
                <p className="mt-0.5 text-xs text-[#526277]">
                  Gratuite à partir de 50 €
                </p>
              </div>
              <div className="px-4 py-5 sm:px-6 lg:px-8">
                <p className="text-sm font-semibold text-[#0d1b2a] tabular-nums">
                  {PRODUCTS.length} produits
                </p>
                <p className="mt-0.5 text-xs text-[#526277]">
                  Cave, épicerie &amp; boulangerie
                </p>
              </div>
              <div className="px-4 py-5 sm:px-6 lg:px-8">
                <p className="text-sm font-semibold text-[#0d1b2a]">
                  Paiement à la livraison
                </p>
                <p className="mt-0.5 text-xs text-[#526277]">
                  CB (TPE) ou espèces, sans avance
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CATALOGUE SECTION */}
        <section
          id="catalogue"
          ref={catalogRef}
          className="scroll-mt-16 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            {/* Heading + Search / Sort bar */}
            <div className="flex flex-col gap-6 border-b border-[#0d1b2a]/10 pb-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#0d1b2a] text-balance">
                  Nos produits
                </h2>
                <p className="mt-2 text-sm text-[#526277]">
                  <span className="tabular-nums">
                    {filteredProducts.length} référence
                    {filteredProducts.length > 1 ? 's' : ''}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums">
                    Page {safePage} sur {totalPages}
                  </span>
                  {selectedCategory !== 'Tous' && (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span className="font-medium text-[#0e4aa6]">
                        {selectedCategory}
                      </span>
                    </>
                  )}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative flex-1 sm:w-64 sm:flex-none">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748b]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder="Rechercher un produit..."
                    aria-label="Rechercher un produit"
                    className="h-11 w-full rounded-md border border-[#0d1b2a]/15 bg-white pl-9 pr-3 text-sm text-[#0d1b2a] placeholder:text-[#64748b]"
                  />
                </div>

                <label className="sr-only" htmlFor="sort-select">
                  Trier les produits
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as SortOption);
                    setCurrentPage(1);
                  }}
                  className="h-11 rounded-md border border-[#0d1b2a]/15 bg-white px-3 text-sm text-[#0d1b2a]"
                >
                  <option value="featured">Tri : Sélection</option>
                  <option value="price-asc">Prix croissant</option>
                  <option value="price-desc">Prix décroissant</option>
                  <option value="name-asc">Nom (A – Z)</option>
                </select>
              </div>
            </div>

            {/* Category filter bar */}
            <div
              role="tablist"
              aria-label="Filtrer par catégorie"
              className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
            >
              {CATEGORIES.map((category) => {
                const isActive = category === selectedCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category)}
                    className={`h-10 shrink-0 rounded-md border px-4 text-xs font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? 'border-[#0f52ba] bg-[#0f52ba] text-white shadow-sm'
                        : 'border-[#0d1b2a]/12 bg-white text-[#334155] hover:border-[#0f52ba]/45 hover:text-[#0f52ba]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Product Grid */}
            {visibleProducts.length === 0 ? (
              <div className="mt-12 rounded-lg border border-[#0d1b2a]/10 bg-[#edf2f8] px-6 py-16 text-center">
                <p className="font-serif text-2xl font-medium text-[#0d1b2a]">
                  Aucun produit ne correspond à votre recherche
                </p>
                <p className="mt-2 text-sm text-[#526277]">
                  Essayez un autre mot-clé ou réinitialisez les filtres.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-6 h-11 rounded-md bg-[#0f52ba] px-6 text-sm font-medium text-white transition-colors hover:bg-[#0a3f94]"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
                {visibleProducts.map((product) => (
                  <article key={product.id} className="group flex flex-col">
                    <button
                      type="button"
                      onClick={() => setActiveProduct(product)}
                      className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#0d1b2a]/8 bg-white text-left shadow-[0_1px_2px_rgba(13,27,42,0.04)] transition-all duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-[#0f52ba]/30 group-hover:shadow-[0_8px_20px_rgba(13,27,42,0.08)]"
                    >
                      <ProductArtwork
                        name={product.name}
                        image={product.image}
                        className="h-full w-full"
                        paddingClass="p-4"
                      />
                    </button>

                    <div className="mt-4 flex flex-1 flex-col">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#526277]">
                        <span className="truncate">
                          {product.category}
                          {product.volume && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="tabular-nums">
                                {product.volume}
                              </span>
                            </>
                          )}
                        </span>
                        {product.ribbon && (
                          <span className="shrink-0 font-medium text-[#0e4aa6]">
                            {product.ribbon}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="mt-1.5 text-left"
                      >
                        <h3 className="text-base font-semibold leading-snug text-[#0d1b2a] transition-colors group-hover:text-[#0f52ba]">
                          {product.name}
                        </h3>
                      </button>

                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#526277]">
                        {product.description}
                      </p>

                      <div className="mt-auto flex items-center justify-between border-t border-[#0d1b2a]/8 pt-3.5 mt-4">
                        <div className="flex items-baseline gap-2">
                          <span className="text-[15px] font-semibold text-[#0d1b2a] tabular-nums">
                            {formatPrice(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs text-[#64748b] line-through tabular-nums">
                              {formatPrice(product.originalPrice)}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddToCart(product, 1)}
                          className="flex h-9 items-center gap-1.5 rounded-md bg-[#0f52ba] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#0a3f94] whitespace-nowrap shrink-0"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Ajouter</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Ellipsized Pagination (handles all pages cleanly) */}
            {totalPages > 1 && (
              <nav
                aria-label="Pagination du catalogue"
                className="mt-14 flex flex-wrap items-center justify-center gap-2 border-t border-[#0d1b2a]/8 pt-8"
              >
                <button
                  type="button"
                  onClick={() => handlePageChange(safePage - 1)}
                  disabled={safePage === 1}
                  className="flex h-10 items-center gap-1 rounded-md border border-[#0d1b2a]/15 bg-white px-3 text-xs font-medium text-[#0d1b2a] transition-colors hover:border-[#0f52ba]/50 hover:text-[#0f52ba] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Précédent</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {paginationItems.map((item, idx) =>
                    item === 'ellipsis' ? (
                      <span
                        key={`ellipsis-${idx}`}
                        aria-hidden="true"
                        className="px-1.5 text-xs text-[#64748b]"
                      >
                        …
                      </span>
                    ) : (
                      <button
                        key={item}
                        type="button"
                        onClick={() => handlePageChange(item)}
                        aria-current={item === safePage ? 'page' : undefined}
                        className={`flex h-10 min-w-10 items-center justify-center rounded-md border px-2 text-xs font-medium tabular-nums transition-colors ${
                          item === safePage
                            ? 'border-[#0f52ba] bg-[#0f52ba] text-white'
                            : 'border-[#0d1b2a]/15 bg-white text-[#334155] hover:border-[#0f52ba]/50 hover:text-[#0f52ba]'
                        }`}
                      >
                        {item}
                      </button>
                    )
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handlePageChange(safePage + 1)}
                  disabled={safePage === totalPages}
                  className="flex h-10 items-center gap-1 rounded-md border border-[#0d1b2a]/15 bg-white px-3 text-xs font-medium text-[#0d1b2a] transition-colors hover:border-[#0f52ba]/50 hover:text-[#0f52ba] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap"
                >
                  <span className="hidden sm:inline">Suivant</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </nav>
            )}
          </div>
        </section>

        {/* DELIVERY ZONES SECTION (Rouen & alentours) */}
        <section
          id="livraison"
          className="scroll-mt-16 border-t border-[#0d1b2a]/8 bg-[#edf2f8] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#0d1b2a] text-balance">
                  Livraison de nuit à Rouen &amp; alentours
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#334155]">
                  Sélectionnez votre commune pour vérifier immédiatement le
                  montant minimum de commande et le délai estimé selon votre
                  panier actuel.
                </p>

                <div className="mt-8 border-t border-[#0d1b2a]/10 pt-6">
                  <label
                    htmlFor="zone-checker"
                    className="block text-xs font-medium text-[#334155]"
                  >
                    Votre secteur
                  </label>
                  <select
                    id="zone-checker"
                    value={selectedZone.id}
                    onChange={(e) => {
                      const match = DELIVERY_ZONES.find(
                        (z) => z.id === e.target.value
                      );
                      if (match) setSelectedZone(match);
                    }}
                    className="mt-2 h-11 w-full rounded-md border border-[#0d1b2a]/15 bg-white px-3 text-sm text-[#0d1b2a]"
                  >
                    {DELIVERY_ZONES.map((zone) => (
                      <option key={zone.id} value={zone.id}>
                        {zone.name} ({zone.postalCodes})
                      </option>
                    ))}
                  </select>

                  <div className="mt-5 flex items-baseline justify-between text-sm">
                    <span className="text-[#526277]">
                      Minimum de commande
                    </span>
                    <span className="font-semibold text-[#0d1b2a] tabular-nums">
                      {formatPrice(selectedZone.minOrder)}
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between text-sm">
                    <span className="text-[#526277]">
                      Livraison gratuite dès
                    </span>
                    <span className="font-semibold text-[#0d1b2a] tabular-nums">
                      {formatPrice(selectedZone.minFree)}
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between text-sm">
                    <span className="text-[#526277]">Délai moyen estimé</span>
                    <span className="font-semibold text-[#0d1b2a] tabular-nums">
                      {selectedZone.eta}
                    </span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between text-sm">
                    <span className="text-[#526277]">Votre panier actuel</span>
                    <span className="font-semibold text-[#0d1b2a] tabular-nums">
                      {formatPrice(cartSubtotal)}
                    </span>
                  </div>

                  <p className="mt-4 text-xs text-[#334155]">
                    {cartSubtotal >= selectedZone.minFree ? (
                      <span className="font-medium text-[#0e4aa6]">
                        Votre commande bénéficie de la livraison gratuite vers{' '}
                        {selectedZone.name}.
                      </span>
                    ) : cartSubtotal < selectedZone.minOrder ? (
                      <span>
                        Ajoutez{' '}
                        <strong className="font-semibold text-[#0d1b2a] tabular-nums">
                          {formatPrice(selectedZone.minOrder - cartSubtotal)}
                        </strong>{' '}
                        pour la livraison (gratuite dès{' '}
                        <span className="tabular-nums">
                          {formatPrice(selectedZone.minFree)}
                        </span>
                        ).
                      </span>
                    ) : (
                      <span>
                        Ajoutez{' '}
                        <strong className="font-semibold text-[#0d1b2a] tabular-nums">
                          {formatPrice(selectedZone.minFree - cartSubtotal)}
                        </strong>{' '}
                        pour la livraison gratuite (ou{' '}
                        <span className="tabular-nums">
                          {formatPrice(selectedZone.feeBelowMin)}
                        </span>{' '}
                        en dessous de{' '}
                        <span className="tabular-nums">
                          {formatPrice(selectedZone.minFree)}
                        </span>
                        ).
                      </span>
                    )}
                  </p>
                  <p className="mt-3 border-t border-[#0d1b2a]/10 pt-3 text-xs font-medium text-[#334155]">
                    Règlement uniquement à la réception : carte bancaire (TPE
                    sans contact) ou espèces.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="overflow-x-auto rounded-lg border border-[#0d1b2a]/8 bg-white shadow-[0_1px_3px_rgba(13,27,42,0.04)]">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#0d1b2a]/10 bg-[#f7f9fc] text-xs text-[#526277]">
                        <th className="py-3.5 pl-5 pr-4 font-medium">
                          Secteur desservi
                        </th>
                        <th className="px-4 py-3.5 font-medium">Délai</th>
                        <th className="py-3.5 pl-4 pr-3 text-right font-medium">
                          Minimum
                        </th>
                        <th className="py-3.5 pl-3 pr-5 text-right font-medium">
                          Gratuite dès
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#0d1b2a]/8">
                      {DELIVERY_ZONES.map((zone) => {
                        const active = zone.id === selectedZone.id;
                        return (
                          <tr
                            key={zone.id}
                            onClick={() => setSelectedZone(zone)}
                            className={`cursor-pointer transition-colors ${
                              active ? 'bg-[#e7eef7]' : 'hover:bg-[#f7f9fc]'
                            }`}
                          >
                            <td className="py-3.5 pl-5 pr-4">
                              <span
                                className={`block font-medium ${
                                  active ? 'text-[#0e4aa6]' : 'text-[#0d1b2a]'
                                }`}
                              >
                                {zone.name}
                              </span>
                              <span className="text-xs text-[#526277] tabular-nums">
                                {zone.postalCodes}
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-4 py-3.5 text-xs text-[#334155] tabular-nums">
                              {zone.eta}
                            </td>
                            <td className="whitespace-nowrap py-3.5 pl-4 pr-3 text-right text-xs font-medium text-[#334155] tabular-nums">
                              {formatPrice(zone.minOrder)}
                            </td>
                            <td className="whitespace-nowrap py-3.5 pl-3 pr-5 text-right font-semibold text-[#0d1b2a] tabular-nums">
                              {formatPrice(zone.minFree)}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="contact" className="bg-[#0d1b2a] text-[#e2e8f0]">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-3xl font-semibold tracking-tight text-white">
                Rouen Bay Night
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#b2c2d6]">
                Épicerie de nuit, cave et livraison express à Rouen et dans sa
                métropole. Ouvert tous les soirs de 18h00 à 05h00.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold text-white">
                Catégories
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#b2c2d6]">
                {(
                  [
                    'Alcools (Tous)',
                    'Vodka',
                    'Whisky',
                    'Rhum',
                    'Gin',
                    'Téquila',
                    'Champagnes',
                    'Vins',
                    'Bières',
                    'Sodas Jus Eaux',
                    'Salé',
                    'Sucré',
                    'Boulangerie',
                    'Café et Thé',
                    'Crèmerie & Frais',
                    'Pâtes & Épicerie',
                    'Hygiène & Maison',
                  ] as Category[]
                ).map((cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => handleQuickNavCategory(cat)}
                      className="text-left transition-colors hover:text-[#7dd3fc]"
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold text-white">
                Contact &amp; Horaires
              </h3>
              <dl className="mt-4 space-y-2.5 text-sm text-[#b2c2d6]">
                <div>
                  <dt className="sr-only">Secteur</dt>
                  <dd>Rouen Centre-Ville, 76000 Rouen</dd>
                </div>
                <div>
                  <dt className="sr-only">Horaires</dt>
                  <dd className="tabular-nums">Tous les jours : 18h00 – 05h00</dd>
                </div>
                <div>
                  <dt className="sr-only">Paiement</dt>
                  <dd>Paiement à la livraison (CB TPE ou espèces)</dd>
                </div>
                <div>
                  <dt className="sr-only">Téléphone</dt>
                  <dd>
                    <a
                      href={`tel:${STORE_PHONE_TEL}`}
                      className="tabular-nums transition-colors hover:text-[#7dd3fc]"
                    >
                      {STORE_PHONE_DISPLAY}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">WhatsApp</dt>
                  <dd>
                    <a
                      href={buildStoreWhatsAppUrl(
                        'Bonjour Rouen Bay Night, je souhaite passer une commande.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#86efac] transition-colors hover:text-[#bbf7d0]"
                    >
                      Commander sur WhatsApp
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Email</dt>
                  <dd>
                    <a
                      href="mailto:contact@rouenbaynight.fr"
                      className="transition-colors hover:text-[#7dd3fc]"
                    >
                      contact@rouenbaynight.fr
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-[#94a3b8] sm:flex-row sm:items-center sm:justify-between">
            <p>
              L’abus d’alcool est dangereux pour la santé, à consommer avec
              modération. Vente interdite aux mineurs de moins de 18 ans.
            </p>
            <div className="flex flex-wrap items-center gap-4 whitespace-nowrap shrink-0">
              <button
                type="button"
                onClick={() => setIsOrdersPanelOpen(true)}
                className="text-xs text-[#b2c2d6] underline decoration-white/25 transition-colors hover:text-[#7dd3fc] hover:decoration-[#7dd3fc]"
              >
                Espace gérant · Commandes
              </button>
              <p>© {new Date().getFullYear()} Rouen Bay Night</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Subtle toast feedback when adding to cart */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-md bg-[#0d1b2a] px-5 py-3 text-xs font-medium text-white shadow-xl animate-subtle-rise whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-over Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        selectedZone={selectedZone}
        onSelectZone={setSelectedZone}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Owner Real-Time FIFO Order Queue Panel */}
      <OrdersAdminPanel
        isOpen={isOrdersPanelOpen}
        onClose={() => setIsOrdersPanelOpen(false)}
      />
    </div>
  );
}
