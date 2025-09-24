import React, { useRef } from "react"; 
import { ChevronLeft, ChevronRight } from "lucide-react";

const categories = [
  { name: "Mobile", img: "https://img-prd-pim.poorvika.com/pageimg/Kitchen-Chimneys-w.webp" },
  { name: "Chargers", img: "https://img-prd-pim.poorvika.com/pageimg/Air-Fryers-kitchen-app.webp " },
  { name: "Storage", img: "https://img-prd-pim.poorvika.com/pageimg/Gas-Stove.webp " },
  { name: "Adapters", img: "https://img-prd-pim.poorvika.com/pageimg/Microwave-Ovens-w.webp " },
  { name: "Tempered Glass", img: "https://img-prd-pim.poorvika.com/pageimg/Dishwashers-w.webp " },
  { name: "Power Bank", img: "https://img-prd-pim.poorvika.com/pageimg/Electric-Kettles-w.webp " },
  { name: "Case & Covers", img: " https://img-prd-pim.poorvika.com/pageimg/Kitchen-Chimneys-w.webp" },
  { name: "Cable & Cannector", img: " https://img-prd-pim.poorvika.com/pageimg/Wet-Grinders-w.webp" },
    { name: "Cable & Cannector", img: "https://img-prd-pim.poorvika.com/pageimg/Induction-Stove-web.webp" },
        { name: "Cable & Cannector", img: "https://img-prd-pim.poorvika.com/pageimg/Cookwares-ka-w.webp" },
    { name: "Cable & Cannector", img: "https://img-prd-pim.poorvika.com/pageimg/Sandwich-Maker-Kitchen-app.webp" },
    { name: "Cable & Cannector", img: "https://img-prd-pim.poorvika.com/pageimg/steamers-and-cookers-web.webp" },
    { name: "Cable & Cannector", img: "https://img-prd-pim.poorvika.com/pageimg/Hand-Blenders-w.webp" },
    { name: "Cable & Cannector", img: "https://img-prd-pim.poorvika.com/pageimg/Hobs-Kitchen-app.webp" },


];

const Kitchan_page = () => {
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
      <div className="h-full w-full p-6">
        <img
          src="https://img-prd-pim.poorvika.com/pageimg/Filling-Homes-With-Kitchen-Joy-upto-60-W.webp"
          className="h-96 w-screen p-6"
        />
      </div>

      {/* Categories */}
   <div className="w-full py-6 relative">
  <h2 className="text-center font-bold mb-4">Trending Categories</h2>
       <button
             onClick={() => navigate("/laptop_all")}

             className="text-blue-600 text-xs sm:text-sm md:text-base font-semibold hover:underline">
            See All
          </button>
  {/* Left Button */}
  <button
    className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-gray-200 p-2  z-10"
    onClick={() => scroll("left")}
  >
    <ChevronLeft size={24} />
  </button>

  {/* Scrollable Categories */}
  <div
    ref={scrollRef}
    className="flex gap-6 overflow-x-auto scroll-smooth px-8"
    style={{ scrollSnapType: "x mandatory" }}
  >
    {categories.map((cat, index) => (
      <div
        key={index}
        className="flex-shrink-0 w-56 h-56 flex flex-col items-center justify-center p-3 bg-white  shadow"
        style={{ scrollSnapAlign: "start" }}
      >
        <img
          src={cat.img}
          alt={cat.name}
          className="w-48 h-48 object-contain mb-2"
        />
        <span className="text-center text-sm font-semibold truncate">
          {cat.name}
        </span>
      </div>
    ))}
  </div>

  {/* Right Button */}
  <button
    className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-gray-200 p-2 rounded-full z-10"
    onClick={() => scroll("right")}
  >
    <ChevronRight size={24} />
  </button>
</div>
      
             {/* Categerie */}
             <div className="w-full h-full">
              <h1 className="text-center font-bold text-2xl text-gray-500">  Categerie</h1>
              <div className="flex flex-wrap justify-center gap-6 mt-6">
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/Wet-Grinders-kitchen-appliances.webp"
                  alt="Laptops"
                  className="w-70 h-56 object-cover rounded shadow"
                />
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/Juicer-and-Mixer-Grinder.webp"
                  alt="Desktops"
                  className="w-70 h-56 object-cover rounded shadow"
                />
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/Hand-Blender.webp "
                  alt="Tablets"
                  className="w-70 h-56 object-cover rounded shadow"
                />
                <img
                  src=" https://img-prd-pim.poorvika.com/pageimg/Food-Processors-w.webp"
                  alt="Monitors"
                  className="w-70 h-56 object-cover rounded shadow"
                />
               
              </div>
             </div>
    </>
  );
};

export default Kitchan_page;
