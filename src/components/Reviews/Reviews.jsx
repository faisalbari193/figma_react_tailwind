import React, { useRef } from "react";
import quote from "../../assets/images/quote.png";
import { FaStar } from "react-icons/fa6";
import { IoIosArrowDropleftCircle } from "react-icons/io";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import person1 from "../../assets//images/Ellipse_31.png";
import person2 from "../../assets/images/Ellipse_33.png";
import Slider from "react-slick";

const Reviews = () => {
  const sliderRef = useRef(null);

  const prevSlide = () => sliderRef.current?.slickPrev();
  const nextSlide = () => sliderRef.current?.slickNext();

  const settings = {
    dots: false,
    infinite: true,
    speed: 800,
    slidesToShow: 3, // 3 cards at once
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false, // custom arrows
  };
  return (
    <>
      <section className="container pt-26.5 pb-56.75">
        {/* heading part */}
        <h2 className="text-center font-inter font-bold text-[45px] pb-50.5">
          Some Client Reviews
        </h2>
        {/* reviews part */}

        <div className="max-w-full relative">
          <IoIosArrowDropleftCircle
            onClick={prevSlide}
            className="w-10 h-10 text-[#4756DF] absolute top-1/2 left-0 -translate-y-1/2 cursor-pointer z-10"
          />
          <Slider ref={sliderRef} {...settings}>
            <div className="px-3">
              <div className="max-w-106 py-13.5 px-14.75 rounded-[30px]">
                <img src={quote} alt="" />
                <p className="pt-5 pb-5 font-inter font-normal text-[16px] leading-6.5 text-[#7B7B7B]">
                  I had a good experience while using this app, what fascinated
                  me was the live tracking feature There are many variations of
                  passages of Lorem Ipsum available, but the majority.
                </p>
                <div className="flex text-[#F9BD2C] pb-7.5 gap-1.25">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
                <div className="flex gap-5.5">
                  <img src={person1} alt="" />
                  <div>
                    <h4>Eric Drake</h4>
                    <p>Digital Marketer</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-3">
              <div className="max-w-106 py-13.5 px-14.75 rounded-[30px]">
                <img src={quote} alt="" />
                <p className="pt-5 pb-5 font-inter font-normal text-[16px] leading-6.5 text-[#7B7B7B]">
                  I had a good experience while using this app, what fascinated
                  me was the live tracking feature There are many variations of
                  passages of Lorem Ipsum available, but the majority.
                </p>
                <div className="flex text-[#F9BD2C] pb-7.5 gap-1.25">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
                <div className="flex gap-5.5">
                  <img src={person1} alt="" />
                  <div>
                    <h4>Eric Drake</h4>
                    <p>Digital Marketer</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-3">
              <div className="max-w-106 py-13.5 px-14.75 rounded-[30px]">
                <img src={quote} alt="" />
                <p className="pt-5 pb-5 font-inter font-normal text-[16px] leading-6.5 text-[#7B7B7B]">
                  I had a good experience while using this app, what fascinated
                  me was the live tracking feature There are many variations of
                  passages of Lorem Ipsum available, but the majority.
                </p>
                <div className="flex text-[#F9BD2C] pb-7.5 gap-1.25">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
                <div className="flex gap-5.5">
                  <img src={person2} alt="" />
                  <div>
                    <h4>Eric Drake</h4>
                    <p>Digital Marketer</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-3">
              <div className="max-w-106 py-13.5 px-14.75 rounded-[30px]">
                <img src={quote} alt="" />
                <p className="pt-5 pb-5 font-inter font-normal text-[16px] leading-6.5 text-[#7B7B7B]">
                  I had a good experience while using this app, what fascinated
                  me was the live tracking feature There are many variations of
                  passages of Lorem Ipsum available, but the majority.
                </p>
                <div className="flex text-[#F9BD2C] pb-7.5 gap-1.25">
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                  <FaStar />
                </div>
                <div className="flex gap-5.5">
                  <img src={person2} alt="" />
                  <div>
                    <h4>Eric Drake</h4>
                    <p>Digital Marketer</p>
                  </div>
                </div>
              </div>
            </div>
          </Slider>
          <IoIosArrowDroprightCircle
            onClick={nextSlide}
            className="w-10 h-10 text-[#4756DF] absolute top-1/2 right-0 -translate-y-1/2 cursor-pointer z-10"
          />
        </div>
      </section>
    </>
  );
};

export default Reviews;
