// // import { useState } from "react";
// // import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// // export default function Slider() {
// //   const images = [
// //     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Fold-7-Galaxy-AI-own-now-at-4862-month-M.webp",
// //     "https://img-prd-pim.poorvika.com/pageimg/redmi-15-m.webp",
// //     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Fold-7-Galaxy-AI-own-now-at-4862-month-M.webp",
// //     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Flip-7-FE-Galaxy-AI-own-now-at-2500-month-M.webp",
// //     "https://img-prd-pim.poorvika.com/pageimg/i-phone-Air-772-X-454-copy.webp",
// //     "https://img-prd-pim.poorvika.com/pageimg/Google-Pixel-Ask-more-of-your-phone-available-now-M.webp",
// //     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-A17-5G-FInd-anything-instantly-M.webp",
// //     "https://img-prd-pim.poorvika.com/pageimg/Trusted-By-Millions-Powered-By-Lenovo-M.webp",
// //     "https://img-prd-pim.poorvika.com/pageimg/Apple-iphone-17-pro-coming-soon-web.webp"
// //   ];

// //   const [current, setCurrent] = useState(0);

// //   const prevSlide = () => {
// //     setCurrent(current === 0 ? images.length - 1 : current - 1);
// //   };

// //   const nextSlide = () => {
// //     setCurrent(current === images.length - 1 ? 0 : current + 1);
// //   };

// //   return (
// //     <div className="relative w-screen overflow-hidden">
// //       {/* Image */}
// //       <img
// //         src={images[current]}
// //         alt="slider"
// //         className="w-screen h-[400px] object-cover"
// //       />

// //       {/* Left Arrow */}
// //       <button
// //         onClick={prevSlide}
// //         className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
// //       >
// //         <FaChevronLeft />
// //       </button>

// //       {/* Right Arrow */}
// //       <button
// //         onClick={nextSlide}
// //         className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
// //       >
// //         <FaChevronRight />
// //       </button>

// //       {/* Dots */}
// //       <div className="flex justify-center mt-3 space-x-2">
// //         {images.map((_, index) => (
// //           <button
// //             key={index}
// //             onClick={() => setCurrent(index)}
// //             className={`w-3 h-3 rounded-full ${
// //               current === index ? "bg-black" : "bg-gray-400"
// //             }`}
// //           ></button>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }
// import { useState, useEffect } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// export default function Slider() {
//   const images = [
//     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Fold-7-Galaxy-AI-own-now-at-4862-month-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/redmi-15-m.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Fold-7-Galaxy-AI-own-now-at-4862-month-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Flip-7-FE-Galaxy-AI-own-now-at-2500-month-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/i-phone-Air-772-X-454-copy.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Google-Pixel-Ask-more-of-your-phone-available-now-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-A17-5G-FInd-anything-instantly-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Trusted-By-Millions-Powered-By-Lenovo-M.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Apple-iphone-17-pro-coming-soon-web.webp"
//   ];

//   const [current, setCurrent] = useState(0);

//   const prevSlide = () => {
//     setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
//   };

//   const nextSlide = () => {
//     setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
//   };

//   // Auto slide every 2 sec
//   useEffect(() => {
//     const interval = setInterval(nextSlide, 2000);
//     return () => clearInterval(interval); // cleanup
//   }, [current]); // depend on current so it resets on manual click

//   return (
//     <div className="relative w-screen overflow-hidden">
//       {/* Image */}
//       <img
//         src={images[current]}
//         alt="slider"
//         className="w-screen h-[250px] object-cover transition-all duration-500"
//       />

//       {/* Left Arrow */}
//       <button
//         onClick={prevSlide}
//         className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
//       >
//         <FaChevronLeft />
//       </button>

//       {/* Right Arrow */}
//       <button
//         onClick={nextSlide}
//         className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
//       >
//         <FaChevronRight />
//       </button>

//       {/* Dots */}
//       <div className="flex justify-center mt-3 space-x-2">
//         {images.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => setCurrent(index)}
//             className={`w-3 h-3 rounded-full ${
//               current === index ? "bg-black" : "bg-gray-400"
//             }`}
//           ></button>
//         ))}
//       </div>
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Slider() {
  const images = [
    "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Fold-7-Galaxy-AI-own-now-at-4862-month-M.webp",
    "https://img-prd-pim.poorvika.com/pageimg/redmi-15-m.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Fold-7-Galaxy-AI-own-now-at-4862-month-M.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-Z-Flip-7-FE-Galaxy-AI-own-now-at-2500-month-M.webp",
    "https://img-prd-pim.poorvika.com/pageimg/i-phone-Air-772-X-454-copy.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Google-Pixel-Ask-more-of-your-phone-available-now-M.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Samsung-Galaxy-A17-5G-FInd-anything-instantly-M.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Trusted-By-Millions-Powered-By-Lenovo-M.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Apple-iphone-17-pro-coming-soon-web.webp"
  ];

  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  // Auto slide every 3s
  useEffect(() => {
    const interval = setInterval(nextSlide, 3000);
    return () => clearInterval(interval);
  }, [current]);

  return (
    <div className="relative w-full overflow-hidden">
      {/* Image */}
      <img
        src={images[current]}
        alt="slider"
        className="w-full h-fit sm:h-[350px] md:h-[400px] lg:h-[290px]  transition-all duration-700"
      />

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-amber-600 hover:bg-white p-2 py-7 shadow"
      >
        <FaChevronLeft className="text-2xl sm:text-lg md:text-xl   " />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-amber-600 hover:bg-white p-2 py-7 shadow"
      >
        <FaChevronRight className="text-2xl sm:text-lg md:text-xl" />
      </button>

      {/* Dots */}
      <div className="flex justify-center mt-3 space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors ${
              current === index ? "bg-black" : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
