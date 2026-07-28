import image1 from "../assets/images/image1.jpg";
import image2 from "../assets/images/image2.jpg";
import image3 from "../assets/images/image3.jpg";
import image4 from "../assets/images/image4.jpg";

import { FaClock, FaComments } from "react-icons/fa";

function LatestPosts() {
  const posts = [
    {
      image: image1,
      title: "Mobile Friendly Comments Dashboardnow launched!",
    },
    {
      image: image2,
      title: "Mobile Friendly Comments Dashboardnow launched!",
    },
    {
      image: image3,
      title: "Mobile Friendly Comments Dashboardnow launched!",
    },
    {
      image: image4,
      title: "Mobile Friendly Comments Dashboardnow launched!",
    },
  ];

  return (
    <section id="blog"
    className="pt-0 pb-2 bg-white">
     <div className="max-w-[1200px] mx-auto px-6 flex flex-col items-center">
        {/* Heading */}
 <h2
  style={{
    color: "#000",
    fontSize: "45px",
    fontFamily: "Courier New",
    fontWeight: "700",
    textTransform: "uppercase",
    textAlign: "center",
    marginBottom: "8px",   // pehle 10px ya 0 0 10px tha
    lineHeight: "1",       // ye add karo
  }}
>
  LATEST POSTS
</h2>

<p
  style={{
    color: "#838383",
    fontSize: "18px",
    fontFamily: "Courier New",
    lineHeight: "24px",
    marginTop: "0",
    marginBottom: "40px",   // images kitni paas chahiye us hisaab se 30-40px
    textAlign: "center",
  }}
>
  This is Photoshop's version of Lorem Ipsum. Proin gravida
</p>

        {/* Posts */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-0">
          {posts.map((post, index) => (
            <div key={index} className="bg-white">

              {/* Image */}
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-[220px] object-cover"
              />

              {/* Meta Box */}
              <div className="flex justify-center -mt-7 relative z-10">
                <div className="bg-[#39c3cc] w-[165px] h-[48px] text-white flex items-center justify-between px-4">

                  <div className="flex items-center gap-2 text-[14px]">
                    <FaClock />
                    <span>19 Oct</span>
                  </div>

                  <div className="flex items-center gap-2 text-[14px]">
                    <FaComments />
                    <span>10</span>
                  </div>

                </div>
              </div>

              {/* Content */}
              <div className="px-6 pt-6 pb-6 text-center">

               <h3
  style={{
    color: "#454545",
    fontSize: "17px",
    fontFamily: "Courier New",
    fontWeight: "normal",
    textTransform: "uppercase",
    lineHeight: "26px",
    margin: "0 0 15px",
  }}
>
  {post.title}
</h3>

<div
  style={{
    width: "100px",
    height: "2px",
    background: "#39c3cc",
    margin: "0 auto 10px",
  }}
></div>

<p
  style={{
    fontFamily: "Courier New",
    fontSize: "15px",
    color: "#919191",
    lineHeight: "22px",
    textAlign: "center",
    margin: "0",
    maxHeight: "63px",
    overflow: "hidden",
  }}
>
  Duis sed odio sit amet nibh vulputate cursus a sit amet mauris.
  Morbi accumsan ipsum velit.
</p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default LatestPosts;