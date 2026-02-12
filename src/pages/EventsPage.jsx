import React from "react";
import { ArrowRight, Calendar, Clock10, MapPin } from "lucide-react";
import { useSelector } from "react-redux";
import Loader from "../Loader";
import { useNavigate } from "react-router-dom";
import { TitleSection } from "../components/Apropos";

export default function EventsPage() {
  const { events, loading } = useSelector((state) => state.EventsData);

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-10">
      <div className="mx-auto px-6 relative">
        <TitleSection title="Événements" />

        <div className="text-center my-12">
          <h1
            className="md:first-letter:text-[2em] md:text-[4.5em] text-6xl transition-[font-size]
         duration-150 font-bold text-[var(--primary)] mb-4"
          >
            Événements à Venir
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez nos prochains événements, ateliers, et activités organisés
            par notre établissement.
          </p>
        </div>
        <div
          className="grid gap-8 
              sm:grid-cols-1 
              md:grid-cols-2 
              lg:grid-cols-3 
              xl:grid-cols-4 
              py-8 mt-4 relative"
        >
          {loading ? (
            <Loader />
          ) : events.length > 0 ? (
            events.map((event) => (
              <article
                key={event.id}
                className="flex flex-col justify-between rounded-2xl overflow-hidden bg-white shadow-md border border-gray-100 hover:rounded-bl-none hover:border-[var(--primary)] hover:shadow-lg transition-all duration-300"
              >
                <div className="h-48 w-full overflow-hidden">
                  <img
                    src={`${import.meta.env.VITE_SUPABASE_PUBLIC_URL}/events/${
                      event.image
                    }`}
                    alt={event.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-5 flex flex-col flex-grow">
                  <h2 className="text-xl font-semibold text-gray-800 mb-3 line-clamp-2">
                    {event.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={16} className="text-primary-500" />
                      {event.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock10 size={16} className="text-primary-500" />
                      {event.time.slice(0, 5)}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={16} className="text-primary-500" />
                      {event.location}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 mb-6 line-clamp-3">
                    {event.description.length > 155
                      ? `${event.description.slice(0, 120)}...`
                      : event.description}
                  </p>

                  <div className="mt-auto">
                    <ButtonVisit
                      GOto={`/events/${event.id}`}
                      text="Voir Détails"
                    />
                  </div>
                </div>
              </article>
            ))
          ) : (
            <p className="text-center w-full col-span-full text-gray-600 italic">
              Aucun événement disponible pour le moment. Revenez plus tard pour
              découvrir les prochains événements.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export function ButtonVisit({ GOto, text = "Voir Plus" }) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(GOto)}
      className="group w-full flex items-center justify-center gap-2 font-medium px-6 py-2.5
      text-primary-700 border-2 border-primary-600 rounded-xl hover:bg-[var(--primary)] hover:text-[var(--accent-v2)] 
      transition-all duration-300 ease-out"
    >
      <span className="relative z-10">{text}</span>
      <span className="relative flex items-center justify-center">
        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </button>
  );
}
