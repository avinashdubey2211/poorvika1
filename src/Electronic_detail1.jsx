
import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Electronic_detail1() {
  const images = [
    "https://img-prd-pim.poorvika.com/pageimg/Refrigerator-Category-Banner1-2025.webp ",
      " https://img-prd-pim.poorvika.com/pageimg/Refrigerator-Category-Banner2-2025.webp",
        " https://img-prd-pim.poorvika.com/pageimg/Banner-2-Glass-Door-Summer.webp",
          " https://img-prd-pim.poorvika.com/pageimg/Samung-Bespoke-AI-Fridge-68188eb0a06e.webp",
          
  ];

  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent(current === 0 ? images.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === images.length - 1 ? 0 : current + 1);
  };

  return (
    <>
    <div className="relative w-screen overflow-hidden">
      {/* Image */}
      <img
        src={images[current]}
        alt="slider"
        className="w-screen h-[400px] p-10 object-cover"
      />

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
      >
        <FaChevronLeft className="text-2xl font-extrabold bg-amber-800 text-white"  />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
      >
        <FaChevronRight className="text-2xl font-extrabold bg-amber-800 text-white"/>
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
                               {/* Brand */}
               <div className="w-full h-full  py-15">
              <h1 className="text-center font-bold text-2xl text-black">  Select Your Brand - Your Identify, Your Choice!</h1>
                           <div className="flex flex-wrap justify-center gap-5 mt-6">
                            <img  className="h-20 w-fit"  src=" https://img-prd-pim.poorvika.com/pageimg/Godrej-Summer-Web.webp"/>
                            <img className="h-20 w-fit"  src=" https://img-prd-pim.poorvika.com/pageimg/Haier-Summer-Web.webp"/>
                            <img className="h-20 w-fit" src=" https://img-prd-pim.poorvika.com/pageimg/LG-Summer-Web.webp"/>
                            <img className="h-20 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/Samsung-Summer-Web.webp "/>
                            <img className="h-20 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/Whirlpool-Summer-Web.webp "/>
                            <img className="h-20 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/Bosch-Summer-Web.webp "/>
                           </div>


               </div>

             {/* Categerie */}
             <div className="w-full h-full">
              <h1 className="text-center font-bold text-2xl text-black">  Explore Exciting Offers</h1>
              <div className="flex flex-wrap justify-center p-10 ">
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/Single-Door-Summer.webp"
                  
                  className="w-70 h-80"
                />
               
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/Double-Door-Summer.webp"

                      className="w-70 h-80"
                />
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/Triple-Door-Summer.webp"
            
                  className="w-70 h-80"
                />
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/Side-By-Side-Door-Summer.webp"
               
                  className="w-70 h-80"
                />
              </div>
              <div className="h-full w-full">
              <h1 className="text-center font-bold text-2xl text-black">More Stars, More Savings-Cool Smart With Every Star!</h1>
              <div className="h-full w-full flex px-20 py-8 rounded-2xl ">
                           
                         <img className="h-70 w-90 " src="https://img-prd-pim.poorvika.com/pageimg/5-Star-Summer.webp"/>
                         <img className="h-70 w-90" src="https://img-prd-pim.poorvika.com/pageimg/4-Star-Summer.webp"/>
                        <img className="h-70 w-90" src="https://img-prd-pim.poorvika.com/pageimg/3-Star-Explore-Summer.webp"/>

                         </div>
                         </div>

                            
                                          <div className="h-full w-full">
              <h1 className="text-center font-bold text-2xl text-black">Explore By Price</h1>
                             <div className="h-[120%] w-full  px-20 py-8 grid grid-cols-4">
                           
                         <img className="h-full w-full " src="https://img-prd-pim.poorvika.com/pageimg/Below-19k-2025-New-1.webp"/>
                         <img className="h-full w-full" src="https://img-prd-pim.poorvika.com/pageimg/20k.webp"/>
                        <img className="h-full w-full" src=" https://img-prd-pim.poorvika.com/pageimg/30k.webp"/>
                          <img className="h-full w-full" src=" https://img-prd-pim.poorvika.com/pageimg/40k.webp"/>
                           <img className="h-[120%] w-[120%]" src="https://img-prd-pim.poorvika.com/pageimg/50k.webp "/>
                             <img className="h-[120%] w-[120%]" src="https://img-prd-pim.poorvika.com/pageimg/60k.webp "/>
                                <img className="h-[120%] w-[120%]" src="https://img-prd-pim.poorvika.com/pageimg/70k.webp "/>

                         </div>
                         <div className="h-full w-full p-20">
                         <img className="h-80 w-screen" src=" https://img-prd-pim.poorvika.com/pageimg/Hot-Deals-on-Coll-Fridges-Summer.webp"/>

                         </div>
                         </div>
                           <div className="h-full w-full">
              <h1 className="text-center font-bold text-2xl text-black">Shop by Capacity</h1>
              <div className="h-full w-full flex px-20 py-8 rounded-2xl ">
                           
                         <img className="h-70 w-70 " src="https://img-prd-pim.poorvika.com/pageimg/Under-200-LTR-Summer.webp"/>
                         <img className="h-70 w-70" src="https://img-prd-pim.poorvika.com/pageimg/200L-to-300L-Summer.webp"/>
                        <img className="h-70 w-70" src="https://img-prd-pim.poorvika.com/pageimg/300-LTR-to-500-LTR.webp"/>
                        <img className="h-70 w-70" src="https://img-prd-pim.poorvika.com/pageimg/Above-500-LTR-Summer.webp"/>


                         </div>
                         </div>
                         <div className="h-full w-full ">
                           <h1 className="text-center font-bold text-2xl text-black">Advanced Cooling, Ultimate Freshness-Choose Your Technology!</h1>
                            <div className="h-full w-full flex px-20 py-8 gap-2 rounded-2xl ">
                             <img className="h-70 w-1/2 " src="https://img-prd-pim.poorvika.com/pageimg/Efficient-Cooling-Lasting-Freshness-image.webp"/>
                         <img className="h-70 w-1/2" src="https://img-prd-pim.poorvika.com/pageimg/Convert-Space-Summer.webp"/>
                          </div>
              
              </div>
             </div>

         

               
    </>
  );
}
