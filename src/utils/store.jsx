import { configureStore } from "@reduxjs/toolkit";
import appSlice from "./appSlice";
import youtubeSlice from "./youtubeSlice";
import searchSlice from "./searchSlice";
import CommentSlice from "./commentSlice";
import liveChatSlice from "./liveChatSlice";

const store = configureStore({
  reducer: {
    app: appSlice,
    youtube: youtubeSlice,
    cacheSuggestions: searchSlice,
    reply: CommentSlice,
    liveChat: liveChatSlice
  },
});

export default store;
