import { Thunk } from "src/store/types";
import { fetchGroups } from "src/api/groupsApi";
import { groupsFailure, groupsRequest, groupsSuccess } from "./actions";

export const loadGroups = (): Thunk => async (dispatch) => {
  dispatch(groupsRequest());
  try {
    const data = await fetchGroups();
    dispatch(groupsSuccess(data));
  } catch (e) {
    dispatch(groupsFailure((e as Error).message));
  }
};
