
// import React, { useRef } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";

// const products = [
  
//   {
//     id: 1,
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-10-0kg-fully-automatic-top-load-washing-machine-wa80f10s2ctl-deep-charcoal-Front-View.png",
//     badge: "Save ₹7,000",
//     badgeColor: "bg-sky-500",
//     title: "Samsung 10.0Kg Fully Automatic T...",
//     desc: "( Deep Charcoal )",
//     price: "₹ 27,990",
//   },
//   {
//     id: 2,
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/venus-splash-pro-smart-storage-water-heater-15-l-graphite-silver-Front-View.png",
//     badge: "Save ₹3,765",
//     badgeColor: "bg-blue-500",
//     title: "Venus Splash Pro Smart Storage W...",
//     desc: "( 15 L, Graphite Silver )",
//     price: "₹ 11,990",
//   },
//   {
//     id: 3,
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-256-L-Frost-Free-Double-Door-2-Star-Refrigerator-RT30C3732S8HL-Elegant-Inox-1.png",
//     badge: "Save ₹10,792",
//     badgeColor: "bg-purple-500",
//     title: "Samsung 256 L Frost Free Double ...",
//     desc: "( Elegant Inox )",
//     price: "₹ 31,198",
//   },
//   {
//     id: 4,
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/lg-14-place-settings-with-truesteam-dishwasher-silver-dfb532fp-front-closed.png",
//     badge: "Save ₹19,009",
//     badgeColor: "bg-pink-500",
//     title: "LG 14 Place Settings With TrueStea...",
//     desc: "( Silver )",
//     price: "₹ 52,990",
//   },
//   {
//     id: 5,
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/LG-1-5-ton-3-star-ai-convertible-6-in-1-wi-fi-dual-inverter-split-ac-usnq19kwxe-anlg-1-5-ton-3-star-Front-Open-View.png",
//     badge: "Save ₹41,000",
//     badgeColor: "bg-rose-500",
//     title: "LG 1.5 Ton 3 Star AI Convertible 6-...",
//     desc: "( 1.5Ton, 3 Star )",
//     price: "₹ 43,990",
//   },
//   {
//     id: 6,
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/kuhl-inspira-p2-bldc-motor-with-remote-400-mm-pedestal-fan-white-Front-view.png",
//     badge: "Save ₹500",
//     badgeColor: "bg-green-500",
//     title: "Kuhl Inspira Stand Fan...",
//     desc: "( White )",
//     price: "₹ 4,999",
//   },
//   { 
//     id: 7, 
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/samsung-7-0kg-fully-automatic-top-load-washing-machine-wa70bg4441bytl-lavender-gray-front-view.png", 
//     badge: "Save ₹2,000", 
//     badgeColor: "bg-sky-500",
//     title: "Samsung 7.0Kg Top Load Washing Machine",
//     desc: "( Lavender Gray )",
//     price: "₹ 9,999" 
//   },
//   { 
//     id: 8, 
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/blue-star-215-l-single-door-4-star-standard-deep-freezer-cf4-230neyw-whiteFront-view.png",
//     badge: "Save ₹1,000",
//     badgeColor: "bg-blue-500",
//     title: "Blue Star 215L Single Door Deep Freezer",
//     desc: "( White )",
//     price: "₹ 5,499" 
//   },
//   { 
//     id: 9, 
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/lg-8-0kg-fully-automatic-top-load-washing-machine-t80vbmb1z-middle-black-front-view.png", 
//     badge: "Save ₹3,000",
//     badgeColor: "bg-purple-500", 
//     title: "LG 8.0Kg Top Load Washing Machine", 
//     desc: "( Middle Black )",
//     price: "₹ 12,990" 
//   },
//   { 
//     id: 10, 
//     img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/lg-1-5-ton-3-star-ai-convertible-6-in-1-dual-inverter-split-ac-us-q18lnxe-amlg-front-view.png",
//     badge: "Save ₹4,500",
//     badgeColor: "bg-pink-500",
//     title: "LG 1.5 Ton 3 Star Split AC",
//     desc: "( Grey )",
//     price: "₹ 15,499" 
//   }
// ];


// export default function ProductSlider() {
//   const scrollRef = useRef(null);

//   const scroll = (dir) => {
//     scrollRef.current.scrollBy({
//       left: dir === "left" ? -300 : 300,
//       behavior: "smooth",
//     });
//   };

//   return (
//     <div className="bg-gray-200 rounded-xl shadow-md p-5">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-5">
//         <h2 className="text-lg md:text-xl font-bold text-gray-900">
//           Home Appliances
//         </h2>
//         <div className="flex items-center space-x-3">
//           <button className="text-blue-600 text-sm md:text-base font-semibold hover:underline">
//             See All
//           </button>
//           <button
//             onClick={() => scroll("left")}
//             className="p-2 rounded-full border hover:bg-gray-100 shadow-sm"
//           >
//             <ChevronLeft size={20} />
//           </button>
//           <button
//             onClick={() => scroll("right")}
//             className="p-2 rounded-full border hover:bg-gray-100 shadow-sm"
//           >
//             <ChevronRight size={20} />
//           </button>
//         </div>
//       </div>

//       {/* Cards */}
//       <div
//         ref={scrollRef}
//         className="flex space-x-4 md:space-x-6 overflow-x-auto scrollbar-hide scroll-smooth"
//       >
//         {products.map((item) => (
//           <div
//             key={item.id}
//             className="min-w-[140px] sm:min-w-[160px] md:min-w-[180px] lg:min-w-[200px] 
//                        max-w-[200px] bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200"
//           >
//             {/* Image + Badge */}
//             <div className="relative flex justify-center p-3">
//               <img
//                 src={item.img}
//                 alt={item.title}
//                 className="h-24 sm:h-28 md:h-32 lg:h-36 object-contain"
//               />
//               <span
//                 className={`absolute top-2 left-2 ${item.badgeColor} text-white text-[10px] sm:text-xs font-semibold px-2 sm:px-3 py-1 rounded-full shadow`}
//               >
//                 {item.badge}
//               </span>
//             </div>

//             {/* Text */}
//             <div className="px-3 pb-3">
//               <h3 className="text-xs sm:text-sm font-medium leading-tight line-clamp-2">
//                 {item.title}
//               </h3>
//               <p className="text-[10px] sm:text-xs text-gray-500 mt-1">
//                 {item.desc}
//               </p>
//               <p className="text-orange-600 font-bold mt-2 text-sm sm:text-base">
//                 {item.price}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";


const products = [
  
  {
    id: 1,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-10-0kg-fully-automatic-top-load-washing-machine-wa80f10s2ctl-deep-charcoal-Front-View.png",
    badge: "Save ₹7,000",
    badgeColor: "bg-sky-500",
    title: "Samsung 10.0Kg Fully Automatic T...",
    desc: "( Deep Charcoal )",
      path: "./mobile_page",
    price: "₹ 27,990",
  },
  {
    id: 2,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/venus-splash-pro-smart-storage-water-heater-15-l-graphite-silver-Front-View.png",
    badge: "Save ₹3,765",
    badgeColor: "bg-blue-500",
    title: "Venus Splash Pro Smart Storage W...",
    desc: "( 15 L, Graphite Silver )",
      path: "./mobile_page",
    price: "₹ 11,990",
  },
  {
    id: 3,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-256-L-Frost-Free-Double-Door-2-Star-Refrigerator-RT30C3732S8HL-Elegant-Inox-1.png",
    badge: "Save ₹10,792",
    badgeColor: "bg-purple-500",
       path: "./mobile_page",
    title: "Samsung 256 L Frost Free Double ...",
    desc: "( Elegant Inox )",
    price: "₹ 31,198",
  },
  {
    id: 4,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/lg-14-place-settings-with-truesteam-dishwasher-silver-dfb532fp-front-closed.png",
    badge: "Save ₹19,009",
    badgeColor: "bg-pink-500",
       path: "./mobile_page",
    title: "LG 14 Place Settings With TrueStea...",
    desc: "( Silver )",
    price: "₹ 52,990",
  },
  {
    id: 5,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/LG-1-5-ton-3-star-ai-convertible-6-in-1-wi-fi-dual-inverter-split-ac-usnq19kwxe-anlg-1-5-ton-3-star-Front-Open-View.png",
    badge: "Save ₹41,000",
    badgeColor: "bg-rose-500",
       path: "./mobile_page",
    title: "LG 1.5 Ton 3 Star AI Convertible 6-...",
    desc: "( 1.5Ton, 3 Star )",
    price: "₹ 43,990",
  },
  {
    id: 6,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/kuhl-inspira-p2-bldc-motor-with-remote-400-mm-pedestal-fan-white-Front-view.png",
    badge: "Save ₹500",
       path: "./mobile_page",
    badgeColor: "bg-green-500",
    title: "Kuhl Inspira Stand Fan...",
    desc: "( White )",
    price: "₹ 4,999",
  },
  { 
    id: 7, 
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/samsung-7-0kg-fully-automatic-top-load-washing-machine-wa70bg4441bytl-lavender-gray-front-view.png", 
    badge: "Save ₹2,000", 
    badgeColor: "bg-sky-500",
       path: "./mobile_page",
    title: "Samsung 7.0Kg Top Load Washing Machine",
    desc: "( Lavender Gray )",
    price: "₹ 9,999" 
  },
  { 
    id: 8, 
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/blue-star-215-l-single-door-4-star-standard-deep-freezer-cf4-230neyw-whiteFront-view.png",
    badge: "Save ₹1,000",
    badgeColor: "bg-blue-500",
       path: "./mobile_page",
    title: "Blue Star 215L Single Door Deep Freezer",
    desc: "( White )",
    price: "₹ 5,499" 
  },
  { 
    id: 9, 
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/lg-8-0kg-fully-automatic-top-load-washing-machine-t80vbmb1z-middle-black-front-view.png", 
    badge: "Save ₹3,000",
    badgeColor: "bg-purple-500", 
       path: "./mobile_page",
    title: "LG 8.0Kg Top Load Washing Machine", 
    desc: "( Middle Black )",
    price: "₹ 12,990" 
  },
  { 
    id: 10, 
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/lg-1-5-ton-3-star-ai-convertible-6-in-1-dual-inverter-split-ac-us-q18lnxe-amlg-front-view.png",
    badge: "Save ₹4,500",
    badgeColor: "bg-pink-500",
       path: "./mobile_page",
    title: "LG 1.5 Ton 3 Star Split AC",
    desc: "( Grey )",
    price: "₹ 15,499" 
  }
];

export default function ProductSlider() {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const scroll = (dir) => {
    scrollRef.current.scrollBy({
      left: dir === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  return (
    <div className="bg-gray-200 rounded-xl shadow-md p-4 sm:p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4 sm:mb-6">
        <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-900">
          Home Appliances
        </h2>
        <div className="flex items-center space-x-2 sm:space-x-3">
        <button
             onClick={() => navigate("/laptop_all")}

             className="text-blue-600 text-xs sm:text-sm md:text-base font-semibold hover:underline">
            See All
          </button>
          <button
            onClick={() => scroll("left")}
            className="p-1 sm:p-2 rounded-full border hover:bg-gray-100 shadow-sm"
          >
            <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-1 sm:p-2 rounded-full border hover:bg-gray-100 shadow-sm"
          >
            <ChevronRight size={18} className="sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* Cards */}
      <div
        ref={scrollRef}
        className="flex space-x-3 sm:space-x-4 md:space-x-6 overflow-x-auto scrollbar-hide scroll-smooth"
      >
        {products.map((item) => (
          <div
            key={item.id}
            className="min-w-[120px] sm:min-w-[150px] md:min-w-[180px] lg:min-w-[200px] 
                       max-w-[200px] bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200"
                      onClick={() => item.path && navigate(item.path)}

          >
            {/* Image + Badge */}
            <div className="relative flex justify-center p-2 sm:p-3">
              <img
                src={item.img}
                alt={item.title}
                className="h-20 sm:h-24 md:h-28 lg:h-32 object-contain"
              />
              <span
                className={`absolute top-2 left-2 ${item.badgeColor} text-white text-[9px] sm:text-[10px] md:text-xs font-semibold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full shadow`}
              >
                {item.badge}
              </span>
            </div>

            {/* Text */}
            <div className="px-2 sm:px-3 pb-2 sm:pb-3">
              <h3 className="text-[10px] sm:text-xs md:text-sm font-medium leading-tight line-clamp-2">
                {item.title}
              </h3>
              <p className="text-[9px] sm:text-[10px] md:text-xs text-gray-500 mt-0.5 sm:mt-1">
                {item.desc}
              </p>
              <p className="text-orange-600 font-bold mt-1 sm:mt-2 text-xs sm:text-sm md:text-base">
                {item.price}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
