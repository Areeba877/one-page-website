import { useEffect } from "react";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import { useState } from "react";
import heroBg from "../assets/images/hero-bg.jpg";

function Hero() {
  const slides = [
    {
      title1: "WELCOME TO",
      title2: "ONEPAGER",
      color: "#39c3cc",
      text:
        "We design and develop awesome websites and smart applications, impactfull identities using the latest",
    },
    {
      title1: "WE ARE GREAT",
      title2: "COMPANY",
      color: "#ffffff",
      text:
        "Lorem Ipsum dolor sit amet, consectetur adipsicing slit, sed do eiusmod",
    },
    {
     title1: "ONEPAGER",
     title2: "IS VERY SUITABLE",
     color: "#39c3cc",
     text: 
       "Duis aute irure dolor in reprehenderit in voluptate velit esse, consectetur adipisicing elit.",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(true);

  const nextSlide = () => {
  setAnimate(false);

  setTimeout(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
    setAnimate(true);
  }, 200);
};

 const prevSlide = () => {
  setAnimate(false);

  setTimeout(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    setAnimate(true);
  }, 200);
};

  return (
    <section
       id="home"
      className="relative h-screen bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
      }}
    >
     
     {/* Left Arrow */}
<button
  onClick={prevSlide}
  className="absolute left-10 top-1/2 -translate-y-1/2 z-30 text-white hover:text-[#39c3cc] transition"
>
  <FaAngleLeft size={42} />
</button>

       {/* Right Arrow */}
<button
  onClick={nextSlide}
  className="absolute right-10 top-1/2 -translate-y-1/2 z-30 text-white hover:text-[#39c3cc] transition"
>
  <FaAngleRight size={42} />
</button>

    {/* Hero Content */}
    <div className="relative z-20 h-full flex items-center justify-center pt-16">

  <div className="text-center max-w-[1200px] px-6">
     <h1
     className={`uppercase text-white text-[45px] lg:text-[60px] tracking-[4px] leading-none transition-all duration-700 ${
  animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
}`}

  style={{
    fontFamily: "Courier New",
    fontWeight: 400,
  }}
>
  {current === 0 && (
  <>
    WELCOME TO{" "}
    <span className="font-bold">
      <span className="text-[#39c3cc]">ONE</span>
      <span className="text-white">PAGER</span>
    </span>
  </>
)}

  {current === 1 && (
    <>
      WE ARE GREAT <span className="text-white font-bold">COMPANY</span>
    </>
  )}

  {current === 2 && (
    <>
      <span className="text-[#39c3cc] font-bold">ONE</span>PAGER IS VERY SUITABLE
    </>
  )}
</h1>

    <p
    className={`text-white text-[18px] lg:text-[20px] leading-[27px] max-w-[640px] mx-auto mt-0 transition-all duration-700 ${
  animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
}`}

      style={{
        fontFamily: "Courier New",
      }}
    >
      {slides[current].text}
    </p>

  <button
  className="mt-8 bg-[#2bb6b6] hover:bg-[#249d9d] text-white uppercase px-[32px] py-[14px] -skew-x-12 transition"
>
  <span
    className="block skew-x-12 text-[17px] font-bold"
    style={{ fontFamily: "Courier New" }}
  >
    Learn More
  </span>
</button>
  </div>
</div>

      {/* Dots */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition ${
              current === index ? "bg-[#39c3cc]" : "bg-white/40"
            }`}
          ></button>
        ))}
      </div>

     
    </section>
  );
}

export default Hero;