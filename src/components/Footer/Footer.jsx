// import React from "react";
// import logo from "../../assets//images/footer_logo.png";
// const Footer = () => {
//   return (
//     <>
//       <section className="container">
//         <div className="flex pt-39 pb-12.5 gap-32.75">
//           <div className="max-w-89">
//             <img src={logo} alt="" className="pb-10" />
//             <p className="font-inter font-normal text-[#7B7B7B] text-[16px] leading-6.5 ">
//               I had a good experience while using this app, what fascinated me
//               was the live tracking feature There are many variations of
//               passages of Lorem Ipsum available, but the majority.
//             </p>
//           </div>
//           <div>
//             <h3 className="pb-10 font-inter font-semibold text-[20px]">
//               About
//             </h3>
//             <ul className="font-inter font-normal text-[16px] text-[#7B7B7B] leading-10">
//               <li>About</li>
//               <li>Features</li>
//               <li>News</li>
//               <li>Career</li>
//             </ul>
//           </div>
//           <div>
//             <h3 className="pb-10 font-inter font-semibold text-[20px]">
//               Company
//             </h3>
//             <ul className="font-inter font-normal text-[16px] text-[#7B7B7B] leading-10">
//               <li>Our Team</li>
//               <li>Partner with Us</li>
//               <li>FAQ</li>
//               <li>Blog</li>
//             </ul>
//           </div>
//           <div>
//             <h3 className="pb-10 font-inter font-semibold text-[20px]">
//               Support
//             </h3>
//             <ul className="font-inter font-normal text-[16px] text-[#7B7B7B] leading-10">
//               <li>About</li>
//               <li>Support Center</li>
//               <li>Feedback</li>
//               <li>Contact Us</li>
//               <li>Accessibility</li>
//             </ul>
//           </div>
//           <div>
//             <h3 className="pb-10 font-inter font-semibold text-[20px]">
//               Get in touch
//             </h3>
//             <ul>
//               <li>info@gmail.com</li>
//               <li>+1 234 567 890</li>
//             </ul>
//           </div>
//         </div>
//         <div className="border-t border-[#EAEAEA] py-8.25">
//           <p className="font-inter font-normal text-center text-[#7B7B7B] text-[16px] leading-6.5">
//             © 2023 Your Company. All rights reserved.
//           </p>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Footer;

import React from "react";
import logo from "../../assets//images/footer_logo.png";

const Footer = () => {
  return (
    <>
      <section className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row flex-wrap pt-20 sm:pt-39 pb-10 sm:pb-12.5 gap-12 sm:gap-32.75">
          <div className="max-w-full sm:max-w-89">
            <img src={logo} alt="" className="pb-6 sm:pb-10" />
            <p className="font-inter font-normal text-sm sm:text-[16px] text-[#7B7B7B] leading-6">
              I had a good experience while using this app, what fascinated me
              was the live tracking feature There are many variations of
              passages of Lorem Ipsum available, but the majority.
            </p>
          </div>

          <div>
            <h3 className="pb-6 sm:pb-10 font-inter font-semibold text-lg sm:text-[20px]">
              About
            </h3>
            <ul className="font-inter font-normal text-sm sm:text-[16px] text-[#7B7B7B] leading-8 sm:leading-10">
              <li>About</li>
              <li>Features</li>
              <li>News</li>
              <li>Career</li>
            </ul>
          </div>

          <div>
            <h3 className="pb-6 sm:pb-10 font-inter font-semibold text-lg sm:text-[20px]">
              Company
            </h3>
            <ul className="font-inter font-normal text-sm sm:text-[16px] text-[#7B7B7B] leading-8 sm:leading-10">
              <li>Our Team</li>
              <li>Partner with Us</li>
              <li>FAQ</li>
              <li>Blog</li>
            </ul>
          </div>

          <div>
            <h3 className="pb-6 sm:pb-10 font-inter font-semibold text-lg sm:text-[20px]">
              Support
            </h3>
            <ul className="font-inter font-normal text-sm sm:text-[16px] text-[#7B7B7B] leading-8 sm:leading-10">
              <li>About</li>
              <li>Support Center</li>
              <li>Feedback</li>
              <li>Contact Us</li>
              <li>Accessibility</li>
            </ul>
          </div>

          <div>
            <h3 className="pb-6 sm:pb-10 font-inter font-semibold text-lg sm:text-[20px]">
              Get in touch
            </h3>
            <ul className="font-inter font-normal text-sm sm:text-[16px] text-[#7B7B7B] leading-8 sm:leading-10">
              <li>info@gmail.com</li>
              <li>+1 234 567 890</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#EAEAEA] py-6 sm:py-8.25">
          <p className="font-inter font-normal text-center text-sm sm:text-[16px] text-[#7B7B7B] leading-6">
            © 2023 Your Company. All rights reserved.
          </p>
        </div>
      </section>
    </>
  );
};

export default Footer;
