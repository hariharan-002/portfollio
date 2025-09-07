import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaFileDownload,
  FaFileImage,
} from "react-icons/fa";

const Contact = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } },
  };

  return (
    <div>
      {/* CONTACT */}
      <section className="h-screen flex flex-col items-center justify-center bg-black text-white px-8">
        <motion.h2
          className="text-4xl font-bold mb-6"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          Let’s Work Together
        </motion.h2>
        <motion.p
          className="mb-6 text-lg opacity-80 text-center max-w-xl"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Have an idea? Let’s build something amazing.
        </motion.p>

        {/* Contact Button */}
        <motion.a
          href="mailto:skhariharan857@gmail.com"
          className="px-6 py-3 mb-6 bg-yellow-400 text-black font-semibold rounded-full shadow-md hover:scale-110 transition"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Say Hello
        </motion.a>

        {/* Social Links */}
        <motion.div
          className="flex space-x-12 mt-4"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <a
            href="https://github.com/hariharan-002"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl hover:text-yellow-400 transition"
          >
            <FaGithub color="white" size={40} />
          </a>
          <a
            href="https://www.linkedin.com/in/srihariharan-s-02m202/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-3xl hover:text-yellow-400 transition"
          >
            <FaLinkedin color="white" size={40} />
          </a>
          <a
            href="/src/assets/SRIHARIHARAN Front end developer resume.pdf"
            download
            className="text-3xl hover:text-yellow-400 transition"
          >
            <FaFileImage color="white" size={40} />
          </a>
        </motion.div>
        <div className="flex gap-2 mt-6 ">
          <p>Gmail:</p>
          <p>skhariharan857@gmail.com</p>
        </div>
        <p className="text-lg mt-36">
          © {new Date().getFullYear()} Hari. All rights reserved.
        </p>
      </section>
    </div>
  );
};

export default Contact;
