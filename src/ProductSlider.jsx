import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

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

export default function ProductSlider() {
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
    <div className="w-full bg-gray-50 py-6">
      {/* Header */}
      <div className="flex w-full justify-between items-center px-6 mb-4">
        <h2 className="text-xl font-bold">📱 5G Mobile Phones</h2>

        <div className="flex gap-3 items-center">
          <button className="text-blue-500">See All</button>
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      {/* Scrollable Row */}
      <div
        ref={scrollRef}
        className="overflow-x-hidden overflow-y-hidden w-full scroll-smooth"
      >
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
  );
}
