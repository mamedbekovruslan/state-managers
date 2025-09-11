import { AnyAction } from "redux";
import { GROUPS_FAILURE, GROUPS_REQUEST, GROUPS_SUCCESS } from "./actionTypes";
import { GroupsState } from "./types";

const initial: GroupsState = {
  list: [],
  loading: false,
  error: null,
};

export function groupsReducer(state = initial, action: AnyAction): GroupsState {
  switch (action.type) {
    case GROUPS_REQUEST:
      return { ...state, loading: true, error: null };
    case GROUPS_SUCCESS:
      return { list: action.payload, loading: false, error: null };
    case GROUPS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
