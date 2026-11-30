import { User } from "lucide-react";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addReply } from "../utils/commentSlice";

const CommentList = ({ data }) => {
  const { name, comment, replies, id } = data;

  const [replyInput, setReplyInput] = useState(false);
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const [likesCount, setLikesCount] = useState(0);

  const handlePost = () => {
    if (!text.trim()) return;
    setReplyInput(false);
    setText("");
    dispatch(
      addReply({
        targetId: id,
        newReply: {
          id: Date.now(),
          name: "User",
          comment: text,
          replies: [],
        },
      }),
    );
  };

  const handlelikesCount = () => {
    setLikesCount(likesCount + 1);
  };

  return (
    <>
      {/* Comment */}
      <div className="flex gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center shrink-0">
          <User size={16} />
        </div>
        <div>
          <p className="text-sm font-medium">{name}</p>
          <p className="text-sm text-gray-700 mt-0.5">{comment}</p>
          <div className="flex items-center gap-2 mt-2">
            <button className="hover:bg-gray-100 py-1 px-2 rounded-full text-xs text-gray-600 cursor-pointer"
            onClick={handlelikesCount}>
              {likesCount > 0 ? `👍 ${likesCount}` : "👍"}
            </button>
            <button
              className="hover:bg-gray-100 px-2 py-1 rounded-full text-xs text-gray-600 font-medium cursor-pointer"
              onClick={() => setReplyInput(true)}
            >
              Reply
            </button>
          </div>
        </div>
      </div>

      {/* Reply Input */}
      {replyInput && (
        <div className="flex gap-3 mb-4 ml-10">
          <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center shrink-0">
            <User size={16} />
          </div>
          <div className="flex flex-col w-full">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write a reply..."
              className="border-b border-gray-300 focus:outline-none focus:border-blue-500 pb-1 w-96 text-sm"
            />
            <div className="flex justify-end gap-2 mt-3">
              <button
                onClick={() => {
                  setReplyInput(false);
                  setText("");
                }}
                className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-1 px-3 rounded-full text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handlePost}
                className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-1 px-3 rounded-full text-sm"
              >
                Reply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Nested Replies */}
      <div className="ml-11 mt-1">
        {replies?.map((reply) => (
          <CommentList key={reply.id} data={reply} />
        ))}
      </div>
    </>
  );
};

export default CommentList;
