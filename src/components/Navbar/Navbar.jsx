import React, { useState } from "react";
import logo from "../../assets/images/logo.png";
import CommonBtn from "../Common/CommonBtn";
import { GiHamburgerMenu } from "react-icons/gi";
import { ImCross } from "react-icons/im";
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="mt-5 md:mt-12.5 items-center absolute top-0 left-0 w-full z-10">
      <div className="container">
        <div className="flex justify-between">
          <div className="logo w-2/5 md:w-[20%]">
            <img src={logo} alt="" />
          </div>
          <div className="menu w-[60%] hidden md:block">
            <ul className="flex gap-10 justify-center">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Services</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </div>
          <div className="btn text-end ">
            <CommonBtn
              text="Contact"
              className=" hidden md:block bg-[#6A4DF4]"
            />
            {isOpen ? (
              <ImCross
                className="block md:hidden text-[30px] absolute top-2 right-2.5"
                onClick={() => setIsOpen(false)}
              />
            ) : (
              <GiHamburgerMenu
                className="block md:hidden text-[30px] absolute top-2 right-2.5"
                onClick={() => setIsOpen(true)}
              />
            )}
          </div>
          {/* mobile menu */}
          <div
            className={`menu w-full md:hidden absolute top-[130%]  z-10  duration-500 ${isOpen ? "left-0" : "-left-full"}`}
          >
            <ul className="flex flex-col gap-5 md:gap-10 text-center text-white p-3 justify-center bg-[#6A4DF4]">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Services</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
// import React, { useState } from "react";
// import logo from "../../assets/images/logo.png";
// import CommonBtn from "../Common/CommonBtn";
// import { GiHamburgerMenu } from "react-icons/gi";
// import { ImCross } from "react-icons/im";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="mt-5 md:mt-12.5 items-center fixed top-0 left-0 w-full z-50 bg-transparent">
//       <div className="container">
//         <div className="flex justify-between items-center relative">
//           {/* Logo */}
//           <div className="logo w-2/5 md:w-[20%]">
//             <img src={logo} alt="logo" />
//           </div>

//           {/* Desktop Menu */}
//           <div className="menu w-[60%] hidden md:block">
//             <ul className="flex gap-10 justify-center text-white">
//               <li>
//                 <a href="#">Home</a>
//               </li>
//               <li>
//                 <a href="#">About</a>
//               </li>
//               <li>
//                 <a href="#">Services</a>
//               </li>
//               <li>
//                 <a href="#">Careers</a>
//               </li>
//               <li>
//                 <a href="#">Contact</a>
//               </li>
//             </ul>
//           </div>

//           {/* Button + Hamburger */}
//           <div className="btn text-end">
//             <CommonBtn
//               text="Contact"
//               className="hidden md:block bg-[#6A4DF4]"
//             />

//             {isOpen ? (
//               <ImCross
//                 className="block md:hidden text-[30px] absolute top-2 right-2.5 text-white"
//                 onClick={() => setIsOpen(false)}
//               />
//             ) : (
//               <GiHamburgerMenu
//                 className="block md:hidden text-[30px] absolute top-2 right-2.5 text-white"
//                 onClick={() => setIsOpen(true)}
//               />
//             )}
//           </div>

//           {/* ======= MOBILE MENU (FIXED VERSION) ======= */}
//           <div
//             className={`menu w-full md:hidden absolute left-0 top-full z-40 duration-500 ${
//               isOpen
//                 ? "translate-y-0 opacity-100"
//                 : "-translate-y-10 opacity-0 pointer-events-none"
//             }`}
//           >
//             <ul className="flex flex-col gap-5 text-center text-white p-5 bg-[#6A4DF4] rounded-b-lg shadow-lg">
//               <li>
//                 <a href="#" onClick={() => setIsOpen(false)}>
//                   Home
//                 </a>
//               </li>
//               <li>
//                 <a href="#" onClick={() => setIsOpen(false)}>
//                   About
//                 </a>
//               </li>
//               <li>
//                 <a href="#" onClick={() => setIsOpen(false)}>
//                   Services
//                 </a>
//               </li>
//               <li>
//                 <a href="#" onClick={() => setIsOpen(false)}>
//                   Careers
//                 </a>
//               </li>
//               <li>
//                 <a href="#" onClick={() => setIsOpen(false)}>
//                   Contact
//                 </a>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
// import React, { useState } from "react";
// import logo from "../../assets/images/logo.png";
// import CommonBtn from "../Common/CommonBtn";
// import { GiHamburgerMenu } from "react-icons/gi";
// import { ImCross } from "react-icons/im";

// const Navbar = ({ isOpen, setIsOpen }) => {
//   return (
//     <nav className="mt-5 md:mt-12.5 items-center fixed top-0 left-0 w-full z-50 bg-transparent">
//       <div className="container">
//         <div className="flex justify-between items-center relative">
//           {/* Logo */}
//           <div className="logo w-2/5 md:w-[20%]">
//             <img src={logo} alt="logo" />
//           </div>

//           {/* Desktop Menu */}
//           <div className="menu w-[60%] hidden md:block">
//             <ul className="flex gap-10 justify-center text-white">
//               <li>
//                 <a href="#">Home</a>
//               </li>
//               <li>
//                 <a href="#">About</a>
//               </li>
//               <li>
//                 <a href="#">Services</a>
//               </li>
//               <li>
//                 <a href="#">Careers</a>
//               </li>
//               <li>
//                 <a href="#">Contact</a>
//               </li>
//             </ul>
//           </div>

//           {/* Button + Hamburger */}
//           <div className="btn text-end">
//             <CommonBtn
//               text="Contact"
//               className="hidden md:block bg-[#6A4DF4]"
//             />

//             {isOpen ? (
//               <ImCross
//                 className="block md:hidden text-[30px] absolute top-2 right-2.5 text-white"
//                 onClick={() => setIsOpen(false)}
//               />
//             ) : (
//               <GiHamburgerMenu
//                 className="block md:hidden text-[30px] absolute top-2 right-2.5 text-white"
//                 onClick={() => setIsOpen(true)}
//               />
//             )}
//           </div>

//           {/* ======= MOBILE MENU ======= */}
//           <div
//             className={`menu w-full md:hidden absolute left-0 top-full z-40 duration-500 ${
//               isOpen
//                 ? "translate-y-0 opacity-100"
//                 : "-translate-y-10 opacity-0 pointer-events-none"
//             }`}
//           >
//             <ul className="flex flex-col gap-5 text-center text-white p-5 bg-[#6A4DF4] rounded-b-lg shadow-lg">
//               <li>
//                 <a href="#" onClick={() => setIsOpen(false)}>
//                   Home
//                 </a>
//               </li>
//               <li>
//                 <a href="#" onClick={() => setIsOpen(false)}>
//                   About
//                 </a>
//               </li>
//               <li>
//                 <a href="#" onClick={() => setIsOpen(false)}>
//                   Services
//                 </a>
//               </li>
//               <li>
//                 <a href="#" onClick={() => setIsOpen(false)}>
//                   Careers
//                 </a>
//               </li>
//               <li>
//                 <a href="#" onClick={() => setIsOpen(false)}>
//                   Contact
//                 </a>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
