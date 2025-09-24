// import React, { useState } from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react"; // सही import

// const Tv_Page = () => {
//   const images = [
    // "https://img-prd-pim.poorvika.com/pageimg/Sony-PlayStation-5-Slim-1900x600.webp",
    // "https://img-prd-pim.poorvika.com/pageimg/Apple-Airpods-Pro-3-pre-order-now-available-from-19-september-w1.webp",
    // "https://img-prd-pim.poorvika.com/pageimg/PJS-2K26-gaming-play-station-W1.webp",
    // "https://img-prd-pim.poorvika.com/pageimg/Feel-The-Sound-See-The-Difference-TV-Audio-W.webp",
    // "https://img-prd-pim.poorvika.com/pageimg/Sony-PlayStation-5-Slim-1900x600.webp",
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
//       <div>
//         {/* Slider Section */}
//         <div className="relative p-10 w-screen overflow-hidden">
//           <img
//             src={images[current]}
//             alt="slider"
//             className="w-screen h-[400px] object-cover"
//           />

//           {/* Left Arrow */}
//           <button
//             onClick={prevSlide}
//             className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
//           >
//             <ChevronLeft className="bg-amber-500 h-10 w-10 font-bold text-2xl" />
//           </button>

//           {/* Right Arrow */}
//           <button
//             onClick={nextSlide}
//             className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
//           >
//             <ChevronRight className="bg-amber-500 h-10 w-10 font-bold text-2xl" />
//           </button>

//           {/* Dots */}
//           <div className="flex justify-center mt-3 space-x-2">
//             {images.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrent(index)}
//                 className={`w-3 h-3 rounded-full ${
//                   current === index ? "bg-black" : "bg-gray-400"
//                 }`}
//               ></button>
//             ))}
//           </div>
//         </div>

//         {/* Categories */}
        // <div className="w-full overflow-x-auto py-4">
        //   <h1 className="text-center text-2xl font-bold mb-4">Categories</h1>
        //   <div className="flex space-x-4 w-max">
        //     <img
        //       src="https://img-prd-pim.poorvika.com/pageimg/Party-Speaker-TV-Audio.webp"
        //       alt="Party Speaker TV Audio"
        //       className="w-64 h-40 object-cover rounded"
        //     />
        //     <img
        //       src="https://img-prd-pim.poorvika.com/pageimg/Sound-bar-TV-Audio.webp"
        //       alt="Sound Bar TV Audio"
        //       className="w-64 h-40 object-cover rounded"
        //     />
        //     <img
        //       src="https://img-prd-pim.poorvika.com/pageimg/Smart-Speaker-TV-Audio.webp"
        //       alt="Smart Speaker TV Audio"
        //       className="w-64 h-40 object-cover rounded"
        //     />
        //     <img
        //       src="https://img-prd-pim.poorvika.com/pageimg/Surge-Protectors-TV-Audio.webp"
        //       alt="Surge Protectors TV Audio"
        //       className="w-64 h-40 object-cover rounded"
        //     />
        //     <img
        //       src="https://img-prd-pim.poorvika.com/pageimg/Streaming-Devices-TV-Audio.webp"
        //       alt="Streaming Devices TV Audio"
        //       className="w-64 h-40 object-cover rounded"
        //     />
        //     <img
        //       src="https://img-prd-pim.poorvika.com/pageimg/Bluetooth-Speaker-TV-Audio.webp"
        //       alt="Bluetooth Speaker TV Audio"
        //       className="w-64 h-40 object-cover rounded"
        //     />
        //   </div>
        // </div>

//         <br />

        // {/* New Launches */}
        // <div className="w-full h-full  p-10">
        //   <h1 className="text-center text-2xl font-bold py-2">New Launches</h1>
        //  <div className=" flex py-6 mt-5 gap-5">

        //   <img
        //     src="https://img-prd-pim.poorvika.com/pageimg/LG-55-QNED-TV-Audio.webp"
        //     alt="LG TV"
        //     className="w-69 h-77  rounded"
        //   />
        //    <img
        //     src="https://img-prd-pim.poorvika.com/pageimg/Samsung-QLED-TV-Audio.webp "
        //     alt="LG TV"
        //     className="w-69 h-77 rounded"
        //   />
        //    <img
        //     src="https://img-prd-pim.poorvika.com/pageimg/LG-70-LED-TV-Audio.webp "
        //     alt="LG TV"
        //     className="w-69 h-77 rounded"
        //   />
        //    <img
        //     src="https://img-prd-pim.poorvika.com/pageimg/Samsung-LED-TV-Audio.webp"
        //     alt="LG TV"
        //     className="w-69 h-77 rounded"
        //   /> 
          
        // </div>
        // </div>
        // {/* New Launches */}
        // <div className="w-full h-full  p-10">
        //   <h1 className="text-center text-2xl font-bold py-2">Trending Models</h1>
        //  <div className=" flex py-6 mt-5 gap-5">

        //   <img
        //     src="https://img-prd-pim.poorvika.com/pageimg/Sony-Bravia-TV-Audio.webp"
        //     alt="LG TV"
        //     className="w-69 h-77  rounded"
        //   />
        //    <img
        //     src="https://img-prd-pim.poorvika.com/pageimg/Samsung-LED-55-Inch-TV-Audio.webp "
        //     alt="LG TV"
        //     className="w-69 h-77 rounded"
        //   />
        //    <img
        //     src="https://img-prd-pim.poorvika.com/pageimg/LG-QNED-EVO-AI-TV-Audio.webp"
        //     alt="LG TV"
        //     className="w-69 h-77 rounded"
        //   />
        //    <img
        //     src="https://img-prd-pim.poorvika.com/pageimg/Samsung-Neo-QLED-TV-Audio.webp"
        //     alt="LG TV"
        //     className="w-69 h-77 rounded"
        //   /> 
          
        // </div>
        // </div>
//       </div>
//     </>
//   );
// };

// export default Tv_Page;
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import { ChevronLeft, ChevronRight } from "lucide-react"; 

const Tv_Page = () => { [

  {
    name: "Xiaomi HD Ready LED Smart TV",
    path: "./mobile_page",
       path: "./mobile_page",

    size: "32 inch",
    price: "₹11,999",
    discount: "52% OFF",
    save: "₹13,000",
    rating: 5,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/xiaomi-hd-ready-led-smart-tv-a-series-2024-32-inch-front-side-view.png",
  },
  {
    name: "Sony Bravia 8 II 4K Ultra HD Smart TV",
    size: "65 inch",
    price: "₹3,32,490",
       path: "./mobile_page",
    discount: "33% OFF",
    save: "₹1,67,410",
    rating: 4,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/Sony-bravia-8-ii-4k-ultra-hd-smart-android-oled-tv-xr80m2-65-inch-Front-View-Image.png",
  },
  {
    name: "LG HD Ready Smart LED TV",
    size: "32 inch",
    price: "₹15,990",
    discount: "25% OFF",
    save: "₹5,250",
    rating: 4,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/LG-hd-ready-smart-led-tv-lr573b-32-inch-Front-View-Image.png",
  },
  {
    name: "LG 4K Ultra HD Smart QNED",
    size: "65 inch",
    price: "₹1,18,988",
    discount: "30% OFF",
    save: "₹51,002",
    rating: 5,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/lg-4k-ultra-hd-smart-qned-evo-ai-tv-65qned8ga6a-65-inch-Front-01.png",
  },
  {
    name: "Samsung 4K Ultra HD LED Smart TV",
    size: "43 inch",
    price: "₹33,988",
    discount: "26% OFF",
    save: "₹11,912",
    rating: 4,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/samsung-4k-ultra-hd-led-smart-tv-u8100-43-inch-front-view.png",
  },

  {
    name: "LG 4K Ultra HD Smart LED TV ",
    size: "55 inch",
    price: "₹86,000",
    discount: "20% OFF",
    save: "₹20,000",
    rating: 5,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/lg-4k-ultra-hd-smart-led-tv-ut73-43-inch-front-view.png",
  },
  {
    name: "LG 4K Ultra HD Smart OLED evo TV, ",
    size: "50 inch",
    price: "₹139,990",
    discount: "18% OFF",
    save: "₹120,000",
    rating: 4,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/lg-4k-ultra-hd-smart-oled-evo-tv-c5-55-inch-Front-View.png",
  },
  {
    name: "OnePlus U Series TV",
    size: "55 inch",
    price: "₹45,990",
    discount: "22% OFF",
    save: "₹10,500",
    rating: 4,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/haier-hd-ready-smart-led-tv-le32a7n-32-inch-front-view.png",
  },
  {
    name: "LG HD Ready AI Smart TV",
    size: "50 inch",
    price: "₹38,990",
    discount: "28% OFF",
    save: "₹15,000",
    rating: 4,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/lg-lq57-ai-smart-hd-tv-webos-32lq570bpsa-32-inch-Front.png",
  },
  {
    name: "Samsung 4K Ultra HD Neo QLED ",
    size: "43 inch",
    price: "₹1,89,00",
    discount: "18% OFF",
    save: "₹44910,000",
    rating: 3,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/samsung-4k-ultra-hd-neo-qled-smart-tv-qn90f-65-inch-front-view.png",
  },
];


  // const images = [
  //     "https://img-prd-pim.poorvika.com/pageimg/Sony-PlayStation-5-Slim-1900x600.webp",
  //   "https://img-prd-pim.poorvika.com/pageimg/Apple-Airpods-Pro-3-pre-order-now-available-from-19-september-w1.webp",
  //   "https://img-prd-pim.poorvika.com/pageimg/PJS-2K26-gaming-play-station-W1.webp",
  //   "https://img-prd-pim.poorvika.com/pageimg/Feel-The-Sound-See-The-Difference-TV-Audio-W.webp",
  //   "https://img-prd-pim.poorvika.com/pageimg/Sony-PlayStation-5-Slim-1900x600.webp",
  // ];
        

  const [current, setCurrent] = useState(0);
  const scrollRef = useRef(null);
  const navigate = useNavigate();
  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <div>
      {/* Slider Section */}
      <div className="relative p-10 w-screen overflow-hidden">
        <img
          src={images[current]}
          alt="slider"
          className="w-screen h-[400px] object-cover"
        />

        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
        >
          <ChevronLeft className="bg-amber-500 h-10 w-10 font-bold" />
        </button>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
        >
          <ChevronRight className="bg-amber-500 h-10 w-10 font-bold" />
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
     {/* <div className="w-full overflow-x-auto py-4">
          <h1 className="text-center text-2xl font-bold mb-4">Categories</h1>
          <div className="flex space-x-4 w-max">
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Party-Speaker-TV-Audio.webp"
              alt="Party Speaker TV Audio"
              className="w-64 h-40 object-cover rounded"
            />
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Sound-bar-TV-Audio.webp"
              alt="Sound Bar TV Audio"
              className="w-64 h-40 object-cover rounded"
            />
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Smart-Speaker-TV-Audio.webp"
              alt="Smart Speaker TV Audio"
              className="w-64 h-40 object-cover rounded"
            />
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Surge-Protectors-TV-Audio.webp"
              alt="Surge Protectors TV Audio"
              className="w-64 h-40 object-cover rounded"
            />
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Streaming-Devices-TV-Audio.webp"
              alt="Streaming Devices TV Audio"
              className="w-64 h-40 object-cover rounded"
            />
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Bluetooth-Speaker-TV-Audio.webp"
              alt="Bluetooth Speaker TV Audio"
              className="w-64 h-40 object-cover rounded"
            />
          </div>
        </div> */}


      {/* New Launches */}
    
        {/* New Launches */}
        <div className="w-full h-full  p-10">
          <h1 className="text-center text-2xl font-bold py-2">New Launches</h1>
         <div className=" flex py-6 mt-5 gap-5">

          <img
            src="https://img-prd-pim.poorvika.com/pageimg/LG-55-QNED-TV-Audio.webp"
            alt="LG TV"
            className="w-69 h-77  rounded"
          />
           <img
            src="https://img-prd-pim.poorvika.com/pageimg/Samsung-QLED-TV-Audio.webp "
            alt="LG TV"
            className="w-69 h-77 rounded"
          />
           <img
            src="https://img-prd-pim.poorvika.com/pageimg/LG-70-LED-TV-Audio.webp "
            alt="LG TV"
            className="w-69 h-77 rounded"
          />
           <img
            src="https://img-prd-pim.poorvika.com/pageimg/Samsung-LED-TV-Audio.webp"
            alt="LG TV"
            className="w-69 h-77 rounded"
          /> 
          
        </div>
        </div>
        {/* New Launches */}
        {/* <div className="w-full h-full  p-10">
          <h1 className="text-center text-2xl font-bold py-2">Trending Models</h1>
         <div className=" flex py-6 mt-5 gap-5">

          <img
            src="https://img-prd-pim.poorvika.com/pageimg/Sony-Bravia-TV-Audio.webp"
            alt="LG TV"
            className="w-69 h-77  rounded"
          />
           <img
            src="https://img-prd-pim.poorvika.com/pageimg/Samsung-LED-55-Inch-TV-Audio.webp "
            alt="LG TV"
            className="w-69 h-77 rounded"
          />
           <img
            src="https://img-prd-pim.poorvika.com/pageimg/LG-QNED-EVO-AI-TV-Audio.webp"
            alt="LG TV"
            className="w-69 h-77 rounded"
          />
           <img
            src="https://img-prd-pim.poorvika.com/pageimg/Samsung-Neo-QLED-TV-Audio.webp"
            alt="LG TV"
            className="w-69 h-77 rounded"
          /> 
          
        </div>
        </div> */}

      {/* Television Section */}
      <div className="w-full bg-gray-50 p-6 rounded-lg shadow flex flex-col">
        {/* Header Row */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Television</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-blue-600 cursor-pointer hover:underline">
              See All
            </span>
            <button
              onClick={() => scroll("left")}
              className="bg-gray-200 p-2 rounded-full hover:bg-gray-300"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="bg-gray-200 p-2 rounded-full hover:bg-gray-300"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Product Cards */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto space-x-6 scrollbar-hide"
        >
          {products.map((p, i) => (
            <div
              key={i}
              className="min-w-[220px] bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-3"
                 onClick={() => p.path && navigate(p.path)}
            >
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-40 object-contain mb-2"
              />
              <h3 className="text-sm font-semibold truncate">{p.name}</h3>
              <p className="text-xs text-gray-500">({p.size})</p>
              <p className="text-lg font-bold text-red-600 mt-1">{p.price}</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs bg-green-600 text-white px-2 py-0.5 rounded">
                  {p.discount}
                </span>
                <span className="text-xs text-gray-500">Save {p.save}</span>
              </div>
              <p className="text-green-600 text-sm mt-1">⭐ {p.rating}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tv_Page;
