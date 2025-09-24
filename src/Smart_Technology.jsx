// // import React from 'react'

// // const Smart_Technology = () => {
// //   return (
// //     <div>Smart_Technology</div>
// //   )
// // }

// // export default Smart_Technology


// import React, { useState } from 'react'

// const Smart_Technology = () => {
//   const [activeTab, setActiveTab] = useState('iPad & Tablets'); // default section

//   return (
//     <div className='w-full h-full gap-3'>
//       {/* Navbar */}
//       <div className="w-full flex items-center justify-between h-full mt-4 mb-6 px-8">
//         <p className="text-[#e7640d] text-2xl font-bold">Smart Technology</p>

//         <div className="flex items-center gap-6 text-sm">
         
//           <p
//             className={`font-semibold cursor-pointer ${activeTab === 'accessories' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('accessories')}
//           >
//             Accessories
//           </p>
//             <p
//             className={`font-semibold cursor-pointer ${activeTab === 'Desktop Pc' ? 'text-[#e7640d]' : ''}`}
//             onClick={() => setActiveTab('Desktop Pc')}
//           >
//           Smart Gadget's
//           </p>|
//         </div>
//       </div>

//       {/* Sections */}
     
   

//       {activeTab === 'Desktop Pc' && (
//        <div className='w-full h-full p-4'>
//         <img src="https://img-prd-pim.poorvika.com/pageimg/Smart-gadgets-available-at-poorvika-67b4871ef30c7.webp" className='w-full h-70 object-cover'/>
//        </div>
//       )}

//       {activeTab === 'accessories' && (
//       <div className='w-full h-full p-4 flex  gap-3'>
//         <img src="https://img-prd-pim.poorvika.com/pageimg/smart-wearables-web.webp" className='w-1/2 h-50 object-cover'/>
//                 <img src="https://img-prd-pim.poorvika.com/pageimg/Smart-accessories-web.webp" className='w-1/2 h-50 object-cover'/>

//        </div>
//       )}
//     </div>
//   )
// }

// export default Smart_Technology
import React, { useState } from "react";

const Smart_Technology = () => {
  const [activeTab, setActiveTab] = useState("accessories"); // default section

  return (
    <div className="w-full h-full gap-3">
      {/* Navbar */}
      <div className="w-full flex flex-col md:flex-row items-center justify-between mt-4 mb-6 px-4 md:px-8">
        <p className="text-[#e7640d] text-xl md:text-2xl font-bold mb-3 md:mb-0">
          Smart Technology
        </p>

        <div className="flex items-center gap-6 text-sm md:text-base">
          <p
            className={`font-semibold cursor-pointer ${
              activeTab === "accessories" ? "text-[#e7640d]" : ""
            }`}
            onClick={() => setActiveTab("accessories")}
          >
            Accessories
          </p>
          <p
            className={`font-semibold cursor-pointer ${
              activeTab === "gadgets" ? "text-[#e7640d]" : ""
            }`}
            onClick={() => setActiveTab("gadgets")}
          >
            Smart Gadget&apos;s
          </p>
        </div>
      </div>

      {/* Sections */}
      {activeTab === "gadgets" && (
        <div className="w-full h-full p-4">
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/Smart-gadgets-available-at-poorvika-67b4871ef30c7.webp"
            className="w-full h-48 md:h-72 lg:h-96 object-cover rounded"
            alt="Smart Gadgets"
          />
        </div>
      )}

      {activeTab === "accessories" && (
        <div className="w-full h-full p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/smart-wearables-web.webp"
            className="w-full h-40 md:h-64 lg:h-80 object-cover rounded"
            alt="Wearables"
          />
          <img
            src="https://img-prd-pim.poorvika.com/pageimg/Smart-accessories-web.webp"
            className="w-full h-40 md:h-64 lg:h-80 object-cover rounded"
            alt="Accessories"
          />
        </div>
      )}
    </div>
  );
};

export default Smart_Technology;
