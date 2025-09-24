import React from "react";
import { useNavigate } from "react-router-dom";


const Images = () => {
      const navigate = useNavigate();

  return (
    <div className="w-full relative p-5">
      {/* Background Image - Samsung */}
        {/* onClick={() => navigate("/laptop_all")} */}
      <img
        src="https://img-prd-pim.poorvika.com/pageimg/samsung-galaxy-z-fold-series-web-1.webp"
        alt="Samsung Galaxy Z Fold"
        className="w-full h-[200px] sm:h-[300px] md:h-[230px] lg:h-[240px] rounded-xl"
           onClick={() => navigate("/laptop_all")}
      />

      {/* Overlay Image - Pixel 10 */}
      <img
        src="https://img-prd-pim.poorvika.com/pageimg/google-pixel-10-web1.webp"
        alt="Google Pixel 10"
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 
                   h-[100px] sm:h-[150px] md:h-[120px] lg:h-[220px] rounded-xl shadow-lg"
      />
    </div>
  );
};

export default Images;
