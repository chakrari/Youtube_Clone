import { createSlice } from "@reduxjs/toolkit";

const MAX_CACHE = 50;

const trim = (obj) => {
  const keys = Object.keys(obj);
  if (keys.length > MAX_CACHE) delete obj[keys[0]];
};

const searchSlice = createSlice({
  name: "search",
  initialState: {
    suggestions: {}, 
    results: {}, 
  },
  reducers: {
    cacheResults: (state, action) => {
      Object.assign(state.suggestions, action.payload);
      trim(state.suggestions);
    },
    cacheSearchedItems: (state, action) => {
      Object.assign(state.results, action.payload);
      trim(state.results);
    },
  },
});

export const { cacheResults, cacheSearchedItems } = searchSlice.actions;

export default searchSlice.reducer;
