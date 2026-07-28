
import React from "react";
import Slider from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import teamBg from "../assets/images/Team-bg.jpg";
import devices from "../assets/images/devices.png";

import team1 from "../assets/images/team1.jpg";
import team2 from "../assets/images/team2.jpg";
import team3 from "../assets/images/team3.jpg";
import team4 from "../assets/images/team4.jpg";

import {
  FaFacebookF,
  FaTwitter,
  FaRss,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

const ReactSlider = Slider.default || Slider;

// Custom Arrows with negative offsets to push them out to the screen edges
function NextArrow(props) {
  const { onClick } = props;
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute -right-12 lg:-right-20 top-1/2 -translate-y-1/2 z-40 w-[45px] h-[75px] bg-[#1a202c] hover:bg-[#39c3cc] border-l border-t border-b border-white/20 rounded-l-md flex items-center justify-center cursor-pointer active:bg-[#1a202c] focus:outline-none focus:ring-0 select-none transition-all duration-300 shadow-2xl"
      aria-label="Next"
    >
      <FaChevronRight className="text-white text-lg" />
    </button>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <button
      type="button"
      onClick={onClick}
      className="absolute -left-12 lg:-left-20 top-1/2 -translate-y-1/2 z-40 w-[45px] h-[75px] bg-[#1a202c] hover:bg-[#39c3cc] border-r border-t border-b border-white/20 rounded-r-md flex items-center justify-center cursor-pointer active:bg-[#1a202c] focus:outline-none focus:ring-0 select-none transition-all duration-300 shadow-2xl"
      aria-label="Previous"
    >
      <FaChevronLeft className="text-white text-lg" />
    </button>
  );
}

function Team() {
  const teamMembers = [
    { id: 1, image: team1, name: "Owen Miller", role: "developer" },
    { id: 2, image: team2, name: "Mike William", role: "developer" },
    { id: 3, image: team3, name: "Besim Dauti", role: "developer" },
    { id: 4, image: team4, name: "Faton Avdiu", role: "developer" },
    { id: 5, image: team1, name: "Owen Miller", role: "developer" },
    { id: 6, image: team2, name: "Mike William", role: "developer" },
    { id: 7, image: team3, name: "Besim Dauti", role: "developer" },
    { id: 8, image: team4, name: "Faton Avdiu", role: "developer" },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 4,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <>
      {/* Devices Section */}
      <section id="team" className="bg-white pt-0 pb-0 -mb-20 relative z-20">
        <div className="max-w-[1050px] mx-auto flex justify-center px-4">
          <img src={devices} alt="Devices" className="w-full max-w-[900px] h-auto" />
        </div>
      </section>

      {/* Team Section */}
      <section className="relative pt-36 pb-24 overflow-x-clip w-full">
        {/* Background Image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${teamBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(3px)",
            transform: "scale(1.05)",
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-[#2b313f]/70" />

        {/* Content Container */}
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-12">
          <h2
            className="text-center text-white hover:text-[#39c3cc] text-3xl md:text-[45px] font-bold tracking-wide transition-colors duration-300 ease-in-out cursor-pointer"
            style={{ fontFamily: "Courier New, monospace" }}
          >
            MEET THE TEAM
          </h2>

          <p
            className="text-center text-white text-base md:text-[18px] mb-12"
            style={{ fontFamily: "Courier New, monospace" }}
          >
            This is Photoshop's version of Lorem Ipsum. Proin gravida
          </p>

          {/* Slider Wrapper */}
          <div className="relative">
            <ReactSlider {...settings}>
              {teamMembers.map((member) => (
                <div key={member.id} className="px-3 py-2">
                  <div className="bg-white shadow-lg rounded-sm overflow-hidden group">
                    <div className="overflow-hidden">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-[240px] object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                      />
                    </div>

                    <div className="bg-[#1f232d] p-5">
                      <h5
                        className="text-white hover:text-[#39c3cc] text-xl font-bold cursor-pointer transition-colors duration-300 ease-in-out"
                        style={{ fontFamily: "Courier New, monospace" }}
                      >
                        {member.name}
                      </h5>

                      <span
                        className="text-[#aaa] hover:text-white capitalize transition-colors duration-300 ease-in-out cursor-pointer inline-block mt-1"
                        style={{ fontFamily: "Courier New, monospace" }}
                      >
                        {member.role}
                      </span>
                    </div>

                    <div className="bg-[#39c3cc] p-[18px] flex gap-3">
                      <a
                        href="#facebook"
                        className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-[#39c3cc] transition-all duration-300 ease-in-out"
                        aria-label="Facebook"
                      >
                        <FaFacebookF size={14} />
                      </a>

                      <a
                        href="#twitter"
                        className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-[#39c3cc] transition-all duration-300 ease-in-out"
                        aria-label="Twitter"
                      >
                        <FaTwitter size={14} />
                      </a>

                      <a
                        href="#rss"
                        className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-white hover:bg-white hover:text-[#39c3cc] transition-all duration-300 ease-in-out"
                        aria-label="RSS"
                      >
                        <FaRss size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </ReactSlider>
          </div>
        </div>
      </section>
    </>
  );
}

export default Team;