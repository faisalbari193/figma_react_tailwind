import React from "react";
import banner1 from "../../assets/images//banner_1.jpg";
import banner2 from "../../assets/images/banner_2.jpg";
import banner3 from "../../assets/images/banner_3.jpg";
import banner4 from "../../assets/images/banner_4.jpg";
import CommonBtn from "../Common/CommonBtn";
import "slick-carousel/slick/slick.css";
import Slider from "react-slick";
const Banner = () => {
  var settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  return (
    <section className="overflow-hidden">
      <Slider {...settings}>
        <div>
          <div
            style={{ background: `url(${banner1})` }}
            className="banner_item bg-no-repeat! bg-center! bg-cover! "
          >
            <div className="banner_overlay w-full h-full bg-[rgba(0,0,0,0.6)] pt-40 pb-20 lg:pt-78.75 lg:pb-44 ">
              <div className="banner_content max-w-237.5 h-full flex items-center justify-center mx-auto">
                <div className="text-center text-white">
                  <h1 className="font-inter font-bold text-3xl lg:text-[75px] leading-[120%] pb-5 lg:pb-12.75">
                    We Help brands with high quality services
                  </h1>
                  <p className="max-w-155.25 mx-auto font-inter font-normal leading-6.5 pb-10 lg:pb-13.75">
                    There are many variations of passages of Lorem Ipsum
                    available, but themajority have suffered alteration in some
                    form, by injected humour, or randomized words which don't
                    look.
                  </p>
                  <CommonBtn text="Get Started" className="bg-[#6A4DF4]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div
            style={{ background: `url(${banner2})` }}
            className="banner_item bg-no-repeat! bg-center! bg-cover! "
          >
            <div className="banner_overlay w-full h-full bg-[rgba(0,0,0,0.6)] pt-40 pb-20 lg:pt-78.75 lg:pb-44 ">
              <div className="banner_content max-w-237.5 h-full flex items-center justify-center mx-auto">
                <div className="text-center text-white">
                  <h1 className="font-inter font-bold text-3xl lg:text-[75px] leading-[120%] pb-5 lg:pb-12.75">
                    We Help brands with high quality services
                  </h1>
                  <p className="max-w-155.25 mx-auto font-inter font-normal leading-6.5 pb-10 lg:pb-13.75">
                    There are many variations of passages of Lorem Ipsum
                    available, but themajority have suffered alteration in some
                    form, by injected humour, or randomized words which don't
                    look.
                  </p>
                  <CommonBtn text="Get Started" className="bg-[#6A4DF4]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div
            style={{ background: `url(${banner3})` }}
            className="banner_item bg-no-repeat! bg-center! bg-cover! "
          >
            <div className="banner_overlay w-full h-full bg-[rgba(0,0,0,0.6)] pt-40 pb-20 lg:pt-78.75 lg:pb-44 ">
              <div className="banner_content max-w-237.5 h-full flex items-center justify-center mx-auto">
                <div className="text-center text-white">
                  <h1 className="font-inter font-bold text-3xl lg:text-[75px] leading-[120%] pb-5 lg:pb-12.75">
                    We Help brands with high quality services
                  </h1>
                  <p className="max-w-155.25 mx-auto font-inter font-normal leading-6.5 pb-10 lg:pb-13.75">
                    There are many variations of passages of Lorem Ipsum
                    available, but themajority have suffered alteration in some
                    form, by injected humour, or randomized words which don't
                    look.
                  </p>
                  <CommonBtn text="Get Started" className="bg-[#6A4DF4]" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div
            style={{ background: `url(${banner4})` }}
            className="banner_item bg-no-repeat! bg-center! bg-cover! "
          >
            <div className="banner_overlay w-full h-full bg-[rgba(0,0,0,0.6)] pt-40 pb-20 lg:pt-78.75 lg:pb-44 ">
              <div className="banner_content max-w-237.5 h-full flex items-center justify-center mx-auto">
                <div className="text-center text-white">
                  <h1 className="font-inter font-bold text-3xl lg:text-[75px] leading-[120%] pb-5 lg:pb-12.75">
                    We Help brands with high quality services
                  </h1>
                  <p className="max-w-155.25 mx-auto font-inter font-normal leading-6.5 pb-10 lg:pb-13.75">
                    There are many variations of passages of Lorem Ipsum
                    available, but themajority have suffered alteration in some
                    form, by injected humour, or randomized words which don't
                    look.
                  </p>
                  <CommonBtn text="Get Started" className="bg-[#6A4DF4]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Slider>
    </section>
  );
};

export default Banner;
