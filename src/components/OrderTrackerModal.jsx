import React, { useState, useEffect } from 'react';
import { X, Search, Truck, CheckCircle2, Clock, AlertCircle, Sparkles, MapPin } from 'lucide-react';
import { getOrderDetails } from '../api';

export default function OrderTrackerModal({ isOpen, onClose, initialOrderNumber }) {
  const [orderQuery, setOrderQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async (queryToSearch) => {
    const q = queryToSearch || orderQuery;
    if (!q || !q.trim()) return;

    try {
      setLoading(true);
      setError('');
      const res = await getOrderDetails(q.trim());
      setLoading(false);
      if (res.success && res.data) {
        setOrder(res.data);
      } else {
        setError('Order not found. Please check your Order ID.');
        setOrder(null);
      }
    } catch (err) {
      setLoading(false);
      setError(err.message || 'Could not find order. Please verify the ID.');
      setOrder(null);
    }
  };

  useEffect(() => {
    if (initialOrderNumber && isOpen) {
      setOrderQuery(initialOrderNumber);
      handleSearch(initialOrderNumber);
    }
  }, [initialOrderNumber, isOpen]);

  if (!isOpen) return null;

  const getStatusStep = (status) => {
    if (status === 'Denied') return -1;
    if (status === 'Delivered') return 4;
    if (status === 'Order Picked') return 3;
    if (status === 'Processing') return 2;
    return 1;
  };

  const currentStep = order ? getStatusStep(order.status) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div
        className="relative w-full max-w-2xl bg-white border border-neutral-300 shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Truck className="w-5 h-5 text-[#3e8914]" />
            <div>
              <h2 className="font-serif text-xl font-bold text-[#181c18]">Live Order Tracker</h2>
              <p className="text-xs text-neutral-600">Track your order & delivery status</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 border border-neutral-300 bg-white flex items-center justify-center text-[#181c18] hover:bg-[#181c18] hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSearch();
            }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-3 text-[#3e8914]" />
              <input
                type="text"
                placeholder="Enter your Order ID"
                value={orderQuery}
                onChange={(e) => setOrderQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white border border-neutral-300 text-[#181c18] focus:outline-none focus:border-[#3e8914]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 bg-[#181c18] hover:bg-[#3e8914] text-white text-xs uppercase tracking-[0.14em] font-semibold transition"
            >
              {loading ? 'Searching...' : 'Track'}
            </button>
          </form>

          {error && (
            <div className="p-3.5 bg-neutral-100 text-[#181c18] text-xs border border-neutral-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#3e8914] shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {order && (
            <div className="space-y-6">
              <div className="bg-neutral-50 p-4 border border-neutral-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-[0.18em] text-[#3e8914]">Order Number</span>
                  <h3 className="font-serif text-lg font-bold text-[#181c18]">{order.orderNumber}</h3>
                  <span className="text-xs text-neutral-500">
                    Placed on {new Date(order.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold tracking-[0.16em] text-neutral-500 block">Status</span>
                  <span className="inline-block px-3 py-1 bg-[#181c18] text-white text-xs uppercase tracking-wider font-bold mt-0.5">
                    {order.status}
                  </span>
                </div>
              </div>

              {order.status === 'Denied' ? (
                <div className="p-4 bg-white border border-neutral-300 text-center text-[#181c18] text-xs">
                  <AlertCircle className="w-7 h-7 text-neutral-500 mx-auto mb-1" />
                  <strong>Order Denied / Cancelled</strong>
                  <p className="text-[11px] text-neutral-600 mt-0.5">Please contact us on WhatsApp if you have questions.</p>
                </div>
              ) : (
                <div className="bg-white p-5 border border-neutral-200">
                  <div className="grid grid-cols-4 gap-2 text-center">
                    {[
                      { step: 1, label: 'Received', sub: 'Order Placed', icon: Clock },
                      { step: 2, label: 'Processing', sub: 'Preparing', icon: Sparkles },
                      { step: 3, label: 'Order Picked', sub: 'In Transit', icon: Truck },
                      { step: 4, label: 'Delivered', sub: 'Completed', icon: CheckCircle2 }
                    ].map((s) => {
                      const Icon = s.icon;
                      const active = currentStep >= s.step;
                      return (
                        <div key={s.step} className="flex flex-col items-center">
                          <div
                            className={`w-8 h-8 border flex items-center justify-center mb-1.5 ${
                              active
                                ? 'bg-[#3e8914] text-white border-[#3e8914]'
                                : 'bg-white text-neutral-300 border-neutral-200'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-[11px] font-bold text-[#181c18]">{s.label}</span>
                          <span className="text-[9px] text-neutral-500">{s.sub}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <h4 className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#3e8914]">
                  Ordered Items ({order.items?.length || 0})
                </h4>
                <div className="space-y-2">
                  {order.items?.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-white border border-neutral-200">
                      <div className="flex items-center gap-3">
                        {item.productImage && (
                          <img src={item.productImage} alt={item.productName} className="w-10 h-10 object-cover border border-neutral-200" />
                        )}
                        <div>
                          <h5 className="text-xs font-bold text-[#181c18]">{item.productName}</h5>
                          <span className="text-[10px] text-neutral-500">Qty: {item.quantity} × ₹{item.price?.toFixed(2)}</span>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#181c18]">
                        ₹{((item.price || 0) * (item.quantity || 1)).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-neutral-50 p-4 border border-neutral-200 text-xs space-y-2">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#3e8914] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#181c18]">{order.customerName}</strong>
                    <p className="text-neutral-600">{order.shippingAddress}, {order.city} {order.postalCode}</p>
                    <p className="text-neutral-500 text-[11px]">{order.customerPhone} • {order.customerEmail}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!order && !error && (
            <div className="text-center py-10 text-neutral-500 text-xs">
              <Truck className="w-10 h-10 mx-auto text-[#3e8914] mb-2" />
              <p>Enter your Order ID to check live order and delivery status.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
