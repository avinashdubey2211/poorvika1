import React from 'react'
import { useNavigate } from "react-router-dom";

const Electronic_page = () => {
  const navigate = useNavigate();
  return (
    <div className="w-full h-full mt-4 mb-6 px-2">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Left Section */}
        <div className="w-full md:w-1/4 flex flex-col gap-3">
          <img
            onClick={() => navigate("/electronic_detail1")}
            src="https://img-prd-pim.poorvika.com/pageimg/Refrigerator-Summer-Web-View.webp"
            className="w-full h-39 object-cover rounded-lg cursor-pointer"
          />
          <img
           onClick={() => navigate("/electronic_detail2")}
            src="https://img-prd-pim.poorvika.com/pageimg/Web-Air-Conditioners-2025.webp"
            className="w-full h-39 object-cover rounded-lg"
          />
        </div>

        {/* Middle Section */}
        <div className="w-full md:w-2/4 flex flex-col">
          <img
             onClick={() => navigate("/laptop_all")}
            src="https://img-prd-pim.poorvika.com/pageimg/Banner-Summer-Web-View.webp"
            className="w-full h-48 md:h-80 object-cover rounded-lg"
          />
        </div>

        {/* Right Section */}
        <div className="w-full md:w-1/4 flex flex-col gap-3">
          <img
                      onClick={() => navigate("/electronic_detail1")}

            src="https://img-prd-pim.poorvika.com/pageimg/Web-Air-Cooler-2025.webp"
            className="w-full h-39 object-cover rounded-lg"
          />
          <img
                      onClick={() => navigate("/electronic_detail1")}

            src="https://img-prd-pim.poorvika.com/pageimg/Web-Fans-2025.webp"
            className="w-full h-39 object-cover rounded-lg"
          />
        </div>
      </div>
    </div>
  )
}

export default Electronic_page;
