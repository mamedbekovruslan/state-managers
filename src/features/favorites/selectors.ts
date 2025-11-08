import { RootState } from "src/store/rootReducer";
export const selectFavoriteIds = (s: RootState) => s.favorites.ids;
export const selectFavoriteContacts = (s: RootState) => {
  const ids = s.favorites.ids;
  return s.contacts.list.filter((c) => ids.includes(c.id));
};
