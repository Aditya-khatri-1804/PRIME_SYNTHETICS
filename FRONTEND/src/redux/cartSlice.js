import { createSlice } from "@reduxjs/toolkit";

// 🔰 Initial cart state
const initialState = {
  items: [], // Each item: { id, name, price, description, quantity }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // ✅ Add item to cart or increase quantity if already present
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.items.find(p => p.id === item.id);

      if (existing) {
        existing.quantity += 1; // Increase quantity
      } else {
        state.items.push({ ...item, quantity: 1 }); // Add new item
      }
    },

    // ✅ Decrease quantity or remove item if quantity becomes 0
    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const existing = state.items.find(p => p.id === id);

      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1; // Reduce quantity
        } else {
          // Remove from cart
          state.items = state.items.filter(p => p.id !== id);
        }
      }
    },
  },
});

// ✅ Export actions
export const { addToCart, decreaseQuantity } = cartSlice.actions;

// ✅ Export reducer
export default cartSlice.reducer;
