import React, { useState, useRef, useEffect } from 'react';
import { ShoppingBag, Search, ChevronDown, Menu, X, ArrowRight, LayoutDashboard, Truck } from 'lucide-react';
import logoIcon from '../assets/logo-icon.png';
import logoWordmark from '../assets/logo-wordmark.png';

export default function Navbar({
  cartCount,
  onOpenCart,
  searchTerm,
  setSearchTerm,
  onOpenTracker,
  categories = [],
  activePage,
  activeCategory,
  onNavigateHome,
  onNavigateCategory,
  onNavigatePage,
  onSearchSubmit
}) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [insightsOpen, setInsightsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const moreRef = useRef(null);
  const insightsRef = useRef(null);

  const prioritizedCategories = categories.filter((c) => c.isPrioritized);
  const moreCategories = categories.filter((c) => !c.isPrioritized);

  const moreMicrogreens = moreCategories.filter((c) => (c.segment || 'Microgreens') === 'Microgreens');
  const moreFoodProducts = moreCategories.filter((c) => c.segment === 'Food Products');

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) setMoreOpen(false);
      if (insightsRef.current && !insightsRef.current.contains(e.target)) setInsightsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategoryClick = (categoryName) => {
    setMoreOpen(false);
    setInsightsOpen(false);
    setMobileMenuOpen(false);
    onNavigateCategory(categoryName);
  };

  const isHome = activePage === 'home';

  return (
    <header
      className={`${
        isHome
          ? 'fixed top-0 left-0 right-0 bg-[#181c18]/70'
          : 'sticky top-0 bg-[#181c18]/95'
      } z-40 backdrop-blur-md border-b border-white/15 transition-colors`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Left: Uploaded Logo Icon + Wordmark + Nav Links */}
          <div className="flex items-center gap-6 lg:gap-8">
            <button
              onClick={onNavigateHome}
              className="flex items-center gap-2 shrink-0 focus:outline-none"
              aria-label="Natrulir Home"
            >
              <img src={logoIcon} alt="Natrulir emblem" className="h-8 w-8 object-contain" />
              <img src={logoWordmark} alt="Natrulir" className="h-6 w-auto object-contain" />
            </button>

            <nav className="hidden lg:flex items-center gap-1 text-[13px] font-medium text-white/90">
              <button
                onClick={onNavigateHome}
                className={`px-3.5 py-2 transition ${
                  isHome ? 'bg-white/15 text-white' : 'hover:bg-white/10 hover:text-white'
                }`}
              >
                Home
              </button>

              {prioritizedCategories.map((cat) => {
                const isCurrent = activePage === 'category' && activeCategory === cat.name;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.name)}
                    className={`px-3 py-2 whitespace-nowrap transition ${
                      isCurrent ? 'bg-white/15 text-white' : 'hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}

              {moreCategories.length > 0 && (
                <div className="relative" ref={moreRef}>
                  <button
                    onClick={() => {
                      setMoreOpen(!moreOpen);
                      setInsightsOpen(false);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-2 whitespace-nowrap transition ${
                      activePage === 'category' && moreCategories.some((c) => c.name === activeCategory)
                        ? 'bg-white/15 text-white'
                        : 'hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>More Categories</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {moreOpen && (
                    <div className="absolute left-0 top-full mt-2 w-80 bg-white border border-neutral-300 shadow-2xl z-50 max-h-[75vh] overflow-y-auto text-[#181c18]">
                      {moreMicrogreens.length > 0 && (
                        <div>
                          <div className="px-4 py-2 bg-neutral-100 border-b border-neutral-200 text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">
                            Microgreens ({moreMicrogreens.length})
                          </div>
                          <div className="divide-y divide-neutral-200">
                            {moreMicrogreens.map((cat) => (
                              <button
                                key={cat.id}
                                onClick={() => handleCategoryClick(cat.name)}
                                className={`w-full text-left px-4 py-2.5 flex items-center justify-between transition-colors ${
                                  activePage === 'category' && activeCategory === cat.name
                                    ? 'bg-neutral-100'
                                    : 'hover:bg-neutral-50'
                                }`}
                              >
                                <div>
                                  <div className="text-xs font-bold tracking-wider uppercase">{cat.name}</div>
                                  <div className="text-[10px] text-neutral-500">{cat.productCount || 0} items</div>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-[#3e8914]" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {moreFoodProducts.length > 0 && (
                        <div>
                          <div className="px-4 py-2 bg-neutral-100 border-y border-neutral-200 text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">
                            Food Products ({moreFoodProducts.length})
                          </div>
                          <div className="divide-y divide-neutral-200">
                            {moreFoodProducts.map((cat) => (
                              <button
                                key={cat.id}
                                onClick={() => handleCategoryClick(cat.name)}
                                className={`w-full text-left px-4 py-2.5 flex items-center justify-between transition-colors ${
                                  activePage === 'category' && activeCategory === cat.name
                                    ? 'bg-neutral-100'
                                    : 'hover:bg-neutral-50'
                                }`}
                              >
                                <div>
                                  <div className="text-xs font-bold tracking-wider uppercase">{cat.name}</div>
                                  <div className="text-[10px] text-neutral-500">{cat.productCount || 0} items</div>
                                </div>
                                <ArrowRight className="w-3.5 h-3.5 text-[#3e8914]" />
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="relative" ref={insightsRef}>
                <button
                  onClick={() => {
                    setInsightsOpen(!insightsOpen);
                    setMoreOpen(false);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-2 whitespace-nowrap transition ${
                    activePage === 'gallery' || activePage === 'blogs'
                      ? 'bg-white/15 text-white'
                      : 'hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <span>Insights</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${insightsOpen ? 'rotate-180' : ''}`} />
                </button>

                {insightsOpen && (
                  <div className="absolute left-0 top-full mt-2 w-52 bg-white border border-neutral-300 shadow-xl z-50 text-[#181c18]">
                    <div className="px-4 py-2 bg-neutral-100 border-b border-neutral-200 text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">
                      Insights
                    </div>
                    <div className="divide-y divide-neutral-200">
                      <button
                        onClick={() => {
                          setInsightsOpen(false);
                          onNavigatePage('gallery');
                        }}
                        className="w-full text-left px-4 py-3 flex items-center justify-between hover:bg-neutral-50 text-xs font-bold uppercase tracking-wider"
                      >
                        <span>Gallery</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#3e8914]" />
                      </button>
                      <button
                        onClick={() => {
                          setInsightsOpen(false);
                          onNavigatePage('blogs');
                        }}
                        className="w-full text-left px-4 py-3 flex items-center justify-between hover:bg-neutral-50 text-xs font-bold uppercase tracking-wider"
                      >
                        <span>Blogs</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#3e8914]" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Right Action Pair */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className={`p-2 border transition ${
                searchOpen
                  ? 'bg-white text-[#181c18] border-white'
                  : 'border-white/25 text-white hover:bg-white/10'
              }`}
              aria-label="Toggle Search"
              title="Search Products"
            >
              <Search className="w-4 h-4" />
            </button>

            <a
              href="http://localhost:5174"
              target="_blank"
              rel="noreferrer"
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 border border-white/20 text-white/90 hover:bg-white/10 text-xs font-medium transition"
              title="Open Admin Console"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Admin</span>
            </a>

            <button
              onClick={onOpenTracker}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 border border-white/30 bg-black/25 hover:bg-white/15 text-white text-xs font-medium transition"
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Track Order</span>
            </button>

            <button
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-neutral-100 text-[#181c18] text-xs font-semibold transition"
              aria-label="View Bag"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#3e8914]" />
              <span>Bag ({cartCount})</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 border border-white/25 text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (onSearchSubmit) onSearchSubmit();
            }}
            className="pb-4 pt-2 flex gap-2 border-t border-white/15"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-2.5 text-[#3e8914]" />
              <input
                type="text"
                autoFocus
                placeholder="Search microgreens, kits, seeds, food products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs bg-white border border-neutral-300 text-[#181c18] placeholder-neutral-400 focus:outline-none"
              />
            </div>
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="px-4 py-2 bg-white text-[#181c18] text-xs uppercase tracking-wider font-semibold"
              >
                Clear
              </button>
            )}
          </form>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white/15 space-y-2 bg-[#181c18] text-white max-h-[75vh] overflow-y-auto px-1">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateHome();
              }}
              className="block w-full text-left px-3 py-2 text-xs uppercase tracking-wider font-semibold border border-white/20 bg-white/10"
            >
              Home
            </button>

            <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/70 pt-2 px-1">
              Prioritized Categories
            </div>
            {prioritizedCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.name)}
                className="block w-full text-left px-3 py-2 text-xs font-semibold hover:bg-white/10 border border-white/10"
              >
                {cat.name}
              </button>
            ))}

            {moreCategories.length > 0 && (
              <>
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-white/70 pt-2 px-1">
                  More Categories
                </div>
                {moreCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryClick(cat.name)}
                    className="block w-full text-left px-3 py-2 text-xs font-medium hover:bg-white/10 border border-white/10"
                  >
                    {cat.name}
                  </button>
                ))}
              </>
            )}

            <div className="grid grid-cols-3 gap-2 pt-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onNavigatePage('gallery'); }}
                className="px-3 py-2 text-[11px] uppercase tracking-wider font-semibold border border-white/20 text-center"
              >
                Gallery
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onNavigatePage('blogs'); }}
                className="px-3 py-2 text-[11px] uppercase tracking-wider font-semibold border border-white/20 text-center"
              >
                Blogs
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenTracker(); }}
                className="px-3 py-2 text-[11px] uppercase tracking-wider font-semibold bg-white text-[#181c18] text-center"
              >
                Track
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
