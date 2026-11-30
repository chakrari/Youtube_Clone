import { createSlice } from "@reduxjs/toolkit";

const youtubeSlice = createSlice({
  name: "youtube",
  initialState: {
    popularVideos: null,
    searchedVideos: null,
  },
  reducers: {
    setPopularVideos: (state, action) => {
      state.popularVideos = action.payload;
    },
    setSearchedVideos: (state, action) => {
      state.searchedVideos = action.payload;
    },
  },
});

export const {setPopularVideos, setSearchedVideos} = youtubeSlice.actions;

export default youtubeSlice.reducer;