import React, { useState } from 'react';
import { X, CheckCircle, CreditCard, Banknote, Sparkles, Truck, Loader2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { createOrder } from '../api';

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  cartSummary,
  onOrderSuccess,
  onOpenTrackerWithId
}) {
  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    shippingAddress: '',
    city: '',
    state: '',
    postalCode: '',
    notes: '',
    paymentMethod: 'Cash on Delivery'
  });

  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.customerName || !formData.customerEmail || !formData.customerPhone || !formData.shippingAddress) {
      setError('Please fill in all required customer and delivery address fields.');
      return;
    }

    try {
      setLoading(true);
      const payload = {
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        shippingAddress: formData.shippingAddress,
        city: formData.city || '',
        state: formData.state || '',
        postalCode: formData.postalCode || '',
        notes: formData.notes,
        paymentMethod: formData.paymentMethod,
        subtotal: cartSummary.subtotal,
        discount: cartSummary.discount,
        shippingFee: cartSummary.shippingFee,
        items: cartItems.map((item) => ({
          id: item.id,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
          category: item.category
        }))
      };

      const result = await createOrder(payload);
      setLoading(false);

      if (result.success) {
        setOrderPlaced(result.data);
        onOrderSuccess();
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#181c18', '#3e8914', '#a5dc44']
        });
      } else {
        setError(result.message || 'Failed to place order. Please try again.');
      }
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Error communicating with backend server.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="relative w-full max-w-2xl bg-white border border-neutral-300 shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#3e8914]">
              Natrulir Checkout
            </span>
            <h2 className="font-serif text-2xl font-bold text-[#181c18]">
              {orderPlaced ? 'Order Confirmed' : 'Complete Your Order'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 border border-neutral-300 bg-white flex items-center justify-center text-[#181c18] hover:bg-[#181c18] hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {orderPlaced ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-16 h-16 bg-neutral-100 border border-neutral-300 text-[#3e8914] flex items-center justify-center mx-auto">
                <CheckCircle className="w-9 h-9" />
              </div>

              <div>
                <span className="text-[10px] font-bold text-[#3e8914] uppercase tracking-[0.2em]">
                  Order Successfully Placed
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#181c18] mt-1">
                  Order #{orderPlaced.orderNumber}
                </h3>
                <p className="text-xs text-neutral-600 mt-2 max-w-md mx-auto leading-relaxed">
                  Our team has received your order. You can track delivery status anytime using your Order ID.
                </p>
              </div>

              <div className="bg-neutral-50 p-4 max-w-md mx-auto text-left text-xs border border-neutral-200 space-y-2">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Customer:</span>
                  <span className="font-semibold text-[#181c18]">{orderPlaced.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Email:</span>
                  <span className="font-semibold text-[#181c18]">{orderPlaced.customerEmail}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Delivery To:</span>
                  <span className="font-semibold text-[#181c18] line-clamp-1">{orderPlaced.shippingAddress}, {orderPlaced.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Payment:</span>
                  <span className="font-semibold text-[#181c18]">{orderPlaced.paymentMethod}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-neutral-200 font-bold text-sm text-[#181c18]">
                  <span>Total:</span>
                  <span className="font-serif text-base">₹{orderPlaced.totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onOpenTrackerWithId(orderPlaced.orderNumber);
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-[#181c18] hover:bg-[#3e8914] text-white text-xs uppercase tracking-[0.14em] font-semibold flex items-center justify-center gap-2 transition"
                >
                  <Truck className="w-4 h-4" />
                  <span>Track This Order</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 bg-neutral-100 border border-neutral-300 text-[#181c18] text-xs uppercase tracking-[0.14em] font-semibold"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-3 bg-neutral-100 text-[#181c18] text-xs border border-neutral-400">
                  {error}
                </div>
              )}

              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3e8914] mb-3">
                  1. Customer Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#181c18] mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="customerName"
                      required
                      placeholder="Your full name"
                      value={formData.customerName}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#181c18] mb-1">Email Address *</label>
                    <input
                      type="email"
                      name="customerEmail"
                      required
                      placeholder="you@example.com"
                      value={formData.customerEmail}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold text-[#181c18] mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      name="customerPhone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.customerPhone}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3e8914] mb-3">
                  2. Delivery Address
                </h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#181c18] mb-1">Street Address *</label>
                    <input
                      type="text"
                      name="shippingAddress"
                      required
                      placeholder="Street, Apartment or Suite"
                      value={formData.shippingAddress}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-300 focus:outline-none focus:border-[#3e8914]"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#181c18] mb-1">City</label>
                      <input
                        type="text"
                        name="city"
                        placeholder="City"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-xs bg-white border border-neutral-300"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#181c18] mb-1">State</label>
                      <input
                        type="text"
                        name="state"
                        placeholder="State"
                        value={formData.state}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-xs bg-white border border-neutral-300"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-[#181c18] mb-1">PIN Code</label>
                      <input
                        type="text"
                        name="postalCode"
                        placeholder="PIN Code"
                        value={formData.postalCode}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-xs bg-white border border-neutral-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-[#181c18] mb-1">Delivery Notes</label>
                    <input
                      type="text"
                      name="notes"
                      placeholder="Optional delivery instructions"
                      value={formData.notes}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2 text-xs bg-white border border-neutral-300"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3e8914] mb-3">
                  3. Payment Method
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className={`p-3 border flex items-center gap-3 cursor-pointer transition ${
                    formData.paymentMethod === 'Cash on Delivery' ? 'bg-neutral-100 border-[#181c18]' : 'bg-white border-neutral-300'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery"
                      checked={formData.paymentMethod === 'Cash on Delivery'}
                      onChange={handleChange}
                      className="accent-[#3e8914]"
                    />
                    <Banknote className="w-5 h-5 text-[#3e8914]" />
                    <div>
                      <span className="text-xs font-bold text-[#181c18] block">Cash on Delivery</span>
                      <span className="text-[10px] text-neutral-500">Pay on delivery</span>
                    </div>
                  </label>

                  <label className={`p-3 border flex items-center gap-3 cursor-pointer transition ${
                    formData.paymentMethod === 'Online Payment / UPI' ? 'bg-neutral-100 border-[#181c18]' : 'bg-white border-neutral-300'
                  }`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Online Payment / UPI"
                      checked={formData.paymentMethod === 'Online Payment / UPI'}
                      onChange={handleChange}
                      className="accent-[#3e8914]"
                    />
                    <CreditCard className="w-5 h-5 text-[#3e8914]" />
                    <div>
                      <span className="text-xs font-bold text-[#181c18] block">Card / UPI / Online</span>
                      <span className="text-[10px] text-neutral-500">Instant checkout</span>
                    </div>
                  </label>
                </div>
              </div>

              <div className="p-4 bg-neutral-50 border border-neutral-200 text-xs space-y-1.5">
                <div className="flex justify-between text-neutral-600">
                  <span>Items ({cartItems.length}):</span>
                  <span>₹{cartSummary.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Delivery:</span>
                  <span>{cartSummary.shippingFee === 0 ? 'FREE' : `₹${cartSummary.shippingFee.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#181c18] pt-2 border-t border-neutral-200">
                  <span>Total Due:</span>
                  <span className="font-serif text-base">₹{cartSummary.total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#181c18] hover:bg-[#3e8914] text-white font-semibold text-xs uppercase tracking-[0.16em] flex items-center justify-center gap-2 transition disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Placing Order...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Confirm Order • ₹{cartSummary.total.toFixed(2)}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
