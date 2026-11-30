import { createSlice } from "@reduxjs/toolkit";

const CommentSlice = createSlice({
  name: "comments",
  initialState: [],
  reducers: {
    addComments: (state, action) => {
      state.push(action.payload);
    },

    addReply: (state, action) => {
      // need to push array of objects with key "reply" to the initial state
      const { targetId, newReply } = action.payload;

      const pushReply = (comments) => {
        for (let comment of comments) {
          if (comment.id === targetId) {
            comment.replies.push(newReply);
            return;
          }
          if (comment?.replies.length > 0) {
            pushReply(comment.replies);
          }
        }
      };
      pushReply(state);
    },
  },
});

export const { addReply, addComments } = CommentSlice.actions;
export default CommentSlice.reducer;
