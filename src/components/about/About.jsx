import { motion } from "framer-motion";

const About = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };
  return (
    <>
      {/* ABOUT */}
      <section className="h-screen flex items-center justify-center  px-8 bg-black">
        <motion.div
          className="max-w-3xl text-center"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-4">About Me</h2>
          <p className="text-lg opacity-80">
            Hi, I’m Srihariharan S, a passionate Frontend Web Developer focused
            on building clean, responsive, and user-friendly websites and
            applications. I specialize in technologies like React.js,
            TypeScript, and Tailwind CSS, and I love transforming creative ideas
            into seamless digital experiences. With a strong eye for design and
            detail, I’m dedicated to writing efficient code, improving UI/UX,
            and I’m always eager to learn new technologies to stay ahead in the
            ever-evolving world of frontend development.
          </p>
        </motion.div>
      </section>
    </>
  );
};

export default About;
