// App.jsx
import { ParallaxBanner, ParallaxBannerLayer } from "react-scroll-parallax";
import { motion } from "framer-motion";
import DecryptedText from "../../util/DecryptedText";
import Lanyard from "../../util/Lanyard";

export default function Home() {
  return (
    <div className="font-sans text-white grid grid-cols-1 lg:grid-cols-2 lg:justify-center lg:items-center ">
      {/* HERO */}
      <ParallaxBanner className="relative h-screen w-full overflow-hidden">
        {/* Foreground Content */}
        <ParallaxBannerLayer speed={-10}>
          <div className="flex flex-col h-full w-full items-center justify-center text-center px-6">
            <motion.h1
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut",
              }}
              className="text-6xl font-bold"
            >
              Hi, I’m{" "}
              <span className="text-yellow-400">
                {" "}
                <DecryptedText
                  text="SRIHARIHARAN"
                  speed={30}
                  maxIterations={50}
                  characters="ABCD1234!?"
                  className="revealed"
                  parentClassName="all-letters"
                  animateOn="view"
                />
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-xl opacity-90"
            >
              Frontend Developer
            </motion.p>
          </div>
        </ParallaxBannerLayer>
      </ParallaxBanner>
      <div className="w-full hidden lg:block ">
        <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
      </div>
    </div>
  );
}
