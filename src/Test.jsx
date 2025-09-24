// import React, { useRef } from "react";
// import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

// const products = [
//   {
//     brand: "Bosch",
//     name: "Bosch Series 6 15 Place Settings",
//     price: "₹68,990",
//     discount: "15% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/48246-1.png",
//   },
//   {
//     brand: "LG",
//     name: "LG 32 L Convection Microwave, M…",
//     price: "₹29,490",
//     discount: "28% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/lg-32-l-convection-microwave-mjen326sfw-dbkqiln-black-front-view.png",
//   },
//   {
//     brand: "Prestige",
//     name: "Prestige PIC 6.1 V3 2200W Induct…",
//     price: "₹4,000",
//     discount: "30% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/Prestige-PIC-6-1-V3-2200W-Induction-Cooktop-01.png",
//   },
//   {
//     brand: "Ultra",
//     name: "Ultra Bigg Plus Celebration Pack T…",
//     price: "₹12,490",
//     discount: "4% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/ultra-bigg-plus-celebration-pack-table-top-wet-grinder-2-5-l-fortune-white-Front-view.png",
//   },
//   {
//     brand: "Premier",
//     name: "Premier Glow 3 Burner Gas Stove …",
//     price: "₹4,590",
//     discount: "53% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/premier-glow-3-burner-gas-stove-black-front-view.png",
//   },
//   {
//     brand: "Wonderchef",
//     name: "Wonderchef Nutri Pot Electric Ri…",
//     price: "₹6,799",
//     discount: "15% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/wonderchef-nutri-pot-electric-rice-cooker-3-l-black-front-view.png",
//   },
//   {
//     brand: "Wonderchef",
//     name: "Wonderchef Regalia Pizza Maker",
//     price: "₹3,999",
//     discount: "20% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/wonderchef-regalia-pizza-maker-red-Front-view.png",
//   },
//   {
//     brand: "Wonderchef",
//     name: "Wonderchef 48 L Oven Toaster Gr…",
//     price: "₹12,999",
//     discount: "25% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/wonderchef-48-l-oven-toaster-grill-63154954-black-Front-view.png",
//   },
//   {
//     brand: "Premier",
//     name: "Premier Non Stick Supreme Dum Bi…",
//     price: "₹2,590",
//     discount: "12% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/Premier-Non-Stick-Supreme-Dum-Biriyani-Pot.png",
//   },
//   {
//     brand: "Wonderchef",
//     name: "Wonderchef Neo Automatic Soup M…",
//     price: "₹5,999",
//     discount: "18% OFF",
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/Wonderchef-neo-automatic-soup-maker-red-black-Front-View.png",
//   },
// ];

// export default function Test() {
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
//         <h2 className="text-lg text-black font-bold">Kitchen Appliances</h2>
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
    brand: "Bosch",
        path: "./mobile_page",

    name: "Bosch Series 6 15 Place Settings",
    price: "₹68,990",
    discount: "15% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/48246-1.png",
  },
  {
    brand: "LG",
    name: "LG 32 L Convection Microwave, M…",
    price: "₹29,490",
            path: "./mobile_page",

    discount: "28% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/lg-32-l-convection-microwave-mjen326sfw-dbkqiln-black-front-view.png",
  },
  {
    brand: "Prestige",
    name: "Prestige PIC 6.1 V3 2200W Induct…",
    price: "₹4,000",
            path: "./mobile_page",

    discount: "30% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/Prestige-PIC-6-1-V3-2200W-Induction-Cooktop-01.png",
  },
  {
    brand: "Ultra",
    name: "Ultra Bigg Plus Celebration Pack T…",
    price: "₹12,490",
    discount: "4% OFF",
            path: "./mobile_page",

    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/ultra-bigg-plus-celebration-pack-table-top-wet-grinder-2-5-l-fortune-white-Front-view.png",
  },
  {
    brand: "Premier",
    name: "Premier Glow 3 Burner Gas Stove …",
    price: "₹4,590",
            path: "./mobile_page",

    discount: "53% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/premier-glow-3-burner-gas-stove-black-front-view.png",
  },
  {
    brand: "Wonderchef",
    name: "Wonderchef Nutri Pot Electric Ri…",
    price: "₹6,799",
    discount: "15% OFF",
            path: "./mobile_page",

    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/wonderchef-nutri-pot-electric-rice-cooker-3-l-black-front-view.png",
  },
  {
    brand: "Wonderchef",
    name: "Wonderchef Regalia Pizza Maker",
    price: "₹3,999",
    discount: "20% OFF",
            path: "./mobile_page",

    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/wonderchef-regalia-pizza-maker-red-Front-view.png",
  },
  {
    brand: "Wonderchef",
    name: "Wonderchef 48 L Oven Toaster Gr…",
    price: "₹12,999",
    discount: "25% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/wonderchef-48-l-oven-toaster-grill-63154954-black-Front-view.png",
  },
  {
    brand: "Premier",
    name: "Premier Non Stick Supreme Dum Bi…",
    price: "₹2,590",
    discount: "12% OFF",
            path: "./mobile_page",

    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/Premier-Non-Stick-Supreme-Dum-Biriyani-Pot.png",
  },
  {
    brand: "Wonderchef",
    name: "Wonderchef Neo Automatic Soup M…",
    price: "₹5,999",
    discount: "18% OFF",
            path: "./mobile_page",

    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/Wonderchef-neo-automatic-soup-maker-red-black-Front-View.png",
  },
];

export default function Test() {
  const scrollRef = useRef(null);
      const navigate = useNavigate();


  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -300 : 300, // smaller for mobile
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full bg-gray-50 p-4 md:p-6 rounded-lg shadow">
      {/* Header Row */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-base md:text-lg text-black font-bold">
          Kitchen Appliances
        </h2>
        <div className="flex items-center gap-2 md:gap-4">
           <button
             onClick={() => navigate("/laptop_all")}

             className="text-blue-600 text-xs sm:text-sm md:text-base font-semibold hover:underline">
            See All
          </button>
          <button
            onClick={() => scroll("left")}
            className="bg-gray-200 p-2 rounded-full hover:bg-gray-300"
          >
            <FaChevronLeft className="text-sm md:text-base" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="bg-gray-200 p-2 rounded-full hover:bg-gray-300"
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
            className="min-w-[160px] sm:min-w-[200px] md:min-w-[220px] bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-3 flex-shrink-0"
                onClick={() => p.path && navigate(p.path)}
          >
            <img
              src={p.img}
              alt={p.name}
              className="w-full h-32 sm:h-36 md:h-40 object-contain mb-2"
            />
            {/* Brand above name */}
            <p className="text-xs text-gray-500">{p.brand}</p>
            <h3 className="text-sm font-semibold truncate">{p.name}</h3>

            {/* Price + Discount in one row */}
            <div className="flex items-center justify-between mt-2">
              <p className="text-base md:text-lg font-bold text-green-600">
                {p.price}
              </p>
              <span className="text-[10px] md:text-xs bg-orange-500 text-white px-2 py-0.5 rounded">
                {p.discount}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
