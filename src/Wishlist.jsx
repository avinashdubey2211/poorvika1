// import React, { useState } from "react";

// const Wishlist = () => {
//   const [activeLeft, setActiveLeft] = useState("Wishlist");

//   return (
//     <div className="h-full w-full gap-6 flex p-10 bg-gray-200">
//       {/* Left Section */}
//       <div className="w-72 min-h-[370px] bg-white shadow-lg rounded-xl p-6">
//         <h2 className="font-bold text-lg mb-6">Account Settings</h2>
//         <ul className="space-y-4 mb-6">
//           {[
//             "Edit Account Info",
//             "Change Password",
//             "Address Book",
//             "Wishlist",
//             "Deactivate Account",
//           ].map((item) => (
//             <li
//               key={item}
//               className={`cursor-pointer font-medium hover:text-orange-500 ${
//                 activeLeft === item ? "text-orange-500" : "text-gray-700"
//               }`}
//               onClick={() => setActiveLeft(item)}
//             >
//               {item}
//             </li>
//           ))}
//         </ul>
//         <div className="font-bold text-gray-800 cursor-pointer hover:text-orange-500">
//           My Orders &gt;
//         </div>
//       </div>

//       {/* Right Section */}
//       <div className="flex items-center  bg-white justify-center flex-1 min-h-[250px]">
//         {activeLeft === "Wishlist" ? (
//           <div className="text-gray-600 font-medium">Wishlist Empty</div>
//         ) : (
//           <div className="text-gray-600 font-medium">
//             {activeLeft} Section Content
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Wishlist;
import React, { useState } from "react";

const Wishlist = () => {
  const [activeLeft, setActiveLeft] = useState("Wishlist");

  return (
    <div className="min-h-screen w-full bg-gray-200 p-4 md:p-6 lg:p-10 flex flex-col lg:flex-row gap-6">
      {/* Left Section */}
      <div className="w-full lg:w-72 bg-white shadow-lg rounded-xl p-4 md:p-6 flex-shrink-0">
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
      <div className="flex-1 bg-white rounded-xl shadow-lg flex items-center justify-center min-h-[200px] md:min-h-[250px] p-4">
        {activeLeft === "Wishlist" ? (
          <div className="text-gray-600 font-medium text-center">
            Wishlist Empty
          </div>
        ) : (
          <div className="text-gray-600 font-medium text-center">
            {activeLeft} Section Content
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
