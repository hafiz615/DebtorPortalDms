import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  videoUrl: "",
};

const videoUrlSlice = createSlice({
  name: "videoUrl",
  initialState,
  reducers: {
    setVideoUrl(state, action) {
      state.videoUrl = action.payload;
    },
    clearVideoUrl(state) {
      state.videoUrl = "";
    },
  },
});

export const { setVideoUrl, clearVideoUrl } = videoUrlSlice.actions;
export default videoUrlSlice.reducer;
