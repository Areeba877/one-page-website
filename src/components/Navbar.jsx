import { useEffect, useState } from "react";
import logo from "../assets/images/logo.png";

function Navbar() {
  const [sticky, setSticky] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);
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
      const portfolio = document.getElementById("portfolio");

      if (portfolio) {
        if (window.scrollY >= portfolio.offsetTop - 80) {
          setShowNavbar(true);
          setSticky(true);
        } else {
          setShowNavbar(false);
          setSticky(false);
        }
      }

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

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        showNavbar
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0"
      } ${sticky ? "bg-white shadow-md py-3" : "bg-white py-3"}`}
    >
      <div className="max-w-[1170px] mx-auto flex items-center justify-between px-4">

        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            className="h-[58px] w-auto"
          />
        </div>

        {/* Menu */}
        <ul className="hidden lg:flex items-center gap-1">
          {menuItems.map((item) => (
            <li
              key={item.id}
              onClick={() => {
                document
                  .getElementById(item.id)
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className={`px-6 py-6 cursor-pointer uppercase text-[16px] transition-all ${
                active === item.id
                  ? "bg-[#39c3cc] text-white"
                  : "text-[#222] hover:text-[#39c3cc]"
              }`}
              style={{ fontFamily: "Oswald" }}
            >
              {item.name}
            </li>
          ))}
        </ul>

      </div>
    </header>
  );
}

export default Navbar;