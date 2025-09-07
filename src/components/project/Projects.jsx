import React from "react";
import bgImage from "/src/assets/image.png";

export const Projects = () => {
  const projectData = [
    {
      title: "BMI Calculator",
      description:
        "A web application for calculating BMI built with JavaScript",
      img: bgImage,
      demo: "#",
      code: "https://github.com/hariharan-002/BMI-calculator-",
    },
    {
      title: "Amazon Login Page Clone",
      description: "Amazon login page static clone using HTML and CSS",
      img: bgImage,
      demo: "#",
      code: "https://github.com/hariharan-002/credo-coding-test1",
    },
    {
      title: "Weather App",
      description: "A web app to check weather based on your location",
      img: bgImage,
      demo: "https://hariharan-002.github.io/weather-app/",
      code: "https://github.com/hariharan-002/weather-app",
    },
    {
      title: "Redmi Store Clone",
      description: "Redmi store static clone built using React.js",
      img: bgImage,
      demo: "#",
      code: "https://github.com/hariharan-002/redmin-store-clone",
    },
    {
      title: "TODO List App",
      description: "A simple web application for managing tasks",
      img: bgImage,
      demo: "https://hariharan-002.github.io/todo-list/",
      code: "https://github.com/hariharan-002/todo-list",
    },
    {
      title: "hospital admin page",
      description:
        "a application for monitoring patient , presssure,sugare etc",
      img: bgImage,
      demo: "#",
      code: "https://github.com/hariharan-002/hospital-admin-",
    },
    {
      title: "project ",
      description: "a simple project for travel agencies",
      img: bgImage,
      demo: "#",
      code: "https://github.com/hariharan-002/ioready-project",
    },
  ];

  return (
    <div className="w-full bg-black py-16" name="project">
      <div className="max-w-6xl mx-auto px-4 flex flex-col justify-center">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold  inline-block mb-4">
            Projects
          </h2>
          <p className="text-lg sm:text-xl text-gray-700">
            Check out some of my most recent work
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 z-50">
          {projectData.map((project, index) => (
            <div
              key={index}
              style={{ backgroundImage: `url(${project.img})` }}
              className="relative group bg-cover bg-center rounded-lg shadow-lg h-64 flex items-end overflow-hidden"
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-60 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col justify-center items-center p-4 text-center">
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-200 mb-4">
                  {project.description}
                </p>
                <div className="flex space-x-4">
                  <a
                    href={project.demo}
                    className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
                  >
                    Demo
                  </a>
                  <a
                    href={project.code}
                    className="bg-white hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-lg text-sm font-semibold"
                  >
                    Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
