import {
  FaUser,
  FaEnvelope,
  FaLink,
  FaHome,
  FaPhone,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="bg-[#2b313f] py-20">
      <div className="max-w-[1170px] mx-auto px-4">

        {/* Heading */}
        <div className="text-center max-w-[760px] mx-auto">
          <h2
            style={{
              color: "#fff",
              fontSize: "45px",
              fontFamily: "Courier New",
              fontWeight: "700",
              textTransform: "uppercase",
              margin: "0 0 10px",
            }}
          >
            GET IN TOUCH
          </h2>

          <p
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
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-8">

          {/* LEFT */}
          <div>

            <h3
              className="text-white text-[34px]"
              style={{ fontFamily: "Courier New" }}
            >
              Contact info
            </h3>

            <p
              style={{
                color: "#fff",
                fontSize: "15px",
                fontFamily: "Courier New",
                lineHeight: "21px",
                marginBottom: "17px",
              }}
            >
              Nam nec tellus a odio tincidunt auctor a ornare odio.
              Sed non mauris vitae erat consequat.
            </p>

            <p
              style={{
                color: "#fff",
                fontSize: "15px",
                fontFamily: "Courier New",
                lineHeight: "21px",
                marginBottom: "17px",
              }}
            >
              Nullam ac urna eu felis dapibus condimentum sit amet a augue.
              Sed non neque elit. Sed ut imperdiet nisi. Proin condimentum.
            </p>

            <div className="border-b border-[#4a4f5c] my-3"></div>

            {/* Address */}
            <div>

              {/* Address + Phone */}
              <div className="flex items-center">

                <FaHome
                  style={{
                    color: "#fff",
                    fontSize: "14px",
                    marginRight: "20px",
                  }}
                />

                <span
                  style={{
                    color: "#fff",
                    fontSize: "15px",
                    fontFamily: "Courier New",
                  }}
                >
                  Lorem ipsum street
                </span>

                <FaPhone
                  style={{
                    color: "#fff",
                    fontSize: "14px",
                    marginLeft: "30px",
                    marginRight: "20px",
                  }}
                />

                <span
                  style={{
                    color: "#fff",
                    fontSize: "15px",
                    fontFamily: "Courier New",
                  }}
                >
                  +399 (500) 321 9548
                </span>

              </div>

              {/* Email */}
              <div className="flex items-center mt-4">

                <FaEnvelope
                  style={{
                    color: "#fff",
                    fontSize: "14px",
                    marginRight: "20px",
                  }}
                />

                <span
                  style={{
                    color: "#fff",
                    fontSize: "15px",
                    fontFamily: "Courier New",
                  }}
                >
                  info@domain.com
                </span>

              </div>

            </div>

          </div>
          {/* LEFT END */}

          {/* RIGHT */}
          <div className="grid grid-cols-2 gap-4">

            {/* LEFT INPUTS */}
            <div className="flex flex-col gap-4">

              <div className="flex h-[58px] bg-white">
                <div className="w-[58px] border-r flex justify-center items-center">
                  <div className="w-8 h-8 rounded-full border flex justify-center items-center">
                    <FaUser className="text-[13px]" />
                  </div>
                </div>

                <input
                  type="text"
                  placeholder="Name"
                  className="flex-1 px-5 outline-none"
                />
              </div>

              <div className="flex h-[58px] bg-white">
                <div className="w-[58px] border-r flex justify-center items-center">
                  <div className="w-8 h-8 rounded-full border flex justify-center items-center">
                    <FaEnvelope className="text-[13px]" />
                  </div>
                </div>

                <input
                  type="email"
                  placeholder="E-mail"
                  className="flex-1 px-5 outline-none"
                />
              </div>

              <div className="flex h-[58px] bg-white">
                <div className="w-[58px] border-r flex justify-center items-center">
                  <div className="w-8 h-8 rounded-full border flex justify-center items-center">
                    <FaLink className="text-[13px]" />
                  </div>
                </div>

                <input
                  type="text"
                  placeholder="Website"
                  className="flex-1 px-5 outline-none"
                />
              </div>

            </div>

            {/* MESSAGE */}
            <div className="flex flex-col">

              <textarea
                placeholder="Message"
                className="bg-white h-[130px] p-5 resize-none outline-none"
              ></textarea>

              <button
                className="bg-[#39c3cc] h-[58px] text-white uppercase mt-5"
                style={{ fontFamily: "Courier New", fontWeight: "700" }}
              >
                SEND MESSAGE
              </button>

            </div>

          </div>
          {/* RIGHT END */}

        </div>

      </div>
    </section>
  );
}

export default Contact;