import { fetchContacts } from "src/api/contactsApi";
import { makeAutoObservable, runInAction } from "mobx";
import { ContactDto } from "src/types/dto/ContactDto";
import { RootStore } from "./index";

export class ContactsStore {
  list: ContactDto[] = [];
  loading = false;
  error: string | null = null;

  constructor(private rootStore: RootStore) {
    makeAutoObservable(this);
  }

  async loadContacts() {
    this.loading = true;
    this.error = null;

    try {
      const contacts = await fetchContacts();
      runInAction(() => {
        this.list = contacts;
        this.loading = false;
      });
    } catch (error) {
      runInAction(() => {
        this.error = "Failed to load contacts";
        this.loading = false;
      });
    }
  }

  getContactById(id: string) {
    return this.list.find((contact) => contact.id === id);
  }
}
