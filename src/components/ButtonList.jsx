import { React } from 'react'
const buttonItems = [
  "All",
  "Music",
  "Gaming",
  "Live",
  "Comedy",
  "React",
  "JavaScript",
  "News",
  "Sports",
  "Cooking",
  "Travel",
  "Fashion",
  "Science",
  "Technology",
  "Movies",
  "Podcasts",
  "Fitness",
  "Anime",
  "Mixes",
  "Recently Uploaded",
  "Watched",
  "New to you",
];

const ButtonList = () => {
  return (
    <div className="flex gap-3 px-4 py-2 overflow-x-auto sticky top-14 bg-white z-40 [&::-webkit-scrollbar]:h-0">
      {buttonItems.map((item) => (
        <button
          key={item}
          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full whitespace-nowrap text-sm font-medium cursor-pointer"
        >
          {item}
        </button>
      ))}
    </div>
  )
}

export default ButtonList