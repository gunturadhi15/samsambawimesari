import type { MenuItem } from "@/data/menu";

export type StoredCartEntry = {
  menuId: string;
  quantity: number;
};

export type CartState = {
  version: 1;
  items: StoredCartEntry[];
  notes: string;
};

export type HydratedCartItem = {
  item: MenuItem;
  quantity: number;
  subtotal: number | null;
};

export type CartTotals = {
  totalItemsCount: number;
  confirmedSubtotal: number;
  hasUnconfirmedPrices: boolean;
  allPricesUnconfirmed: boolean;
};
