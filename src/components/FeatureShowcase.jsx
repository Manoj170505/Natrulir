import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function FeatureShowcase({ categories = [], onSelectCategory }) {
  const firstCat = categories[0]?.name || 'Live Microgreens';
  const secondCat = categories[1]?.name || 'Grow Kits';

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Page Header */}
      <div className="bg-[#e8fccf] border border-[#134611]/20 p-8 sm:p-12">
        <span className="text-[10px] uppercase tracking-[0.24em] font-bold text-[#3e8914]">
          Backed by Clinical Nutrition
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#134611] mt-2 leading-tight">
          Why Microgreens? Concentrated Vitality
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#134611]/80 max-w-3xl leading-relaxed">
          Studies show microgreens hold up to <strong>40 times higher concentrations</strong> of bioavailable enzymes, polyphenols, and essential minerals than mature vegetables.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { val: '50×', title: 'Sulforaphane', sub: 'Broccoli brassica shoots' },
            { val: '40×', title: 'Vitamin C & E', sub: 'Radish & sunflower shoots' },
            { val: '100%', title: 'Bio-Available', sub: 'Living plant enzymes' },
            { val: '0g', title: 'Pesticides', sub: 'Pure filtered spring water' }
          ].map((stat) => (
            <div key={stat.title} className="bg-[#ffffff] border border-[#134611]/20 p-5">
              <div className="text-3xl font-serif font-bold text-[#3e8914]">{stat.val}</div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#134611] mt-1">{stat.title}</div>
              <div className="text-[11px] text-[#134611]/70 mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 2-Column Editorial Spotlight */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#ffffff] border border-[#134611]/20 p-8 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">
              Cultivated with Care
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#134611] mt-1">
              Harvested Daily Trays
            </h2>
            <p className="text-xs sm:text-sm text-[#134611]/75 mt-3 leading-relaxed">
              Freshly harvested living trays delivered at peak vitality — pairing high cellular nutrition with crisp culinary texture.
            </p>
            <button
              onClick={() => onSelectCategory(firstCat)}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#134611] hover:bg-[#3e8914] text-[#ffffff] text-xs uppercase tracking-[0.14em] font-semibold transition"
            >
              <span>Open {firstCat}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#e8fccf]" />
            </button>
          </div>

          <div className="mt-6 aspect-[16/10] border border-[#134611]/15 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80"
              alt="Fresh Microgreens Tray"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="bg-[#e8fccf]/50 border border-[#134611]/20 p-8 flex flex-col justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">
              Zero-Waste Indoor Farming
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#134611] mt-1">
              Self-Watering Ceramic Systems
            </h2>
            <p className="text-xs sm:text-sm text-[#134611]/75 mt-3 leading-relaxed">
              Grow organic sprouts right on your kitchen counter in 7 days with reusable hemp mats and zero plastic waste.
            </p>
            <button
              onClick={() => onSelectCategory(secondCat)}
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#3e8914] hover:bg-[#134611] text-[#ffffff] text-xs uppercase tracking-[0.14em] font-semibold transition"
            >
              <span>Open {secondCat}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#e8fccf]" />
            </button>
          </div>

          <div className="mt-6 aspect-[16/10] border border-[#134611]/15 overflow-hidden bg-[#ffffff]">
            <img
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80"
              alt="Ceramic Grow Kit"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="bg-[#134611] text-[#ffffff] p-6 flex flex-wrap items-center justify-between gap-4 border border-[#134611]">
        <div className="flex items-center gap-3 text-xs">
          <ShieldCheck className="w-5 h-5 text-[#e8fccf]" />
          <span>100% Certified Organic Non-GMO Seed & Spring Water Standard</span>
        </div>
        <button
          onClick={() => onSelectCategory(firstCat)}
          className="px-5 py-2 bg-[#e8fccf] text-[#134611] text-xs uppercase tracking-[0.14em] font-bold hover:bg-[#ffffff] transition"
        >
          Shop Living Greens →
        </button>
      </div>
    </section>
  );
}
