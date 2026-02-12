import {
  ArrowUpNarrowWideIcon,
  ArrowUpRight,
  BookOpen,
  Clock,
  GraduationCap,
  Users,
} from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

function FeatureCard({
  title,
  description,
  icon,
  to = "",
  linktext = "En savoir plus",
}) {
  return (
    <>
      <div className="relative flex flex-col items-start p-7 px-10 min-w-[400px] h-60 rounded-[4.5rem] bg-white shadow-md overflow-hidden group transition-all duration-[1000ms]">
        <div className="absolute bottom-[-30%] right-[-30%] w-[120px] h-[120px] bg-[#2333c5] blur-[70px] rounded-full transition-all duration-[1000ms] group-hover:w-[120px] group-hover:h-[120px]" />
        <div className="absolute bottom-[-160%] left-1/2 -translate-x-1/2 translate-y-[-50%] w-0 h-0 bg-[#2333c5] blur-[70px] rounded-full transition-all duration-[1000ms] group-hover:bottom-[-230%] group-hover:w-[1000px] group-hover:h-[1000px] group-hover:blur-[1px]" />

        <div className="relative flex justify-center items-center">{icon}</div>
        <div className="relative">
          <h2 className="text-[26px] font-medium text-[#171d29] whitespace-nowrap transition-all duration-[1000ms] group-hover:text-white">
            {title}
          </h2>
          <p className="text-[#7e8882] text-[14px] font-normal leading-[22px] transition-all duration-[1000ms] group-hover:text-white">
            {description}
          </p>

          {to && (
            <Link
              to={to}
              className="flex items-center gap-2 text-[#072713] text-[14px] font-semibold mt-4 transition-all duration-[1000ms] group-hover:text-white group-hover:underline"
            >
              {linktext}
              <ArrowUpRight className="group-hover:scale-140 transition-transform duration-400" />
            </Link>
          )}
        </div>
      </div>
    </>
  );
}

export default function Features() {
  const features = [
    {
      title: "Formation Spécialisée",
      description: "Formation technique et professionnelle de haute qualité",
      icon: (
        <GraduationCap className="h-12 w-12 text-indigo-600 mx-auto transition-all duration-[1000ms] group-hover:invert group-hover:brightness-0" />
      ),
      to: "/courses",
      linktext: "Voir nos cours",
    },
    {
      title: "2 Ans de Formation",
      description: "Programme complet sur quatre semestres",
      icon: (
        <Clock className="h-12 w-12 text-indigo-600 mx-auto transition-all duration-[1000ms] group-hover:invert group-hover:brightness-0" />
      ),
    },
    {
      title: "Stage Pratique",
      description: "Expérience pratique en entreprise",
      icon: (
        <Users className="h-12 w-12 text-indigo-600 mx-auto transition-all duration-[1000ms] group-hover:invert group-hover:brightness-0" />
      ),
    },
    {
      title: "Pédagogie Moderne",
      description: "Approche pratique et interactive",
      icon: (
        <BookOpen className="h-12 w-12 text-indigo-600 mx-auto transition-all duration-[1000ms] group-hover:invert group-hover:brightness-0" />
      ),
    },
  ];

  return (
    <section className="py-16">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2
            className="md:first-letter:text-[2em] md:text-[4.5em] text-6xl transition-[font-size]
         duration-150 font-bold text-[var(--primary)] mb-4"
          >
            Nos Points Forts
          </h2>
          <p className="text-xl text-gray-600">
            Découvrez ce qui fait la force de notre institut et pourquoi nos
            étudiants réussissent dans leur carrière
          </p>
        </div>

        <div className="flex items-center justify-evenly flex-wrap gap-2.5 px-10 md:px-14">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
