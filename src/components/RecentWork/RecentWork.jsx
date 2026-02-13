import React from "react";
import w1 from "../../assets/images/w1.jpg";
import w2 from "../../assets/images/w2.png";
import w3 from "../../assets/images/w3.png";
import w4 from "../../assets/images/w4.png";
import w5 from "../../assets/images/w5.png";
import w6 from "../../assets//images/w6.png";

const RecentWork = () => {
  return (
    <>
      <section className="bg-[rgb(243,243,243)]">
        <div className="container px-4 mx-auto">
          {/* Heading */}
          <div className="max-w-155 mx-auto pt-20 sm:pt-37.5 pb-16 sm:pb-26.5 text-center">
            <h3 className="font-inter font-bold text-3xl sm:text-4xl lg:text-[45px] text-[#151515] pb-4">
              Our Recent Work
            </h3>
            <p className="font-inter font-normal text-sm sm:text-[16px] text-[#737373]">
              There are many variations of passages of Lorem Ipsum available,
              but themajority have suffered alteration in some form.
            </p>
          </div>

          {/* Recent Work Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-20 sm:pb-37.5">
            <div className="bg-white rounded-[20px] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl active:scale-95">
              <img src={w1} alt="" className="rounded-t-[20px] w-full" />
              <div className="text-center px-6 sm:px-10.5 py-6 sm:py-7.5">
                <h3 className="font-inter font-bold text-lg sm:text-[20px] text-[#151515] pb-2.5">
                  Task Management App
                </h3>
                <p className="font-inter font-normal text-sm sm:text-[16px] text-[#737373] leading-6.5">
                  This is a task management application that can help you be
                  more
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[20px] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl active:scale-95">
              <img src={w2} alt="" className="rounded-t-[20px] w-full" />
              <div className="text-center px-6 sm:px-10.5 py-6 sm:py-7.5">
                <h3 className="font-inter font-bold text-lg sm:text-[20px] text-[#151515] pb-2.5">
                  Task Management App
                </h3>
                <p className="font-inter font-normal text-sm sm:text-[16px] text-[#737373] leading-6.5">
                  This is a task management application that can help you be
                  more
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[20px] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl active:scale-95">
              <img src={w3} alt="" className="rounded-t-[20px] w-full" />
              <div className="text-center px-6 sm:px-10.5 py-6 sm:py-7.5">
                <h3 className="font-inter font-bold text-lg sm:text-[20px] text-[#151515] pb-2.5">
                  Task Management App
                </h3>
                <p className="font-inter font-normal text-sm sm:text-[16px] text-[#737373] leading-6.5">
                  This is a task management application that can help you be
                  more
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[20px] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl active:scale-95">
              <img src={w4} alt="" className="rounded-t-[20px] w-full" />
              <div className="text-center px-6 sm:px-10.5 py-6 sm:py-7.5">
                <h3 className="font-inter font-bold text-lg sm:text-[20px] text-[#151515] pb-2.5">
                  Task Management App
                </h3>
                <p className="font-inter font-normal text-sm sm:text-[16px] text-[#737373] leading-6.5">
                  This is a task management application that can help you be
                  more
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[20px] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl active:scale-95">
              <img src={w5} alt="" className="rounded-t-[20px] w-full" />
              <div className="text-center px-6 sm:px-10.5 py-6 sm:py-7.5">
                <h3 className="font-inter font-bold text-lg sm:text-[20px] text-[#151515] pb-2.5">
                  Task Management App
                </h3>
                <p className="font-inter font-normal text-sm sm:text-[16px] text-[#737373] leading-6.5">
                  This is a task management application that can help you be
                  more
                </p>
              </div>
            </div>

            <div className="bg-white rounded-[20px] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl active:scale-95">
              <img src={w6} alt="" className="rounded-t-[20px] w-full" />
              <div className="text-center px-6 sm:px-10.5 py-6 sm:py-7.5">
                <h3 className="font-inter font-bold text-lg sm:text-[20px] text-[#151515] pb-2.5">
                  Task Management App
                </h3>
                <p className="font-inter font-normal text-sm sm:text-[16px] text-[#737373] leading-6.5">
                  This is a task management application that can help you be
                  more
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default RecentWork;
