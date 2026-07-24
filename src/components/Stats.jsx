import {
  FaFlask,
  FaCoffee,
  FaUsers,
  FaBriefcase,
} from "react-icons/fa";
const stats = [
  {
    icon: <FaFlask />,
    number: "956779",
    text: "Lines of code written",
  },
  {
    icon: <FaCoffee />,
    number: "1479",
    text: "Coffee Drinked",
  },
  {
    icon: <FaUsers />,
    number: "578",
    text: "Happy Clients",
  },
  {
    icon: <FaBriefcase />,
    number: "2178",
    text: "Projects Done",
  },
];
function Stats() {
  return (
<section className="pt-0 pb-28 bg-white">
<div className="text-center mb-16">

  <h2
    style={{
      color: "#000",
      fontSize: "45px",
      fontFamily: "Courier New",
      fontWeight: "700",
      textTransform: "uppercase",
      margin: "0 0 5px",
      textAlign: "center",
    }}
  >
    COMPANY STATS
  </h2>

  <p
    style={{
      color: "#838383",
      fontSize: "18px",
      fontFamily: "Courier New",
      lineHeight: "24px",
      margin: "0 auto",
      maxWidth: "760px",
      textAlign: "center",
    }}
  >
    This is Photoshop's version of Lorem Ipsum. Proin gravida
  </p>


        {/* Stats Cards */}
  <div className="flex flex-wrap justify-center gap-8 mt-10">
              {stats.map((item, index) => (
     
     <div
  key={index}
  className="w-[250px] h-[260px] border border-[#e6e6e6] flex flex-col items-center justify-center rounded-[6px]"
>

              <div className="text-[#39c3cc] text-[42px]">
                {item.icon}
              </div>

              <h3
                className="text-[50px] text-[#100] mt-6 leading-none"
                style={{
                  fontFamily: "Courier New",
                  fontWeight: "100",
                }}
              >
                {item.number}
              </h3>

              <p
                className="text-[#b3b3b3] text-[18px] mt-10"
                style={{ fontFamily: "Courier New" }}
              >
                {item.text}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Stats;