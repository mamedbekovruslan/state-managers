import { ContactDto } from "src/types/dto/ContactDto";
export type ContactsState = {
  list: ContactDto[];
  loading: boolean;
  error: string | null;
};
