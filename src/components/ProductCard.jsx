import React, { useState } from 'react';
import { Plus, Check, Eye, Heart, Star } from 'lucide-react';

export default function ProductCard({ product, onAddToCart, onQuickView }) {
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1200);
  };

  return (
    <div
      onClick={() => onQuickView(product)}
      className="group bg-white border border-neutral-200 hover:border-[#3e8914] p-5 flex flex-col justify-between transition-all duration-200 cursor-pointer"
    >
      <div className="flex items-center justify-between mb-3">
        {product.badge ? (
          <span className="text-[10px] uppercase tracking-[0.16em] font-bold px-2.5 py-1 bg-[#181c18] text-white">
            {product.badge}
          </span>
        ) : (
          <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-[#3e8914]">
            {product.category}
          </span>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          className="w-8 h-8 border border-neutral-200 bg-white hover:bg-neutral-50 flex items-center justify-center text-[#181c18] transition"
          aria-label="Save to Wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-[#3e8914] text-[#3e8914]' : ''}`} />
        </button>
      </div>

      <div className="relative w-full aspect-[4/3] bg-neutral-100 border border-neutral-200 overflow-hidden mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="inline-flex items-center gap-1.5 bg-white text-[#181c18] border border-neutral-300 text-[10px] uppercase tracking-[0.16em] font-bold px-3.5 py-2">
            <Eye className="w-3.5 h-3.5 text-[#3e8914]" /> Quick View
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] text-[#3e8914] font-semibold">
          <span>{product.category}</span>
          {product.rating && (
            <span className="inline-flex items-center gap-1 text-[#181c18]">
              <Star className="w-3 h-3 fill-[#3e8914] text-[#3e8914]" />
              {product.rating}
            </span>
          )}
        </div>

        <h3 className="font-serif text-lg font-bold text-[#181c18] leading-snug group-hover:text-[#3e8914] transition-colors line-clamp-1">
          {product.name}
        </h3>

        <p className="text-xs text-neutral-600 line-clamp-2 min-h-[32px]">
          {product.tagline || product.tasteProfile || ''}
        </p>

        <div className="flex items-center justify-between pt-3 mt-1 border-t border-neutral-200">
          <div className="flex items-baseline gap-2">
            <span className="font-serif text-xl font-bold text-[#181c18]">
              ₹{parseFloat(product.price).toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-neutral-400 line-through">
                ₹{parseFloat(product.originalPrice).toFixed(2)}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className={`flex items-center gap-1.5 px-4 py-2 text-[11px] uppercase tracking-[0.12em] font-semibold transition ${
              addedAnimation
                ? 'bg-[#3e8914] text-white'
                : 'bg-[#181c18] hover:bg-[#3e8914] text-white'
            }`}
          >
            {addedAnimation ? (
              <>
                <Check className="w-3.5 h-3.5" /> Added
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" /> Add
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
