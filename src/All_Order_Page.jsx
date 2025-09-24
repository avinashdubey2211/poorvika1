

// import React, { useState } from "react";

// const All_Order_Page = () => {
//   const [activeLeft, setActiveLeft] = useState("Edit Account Info");

//   return (
//     <>
//       <div className="min-h-screen w-full bg-amber-500">
//         <div className="flex p-6 md:p-12">
//           {/* Left Section */}
//           <div className="w-72 min-h-[370px] bg-white shadow-lg rounded-xl p-6">
//             <h2 className="font-bold text-lg mb-6">Account Settings</h2>
//             <ul className="space-y-4 mb-6">
//               {[
//                 "Edit Account Info",
//                 "Change Password",
//                 "Address Book",
//                 "Wishlist",
//                 "Deactivate Account",
//               ].map((item) => (
//                 <li
//                   key={item}
//                   className={`cursor-pointer font-medium hover:text-orange-500 ${
//                     activeLeft === item ? "text-orange-500" : "text-gray-700"
//                   }`}
//                   onClick={() => setActiveLeft(item)}
//                 >
//                   {item}
//                 </li>
//               ))}
//             </ul>
//             <div className="font-bold text-gray-800 cursor-pointer hover:text-orange-500">
//               My Orders &gt;
//             </div>
//           </div>

//           {/* Right Section */}
//           <div className="flex-1 ml-8 min-h-[600px] bg-white shadow-lg rounded-xl p-8">
//             {{
//               "Edit Account Info": (
//                 <div className="flex gap-8 min-h-[300px]">
//                   {/* Left Card */}
//                   <div className="flex-[2] bg-gray-50 shadow rounded-xl p-8 space-y-6 min-h-[300px]">
//                     <h2 className="font-bold text-2xl">Account Info</h2>
//                     <input
//                       type="text"
//                       placeholder="Guest"
//                       className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
//                     />
//                     <input
//                       type="email"
//                       placeholder="Email"
//                       className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
//                     />
//                     <input
//                       type="text"
//                       placeholder="Enter the number"
//                       className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
//                     />
//                   </div>
//                   {/* Right Card */}
//                   <div className="flex-[1] flex items-center justify-center bg-gray-50 shadow rounded-xl p-6 h-[370px]">
//                     <img
//                       src="https://via.placeholder.com/180"
//                       alt=""
//                       className="rounded-full w-40 h-40 border-4 border-orange-500"
//                     />
//                   </div>
//                 </div>
//               ),

//               "Change Password": (
//                 <div className="flex flex-col gap-4 mt-12 max-w-md mx-auto min-h-[250px]">
//                   <span className="text-xs font-semibold text-gray-700">
//                     New Password *
//                   </span>
//                   <input
//                     type="password"
//                     placeholder="Password"
//                     className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
//                   />
//                   <span className="text-xs font-semibold text-gray-700">
//                     Confirm Password *
//                   </span>
//                   <input
//                     type="password"
//                     placeholder="Password"
//                     className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
//                   />
//                 </div>
//               ),

//              "Address Book": (
//   <div className="flex justify-center py-10 px-4 bg-gray-100">
//     <div className="w-full max-w-4xl p-8 rounded-2xl shadow-lg bg-white min-h-[700px]">
//       <h2 className="text-2xl font-bold mb-6 bg-gray-300 py-2 px-4">Address Book</h2>

//       <form className="space-y-6">
//         {/* Row 1: Name + Mobile */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Name <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               placeholder="Enter your name"
//               className="w-full p-3 border rounded-lg"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Mobile Number
//             </label>
//             <input
//               type="text"
//               placeholder="Enter mobile number"
//               className="w-full p-3 border rounded-lg"
//             />
//           </div>
//         </div>

//         {/* Row 2: Flat/House + Company */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Flat / House No, Building
//             </label>
//             <input
//               type="text"
//               placeholder="Enter address details"
//               className="w-full p-3 border rounded-lg h-20"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Company Name
//             </label>
//             <input
//               type="text"
//               placeholder="Enter company name"
//               className="w-full p-3 border rounded-lg"
//             />
//           </div>
//         </div>

//         {/* Row 3: Street */}
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Street / Sector / Village <span className="text-red-500">*</span>
//           </label>
//           <input
//             type="text"
//             placeholder="Enter street/sector/village"
//             className="w-full p-3 border rounded-lg"
//           />
//         </div>

//         {/* Row 4: Pincode + Area */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Pincode <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               placeholder="Enter pincode"
//               className="w-full p-3 border rounded-lg"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-1">Area</label>
//             <input
//               type="text"
//               placeholder="Enter area"
//               className="w-full p-3 border rounded-lg"
//             />
//           </div>
//         </div>

//         {/* Row 5: City + State */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium mb-1">City</label>
//             <input
//               type="text"
//               placeholder="Enter city"
//               className="w-full p-3 border rounded-lg"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-1">State</label>
//             <input
//               type="text"
//               placeholder="Enter state"
//               className="w-full p-3 border rounded-lg"
//             />
//           </div>
//         </div>

//         {/* Row 6: Country + Email */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           <div>
//             <label className="block text-sm font-medium mb-1">Country</label>
//             <input
//               type="text"
//               placeholder="Enter country"
//               className="w-full p-3 border rounded-lg"
//             />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Email <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="email"
//               placeholder="Enter email"
//               className="w-full p-3 border rounded-lg"
//             />
//           </div>
//         </div>

//         {/* Address Type */}
//         <div>
//           {/* <label className="block text-sm font-medium mb-2">
//             Use this address as:
//           </label> */}
//           <div className="flex gap-20 ">
//             <label className="block text-sm font-medium mb-2">
//             Use this address as:
//           </label>
//             <label className="flex items-center gap-2">
//               <input
//                 type="radio"
//                 name="addressType"
//                 value="Home"
//                 className="w-4 h-4"
//               />
//               Home
//             </label>
//             <label className="flex items-center gap-2">
//               <input
//                 type="radio"
//                 name="addressType"
//                 value="Office"
//                 className="w-4 h-4"
//               />
//               Office
//             </label>
//             <label className="flex items-center gap-2">
//               <input
//                 type="radio"
//                 name="addressType"
//                 value="Others"
//                 className="w-4 h-4"
//               />
//               Others
//             </label>
//           </div>
//         </div>

//         {/* Save Button */}
//         <button
//           type="submit"
//           className="w-40 py-2 mt-6 mx-auto block bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
//         >
//           Save Address
//         </button>
//       </form>
//     </div>
//   </div>
// ),

//               "Wishlist": (
//                 <div className="flex items-center justify-center min-h-[300px]">
//                   Wishlist Empty
//                 </div>
//               ),

//         "Deactivate Account": (
//   <div className="w-full">
//     {/* Title */}
//     <h2 className="text-black bg-gray-500 w-full font-bold text-xl mb-4 px-5 text-start py-3 rounded-t-md">
//       Deactivate Account
//     </h2>

//     {/* Wrapper */}
//     <div className="flex flex-col md:flex-row gap-6 p-6 min-h-[600px]">
//       {/* Left Card */}
//       <div className="md:w-3/5 bg-gray-100 rounded-xl p-6 shadow-md flex flex-col justify-between">
//         <div>
//           <p className="text-gray-700 text-base mb-3">
//             When you deactivate your account:
//           </p>
//           <ul className="list-disc text-sm md:text-lg text-gray-600 mt-2 pl-5 space-y-3">
//             <li>You are logged out of your Poorvika Account</li>
//             <li>Your public profile on Poorvika is no longer visible</li>
//             <li>
//               Your reviews/ratings remain visible, but profile info is shown as
//               ‘unavailable’
//             </li>
//             <li>
//               Wishlist items are no longer accessible & shown as ‘unavailable’
//             </li>
//             <li>You will be unsubscribed from promotional emails</li>
//             <li>
//               Your account data is retained and restored if you reactivate later
//             </li>
//           </ul>
//         </div>

//         <p className="text-sm text-gray-600 mt-6">
//           <span className="font-semibold">How do I reactivate my account?</span>{" "}
//           Simply log in with your registered email or mobile number and the
//           password you used before deactivation. Your account data will be fully
//           restored.
//         </p>
//       </div>

//       {/* Right Card */}
//       <div className="md:w-2/5 bg-white rounded-xl p-8  mb-70 h-shadow-md flex items-center">
//         <form className="w-full space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Mobile No
//             </label>
//             <input
//               type="text"
//               placeholder="Mobile Number"
//               className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-gray-700">
//               Enter Password *
//             </label>
//             <input
//               type="password"
//               placeholder="Enter Password"
//               className="w-full border rounded-lg px-3 py-3 mt-1 focus:outline-none focus:ring-2 focus:ring-red-400"
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600 transition"
//           >
//             Deactivate
//           </button>
//         </form>
//       </div>
//     </div>
//   </div>
// ),


//             }[activeLeft] || null}
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default All_Order_Page;
import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";


const All_Order_Page = () => {
  const [activeLeft, setActiveLeft] = useState("Edit Account Info");
    const [open, setOpen] = useState(true); 


  const items = [
    "Edit Account Info",
    "Change Password",
    "Address Book",
    "Wishlist",
    "Deactivate Account",
  ];
  return (
    <div className="min-h-screen w-full bg-gray-300">
      <div className="flex flex-col lg:flex-row p-4 md:p-8 gap-6">
        {/* Left Section */}
        <div className="w-full lg:w-72 bg-white shadow-lg rounded-xl p-6 flex-shrink-0">
      <div 
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <h2 className="font-bold text-lg">Account Settings</h2>
        {open ? <FaChevronUp /> : <FaChevronDown />}
      </div>

      {/* Accordion content */}
      {open && (
        <ul className="space-y-4 mt-4 mb-6">
          {items.map((item) => (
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
      )}

      <div className="font-bold text-gray-800 cursor-pointer hover:text-orange-500">
        My Orders &gt;
      </div>
    </div>

        {/* Right Section */}
        <div className="flex-1 bg-white shadow-lg rounded-xl p-6 md:p-8">
          {{
            "Edit Account Info": (
              <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 min-h-[300px]">
                {/* Left Card */}
                <div className="flex-1 bg-gray-50 shadow rounded-xl p-6 md:p-8 space-y-4">
                  <h2 className="font-bold text-2xl">Account Info</h2>
                  <input
                    type="text"
                    placeholder="Guest"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                  <input
                    type="text"
                    placeholder="Enter the number"
                    className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                  />
                </div>

                {/* Right Card */}
                <div className="flex justify-center items-center bg-gray-50 shadow rounded-xl p-6 h-72 md:h-[370px]">
                  <img
                    src="https://via.placeholder.com/180"
                    alt="Profile"
                    className="rounded-full w-36 h-36 md:w-40 md:h-40 border-4 border-orange-500"
                  />
                </div>
              </div>
            ),

            "Change Password": (
              <div className="flex flex-col gap-4 mt-8 max-w-md mx-auto">
                <span className="text-xs font-semibold text-gray-700">
                  New Password *
                </span>
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                />
                <span className="text-xs font-semibold text-gray-700">
                  Confirm Password *
                </span>
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500"
                />
              </div>
            ),

            "Address Book": (
              <div className="flex justify-center py-6 px-2 md:px-4 ">
                <div className="w-full max-w-4xl p-4 md:p-8 rounded-2xl shadow-lg ">
                  <h2 className="text-2xl font-bold mb-4 py-2 px-4 rounded">
                    Address Book
                  </h2>

                  <form className="space-y-6">
                    {/* Responsive Grid */}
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

                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Street / Sector / Village{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Enter street/sector/village"
                        className="w-full p-3 border rounded-lg"
                      />
                    </div>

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
                        <label className="block text-sm font-medium mb-1">
                          Area
                        </label>
                        <input
                          type="text"
                          placeholder="Enter area"
                          className="w-full p-3 border rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          City
                        </label>
                        <input
                          type="text"
                          placeholder="Enter city"
                          className="w-full p-3 border rounded-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          State
                        </label>
                        <input
                          type="text"
                          placeholder="Enter state"
                          className="w-full p-3 border rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-1">
                          Country
                        </label>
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
                    <div className="flex flex-col md:flex-row gap-4 md:gap-12 items-start md:items-center">
                      <span className="text-sm font-medium">Use this address as:</span>
                      {["Home", "Office", "Others"].map((type) => (
                        <label key={type} className="flex items-center gap-2">
                          <input type="radio" name="addressType" value={type} className="w-4 h-4" />
                          {type}
                        </label>
                      ))}
                    </div>

                    <button
                      type="submit"
                      className="w-full md:w-40 py-2 mt-4 mx-auto block bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700"
                    >
                      Save Address
                    </button>
                  </form>
                </div>
              </div>
            ),

            "Wishlist": (
              <div className="flex items-center justify-center min-h-[200px] md:min-h-[300px]">
                Wishlist Empty
              </div>
            ),

            "Deactivate Account": (
              <div className="w-full">
                {/* Wrapper */}
                <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 p-4 md:p-6">
                  {/* Left Card */}
                  <div className="flex-1 bg-gray-100 rounded-xl p-4 md:p-6 shadow-md flex flex-col justify-between">
                    <p className="text-gray-700 text-base mb-3">
                      When you deactivate your account:
                    </p>
                    <ul className="list-disc text-sm md:text-base text-gray-600 pl-5 space-y-2 md:space-y-3">
                      <li>You are logged out of your Poorvika Account</li>
                      <li>Your public profile is no longer visible</li>
                      <li>Reviews remain visible, profile info shown as unavailable</li>
                      <li>Wishlist items are no longer accessible</li>
                      <li>You will be unsubscribed from promotional emails</li>
                      <li>Your account data is retained for reactivation</li>
                    </ul>

                    <p className="text-sm text-gray-600 mt-4">
                      <span className="font-semibold">Reactivate:</span> Log in with your email or mobile and password.
                    </p>
                  </div>

                  {/* Right Card */}
                  <div className="flex-1 bg-white rounded-xl p-4 md:p-6 shadow-md flex flex-col gap-4">
                    <input
                      type="text"
                      placeholder="Mobile Number"
                      className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
                    />
                    <input
                      type="password"
                      placeholder="Enter Password"
                      className="w-full border rounded-lg px-3 py-3 focus:outline-none focus:ring-2 focus:ring-red-400"
                    />
                    <button className="w-full bg-red-500 text-white font-bold py-3 rounded-lg hover:bg-red-600">
                      Deactivate
                    </button>
                  </div>
                </div>
              </div>
            ),
          }[activeLeft] || null}
        </div>
      </div>
    </div>
  );
};

export default All_Order_Page;
