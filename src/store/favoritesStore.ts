import { makeAutoObservable } from "mobx";
import { RootStore } from "./index";

export class FavoritesStore {
  ids: string[] = [];

  constructor(private rootStore: RootStore) {
    this.loadFromStorage();
    makeAutoObservable(this);
  }

  private loadFromStorage() {
    try {
      const saved = localStorage.getItem("favorites_ids");
      if (saved) {
        this.ids = JSON.parse(saved);
      }
    } catch {
      this.ids = [];
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem("favorites_ids", JSON.stringify(this.ids));
    } catch (error) {
      console.error("Error saving favorites to localStorage:", error);
    }
  }

  toggleFavorite(id: string) {
    const exists = this.ids.includes(id);
    if (exists) {
      this.ids = this.ids.filter((favId) => favId !== id);
    } else {
      this.ids.push(id);
    }
    this.saveToStorage();
  }

  isFavorite(id: string) {
    return this.ids.includes(id);
  }

  get favoriteContacts() {
    return this.rootStore.contactsStore.list.filter((contact) =>
      this.ids.includes(contact.id)
    );
  }
}
