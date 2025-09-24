import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Electronic_detail2 = () => {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -500 : 500, // adjust scroll step
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <div className="h-full w-full p-10">
        {/* Banner */}
        <img src="https://img-prd-pim.poorvika.com/pageimg/Think-AC-Think-Poorvika-682db2ff7713f.webp" />

        {/* Info Section */}
        <div className="h-full w-full bg-white">
          <h1 className="text-2xl ">
            <span className="text-3xl font-bold">
              Explore the Best Air Conditioners. Check Out the Latest AC Offers
            </span>
            <br />
            <br />
            Air conditioners offer efficient cooling with quiet performance.
            Choose 1-ton for small rooms, 1.5-ton for medium, and 2-ton for large
            spaces. Features include inverter tech, auto-clean, smart controls,
            and air purification. Discover Poorvika’s range of Window and Split
            ACs with cashback deals, EMI offers, and discounts.
          </h1>
        </div>

        {/* AC Types */}
        <div className="h-full w-full bg-white flex p-20 gap-6 justify-center">
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/split-air-conditioner.webp"
            className="h-73 w-90"
          />
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/window-air-conditioner-6838627d6fb79.webp"
            className="h-73 w-90"
          />
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/cassette-air-conditioner-6838627ce3e45.webp"
            className="h-73 w-90"
          />
        </div>

        {/* Brand Carousel */}
        <div className="w-full h-full py-3">
          <h1 className="text-center font-bold text-2xl text-gray-500">Brand</h1>

          <div className="relative mt-6 w-[1200px] p-10">
            {/* Left Button */}
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2  shadow-md z-10"
            >
              <ChevronLeft className="text-4xl bg-amber-600 font-bold  " />
            </button>

           
            <div
              ref={scrollRef}
              className="flex overflow-x-auto gap-5 px-10 scrollbar-hide"
              style={{ scrollBehavior: "smooth" }}
            >
              <img
                className="h-20 w-40 flex-shrink-0 object-contain"
                src="https://img-prd-pim.poorvika.com/pageimg/bluestar-AC.webp"
              />
              <img
                className="h-20 w-40 flex-shrink-0 object-contain"
                src="https://img-prd-pim.poorvika.com/pageimg/daikin-AC.webp"
              />
              <img
                className="h-20 w-40 flex-shrink-0 object-contain"
                src="https://img-prd-pim.poorvika.com/pageimg/General-AC.webp"
              />
              <img
                className="h-20 w-40 flex-shrink-0 object-contain"
                src="https://img-prd-pim.poorvika.com/pageimg/godrej-AC.webp"
              />
              <img
                className="h-20 w-40 flex-shrink-0 object-contain"
                src="https://img-prd-pim.poorvika.com/pageimg/haier-AC.webp"
              />
              <img
                className="h-20 w-40 flex-shrink-0 object-contain"
                src="https://img-prd-pim.poorvika.com/pageimg/lg-Ac.webp"
              />
              <img
                className="h-20 w-40 flex-shrink-0 object-contain"
                src="https://img-prd-pim.poorvika.com/pageimg/lloyd-AC.webp"
              />
              <img
                className="h-20 w-40 flex-shrink-0 object-contain"
                src="https://img-prd-pim.poorvika.com/pageimg/Mistsubishi-6838627c26e87.webp"
              />
              <img
                className="h-20 w-40 flex-shrink-0 object-contain"
                src="https://img-prd-pim.poorvika.com/pageimg/samsung-Ac.webp"
              />
              <img
                className="h-20 w-40 flex-shrink-0 object-contain"
                src="https://img-prd-pim.poorvika.com/pageimg/voltas-Ac.webp"
              />
            </div>

            {/* Right Button */}
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2  shadow-md z-10"
            >
              <ChevronRight  className="text-4xl bg-amber-600 font-bold  " />
            </button>
          </div>
        </div>

             <div className="h-full w-full  ">
             <h1 className="text-start text-2xl px-22 font-bold text-black">Select the right Tonnage</h1>

         <div className="h-full w-full bg-white flex px-20 py-9  gap-6 justify-center">
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/1-ton-ac.webp"
            className="h-73 w-90"
          />
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/1.5-ton.webp"
            className="h-73 w-90"
          />
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/2-ton-ac.webp"
            className="h-73 w-90"
          />
        </div>
        </div>
        <div className="h-full w-full  ">
        
        <h1 className="text-start text-2xl px-18 font-bold text-black">Inverter Type</h1>
        <div className="h-full w-full bg-white flex px-20 py-9 gap-6 justify-center">
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/single-invertor.webp"
            className="h-73 w-90"
          />
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/dual-invertor.webp"
            className="h-73 w-90"
          />
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/triple-invertor.webp"
            className="h-73 w-90"
          />
        </div>
        </div>

        {/* DAIKIN AC page*/}


         {/* Brand */}
               <div className="w-full h-full  py-15">
              <h1 className="text-start px-20   font-bold text-2xl text-black"> For You budge</h1>
                           <div className="flex flex-wrap justify-center gap-5 mt-6">
          <img  className="h-40 w-fit"  src="https://img-prd-pim.poorvika.com/pageimg/below-34999.webp"/>
          <img className="h-40 w-fit"  src="https://img-prd-pim.poorvika.com/pageimg/34999-40000.webp"/>
          <img className="h-40 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/34999-40000.webp"/>
          <img className="h-40 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/49999-59999.webp"/>
          <img className="h-40 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/60000-69999.webp"/>
          <img className="h-40 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/above70000.webp"/>
                           </div>


               </div>

               {/* VOLTAS AC */}

            <div className="h-full w-full py-0 ">
                <img src="https://img-prd-pim.poorvika.com/pageimg/banner-3-ac-2025.webp" 
                  className="h-[450px] w-screen p-20" />
            </div>
      </div>
    </>
  );
};

export default Electronic_detail2;
