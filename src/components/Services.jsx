import {
  FaBullhorn,
  FaPlane,
  FaRegImages,
  FaThumbsUp,
  FaCss3Alt,
} from "react-icons/fa";
import { IoLogoHtml5 } from "react-icons/io5";

function Services() {
 const services = [
  {
    icon: <FaBullhorn />,
    title: "WEB DESIGN",
  },
  {
    icon: <FaPlane />,
    title: "PHOTOGRAPHY",
  },
  {
    icon: <IoLogoHtml5 />,
    title: "HTML5",
  },
  {
    icon: <FaThumbsUp />,
    title: "JQUERY",
  },
  {
    icon: <FaRegImages />,
    title: "SEO",
  },
  {
    icon: <FaCss3Alt />,
    title: "CSS3",
  },
];

  return (
    <section
      id="services"
      className="bg-white pt-[100px] pb-[90px]"
    >
      <div className="max-w-[1170px] mx-auto px-4">

        {/* Heading */}
         <h2
  className="text-center uppercase"
  style={{
    color: "#000",
    fontSize: "45px",
    fontFamily: "Courier New",
    fontWeight: "700",
    margin: "0 0 10px",
  }}
>
          OUR SERVICES
        </h2>

        {/* Paragraph */}
        <p
  className="text-center max-w-[760px] mx-auto"
  style={{
    color: "#838383",
    fontSize: "18px",
    fontFamily: "Courier New",
    lineHeight: "0px",
    margin: "0 auto 70px",
  }}
>
          This is Photoshop's version of Lorem Ipsum. Proin gravida
        </p>

        {/* Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-12">

          {services.map((service, index) => (
            <div
              key={index}
              className="flex items-start gap-6"
            >
              {/* Icon */}
        <a
  href="#home"
  className="w-[58px] h-[80px] bg-[#35c6d1] flex items-center justify-center text-white text-[28px] shrink-0 transition-all duration-300 hover:-translate-y-1 hover:rotate-3 hover:bg-[#2bb6b6]"
  style={{
    clipPath: "polygon(25% 0%,100% 0%,75% 100%,0% 100%)",
  }}
>
  {service.icon}
</a>

              {/* Content */}
              <div>
   <h3
  className="uppercase"
  style={{
    color: "#181818",
    fontSize: "20px",
    fontFamily: "Courier New",
    fontWeight: "400",
    margin: "0",
  }}
>
  {service.title}
     </h3>
  <p
  style={{
    color: "#a8a8a8",
    fontSize: "15px",
    fontFamily: "Courier New",
    fontWeight: "400",
    lineHeight: "20px",
    margin: "0",
  }}
>
                  Duis sed odio sit amet nibh vulputate cursus a sit amet mauris morbi accumsan.
                </p>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Services;