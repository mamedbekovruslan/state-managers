import { RootState } from "src/store";

export const selectGroups = (state: RootState) => state.groups.list;
export const selectGroupsLoading = (state: RootState) => state.groups.loading;
export const selectGroupsError = (state: RootState) => state.groups.error;
