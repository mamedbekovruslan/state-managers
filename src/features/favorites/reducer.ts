import { AnyAction } from "redux";
import { FAVORITES_TOGGLE } from "./actionTypes";
import { FavoritesState } from "./types";

const saved = (() => {
  try {
    return JSON.parse(localStorage.getItem("favorites_ids") || "[]");
  } catch {
    return [];
  }
})();

const initial: FavoritesState = { ids: Array.isArray(saved) ? saved : [] };
export function favoritesReducer(
  state = initial,
  action: AnyAction
): FavoritesState {
  switch (action.type) {
    case FAVORITES_TOGGLE: {
      const id = action.payload as string;
      const exists = state.ids.includes(id);
      return {
        ids: exists ? state.ids.filter((x) => x !== id) : [...state.ids, id],
      };
    }
    default:
      return state;
  }
}
