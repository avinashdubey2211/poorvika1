// import React, { useState } from "react";

// const Address = () => {
//   const [activeLeft, setActiveLeft] = useState("Address Book");

//   return (
//     <div className="flex justify-center py-10 px-4 bg-gray-100">
//       <div className="w-full max-w-6xl flex gap-6">
//         {/* Left Section */}
//         <div className="w-72 min-h-[370px] bg-white shadow-lg rounded-xl p-6">
//           <h2 className="font-bold text-lg mb-6">Account Settings</h2>
//           <ul className="space-y-4 mb-6">
//             {[
//               "Edit Account Info",
//               "Change Password",
//               "Address Book",
//               "Wishlist",
//               "Deactivate Account",
//             ].map((item) => (
//               <li
//                 key={item}
//                 className={`cursor-pointer font-medium hover:text-orange-500 ${
//                   activeLeft === item ? "text-orange-500" : "text-gray-700"
//                 }`}
//                 onClick={() => setActiveLeft(item)}
//               >
//                 {item}
//               </li>
//             ))}
//           </ul>
//           <div className="font-bold text-gray-800 cursor-pointer hover:text-orange-500">
//             My Orders &gt;
//           </div>
//         </div>

//         {/* Right Section */}
//         <div className="flex-1 p-8 rounded-2xl shadow-lg bg-white min-h-[700px]">
//           <h2 className="text-2xl bg-gray-300 py-2 px-4 font-bold mb-6">Address Book</h2>

//           <form className="space-y-6">
//             {/* Row 1: Name + Mobile */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium mb-1">
//                   Name <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter your name"
//                   className="w-full p-3 border rounded-lg"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium mb-1">
//                   Mobile Number
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter mobile number"
//                   className="w-full p-3 border rounded-lg"
//                 />
//               </div>
//             </div>

//             {/* Row 2: Flat/House + Company */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium mb-1">
//                   Flat / House No, Building
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter address details"
//                   className="w-full p-3 border rounded-lg h-20"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium mb-1">
//                   Company Name
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter company name"
//                   className="w-full p-3 border rounded-lg"
//                 />
//               </div>
//             </div>

//             {/* Row 3: Street */}
//             <div>
//               <label className="block text-sm font-medium mb-1">
//                 Street / Sector / Village <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 placeholder="Enter street/sector/village"
//                 className="w-full p-3 border rounded-lg"
//               />
//             </div>

//             {/* Row 4: Pincode + Area */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium mb-1">
//                   Pincode <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   placeholder="Enter pincode"
//                   className="w-full p-3 border rounded-lg"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium mb-1">Area</label>
//                 <input
//                   type="text"
//                   placeholder="Enter area"
//                   className="w-full p-3 border rounded-lg"
//                 />
//               </div>
//             </div>

//             {/* Row 5: City + State */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium mb-1">City</label>
//                 <input
//                   type="text"
//                   placeholder="Enter city"
//                   className="w-full p-3 border rounded-lg"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium mb-1">State</label>
//                 <input
//                   type="text"
//                   placeholder="Enter state"
//                   className="w-full p-3 border rounded-lg"
//                 />
//               </div>
//             </div>

//             {/* Row 6: Country + Email */}
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium mb-1">Country</label>
//                 <input
//                   type="text"
//                   placeholder="Enter country"
//                   className="w-full p-3 border rounded-lg"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium mb-1">
//                   Email <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="email"
//                   placeholder="Enter email"
//                   className="w-full p-3 border rounded-lg"
//                 />
//               </div>
//             </div>

//             {/* Address Type */}
//             <div>
//               <div className="flex gap-20">
//                 <label className="block text-sm font-medium mb-2">
//                   Use this address as:
//                 </label>
//                 <label className="flex items-center gap-2">
//                   <input
//                     type="radio"
//                     name="addressType"
//                     value="Home"
//                     className="w-4 h-4"
//                   />
//                   Home
//                 </label>
//                 <label className="flex items-center gap-2">
//                   <input
//                     type="radio"
//                     name="addressType"
//                     value="Office"
//                     className="w-4 h-4"
//                   />
//                   Office
//                 </label>
//                 <label className="flex items-center gap-2">
//                   <input
//                     type="radio"
//                     name="addressType"
//                     value="Others"
//                     className="w-4 h-4"
//                   />
//                   Others
//                 </label>
//               </div>
//             </div>

//             {/* Save Button */}
//             <button
//               type="submit"
//               className="w-40 py-2 mt-6 mx-auto block bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
//             >
//               Save Address
//             </button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Address;
import React, { useState } from "react";

const Address = () => {
  const [activeLeft, setActiveLeft] = useState("Address Book");

  return (
    <div className="flex flex-col lg:flex-row justify-center py-6 px-2 md:px-6 bg-gray-100 gap-6">
      {/* Left Section */}
      <div className="w-full lg:w-60 bg-white shadow-lg rounded-xl p-4 md:p-6 flex-shrink-0">
        <h2 className="font-bold text-lg mb-4 md:mb-6">Account Settings</h2>
        <ul className="space-y-3 md:space-y-4 mb-4 md:mb-6">
          {[
            "Edit Account Info",
            "Change Password",
            "Address Book",
            "Wishlist",
            "Deactivate Account",
          ].map((item) => (
            <li
              key={item}
              className={`cursor-pointer font-medium hover:text-orange-500 ${
                activeLeft === item ? "text-orange-500" : "text-gray-700"
              }`}
              onClick={() => setActiveLeft(item)}
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="font-bold text-gray-800 cursor-pointer hover:text-orange-500 mt-2">
          My Orders &gt;
        </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 bg-white rounded-2xl shadow-lg p-4 md:p-8 min-h-[500px] lg:min-h-[700px]">
        <h2 className="text-2xl bg-gray-300 py-2 px-4 font-bold mb-6 rounded">
          Address Book
        </h2>

        <form className="space-y-6">
          {/* Row 1: Name + Mobile */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full p-3 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Mobile Number
              </label>
              <input
                type="text"
                placeholder="Enter mobile number"
                className="w-full p-3 border rounded-lg"
              />
            </div>
          </div>

          {/* Row 2: Flat/House + Company */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">
                Flat / House No, Building
              </label>
              <input
                type="text"
                placeholder="Enter address details"
                className="w-full p-3 border rounded-lg h-20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Company Name
              </label>
              <input
                type="text"
                placeholder="Enter company name"
                className="w-full p-3 border rounded-lg"
              />
            </div>
          </div>

          {/* Row 3: Street */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Street / Sector / Village <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter street/sector/village"
              className="w-full p-3 border rounded-lg"
            />
          </div>

          {/* Row 4: Pincode + Area */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">
                Pincode <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                placeholder="Enter pincode"
                className="w-full p-3 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Area</label>
              <input
                type="text"
                placeholder="Enter area"
                className="w-full p-3 border rounded-lg"
              />
            </div>
          </div>

          {/* Row 5: City + State */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">City</label>
              <input
                type="text"
                placeholder="Enter city"
                className="w-full p-3 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">State</label>
              <input
                type="text"
                placeholder="Enter state"
                className="w-full p-3 border rounded-lg"
              />
            </div>
          </div>

          {/* Row 6: Country + Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div>
              <label className="block text-sm font-medium mb-1">Country</label>
              <input
                type="text"
                placeholder="Enter country"
                className="w-full p-3 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Enter email"
                className="w-full p-3 border rounded-lg"
              />
            </div>
          </div>

          {/* Address Type */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-start md:items-center">
            <span className="text-sm font-medium">Use this address as:</span>
            {["Home", "Office", "Others"].map((type) => (
              <label key={type} className="flex items-center gap-2">
                <input type="radio" name="addressType" value={type} className="w-4 h-4" />
                {type}
              </label>
            ))}
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full md:w-40 py-2 mt-4 mx-auto block bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
          >
            Save Address
          </button>
        </form>
      </div>
    </div>
  );
};

export default Address;
