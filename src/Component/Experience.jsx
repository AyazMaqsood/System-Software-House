import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import Img1 from "../assets/exp-1.jpg";
import Img2 from "../assets/exp-2.jpg";
import Img3 from "../assets/exp-3.jpg";
import Img4 from "../assets/exp-4.jpg";
import Img5 from "../assets/exp-5.jpg";
import Img6 from "../assets/exp-6.jpg";
import Img7 from "../assets/exp-7.jpg";
import Img8 from "../assets/exp-8.jpg";
import Img9 from "../assets/exp-9.jpg";
import Img10 from "../assets/exp-10.jpg";
import Img11 from "../assets/exp-11.jpg";
import Img12 from "../assets/exp-12.jpg";

export default function Experience() {
  const data = [
    Img1,
    Img2,
    Img3,
    Img4,
    Img5,
    Img6,
    Img7,
    Img8,
    Img9,
    Img10,
    Img11,
    Img12,
  ];
  return (
    <div className="exp-cont">
      <div className="row ps-5">
        <div className="col-md-5 mx-5 mt-5 pt-5">
          <h1 className="">
            Translating <br />
            Technology into
            <br />a positive impact
          </h1>
          <p className="mt-4">
            Our approach allows us to deliver exceptional experiences
            <br />
            that drive growth and success for all stakeholders. Let’s rise
            <br />
            to new heights with the power of digital transformation
          </p>
          <button className="mt-3 bg-transparent border-bottom border-warning border-0 border-2 ">
            <a className="text-decoration-none text-warning" href="">
              Learn more <FaArrowRight />
            </a>
          </button>
        </div>
        <div className="col-md-5 ps-5 border-start exp-in2">
          <div className="row mt-5 pt-5">
            <div className="col-md-6">
              <h1 className="" style={{ fontSize: "4rem" }}>
                48+
              </h1>
              <small>
                Years of continual <br />
                excellence
              </small>
            </div>
            <div className="col-md-6">
              <h1 style={{ fontSize: "4rem" }}>7700+</h1>
              <small>
                Change makers driving
                <br />
                revolution
              </small>
            </div>
          </div>
          <div className="row mt-5">
            <div className="col-md-6">
              <h1 style={{ fontSize: "4rem" }}>16+</h1>
              <small>
                Countries with our presence
                <br />
                and clientele
              </small>
            </div>
            <div className="col-md-6">
              <h1 style={{ fontSize: "4rem" }}>300+</h1>
              <small>
                Active clients across the
                <br />
                globe
              </small>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-center exp-head">
        We rethink business growth for you through our collective
        <br />
        experience with strategic partner ecosystem
      </h2>
      <div className="experience-carousel mt-5">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={100}
          slidesPerView={5}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
        >
          {data.map((img, idx) => (
            <SwiperSlide key={idx}>
              <img
                src={img}
                alt={`Slide ${idx + 1}`}
                className="carousel-img"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}
