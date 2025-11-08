import { GROUPS_FAILURE, GROUPS_REQUEST, GROUPS_SUCCESS } from "./actionTypes";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

export const groupsRequest = () => ({ type: GROUPS_REQUEST });
export const groupsSuccess = (payload: GroupContactsDto[]) => ({
  type: GROUPS_SUCCESS,
  payload,
});
export const groupsFailure = (payload: string) => ({
  type: GROUPS_FAILURE,
  payload,
});
