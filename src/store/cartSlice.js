import { createSlice } from "@reduxjs/toolkit";

function getCartFromLocalStorage() {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const storedCart = window.localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  } catch {
    return [];
  }
}

function saveCartToLocalStorage(cart) {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem("cart", JSON.stringify(cart));
  } catch {
    // ignore storage errors
  }
}

const initialState = {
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

    addToCart: (state, action) => {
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
      let { totalQuantity, totalPrice } = state.cart.reduce(
        (cartTotal, cartItem) => {
          const { price, quantity } = cartItem;
          const numericPrice = parseFloat(String(price).replace("$", ""));
          const itemTotal = numericPrice * quantity;

          cartTotal.totalPrice += itemTotal;
          cartTotal.totalQuantity += quantity;
          return cartTotal;
        },
        {
          totalQuantity: 0,
          totalPrice: 0,
        }
      );

      state.totalPrice = Math.ceil(parseFloat(totalPrice.toFixed(2)));
      state.totalQuantity = totalQuantity;
    },

    removeItem: (state, action) => {
      state.cart = state.cart.filter((item) => item._id !== action.payload);
      saveCartToLocalStorage(state.cart);
    },

    increaseItemQuantity: (state, action) => {
      state.cart = state.cart.map((item) => {
        if (item._id === action.payload) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      });
      saveCartToLocalStorage(state.cart);
    },

    decreaseItemQuantity: (state, action) => {
      state.cart = state.cart.map((item) => {
        if (item._id === action.payload && item.quantity > 0) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      });
      saveCartToLocalStorage(state.cart);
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
} = cartSlice.actions;

export default cartSlice.reducer;
