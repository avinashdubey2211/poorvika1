
// import React from "react";
// import Box from "@mui/material/Box";
// import Modal from "@mui/material/Modal";

// const style = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   width: "95%",         // mobile ke liye width
//   maxWidth: 800,        // desktop ke liye max width
//   bgcolor: "background.paper",
//   boxShadow: 24,
//   p: 2,
//   maxHeight: "95vh",
//   overflowY: "auto",
//   borderRadius: "8px",
// };

// export default function SignModal({ open, handleClose }) {
//   return (
//     <Modal open={open} onClose={handleClose}>
//       <Box sx={style}>
//         <div className="flex flex-col md:flex-row w-full">
//           {/* Left Section */}
//           <div className="md:w-1/2 w-full flex items-center justify-center p-2">
//             <img
//               className="w-full h-auto max-h-[50vh] md:max-h-[80vh] object-contain"
//               src="https://img.poorvika.com//login-img.jpeg"
//               alt="Sign In"
//             />
//           </div>

//           {/* Right Section */}
//           <div className="md:w-1/2 w-full flex flex-col items-center justify-center px-4 py-6">
//             <h1 className="text-2xl md:text-3xl font-semibold mb-2 text-center">
//               Sign In
//             </h1>
//             <p className="text-gray-600 font-bold mb-6 text-center text-sm md:text-base">
//               To access your Order easily
//             </p>

            // <input
            //   type="text"
            //   placeholder="Email or Phone"
            //   className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
            // />

            // <input
            //   type="password"
            //   placeholder="Password"
            //   className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
            // />

//             <div className="w-full max-w-sm text-right mb-3">
//               <a href="#" className="text-sm text-orange-600 hover:underline">
//                 Forgot Password?
//               </a>
//             </div>

//             <button className="w-full max-w-sm bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition text-sm md:text-base">
//               Login
//             </button>

//             <p className="mt-3 text-sm md:text-base text-gray-700 text-center">
//               Don’t have an account?{" "}
//               <a
//                 href="#"
//                 className="text-orange-600 font-semibold hover:underline"
//               >
//                 Sign Up
//               </a>
//             </p>
//           </div>
//         </div>
//       </Box>
//     </Modal>
//   );
// }


// import React, { useState } from "react";
// import Box from "@mui/material/Box";
// import Modal from "@mui/material/Modal";

// const style = {
//   position: "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   width: "95%",
//   maxWidth: 800,
//   bgcolor: "background.paper",
//   boxShadow: 24,
//   p: 2,
//   maxHeight: "95vh",
//   overflowY: "auto",
//   borderRadius: "8px",
// };

// export default function SignModal({ open, handleClose }) {
//   const [isSignUp, setIsSignUp] = useState(false);

//   return (
//     <Modal open={open} onClose={handleClose}>
//       <Box sx={style}>
//         <div className="flex flex-col md:flex-row w-full">
//           {/* Left Section */}
//           <div className="md:w-1/2 w-full flex items-center justify-center p-2">
//             <img
//               className="w-full h-auto max-h-[50vh] md:max-h-[80vh] object-contain"
//               src="https://img.poorvika.com//login-img.jpeg"
//               alt={isSignUp ? "Sign Up" : "Sign In"}
//             />
//           </div>

//           {/* Right Section */}
//           <div className="md:w-1/2 w-full flex flex-col items-center justify-center px-4 py-6">
//             <h1 className="text-2xl md:text-3xl font-semibold mb-2 text-center">
//               {isSignUp ? "Sign Up" : "Sign In"}
//             </h1>
//             <p className="text-gray-600 font-bold mb-6 text-center text-sm md:text-base">
//               {isSignUp
//                 ? "Create a new account"
//                 : "To access your orders easily"}
//             </p>

//             <input
//               type="text"
//               placeholder="Email or Phone"
//               className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
//             />

//             {isSignUp && (
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
//               />
//             )}

//             <input
//               type="password"
//               placeholder="Password"
//               className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
//             />

//             {isSignUp && (
//               <input
//                 type="password"
//                 placeholder="Confirm Password"
//                 className="w-full max-w-sm px-4 py-2 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm md:text-base"
//               />
//             )}

//             {!isSignUp && (
//               <div className="w-full max-w-sm text-right mb-3">
//                 <a href="#" className="text-sm text-orange-600 hover:underline">
//                   Forgot Password?
//                 </a>
//               </div>
//             )}

//             <button className="w-full max-w-sm bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition text-sm md:text-base">
//               {isSignUp ? "Register" : "Login"}
//             </button>

//             <p className="mt-3 text-sm md:text-base text-gray-700 text-center">
//               {isSignUp ? "Already have an account?" : "Don’t have an account?"}{" "}
//               <a
//                 href="#"
//                 onClick={() => setIsSignUp(!isSignUp)}
//                 className="text-orange-600 font-semibold hover:underline"
//               >
//                 {isSignUp ? "Sign In" : "Sign Up"}
//               </a>
//             </p>
//           </div>
//         </div>
//       </Box>
//     </Modal>
//   );
// }



import React, { useState } from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import { useNavigate } from "react-router-dom";



const style = {
  position: "absolute",
  top: "48%",
  left: "83%",
  transform: "translate(-50%, -50%)",
  width: "95%",
  maxWidth: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 3,
  borderRadius: "12px",
};

// export default function SignModal({ open, handleClose }) {
//     const navigate = useNavigate();

//   const accountItems = [
//     { label: "My Orders", path: "/all_order_page" },
//     { label: "Wishlist & Saved", path: "/wishlist" },

//     { label: "Saved Address", path: "/address" },
//     { label: "Contact Us" },
//     { label: "Account Settings" },
//     { label: "Logout" },
//   ];
//   return (
//     <Modal open={open} onClose={handleClose}>
//       <Box sx={style}>
//          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
//       <div className="bg-white w-[95%] max-w-md rounded-xl shadow-lg p-6 relative">
//         {/* Close Button */}
//         <button
//           onClick={handleClose}
//           className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
//         >
//           ✕
//         </button>

//         <h2 className="text-xl font-semibold mb-4">Account</h2>

//              <ul>
//           {accountItems.map((item, index) => (
//             <li key={index}>
//               <button
//                 onClick={() => {
//                   handleClose(); // Close modal first
//                   if (item.path) navigate(item.path); // Navigate if path exists
//                   else console.log(item.label);
//                 }}
//                 className="w-full text-left py-3 hover:bg-gray-100 rounded-md px-2"
//               >
//                 {item.label}
//               </button>
//               {index !== accountItems.length - 1 && (
//                 <hr className="border-gray-200 my-1" />
//               )}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
       
//       </Box>
//     </Modal>
//   );
// }
export default function SignModal({ open, handleClose }) {
  const navigate = useNavigate();

  const accountItems = [
    { label: "My Orders", path: "/all_order_page" },
    { label: "Wishlist & Saved", path: "/wishlist" },
    { label: "Saved Address", path: "/address" },
    { label: "Contact Us", path: "/contact" },
  { label: "Account Settings", path: "/account" }, // removed space
    { label: "Logout" },
  ];

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white w-[95%] max-w-md rounded-xl shadow-lg p-6 relative">
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold mb-4">Account</h2>

            <ul>
              {accountItems.map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => {
                      handleClose(); // Close modal first
                      if (item.path) navigate(item.path); // Navigate if path exists
                      else console.log(item.label);
                    }}
                    className="w-full text-left py-3 hover:bg-gray-100 rounded-md px-2"
                  >
                    {item.label}
                  </button>

                  {/* Normal divider between items */}
                  {index !== accountItems.length - 1 && (
                    <hr className="border-gray-200 my-1" />
                  )}

                  {/* Extra divider after "Saved Address" */}
                  {item.label === "Saved Address" && (
                    <hr className="border-gray-800 my-2" />
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Box>
    </Modal>
  );
}
