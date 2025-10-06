import { DATA_GROUP_CONTACT } from "src/__data__";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function fetchGroups(): Promise<GroupContactsDto[]> {
  await delay(500);
  if (Math.random() < 0.02) throw new Error("Failed to load groups");
  return DATA_GROUP_CONTACT;
}
