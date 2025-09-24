// import { useRef } from "react";
// import { MdChevronLeft, MdChevronRight } from "react-icons/md";
// import { useNavigate } from "react-router-dom";

// export default function Categories() {
//   const navigate = useNavigate();

//   const categories = [
//     { name: "", img: "https://img-prd-pim.poorvika.com/pageimg/mobiles-and-accessories-cate.webp", path: "/categories_detail" },
//     { name: "", img: "https://img-prd-pim.poorvika.com/pageimg/laptops-tablets-w.webp", path: "/laptop" },
//     { name: "", img: "https://img-prd-pim.poorvika.com/pageimg/tv-audio.webp", path: "/tv_page" },
//     { name: "", img: "https://img-prd-pim.poorvika.com/pageimg/kitchen-appliances-w.webp", path: "/kitchan_page" },
//     { name: "Home Appliances", img: "https://img-prd-pim.poorvika.com/pageimg/group-129-1-65dae6756bc34.webp", path: "/home_page" },
//     { name: "Smart Technology", img: "https://img-prd-pim.poorvika.com/pageimg/group-130-65dae675cc510.webp", path: "/Smart_Page" },
//     { name: "Personal Care", img: "https://img-prd-pim.poorvika.com/pageimg/Personal-care-category-icon.webp", path: "/personal_care_page" },
//   ];

//   const scrollRef = useRef(null);

//   const scroll = (direction) => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({
//         left: direction === "left" ? -300 : 300,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className="w-full relative px-4">
//       {/* Left Arrow (hidden on mobile) */}
//       <button
//         onClick={() => scroll("left")}
//         className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-10"
//       >
//         <MdChevronLeft size={30} />
//       </button>

//       {/* Scrollable row */}
//       <div
//         ref={scrollRef}
//         className="flex overflow-x-auto space-x-7 py-10 scrollbar-hide scroll-smooth"
//       >
//         {categories.map((cat, i) => (
//           <div
//             key={i}
//             className="flex flex-col items-center min-w-[120px] sm:min-w-[150px] md:min-w-[180px] lg:min-w-[200px] cursor-pointer"
//             onClick={() => cat.path && navigate(cat.path)}
//           >
//             {/* Image Card */}
//             <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 rounded-lg bg-gray-100 flex items-center justify-center overflow-hidden shadow-md">
//               <img
//                 src={cat.img}
//                 // alt={cat.name}
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             <p className="mt-3 text-sm sm:text-base md:text-lg font-semibold text-center">
//               {/* {cat.name} */}
//             </p>
//           </div>
//         ))}
//       </div>

//       {/* Right Arrow (hidden on mobile) */}
//       <button
//         onClick={() => scroll("right")}
//         className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-10"
//       >
//         <MdChevronRight size={30} />
//       </button>

//       <p className="text-center text-orange-500 font-semibold mt-4">
//         Hot deals for a cool summer
//       </p>
//     </div>
//   );
// }
import { useRef } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { useNavigate } from "react-router-dom";

export default function Categories() {
  const navigate = useNavigate();

  const categories = [
    { img: "https://img-prd-pim.poorvika.com/pageimg/mobiles-and-accessories-cate.webp", path: "/categories_detail" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/laptops-tablets-w.webp", path: "/laptop" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/tv-audio.webp", path: "/tv_page" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/kitchen-appliances-w.webp", path: "/kitchan_page" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/group-129-1-65dae6756bc34.webp", path: "/home_page" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/group-130-65dae675cc510.webp", path: "/Smart_Page" },
    { img: "https://img-prd-pim.poorvika.com/pageimg/Personal-care-category-icon.webp", path: "/personal_care_page" },
  ];

  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -320 : 320,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full relative px-4">
      {/* Left Arrow */}
      <button
        onClick={() => scroll("left")}
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg rounded-full p-3 z-10 hover:scale-110 transition"
      >
        <MdChevronLeft size={34} />
      </button>

      {/* Scrollable row */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto space-x-8 py-12 scrollbar-hide scroll-smooth"
      >
        {categories.map((cat, i) => (
          <div
            key={i}
            className="flex flex-col items-center min-w-[180px] md:min-w-[220px] lg:min-w-[250px] cursor-pointer"
            onClick={() => navigate(cat.path)}
          >
            <div className="w-48 h-48 md:w-52 md:h-52 lg:w-56 lg:h-56 rounded-2xl bg-gradient-to-br from-white via-orange-50 to-red-50 border border-orange-200 flex items-center justify-center overflow-hidden shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300">
              <img
                src={cat.img}
                alt={`Category ${i}`}
                className="w-32 h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 object-contain drop-shadow-md"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      <button
        onClick={() => scroll("right")}
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg rounded-full p-3 z-10 hover:scale-110 transition"
      >
        <MdChevronRight size={34} />
      </button>

      <p className="text-center text-orange-600 font-bold mt-6 text-xl tracking-wide">
        ✨ Hot deals for a cool summer ✨
      </p>
    </div>
  );
}
