'use client';

import React, { useState, useMemo } from 'react';
import {
  UtensilsCrossed,
  X,
  Plus,
  Minus,
  ShoppingBag,
  ArrowRight,
  ChevronLeft,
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
    desc: 'Garlic lime butter, organic estate greens, and hand-cut truffle fries.',
    dietary: 'GF',
    image:
      'https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'wagyu-burger',
    title: 'Wagyu Beef Burger',
    category: 'All-Day Dining',
    price: 26,
    desc: 'Chargrilled Australian Wagyu, aged cheddar, caramelized shallots, brioche, and rosemary fries.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ceylon-curry-thali',
    title: 'Kahanda Kanda Heritage Rice & Curry',
    category: 'All-Day Dining',
    price: 24,
    desc: 'Heirloom red rice, slow-cooked lagoon crab or black pork curry, pol sambol, dhal, and papadum.',
    dietary: 'Signature',
    image:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'artisanal-breakfast',
    title: 'Estate Artisanal Breakfast Tray',
    category: 'All-Day Dining',
    price: 22,
    desc: 'Poached free-range eggs, avocado on sourdough, tropical fruit, and single-estate Ceylon tea.',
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
    desc: 'Aged Ceylon coconut arrack, fresh estate passionfruit, kithul treacle, and lime.',
    dietary: 'House Classic',
    image:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ceylon-tea-negroni',
    title: 'Cinnamon & Earl Grey Negroni',
    category: 'Signature Cocktails',
    price: 18,
    desc: 'Tea-infused botanical gin, sweet vermouth, Campari, and torched Galle cinnamon.',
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
    desc: 'Warm 70% Sri Lankan cacao fondant, roasted cashew praline, and vanilla bean gelato.',
    dietary: 'V',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'mango-panna-cotta',
    title: 'Wild Mango & Coconut Panna Cotta',
    category: 'Desserts & Wine',
    price: 14,
    desc: 'Cardamom-infused coconut cream topped with Jaffna mango compote and fresh mint.',
    dietary: 'GF',
    image:
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'chablis-glass',
    title: 'Domaine William Fèvre Chablis (Glass)',
    category: 'Desserts & Wine',
    price: 22,
    desc: 'Crisp mineral-driven Burgundy Chardonnay, served chilled in crystal stemware.',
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
      className="fixed inset-0 z-[2200] flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="In-Villa Dining"
    >
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full md:max-w-2xl h-[92dvh] md:h-[85vh] flex flex-col bg-[#111512] border-t md:border border-[#F5F2EB]/12 rounded-t-2xl md:rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.85)] overflow-hidden text-[#F5F2EB]">
        {/* Mobile Handle */}
        <div className="md:hidden flex justify-center pt-2.5 pb-1">
          <div className="w-9 h-1 rounded-full bg-[#F5F2EB]/20" />
        </div>

        {/* Editorial Header */}
        <div className="px-6 py-4 border-b border-[#F5F2EB]/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3.5">
            {viewMode === 'checkout' ? (
              <button
                onClick={() => setViewMode('menu')}
                className="w-8 h-8 rounded-lg border border-[#F5F2EB]/15 hover:border-[#F5F2EB]/30 flex items-center justify-center text-[#F5F2EB]/80 hover:text-[#F5F2EB] transition-colors"
                aria-label="Back to menu"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            ) : (
              <div className="w-8 h-8 rounded-lg border border-[#C8B08A]/30 bg-[#C8B08A]/10 flex items-center justify-center text-[#C8B08A]">
                <UtensilsCrossed className="w-4 h-4 stroke-[1.5]" />
              </div>
            )}
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-lg md:text-xl font-serif font-normal tracking-wide text-[#F5F2EB]">
                  {viewMode === 'menu' ? 'In-Villa Dining' : 'Order Summary'}
                </h2>
                <span className="hidden sm:inline-block text-[10px] tracking-[0.18em] uppercase text-[#C8B08A] border-l border-[#F5F2EB]/15 pl-2.5">
                  24-Hour Private Service
                </span>
              </div>
              <p className="text-[11px] text-[#F5F2EB]/55 font-sans mt-0.5">
                {viewMode === 'menu'
                  ? 'Prepared to order in The Living Pavilion kitchen'
                  : 'Confirm your villa details for direct concierge dispatch'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#F5F2EB]/60 hover:text-[#F5F2EB] hover:bg-[#F5F2EB]/10 transition-colors"
            aria-label="Close In-Villa Dining"
          >
            <X className="w-4 h-4 stroke-[1.5]" />
          </button>
        </div>

        {/* Underline Category Tabs */}
        {viewMode === 'menu' && (
          <div className="px-6 border-b border-[#F5F2EB]/10 flex items-center gap-6 overflow-x-auto shrink-0 no-scrollbar bg-[#141916]">
            {DINING_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`py-3 text-xs font-sans tracking-wide whitespace-nowrap border-b-2 transition-colors ${
                    active
                      ? 'border-[#C8B08A] text-[#F5F2EB] font-medium'
                      : 'border-transparent text-[#F5F2EB]/50 hover:text-[#F5F2EB]/85'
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
          className="flex-1 overflow-y-auto overscroll-contain px-6 py-4"
          style={{ WebkitOverflowScrolling: 'touch' }}
        >
          {viewMode === 'menu' ? (
            <div className="divide-y divide-[#F5F2EB]/8 pb-20">
              {filteredItems.map((item) => {
                const qty = cart[item.id] || 0;
                return (
                  <div
                    key={item.id}
                    className="py-4 first:pt-1 flex gap-4 items-start"
                  >
                    {/* Crisp Thumbnail */}
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-lg overflow-hidden shrink-0 bg-[#1A201C] border border-[#F5F2EB]/10">
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="text-base font-serif font-medium text-[#F5F2EB] leading-snug">
                          {item.title}
                        </h3>
                        <span className="text-sm font-sans font-medium tabular-nums text-[#C8B08A] shrink-0">
                          ${item.price}
                        </span>
                      </div>

                      <p className="text-xs text-[#F5F2EB]/60 font-sans leading-relaxed mt-1 line-clamp-2">
                        {item.desc}
                      </p>

                      <div className="flex items-center justify-between mt-3">
                        <div>
                          {item.dietary && (
                            <span className="text-[10px] tracking-[0.14em] uppercase text-[#F5F2EB]/45 font-sans">
                              {item.dietary}
                            </span>
                          )}
                        </div>

                        {qty === 0 ? (
                          <button
                            onClick={() => updateQty(item.id, 1)}
                            className="px-3 py-1.5 rounded-lg border border-[#F5F2EB]/20 hover:border-[#C8B08A] text-[#F5F2EB] hover:text-[#C8B08A] text-[11px] font-sans font-medium tracking-wide flex items-center gap-1.5 transition-colors active:scale-[0.98]"
                          >
                            <Plus className="w-3 h-3 stroke-[1.75]" />
                            Add
                          </button>
                        ) : (
                          <div className="flex items-center gap-2 border border-[#C8B08A]/50 bg-[#181E1A] rounded-lg px-1.5 py-1">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-[#F5F2EB]/75 hover:text-[#F5F2EB] hover:bg-[#F5F2EB]/10 transition-colors"
                              aria-label={`Decrease ${item.title} quantity`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-sans font-medium tabular-nums text-[#F5F2EB]">
                              {qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-[#111512] bg-[#C8B08A] hover:bg-[#D5C09E] transition-colors"
                              aria-label={`Increase ${item.title} quantity`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* CHECKOUT VIEW */
            <div className="space-y-6 pb-6">
              {cartEntries.length === 0 ? (
                <div className="py-14 text-center space-y-3">
                  <Wine className="w-8 h-8 text-[#C8B08A]/60 mx-auto stroke-[1.5]" />
                  <p className="font-serif text-lg text-[#F5F2EB]/85">Your dining tray is empty</p>
                  <button
                    onClick={() => setViewMode('menu')}
                    className="px-5 py-2.5 rounded-lg bg-[#F5F2EB] text-[#111512] text-xs font-sans font-medium tracking-wider uppercase"
                  >
                    Return to Menu
                  </button>
                </div>
              ) : (
                <>
                  <div className="rounded-xl border border-[#F5F2EB]/10 bg-[#151A17] divide-y divide-[#F5F2EB]/8 overflow-hidden">
                    {cartEntries.map(({ item, qty }) => (
                      <div
                        key={item.id}
                        className="p-4 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <h4 className="text-sm font-serif font-medium text-[#F5F2EB] truncate">
                            {item.title}
                          </h4>
                          <p className="text-xs font-sans tabular-nums text-[#F5F2EB]/50 mt-0.5">
                            ${item.price} each
                          </p>
                        </div>

                        <div className="flex items-center gap-4 shrink-0">
                          <div className="flex items-center gap-1.5 border border-[#F5F2EB]/15 rounded-lg p-1 bg-[#111512]">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-[#F5F2EB]/75 hover:bg-[#F5F2EB]/10"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-sans tabular-nums text-[#F5F2EB]">
                              {qty}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="w-6 h-6 rounded bg-[#C8B08A] text-[#111512] flex items-center justify-center"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="w-12 text-right text-sm font-sans font-medium tabular-nums text-[#C8B08A]">
                            ${item.price * qty}
                          </span>
                        </div>
                      </div>
                    ))}

                    <div className="px-4 py-3.5 bg-[#0E120F] flex items-center justify-between">
                      <div>
                        <span className="text-xs font-sans text-[#F5F2EB]/80">Total</span>
                        <p className="text-[11px] font-sans text-[#F5F2EB]/45">
                          Charged to villa folio on checkout
                        </p>
                      </div>
                      <span className="text-lg font-serif font-medium tabular-nums text-[#F5F2EB]">
                        ${totalAmount} USD
                      </span>
                    </div>
                  </div>

                  {/* Villa Selector */}
                  <div className="space-y-2">
                    <label
                      htmlFor="villa-select"
                      className="block text-[11px] font-sans uppercase tracking-[0.15em] text-[#C8B08A]"
                    >
                      Select Villa Number *
                    </label>
                    <select
                      id="villa-select"
                      value={selectedVilla}
                      onChange={(e) => {
                        setSelectedVilla(e.target.value);
                        if (e.target.value) setVillaError(false);
                      }}
                      className={`w-full px-3.5 py-3 rounded-xl bg-[#151A17] border text-sm font-sans text-[#F5F2EB] outline-none transition-colors ${
                        villaError
                          ? 'border-rose-400/70'
                          : 'border-[#F5F2EB]/15 focus:border-[#C8B08A]'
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
                      <p className="text-xs text-rose-300 font-sans">
                        Please select your villa before dispatching your order.
                      </p>
                    )}
                  </div>

                  {/* Delivery Notes */}
                  <div className="space-y-2">
                    <label
                      htmlFor="delivery-notes"
                      className="block text-[11px] font-sans uppercase tracking-[0.15em] text-[#F5F2EB]/60"
                    >
                      Delivery Notes (Optional)
                    </label>
                    <textarea
                      id="delivery-notes"
                      rows={2}
                      value={deliveryNotes}
                      onChange={(e) => setDeliveryNotes(e.target.value)}
                      placeholder="e.g., Extra lime, please deliver at 1:30 PM"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#151A17] border border-[#F5F2EB]/15 focus:border-[#C8B08A] text-sm font-sans text-[#F5F2EB] placeholder:text-[#F5F2EB]/30 outline-none resize-none transition-colors"
                    />
                  </div>

                  {/* WhatsApp Dispatch CTA */}
                  <button
                    onClick={handleDispatchWhatsApp}
                    className="w-full py-3.5 px-5 rounded-xl bg-[#F5F2EB] hover:bg-[#E8E2D5] text-[#111512] font-sans font-medium text-xs tracking-[0.12em] uppercase flex items-center justify-center gap-2 transition-colors active:scale-[0.99]"
                  >
                    {orderSent ? (
                      <>
                        <Check className="w-4 h-4" />
                        Opening WhatsApp Concierge
                      </>
                    ) : (
                      <>
                        Send Order to In-Room Dining (WhatsApp)
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Bottom Order Bar */}
        {viewMode === 'menu' && totalItems > 0 && (
          <div className="p-4 border-t border-[#F5F2EB]/10 bg-[#111512] shrink-0">
            <button
              onClick={() => setViewMode('checkout')}
              className="w-full py-3.5 px-5 rounded-xl bg-[#F5F2EB] hover:bg-[#E8E2D5] text-[#111512] font-sans font-medium text-xs sm:text-sm flex items-center justify-between transition-colors active:scale-[0.99]"
            >
              <span className="flex items-center gap-2.5 tabular-nums">
                <ShoppingBag className="w-4 h-4 stroke-[1.75]" />
                <span>
                  {totalItems} {totalItems === 1 ? 'Item' : 'Items'} • Total ${totalAmount}
                </span>
              </span>
              <span className="flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] font-semibold">
                View Order
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
