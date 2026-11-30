import CommentList from "./CommentList";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { User } from "lucide-react";
import { addComments } from "../utils/commentSlice";

const CommentsContainer = () => {
  const commentsData = useSelector((store) => store.reply);
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const [btn, setBtn] = useState(false);

  const handlePost = () => {
    if (!text.trim()) return;
    dispatch(
      addComments({
        id: Date.now(),
        name: "User",
        comment: text,
        replies: [],
      }),
    );
    setText("");
  };

  return (
    <div className="mt-6 px-2">
      <h2 className="text-lg font-semibold mb-4">
        {commentsData.length} Comments
      </h2>

      {/* Add Comment - always open */}
      <div className="flex gap-3 mb-6">
        <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center shrink-0">
          <User size={16} />
        </div>
        <div className="flex flex-col w-full">
          <input
            type="text"
            value={text}
            onFocus={() => setBtn(true)}
            onBlur={() => !text && setBtn(false)}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment..."
            className="border-b border-gray-300 focus:outline-none focus:border-blue-500 pb-1 w-full text-sm"
          />
          {btn && (
            <div className="flex justify-end gap-2 mt-3">
              <button
                onClick={() => setText("") && setBtn(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-1 px-3 rounded-full text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handlePost}
                className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-1 px-3 rounded-full text-sm"
              >
                Comment
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Comments List */}
      {commentsData.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 text-gray-400">
          <span className="text-4xl mb-3">💬</span>
          <p className="text-sm font-medium">No comments yet</p>
          <p className="text-xs mt-1">Be the first to share your thoughts!</p>
        </div>
      ) : (
        commentsData.map((data) => <CommentList key={data.id} data={data} />)
      )}
    </div>
  );
};

export default CommentsContainer;
