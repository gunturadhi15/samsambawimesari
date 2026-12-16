"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { getSiteCopy } from "@/data/i18n";
import { menuItems, menuLookup } from "@/data/menu";
import {
  calculateCartTotals,
  CART_STORAGE_KEY,
  EMPTY_CART_STATE,
  hydrateCartItems,
  loadCartFromStorage,
  MAX_ITEM_QUANTITY,
  sanitizeOrderNotes,
  saveCartToStorage,
} from "@/lib/cart";
import type { CartState, CartTotals, HydratedCartItem } from "@/types/cart";

const copy = getSiteCopy("id");

type CartToast = {
  id: number;
  message: string;
  isError?: boolean;
};

type CartContextValue = {
  isHydrated: boolean;
  items: HydratedCartItem[];
  notes: string;
  totals: CartTotals;
  isDrawerOpen: boolean;
  toast: CartToast | null;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (menuId: string) => void;
  incrementItem: (menuId: string) => void;
  decrementItem: (menuId: string) => void;
  removeItem: (menuId: string) => void;
  clearCart: () => void;
  setNotes: (notes: string) => void;
  getItemQuantity: (menuId: string) => number;
  dismissToast: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

// Store eksternal ringan untuk localStorage agar sinkron tanpa setState di dalam useEffect
let cachedCartSnapshot: CartState | null = null;
const storeListeners = new Set<() => void>();

function getClientCartSnapshot(): CartState {
  if (cachedCartSnapshot === null) {
    cachedCartSnapshot = loadCartFromStorage();
  }
  return cachedCartSnapshot;
}

function getServerCartSnapshot(): CartState {
  return EMPTY_CART_STATE;
}

function updateCartStore(updater: (prev: CartState) => CartState): void {
  const current = getClientCartSnapshot();
  const next = updater(current);
  cachedCartSnapshot = next;
  saveCartToStorage(next);
  for (const listener of storeListeners) {
    listener();
  }
}

function subscribeCartStore(listener: () => void): () => void {
  storeListeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === CART_STORAGE_KEY || event.key === null) {
      cachedCartSnapshot = loadCartFromStorage();
      for (const l of storeListeners) {
        l();
      }
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    storeListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function incrementEntryInState(prev: CartState, menuId: string): CartState {
  const existing = prev.items.find((entry) => entry.menuId === menuId);
  const nextItems = existing
    ? prev.items.map((entry) =>
        entry.menuId === menuId
          ? {
              ...entry,
              quantity: Math.min(entry.quantity + 1, MAX_ITEM_QUANTITY),
            }
          : entry
      )
    : [...prev.items, { menuId, quantity: 1 }];
  return { ...prev, items: nextItems };
}

const subscribeNoop = () => () => {};

export function CartProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribeCartStore,
    getClientCartSnapshot,
    getServerCartSnapshot
  );
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState<CartToast | null>(null);
  const toastIdRef = useRef(0);

  useEffect(() => {
    // Jangan hilangkan pesan error secara otomatis agar pengguna sempat membaca (WCAG 2.2.2)
    if (!toast || toast.isError) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string, isError = false) => {
    toastIdRef.current += 1;
    setToast({ id: toastIdRef.current, message, isError });
  }, []);

  const addItem = useCallback(
    (menuId: string) => {
      const product = menuLookup.get(menuId);
      if (!product) {
        showToast("Menu tidak ditemukan.", true);
        return;
      }
      if (!product.available) {
        showToast(`${product.name} sedang tidak tersedia.`, true);
        return;
      }

      updateCartStore((prev) => incrementEntryInState(prev, menuId));
      showToast(`${product.name} ${copy.cart.addedToast}`);
    },
    [showToast]
  );

  const incrementItem = useCallback(
    (menuId: string) => {
      const product = menuLookup.get(menuId);
      if (!product || !product.available) return;

      const currentQty =
        getClientCartSnapshot().items.find((entry) => entry.menuId === menuId)
          ?.quantity ?? 0;
      if (currentQty >= MAX_ITEM_QUANTITY) {
        showToast(
          `Maksimal ${MAX_ITEM_QUANTITY} porsi per item (${product.name}).`,
          true
        );
        return;
      }

      updateCartStore((prev) => incrementEntryInState(prev, menuId));
    },
    [showToast]
  );

  const decrementItem = useCallback((menuId: string) => {
    updateCartStore((prev) => {
      const nextItems = prev.items
        .map((entry) =>
          entry.menuId === menuId
            ? { ...entry, quantity: entry.quantity - 1 }
            : entry
        )
        .filter((entry) => entry.quantity > 0);
      return { ...prev, items: nextItems };
    });
  }, []);

  const removeItem = useCallback((menuId: string) => {
    updateCartStore((prev) => ({
      ...prev,
      items: prev.items.filter((entry) => entry.menuId !== menuId),
    }));
  }, []);

  const clearCart = useCallback(() => {
    updateCartStore(() => EMPTY_CART_STATE);
  }, []);

  const setNotes = useCallback((notes: string) => {
    const sanitized = sanitizeOrderNotes(notes);
    updateCartStore((prev) => ({
      ...prev,
      notes: sanitized,
    }));
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const dismissToast = useCallback(() => setToast(null), []);

  const hydratedItems = useMemo(
    () => hydrateCartItems(state.items, menuItems),
    [state.items]
  );

  const totals = useMemo(
    () => calculateCartTotals(hydratedItems),
    [hydratedItems]
  );

  const quantityMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const entry of hydratedItems) {
      map.set(entry.item.id, entry.quantity);
    }
    return map;
  }, [hydratedItems]);

  const getItemQuantity = useCallback(
    (menuId: string) => quantityMap.get(menuId) ?? 0,
    [quantityMap]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      isHydrated,
      items: hydratedItems,
      notes: state.notes,
      totals,
      isDrawerOpen,
      toast,
      openDrawer,
      closeDrawer,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      setNotes,
      getItemQuantity,
      dismissToast,
    }),
    [
      isHydrated,
      hydratedItems,
      state.notes,
      totals,
      isDrawerOpen,
      toast,
      openDrawer,
      closeDrawer,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      setNotes,
      getItemQuantity,
      dismissToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart harus digunakan di dalam CartProvider");
  }
  return ctx;
}
