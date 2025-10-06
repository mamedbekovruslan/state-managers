import { ContactDto } from "src/types/dto/ContactDto";
import {
  CONTACTS_FAILURE,
  CONTACTS_REQUEST,
  CONTACTS_SUCCESS,
} from "./actionTypes";

export const contactsRequest = () => ({ type: CONTACTS_REQUEST });
export const contactsSuccess = (payload: ContactDto[]) => ({
  type: CONTACTS_SUCCESS,
  payload,
});
export const contactsFailure = (payload: string) => ({
  type: CONTACTS_FAILURE,
  payload,
});
