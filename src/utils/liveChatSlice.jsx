import { createSlice } from "@reduxjs/toolkit";
import { LIVE_CHAT_OFFSET } from "./constants";

const liveChatSlice = createSlice({
  name: "liveChat",
  initialState: {
    messages: [],
  },
  reducers: {
    addMessage: (state, action) => {
      const { displayName, profileImageUrl } = action.payload?.authorDetails;
      const messageText = action.payload?.snippet?.textMessageDetails?.messageText;
      const messageId = action.payload?.id;
      if (!messageText) return;
      if (state.messages.some((m) => m.id === messageId)) return;
      state.messages.push({ name: displayName, messageText, profile: profileImageUrl, id: messageId });
      if (state.messages.length > LIVE_CHAT_OFFSET) state.messages.splice(0, 1);
    },
  },
});

export const { addMessage } = liveChatSlice.actions;

export default liveChatSlice.reducer;
