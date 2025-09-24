import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const products = [
  {
    name: "Zebronics ZEB-HT100 Beard Trimmer",
    color: "Black",
    price: "₹999",
       path: "./mobile_page",
    oldPrice: "₹1,499",
    discount: "33% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=163,height=163,quality=75/product/Zebronics-zeb-ht100-beard-trimmer-black-Front-View.png",
  },
  {
    name: "Wahl Home Cut Hair Clipper",
    color: "Black",
    price: "₹1,199",
       path: "./mobile_page",
    oldPrice: "₹2,249",
    discount: "47% OFF",
       path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=163,height=163,quality=75/product/Wahl-home-cut-hair-clipper-trimmer-black-Front-View.png",
  },
  {
    name: "Zebronics ZEB HT202 Beard Trimmer",
    color: "Black",
    price: "₹1,199",
    oldPrice: "₹2,499",
       path: "./mobile_page",
    discount: "52% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=160,height=160,quality=75/product/zebronics-zeb-ht202-beard-trimmer-black-front-view.png",
  },
  {
    name: "Mi Electric Toothbrush T100",
    color: "White",
    price: "₹799",
    oldPrice: "₹1,499",
       path: "./mobile_page",
    discount: "47% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=163,height=163,quality=75/product/mi-electric-toothbrush-t100-white-87.png",
  },
  {
    name: "Philips BHC017/00 Hair Dryer",
    color: "Rose",
    price: "₹1,970",
    oldPrice: "₹1,995",
    discount: "1% OFF",
       path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=163,height=163,quality=75/product/Dyson-airstrait-ht01-hair-straightener-prussian-blue-Full-View.png",
  },
  {
    name: "Havells BT9010 Beard Trimmer",
    color: "Black",
    price: "₹1,499",
       path: "./mobile_page",
    oldPrice: "₹2,199",
    discount: "32% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=163,height=163,quality=75/product/philips-bhc017-00-hair-dryer-1200w-rose-2.png",
  },
  {
    name: "Syska HT200 Beard Pro Trimmer",
    color: "Blue",
    price: "₹849",
    oldPrice: "₹1,599",
       path: "./mobile_page",
    discount: "47% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=163,height=163,quality=75/product/Philips-BHH73000-Heated-Straightening-Brush-0.png",
  },
  {
    name: "Philips Series 3000 Beard Trimmer",
    color: "Black",
    price: "₹1,799",
    oldPrice: "₹2,495",
    discount: "28% OFF",
       path: "./mobile_page",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=163,height=163,quality=75/product/Philips-bhs522-00-hair-straightener-pink-Full-View.png",
  },
  {
    name: "Nova NHT-1071 Trimmer",
    color: "White",
    price: "₹699",
    oldPrice: "₹1,399",
       path: "./mobile_page",
    discount: "50% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=163,height=163,quality=75/product/Dyson-airwrap-id-multi-styler-hs08-vinca-blue-topaz-orange-Full-View-BT.png",
  },
  {
    name: "Realme Hair Dryer",
    color: "Yellow",
    price: "₹1,499",
    oldPrice: "₹2,499",
       path: "./mobile_page",
    discount: "40% OFF",
    img: "https://img-prd-pim.poorvika.com/cdn-cgi/image/width=163,height=163,quality=75/product/dyson-corrale-hair-straightener-hs07-nikel-copper-front-view.png",
  },
];

export default function ProductCarousel() {
  const scrollRef = React.useRef(null);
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
    <div className="relative w-full">
      {/* Header with scroll icons */}
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-lg  p-10 font-semibold">Personal Care</h2>
        <div className="flex gap-2">
          <button
             onClick={() => navigate("/laptop_all")}

             className="text-blue-600 text-xs sm:text-sm md:text-base font-semibold hover:underline">
            See All
          </button>
          <button
            onClick={() => scroll("left")}
            className="bg-white shadow rounded-full p-2"
          >
            <ChevronLeft />
          </button>
          <button
            onClick={() => scroll("right")}
            className="bg-white shadow rounded-full p-2"
          >
            <ChevronRight />
          </button>
        </div>
      </div>

      {/* Scrollable Row */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto space-x-4 scrollbar-hide scroll-smooth px-2"
      >
        {products.map((p, i) => (
          <div
            key={i}
            className="min-w-[250px] max-w-[250px] bg-white  rounded-lg p-3 shadow"
                onClick={() => p.path && navigate(p.path)}
          >
            {/* Rounded image */}
            <div className="w-36 h-36 mx-auto flex items-center justify-center bg-gray-100 rounded-full">
              <img src={p.img} alt={p.name} className="w-24 h-24 object-contain" />
            </div>

            <h3 className="text-sm font-medium mt-2 line-clamp-2">{p.name}</h3>
            <p className="text-xs text-gray-500">({p.color})</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-lg font-bold text-red-600">{p.price}</span>
              <span className="line-through text-gray-400 text-sm">
                {p.oldPrice}
              </span>
            </div>
            <p className="text-green-600 text-sm">{p.discount}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
