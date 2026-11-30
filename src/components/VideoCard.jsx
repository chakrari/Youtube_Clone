const VideoCard = ({ video }) => {
  const { snippet, statistics } = video;

  return (
    <div className="cursor-pointer group">
      <img
        src={snippet?.thumbnails?.high?.url}
        alt={snippet?.title}
        className="w-full aspect-video object-cover rounded-xl group-hover:rounded-none transition-all duration-200"
      />
      <div className="flex gap-3 mt-3 px-1">
        <div className="w-9 h-9 rounded-full bg-red-500 shrink-0 mt-0.5 flex items-center justify-center text-white text-sm font-bold">
          {snippet?.channelTitle?.charAt(0).toUpperCase()}
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold line-clamp-2 leading-snug">{snippet?.title}</h3>
          <p className="text-xs text-gray-500">{snippet?.channelTitle}</p>
          <p className="text-xs text-gray-500">
            {Number(statistics?.viewCount).toLocaleString()} views
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
