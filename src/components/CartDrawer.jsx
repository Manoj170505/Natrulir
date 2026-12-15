import React from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  storeSettings = { deliveryCharge: 50, freeDeliveryThreshold: 499 }
}) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = 0;
  const deliveryCharge = Number(storeSettings?.deliveryCharge ?? 50);
  const shippingThreshold = Number(storeSettings?.freeDeliveryThreshold ?? 499);
  const isAlwaysFree = deliveryCharge <= 0 || shippingThreshold <= 0;
  const isFreeShipping = isAlwaysFree || subtotal >= shippingThreshold || subtotal === 0;
  const shippingFee = isFreeShipping ? 0 : deliveryCharge;
  const total = Math.max(0, subtotal - discount + shippingFee);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black/45 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-neutral-300">
          <div className="p-6 border-b border-neutral-200 flex items-center justify-between bg-neutral-50">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-[#181c18]" />
              <h2 className="font-serif text-xl font-bold text-[#181c18]">Your Bag</h2>
              <span className="text-xs bg-[#181c18] text-white px-2 py-0.5 font-bold">
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 border border-neutral-300 bg-white flex items-center justify-center text-[#181c18] hover:bg-[#181c18] hover:text-white transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white px-6 py-3 text-xs text-[#181c18] border-b border-neutral-200">
            {isAlwaysFree ? (
              <span className="font-semibold text-[#3e8914] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Free Delivery on All Orders
              </span>
            ) : isFreeShipping && subtotal > 0 ? (
              <span className="font-semibold text-[#3e8914] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Free Delivery Unlocked
              </span>
            ) : (
              <div>
                <span>
                  Add <strong>₹{Math.max(0, shippingThreshold - subtotal).toFixed(2)}</strong> more for <strong>FREE Delivery</strong>
                </span>
                <div className="w-full bg-neutral-200 h-1.5 mt-1.5 overflow-hidden">
                  <div
                    className="bg-[#3e8914] h-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / shippingThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-3">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 text-neutral-500">
                <ShoppingBag className="w-10 h-10 mx-auto text-[#3e8914] mb-3" />
                <p className="font-serif text-lg font-bold text-[#181c18]">Your bag is empty</p>
                <p className="text-xs mt-1">Browse our Microgreens and Food Products category pages.</p>
                <button
                  onClick={onClose}
                  className="mt-5 px-5 py-2.5 bg-[#181c18] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#3e8914] transition"
                >
                  Continue Browsing
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3.5 bg-white border border-neutral-200"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover border border-neutral-200 bg-neutral-100"
                  />

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="text-xs font-bold text-[#181c18] line-clamp-1">{item.name}</h4>
                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="text-neutral-400 hover:text-[#181c18] transition ml-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-[10px] uppercase tracking-wider text-[#3e8914]">{item.category}</span>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center bg-neutral-100 border border-neutral-300">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 text-[#181c18] hover:bg-[#181c18] hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold text-[#181c18]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 text-[#181c18] hover:bg-[#181c18] hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-serif font-bold text-sm text-[#181c18]">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="p-6 bg-neutral-50 border-t border-neutral-200 space-y-4">
              <div className="space-y-1.5 text-xs text-neutral-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#181c18]">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>{shippingFee === 0 ? <strong className="text-[#3e8914]">FREE</strong> : `₹${shippingFee.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#181c18] border-t border-neutral-200 pt-2">
                  <span>Total Amount</span>
                  <span className="font-serif text-lg">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onProceedToCheckout({ subtotal, discount, shippingFee, total });
                }}
                className="w-full py-3.5 bg-[#181c18] hover:bg-[#3e8914] text-white font-semibold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition"
              >
                <span>Proceed To Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-500">
                <ShieldCheck className="w-3.5 h-3.5 text-[#3e8914]" />
                <span>Fresh & Safe Delivery</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
