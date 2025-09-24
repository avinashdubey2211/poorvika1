import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function Laptop() {
  const images = [
    "https://img-prd-pim.poorvika.com/pageimg/HP-Pavilion-Laptop-Banner-Computer-Tablets.webp",
    "https://img-prd-pim.poorvika.com/pageimg/MAcbook-Air-M4-Web-banner.webp",
    "https://img-prd-pim.poorvika.com/pageimg/iPad-Banner-Computer-Tablets.webp",
    "https://img-prd-pim.poorvika.com/pageimg/AI-Laptop-Banner-Computer-Tablets.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Powerful-Tablet-Banner-Computer-Tablets.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Under-One-Roof-Banner-Computer-Tablets.webp",
    "https://img-prd-pim.poorvika.com/pageimg/All-in-One-Pc-Banner-Computer-Tablets.webp",
    "https://img-prd-pim.poorvika.com/pageimg/HP-Pavilion-Laptop-Banner-Computer-Tablets.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Lenovo-Legion-LOQ-Laptops-Banner-Computer-Tablets.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Samsung-Monitor-Banner-Computer-Tablets.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Dell-Gaming-Laptop-Bigger-Ram-Screen-W.webp",
    "https://img-prd-pim.poorvika.com/pageimg/HP-Smart-Value-Fest-Smart-Tank-Printer-W1.webp",
    "https://img-prd-pim.poorvika.com/pageimg/Build-Your-Own-Gaming-PC-W.webp",
    "https://img-prd-pim.poorvika.com/pageimg/bulk-order-WB.webp"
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
      <h1 className=" text-2xl text-red-400 font-bold">Explore Premium Laptops, Desktops & Accessories with Exclusive Offers</h1>
      <h2 className="text-2xl font-bold text-gray-300">Get more done with Computers & Tablets! Work, play, create, edit, and multitask seamlessly with advanced features and faster 
      performance. Choose from top brands in various sizes, RAM, storage, and speed. Shop now and grab exciting deals on the
       perfect device for your needs!</h2>
    </div>

             {/* Categerie */}
             <div className="w-full h-full">
              <h1 className="text-center font-bold text-2xl text-gray-500">  Categerie</h1>
              <div className="flex flex-wrap justify-center gap-6 mt-6">
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/Laptops-Computer-and-Tablets.webp"
                  alt="Laptops"
                  className="w-48 h-56 object-cover rounded shadow"
                />
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/All-in-PC-Computer-and-Tablets.webp"
                  alt="Desktops"
                  className="w-48 h-56 object-cover rounded shadow"
                />
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/Tablets-Computer-and-Tablets.webp"
                  alt="Tablets"
                  className="w-48 h-56 object-cover rounded shadow"
                />
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/Accessories-Computer-and-Tablets.webp"
                  alt="Monitors"
                  className="w-48 h-56 object-cover rounded shadow"
                />
                <img
                  src="https://img-prd-pim.poorvika.com/pageimg/Printers-Computer-and-Tablets.webp"
                  alt="Printers"
                  className="w-48 h-56 object-cover rounded shadow"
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
