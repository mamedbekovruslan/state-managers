import { fetchGroups } from "src/api/groupsApi";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { GroupContactsDto } from "src/types/dto/GroupContactsDto";

interface GroupsState {
  list: GroupContactsDto[];
  loading: boolean;
  error: string | null;
}

const initialState: GroupsState = {
  list: [],
  loading: false,
  error: null,
};

export const loadGroups = createAsyncThunk(
  "groups/loadGroups",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchGroups();
    } catch (error) {
      return rejectWithValue("Failed to load groups");
    }
  }
);

const groupsSlice = createSlice({
  name: "groups",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadGroups.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loadGroups.fulfilled,
        (state, action: PayloadAction<GroupContactsDto[]>) => {
          state.loading = false;
          state.list = action.payload;
        }
      )
      .addCase(loadGroups.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default groupsSlice.reducer;
