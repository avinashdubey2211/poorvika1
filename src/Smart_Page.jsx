
// import { useState } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// export default function  Smart_Page() {
//   const images = [
//  " https://img-prd-pim.poorvika.com/pageimg/Galaxy-Watch-8-Classic-Web-VIew.webp",
//   "https://img-prd-pim.poorvika.com/pageimg/Watch-Ultra3-2025-Sep3.webp",
//    "https://img-prd-pim.poorvika.com/pageimg/Watch-Series11-2025-Sep3.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/Smart-Watch-SE3-Web-Banner-Smart2-New1.webp",
//      "https://img-prd-pim.poorvika.com/pageimg/Smart-Technology-Products-Banner-W.webp",
    
//   ];

//   const [current, setCurrent] = useState(0);

//   const prevSlide = () => {
//     setCurrent(current === 0 ? images.length - 1 : current - 1);
//   };

//   const nextSlide = () => {
//     setCurrent(current === images.length - 1 ? 0 : current + 1);
//   };

//   return (
//     <>
//     <div className="relative w-screen overflow-hidden">
//       {/* Image */}
//       <img
//         src={images[current]}
//         alt="slider"
//         className="w-screen h-[400px] object-cover"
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
//   <br/>

//              {/* Categerie */}
//              <div className="w-full h-full">
//               <h1 className="text-center font-bold text-2xl text-gray-500">  Categerie</h1>
//               <br/>
//               <div className="flex flex-wrap  h-full p-10 justify-center gap-6 rounded-full">
//               <br></br>
//                 <img
//                   src="https://img-prd-pim.poorvika.com/pageimg/Hapipola-685399e21bcf8.webp"
//                   alt="Laptops"
//                   className="w-48 h-56 object-cover rounded shadow"
//                 />
//                 <img
//                   src="https://img-prd-pim.poorvika.com/pageimg/Boat-Opus-685399e354208.webp"
//                   alt="Desktops"
//                   className="w-48 h-56 object-cover rounded shadow"
//                 />
//                 <img
//                   src="https://img-prd-pim.poorvika.com/pageimg/Amazon-echo-685399e08da93.webp"
//                   alt="Tablets"
//                   className="w-48 h-56 object-cover rounded shadow"
//                 />
//                 <img
//                   src="https://img-prd-pim.poorvika.com/pageimg/Boat-685399e05f973.webp"
//                   alt="Monitors"
//                   className="w-48 h-56 object-cover rounded shadow"
//                 />
//                 <img
//                   src="https://img-prd-pim.poorvika.com/pageimg/CP-Plus-685399e1bd721.webp"
//                   alt="Printers"
//                   className="w-48 h-56 object-cover rounded shadow"
//                 />
//               </div>
//              </div>
//       <div className="h-full w-full p-10">
//         <img src="https://img-prd-pim.poorvika.com/pageimg/Smart-Home-Devices-68539918e077b.webp"
        
//          className="h-96 w-screen p-10"/>
//       </div>
          
               
//     </>
//   );
// }
import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Smart_Page() {
  const images = [
    "https://img-prd-pim.poorvika.com/pageimg/Galaxy-Watch-8-Classic-Web-VIew.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Watch-Ultra3-2025-Sep3.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Watch-Series11-2025-Sep3.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Smart-Watch-SE3-Web-Banner-Smart2-New1.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Smart-Technology-Products-Banner-W.webp",
  ];

  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  return (
    <>
      {/* Slider */}
      <div className="relative w-full overflow-hidden">
        <img
          src={images[current]}
          alt="slider"
          className="w-full h-[220px] sm:h-[350px] lg:h-[500px] object-cover"
        />

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
        >
          <FaChevronLeft />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
        >
          <FaChevronRight />
        </button>

        {/* Dots */}
        <div className="flex justify-center mt-3 space-x-2">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`w-3 h-3 rounded-full ${
                current === index ? "bg-black" : "bg-gray-400"
              }`}
            ></button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="w-full py-10">
        <h1 className="text-center font-bold text-xl sm:text-2xl text-gray-600">
          Categories
        </h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-6 px-4 sm:px-10">
          {[
            "https://img-prd-pim.poorvika.com/pageimg/Hapipola-685399e21bcf8.webp",
            "https://img-prd-pim.poorvika.com/pageimg/Boat-Opus-685399e354208.webp",
            "https://img-prd-pim.poorvika.com/pageimg/Amazon-echo-685399e08da93.webp",
            "https://img-prd-pim.poorvika.com/pageimg/Boat-685399e05f973.webp",
            "https://img-prd-pim.poorvika.com/pageimg/CP-Plus-685399e1bd721.webp",
          ].map((src, i) => (
            <img
              key={i}
              src={src}
              alt="Category"
              className="w-full h-[180px] sm:h-[220px] object-cover rounded shadow"
            />
          ))}
        </div>
      </div>

      {/* Banner */}
      <div className="w-full px-4 sm:px-10">
        <img
          src="https://img-prd-pim.poorvika.com/pageimg/Smart-Home-Devices-68539918e077b.webp"
          className="w-full h-[200px] sm:h-[300px] lg:h-[400px] object-cover rounded"
          alt="Smart Home Banner"
        />
      </div>
    </>
  );
}
