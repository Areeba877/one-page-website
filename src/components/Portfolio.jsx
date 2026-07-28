import { useState } from "react";
import portfolioBg from "../assets/images/portfolio-bg.jpg";
import Masonry from "react-masonry-css";

import img1 from "../assets/images/1.jpg";
import img2 from "../assets/images/2.jpg";
import img3 from "../assets/images/3.jpg";
import img4 from "../assets/images/4.jpg";
import img5 from "../assets/images/5.jpg";
import img6 from "../assets/images/6.jpg";
import img7 from "../assets/images/7.jpg";
import img8 from "../assets/images/8.jpg";
import img9 from "../assets/images/9.jpg";
import img10 from "../assets/images/10.jpg";
import img11 from "../assets/images/11.jpg";

function Portfolio() {
  const [active, setActive] = useState("All");
  const breakpointColumnsObj = {
    default: 4,
    1024: 4,
    768: 3,
    640: 2,
  };

  const portfolioItems = [
    { id: 1, image: img1, category: "Web Design" },
    { id: 2, image: img6, category: "Illustration" },
    { id: 3, image: img2, category: "Photography" },
    { id: 4, image: img8, category: "Web Design" },
    { id: 5, image: img3, category: "Illustration" },
    { id: 6, image: img9, category: "Photography" },
    { id: 7, image: img4, category: "Branding" },
    { id: 8, image: img10, category: "Illustration" },
    { id: 9, image: img5, category: "Photography" },
    { id: 10, image: img11, category: "Branding" },
    { id: 11, image: img7, category: "Branding" },
  ];

  const orderedItems = [
    portfolioItems[0],
    portfolioItems[2],
    portfolioItems[4],
    portfolioItems[6],
    portfolioItems[1],
    portfolioItems[10],
    portfolioItems[8],
    portfolioItems[3],
    portfolioItems[7],
    portfolioItems[9],
    portfolioItems[5],
  ];

  const filtered =
    active === "All"
      ? orderedItems
      : orderedItems.filter((item) => item.category === active);

  return (
    <section
      id="portfolio"
      className="relative bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${portfolioBg})`,
      }}
    >
      <div className="absolute inset-0 bg-white/5"></div>

      {/* pb-20 ko kam karke pb-6 kar diya hai */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 pt-24 pb-6">
        <h2
          className="text-center uppercase text-[45px] text-[#222] tracking-[2px] font-bold"
          style={{ fontFamily: "Courier New" }}
        >
          OUR <span>PORTFOLIO</span>
        </h2>

        <p
          className="text-center"
          style={{
            color: "#838383",
            fontSize: "17px",
            fontFamily: "Courier New",
            lineHeight: "24px",
            marginTop: "-12px",
            marginBottom: "0",
          }}
        >
          This is Photoshop's version of Lorem Ipsum. Proin gravida
        </p>

        <div className="border-t border-[#d9d9d9] mt-6 mb-4"></div>

        <div
          className="flex justify-center gap-6 flex-wrap"
          style={{ fontFamily: "Courier New" }}
        >
          {[
            "All",
            "Web Design",
            "Photography",
            "Illustration",
            "Branding",
          ].map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`px-4 py-1 transition duration-300 ${
                active === item
                  ? "bg-[#39c3cc] text-white"
                  : "bg-transparent text-[#555] hover:bg-[#39c3cc] hover:text-white"
              }`}
              style={{
                fontFamily: "Courier New",
                clipPath: "polygon(18% 0%,100% 0%,82% 100%,0% 100%)",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="border-t border-[#d9d9d9] mt-6 mb-10"></div>

        {/* Masonry Layout */}
        <Masonry
          breakpointCols={breakpointColumnsObj}
          className="flex -ml-6"
          columnClassName="pl-6"
        >
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden mb-4"
            >
              <img
                src={item.image}
                alt={item.category}
                className="w-full block"
              />

              <div className="absolute inset-0 bg-[#39c3cc]/85 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all duration-300">
                <div className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center text-white text-4xl mb-5">
                  +
                </div>

                <h3
                  className="text-white text-[20px] uppercase tracking-[2px]"
                  style={{ fontFamily: "Oswald" }}
                >
                  {item.category}
                </h3>

                <p
                  className="text-white text-sm mt-2 text-center px-4"
                  style={{ fontFamily: "Roboto Slab" }}
                >
                  Creative Portfolio Project
                </p>
              </div>
            </div>
          ))}
        </Masonry>
      </div>
    </section>
  );
}

export default Portfolio;