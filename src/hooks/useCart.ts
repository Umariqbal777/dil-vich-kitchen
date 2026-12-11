"use client";

import { useCallback, useMemo, useState } from "react";
import {
  calculateCartTotal,
  clampQuantity,
  validateCartEntries,
  type CartItem,
} from "@/lib/validation";

export function useCart() {
  const [rawItems, setRawItems] = useState<CartItem[]>([]);

  const addItem = useCallback((id: string) => {
    setRawItems((prev) => {
      const existing = prev.find((entry) => entry.id === id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === id
            ? { ...entry, quantity: clampQuantity(entry.quantity + 1) }
            : entry
        );
      }
      return [...prev, { id, quantity: 1 }];
    });
  }, []);

  const updateQuantity = useCallback((id: string, nextQty: number) => {
    const safeQty = clampQuantity(nextQty);
    setRawItems((prev) => {
      if (safeQty <= 0) {
        return prev.filter((entry) => entry.id !== id);
      }
      return prev.map((entry) =>
        entry.id === id ? { ...entry, quantity: safeQty } : entry
      );
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setRawItems((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setRawItems([]);
  }, []);

  const validatedEntries = useMemo(
    () => validateCartEntries(rawItems),
    [rawItems]
  );

  const totalItems = useMemo(
    () => validatedEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [validatedEntries]
  );

  const totalAmount = useMemo(
    () => calculateCartTotal(validatedEntries),
    [validatedEntries]
  );

  return {
    entries: validatedEntries,
    totalItems,
    totalAmount,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
