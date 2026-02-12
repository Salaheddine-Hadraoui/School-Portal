import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Settings, Calendar, Book, Clock, UserRound, Menu } from "lucide-react";
import { useSelector } from "react-redux";
import UserAvatar from "./UserAvatar";

export default function Navigation({ setIsLogOut }) {
  const [isOpen, setIsOpen] = useState(false);
  const { role, user } = useSelector((state) => state.authUser);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home", icon: Calendar },
    { path: "/events", label: "Events", icon: Calendar },
    { path: "/courses", label: "Courses", icon: Book },
    { path: "/schedule", label: "Schedule", icon: Clock },
    ...(role
      ? [{ path: "/dashboard", label: "Admin Dashboard", icon: Settings }]
      : []),
  ];

  const loginNav = {
    path: "/entrer/join-us",
    label: "M’inscrire",
    icon: UserRound,
  };

  return (
    <nav className="bg-[var(--primary)] w-full top-0 start-0 border-b border-gray-200 dark:border-gray-600">
      <div
        className={`max-w-screen-xl flex flex-wrap items-center ${
          location.pathname === loginNav.path
            ? "justify-center"
            : "justify-between"
        } mx-auto px-4 py-3`}
      >
        <NavLink
          to="/"
          className="flex items-center justify-center space-x-3 rtl:space-x-reverse"
        >
          <img src="/OFPPT.png" className="h-12" alt="Ofppt Logo" />
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            <span className="text-green-500">I</span>
            NB
            <span className="text-blue-600">M</span>
          </span>
        </NavLink>

        {location.pathname !== loginNav.path && (
          <div
            className={`flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse`}
          >
            {user && role === "user" ? (
              <UserAvatar user={user} setIsLogOut={setIsLogOut} />
            ) : !user && !role ? (
              <NavLink
                to={loginNav.path}
                className="flex items-center gap-2 p-3 md:px-6 py-2 text-sm md:text-[18px] font-bold text-blue-600 bg-white rounded-lg 
              border-t-2 border-l-2 border-b-2 border-r-2 
              border-t-white border-l-white border-b-blue-600 border-r-blue-600 
              transition-all duration-1000 
              hover:border-t-blue-600 hover:border-l-blue-600 
              hover:border-b-sky-400 hover:border-r-sky-400 
              hover:shadow-[5px_5px_rgba(59,130,246,0.4),10px_10px_rgba(59,130,246,0.3),15px_15px_rgba(59,130,246,0.2)]"
              >
                <span>{loginNav.label}</span>
                {loginNav.icon && (
                  <loginNav.icon className="w-5 md:w-8 h-5 md:h-8" />
                )}
              </NavLink>
            ) : null}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center p-2 ms-1.5 w-10 h-10 justify-center
                text-sm text-gray-500 border-2 border-transparent rounded-lg lg:hidden
                hover:bg-gray-100"
              style={{ borderColor: isOpen && "var(--accent-v2)" }}
              aria-controls="navbar-sticky"
              aria-expanded={isOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        )}

        {location.pathname !== loginNav.path && (
          <div
            className={`absolute top-14 left-0 w-full z-10 lg:static lg:block
               lg:w-auto p-10 min-[1020px]:p-0 lg:order-1 ${
                 isOpen ? "block bg-[var(--primary)]" : "hidden"
               } lg:flex lg:space-x-4`}
          >
            <ul
              className="flex flex-col gap-1.5 p-4 md:p-2 mt-4 font-medium
             border border-gray-100 rounded-lg lg:space-x-4 rtl:space-x-reverse lg:flex-row lg:mt-0 lg:border-0"
            >
              {navItems.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      isActive
                        ? "m-0 flex items-center space-x-1 px-4 py-2 rounded-2xl rounded-bl-none transition-[border-radius] duration-300 text-sm font-medium border-2 border-white text-[var(--accent-v2)]"
                        : "m-0 flex items-center space-x-1 px-4 py-2 rounded-2xl text-sm font-medium border-2 border-transparent hover:border-white text-white"
                    }
                  >
                    <link.icon className="h-4 w-4" />
                    <span>{link.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
