// import React from "react";
// import Form from "../Common/Form";

// const DoDesign = () => {
//   return (
//     <>
//       <section className="bg-[#F3F3F3]">
//         <div className="container flex gap-36.5 pt-39 pb-36">
//           <div className="w-[50%]">
//             <div className="max-w-131.5 pt-20.75">
//               <h2 className="font-inter font-bold text-[55px] pb-5">
//                 We Do design, Code & Development
//               </h2>
//               <p className="font-inter font-normal text-[#7B7B7B] text-[16px] leading-6.5">
//                 I had a good experience while using this app, what fascinated me
//                 was the live tracking feature There are many variations of
//                 passages of Lorem Ipsum available, but the majority.
//               </p>
//               <p className="font-inter font-normal text-[#7B7B7B] text-[16px] leading-6.5">
//                 There are many variations of passages of Lorem Ipsum available,
//                 but the majority have suffered alteration in some form.
//               </p>
//             </div>
//           </div>
//           <div className="w-[50%] ">
//             <Form className="max-w-134" />
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default DoDesign;

import React from "react";
import Form from "../Common/Form";

const DoDesign = () => {
  return (
    <>
      <section className="bg-[#F3F3F3]">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-12 lg:gap-36.5 pt-20 lg:pt-39 pb-20 lg:pb-36">
          <div className="w-full sm:w-[50%]">
            <div className="max-w-131.5 pt-10 lg:pt-20.75">
              <h2 className="font-inter font-bold text-3xl lg:text-[55px] pb-5 text-center lg:text-left">
                We Do design, Code & Development
              </h2>
              <p className="font-inter font-normal text-[#7B7B7B] text-sm lg:text-[16px] leading-6 lg:leading-6.5 pb-4">
                I had a good experience while using this app, what fascinated me
                was the live tracking feature There are many variations of
                passages of Lorem Ipsum available, but the majority.
              </p>
              <p className="font-inter font-normal text-[#7B7B7B] text-sm lg:text-[16px] leading-6 lg:leading-6.5">
                There are many variations of passages of Lorem Ipsum available,
                but the majority have suffered alteration in some form.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-[50%]">
            <Form className="max-w-full lg:max-w-134" />
          </div>
        </div>
      </section>
    </>
  );
};

export default DoDesign;
