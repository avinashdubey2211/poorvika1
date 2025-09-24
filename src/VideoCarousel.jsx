// import React, { useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const videos = [
//   { id: 1, title: "React Basics Tutorial", url: "https://www.youtube.com/watch?v=6pKovFgZFHU" },
//   { id: 2, title: "React Hooks Explained", url: "https://www.youtube.com/watch?v=dpw9EHDh2bM" },
//   { id: 3, title: "React useState in Depth", url: "https://www.youtube.com/watch?v=O6P86uwfdR0" },
//   { id: 4, title: "React useEffect Guide", url: "https://www.youtube.com/watch?v=0ZJgIjIuY7U" },
//   { id: 5, title: "React Router Tutorial", url: "https://www.youtube.com/watch?v=Law7wfdg_ls" },
//   { id: 6, title: "React Context API", url: "https://www.youtube.com/watch?v=35lXWvCuM8o" },
//   { id: 7, title: "React Redux Crash Course", url: "https://www.youtube.com/watch?v=CVpUuw9XSjY" },
//   { id: 8, title: "React useReducer Hook", url: "https://www.youtube.com/watch?v=kK_Wqx3RnHk" },
//   { id: 9, title: "React Performance Tips", url: "https://www.youtube.com/watch?v=0yzoAbrjV6k" },
//   { id: 10, title: "React useMemo & useCallback", url: "https://www.youtube.com/watch?v=THL1OPn72vo" },
//   { id: 11, title: "React Custom Hooks", url: "https://www.youtube.com/watch?v=6ThXsUwLWvc" },
//   { id: 12, title: "React Suspense & Lazy", url: "https://www.youtube.com/watch?v=jPbgRA0GgNw" },
//   { id: 13, title: "React Error Boundaries", url: "https://www.youtube.com/watch?v=DNYXgtZBRPE" },
//   { id: 14, title: "React Testing Library", url: "https://www.youtube.com/watch?v=8Xwq35cPwYg" },
//   { id: 15, title: "React with TypeScript", url: "https://www.youtube.com/watch?v=Z5iWr6Srsj8" },
//   { id: 16, title: "React Framer Motion", url: "https://www.youtube.com/watch?v=1E5gOrlLJlo" },
//   { id: 17, title: "React TailwindCSS Setup", url: "https://www.youtube.com/watch?v=pfaSUYaSgRo" },
//   { id: 18, title: "React Next.js Basics", url: "https://www.youtube.com/watch?v=1WmNXEVia8I" },
//   { id: 19, title: "React SSR vs CSR", url: "https://www.youtube.com/watch?v=p3jOrj3w5Zc" },
//   { id: 20, title: "React API Integration", url: "https://www.youtube.com/watch?v=Lhu7BDpR3x8" },
//   { id: 21, title: "React Authentication", url: "https://www.youtube.com/watch?v=PKwu15ldZ7k" },
//   { id: 22, title: "React JWT Auth", url: "https://www.youtube.com/watch?v=7nafaH9SddU" },
//   { id: 23, title: "React Deployment Guide", url: "https://www.youtube.com/watch?v=f9ODNPQ_-nI" },
//   { id: 24, title: "React Interview Prep", url: "https://www.youtube.com/watch?v=hQAHSlTtcmY" },
//   { id: 25, title: "React Project Ideas", url: "https://www.youtube.com/watch?v=Tn6-PIqc4UM" },
// ];

// export default function VideoCarousel() {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const itemsPerPage = 4;

//   const getYouTubeId = (url) => {
//     const regExp = /(?:youtube\.com.*(?:\?|&)v=|youtu\.be\/)([^&#]+)/;
//     const match = url.match(regExp);
//     return match ? match[1] : null;
//   };

//   const nextSlide = () => {
//     if (currentIndex + itemsPerPage < videos.length) {
//       setCurrentIndex(currentIndex + itemsPerPage);
//     }
//   };

//   const prevSlide = () => {
//     if (currentIndex - itemsPerPage >= 0) {
//       setCurrentIndex(currentIndex - itemsPerPage);
//     }
//   };

//   return (
//     <div className="relative w-full bg-gray-50 p-4 rounded-lg">
//       {/* Header with Arrows */}
//       <div className="flex justify-between items-center mb-3">
//         <h2 className="text-lg font-bold text-orange-600">What's Trending</h2>
//         <div className="flex gap-2">
//           <button
//             onClick={prevSlide}
//             className="bg-gray-200 p-2 rounded-full shadow hover:bg-gray-300"
//           >
//             <ChevronLeft />
//           </button>
//           <button
//             onClick={nextSlide}
//             className="bg-gray-200 p-2 rounded-full shadow hover:bg-gray-300"
//           >
//             <ChevronRight />
//           </button>
//         </div>
//       </div>

//       {/* Video Row */}
//       <div className="flex gap-4 overflow-hidden">
//         {videos.slice(currentIndex, currentIndex + itemsPerPage).map((video) => {
//           const videoId = getYouTubeId(video.url);
//           return (
//             <div
//               key={video.id}
//               className="w-1/4 min-w-[250px] bg-white shadow-md rounded-lg cursor-pointer"
//               onClick={() => window.open(video.url, "_blank")}
//             >
//               {videoId ? (
//                 <img
//                   src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
//                   alt={video.title}
//                   className="rounded-t-lg"
//                 />
//               ) : (
//                 <div className="h-[150px] flex items-center justify-center bg-gray-200">
//                   No Thumbnail
//                 </div>
//               )}
//               <p className="p-2 text-sm">{video.title}</p>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const videos = [
  { id: 1, title: "React Basics Tutorial", url: "https://www.youtube.com/watch?v=6pKovFgZFHU" },
  { id: 2, title: "React Hooks Explained", url: "https://www.youtube.com/watch?v=dpw9EHDh2bM" },
  { id: 3, title: "React useState in Depth", url: "https://www.youtube.com/watch?v=O6P86uwfdR0" },
  { id: 4, title: "React useEffect Guide", url: "https://www.youtube.com/watch?v=0ZJgIjIuY7U" },
  { id: 5, title: "React Router Tutorial", url: "https://www.youtube.com/watch?v=Law7wfdg_ls" },
  { id: 6, title: "React Context API", url: "https://www.youtube.com/watch?v=35lXWvCuM8o" },
  { id: 7, title: "React Redux Crash Course", url: "https://www.youtube.com/watch?v=CVpUuw9XSjY" },
  { id: 8, title: "React useReducer Hook", url: "https://www.youtube.com/watch?v=kK_Wqx3RnHk" },
  { id: 9, title: "React Performance Tips", url: "https://www.youtube.com/watch?v=0yzoAbrjV6k" },
  { id: 10, title: "React useMemo & useCallback", url: "https://www.youtube.com/watch?v=THL1OPn72vo" },
  { id: 11, title: "React Custom Hooks", url: "https://www.youtube.com/watch?v=6ThXsUwLWvc" },
  { id: 12, title: "React Suspense & Lazy", url: "https://www.youtube.com/watch?v=jPbgRA0GgNw" },
  { id: 13, title: "React Error Boundaries", url: "https://www.youtube.com/watch?v=DNYXgtZBRPE" },
  { id: 14, title: "React Testing Library", url: "https://www.youtube.com/watch?v=8Xwq35cPwYg" },
  { id: 15, title: "React with TypeScript", url: "https://www.youtube.com/watch?v=Z5iWr6Srsj8" },
  { id: 16, title: "React Framer Motion", url: "https://www.youtube.com/watch?v=1E5gOrlLJlo" },
  { id: 17, title: "React TailwindCSS Setup", url: "https://www.youtube.com/watch?v=pfaSUYaSgRo" },
  { id: 18, title: "React Next.js Basics", url: "https://www.youtube.com/watch?v=1WmNXEVia8I" },
  { id: 19, title: "React SSR vs CSR", url: "https://www.youtube.com/watch?v=p3jOrj3w5Zc" },
  { id: 20, title: "React API Integration", url: "https://www.youtube.com/watch?v=Lhu7BDpR3x8" },
  { id: 21, title: "React Authentication", url: "https://www.youtube.com/watch?v=PKwu15ldZ7k" },
  { id: 22, title: "React JWT Auth", url: "https://www.youtube.com/watch?v=7nafaH9SddU" },
  { id: 23, title: "React Deployment Guide", url: "https://www.youtube.com/watch?v=f9ODNPQ_-nI" },
  { id: 24, title: "React Interview Prep", url: "https://www.youtube.com/watch?v=hQAHSlTtcmY" },
  { id: 25, title: "React Project Ideas", url: "https://www.youtube.com/watch?v=Tn6-PIqc4UM" },
];

export default function VideoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(4);

  // 🔹 Responsive logic
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 640) setItemsPerPage(1); // mobile
      else if (window.innerWidth < 1024) setItemsPerPage(2); // tablet
      else if (window.innerWidth < 1280) setItemsPerPage(3); // small laptop
      else setItemsPerPage(4); // desktop
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const getYouTubeId = (url) => {
    const regExp = /(?:youtube\.com.*(?:\?|&)v=|youtu\.be\/)([^&#]+)/;
    const match = url.match(regExp);
    return match ? match[1] : null;
  };

  const nextSlide = () => {
    if (currentIndex + itemsPerPage < videos.length) {
      setCurrentIndex(currentIndex + itemsPerPage);
    }
  };

  const prevSlide = () => {
    if (currentIndex - itemsPerPage >= 0) {
      setCurrentIndex(currentIndex - itemsPerPage);
    }
  };

  return (
    <div className="relative w-full bg-gray-50 p-4 rounded-lg">
      {/* Header with Arrows */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg font-bold text-orange-600">What's Trending</h2>
        <div className="flex gap-2">
          <button
            onClick={prevSlide}
            className="bg-gray-200 p-2 rounded-full shadow hover:bg-gray-300 disabled:opacity-50"
            disabled={currentIndex === 0}
          >
            <ChevronLeft />
          </button>
          <button
            onClick={nextSlide}
            className="bg-gray-200 p-2 rounded-full shadow hover:bg-gray-300 disabled:opacity-50"
            disabled={currentIndex + itemsPerPage >= videos.length}
          >
            <ChevronRight />
          </button>
        </div>
      </div>

      {/* Video Row */}
      <div className="flex gap-4 overflow-hidden">
        {videos.slice(currentIndex, currentIndex + itemsPerPage).map((video) => {
          const videoId = getYouTubeId(video.url);
          return (
            <div
              key={video.id}
              className="flex-1 min-w-[220px] bg-white shadow-md rounded-lg cursor-pointer"
              onClick={() => window.open(video.url, "_blank")}
            >
              {videoId ? (
                <img
                  src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
                  alt={video.title}
                  className="rounded-t-lg w-full h-[150px] object-cover"
                />
              ) : (
                <div className="h-[150px] flex items-center justify-center bg-gray-200">
                  No Thumbnail
                </div>
              )}
              <p className="p-2 text-sm line-clamp-2">{video.title}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
