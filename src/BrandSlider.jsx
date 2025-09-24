
// import React, { useRef } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";


// const logos = [
//   // --- Poorvika CDN brand logos ---
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Apple-logo.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0034-Lenovo.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0032-samsung.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/tecno-brand-logo.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/realme-logo-1.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0027-Nokia.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0026-Vivo.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0025-Group-12.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/one-plus-logo.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0024-Group-11.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0023-Group-10.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0022-Group-9.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0021-Group-8.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0020-Group-7.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0018-Group-5.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0016-Group-3.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/sony-logo.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0014-Group-1.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/zeb-logo.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/acer-logo.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0011-Group-15.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0010-Group-16.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0006-Group-20.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/mi.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0003-Group-23.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/iball-logo.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0000-Group-26.png",

//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Ambrane.png",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Ambrane.png ",
//   "https://img-prd-pim.poorvika.com/brand/yarr-logo.webp ",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0000-Group-27-0000-Group-46.png ",
//   "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Heiger.png ",

// ];


// export default function BrandSlider() {
//   const scrollRef = useRef(null);

//   const scroll = (dir) => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({
//         left: dir === "left" ? -300 : 300,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className="relative w-full flex items-center bg-gradient-to-r from-orange-100 via-pink-50 to-fuchsia-100 py-6">
//       {/* Left button */}
//       <button
//         onClick={() => scroll("left")}
//         className="absolute left-4 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform z-10"
//       >
//         <FaChevronLeft className="text-xl" />
//       </button>

//       {/* Logos */}
//       <div
//         ref={scrollRef}
//         className="flex overflow-x-auto scrollbar-hide space-x-8 px-16"
//       >
//         {logos.map((logo, i) => (
//           <div
//             key={i}
//             className="flex-shrink-0 w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 hover:shadow-2xl transition-transform duration-300"
//           >
//             <img
//               src={logo}
//               alt={`logo-${i}`}
//               className="w-12 h-12 object-contain"
//             />
//           </div>
//         ))}
//       </div>

//       {/* Right button */}
//       <button
//         onClick={() => scroll("right")}
//         className="absolute right-4 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform z-10"
//       >
//         <FaChevronRight className="text-xl" />
//       </button>
//     </div>
//   );
// }
import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const logos = [
  // --- Poorvika CDN brand logos ---
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Apple-logo.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0034-Lenovo.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0032-samsung.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/tecno-brand-logo.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/realme-logo-1.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0027-Nokia.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0026-Vivo.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0025-Group-12.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/one-plus-logo.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0024-Group-11.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0023-Group-10.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0022-Group-9.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0021-Group-8.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0020-Group-7.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0018-Group-5.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0016-Group-3.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/sony-logo.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0014-Group-1.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/zeb-logo.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/acer-logo.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0011-Group-15.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0010-Group-16.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0006-Group-20.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/mi.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0003-Group-23.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/iball-logo.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0000-Group-26.png",

  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Ambrane.png",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Ambrane.png ",
  "https://img-prd-pim.poorvika.com/brand/yarr-logo.webp ",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Logo-0-0000-Group-27-0000-Group-46.png ",
  "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=70,height=70,quality=75/brand/Heiger.png ",

];


export default function BrandSlider() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -250 : 250,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-full flex items-center bg-gradient-to-r from-orange-100 via-pink-50 to-fuchsia-100 py-4 sm:py-6">
      {/* Left button (mobile pe hidden) */}
      <button
        onClick={() => scroll("left")}
        className="hidden sm:flex absolute left-2 md:left-4 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white p-2 md:p-3 rounded-full shadow-lg hover:scale-110 transition-transform z-10"
      >
        <FaChevronLeft className="text-sm md:text-xl" />
      </button>

      {/* Logos */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto scrollbar-hide space-x-4 sm:space-x-6 md:space-x-8 px-6 sm:px-12 md:px-16"
      >
        {logos.map((logo, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-white shadow-md sm:shadow-lg flex items-center justify-center hover:scale-110 hover:shadow-2xl transition-transform duration-300"
          >
            <img
              src={logo}
              alt={`logo-${i}`}
              className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 object-contain"
            />
          </div>
        ))}
      </div>

      {/* Right button (mobile pe hidden) */}
      <button
        onClick={() => scroll("right")}
        className="hidden sm:flex absolute right-2 md:right-4 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white p-2 md:p-3 rounded-full shadow-lg hover:scale-110 transition-transform z-10"
      >
        <FaChevronRight className="text-sm md:text-xl" />
      </button>
    </div>
  );
}
