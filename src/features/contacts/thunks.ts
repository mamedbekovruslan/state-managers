import { fetchContacts } from "src/api/contactsApi";
import { contactsFailure, contactsRequest, contactsSuccess } from "./actions";
import { Thunk } from "src/store/types";

export const loadContacts = (): Thunk => async (dispatch) => {
  dispatch(contactsRequest());
  try {
    const data = await fetchContacts();
    dispatch(contactsSuccess(data));
  } catch (e) {
    dispatch(contactsFailure((e as Error).message));
  }
};
