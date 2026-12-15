import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import GalleryAndReviews from './components/GalleryAndReviews';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import CheckoutModal from './components/CheckoutModal';
import OrderTrackerModal from './components/OrderTrackerModal';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import { fetchProducts, fetchCategories, fetchStoreSettings } from './api';

export default function App() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [storeSettings, setStoreSettings] = useState({ deliveryCharge: 50, freeDeliveryThreshold: 499 });
  const [loading, setLoading] = useState(true);

  // Page-to-Page navigation state ('home' | 'category' | 'gallery' | 'blogs' | 'search')
  const [activePage, setActivePage] = useState('home');
  const [activeCategory, setActiveCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // Cart persisted to localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('natrulir_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [trackerInitialId, setTrackerInitialId] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [checkoutSummary, setCheckoutSummary] = useState({
    subtotal: 0,
    discount: 0,
    shippingFee: 0,
    total: 0
  });

  useEffect(() => {
    try {
      localStorage.setItem('natrulir_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    const init = async () => {
      const [cats, featured, settings] = await Promise.all([
        fetchCategories(),
        fetchProducts({ featured: true }),
        fetchStoreSettings()
      ]);
      setCategories(cats);
      setFeaturedProducts(featured);
      if (settings) setStoreSettings(settings);
      if (cats.length > 0 && !activeCategory) {
        setActiveCategory(cats[0].name);
      }
    };
    init();
  }, []);

  useEffect(() => {
    const loadProducts = async () => {
      if (activePage !== 'category' && activePage !== 'search') return;
      setLoading(true);
      const data = await fetchProducts({
        category: activePage === 'search' ? 'All' : activeCategory || 'All',
        search: searchTerm,
        sort: sortBy
      });
      setProducts(data);
      setLoading(false);
    };
    loadProducts();
  }, [activePage, activeCategory, searchTerm, sortBy]);

  useEffect(() => {
    if (searchTerm.trim()) {
      setActivePage('search');
    } else if (activePage === 'search') {
      setActivePage(activeCategory ? 'category' : 'home');
    }
  }, [searchTerm]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setSearchTerm('');
    setActivePage('home');
    scrollToTop();
  };

  const handleNavigateCategory = (categoryName) => {
    setSearchTerm('');
    setActiveCategory(categoryName);
    setActivePage('category');
    scrollToTop();
  };

  const handleNavigatePage = (pageName) => {
    setSearchTerm('');
    setActivePage(pageName);
    scrollToTop();
  };

  const handleAddToCart = (product) => {
    const qty = product.quantity || 1;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { ...product, quantity: qty }];
    });
  };

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== productId));
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === productId ? { ...item, quantity: newQuantity } : item))
      );
    }
  };

  const handleRemoveFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleProceedToCheckout = (summary) => {
    setCheckoutSummary(summary);
    setIsCheckoutOpen(true);
  };

  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white text-[#181c18] flex flex-col font-sans">
      <Navbar
        cartCount={cartTotalItems}
        onOpenCart={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onOpenTracker={() => {
          setTrackerInitialId('');
          setIsTrackerOpen(true);
        }}
        categories={categories}
        activePage={activePage}
        activeCategory={activeCategory}
        onNavigateHome={handleNavigateHome}
        onNavigateCategory={handleNavigateCategory}
        onNavigatePage={handleNavigatePage}
        onSearchSubmit={() => {
          if (searchTerm.trim()) setActivePage('search');
        }}
      />

      <main className="flex-grow">
        {activePage === 'home' && (
          <Hero
            categories={categories}
            featuredProducts={featuredProducts}
            onSelectCategory={handleNavigateCategory}
            onQuickView={(p) => setSelectedProduct(p)}
            onNavigatePage={handleNavigatePage}
          />
        )}

        {(activePage === 'category' || activePage === 'search') && (
          <ProductGrid
            products={products}
            loading={loading}
            categories={categories}
            activeCategory={activeCategory}
            onSelectCategory={handleNavigateCategory}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onAddToCart={handleAddToCart}
            onQuickView={(p) => setSelectedProduct(p)}
            searchTerm={searchTerm}
            onClearSearch={() => setSearchTerm('')}
            onBackHome={handleNavigateHome}
          />
        )}

        {(activePage === 'gallery' || activePage === 'blogs') && (
          <GalleryAndReviews
            initialTab={activePage === 'blogs' ? 'Blogs' : 'Gallery'}
            onNavigatePage={handleNavigatePage}
          />
        )}
      </main>

      <Footer
        categories={categories}
        onSelectCategory={handleNavigateCategory}
        onOpenTracker={() => {
          setTrackerInitialId('');
          setIsTrackerOpen(true);
        }}
        onNavigatePage={handleNavigatePage}
      />

      <WhatsAppWidget />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={handleProceedToCheckout}
        storeSettings={storeSettings}
      />

      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        cartSummary={checkoutSummary}
        onOrderSuccess={handleClearCart}
        onOpenTrackerWithId={(orderNumber) => {
          setTrackerInitialId(orderNumber);
          setIsTrackerOpen(true);
        }}
      />

      <OrderTrackerModal
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
        initialOrderNumber={trackerInitialId}
      />
    </div>
  );
}
