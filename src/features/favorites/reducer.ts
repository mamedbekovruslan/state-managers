import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface FavoritesState {
  ids: string[];
}

const saved = (() => {
  try {
    return JSON.parse(localStorage.getItem("favorites_ids") || "[]");
  } catch {
    return [];
  }
})();

const initialState: FavoritesState = {
  ids: Array.isArray(saved) ? saved : [],
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    favoritesToggle: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      const exists = state.ids.includes(id);
      if (exists) {
        state.ids = state.ids.filter((x) => x !== id);
      } else {
        state.ids.push(id);
      }
    },
  },
});

export const { favoritesToggle } = favoritesSlice.actions;
export default favoritesSlice.reducer;
