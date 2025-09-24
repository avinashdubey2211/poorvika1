// // import React from 'react'

// // const Personal_Care_Page = () => {
// //   return (
// //     <div>Personal_Care_Page</div>
// //   )
// // }

// // export default Personal_Care_Page
// import { useState } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// export default function  Personal_Care_Page() {
//   const images = [
//     "https://img-prd-pim.poorvika.com/pageimg/Dyson-personal-care-banner-2025-1.webp",
//     "https://img-prd-pim.poorvika.com/pageimg/personal-care-main-banner-selfcare-2025-1.webp",
   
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
                  
//                      {/* Brand */}
//                <div className="w-full h-full  py-15">
//               <h1 className="text-center font-bold text-2xl text-gray-500">  Brand</h1>
//                            <div className="flex flex-wrap justify-center gap-5 mt-6">
//                             <img  className="h-50 w-fit"  src="https://img-prd-pim.poorvika.com/pageimg/Dyson-Personal-Health-Care.webp"/>
//                             <img className="h-50 w-fit"  src="https://img-prd-pim.poorvika.com/pageimg/Mi-Personal-Health-Care.webp"/>
//                             <img className="h-50 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/Wahl-Personal-Health-Care.webp"/>
//                             <img className="h-50 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/Philips-Personal-Health-Care.webp"/>
//                             <img className="h-50 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/Zebronics-Personal-Health-Care.webp"/>
//                            </div>
                         


//                          <div className="h-full w-full ">
//                          <img className="h-100 w-screen p-5" src="https://img-prd-pim.poorvika.com/pageimg/Dyson-Hair-Care-Stip-Banner-Personal-Health-Care.webp"/>

//                          </div>
//                          <div className="h-full w-full flex p-10 ">
//                          <img className="h-70 w-[46vw] p-2 " src="https://img-prd-pim.poorvika.com/pageimg/Personal-Care-Banner-Personal-Health-Care.webp"/>
//                          <img className="h-70 w-[46vw] p-2" src="https://img-prd-pim.poorvika.com/pageimg/Personal-Care-Banner-Personal-Health-Care.webp"/>

//                          </div>
//                          <div className="h-full w-full ">
//                          <img className="h-100 w-screen p-5" src="https://img-prd-pim.poorvika.com/pageimg/Grooming-Redifined-Stip-Banner-Personal-Health-Care.webp"/>

//                          </div>
//                          <div className="h-full w-full flex p-30 gap-20 rounded-2xl ">
//                          <img className="h-70 w-70 p-2 " src="https://img-prd-pim.poorvika.com/pageimg/Cordless-Vaccum-Trimmer-Personal-Health-Care.webp"/>
//                          <img className="h-70 w-70 p-2" src="https://img-prd-pim.poorvika.com/pageimg/7-in1-Multigroom-Trimmer-Personal-Health-Care.webp"/>
//                         <img className="h-70 w-70 p-2" src="https://img-prd-pim.poorvika.com/pageimg/ZEB-HT-202-Trimmer-Personal-Health-Care.webp"/>

//                          </div>
                       
//                </div>


//              {/* Categerie */}
//              <div className="w-full h-full">
//               <h1 className="text-center font-bold text-2xl text-gray-500">  Categerie</h1>
//               <div className="flex flex-wrap justify-center gap-6 mt-6">
//                 <img
//                   src="https://img-prd-pim.poorvika.com/pageimg/Laptops-Computer-and-Tablets.webp"
//                   alt="Laptops"
//                   className="w-48 h-56 object-cover rounded shadow"
//                 />
//                 <img
//                   src="https://img-prd-pim.poorvika.com/pageimg/All-in-PC-Computer-and-Tablets.webp"
//                   alt="Desktops"
//                   className="w-48 h-56 object-cover rounded shadow"
//                 />
//                 <img
//                   src="https://img-prd-pim.poorvika.com/pageimg/Tablets-Computer-and-Tablets.webp"
//                   alt="Tablets"
//                   className="w-48 h-56 object-cover rounded shadow"
//                 />
//                 <img
//                   src="https://img-prd-pim.poorvika.com/pageimg/Accessories-Computer-and-Tablets.webp"
//                   alt="Monitors"
//                   className="w-48 h-56 object-cover rounded shadow"
//                 />
//                 <img
//                   src="https://img-prd-pim.poorvika.com/pageimg/Printers-Computer-and-Tablets.webp"
//                   alt="Printers"
//                   className="w-48 h-56 object-cover rounded shadow"
//                 />
//               </div>
//              </div>

          
               
//     </>
//   );
// }
import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Personal_Care_Page() {
  const images = [
    "https://img-prd-pim.poorvika.com/pageimg/Dyson-personal-care-banner-2025-1.webp",
    "https://img-prd-pim.poorvika.com/pageimg/personal-care-main-banner-selfcare-2025-1.webp",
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
          className="w-full h-[250px] md:h-[400px] object-cover"
        />

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
        >
          <FaChevronLeft />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow"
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

      {/* Brand Section */}
      <div className="w-full py-10">
        <h1 className="text-center font-bold text-2xl text-gray-600">Brand</h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6 px-4">
          {[
            "https://img-prd-pim.poorvika.com/pageimg/Dyson-Personal-Health-Care.webp",
            "https://img-prd-pim.poorvika.com/pageimg/Mi-Personal-Health-Care.webp",
            "https://img-prd-pim.poorvika.com/pageimg/Wahl-Personal-Health-Care.webp",
            "https://img-prd-pim.poorvika.com/pageimg/Philips-Personal-Health-Care.webp",
            "https://img-prd-pim.poorvika.com/pageimg/Zebronics-Personal-Health-Care.webp",
          ].map((src, i) => (
            <img
              key={i}
              className="w-full aspect-square object-contain rounded-lg shadow"
              src={src}
              alt={`brand-${i}`}
            />
          ))}
        </div>
      </div>

      {/* Banner */}
      <div className="w-full px-4">
        <img
          className="w-full rounded-lg"
          src="https://img-prd-pim.poorvika.com/pageimg/Dyson-Hair-Care-Stip-Banner-Personal-Health-Care.webp"
          alt="banner"
        />
      </div>

      {/* Two Column Images */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
        <img
          className="w-full rounded-lg"
          src="https://img-prd-pim.poorvika.com/pageimg/Personal-Care-Banner-Personal-Health-Care.webp"
          alt="banner1"
        />
        <img
          className="w-full rounded-lg"
          src="https://img-prd-pim.poorvika.com/pageimg/Personal-Care-Banner-Personal-Health-Care.webp"
          alt="banner2"
        />
      </div>

      {/* Grooming Banner */}
      <div className="w-full px-4">
        <img
          className="w-full rounded-lg"
          src="https://img-prd-pim.poorvika.com/pageimg/Grooming-Redifined-Stip-Banner-Personal-Health-Care.webp"
          alt="grooming"
        />
      </div>

      {/* Trimmer Section */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4">
        {[
          "https://img-prd-pim.poorvika.com/pageimg/Cordless-Vaccum-Trimmer-Personal-Health-Care.webp",
          "https://img-prd-pim.poorvika.com/pageimg/7-in1-Multigroom-Trimmer-Personal-Health-Care.webp",
          "https://img-prd-pim.poorvika.com/pageimg/ZEB-HT-202-Trimmer-Personal-Health-Care.webp",
        ].map((src, i) => (
          <img
            key={i}
            className="w-full aspect-square object-contain rounded-lg shadow"
            src={src}
            alt={`trimmer-${i}`}
          />
        ))}
      </div>

      {/* Categories */}
      <div className="w-full py-10">
        <h1 className="text-center font-bold text-2xl text-gray-600">
          Categories
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mt-6 px-4">
          {[
            "https://img-prd-pim.poorvika.com/pageimg/Laptops-Computer-and-Tablets.webp",
            "https://img-prd-pim.poorvika.com/pageimg/All-in-PC-Computer-and-Tablets.webp",
            "https://img-prd-pim.poorvika.com/pageimg/Tablets-Computer-and-Tablets.webp",
            "https://img-prd-pim.poorvika.com/pageimg/Accessories-Computer-and-Tablets.webp",
            "https://img-prd-pim.poorvika.com/pageimg/Printers-Computer-and-Tablets.webp",
          ].map((src, i) => (
            <img
              key={i}
              className="w-full h-56 object-cover rounded-lg shadow"
              src={src}
              alt={`category-${i}`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
