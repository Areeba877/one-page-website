import client1 from "../assets/images/client-logo1.png";
import client2 from "../assets/images/client-logo2.png";
import client3 from "../assets/images/client-logo3.png";
import client4 from "../assets/images/client-logo4.png";

function Biography() {
  return (
<section id="about" className="pt-24 pb-2 bg-white">
<div className="max-w-[1170px] mx-auto px-4">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* LEFT */}
          <div>

            <h2
              style={{
                color: "#000",
                fontSize: "35px",
                fontFamily: "Courier New",
                fontWeight: "700",
                textTransform: "uppercase",
                margin: "0 0 6px",
              }}
            >
              COMPANY BIOGRAPHY
            </h2>

            <span
              style={{
                display: "inline-block",
                background: "#2bb6b6",
                color: "#fff",
                fontSize: "18px",
                fontFamily: "Courier New",
                padding: "0 8px",
                marginBottom: "35px",
                textTransform: "uppercase",
              }}
            >
              SHORT STORY ABOUT US
            </span>

            <p
              style={{
                color: "#8b8b8b",
                fontSize: "20px",
                fontFamily: "Courier New",
                lineHeight: "26px",
                marginBottom: "18px",
              }}
            >
              This is{" "}
              <span style={{ color: "#2bb6b6", fontWeight: "700" }}>
                Photoshop's
              </span>{" "}
              version of Lorem Ipsum. Proin gravida nibh vel velit auctor
              aliquet. Aenean sollicitudin, lorem quis bibendum auctor,
              nisi elit.
            </p>

            <p
              style={{
                color: "#8b8b8b",
                fontSize: "20px",
                fontFamily: "Courier New",
                lineHeight: "26px",
                marginBottom: "18px",
              }}
            >
              Duis sed odio sit amet nibh vulputate cursus a sit amet mauris.
              Morbi accumsan ipsum velit. Nam nec tellus a odio tincidunt
              auctor a ornare odio. Sed non mauris vitae erat consequat
              auctor eu in elit.
              <span style={{ color: "#2bb6b6", fontWeight: "700" }}>
                {" "}Class aptent taciti
              </span>{" "}
              sociosqu ad litora torquent per conubia nostra, per inceptos
              himenaeos.
            </p>

            <p
              style={{
                color: "#8b8b8b",
                fontSize: "20px",
                fontFamily: "Courier New",
                lineHeight: "26px",
                margin: "18px",
              }}
            >
              Mauris in erat justo. Nullam ac urna eu felis dapibus
              condimentum sit amet a augue. Sed non neque elit.
            </p>

          </div>

          {/* RIGHT */}
          <div>

            <div className="flex justify-between items-start">

              <div>

                <h2
                  style={{
                    color: "#000",
                    fontSize: "35px",
                    fontFamily: "Courier New",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    margin: "0 0 6px",
                  }}
                >
                  OUR CLIENTS
                </h2>

                <span
                  style={{
                    display: "inline-block",
                    background: "#2bb6b6",
                    color: "#fff",
                    fontSize: "18px",
                    fontFamily: "Courier New",
                    padding: "0 8px",
                    marginBottom: "35px",
                    textTransform: "uppercase",
                  }}
                >
                  WE LOVE OUR CLIENTS
                </span>

              </div>

              <div className="flex gap-3 mt-4">
                <span className="w-4 h-4 rounded-full bg-gray-400"></span>
                <span className="w-4 h-4 rounded-full border border-gray-400"></span>
                <span className="w-4 h-4 rounded-full border border-gray-400"></span>
                <span className="w-4 h-4 rounded-full border border-gray-400"></span>
              </div>

            </div>

            <div className="grid grid-cols-2 gap-7">

  <div className="bg-[#2bb6b6] h-[150px] flex items-center justify-center">
    <img
      src={client1}
      alt="Opera"
      className="w-[150px] object-contain"
    />
  </div>

  <div className="bg-[#2bb6b6] h-[150px] flex items-center justify-center">
    <img
      src={client2}
      alt="HP"
      className="w-[110px] object-contain"
    />
  </div>

  <div className="bg-[#2bb6b6] h-[150px] flex items-center justify-center">
    <img
      src={client3}
      alt="WordPress"
      className="w-[170px] object-contain"
    />
  </div>

  <div className="bg-[#2bb6b6] h-[150px] flex items-center justify-center">
    <img
      src={client4}
      alt="Canon"
      className="w-[170px] object-contain"
    />
  </div>

</div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Biography;