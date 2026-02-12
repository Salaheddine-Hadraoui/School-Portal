import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { CheckCheck } from "lucide-react";
import ImagesStack from "../UI/ImagesStack";

export default function Apropos() {
  const [filieres, setFilieres] = useState([]);
  const location = useLocation();
  const images = [
    { id: 1, img: "back-up/ista-ntic-bm.jpg" },
    { id: 2, img: "back-up/ista-ntic-bm.jpg" },
  ];

  useEffect(() => {
    async function fetchFiliers() {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/getFilieres`);
      if (!res.ok) {
        return setFilieres([]);
      }
      const data = await res.json();
      setFilieres(data.filiers || []);
    }
    fetchFiliers();
  }, []);

  const AnimatedText = ({ text, className = "", delay = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {text}
    </motion.div>
  );

  const AnimatedSection = ({ children, className = "", delay = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );

  return (
    <section className="py-10 px-6 lg:px-20">
      {location.pathname === "/About-us" && (
        <TitleSection title={"À propos de nous"} />
      )}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2
          className="md:first-letter:text-[2em] md:text-[4.5em] text-6xl transition-[font-size]
         duration-150 font-bold text-[var(--primary)] mb-4"
        >
          A propos de
        </h2>{" "}
        <hr />
      </motion.div>

      <div className="pl-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pb-8">
          <AnimatedSection
            className="flex flex-col items-stretch order-2 mt-4 h-55"
            delay={0.2}
          >
            <ImagesStack
              randomRotation={true}
              sensitivity={180}
              sendToBackOnClick={false}
              cardDimensions={{ width: "", height: "" }}
              cardsData={images}
            />
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <AnimatedText
              text="ISTA NTIC Beni Mellal"
              className="text-3xl font-bold mb-4"
              delay={0.2}
            />
            <AnimatedText
              text="Fondé en 2008, l'Institut Spécialisé de Technologie Appliquée des
              Nouvelles Technologies de l'Information et de la Communication
              (ISTA NTIC) de Beni Mellal est un établissement public relevant de
              l'OFPPT. Il forme des techniciens spécialisés dans les domaines du
              développement digital et de l'infrastructure digitale."
              className="mb-6"
              delay={0.3}
            />

            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-2xl font-semibold mb-2"
            >
              Filières proposées
            </motion.h2>

            <ul className="list-inside mb-6 pl-8">
              {filieres.map((item, index) => (
                <motion.li
                  className="flex items-center gap-2"
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.5 + index * 0.1,
                    ease: "easeOut",
                  }}
                >
                  <span>
                    <CheckCheck className="text-blue-600" />
                  </span>
                  {item.name}
                </motion.li>
              ))}
            </ul>

            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="text-2xl font-semibold mb-2"
            >
              Durée des études
            </motion.h2>

            <AnimatedText
              text="La formation dure généralement deux ans, combinant enseignement
              théorique et stages pratiques en entreprise."
              className="mb-6"
              delay={0.9}
            />
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

export const TitleSection = ({ title }) => {
  return (
    <div
      className="relative overflow-hidden rounded-lg text-center h-35 md:h-70 p-4 bg-cover bg-no-repeat flex items-center justify-center"
      style={{
        backgroundImage: 'url("back-up/ista-ntic-bm.jpg")',
        backgroundPositionY: "30%",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>
      <motion.h1
        initial={{ opacity: 0, y: -42 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="relative prompt-bold  z-10 text-3xl md:text-[4.5rem] text-yellow-400"
      >
        {title}
      </motion.h1>
    </div>
  );
};
