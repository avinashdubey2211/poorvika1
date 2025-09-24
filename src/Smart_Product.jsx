// // import React from 'react'

// // const Smart_Product = () => {
// //   return (
// //     <div>Smart_Product</div>
// //   )
// // }

// // export default Smart_Product
// import React, { useRef } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// const products = [
//   {
//     brand: "Urban",
//     name: "Urban Wave Smartwatch ( Jet Black )",
//     price: "₹17,99",
//     discount: "70% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/urban-wave-smartwatch-jet-black-left-side-view.png",
//   },
//   {
//     brand: "Pebble",
//     name: "Pebble Helea 12W Smart Bulb ( White )",
//     price: "₹799",
//     discount: "68% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/pebble-helea-12w-smart-bulb-white-Front-view.png",
//   },
//   {
//     brand: "Fire Boltt ",
//     name: "Fire Boltt Commando Smartwatch ( Gold Black )",
//     price: "₹2,999",
//     discount: "82% OFF",
//     img: " https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/fire-boltt-commando-smartwatch-Black-Gold-Left-View.png ",
//   },
//   {
//     brand: "Ultra",
//     name: "Ultra Bigg Plus Celebration Pack T…",
//     price: "₹12,490",
//     discount: "4% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/Conekt-rhythm-pro-smart-audio-sunglasses-black-Front-View.png",
//   },
//   {
//     brand: "Premier",
//     name: "Premier Glow 3 Burner Gas Stove …",
//     price: "₹4,590",
//     discount: "53% OFF",
//     img: " https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/CP-PLUS-CP-E38A-Security-Camera-White-front-view.png ",
//   },
//   {
//     brand: "Conekt Rhthm",
//     name: "Conekt Rhythm Pro Smart Audio Sunglasses ( Black )",
//     price: "₹1,999",
//     discount: "% 71OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/noise-fit-curve-2-smartwatch-jet-black-Front-View.png",
//   },
//   {
//     brand: "Redmi",
//     name: "Redmi Watch 5 Active ( Midnight Black )",
//     price: "₹25,99",
//     discount: "48% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/Redmi-watch-5-active-midnight-black-Front-Left-View.png",
//   },
//   {
//     brand: "Fire-Bottle",
//     name: "Fire Boltt Commando Smartwatch ( Camo Green )",
//     price: "₹2,999",
//     discount: "82% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/fire-boltt-commando-smartwatch-Camo-Green-Left-View.png",
//   },
//   {
//     brand: "Noise",
//     name: "Noise ColorFit Victor 2 Smartwatch ( Jet Black )",
//     price: "₹2,499",
//     discount: "69% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/Noise-colorfit-victor-2-smartwatch-jet-black-Front-Left-View.png",
//   },
//   {
//     brand: "Hapipola ",
//     name: "Hapipola Dynamo Smartwatch ( Black )",
//     price: "₹1,699",
//     discount: "72% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/hapipola-dynamo-smartwatch-black-Front-view.png ",
//   },
// ];

// export default function  Smart_Product() {
//   const scrollRef = useRef(null);

//   const scroll = (dir) => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({
//         left: dir === "left" ? -400 : 400,
//         behavior: "smooth",
//       });
//     }
//   };

//   return (
//     <div className="w-full bg-gray-50 p-6 rounded-lg shadow">
//       {/* Header Row */}
//       <div className="flex justify-between items-center mb-4">
//         <h2 className="text-lg text-black font-bold">Smart Technology</h2>
//         <div className="flex items-center gap-4">
//           <span className="text-sm text-blue-600 cursor-pointer hover:underline">
//             See All
//           </span>
//           <button
//             onClick={() => scroll("left")}
//             className="bg-gray-200 p-2 rounded-full hover:bg-gray-300"
//           >
//             <FaChevronLeft />
//           </button>
//           <button
//             onClick={() => scroll("right")}
//             className="bg-gray-200 p-2 rounded-full hover:bg-gray-300"
//           >
//             <FaChevronRight />
//           </button>
//         </div>
//       </div>

//       {/* Product Cards */}
//       <div
//         ref={scrollRef}
//         className="flex overflow-x-auto space-x-6 scrollbar-hide"
//       >
//         {products.map((p, i) => (
//           <div
//             key={i}
//             className="min-w-[220px] bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-3 flex-shrink-0"
//           >
//             <img
//               src={p.img}
//               alt={p.name}
//               className="w-full h-40 object-contain mb-2"
//             />
//             {/* Brand above name */}
//             <p className="text-xs text-gray-500">{p.brand}</p>
//             <h3 className="text-sm font-semibold truncate">{p.name}</h3>

//             {/* Price + Discount in one row */}
//             <div className="flex items-center justify-between mt-2">
//               <p className="text-lg font-bold text-green-600">{p.price}</p>
//               <span className="text-xs bg-orange-500 text-white px-2 py-0.5 rounded">
//                 {p.discount}
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const products = [
  {
    brand: "Urban",
    name: "Urban Wave Smartwatch ( Jet Black )",
    price: "₹1,799",
      path: "./mobile_page",
    discount: "70% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/urban-wave-smartwatch-jet-black-left-side-view.png",
  },
  {
    brand: "Pebble",
    name: "Pebble Helea 12W Smart Bulb ( White )",
    price: "₹799",
    discount: "68% OFF",
      path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/pebble-helea-12w-smart-bulb-white-Front-view.png",
  },
  {
    brand: "Fire Boltt",
    name: "Fire Boltt Commando Smartwatch ( Gold Black )",
    price: "₹2,999",
    discount: "82% OFF",
      path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/fire-boltt-commando-smartwatch-Black-Gold-Left-View.png",
  },
  {
    brand: "Conekt Rhthm",
    name: "Conekt Rhythm Pro Smart Audio Sunglasses ( Black )",
    price: "₹1,999",
    discount: "71% OFF",
      path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/noise-fit-curve-2-smartwatch-jet-black-Front-View.png",
  },
  {
    brand: "Redmi",
    name: "Redmi Watch 5 Active ( Midnight Black )",
    price: "₹2,599",
    discount: "48% OFF",
      path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/Redmi-watch-5-active-midnight-black-Front-Left-View.png",
  },
  {
    brand: "Noise",
    name: "Noise ColorFit Victor 2 Smartwatch ( Jet Black )",
    price: "₹2,499",
      path: "./mobile_page",
    discount: "69% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/Noise-colorfit-victor-2-smartwatch-jet-black-Front-Left-View.png",
  },
  {
    brand: "Hapipola",
    name: "Hapipola Dynamo Smartwatch ( Black )",
    price: "₹1,699",
    discount: "72% OFF",
      path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/hapipola-dynamo-smartwatch-black-Front-view.png",
  },
];

export default function Smart_Product() {
  const scrollRef = useRef(null);
    const navigate = useNavigate();
  

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full bg-gray-50 p-4 md:p-6 rounded-lg shadow">
      {/* Header Row */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base md:text-lg lg:text-xl text-black font-bold">
          Smart Technology
        </h2>
        <div className="flex items-center gap-2 md:gap-4">
          <button
             onClick={() => navigate("/laptop_all")}

             className="text-blue-600 text-xs sm:text-sm md:text-base font-semibold hover:underline">
            See All
          </button>
          <button
            onClick={() => scroll("left")}
            className="bg-gray-200 p-1.5 md:p-2 rounded-full hover:bg-gray-300"
          >
            <FaChevronLeft className="text-sm md:text-base" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="bg-gray-200 p-1.5 md:p-2 rounded-full hover:bg-gray-300"
          >
            <FaChevronRight className="text-sm md:text-base" />
          </button>
        </div>
      </div>

      {/* Product Cards */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto space-x-4 md:space-x-6 scrollbar-hide"
      >
        {products.map((p, i) => (
          <div
            key={i}
            className="min-w-[160px] md:min-w-[200px] lg:min-w-[220px] bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-2 md:p-3 flex-shrink-0"
              onClick={() => p.path && navigate(p.path)}

          >
            <img
              src={p.img}
              alt={p.name}
              className="w-full h-32 md:h-40 lg:h-48 object-contain mb-2"
            />
            {/* Brand above name */}
            <p className="text-[10px] md:text-xs text-gray-500">{p.brand}</p>
            <h3 className="text-xs md:text-sm font-semibold truncate">
              {p.name}
            </h3>

            {/* Price + Discount in one row */}
            <div className="flex items-center justify-between mt-2">
              <p className="text-sm md:text-base font-bold text-green-600">
                {p.price}
              </p>
              <span className="text-[10px] md:text-xs bg-orange-500 text-white px-1.5 md:px-2 py-0.5 rounded">
                {p.discount}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
