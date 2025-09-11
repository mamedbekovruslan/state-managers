import { AnyAction } from "redux";
import {
  CONTACTS_FAILURE,
  CONTACTS_REQUEST,
  CONTACTS_SUCCESS,
} from "./actionTypes";
import { ContactsState } from "./types";

const initial: ContactsState = { list: [], loading: false, error: null };

export function contactsReducer(
  state = initial,
  action: AnyAction
): ContactsState {
  switch (action.type) {
    case CONTACTS_REQUEST:
      return { ...state, loading: true, error: null };
    case CONTACTS_SUCCESS:
      return { list: action.payload, loading: false, error: null };
    case CONTACTS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
