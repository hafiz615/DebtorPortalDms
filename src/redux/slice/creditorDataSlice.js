import { createSlice } from "@reduxjs/toolkit";

const creditorSlice = createSlice({
  name: "creditors",
  initialState: {
    creditorIds: [],
  },
  reducers: {
    setCreditorIds: (state, action) => {
      state.creditorIds = action.payload;
    },
    addCreditorId: (state, action) => {
      state.creditorIds.push(action.payload);
    },
    removeCreditorId: (state, action) => {
      state.creditorIds = state.creditorIds.filter(
        (id) => id !== action.payload
      );
    },
  },
});

export const { setCreditorIds, addCreditorId, removeCreditorId } =
  creditorSlice.actions;
export default creditorSlice.reducer;
