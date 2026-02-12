import React from "react";
import {
  MapPin,
  Phone,
  Globe,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const sections = [
    {
      title: "A propos de l'ISTA NTIC BM",
      content: (
        <p className="text-sm leading-relaxed">
          L'Institut Spécialisé de Technologie Appliquée NTIC de Beni Mellal est
          un établissement public d'enseignement supérieur à finalité
          professionnalisante.
        </p>
      ),
    },
    {
      title: "Navigation",
      content: (
        <ul className="space-y-2">
          {[
            ["/", "Accueil"],
            ["/About-us", "Présentation"],
            ["/events", "Nos événements"],
            ["/courses", "Cours offerts"],
          ].map(([to, label]) => (
            <li key={to}>
              <Link
                to={to}
                className="hover:text-[var(--secondary)] transition-colors"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      ),
    },
    {
      title: "Liens Utiles",
      content: (
        <ul className="space-y-2">
          <li className="flex gap-2 items-center">
            <img src="logo-myway.webp" width="28" height="28" alt="MyWay" />
            <Link
              to="https://www.myway.ac.ma/fr"
              className="hover:text-[var(--secondary)] transition-colors"
            >
              My Way
            </Link>
          </li>
          <li>
            <Link
              to="/contact-nous"
              className="hover:text-[var(--secondary)] transition-colors"
            >
              Contactez Nous
            </Link>
          </li>
        </ul>
      ),
    },
    {
      title: "Contactez Nous",
      content: (
        <div className="space-y-3 text-sm">
          <a
            href="https://maps.app.goo.gl/9YRf96ZWwGjdXHXNA"
            className="flex items-center hover:text-[var(--secondary)] transition-colors"
          >
            <MapPin className="h-5 w-5 mr-2 flex-shrink-0" />
            <span>ISTA NTIC BENI MELLAL N8, Mghila 23000</span>
          </a>
          <Link
            to="tel:0523423760"
            className="flex items-center hover:text-[var(--secondary)] transition-colors"
          >
            <Phone className="h-5 w-5 mr-2" />
            <span>05-23-42-37-60</span>
          </Link>
          <div className="flex items-center">
            <Globe className="h-5 w-5 mr-2" />
            <Link
              to="http://www.ofppt.ma/"
              className="hover:text-[var(--secondary)] transition-colors"
            >
              Ofppt.ma
            </Link>
          </div>
        </div>
      ),
    },
  ];

  return (
    <footer className="bg-[var(--primary)] text-[var(--text-white)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {sections.map(({ title, content }) => (
            <div key={title}>
              <h3 className="text-lg font-semibold mb-4 uppercase">{title}</h3>
              {content}
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm">
            © {new Date().getFullYear()} ISTA NTIC Beni Mellal. Tous droits
            réservés.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            {[Facebook, Twitter, Linkedin].map((Icon, i) => (
              <Link
                key={i}
                to="#"
                className="hover:text-[var(--secondary)] transition-colors"
              >
                <Icon className="h-6 w-6" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
