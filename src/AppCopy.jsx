import About from "./components/about/About";
import Contact from "./components/contact/Contact";
import Home from "./components/home/home";
import Projects from "./components/project/Projects";
import Skill from "./components/skills/Skil";

const AppCopy = () => {
  return (
    <div className="h-screen w-screen">
      <Home />
      <About />
      <Skill />
      <Projects />
      <Contact />
    </div>
  );
};

export default AppCopy;
