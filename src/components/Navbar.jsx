import { useEffect, useState } from "react";
import logo from "../assets/images/logo.png";

function Navbar() {
  const [sticky, setSticky] = useState(false);
  const [active, setActive] = useState("home");

  const menuItems = [
    { name: "Home", id: "home" },
    { name: "Portfolio", id: "portfolio" },
    { name: "Services", id: "services" },
    { name: "Team", id: "team" },
    { name: "About", id: "about" },
    { name: "Blog", id: "blog" },
    { name: "Contact Us", id: "contact" },
  ];

  useEffect(() => {
  const handleScroll = () => {
    const hero = document.getElementById("home");

    if (hero) {
      const heroHeight = hero.offsetHeight;

      // Hero khatam hone ke baad sticky
      if (window.scrollY >= heroHeight) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    }

    // Active menu
    const sections = document.querySelectorAll("section");

    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      const height = section.offsetHeight;

      if (
        window.scrollY >= top &&
        window.scrollY < top + height
      ) {
        setActive(section.id);
      }
    });
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

  return (
    <header
  id="main-navbar"
  className={`w-full z-50 transition-all duration-300 ${
    sticky
      ? "fixed top-0 left-0 bg-white shadow-md"
         : "relative bg-white"
  }`}
>
      <div className="max-w-[1170px] mx-auto flex items-center justify-between px-0 py-4">

        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            className="h-[58px] w-auto"
          />
        </div>

        {/* Menu */}
        <ul className="hidden lg:flex items-center gap-0">
          {menuItems.map((item) => (
            <li
              key={item.id}
              onClick={() =>
                document
                  .getElementById(item.id)
                  ?.scrollIntoView({
                    behavior: "smooth",
                  })
              }
              className="cursor-pointer uppercase text-[16px]"
              style={{ fontFamily: "Courier New" }}
            >
              <span
                className={`inline-block transition-all duration-300 ${
                  active === item.id
                    ? "bg-[#39c3cc] text-white"
                    : "text-[#222] hover:bg-[#39c3cc] hover:text-white"
                }`}
                style={{
                  padding: "12px 18px",
                  clipPath:
                    "polygon(14% 0%,100% 0%,86% 100%,0% 100%)",
                }}
              >
                {item.name}
              </span>
            </li>
          ))}
        </ul>

      </div>
    </header>
  );
}

export default Navbar;