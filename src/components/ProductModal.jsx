import React, { useState } from 'react';
import { X, Star, Plus, Minus, ShoppingBag, Check } from 'lucide-react';

export default function ProductModal({ product, isOpen, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!isOpen || !product) return null;

  const handleAdd = () => {
    onAddToCart({ ...product, quantity });
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="relative w-full max-w-3xl bg-white border border-neutral-300 shadow-2xl max-h-[90vh] flex flex-col md:flex-row overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 border border-neutral-300 bg-white hover:bg-[#181c18] text-[#181c18] hover:text-white flex items-center justify-center transition"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="md:w-1/2 bg-neutral-50 p-6 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-neutral-200">
          {product.badge && (
            <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.16em] font-bold px-3 py-1 bg-[#181c18] text-white">
              {product.badge}
            </span>
          )}
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-square object-cover border border-neutral-200 max-h-80 bg-white"
          />
          {product.weight && (
            <span className="mt-3 text-[11px] font-semibold text-[#181c18] bg-white border border-neutral-200 px-3 py-1">
              Package Size: {product.weight}
            </span>
          )}
        </div>

        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-[#3e8914] uppercase tracking-[0.18em]">
              <span>{product.category}</span>
              {product.harvestTime && (
                <>
                  <span>•</span>
                  <span>{product.harvestTime}</span>
                </>
              )}
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#181c18] mt-1 leading-tight">
              {product.name}
            </h2>

            {product.rating && (
              <div className="flex items-center gap-2 mt-2">
                <div className="flex text-[#3e8914]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#181c18]">{product.rating}</span>
                {product.reviewsCount ? (
                  <span className="text-xs text-neutral-500">({product.reviewsCount} reviews)</span>
                ) : null}
              </div>
            )}

            <div className="flex items-baseline gap-2.5 mt-3">
              <span className="font-serif text-3xl font-bold text-[#181c18]">
                ₹{parseFloat(product.price).toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-sm text-neutral-400 line-through">
                  ₹{parseFloat(product.originalPrice).toFixed(2)}
                </span>
              )}
            </div>

            {product.description && (
              <p className="text-xs sm:text-sm text-neutral-600 mt-3 leading-relaxed">
                {product.description}
              </p>
            )}

            {product.tasteProfile && (
              <div className="mt-4 p-3 bg-neutral-50 border border-neutral-200">
                <span className="text-[10px] font-bold text-[#3e8914] block uppercase tracking-[0.16em] mb-1">
                  Flavor / Grade
                </span>
                <p className="text-xs text-[#181c18] font-semibold">{product.tasteProfile}</p>
              </div>
            )}

            {product.nutrition && product.nutrition.length > 0 && (
              <div className="mt-4">
                <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-[0.16em] block mb-1.5">
                  Highlights
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.nutrition.map((nut, i) => (
                    <span key={i} className="text-[11px] px-2.5 py-0.5 bg-neutral-100 border border-neutral-200 text-[#181c18] font-medium">
                      ✓ {nut}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-200">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center bg-neutral-100 border border-neutral-300">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 bg-white flex items-center justify-center text-[#181c18] hover:bg-[#181c18] hover:text-white transition"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-xs font-bold text-[#181c18]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 bg-white flex items-center justify-center text-[#181c18] hover:bg-[#181c18] hover:text-white transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="text-xs text-neutral-600">
                Total: <strong className="text-sm font-bold text-[#181c18]">₹{(product.price * quantity).toFixed(2)}</strong>
              </div>
            </div>

            <button
              onClick={handleAdd}
              className={`w-full py-3.5 font-semibold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition ${
                added ? 'bg-[#3e8914] text-white' : 'bg-[#181c18] hover:bg-[#3e8914] text-white'
              }`}
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" /> Added To Bag
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" /> Add {quantity} To Bag • ₹{(product.price * quantity).toFixed(2)}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
