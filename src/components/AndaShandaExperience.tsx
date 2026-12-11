"use client";

import { useCallback, useState } from "react";
import { Menu, ScrollText, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { MENU_ITEMS, type MenuItemData } from "@/data/menu";
import { useCart } from "@/hooks/useCart";
import IntroAnimation from "@/components/intro/IntroAnimation";
import AnimatedThela from "@/components/thela/AnimatedThela";
import MenuBoard from "@/components/menu/MenuBoard";
import FoodShowcase from "@/components/food/FoodShowcase";
import AboutSection from "@/components/sections/AboutSection";
import GallerySection from "@/components/sections/GallerySection";
import LocationSection from "@/components/sections/LocationSection";
import ContactSection from "@/components/sections/ContactSection";
import ShoppingCart from "@/components/cart/ShoppingCart";

export default function AndaShandaExperience() {
  const [introDone, setIntroDone] = useState(false);
  const [menuOpen, setMenuOpen] = useState(true);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const {
    entries,
    totalItems,
    totalAmount,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2200);
  }, []);

  const handleAddById = useCallback(
    (id: string) => {
      addItem(id);
      const found = MENU_ITEMS.find((m) => m.id === id);
      if (found) {
        showToast(`Added ${found.name} to your order slip!`);
      }
    },
    [addItem, showToast]
  );

  const handleAddItem = useCallback(
    (item: MenuItemData) => {
      addItem(item.id);
      showToast(`Added ${item.name} to your order slip!`);
    },
    [addItem, showToast]
  );

  const handleOpenMenuFromThela = useCallback(() => {
    setMenuOpen(true);
    const el = document.getElementById("menu-board");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const navLinks = [
    { href: "#thela-scene", label: "Thela Story" },
    { href: "#specials", label: "Cooking" },
    { href: "#menu-board", label: "Menu Board" },
    { href: "#about", label: "Our Story" },
    { href: "#gallery", label: "Sketches" },
    { href: "#location", label: "Find Us" },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      {!introDone && <IntroAnimation onComplete={() => setIntroDone(true)} />}

      {/* Sketchbook Margin Header */}
      <header className="sticky top-0 z-40 border-b-2 border-dashed border-[#2B241E]/30 bg-[#FBF6EB]/95 text-[#2B241E] backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5">
          <a
            href="#thela-scene"
            className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#2B241E]"
          >
            <span className="font-sketch text-2xl font-bold tracking-wide text-[#2B241E] sm:text-3xl">
              DIL VICH <span className="text-[#C64B39]">KITCHEN</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 md:flex" aria-label="Storybook chapters">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-hand text-xs font-bold uppercase tracking-wider text-[#5A4D41] transition hover:text-[#C64B39]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open order slip with ${totalItems} items`}
              className="sketch-pill inline-flex items-center gap-2 bg-[#D96E2B] px-3.5 py-1.5 font-hand text-xs font-bold text-[#FBF6EB] transition hover:bg-[#C64B39]"
            >
              <ScrollText className="h-4 w-4" />
              <span className="hidden sm:inline">Order Slip</span>
              <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-[#2B241E] px-1 text-[11px] font-bold text-[#FBF6EB]">
                {totalItems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileNavOpen}
              className="rounded-lg border border-[#2B241E]/30 p-1.5 text-[#2B241E] hover:bg-[#F3EAD6] md:hidden"
            >
              {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-dashed border-[#2B241E]/25 bg-[#F3EAD6] px-4 md:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex flex-col gap-1 py-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileNavOpen(false)}
                    className="rounded-xl px-3 py-2 font-hand text-sm font-bold text-[#2B241E] hover:bg-[#E5DAC3]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Continuous Storybook Flow */}
      <main className="flex-1">
        <AnimatedThela onOpenMenu={handleOpenMenuFromThela} introDone={introDone} />

        <FoodShowcase onAddToCart={handleAddItem} />

        <MenuBoard
          isOpen={menuOpen}
          onToggleOpen={() => setMenuOpen((o) => !o)}
          cartEntries={entries}
          onAddItem={handleAddById}
          onUpdateQuantity={updateQuantity}
        />

        <AboutSection />

        <GallerySection onAddToCart={handleAddItem} />

        <LocationSection />
      </main>

      <ContactSection onOpenCart={() => setCartOpen(true)} totalItems={totalItems} />

      <ShoppingCart
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        entries={entries}
        totalItems={totalItems}
        totalAmount={totalAmount}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />

      {/* Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            role="status"
            aria-live="polite"
            className="sketch-pill fixed bottom-5 left-1/2 z-50 -translate-x-1/2 bg-[#2B241E] px-5 py-2 font-hand text-xs font-bold text-[#FBF6EB] shadow-xl"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
