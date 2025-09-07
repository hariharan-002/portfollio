import React from "react";
import html from "../../assets/html-removebg-preview.png";
import css from "../../assets/css-removebg-preview.png";
import java from "../../assets/java.png";
import js from "../../assets/java_script-removebg-preview.png";
import twcss from "../../assets/tailwnd css.png";
import react from "../../assets/react-removebg-preview.png";
import Card from "../../util/Card";
import github from "../../assets/25231.png";
import Photoshop from "../../assets/photoshop.png";
import Vercel from "../../assets/vercel.png";
import MongoDB from "../../assets/mongodb.png";
export const Skill = () => {
  const skills = [
    {
      name: "HTML",
      img: html,
      imgWidth: "w-20 sm:w-24",
      imgHeight: "h-20 sm:h-24",
    },
    {
      name: "CSS",
      img: css,
      imgWidth: "w-20 sm:w-24",
      imgHeight: "h-24 sm:h-28",
    },
    {
      name: "Tailwind CSS",
      img: twcss,
      imgWidth: "w-28 sm:w-36",
      imgHeight: "h-20 sm:h-24",
    },
    {
      name: "JavaScript",
      img: js,
      imgWidth: "w-20 sm:w-24",
      imgHeight: "h-20 sm:h-24",
    },
    {
      name: "React.js",
      img: react,
      imgWidth: "w-20 sm:w-24",
      imgHeight: "h-20 sm:h-24",
    },
    {
      name: "Java",
      img: java,
      imgWidth: "w-28 sm:w-36",
      imgHeight: "h-20 sm:h-24",
    },
    {
      name: "Git Hub",
      img: github,
      imgWidth: "w-28 sm:w-36",
      imgHeight: "h-20 sm:h-24",
    },
    {
      name: "Photoshop",
      img: Photoshop,
      imgWidth: "w-28 sm:w-36",
      imgHeight: "h-20 sm:h-24",
    },

    {
      name: "Vercel",
      img: Vercel,
      imgWidth: "w-28 sm:w-36",
      imgHeight: "h-20 sm:h-24",
    },
    {
      name: "MongoDB",
      img: MongoDB,
      imgWidth: "w-28 sm:w-36",
      imgHeight: "h-20 sm:h-24",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-black text-white py-10" name="skill">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        {/* Title Section */}
        <div className="flex flex-col items-center mb-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold  mb-4">
            Skills
          </h1>
          <p className="text-xl sm:text-xl md:text-xl max-w-2xl">
            I enjoy diving into and learning new things. Here's a list of
            technologies I've worked with.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-8">
          {skills.map((skill, index) => (
            <Card
              className="custom-spotlight-card"
              spotlightColor="rgba(0, 229, 255, 0.2)"
            >
              <div
                key={index}
                className=" rounded-xl  flex flex-col items-center justify-center py-6 px-2 hover:scale-105 transform transition duration-500"
              >
                <p className="text-lg sm:text-xl font-semibold mb-4 text-white">
                  {skill.name}
                </p>
                <img
                  src={skill.img}
                  alt={skill.name}
                  className={`${skill.imgWidth} ${skill.imgHeight} object-contain`}
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skill;
