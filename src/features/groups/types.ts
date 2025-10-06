import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

export type GroupsState = {
  list: GroupContactsDto[];
  loading: boolean;
  error: string | null;
};
