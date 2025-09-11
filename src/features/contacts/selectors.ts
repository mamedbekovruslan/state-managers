import { RootState } from "src/store/rootReducer";
export const selectContacts = (s: RootState) => s.contacts.list;
export const selectContactsLoading = (s: RootState) => s.contacts.loading;
export const selectContactsError = (s: RootState) => s.contacts.error;
