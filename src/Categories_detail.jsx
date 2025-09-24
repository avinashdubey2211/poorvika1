import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const categories = [
  { name: "Mobile", img: "https://img-prd-pim.poorvika.com/pageimg/mobile-web-view.webp" },
  { name: "Chargers", img: "https://img-prd-pim.poorvika.com/pageimg/chargers-web-view.webp" },
  { name: "Storage", img: "https://img-prd-pim.poorvika.com/pageimg/storage-web-view.webp" },
  { name: "Adapters", img: "https://img-prd-pim.poorvika.com/pageimg/adapters-web-view.webp" },
  { name: "Tempered Glass", img: "https://img-prd-pim.poorvika.com/pageimg/tempered-glass-web-view.webp" },
  { name: "Power Bank", img: "https://img-prd-pim.poorvika.com/pageimg/power-bank-web-view.webp" },
  { name: "Case & Covers", img: "https://img-prd-pim.poorvika.com/pageimg/Case-and-covers-web-view.webp" },
  { name: "Cable & Cannector", img: "https://img-prd-pim.poorvika.com/pageimg/cables-and-connecters-web-view.webp" },
];

const products = [
  { name: "Samsung Galaxy Z Fold7 5G", color: "Blue Shadow, 12GB-512GB", price: "₹ 1,86,999", img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-fold-7-5g-blue-shadow-512gb-12gb-ram-Front-Back-Fold-View.png" },
  { name: "Samsung Galaxy Z Flip7 5G", color: "Coral Red, 12GB-512GB", price: "₹ 1,21,999", img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-5g-coral-red-12gb-512gb-Full-View.png" },
  { name: "Vivo Y400 5G", color: "Olive Green, 8GB-256GB", price: "₹ 23,999", img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-y400-5g-olive-green-8gb-256gb-Front-Back-View.png" },
  { name: "Realme 15 Pro 5G", color: "Flowing Silver, 12GB-256GB", price: "₹ 35,999", img: "https://img-prd-pim.poorvika.com/product/Realme-15-pro-5g-flowing-silver-12gb-256gb-Front-Back-View.webp" },
  { name: "Realme 15 5G", color: "Flowing Silver, 12GB-256GB", price: "₹ 29,999", img: "https://img-prd-pim.poorvika.com/product/Realme-15-5g-flowing-silver-12gb-256gb-Front-Back-View.webp" },
  { name: "Samsung Galaxy S24", color: "White, 8GB-256GB", price: "₹ 95,999", img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Samsung-galaxy-z-flip7-fe-5g-white-8gb-256gb-Full-View-Image.png" },
  { name: "iQOO Neo 7 Pro", color: "Alpha Orange, 12GB-256GB", price: "₹ 39,999", img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-v60-5g-auspicious-gold-16gb-512gb-Front-Back-View.png" },
  { name: "OnePlus 12 5G", color: "Emerald Green, 16GB-512GB", price: "₹ 64,999", img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Tecno-pova-7-5g-geek-black-8gb-256gb-Front-Back-View.png" },
  { name: "Xiaomi 14 Pro", color: "Black, 12GB-512GB", price: "₹ 54,999", img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Vivo-x200-fe-5g-amber-yellow-12gb-256gb-Front-Back-View.png" },
  { name: "Oppo Reno 11 Pro", color: "Pearl White, 8GB-256GB", price: "₹ 34,999", img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=131,height=131,quality=75/product/Redmi-note-14-pro-plus-5g-spectre-blue-512gb-12gb-ram-Front-Back-View.png" },
];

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

export default function Categories_detail() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      {/* Categories */}
      <div className="w-full py-6 relative">
        <h2 className="text-center font-bold mb-4">Trending Categories</h2>

        <button
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-200 p-2 rounded-full z-10"
          onClick={() => scroll("left")}
        >
          <ChevronLeft size={20} />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scroll-smooth px-8"
        >
          {categories.map((cat, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-32 h-32 flex flex-col items-center justify-center p-2"
            >
              <img
                src={cat.img}
                alt={cat.name}
                className="w-32 h-32 object-contain mb-1"
              />
              <span className="text-center text-sm font-medium truncate">{cat.name}</span>
            </div>
          ))}
        </div>

        <button
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-200 p-2 rounded-full z-10"
          onClick={() => scroll("right")}
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Products */}
      <div className="w-full bg-gray-50 py-6">
        <div className="flex w-full justify-between items-center px-6 mb-4">
          <h2 className="text-xl font-bold">📱 5G Mobile Phones</h2>
          <div className="flex gap-3 items-center">
            <button className="text-blue-500">See All</button>
            <button
              onClick={() => scroll("left")}
              className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto w-full scroll-smooth">
          <div className="flex space-x-4 px-6">
            {products.map((p, i) => (
              <div
                key={i}
                className={`w-60 flex-shrink-0 p-3 rounded-xl shadow-md hover:shadow-2xl transition-transform transform hover:-translate-y-2 cursor-pointer
                  ${
                    i % 3 === 0
                      ? "bg-gradient-to-br from-blue-50 to-blue-100"
                      : i % 3 === 1
                      ? "bg-gradient-to-br from-pink-50 to-pink-100"
                      : "bg-gradient-to-br from-green-50 to-green-100"
                  }`}
              >
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-36 object-contain mb-2 transition-transform duration-500 ease-in-out hover:scale-110"
                />
                <h3 className="mt-2 font-semibold text-sm text-gray-800 line-clamp-2">
                  {p.name}
                </h3>
                <p className="text-gray-500 text-xs">{p.color}</p>
                <p className="text-[#ff7708] font-bold mt-1">{p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
        {/* Brand Logos */}
         <div className="relative w-full flex items-center bg-gradient-to-r from-orange-100 via-pink-50 to-fuchsia-100 py-6">
              {/* Left button */}
              <button
                onClick={() => scroll("left")}
                className="absolute left-4 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform z-10"
              >
                <ChevronLeft size={16} />
              </button>
        
              {/* Logos */}
              <div
                ref={scrollRef}
                className="flex overflow-x-auto scrollbar-hide space-x-8 px-16"
              >
                {logos.map((logo, i) => (
                  <div
                    key={i}
                    className="flex-shrink-0 w-20 h-20  bg-white  shadow-lg flex items-center justify-center hover:scale-110 hover:shadow-2xl transition-transform duration-300"
                  >
                    <img
                      src={logo}
                      alt={`logo-${i}`}
                      className="w-12 h-12 object-contain"
                    />
                  </div>
                ))}
              </div>
        
              {/* Right button */}
              <button
                onClick={() => scroll("right")}
                className="absolute right-4 bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white p-3 rounded-full shadow-lg hover:scale-110 transition-transform z-10"
              >
 <ChevronRight size={16} />              </button>
            </div>
    </>
  );
}
