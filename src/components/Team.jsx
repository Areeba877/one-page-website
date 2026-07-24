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

function Team() {

  const teamMembers = [
    {
      image: team1,
      name: "Owen Miller",
      role: "developer",
    },
    {
      image: team2,
      name: "Mike William",
      role: "developer",
    },
    {
      image: team3,
      name: "Besim Dauti",
      role: "developer",
    },
    {
      image: team4,
      name: "Faton Avdiu",
      role: "developer",
    },
  ];

return (
  <>
    {/* Devices Section */}
    <section
      id="team"
      className="bg-white pt-0 pb-0 -mb-20 relative z-20"
    >
      <div className="max-w-[1050px] mx-auto px-2 flex justify-center">
        <img
          src={devices}
          alt="Devices"
          className="w-full max-w-[900px]"
        />
      </div>
    </section>

    {/* Team Section */}
    <section className="relative pt-36 pb-24 overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${teamBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          filter: "blur(3px)",
          transform: "scale(1.05)",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#2b313f]/70"></div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-6">

        <h2
          className="text-center uppercase"
          style={{
            color: "#fff",
            fontSize: "45px",
            fontFamily: "Courier New",
            fontWeight: "700",
            margin: 0,
          }}
        >
          MEET THE TEAM
        </h2>

        <p
          className="text-center max-w-[760px] mx-auto"
          style={{
            color: "#fff",
            fontSize: "18px",
            fontFamily: "Courier New",
            lineHeight: "24px",
            margin: "0 auto",
          }}
        >
          This is Photoshop's version of Lorem Ipsum. Proin gravida
        </p>

        <div className="relative mt-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
  {teamMembers.map((member, index) => (
    <div key={index} className="bg-white">

      <img
        src={member.image}
        alt={member.name}
        className="w-full h-[240px] object-cover"
      />

      <div
        style={{
          background: "#1f232d",
          padding: "20px 25px",
        }}
      >
        <h5
          style={{
            color: "#fff",
            fontSize: "20px",
            fontFamily: "Courier New",
            fontWeight: "700",
            margin: 0,
          }}
        >
          {member.name}
        </h5>

        <span
          style={{
            color: "#aeaeae",
            fontSize: "14px",
            fontFamily: "Courier New",
          }}
        >
          {member.role}
        </span>
      </div>

      <div
        className="flex justify-start items-center gap-2"
        style={{
          background: "#2bb6b6",
          padding: "20px 16px",
        }}
      >
        <a href="#" className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-white">
          <FaFacebookF />
        </a>

        <a href="#" className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-white">
          <FaTwitter />
        </a>

        <a href="#" className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-white">
          <FaRss />
        </a>

      </div>

    </div>
  ))}
</div>

        </div>

      </div>

    </section>
  </>
);

}

export default Team;