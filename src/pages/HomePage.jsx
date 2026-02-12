import { BookOpen, Users, Award, Zap } from "lucide-react";
import Apropos from "../components/Apropos";
import EventCarousel from "../components/EventCarousel";
import Features from "../components/Features";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";

const features = [
  {
    icon: BookOpen,
    title: "Ressources Complètes",
    desc: "Tous vos cours et matériels pédagogiques au même endroit",
  },
  {
    icon: Users,
    title: "Collaboration Facile",
    desc: "Communiquez directement avec vos professeurs et classmates",
  },
  {
    icon: Award,
    title: "Suivi de Progression",
    desc: "Suivez vos notes et progrès académiques en détail",
  },
  {
    icon: Zap,
    title: "Support 24/7",
    desc: "Assistance technique et académique toujours disponible",
  },
];

export default function HomePage() {
  const { events } = useSelector((state) => state.EventsData);

  return (
    <div className="min-h-screen bg-[#fdfdff]">
      <div className="md:px-0 sm:px-6 pb-4">
        <section>
          <EventCarousel events={events} />
        </section>
        <div>
          <Apropos />
        </div>
        <div>
          <Features />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true, margin: "-100px" }}
          className="mx-5 md:mx-0"
        >
          <div className="relative rounded-3xl md:rounded-none overflow-hidden">
            <div className="relative z-10 px-6 md:px-12 py-12 md:py-16">
              <h2
                className="md:first-letter:text-[2em] md:text-[4.5em] text-6xl transition-[font-size]
         duration-150 font-bold text-[var(--primary)] mb-4"
              >
                Débloquez Votre Potentiel Académique
              </h2>

              <p
                className="text-lg mb-8 leading-relaxed max-w-2xl opacity-90"
                style={{ color: "var(--accent)" }}
              >
                Accédez à vos cours, devoirs, notes et communications en temps
                réel. Restez connecté avec vos enseignants et camarades de
                classe.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-10">
                {features.map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex gap-4 px-4 py-7 rounded-2xl rounded-bl-none backdrop-blur-sm border"
                    style={{
                      backgroundColor: "rgba(255, 204, 0, 0.08)",
                      borderColor: "var(--accent)",
                    }}
                  >
                    <feature.icon
                      size={24}
                      className="flex-shrink-0 mt-1"
                      style={{ color: "var(--secondary)" }}
                    />
                    <div>
                      <h3
                        className="font-bold text-base mb-1"
                        style={{ color: "var(--accent)" }}
                      >
                        {feature.title}
                      </h3>
                      <p
                        className="text-sm opacity-85"
                        style={{ color: "var(--text-dark)" }}
                      >
                        {feature.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-8">
                <motion.a
                  href="https://www.myway.ac.ma/fr/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 font-bold rounded-2xl rounded-bl-none transition-all"
                  style={{
                    backgroundColor: "var(--secondary)",
                    color: "var(--text-white)",
                    boxShadow: "0 4px 14px rgba(234, 34, 100, 0.25)",
                  }}
                >
                  S'Inscrire Maintenant
                  <Zap
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </motion.a>

                <motion.a
                  href="https://www.myway.ac.ma/fr/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-v2)] justify-center gap-2 px-8 py-4 font-semibold rounded-2xl rounded-bl-none transition-all border-2"
                  style={{
                    borderColor: "var(--accent)",
                  }}
                >
                  Connexion Étudiant
                </motion.a>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-sm font-medium"
                style={{ color: "var(--accent)" }}
              >
                ✓ Inscription rapide et gratuite • Accès immédiat • Sécurisé et
                vérifié
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
