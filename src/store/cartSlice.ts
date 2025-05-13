import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem, MenuItem } from "../types";

export interface CartState {
  cart: CartItem[];
  items: MenuItem[];
  totalQuantity: number;
  totalPrice: number;
}

function getCartFromLocalStorage(): CartItem[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const storedCart = window.localStorage.getItem("cart");
    return storedCart ? (JSON.parse(storedCart) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function saveCartToLocalStorage(cart: CartItem[]): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem("cart", JSON.stringify(cart));
  } catch {
    // ignore storage errors
  }
}

const initialState: CartState = {
  cart: [],
  items: [],
  totalQuantity: 0,
  totalPrice: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    hydrateCart: (state) => {
      state.cart = getCartFromLocalStorage();
    },

    addToCart: (state, action: PayloadAction<MenuItem>) => {
      const { _id } = action.payload;
      const existingItem = state.cart.find((item) => item._id === _id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cart.push({ ...action.payload, quantity: 1 });
      }

      saveCartToLocalStorage(state.cart);
    },

    getCartTotal: (state) => {
      const { totalQuantity, totalPrice } = state.cart.reduce(
        (cartTotal, cartItem) => {
          const numericPrice = parseFloat(String(cartItem.price).replace("$", ""));
          const itemTotal = numericPrice * cartItem.quantity;

          cartTotal.totalPrice += itemTotal;
          cartTotal.totalQuantity += cartItem.quantity;
          return cartTotal;
        },
        { totalQuantity: 0, totalPrice: 0 }
      );

      state.totalPrice = Math.ceil(parseFloat(totalPrice.toFixed(2)));
      state.totalQuantity = totalQuantity;
    },

    removeItem: (state, action: PayloadAction<string>) => {
      state.cart = state.cart.filter((item) => item._id !== action.payload);
      saveCartToLocalStorage(state.cart);
    },

    increaseItemQuantity: (state, action: PayloadAction<string>) => {
      state.cart = state.cart.map((item) =>
        item._id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      saveCartToLocalStorage(state.cart);
    },

    decreaseItemQuantity: (state, action: PayloadAction<string>) => {
      state.cart = state.cart.map((item) =>
        item._id === action.payload && item.quantity > 0
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
      saveCartToLocalStorage(state.cart);
    },

    clearCart: (state) => {
      state.cart = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
      saveCartToLocalStorage([]);
    },
  },
});

export const {
  hydrateCart,
  addToCart,
  getCartTotal,
  removeItem,
  increaseItemQuantity,
  decreaseItemQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
