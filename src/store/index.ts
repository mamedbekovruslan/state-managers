import { createContext, useContext } from "react";
import { ContactsStore } from "./contactsStore";
import { GroupsStore } from "./groupsStore";
import { FavoritesStore } from "./favoritesStore";

export class RootStore {
  contactsStore: ContactsStore;
  groupsStore: GroupsStore;
  favoritesStore: FavoritesStore;

  constructor() {
    this.contactsStore = new ContactsStore(this);
    this.groupsStore = new GroupsStore(this);
    this.favoritesStore = new FavoritesStore(this);
  }
}

export const rootStore = new RootStore();
export const StoreContext = createContext(rootStore);
export const useStore = () => useContext(StoreContext);
