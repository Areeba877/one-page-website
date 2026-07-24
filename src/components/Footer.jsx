import {
  FaFacebookF,
  FaTwitter,
  FaRss,
  FaGooglePlusG,
  FaLinkedinIn,
  FaPinterestP,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#39c3cc] py-10">
      <div className="max-w-[1170px] mx-auto px-4 flex flex-col lg:flex-row items-center justify-between">

        {/* Left */}
        <p
          className="text-white text-[22px]"
          style={{ fontFamily: "Roboto Slab" }}
        >
          © 2014 OnePager, All Rights Reserved
        </p>

        {/* Right */}
        <div className="flex gap-4 mt-8 lg:mt-0">

          {[
            <FaFacebookF />,
            <FaTwitter />,
            <FaRss />,
            <FaGooglePlusG />,
            <FaLinkedinIn />,
            <FaPinterestP />,
          ].map((icon, index) => (
            <div
              key={index}
              className="w-14 h-14 rounded-full border border-white flex items-center justify-center text-white text-2xl hover:bg-white hover:text-[#39c3cc] transition"
            >
              {icon}
            </div>
          ))}

        </div>

      </div>
    </footer>
  );
}

export default Footer;