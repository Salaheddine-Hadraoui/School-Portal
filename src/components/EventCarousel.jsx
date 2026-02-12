import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRightIcon,
  Calendar1Icon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

function ArrowBtn({ onClick, direction }) {
  return (
    <button
      onClick={onClick}
      className={`group absolute cursor-pointer ${
        direction === "right" ? "right-4" : "left-4"
      } top-1/2 -translate-y-1/2 border-2 border-white rounded-full px-2 py-4 backdrop-blur-sm transition-all`}
    >
      {direction === "right" ? (
        <ChevronRight className="h-6 w-6 text-white group-hover:h-10 group-hover:w-10 duration-150" />
      ) : (
        <ChevronLeft className="h-6 w-6 text-white group-hover:h-10 group-hover:w-10 duration-150" />
      )}
    </button>
  );
}

export default function EventCarousel({ events }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);
  const navigtae = useNavigate();

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, [currentIndex]);

  const startAutoSlide = () => {
    stopAutoSlide();
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === events.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
  };

  const stopAutoSlide = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === events.length - 1 ? 0 : prevIndex + 1
    );
    startAutoSlide();
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? events.length - 1 : prevIndex - 1
    );
    startAutoSlide();
  };

  const visitEvent = (eventUrl) => {
    return navigtae(eventUrl);
  };

  function handleEventImage(image) {
    return image
      ? `${import.meta.env.VITE_SUPABASE_PUBLIC_URL}/events/${image}`
      : "./back-up/ista-ntic-bm.jpg" || "./back-up/default-event.jpg";
  }

  return (
    <div className="relative w-full h-[95svh] overflow-hidden">
      <div
        className="absolute inset-0 flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {events.map((event) => (
          <div
            key={event.id}
            className="relative w-full h-full flex-shrink-0 bg-gradient-to-b from-black/95 via-transparent to-transparent"
            style={{
              backgroundImage: `url(${handleEventImage(event.image)})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black opacity-50"></div>{" "}
            <div className="absolute inset-0 text-white p-8 bg-gradient-to-t from-black/95 via-transparent to-transparent">
              <h2 className="text-4xl md:text-[8rem] font-bold my-4">
                {event.title}
              </h2>
              <p className="absolute bottom-20 right-20 text-xl md:text-4xl mb-2 font-bold capitalize">
                <Calendar1Icon className="inline h-20 w-auto align-middlen- ms-8 mr-2" />
                <span className="underline">{event.formated_date}</span>
              </p>
            </div>
            <button
              className="bg-[var(--background)] rounded-full p-6 grid items-center
               absolute bottom-20 left-20 cursor-pointer hover:scale-3d
               hover:animate-wiggle 
               transition-all duration-300"
              onClick={() => visitEvent(`/events/${event.id}`)}
            >
              <ArrowUpRightIcon className="md:h-15 w-auto text-[var(--primary)]" />
            </button>
          </div>
        ))}
      </div>

      <ArrowBtn onClick={prevSlide} direction={"left"} />
      <ArrowBtn onClick={nextSlide} direction={"right"} />

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {events.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? "bg-white w-4" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
