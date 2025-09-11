// src/store/rootReducer.ts
import { combineReducers } from "redux";
import { contactsReducer } from "src/features/contacts/reducer";
import { groupsReducer } from "src/features/groups/reducer";
import { favoritesReducer } from "src/features/favorites/reducer";

export const rootReducer = combineReducers({
  contacts: contactsReducer,
  groups: groupsReducer,
  favorites: favoritesReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
