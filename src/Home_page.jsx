
import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Home_page() {
  const images = [
    "https://img-prd-pim.poorvika.com/pageimg/Air-Coolers-45-Off-Discount-W.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Washing-Machine-Efficient-Washing-Upto-40-Off-W.webp",
   "https://img-prd-pim.poorvika.com/pageimg/YARR-Kitchen-Appliances-40-Discount-Fans-W.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Venus-Comfort-control-water-purifier-W.webp", 
     "https://img-prd-pim.poorvika.com/pageimg/Home-appliances-luxury-Things-W.webp",
      "https://img-prd-pim.poorvika.com/pageimg/Think-AC-Think-Poorvika-air-conditioner-W.webp",
      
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
        className="w-screen h-[400px] object-cover"
      />

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
      >
        <FaChevronLeft />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow"
      >
        <FaChevronRight />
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
    <div className="p-10 w-full h-full">
      <h1 className=" text-2xl text-red-400 font-bold">Unleash Ultimate Comfort</h1>
      <h2 className="text-2xl font-bold text-gray-300">Discover our extensive range of top-brand appliances including air conditioners, refrigerators, geysers, air 
      coolers, washing machines, air purifiers, iron boxes, stabilizers, vacuum cleaners, fans, water purifiers & dispensers, all available at budget-friendly prices.
       Take advantage of easy EMI options, instant discounts, and more. Don't miss out, seize the opportunity now!</h2>
    </div>

         
      {/* Categories */}
     <div className="w-full overflow-x-auto p-10">
          <h1 className="text-center text-2xl font-bold mb-4">Categories</h1>
          <div className="flex space-x-4 w-max">
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Water-Purifier-Home-Appliances.webp"
              alt="Party Speaker TV Audio"
              className="w-64 h-50 object-cover rounded"
            />
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Visi-Cooler-Home-Appliances.webp"
              alt="Sound Bar TV Audio"
              className="w-64 h-50 object-cover rounded"
            />
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Vaccum-Cleaners-Home-Appliances.webp"
              alt="Smart Speaker TV Audio"
              className="w-64 h-50 object-cover rounded"
            />
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Home-Appliances-Fan-W.webp"
              alt="Surge Protectors TV Audio"
              className="w-64 h-50 object-cover rounded"
            />
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Deep-Freezer-Home-Appliances-.webp"
              alt="Streaming Devices TV Audio"
              className="w-64 h-50 object-cover rounded"
            />
            <img
              src="https://img-prd-pim.poorvika.com/pageimg/Air-Cooler-Home-Appliances.webp"
              alt="Bluetooth Speaker TV Audio"
              className="w-64 h-50 object-cover rounded"
            />
             <img
              src="https://img-prd-pim.poorvika.com/pageimg/Water-Purifier-Home-Appliances-Faber.webp"
              alt="Bluetooth Speaker TV Audio"
              className="w-64 h-50 object-cover rounded"
            /> <img
              src="https://img-prd-pim.poorvika.com/pageimg/Air-purifier-Home-Appliances.webp"
              alt=""
              className="w-64 h-50 object-cover rounded"
            /> <img
              src="https://img-prd-pim.poorvika.com/pageimg/Air-Conditioner-Home-Appliances.webp"
              alt="Bluetooth Speaker TV Audio"
              className="w-64 h-50 object-cover rounded"
            /> <img
              src="https://img-prd-pim.poorvika.com/pageimg/Washing-Machine-Home-Appliances.webp"
              alt=""
              className="w-64 h-50 object-cover rounded"
            />
          </div>
        </div>
             {/* Brand */}
               <div className="w-full h-full  py-15">
              <h1 className="text-center font-bold text-2xl text-gray-500">  Brand</h1>
                           <div className="flex flex-wrap justify-center gap-5 mt-6">
                            <img  className="h-20 w-fit"  src="https://img-prd-pim.poorvika.com/pageimg/Samsung-Computer-and-Tablets.webp"/>
                            <img className="h-20 w-fit"  src="https://img-prd-pim.poorvika.com/pageimg/Apple-Computer-and-Tablets.webp"/>
                            <img className="h-20 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/HP-Computer-and-Tablets.webp"/>
                            <img className="h-20 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/Dell-Computer-and-Tablets.webp"/>
                            <img className="h-20 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/Lenovo-Computer-and-Tablets.webp"/>
                            <img className="h-20 w-fit" src="https://img-prd-pim.poorvika.com/pageimg/EPSON-Computer-and-Tablets.webp"/>
                           </div>


               </div>

               
    </>
  );
}
