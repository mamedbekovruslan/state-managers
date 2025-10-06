import { RootState } from "src/store";

export const selectContacts = (state: RootState) => state.contacts.list;
export const selectContactsLoading = (state: RootState) =>
  state.contacts.loading;
export const selectContactsError = (state: RootState) => state.contacts.error;
