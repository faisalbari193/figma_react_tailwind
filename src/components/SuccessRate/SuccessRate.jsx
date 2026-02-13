import React from "react";

const SuccessRate = () => {
  return (
    <section className="mt-10 lg:mt-42.75 lg:mb-37.5">
      <div className="container ">
        <div className="flex flex-wrap lg:flex-nowrap gap-6 lg:gap-31 p-8 lg:py-21.5 lg:pl-12.5 lg:pr-9.25 bg-[#E0FFF9] rounded-[20px]">
          <div className="lg:w-[30%]">
            <h4 className="font-inter font-medium text-3xl lg:text-[25px] text-[#6A4DF4] leading-[120%] lg:pb-3.75">
              Our Success
            </h4>
            <h2 className="font-inter font-semibold text-[16px] lg:text-[35px] text-[#333333] ">
              West cost Brand makers-Global Edge
            </h2>
          </div>
          <div className="lg:w-[70%] grid grid-cols-3 gap-5  lg:gap-26">
            <div>
              <h3 className="font-inter font-bold text-[#151515] lg:text-[50px] pb-5 ">
                200+
              </h3>
              <p className="font-inter font-medium lg:text-[20px] leading-[120%] text-[#737373] ">
                Customers Satisfied
              </p>
            </div>
            <div>
              <h3 className="font-inter font-bold text-[#151515] lg:text-[50px] pb-5 ">
                4.5
              </h3>
              <p className="font-inter font-medium lg:text-[20px] leading-[120%] text-[#737373] ">
                200+ Avg rating
              </p>
            </div>
            <div>
              <h3 className="font-inter font-bold text-[#151515] lg:text-[50px] pb-5 ">
                351+
              </h3>
              <p className="font-inter font-medium lg:text-[20px] leading-[120%] text-[#737373] ">
                Project Delivered
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessRate;
