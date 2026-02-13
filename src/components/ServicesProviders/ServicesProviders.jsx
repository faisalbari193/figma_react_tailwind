import React from "react";
import webDesign from "../../assets/images/web.png";
import uiUx from "../../assets/images/ui_ux.png";
import webDev from "../../assets/images/web_dev.png";
import motion from "../../assets/images/motion.png";
import animation from "../../assets/images/3d.png";
import digitalMarketing from "../../assets/images/digital_marketing.png";

const ServicesProviders = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        {/* heading */}
        <div className="heading text-center">
          <h2 className="font-inter font-bold text-3xl md:text-4xl lg:text-[45px] text-[#151515] pb-5">
            Our Provided Services
          </h2>
          <p className="font-inter font-normal text-[16px] text-[#737373] max-w-152.25 mx-auto">
            There are many variations of passages of Lorem Ipsum available, but
            the majority have suffered alteration in some form.
          </p>
        </div>
        {/* cards */}
        <div className="cards grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-5  lg:pt-12.5">
          <div className=" p-8 lg:pt-20 px-12.25 pb-11.5 bg-white text-center rounded-2xl lg:rounded-[20px]  duration-500  cursor-pointer   hover:shadow-custom ">
            <img src={webDesign} alt="" className="mx-auto" />

            <h3 className="font-inter font-bold text-xl md:text-2xl lg:text-[25px] text-[#151515] pt-6 pb-4 lg:pt-10 lg:pb-5">
              Web Design
            </h3>
            <p className="lg:pt-5 font-inter font-normal text-[16px] text-[#737373] leading-6.5">
              There are many variations of passages of Lorem Ipsum available,
              but themajority have suffered alteration in some form, by injected
              humour, or randomized words which don't look.
            </p>
          </div>
          <div className=" p-8  lg:pt-20 px-12.25 pb-11.5 bg-white text-center rounded-2xl lg:rounded-[20px]  duration-500  cursor-pointer  hover:shadow-custom">
            <img src={uiUx} alt="" className="mx-auto" />

            <h3 className="font-inter font-bold text-xl md:text-2xl lg:text-[25px] text-[#151515] pt-6 pb-4 lg:pt-10 lg:pb-5">
              UI/UX Design
            </h3>
            <p className="lg:pt-5 font-inter font-normal text-[16px] text-[#737373] leading-6.5">
              There are many variations of passages of Lorem Ipsum available,
              but themajority have suffered alteration in some form, by injected
              humour, or randomized words which don't look.
            </p>
          </div>
          <div className=" p-8  lg:pt-20 px-12.25 pb-11.5 bg-white text-center rounded-2xl lg:rounded-[20px]  duration-500  cursor-pointer  hover:shadow-custom">
            <img src={webDev} alt="" className="mx-auto" />

            <h3 className="font-inter font-bold text-xl md:text-2xl lg:text-[25px] text-[#151515] pt-6 pb-4 lg:pt-10 lg:pb-5">
              Web Development
            </h3>
            <p className="lg:pt-5 font-inter font-normal text-[16px] text-[#737373] leading-6.5">
              There are many variations of passages of Lorem Ipsum available,
              but themajority have suffered alteration in some form, by injected
              humour, or randomized words which don't look.
            </p>
          </div>
          <div className=" p-8  lg:pt-20 px-12.25 pb-11.5 bg-white text-center rounded-2xl lg:rounded-[20px]  duration-500  cursor-pointer  hover:shadow-custom">
            <img src={motion} alt="" className="mx-auto" />

            <h3 className="font-inter font-bold text-xl md:text-2xl lg:text-[25px] text-[#151515] pt-6 pb-4 lg:pt-10 lg:pb-5">
              Motion Graphics
            </h3>
            <p className="lg:pt-5 font-inter font-normal text-[16px] text-[#737373] leading-6.5">
              There are many variations of passages of Lorem Ipsum available,
              but themajority have suffered alteration in some form, by injected
              humour, or randomized words which don't look.
            </p>
          </div>
          <div className=" p-8  lg:pt-20 px-12.25 pb-11.5 bg-white text-center rounded-2xl lg:rounded-[20px]  duration-500  cursor-pointer  hover:shadow-custom">
            <img src={animation} alt="" className="mx-auto" />

            <h3 className="font-inter font-bold text-xl md:text-2xl lg:text-[25px] text-[#151515] pt-6 pb-4 lg:pt-10 lg:pb-5">
              Animation
            </h3>
            <p className="lg:pt-5 font-inter font-normal text-[16px] text-[#737373] leading-6.5">
              There are many variations of passages of Lorem Ipsum available,
              but themajority have suffered alteration in some form, by injected
              humour, or randomized words which don't look.
            </p>
          </div>
          <div className=" p-8  lg:pt-20 px-12.25 pb-11.5 bg-white text-center rounded-2xl lg:rounded-[20px]  duration-500  cursor-pointer hover:shadow-custom">
            <img src={digitalMarketing} alt="" className="mx-auto" />

            <h3 className="font-inter font-bold text-xl md:text-2xl lg:text-[25px] text-[#151515] pt-6 pb-4 lg:pt-10 lg:pb-5">
              Digital Marketing
            </h3>
            <p className="lg:pt-5 font-inter font-normal text-[16px] text-[#737373] leading-6.5">
              There are many variations of passages of Lorem Ipsum available,
              but themajority have suffered alteration in some form, by injected
              humour, or randomized words which don't look.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesProviders;
