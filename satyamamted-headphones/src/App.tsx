import React from 'react';
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Headphones, Menu, X, Heart, User, Search, Star, Plus, Minus, Filter } from 'lucide-react';

// NOTE: This is a single-file blueprint of the Satyamamted Headphones store UI.
// In a real Vite + React + TS project, you would split this into multiple files:
// src/main.tsx, src/App.tsx, src/pages/*, src/components/*, src/store/*, etc.
// Tailwind, Zustand/Redux, shadcn/ui, Radix UI, React Hook Form, Zod, Razorpay, etc.
// are referenced conceptually here so you can copy pieces into your project structure.

// ------------- MOCK DATA -------------
const mockProducts = [
  {
    id: '1',
    name: 'Satyamamted Quantum Pro Wireless',
    price: 8999,
    oldPrice: 10999,
    rating: 4.7,
    reviews: 342,
    badge: 'Bestseller',
    category: 'Wireless',
    image: 'https://images.pexels.com/photos/3394664/pexels-photo-3394664.jpeg?auto=compress&cs=tinysrgb&w=800',
    colors: ['#ffffff', '#111827', '#4f46e5'],
    inStock: true,
  },
  {
    id: '2',
    name: 'Satyamamted Studio Wired Reference',
    price: 5999,
    oldPrice: 6999,
    rating: 4.5,
    reviews: 121,
    badge: 'Studio Grade',
    category: 'Wired',
    image: 'https://images.pexels.com/photos/3394663/pexels-photo-3394663.jpeg?auto=compress&cs=tinysrgb&w=800',
    colors: ['#111827', '#e5e7eb'],
    inStock: true,
  },
  {
    id: '3',
    name: 'Satyamamted Nova Gaming 7.1',
    price: 4999,
    oldPrice: 6499,
    rating: 4.6,
    reviews: 210,
    badge: 'Gaming',
    category: 'Gaming',
    image: 'https://images.pexels.com/photos/845434/pexels-photo-845434.jpeg?auto=compress&cs=tinysrgb&w=800',
    colors: ['#111827', '#6366f1'],
    inStock: true,
  },
];

// ------------- BASIC UTILITIES -------------
const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

// ------------- SHARED UI COMPONENTS -------------

type QuantityInputProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
};

const QuantityInput: React.FC<QuantityInputProps> = ({ value, onChange, min = 1, max = 10 }) => {
  const dec = () => onChange(Math.max(min, value - 1));
  const inc = () => onChange(Math.min(max, value + 1));

  return (
    <div className="inline-flex items-center rounded-full border border-slate-700/80 bg-slate-900/80 px-2 py-1 text-slate-100">
      <button onClick={dec} className="p-1 disabled:opacity-30" disabled={value <= min}>
        <Minus className="h-4 w-4" />
      </button>
      <span className="mx-2 w-6 text-center text-sm font-medium">{value}</span>
      <button onClick={inc} className="p-1 disabled:opacity-30" disabled={value >= max}>
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
};

const ReviewStars: React.FC<{ rating: number; count?: number }> = ({ rating, count }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);
  return (
    <div className="flex items-center gap-1 text-xs text-slate-300">
      {stars.map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${rating >= star ? 'fill-yellow-400 text-yellow-400' : 'text-slate-600'}`}
        />
      ))}
      <span className="ml-1 text-[11px] text-slate-400">{rating.toFixed(1)}{count ? ` • ${count} reviews` : ''}</span>
    </div>
  );
};

// PRODUCT CARD

type ProductCardProps = {
  product: (typeof mockProducts)[number];
  onAddToCart?: () => void;
};

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div
      layout
      whileHover={{ y: -4, scale: 1.01 }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-b from-slate-900/80 via-slate-950 to-black p-3 shadow-xl shadow-indigo-900/40 transition"
    >
      {product.badge && (
        <div className="absolute left-3 top-3 rounded-full bg-indigo-500/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow-lg">
          {product.badge}
        </div>
      )}
      <button className="absolute right-3 top-3 rounded-full bg-slate-900/80 p-2 text-slate-300 shadow-lg hover:bg-slate-800">
        <Heart className="h-4 w-4" />
      </button>
      <div className="relative flex h-40 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-tr from-indigo-900/60 via-slate-900 to-purple-900/70">
        <motion.img
          src={product.image}
          alt={product.name}
          className="h-32 w-32 object-cover transition group-hover:scale-105"
          initial={{ scale: 1.02 }}
          whileHover={{ scale: 1.08 }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.35),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(56,189,248,0.3),_transparent_55%)]" />
      </div>
      <div className="mt-3 flex flex-1 flex-col">
        <h3 className="line-clamp-2 text-sm font-semibold text-slate-50">{product.name}</h3>
        <div className="mt-1 flex items-center justify-between">
          <div>
            <p className="text-lg font-bold text-sky-400">{formatCurrency(product.price)}</p>
            {product.oldPrice && (
              <p className="text-xs text-slate-500 line-through">{formatCurrency(product.oldPrice)}</p>
            )}
          </div>
          <ReviewStars rating={product.rating} count={product.reviews} />
        </div>
        <div className="mt-2 flex items-center gap-1">
          {product.colors?.map((c) => (
            <span key={c} className="h-4 w-4 rounded-full border border-slate-800" style={{ backgroundColor: c }} />
          ))}
        </div>
        <button
          onClick={onAddToCart}
          className="mt-3 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-900/60 transition group-hover:shadow-2xl"
        >
          <ShoppingCart className="mr-1 h-4 w-4" />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

// CART DRAWER (simple local state version)

type CartItem = {
  id: string;
  name: string;
  price: number;
  qty: number;
  image: string;
};

const CartDrawer: React.FC<{ isOpen: boolean; onClose: () => void; items: CartItem[] }> = ({ isOpen, onClose, items }) => {
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-slate-950/95 p-5 shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 25 }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-50">Your Cart</h2>
              <button onClick={onClose} className="rounded-full bg-slate-900 p-2 text-slate-300 hover:bg-slate-800">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {items.length === 0 && (
                <p className="text-sm text-slate-400">Your cart is empty. Let the music choose you 🎧</p>
              )}
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 rounded-2xl border border-slate-800/80 bg-slate-900/60 p-3">
                  <img src={item.image} alt={item.name} className="h-16 w-16 rounded-xl object-cover" />
                  <div className="flex flex-1 flex-col">
                    <h3 className="line-clamp-2 text-xs font-semibold text-slate-50">{item.name}</h3>
                    <p className="text-sm font-bold text-sky-400">{formatCurrency(item.price)}</p>
                    <div className="mt-1">
                      <QuantityInput value={item.qty} onChange={() => {}} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-slate-800/80 pt-4">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Subtotal</span>
                <span className="text-base font-semibold text-sky-400">{formatCurrency(subtotal)}</span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500">Taxes & shipping calculated at checkout.</p>
              <Link
                to="/checkout"
                onClick={onClose}
                className="mt-3 inline-flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500 px-4 py-2.5 text-sm font-semibold text-white shadow-xl shadow-indigo-900/70"
              >
                Proceed to Checkout
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// FILTER SIDEBAR (simplified UI skeleton)
const FilterSidebar: React.FC = () => {
  return (
    <aside className="hidden w-64 flex-shrink-0 flex-col gap-4 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4 text-slate-100 lg:flex">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold">Filters</h3>
        <button className="text-xs text-sky-400 hover:text-sky-300">Reset</button>
      </div>
      <div className="space-y-3 text-xs">
        <div>
          <p className="mb-1 font-semibold">Price</p>
          <input type="range" className="w-full" min={999} max={19999} />
          <div className="mt-1 flex justify-between text-[11px] text-slate-400">
            <span>₹999</span>
            <span>₹19,999+</span>
          </div>
        </div>
        <div>
          <p className="mb-1 font-semibold">Type</p>
          <div className="space-y-1">
            {['Wired', 'Wireless', 'Gaming', 'Earbuds'].map((type) => (
              <label key={type} className="flex items-center gap-2">
                <input type="checkbox" className="h-3 w-3 rounded border-slate-700 bg-slate-900" />
                <span>{type}</span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1 font-semibold">Rating</p>
          <div className="space-y-1">
            {[4.5, 4, 3].map((minRating) => (
              <label key={minRating} className="flex items-center gap-2">
                <input type="checkbox" className="h-3 w-3 rounded border-slate-700 bg-slate-900" />
                <span>{minRating}★ & up</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

// MEGAMENU (top navigation)
const MegaMenu: React.FC = () => {
  const categories = [
    { label: 'Wired', href: '/category/wired', desc: 'Pure, lossless studio sound.' },
    { label: 'Wireless', href: '/category/wireless', desc: 'Freedom with no latency.' },
    { label: 'Gaming', href: '/category/gaming', desc: '7.1 surround, RGB, boom mics.' },
    { label: 'Budget', href: '/category/budget', desc: 'High-fidelity under ₹1999.' },
  ];

  return (
    <nav className="hidden flex-1 items-center justify-center gap-6 text-xs font-medium text-slate-200 md:flex">
      {categories.map((cat) => (
        <NavLink
          key={cat.href}
          to={cat.href}
          className={({ isActive }) =>
            `group relative px-2 py-1 transition ${isActive ? 'text-sky-400' : 'text-slate-300 hover:text-sky-300'}`
          }
        >
          <span>{cat.label}</span>
          <span className="pointer-events-none absolute inset-x-0 -bottom-1 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500 transition group-hover:scale-x-100" />
        </NavLink>
      ))}
    </nav>
  );
};

// PRODUCT GALLERY (simplified zoom)
const ProductGallery: React.FC<{ image: string }> = ({ image }) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-tr from-indigo-900/70 via-slate-950 to-purple-900/80">
        <motion.img
          src={image}
          alt="Product"
          className="h-52 w-52 cursor-zoom-in object-cover drop-shadow-[0_20px_45px_rgba(0,0,0,0.95)]"
          whileHover={{ scale: 1.08, rotate: -2 }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.4),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(45,212,191,0.35),_transparent_60%)]" />
      </div>
      <div className="flex gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <button
            key={i}
            className="flex h-16 flex-1 items-center justify-center rounded-2xl border border-slate-800/80 bg-slate-950/80 text-[10px] text-slate-400 hover:border-sky-500/80"
          >
            360° View {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

// ------------- LAYOUT -------------

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartOpen, setCartOpen] = React.useState(false);
  const [cartItems] = React.useState<CartItem[]>([
    {
      id: '1',
      name: 'Satyamamted Quantum Pro Wireless',
      price: 8999,
      qty: 1,
      image: mockProducts[0].image,
    },
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-black text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-500 to-purple-500 shadow-lg shadow-sky-500/40">
              <Headphones className="h-5 w-5 text-white" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-black tracking-tight text-slate-50">Satyamamted</p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">Headphones</p>
            </div>
          </Link>

          <MegaMenu />

          <div className="flex items-center gap-2">
            <button className="hidden rounded-2xl border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-300 hover:border-sky-500/70 hover:text-sky-100 md:inline-flex">
              <Search className="mr-1 h-3.5 w-3.5" />
              <span>Search</span>
            </button>
            <button
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500 p-2.5 text-white shadow-lg shadow-indigo-900/70"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-400 text-[10px] font-semibold text-slate-950">
                {cartItems.length}
              </span>
            </button>
            <button className="hidden rounded-2xl border border-slate-800 bg-slate-900/80 p-2 text-slate-300 hover:border-sky-500/70 hover:text-sky-100 md:inline-flex">
              <User className="h-4 w-4" />
            </button>
            <button className="inline-flex rounded-2xl border border-slate-800 bg-slate-900/80 p-2 text-slate-300 hover:border-sky-500/70 hover:text-sky-100 md:hidden">
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-12 pt-6 md:px-6 md:pt-8">{children}</main>

      <footer className="border-t border-slate-800/80 bg-slate-950/95 py-6 text-[11px] text-slate-500">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-4 md:flex-row md:items-center md:px-6">
          <p>© {new Date().getFullYear()} Satyamamted Headphones. Engineered for Indian audiophiles.</p>
          <div className="flex gap-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Support</span>
          </div>
        </div>
      </footer>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} items={cartItems} />
    </div>
  );
};

// ------------- PAGES -------------

const HomePage: React.FC = () => {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-center">
        <div>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="inline-flex items-center gap-2 rounded-full border border-sky-500/50 bg-sky-900/20 px-3 py-1 text-[11px] text-sky-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>Free shipping on orders above ₹1,999 • 1-year warranty</span>
          </motion.div>
          <motion.h1
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.7, ease: 'easeOut' }}
            className="mt-4 text-3xl font-black tracking-tight text-slate-50 sm:text-4xl lg:text-5xl"
          >
            Hear every <span className="bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">detail</span>,
            feel every <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">beat</span>.
          </motion.h1>
          <p className="mt-3 max-w-xl text-sm text-slate-300">
            Satyamamted crafts wired & wireless headphones tuned for Indian ears — deep bass, crystal vocals, and all-day comfort.
            Built for studio creators, competitive gamers, and everyday listeners.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
            <Link
              to="/shop"
              className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500 px-5 py-2.5 font-semibold text-white shadow-xl shadow-indigo-900/70"
            >
              Shop Now
            </Link>
            <button className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-950/80 px-4 py-2 font-medium text-slate-200 hover:border-sky-500/70">
              <Headphones className="mr-2 h-4 w-4" />
              Listen to demo
            </button>
            <div className="flex items-center gap-2 text-[11px] text-slate-400">
              <Star className="h-3.5 w-3.5 text-yellow-400" />
              4.8 average rating from 5,000+ audiophiles
            </div>
          </div>

          {/* waveform brand story snippet */}
          <div className="mt-8 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">Our Sound Story</p>
            <p className="mt-1 text-xs text-slate-300">
              Tuned in India, validated in studios. We analyze millions of frequency curves to design cans that feel like front-row seats at your favourite concert.
            </p>
            <div className="mt-3 flex h-10 items-center gap-1 overflow-hidden">
              {Array.from({ length: 64 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="w-0.5 rounded-full bg-gradient-to-t from-sky-500 via-indigo-400 to-purple-500"
                  animate={{ height: [4, 24, 10, 30, 6, 20] }}
                  transition={{ repeat: Infinity, duration: 1.8, delay: i * 0.02 }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Hero visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative mt-4 md:mt-0"
        >
          <div className="relative flex h-80 items-center justify-center overflow-hidden rounded-[2rem] border border-slate-800/80 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.4),_transparent_55%),radial-gradient(circle_at_bottom,_rgba(129,140,248,0.55),_transparent_55%)] shadow-[0_25px_70px_rgba(15,23,42,0.95)]">
            <img
              src={mockProducts[0].image}
              alt="Hero headphones"
              className="h-52 w-52 object-cover drop-shadow-[0_30px_70px_rgba(0,0,0,0.9)]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-slate-900/70" />
            <div className="absolute bottom-4 left-4 rounded-2xl bg-slate-950/85 px-3 py-2 text-[10px] text-slate-100 ring-1 ring-slate-700/80">
              <p className="font-semibold">Latency: 30 ms</p>
              <p className="text-slate-400">Perfect for BGMI, Valorant & reels.</p>
            </div>
            <div className="absolute right-4 top-4 rounded-2xl bg-slate-950/85 px-3 py-2 text-[10px] text-slate-100 ring-1 ring-slate-700/80">
              <p className="font-semibold">Up to 40 hrs</p>
              <p className="text-slate-400">Battery with fast charge.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Category carousel */}
      <section className="mt-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-100">Shop by category</h2>
          <button className="flex items-center gap-1 text-[11px] text-sky-400">
            View all
          </button>
        </div>
        <div className="flex snap-x gap-3 overflow-x-auto pb-2 text-xs">
          {[
            { name: 'Wired', desc: 'Studio & monitoring', href: '/category/wired' },
            { name: 'Wireless', desc: 'Everyday freedom', href: '/category/wireless' },
            { name: 'Gaming', desc: '7.1 surround + RGB', href: '/category/gaming' },
            { name: 'Budget', desc: 'Under ₹1,999', href: '/category/budget' },
          ].map((cat) => (
            <Link
              key={cat.name}
              to={cat.href}
              className="group inline-flex min-w-[160px] snap-center flex-col justify-between rounded-3xl border border-slate-800/80 bg-slate-950/80 px-4 py-3 hover:border-sky-500/80"
            >
              <div>
                <p className="text-xs font-semibold text-slate-50">{cat.name}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{cat.desc}</p>
              </div>
              <span className="mt-3 text-[11px] text-sky-400">Explore →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-100">Bestsellers</h2>
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <Filter className="h-3.5 w-3.5" />
            Smart picks for you
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockProducts.map((p) => (
            <ProductCard key={p.id} product={p} onAddToCart={() => {}} />
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">What listeners say</p>
          <p className="mt-2 text-sm text-slate-100">“These cans beat my old imported pair. The bass is tight, not boomy, and the mic is insane for calls.”</p>
          <p className="mt-3 text-xs font-medium text-slate-300">— Arjun, Music Producer, Mumbai</p>
        </div>
        <div className="rounded-3xl border border-slate-800/80 bg-gradient-to-br from-sky-900/40 via-slate-950 to-purple-900/40 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-300">Why Satyamamted</p>
          <ul className="mt-2 space-y-1 text-xs text-slate-200">
            <li>• Tuned for Bollywood, indie & EDM — not just western charts.</li>
            <li>• Built for long power cuts — massive batteries & comfy cushions.</li>
            <li>• Razorpay payments, COD-ready, GST invoices for creators.</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

const CatalogPage: React.FC = () => {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-50">All Headphones</h1>
          <p className="text-xs text-slate-400">Premium wired, wireless, gaming & studio gear for every ear.</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <label className="flex items-center gap-1 rounded-2xl border border-slate-800 bg-slate-950/80 px-3 py-1 text-slate-300">
            Sort by
            <select className="bg-transparent text-[11px] outline-none">
              <option>Popularity</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </label>
        </div>
      </div>
      <div className="flex gap-5">
        <FilterSidebar />
        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Showing {mockProducts.length} of 120 products</span>
            <span>Infinite scroll enabled</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {mockProducts.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={() => {}} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductDetailPage: React.FC = () => {
  const product = mockProducts[0];
  const [qty, setQty] = React.useState(1);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <ProductGallery image={product.image} />
      <div className="space-y-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-sky-400">Wireless • ANC • 40 hrs</p>
          <h1 className="mt-1 text-xl font-bold text-slate-50">{product.name}</h1>
          <ReviewStars rating={product.rating} count={product.reviews} />
        </div>
        <div className="flex items-end gap-3">
          <p className="text-2xl font-black text-sky-400">{formatCurrency(product.price)}</p>
          <p className="text-sm text-slate-500 line-through">{formatCurrency(product.oldPrice ?? product.price + 2000)}</p>
          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300 ring-1 ring-emerald-500/40">
            Save {formatCurrency((product.oldPrice ?? product.price + 2000) - product.price)}
          </span>
        </div>
        <div className="space-y-2 text-xs text-slate-300">
          <p>
            Engineered with custom 40mm neodymium drivers, dual-device Bluetooth 5.3, and low-latency gaming mode. Ideal for Netflix, BGMI, Valorant and Zoom marathons.
          </p>
          <ul className="space-y-1">
            <li>• Dual mic ENC for noisy Indian streets.</li>
            <li>• Type-C fast charging: 10 min = 6 hrs playback.</li>
            <li>• Protein leather cushions for sweat-free comfort.</li>
          </ul>
        </div>
        <div className="space-y-3 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Choose colour</span>
            <div className="flex gap-1">
              {product.colors.map((c) => (
                <button
                  key={c}
                  className="h-6 w-6 rounded-full border-2 border-slate-700"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-300">Quantity</span>
            <QuantityInput value={qty} onChange={setQty} />
          </div>
          <div className="flex items-center justify-between text-[11px] text-emerald-300">
            <span>In stock • Ready to ship</span>
            <span>Delivery in 2–5 days</span>
          </div>
          <div className="flex gap-3 pt-1">
            <button className="flex-1 rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-xl shadow-indigo-900/70">
              Add to Cart
            </button>
            <button className="flex-1 rounded-2xl border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-100">
              Buy Now
            </button>
          </div>
        </div>
        <div className="space-y-2 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4 text-xs text-slate-300">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">Specs</p>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="text-slate-500">Driver size</p>
              <p>40 mm neodymium</p>
            </div>
            <div>
              <p className="text-slate-500">Frequency response</p>
              <p>20 Hz – 40 kHz</p>
            </div>
            <div>
              <p className="text-slate-500">Connectivity</p>
              <p>Bluetooth 5.3 + 3.5mm</p>
            </div>
            <div>
              <p className="text-slate-500">Weight</p>
              <p>240 g</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckoutPage: React.FC = () => {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-4 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4 text-xs">
        <h1 className="text-sm font-semibold text-slate-100">Checkout</h1>
        <p className="text-[11px] text-slate-400">Secure Razorpay payments • UPI • Cards • Wallets.</p>
        <div className="mt-2 grid gap-3 md:grid-cols-2">
          <div>
            <p className="mb-1 text-[11px] font-semibold text-slate-300">Contact</p>
            <input
              className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-[11px] text-slate-100 outline-none"
              placeholder="Email or phone number"
            />
          </div>
          <div>
            <p className="mb-1 text-[11px] font-semibold text-slate-300">Full name</p>
            <input
              className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-[11px] text-slate-100 outline-none"
              placeholder="As per ID / PAN"
            />
          </div>
          <div>
            <p className="mb-1 text-[11px] font-semibold text-slate-300">Address</p>
            <input
              className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-[11px] text-slate-100 outline-none"
              placeholder="House no, street, landmark"
            />
          </div>
          <div>
            <p className="mb-1 text-[11px] font-semibold text-slate-300">City & Pincode</p>
            <input
              className="w-full rounded-2xl border border-slate-700 bg-slate-900/60 px-3 py-2 text-[11px] text-slate-100 outline-none"
              placeholder="Ludhiana, 141001"
            />
          </div>
        </div>
        <div className="mt-2 rounded-2xl border border-slate-800/80 bg-slate-950/80 p-3">
          <p className="text-[11px] font-semibold text-slate-300">Payment method</p>
          <p className="mt-1 text-[11px] text-slate-400">Razorpay UPI, cards, wallets (integration placeholder).</p>
          <button className="mt-3 w-full rounded-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-xl shadow-indigo-900/70">
            Pay securely with Razorpay
          </button>
        </div>
      </div>
      <div className="space-y-4 rounded-3xl border border-slate-800/80 bg-slate-950/80 p-4 text-xs">
        <h2 className="text-sm font-semibold text-slate-100">Order summary</h2>
        <div className="space-y-2">
          {mockProducts.slice(0, 2).map((p) => (
            <div key={p.id} className="flex items-center gap-3">
              <img src={p.image} alt={p.name} className="h-12 w-12 rounded-2xl object-cover" />
              <div className="flex-1">
                <p className="line-clamp-1 text-[11px] font-semibold text-slate-100">{p.name}</p>
                <p className="text-[11px] text-slate-400">Qty: 1</p>
              </div>
              <p className="text-[11px] font-semibold text-slate-100">{formatCurrency(p.price)}</p>
            </div>
          ))}
        </div>
        <div className="space-y-1 border-t border-slate-800/80 pt-3 text-[11px] text-slate-300">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(8999 + 5999)}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span className="text-emerald-300">Free above ₹1,999</span>
          </div>
          <div className="flex justify-between">
            <span>GST (18%)</span>
            <span>{formatCurrency(Math.round((8999 + 5999) * 0.18))}</span>
          </div>
          <div className="flex justify-between border-t border-slate-800/80 pt-2 text-[12px] font-bold text-slate-50">
            <span>Total</span>
            <span>{formatCurrency(Math.round((8999 + 5999) * 1.18))}</span>
          </div>
        </div>
        <p className="text-[10px] text-slate-500">By continuing, you agree to Satyamamted's Terms & Privacy Policy.</p>
      </div>
    </div>
  );
};

// ------------- ROOT APP -------------

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<CatalogPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default App;
