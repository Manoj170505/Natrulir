import React from 'react';
import ProductCard from './ProductCard';
import { ArrowLeft, ArrowRight, SlidersHorizontal, MessageCircle } from 'lucide-react';
import { CONTACT } from '../constants/contact';

export default function ProductGrid({
  products,
  loading,
  categories = [],
  activeCategory,
  onSelectCategory,
  sortBy,
  setSortBy,
  onAddToCart,
  onQuickView,
  searchTerm,
  onClearSearch,
  onBackHome
}) {
  const currentIndex = categories.findIndex((c) => c.name === activeCategory);
  const currentCategoryObj = currentIndex >= 0 ? categories[currentIndex] : null;
  const prevCategory = currentIndex > 0 ? categories[currentIndex - 1] : null;
  const nextCategory =
    currentIndex >= 0 && currentIndex < categories.length - 1
      ? categories[currentIndex + 1]
      : null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Page-to-Page Category Stepper Bar */}
      {!searchTerm && categories.length > 0 && (
        <div className="bg-white border border-neutral-200 p-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onBackHome}
              className="px-3 py-1.5 border border-neutral-200 text-[10px] uppercase tracking-[0.16em] font-semibold text-[#181c18] hover:bg-neutral-100 transition"
            >
              Home
            </button>
            <span className="text-neutral-300">/</span>
            <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#3e8914]">
              Page {currentIndex >= 0 ? String(currentIndex + 1).padStart(2, '0') : '—'} of {String(categories.length).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {categories.map((cat, idx) => {
              const active = cat.name === activeCategory;
              return (
                <button
                  key={cat.id}
                  onClick={() => onSelectCategory(cat.name)}
                  className={`px-3 py-1.5 text-[11px] uppercase tracking-[0.1em] font-semibold whitespace-nowrap border transition ${
                    active
                      ? 'bg-[#181c18] text-white border-[#181c18]'
                      : 'bg-white text-[#181c18] border-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  <span className={active ? 'text-[#a5dc44] mr-1.5' : 'text-[#3e8914] mr-1.5'}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {cat.name}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => prevCategory && onSelectCategory(prevCategory.name)}
              disabled={!prevCategory}
              className="inline-flex items-center gap-1 px-3 py-1.5 border border-neutral-300 text-[10px] uppercase tracking-[0.14em] font-bold text-[#181c18] hover:bg-neutral-100 disabled:opacity-35 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <button
              onClick={() => nextCategory && onSelectCategory(nextCategory.name)}
              disabled={!nextCategory}
              className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#181c18] text-white hover:bg-[#3e8914] text-[10px] uppercase tracking-[0.14em] font-bold disabled:opacity-35 transition"
            >
              Next <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Clean Light Category Header */}
      <div className="bg-neutral-50 border border-neutral-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.24em] font-bold text-[#3e8914]">
              {searchTerm
                ? 'Catalog Search Results'
                : currentCategoryObj?.segment || 'Microgreens'}
            </span>
            <span className="h-[1px] w-10 bg-neutral-300" />
            <span className="text-[10px] uppercase tracking-[0.18em] font-semibold text-neutral-500">
              {products.length} {products.length === 1 ? 'Product' : 'Products'}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#181c18] tracking-tight">
            {searchTerm ? `Results for "${searchTerm}"` : activeCategory}
          </h1>

          {currentCategoryObj?.description && !searchTerm && (
            <p className="text-xs sm:text-sm text-neutral-600 max-w-2xl leading-relaxed">
              {currentCategoryObj.description}
            </p>
          )}
        </div>

        <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-3">
          {searchTerm && (
            <button
              onClick={onClearSearch}
              className="px-4 py-2.5 border border-[#181c18] bg-white text-[#181c18] text-[11px] uppercase tracking-wider font-semibold hover:bg-[#181c18] hover:text-white transition"
            >
              Clear Search
            </button>
          )}

          <div className="flex items-center gap-2 bg-white px-3.5 py-2.5 border border-neutral-300 text-xs">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#3e8914]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-[#181c18] font-semibold focus:outline-none cursor-pointer"
            >
              <option value="default">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white border border-neutral-200 p-5 animate-pulse h-96 flex flex-col justify-between">
              <div className="w-24 h-4 bg-neutral-200" />
              <div className="w-full h-52 bg-neutral-100 my-4" />
              <div className="space-y-2">
                <div className="w-3/4 h-4 bg-neutral-200" />
                <div className="w-1/2 h-3 bg-neutral-100" />
              </div>
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-16 bg-white border border-neutral-200 p-8">
          <h3 className="font-serif text-2xl font-bold text-[#181c18]">
            {searchTerm ? 'No matching products found' : `${activeCategory} — Catalog Updating`}
          </h3>
          <p className="text-xs text-neutral-600 mt-2 max-w-md mx-auto leading-relaxed">
            {searchTerm
              ? 'Try another keyword or clear your search filter.'
              : `No products have been published under ${activeCategory} yet. Reach out directly on WhatsApp to enquire or place a custom order.`}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={CONTACT.whatsappCategoryUrl(activeCategory || 'Natrulir products')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3e8914] hover:bg-[#181c18] text-white text-xs uppercase tracking-wider font-semibold transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp</span>
            </a>

            {searchTerm && (
              <button
                onClick={onClearSearch}
                className="px-5 py-2.5 bg-[#181c18] text-white text-xs uppercase tracking-wider font-semibold"
              >
                Reset Search
              </button>
            )}

            {!searchTerm && nextCategory && (
              <button
                onClick={() => onSelectCategory(nextCategory.name)}
                className="px-5 py-2.5 bg-neutral-100 border border-neutral-300 text-[#181c18] text-xs uppercase tracking-wider font-semibold hover:bg-neutral-200 transition"
              >
                Next Page: {nextCategory.name} →
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      )}

      {/* Bottom Page-to-Page Navigation Footer */}
      {!searchTerm && categories.length > 1 && (
        <div className="pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <button
            onClick={() => prevCategory && onSelectCategory(prevCategory.name)}
            disabled={!prevCategory}
            className="flex items-center justify-between sm:justify-start gap-3 px-5 py-3.5 border border-neutral-300 bg-white hover:bg-neutral-50 disabled:opacity-35 transition text-left"
          >
            <ArrowLeft className="w-4 h-4 text-[#3e8914]" />
            <div>
              <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-500 block">Previous Page</span>
              <span className="font-serif text-sm font-bold text-[#181c18]">
                {prevCategory ? prevCategory.name : 'Start of Catalog'}
              </span>
            </div>
          </button>

          <div className="text-center text-[11px] uppercase tracking-[0.2em] font-bold text-neutral-500">
            Page {currentIndex >= 0 ? currentIndex + 1 : 1} of {categories.length}
          </div>

          <button
            onClick={() => nextCategory && onSelectCategory(nextCategory.name)}
            disabled={!nextCategory}
            className="flex items-center justify-between sm:justify-end gap-3 px-5 py-3.5 border border-[#181c18] bg-[#181c18] hover:bg-[#3e8914] hover:border-[#3e8914] text-white disabled:opacity-35 transition text-right"
          >
            <div>
              <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-300 block">Next Page</span>
              <span className="font-serif text-sm font-bold text-white">
                {nextCategory ? nextCategory.name : 'End of Catalog'}
              </span>
            </div>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </section>
  );
}
