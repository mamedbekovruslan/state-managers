import { fetchGroups } from "src/api/groupsApi";
import { makeAutoObservable, runInAction } from "mobx";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";
import { RootStore } from "./index";

export class GroupsStore {
  list: GroupContactsDto[] = [];
  loading = false;
  error: string | null = null;

  constructor(private rootStore: RootStore) {
    makeAutoObservable(this);
  }

  async loadGroups() {
    this.loading = true;
    this.error = null;

    try {
      const groups = await fetchGroups();
      runInAction(() => {
        this.list = groups;
        this.loading = false;
      });
    } catch (error) {
      runInAction(() => {
        this.error = "Failed to load groups";
        this.loading = false;
      });
    }
  }

  getGroupById(id: string) {
    return this.list.find((group) => group.id === id);
  }
}
