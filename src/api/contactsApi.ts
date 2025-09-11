import { DATA_CONTACT } from "src/__data__";
import { ContactDto } from "src/types/dto/ContactDto";

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export async function fetchContacts(): Promise<ContactDto[]> {
  await delay(600);
  // вероятная ошибка
  if (Math.random() < 0.02) throw new Error("Failed to load contacts");
  return DATA_CONTACT;
}
