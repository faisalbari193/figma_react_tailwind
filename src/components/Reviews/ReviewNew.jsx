import React, { useRef } from "react";
import quote from "../../assets/images/quote.png";
import { FaStar } from "react-icons/fa6";
import {
  IoIosArrowDropleftCircle,
  IoIosArrowDroprightCircle,
} from "react-icons/io";
import person1 from "../../assets/images/Ellipse_31.png";
import person2 from "../../assets/images/Ellipse_33.png";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ReviewsNew = () => {
  const sliderRef = useRef(null);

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

  const prevSlide = () => sliderRef.current?.slickPrev();
  const nextSlide = () => sliderRef.current?.slickNext();

  return (
    <section className="container pt-26.5">
      <h2 className="text-center font-inter font-bold text-[45px] pb-50.5">
        Some Client Reviews
      </h2>

      <div className="relative">
        {/* Custom Arrows */}
        <IoIosArrowDropleftCircle
          onClick={prevSlide}
          className="w-10 h-10 text-[#4756DF] absolute top-1/2 -left-12 -translate-y-1/2 cursor-pointer z-10"
        />

        <IoIosArrowDroprightCircle
          onClick={nextSlide}
          className="w-10 h-10 text-[#4756DF] absolute top-1/2 -right-12 -translate-y-1/2 cursor-pointer z-10"
        />

        {/* Slider */}
        <Slider ref={sliderRef} {...settings}>
          <div className="px-3">
            <Card img={person1} />
          </div>
          <div className="px-3">
            <Card img={person1} />
          </div>
          <div className="px-3">
            <Card img={person2} />
          </div>
          <div className="px-3">
            <Card img={person1} />
          </div>
        </Slider>
      </div>
    </section>
  );
};

// Individual Card
const Card = ({ img }) => (
  <div className="max-w-106 py-13.5 px-14.75 rounded-[30px] bg-white shadow">
    <img src={quote} alt="quote" />
    <p className="pt-5 pb-5 font-inter text-[16px] leading-6.5 text-[#7B7B7B]">
      I had a good experience while using this app, what fascinated me was the
      live tracking feature.
    </p>
    <div className="flex text-[#F9BD2C] pb-7.5 gap-1.25">
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStar />
      <FaStar />
    </div>
    <div className="flex gap-5.5 items-center">
      <img src={img} alt="person" />
      <div>
        <h4 className="font-bold">Eric Drake</h4>
        <p className="text-sm text-gray-500">Digital Marketer</p>
      </div>
    </div>
  </div>
);

export default ReviewsNew;
