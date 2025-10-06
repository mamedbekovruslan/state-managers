import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "src/store";

export const selectFavoriteIds = (state: RootState) => state.favorites.ids;

export const selectFavoriteContacts = createSelector(
  [(state: RootState) => state.contacts.list, selectFavoriteIds],
  (contacts, favoriteIds) =>
    contacts.filter((contact) => favoriteIds.includes(contact.id))
);
