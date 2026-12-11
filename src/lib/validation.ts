import { MENU_ITEMS, type MenuItemData } from "@/data/menu";

export interface CartItem {
  id: string;
  quantity: number;
}

export interface ValidatedCartEntry {
  item: MenuItemData;
  quantity: number;
  lineTotal: number;
}

export const MAX_ITEM_QUANTITY = 25;
export const MAX_ORDER_NOTE_LENGTH = 160;

const menuIndex = new Map<string, MenuItemData>(
  MENU_ITEMS.map((item) => [item.id, item])
);

/**
 * Strips control characters and HTML angle brackets from user-entered text.
 */
export function sanitizeUserText(input: string, maxLength = MAX_ORDER_NOTE_LENGTH): string {
  return input
    .replace(/[\u0000-\u001F\u007F<>]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Clamps item quantity to a safe integer range.
 */
export function clampQuantity(qty: number): number {
  if (!Number.isFinite(qty)) return 0;
  return Math.max(0, Math.min(MAX_ITEM_QUANTITY, Math.floor(qty)));
}

/**
 * Validates cart entries against the canonical menu catalog so prices cannot be tampered with.
 */
export function validateCartEntries(rawItems: CartItem[]): ValidatedCartEntry[] {
  const entries: ValidatedCartEntry[] = [];

  for (const raw of rawItems) {
    if (!raw || typeof raw.id !== "string") continue;
    const item = menuIndex.get(raw.id);
    if (!item) continue;
    const quantity = clampQuantity(raw.quantity);
    if (quantity <= 0) continue;

    entries.push({
      item,
      quantity,
      lineTotal: item.price * quantity,
    });
  }

  return entries;
}

export function calculateCartTotal(entries: ValidatedCartEntry[]): number {
  return entries.reduce((sum, entry) => sum + entry.lineTotal, 0);
}
