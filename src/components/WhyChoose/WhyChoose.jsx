import React from "react";
import why from "../../assets/images/why.jpg";
import why1 from "../../assets/images/why1.png";
import why2 from "../../assets/images/why2.png";
const WhyChoose = () => {
  return (
    <>
      <section className="mt-10 lg:mt-0">
        <div className="container">
          {/* heading */}
          <div className="text-center  lg:pt-37.5 lg:pb-32.5">
            <h2 className="max-w-125 mx-auto font-inter font-bold text-[27px] lg:text-[45px] text-[#151515]">
              Why You Should Choose Agency
            </h2>
            <p className="max-w-200.5 mx-auto font-inter text-sm lg:text-[16px] text-[#6B6B6B] pt-4">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration in some form, by
              injected humour, or randomized words which don't look even
              slightly believable.
            </p>
          </div>
          {/* content */}
          <div className="flex flex-col-reverse lg:flex-row gap-16 lg:gap-26.25 items-center">
            <div className="w-full lg:w-[64%] grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-12 lg:gap-x-35 lg:gap-y-23.75">
              <div>
                <img src={why1} alt="" />

                <h3 className="pt-5 pb-2 font-inter font-bold text-xl lg:text-[25px] text-[#151515]">
                  Innovative Ideas
                </h3>
                <p className="font-inter font-normal text-sm lg:text-[16px] text-[#737373] leading-6.5">
                  Because each project is different, we adapt to your business
                  model.
                </p>
              </div>
              <div>
                <img src={why1} alt="" />
                <h3 className="pt-5 pb-2 font-inter font-bold text-xl lg:text-[25px] text-[#151515]">
                  Innovative Ideas
                </h3>
                <p className="font-inter font-normal text-sm lg:text-[16px] text-[#737373] leading-6.5">
                  Because each project is different, we adapt to your business
                  model.
                </p>
              </div>
              <div>
                <img src={why2} alt="" />

                <h3 className="pt-5 pb-2 font-inter font-bold text-xl lg:text-[25px] text-[#151515]">
                  Innovative Ideas
                </h3>
                <p className="font-inter font-normal text-sm lg:text-[16px] text-[#737373] leading-6.5">
                  Because each project is different, we adapt to your business
                  model.
                </p>
              </div>
              <div>
                <img src={why2} alt="" />

                <h3 className="pt-5 pb-2 font-inter font-bold text-xl lg:text-[25px] text-[#151515]">
                  Innovative Ideas
                </h3>
                <p className="font-inter font-normal text-sm lg:text-[16px] text-[#737373] leading-6.5">
                  Because each project is different, we adapt to your business
                  model.
                </p>
              </div>
            </div>
            <div className="w-full lg:w-[31%] mt-10 lg:mt-0 ">
              <img src={why} alt="" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default WhyChoose;
