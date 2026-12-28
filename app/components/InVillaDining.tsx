'use client';

import React, { useState, useMemo } from 'react';
import {
  UtensilsCrossed,
  X,
  Plus,
  Minus,
  ShoppingBag,
  MessageSquare,
  ChevronLeft,
  Sparkles,
  Check,
  Wine,
} from 'lucide-react';

export type DiningCategory = 'All-Day Dining' | 'Signature Cocktails' | 'Desserts & Wine';

export interface DiningMenuItem {
  id: string;
  title: string;
  category: DiningCategory;
  price: number;
  desc: string;
  dietary?: string;
  image: string;
}

const DINING_CATEGORIES: DiningCategory[] = [
  'All-Day Dining',
  'Signature Cocktails',
  'Desserts & Wine',
];

const VILLA_OPTIONS: string[] = [
  'Villa 1 — Dubu Suite',
  'Villa 2 — Nelum Suite',
  'Villa 3 — Kadju Suite',
  'Villa 4 — Araliya Suite',
  'Villa 5 — Tamarind Suite',
  'Villa 6 — Mango House',
  'Villa 7 — Peacock Suite',
  'Villa 8 — Hibiscus Suite',
  'Villa 9 — Hellaconia Suite',
  'Villa 10 — Kumbuk Suite',
  'Villa 11 — Garden Suite',
  'Villa 12 — Tea Suite',
];

const MENU_ITEMS: DiningMenuItem[] = [
  // All-Day Dining
  {
    id: 'koggala-prawns',
    title: 'Grilled Koggala Lagoon Prawns',
    category: 'All-Day Dining',
    price: 28,
    desc: 'Served with garlic lime butter, organic estate greens, and hand-cut truffle fries.',
    dietary: 'GF',
    image:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'wagyu-burger',
    title: 'Wagyu Beef Burger',
    category: 'All-Day Dining',
    price: 26,
    desc: 'Chargrilled Australian Wagyu, aged cheddar, caramelized shallots, brioche bun, and rosemary fries.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ceylon-curry-thali',
    title: 'Kahanda Kanda Heritage Rice & Curry',
    category: 'All-Day Dining',
    price: 24,
    desc: 'Heirloom red rice, slow-cooked black pork or lagoon crab curry, pol sambol, dhal, and papadum.',
    dietary: 'Chef Signature',
    image:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'artisanal-breakfast',
    title: 'Estate Artisanal Breakfast Tray',
    category: 'All-Day Dining',
    price: 22,
    desc: 'Poached free-range eggs, smashed avocado on sourdough, tropical fruit platter, and Ceylon tea.',
    dietary: 'V',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'seared-tuna-salad',
    title: 'Yellowfin Tuna Niçoise',
    category: 'All-Day Dining',
    price: 25,
    desc: 'Sesame-crusted local yellowfin tuna, baby potatoes, French beans, olives, and citrus dressing.',
    dietary: 'GF',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  },

  // Signature Cocktails
  {
    id: 'passionfruit-arrack',
    title: 'Passionfruit Arrack Sour',
    category: 'Signature Cocktails',
    price: 16,
    desc: 'Aged Ceylon coconut arrack, fresh estate passionfruit, kithul treacle, and lime foam.',
    dietary: 'House Classic',
    image:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ceylon-tea-negroni',
    title: 'Cinnamon & Earl Grey Negroni',
    category: 'Signature Cocktails',
    price: 18,
    desc: 'Tea-infused botanical gin, sweet vermouth, Campari, and torched Galle cinnamon quill.',
    image:
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ginger-lime-cooler',
    title: 'Lemongrass & Ginger Spritz',
    category: 'Signature Cocktails',
    price: 12,
    desc: 'Zero-proof botanical refresher with crushed estate lemongrass, wild ginger, and sparkling water.',
    dietary: 'Zero-Proof',
    image:
      'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
  },

  // Desserts & Wine
  {
    id: 'kithul-torte',
    title: 'Single-Origin Dark Chocolate & Kithul Torte',
    category: 'Desserts & Wine',
    price: 15,
    desc: 'Warm 70% Sri Lankan cacao fondant, roasted cashew praline, and Tahitian vanilla bean gelato.',
    dietary: 'V',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'mango-panna-cotta',
    title: 'Wild Mango & Coconut Panna Cotta',
    category: 'Desserts & Wine',
    price: 14,
    desc: 'Silky coconut cream infused with cardamom, topped with Jaffna mango compote and mint.',
    dietary: 'GF',
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'chablis-glass',
    title: 'Domaine William Fèvre Chablis (Glass)',
    category: 'Desserts & Wine',
    price: 22,
    desc: 'Crisp mineral-driven Burgundy Chardonnay, served chilled in crystal stemware to your veranda.',
    image:
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
  },
];

interface InVillaDiningProps {
  isOpen: boolean;
  onClose: () => void;
  whatsappNumber?: string;
}

export default function InVillaDining({
  isOpen,
  onClose,
  whatsappNumber = '94770000000',
}: InVillaDiningProps) {
  const [activeCategory, setActiveCategory] = useState<DiningCategory>('All-Day Dining');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [viewMode, setViewMode] = useState<'menu' | 'checkout'>('menu');
  const [selectedVilla, setSelectedVilla] = useState<string>('');
  const [deliveryNotes, setDeliveryNotes] = useState<string>('');
  const [villaError, setVillaError] = useState<boolean>(false);
  const [orderSent, setOrderSent] = useState<boolean>(false);

  const filteredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const cartEntries = useMemo(() => {
    return Object.entries(cart)
      .filter(([, qty]) => qty > 0)
      .map(([id, qty]) => {
        const item = MENU_ITEMS.find((m) => m.id === id);
        return item ? { item, qty } : null;
      })
      .filter((entry): entry is { item: DiningMenuItem; qty: number } => entry !== null);
  }, [cart]);

  const totalItems = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [cartEntries]
  );

  const totalAmount = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.item.price * entry.qty, 0),
    [cartEntries]
  );

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = Math.max(0, (prev[id] || 0) + delta);
      if (nextQty === 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const handleDispatchWhatsApp = () => {
    if (!selectedVilla) {
      setVillaError(true);
      return;
    }
    setVillaError(false);

    const itemLines = cartEntries
      .map(({ item, qty }) => `- ${qty}x ${item.title} ($${item.price})`)
      .join('\n');

    const notesText = deliveryNotes.trim() ? deliveryNotes.trim() : 'None';

    const message = [
      '🛎️ *New In-Villa Dining Order*',
      `*Villa:* ${selectedVilla}`,
      '*Items:*',
      itemLines,
      `*Total:* $${totalAmount}`,
      `*Notes:* ${notesText}`,
      '*Payment:* Charge to room folio on checkout',
    ].join('\n');

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setOrderSent(true);
    setTimeout(() => setOrderSent(false), 3500);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[2200] flex items-end md:items-center justify-center bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="In-Villa Dining"
    >
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer / Modal Container */}
      <div className="relative w-full md:max-w-2xl h-[92dvh] md:h-[85vh] flex flex-col bg-[#141B15]/95 border-t md:border border-white/15 rounded-t-3xl md:rounded-3xl shadow-[0_25px_70px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-2xl text-[#F3F4F1]">
        {/* Mobile Drag Handle */}
        <div className="md:hidden flex justify-center pt-2.5 pb-1 bg-black/30">
          <div className="w-10 h-1 rounded-full bg-white/25" />
        </div>

        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-black/30 shrink-0">
          <div className="flex items-center gap-3">
            {viewMode === 'checkout' ? (
              <button
                onClick={() => setViewMode('menu')}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white transition-all"
                aria-label="Back to menu"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            ) : (
              <div className="w-9 h-9 rounded-xl bg-[#88A878]/20 border border-[#88A878]/40 flex items-center justify-center text-[#A6C498]">
                <UtensilsCrossed className="w-4 h-4" />
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base md:text-lg font-serif font-bold tracking-wider text-white uppercase">
                  {viewMode === 'menu' ? 'In-Villa Dining' : 'Your Dining Order'}
                </h2>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#C5A880]/15 text-[#E5D5B8] border border-[#C5A880]/30">
                  <Sparkles className="w-2.5 h-2.5" />
                  24h Private Service
                </span>
              </div>
              <p className="text-[11px] text-[#A6C498]/85 font-sans">
                {viewMode === 'menu'
                  ? 'Delivered fresh from The Living Pavilion to your private veranda'
                  : 'Review your selection & dispatch to our culinary team'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white/75 hover:text-white transition-all"
            aria-label="Close In-Villa Dining"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Pills (Menu View Only) */}
        {viewMode === 'menu' && (
          <div className="px-5 py-3 border-b border-white/10 bg-[#1A231C]/60 flex items-center gap-2 overflow-x-auto shrink-0 no-scrollbar">
            {DINING_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-xs font-sans font-medium whitespace-nowrap transition-all ${
                    active
                      ? 'bg-[#88A878] text-[#1A231C] font-bold shadow-md shadow-[#88A878]/25'
                      : 'bg-white/5 text-white/75 hover:text-white hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Scrollable Content */}
        <div
          className="flex-1 overflow-y-auto overscroll-contain p-5 space-y-4"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {viewMode === 'menu' ? (
            <>
              <div className="grid grid-cols-1 gap-3.5 pb-20">
                {filteredItems.map((item) => {
                  const qty = cart[item.id] || 0;
                  return (
                    <div
                      key={item.id}
                      className="group rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-[#88A878]/40 p-3 flex gap-3.5 transition-all"
                    >
                      {/* High-res Photo */}
                      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-[#1A231C] border border-white/10">
                        <img
                          src={item.image}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {item.dietary && (
                          <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[9px] font-mono text-[#E5D5B8] border border-white/15">
                            {item.dietary}
                          </span>
                        )}
                      </div>

                      {/* Item Details & Actions */}
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm sm:text-base font-serif font-semibold text-white leading-snug">
                              {item.title}
                            </h3>
                            <span className="text-sm font-serif font-bold text-[#E5D5B8] shrink-0">
                              ${item.price}
                            </span>
                          </div>
                          <p className="text-[11px] sm:text-xs text-white/65 font-sans leading-relaxed mt-1 line-clamp-2">
                            {item.desc}
                          </p>
                        </div>

                        <div className="flex items-center justify-end mt-2.5">
                          {qty === 0 ? (
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-[#88A878] text-white hover:text-[#1A231C] text-xs font-sans font-semibold border border-white/15 hover:border-transparent flex items-center gap-1.5 transition-all active:scale-95"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              Add to Order
                            </button>
                          ) : (
                            <div className="flex items-center gap-2 bg-[#1A231C] border border-[#88A878]/50 rounded-xl p-1">
                              <button
                                onClick={() => updateQty(item.id, -1)}
                                className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all active:scale-90"
                                aria-label={`Decrease ${item.title} quantity`}
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-5 text-center text-xs font-mono font-bold text-[#E5D5B8]">
                                {qty}
                              </span>
                              <button
                                onClick={() => updateQty(item.id, 1)}
                                className="w-7 h-7 rounded-lg bg-[#88A878] hover:bg-[#A6C498] flex items-center justify-center text-[#1A231C] transition-all active:scale-90"
                                aria-label={`Increase ${item.title} quantity`}
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            /* CHECKOUT / ORDER SUMMARY VIEW */
            <div className="space-y-5 pb-6">
              {cartEntries.length === 0 ? (
                <div className="py-14 text-center space-y-3">
                  <Wine className="w-10 h-10 text-[#88A878]/60 mx-auto" />
                  <p className="font-serif text-base text-white/80">Your dining tray is empty</p>
                  <button
                    onClick={() => setViewMode('menu')}
                    className="px-4 py-2 rounded-xl bg-[#88A878] text-[#1A231C] text-xs font-serif font-bold uppercase tracking-wider"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <>
                  {/* Selected Items List */}
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 divide-y divide-white/10 overflow-hidden">
                    {cartEntries.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className="p-3.5 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <h4 className="text-sm font-serif font-semibold text-white truncate">
                            {item.title}
                          </h4>
                          <p className="text-[11px] font-mono text-[#E5D5B8]/80">
                            ${item.price} each
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <div className="flex items-center gap-1.5 bg-[#1A231C] border border-white/15 rounded-xl p-1">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-mono font-bold text-white">
                              {qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="w-6 h-6 rounded-lg bg-[#88A878] text-[#1A231C] flex items-center justify-center"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="w-12 text-right text-sm font-serif font-bold text-[#E5D5B8]">
                            ${item.price * qty}
                          </span>
                        </div>
                      </div>
                    ))}

                    <div className="p-4 bg-black/30 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-sans text-white/70">Total Folio Charge</span>
                        <p className="text-[10px] font-mono text-[#A6C498]">
                          Charged to room folio on checkout
                        </p>
                      </div>
                      <span className="text-xl font-serif font-bold text-[#E5D5B8]">
                        ${totalAmount} USD
                      </span>
                    </div>
                  </div>

                  {/* Villa Selector */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="villa-select"
                      className="block text-xs font-serif uppercase tracking-wider text-[#E5D5B8]"
                    >
                      Select Villa Number <span className="text-rose-400">*</span>
                    </label>
                    <select
                      id="villa-select"
                      value={selectedVilla}
                      onChange={(e) => {
                        setSelectedVilla(e.target.value);
                        if (e.target.value) setVillaError(false);
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-[#1A231C] border text-sm font-sans text-white outline-none transition-all ${
                        villaError
                          ? 'border-rose-400 ring-2 ring-rose-400/30'
                          : 'border-white/20 focus:border-[#88A878]'
                      }`}
                    >
                      <option value="">Choose your suite or villa...</option>
                      {VILLA_OPTIONS.map((villa) => (
                        <option key={villa} value={villa}>
                          {villa}
                        </option>
                      ))}
                    </select>
                    {villaError && (
                      <p className="text-[11px] text-rose-300 font-sans">
                        Please select your Villa Number before sending your order.
                      </p>
                    )}
                  </div>

                  {/* Delivery Notes */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="delivery-notes"
                      className="block text-xs font-serif uppercase tracking-wider text-[#E5D5B8]"
                    >
                      Delivery Notes <span className="text-white/40 lowercase">(optional)</span>
                    </label>
                    <textarea
                      id="delivery-notes"
                      rows={2}
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder="e.g., Extra lime, no ice, please deliver at 1:30 PM..."
                      className="w-full px-4 py-2.5 rounded-xl bg-[#1A231C] border border-white/20 focus:border-[#88A878] text-sm font-sans text-white placeholder:text-white/35 outline-none resize-none transition-all"
                    />
                  </div>

                  {/* WhatsApp Dispatch Button */}
                  <button
                    onClick={handleDispatchWhatsApp}
                    className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#88A878] to-[#6C8E5E] text-[#1A231C] font-serif font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-xl shadow-[#88A878]/25 hover:brightness-110 active:scale-[0.99] transition-all"
                  >
                    {orderSent ? (
                      <>
                        <Check className="w-4 h-4" />
                        Opening WhatsApp Concierge...
                      </>
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4" />
                        Send Order to In-Room Dining (WhatsApp)
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Floating Order Summary Tray (Menu View when items > 0) */}
        {viewMode === 'menu' && totalItems > 0 && (
          <div className="p-4 pt-2 bg-gradient-to-t from-[#141B15] via-[#141B15]/95 to-transparent shrink-0">
            <button
              onClick={() => setViewMode('checkout')}
              className="w-full py-3.5 px-5 rounded-2xl bg-[#88A878] hover:bg-[#A6C498] text-[#1A231C] font-sans font-bold text-xs sm:text-sm shadow-2xl shadow-black/60 flex items-center justify-between transition-all active:scale-[0.99]"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {totalItems} {totalItems === 1 ? 'Item' : 'Items'} • Total ${totalAmount}
                </span>
              </span>
              <span className="font-serif uppercase tracking-wider text-xs border-l border-[#1A231C]/25 pl-3">
                View Order →
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
