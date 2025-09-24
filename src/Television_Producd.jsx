
import React, { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


const products = [
  {
    name: "Xiaomi HD Ready LED Smart TV",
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
           path: "./mobile_page",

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
           path: "./mobile_page",

    discount: "30% OFF",
    save: "₹51,002",
    rating: 5,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/lg-4k-ultra-hd-smart-qned-evo-ai-tv-65qned8ga6a-65-inch-Front-01.png",
  },
  {
    name: "Samsung 4K Ultra HD LED Smart TV",
    size: "43 inch",
           path: "./mobile_page",

    price: "₹33,988",
    discount: "26% OFF",
    save: "₹11,912",
    rating: 4,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/samsung-4k-ultra-hd-led-smart-tv-u8100-43-inch-front-view.png",
  },

  {
    name: "LG 4K Ultra HD Smart LED TV ",
    size: "55 inch",
           path: "./mobile_page",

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
           path: "./mobile_page",

    discount: "18% OFF",
    save: "₹120,000",
    rating: 4,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/lg-4k-ultra-hd-smart-oled-evo-tv-c5-55-inch-Front-View.png",
  },
  {
    name: "OnePlus U Series TV",
    size: "55 inch",
    price: "₹45,990",
           path: "./mobile_page",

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
           path: "./mobile_page",

    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/lg-lq57-ai-smart-hd-tv-webos-32lq570bpsa-32-inch-Front.png",
  },
  {
    name: "Samsung 4K Ultra HD Neo QLED ",
    size: "43 inch",
    price: "₹1,89,00",
           path: "./mobile_page",

    discount: "18% OFF",
    save: "₹44910,000",
    rating: 3,
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=242,height=242,quality=75/product/samsung-4k-ultra-hd-neo-qled-smart-tv-qn90f-65-inch-front-view.png",
  },
];

export default function Television_Producd() {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -400 : 400,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="w-full bg-gray-50 p-6 rounded-lg shadow  flex flex-col">
      {/* Header Row */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold">Television</h2>
        <div className="flex items-center gap-4">
  <button
             onClick={() => navigate("/laptop_all")}

             className="text-blue-600 text-xs sm:text-sm md:text-base font-semibold hover:underline">
            See All
          </button>          <button
            onClick={() => scroll("left")}
            className="bg-gray-200 p-2 rounded-full hover:bg-gray-300"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => scroll("right")}
            className="bg-gray-200 p-2 rounded-full hover:bg-gray-300"
          >
            <FaChevronRight />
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
  );
}
