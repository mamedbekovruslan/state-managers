import { RootState } from "src/store/rootReducer";

export const selectGroups = (s: RootState) => s.groups.list;
export const selectGroupsLoading = (s: RootState) => s.groups.loading;
export const selectGroupsError = (s: RootState) => s.groups.error;
