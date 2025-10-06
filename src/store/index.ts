import favoritesReducer from "src/features/favorites/reducer";
import groupsReducer from "src/features/groups/reducer";
import contactsReducer from "src/features/contacts/reducer";
import { configureStore } from "@reduxjs/toolkit";

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
    groups: groupsReducer,
    favorites: favoritesReducer,
  },
});

// Подписка на изменения для localStorage
store.subscribe(() => {
  const state = store.getState();
  const ids = state.favorites.ids;
  try {
    localStorage.setItem("favorites_ids", JSON.stringify(ids));
  } catch (error) {
    console.error("Error saving favorites to localStorage:", error);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
