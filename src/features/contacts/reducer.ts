import { fetchContacts } from "src/api/contactsApi";
import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { ContactDto } from "src/types/dto/ContactDto";

interface ContactsState {
  list: ContactDto[];
  loading: boolean;
  error: string | null;
}

const initialState: ContactsState = {
  list: [],
  loading: false,
  error: null,
};

export const loadContacts = createAsyncThunk(
  "contacts/loadContacts",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchContacts();
    } catch (error) {
      return rejectWithValue("Failed to load contacts");
    }
  }
);

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadContacts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loadContacts.fulfilled,
        (state, action: PayloadAction<ContactDto[]>) => {
          state.loading = false;
          state.list = action.payload;
        }
      )
      .addCase(loadContacts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default contactsSlice.reducer;
