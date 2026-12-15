import React from 'react';
import { ArrowRight, Sprout, ShoppingBag, BookOpen, MessageCircle, Mail } from 'lucide-react';
import { CONTACT } from '../constants/contact';
import { InstagramIcon, YouTubeIcon } from './SocialIcons';
import homeBg from '../assets/home-bg.jpg';

export default function Hero({
  categories = [],
  featuredProducts = [],
  onSelectCategory,
  onQuickView,
  onNavigatePage
}) {
  const microgreensCategories = categories.filter((c) => (c.segment || 'Microgreens') === 'Microgreens');
  const foodCategories = categories.filter((c) => c.segment === 'Food Products');
  const firstMicrogreen = microgreensCategories[0]?.name || categories[0]?.name || 'Fresh Greens';
  const firstFood = foodCategories[0]?.name || 'Vegetables and fruits';

  return (
    <div className="bg-white">
      {/* BAND 1: Full-Bleed Home Hero with Light Frosted Card Overlay (no green shade wash) */}
      <section className="relative min-h-[580px] lg:min-h-[650px] flex items-center border-b border-neutral-200 overflow-hidden pt-24 pb-14">
        <img
          src={homeBg}
          alt="Natrulir Microgreens Seed Pack, Vegetable Seeds, and Healthy Snacks"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Subtle light left fade for readability without green tinting */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/25 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 bg-white/90 backdrop-blur-md border border-neutral-200 p-7 sm:p-10 space-y-5 shadow-lg">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-100 border border-neutral-200 text-[10px] uppercase tracking-[0.22em] font-bold text-[#3e8914]">
              <Sprout className="w-3.5 h-3.5" />
              <span>Natrulir Microgreens</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#181c18] leading-[1.1] tracking-tight">
              Fresh Microgreens & Pure Food Products
            </h1>

            <p className="text-sm text-neutral-600 leading-relaxed">
              Living greens, home growing kits, high-germination seeds, workshops, subscription plans, and farm-fresh food products — organized cleanly page by page.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onSelectCategory(firstMicrogreen)}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#181c18] hover:bg-[#3e8914] text-white text-xs uppercase tracking-[0.16em] font-semibold transition"
              >
                <span>Explore Microgreens</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onSelectCategory(firstFood)}
                className="inline-flex items-center gap-2 px-5 py-3 bg-white hover:bg-neutral-100 text-[#181c18] border border-neutral-300 text-xs uppercase tracking-[0.16em] font-semibold transition"
              >
                <span>Food Products</span>
              </button>

              <a
                href={CONTACT.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#3e8914] hover:bg-[#181c18] text-white text-xs uppercase tracking-[0.14em] font-semibold transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline Section Marker 01 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center justify-center py-8">
        <div className="w-full h-[1px] bg-neutral-200" />
        <span className="absolute bg-white border border-neutral-300 w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold text-[#181c18]">
          01
        </span>
      </div>

      {/* BAND 2: Segment & Category Directory (Clean Light Surfaces) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Segment 1: Microgreens */}
          <div className="bg-white border border-neutral-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-[#3e8914]">
                  Product Segment 01
                </span>
                <Sprout className="w-4 h-4 text-[#3e8914]" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#181c18] mt-1">
                Microgreens
              </h2>
              <p className="text-xs text-neutral-600 mt-1">
                Select any category below to open its dedicated page.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6">
                {microgreensCategories.map((cat, idx) => (
                  <button
                    key={cat.id}
                    onClick={() => onSelectCategory(cat.name)}
                    className="flex items-center justify-between px-4 py-3 border border-neutral-200 bg-neutral-50 hover:bg-[#181c18] hover:text-white hover:border-[#181c18] text-left transition group"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-[#3e8914] group-hover:text-white/70 mr-2">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs font-bold">{cat.name}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#3e8914] group-hover:text-white" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Segment 2: Food Products */}
          <div className="bg-neutral-50 border border-neutral-200 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-[#3e8914]">
                  Product Segment 02
                </span>
                <ShoppingBag className="w-4 h-4 text-[#3e8914]" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#181c18] mt-1">
                Food Products
              </h2>
              <p className="text-xs text-neutral-600 mt-1">
                Select any category below to open its dedicated page.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-6">
                {foodCategories.map((cat, idx) => (
                  <button
                    key={cat.id}
                    onClick={() => onSelectCategory(cat.name)}
                    className="flex items-center justify-between px-4 py-3 border border-neutral-200 bg-white hover:bg-[#181c18] hover:text-white hover:border-[#181c18] text-left transition group"
                  >
                    <div>
                      <span className="text-[10px] font-mono text-[#3e8914] group-hover:text-white/70 mr-2">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-xs font-bold">{cat.name}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-[#3e8914] group-hover:text-white" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
          <div className="flex items-end justify-between mb-6 pb-3 border-b border-neutral-200">
            <div>
              <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-[#3e8914]">
                Featured Selection
              </span>
              <h2 className="font-serif text-2xl font-bold text-[#181c18]">Highlighted Products</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.slice(0, 3).map((product) => (
              <div
                key={product.id}
                onClick={() => onQuickView && onQuickView(product)}
                className="bg-white border border-neutral-200 hover:border-[#3e8914] p-5 cursor-pointer transition"
              >
                <div className="aspect-[4/3] bg-neutral-100 border border-neutral-200 mb-3 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#3e8914]">{product.category}</span>
                <h3 className="font-serif text-lg font-bold text-[#181c18] mt-1">{product.name}</h3>
                <div className="mt-2 font-serif text-base font-bold text-[#181c18]">
                  ₹{parseFloat(product.price).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Hairline Section Marker 02 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative flex items-center justify-center py-6">
        <div className="w-full h-[1px] bg-neutral-200" />
        <span className="absolute bg-white border border-neutral-300 w-9 h-9 rounded-full flex items-center justify-center text-[11px] font-bold text-[#181c18]">
          02
        </span>
      </div>

      {/* BAND 3: Insights (Gallery & Blogs) + Official Channels */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            onClick={() => onNavigatePage('gallery')}
            className="bg-white border border-neutral-200 hover:border-[#3e8914] p-6 cursor-pointer transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">Insights</span>
                <BookOpen className="w-4 h-4 text-[#3e8914]" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#181c18] mt-1">Gallery</h3>
              <p className="text-xs text-neutral-600 mt-2">
                View photos from our harvests, grow setups, and food products.
              </p>
            </div>
            <span className="mt-5 text-[11px] uppercase tracking-wider font-bold text-[#3e8914]">
              Open Gallery →
            </span>
          </div>

          <div
            onClick={() => onNavigatePage('blogs')}
            className="bg-white border border-neutral-200 hover:border-[#3e8914] p-6 cursor-pointer transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">Insights</span>
                <BookOpen className="w-4 h-4 text-[#3e8914]" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#181c18] mt-1">Blogs</h3>
              <p className="text-xs text-neutral-600 mt-2">
                Read guides on microgreens cultivation, nutrition, and natural food living.
              </p>
            </div>
            <span className="mt-5 text-[11px] uppercase tracking-wider font-bold text-[#3e8914]">
              Read Blogs →
            </span>
          </div>

          <div className="bg-neutral-50 border border-neutral-200 p-6 flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">Connect Directly</span>
              <h3 className="font-serif text-2xl font-bold text-[#181c18] mt-1">Natrulir Channels</h3>
              <div className="mt-3 space-y-2 text-xs text-[#181c18]">
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#3e8914] font-semibold">
                  <MessageCircle className="w-3.5 h-3.5 text-[#3e8914]" /> WhatsApp: {CONTACT.whatsappNumber}
                </a>
                <a href={CONTACT.emailUrl} className="flex items-center gap-2 hover:text-[#3e8914]">
                  <Mail className="w-3.5 h-3.5 text-[#3e8914]" /> {CONTACT.email}
                </a>
                <a href={CONTACT.instagramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#3e8914]">
                  <InstagramIcon className="w-3.5 h-3.5 text-[#3e8914]" /> @{CONTACT.instagramId}
                </a>
                <a href={CONTACT.youtubeUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#3e8914]">
                  <YouTubeIcon className="w-3.5 h-3.5 text-[#3e8914]" /> YouTube Channel
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
