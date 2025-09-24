// // import React, { useState } from "react";
// // import { FaUser, FaEnvelope, FaPhone } from "react-icons/fa";

// // const Account = () => {
// //   const [activeLeft, setActiveLeft] = useState("Edit Account Info");

// //   const leftItems = [
// //     "Edit Account Info",
// //     "Change Password",
// //     "Address Book",
// //     "Wishlist",
// //     "Deactivate Account",
// //   ];

// //   return (
// //     <div className="flex flex-col md:flex-row gap-8 p-6 min-h-[500px]">
// //       {/* Left Navigation */}
// //       <div className="w-full md:w-72 bg-white shadow-lg rounded-xl p-6">
// //         <h2 className="font-bold text-lg mb-6">Account Settings</h2>
// //         <ul className="space-y-4 mb-6">
// //           {leftItems.map((item) => (
// //             <li
// //               key={item}
// //               className={`cursor-pointer font-medium hover:text-orange-500 ${
// //                 activeLeft === item ? "text-orange-500" : "text-gray-700"
// //               }`}
// //               onClick={() => setActiveLeft(item)}
// //             >
// //               {item}
// //             </li>
// //           ))}
// //         </ul>
// //         <div className="font-bold text-gray-800 cursor-pointer hover:text-orange-500">
// //           My Orders &gt;
// //         </div>
// //       </div>

// //       {/* Right Section */}
// //       <div className="flex-1 flex flex-col md:flex-row gap-6">
// //         {/* Form Card */}
// //         <div className="flex-1 bg-gray-50 shadow rounded-xl p-8 space-y-6">
// //           <h2 className="font-bold text-2xl">{activeLeft}</h2>

// //           {activeLeft === "Edit Account Info" && (
// //             <>
// //               {/* Name Input */}
// //               <div className="relative flex flex-col">
// //                 <label className="mb-1 font-medium">Name</label>
// //                 <FaUser className="absolute top-10 left-3 text-gray-400" />
// //                 <input
// //                   type="text"
// //                   placeholder="Guest"
// //                   className="w-full px-10 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
// //                 />
// //               </div>

// //               {/* Email Input */}
// //               <div className="relative flex flex-col">
// //                 <label className="mb-1 font-medium">Email</label>
// //                 <FaEnvelope className="absolute top-10 left-3 text-gray-400" />
// //                 <input
// //                   type="email"
// //                   placeholder="Email"
// //                   className="w-full px-10 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
// //                 />
// //               </div>

// //               {/* Phone Input */}
// //               <div className="relative flex flex-col">
// //                 <label className="mb-1 font-medium">Phone Number</label>
// //                 <FaPhone className="absolute top-10 left-3 text-gray-400" />
// //                 <input
// //                   type="text"
// //                   placeholder="Enter the number"
// //                   className="w-full px-10 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
// //                 />
// //               </div>
// //             </>
// //           )}
// //         </div>

// //         {/* Profile Card */}
// //         <div className="flex items-center justify-center bg-gray-50 shadow rounded-xl p-6 h-72 md:h-auto md:w-48">
// //           <img
// //             src="https://via.placeholder.com/180"
// //             alt=""
// //             className="rounded-full w-40 h-40 border-4 border-orange-500 hover:bg-gray-400 transition-colors duration-300"
// //           />
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Account;
// import React, { useState } from "react";
// import { FaUser, FaEnvelope, FaPhone } from "react-icons/fa";

// const Account = () => {
//   const [activeLeft, setActiveLeft] = useState("Edit Account Info");

//   const leftItems = [
//     "Edit Account Info",
//     "Change Password",
//     "Address Book",
//     "Wishlist",
//     "Deactivate Account",
//   ];

//   return (
//     <div className="flex flex-col lg:flex-row gap-6 p-4 md:p-6 lg:p-10 min-h-screen bg-gray-100">
//       {/* Left Navigation */}
//       <div className="w-full lg:w-72 bg-white shadow-lg rounded-xl p-4 md:p-6 flex-shrink-0">
//         <h2 className="font-bold text-lg mb-6">Account Settings</h2>
//         <ul className="space-y-4 mb-6">
//           {leftItems.map((item) => (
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
//       <div className="flex-1 flex flex-col md:flex-row gap-6">
//         {/* Form Card */}
//         <div className="flex-1 bg-gray-50 shadow rounded-xl p-6 md:p-8 space-y-6">
//           <h2 className="font-bold text-2xl">{activeLeft}</h2>

//           {activeLeft === "Edit Account Info" && (
//             <>
//               {/* Name Input */}
//               <div className="relative flex flex-col">
//                 <label className="mb-1 font-medium">Name</label>
//                 <FaUser className="absolute top-10 left-3 text-gray-400" />
//                 <input
//                   type="text"
//                   placeholder="Guest"
//                   className="w-full px-10 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
//                 />
//               </div>

//               {/* Email Input */}
//               <div className="relative flex flex-col">
//                 <label className="mb-1 font-medium">Email</label>
//                 <FaEnvelope className="absolute top-10 left-3 text-gray-400" />
//                 <input
//                   type="email"
//                   placeholder="Email"
//                   className="w-full px-10 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
//                 />
//               </div>

//               {/* Phone Input */}
//               <div className="relative flex flex-col">
//                 <label className="mb-1 font-medium">Phone Number</label>
//                 <FaPhone className="absolute top-10 left-3 text-gray-400" />
//                 <input
//                   type="text"
//                   placeholder="Enter the number"
//                   className="w-full px-10 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
//                 />
//               </div>
//             </>
//           )}
//         </div>

//         {/* Profile Card */}
//         <div className="flex items-center justify-center bg-gray-50 shadow rounded-xl p-6 w-full md:w-48 h-72 md:h-auto">
//           <img
//             src="https://via.placeholder.com/180"
//             alt="Profile"
//             className="rounded-full w-40 h-40 border-4 border-orange-500 hover:bg-gray-400 transition-colors duration-300"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Account;
import React, { useState } from "react";
import { FaUser, FaEnvelope, FaPhone } from "react-icons/fa";

const Account = () => {
  const [activeLeft, setActiveLeft] = useState("Edit Account Info");

  const leftItems = [
    "Edit Account Info",
    "Change Password",
    "Address Book",
    "Wishlist",
    "Deactivate Account",
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-6 p-4 md:p-6 lg:p-10 min-h-screen bg-gray-100">
      {/* Left Navigation */}
      <div className="w-full lg:w-72 bg-white shadow-lg rounded-xl p-4 md:p-6 flex-shrink-0">
        <h2 className="font-bold text-lg mb-6">Account Settings</h2>
        <ul className="space-y-4 mb-6">
          {leftItems.map((item) => (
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
        <div className="font-bold text-gray-800 cursor-pointer hover:text-orange-500">
          My Orders &gt;
        </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 flex flex-col md:flex-row gap-6">
        {/* Form Card */}
        <div className="flex-1 bg-gray-50 shadow rounded-xl p-6 md:p-8 space-y-6">
          <h2 className="font-bold text-2xl">{activeLeft}</h2>

          {activeLeft === "Edit Account Info" && (
            <>
              {/* Name Input */}
              <div className="relative flex flex-col">
                <label className="mb-1 font-medium">Name</label>
                <FaUser className="absolute top-10 left-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Guest"
                  className="w-full px-10 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                />
              </div>

              {/* Email Input */}
              <div className="relative flex flex-col">
                <label className="mb-1 font-medium">Email</label>
                <FaEnvelope className="absolute top-10 left-3 text-gray-400" />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-10 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                />
              </div>

              {/* Phone Input */}
              <div className="relative flex flex-col">
                <label className="mb-1 font-medium">Phone Number</label>
                <FaPhone className="absolute top-10 left-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Enter the number"
                  className="w-full px-10 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </>
          )}
        </div>

        {/* Profile Card */}
        <div className="flex items-center justify-center bg-gray-50 shadow rounded-xl p-6 w-full md:w-60 h-72 md:h-auto">
          <img
            src="https://via.placeholder.com/180"
            alt="Profile"
            className="rounded-full w-32 h-32 md:w-40 md:h-40 border-4 border-orange-500 hover:bg-gray-400 transition-colors duration-300"
          />
        </div>
      </div>
    </div>
  );
};

export default Account;
