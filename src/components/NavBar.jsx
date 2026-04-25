import React from "react";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <nav className="w-full p-4 flex justify-center items-center gap-10 text-xl">
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "text-white font-semibold px-4 py-2 bg-gray-600 rounded-full"
            : "text-black"
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/recipies"
        className={({ isActive }) =>
          isActive
            ? "text-white font-semibold px-4 py-2 bg-gray-600 rounded-full"
            : "text-black"
        }
      >
        Recipies
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive
            ? "text-white font-semibold px-4 py-2 bg-gray-600 rounded-full"
            : "text-black"
        }
      >
        About
      </NavLink>
      <NavLink
        to="/create-recipie"
        className={({ isActive }) =>
          isActive
            ? "text-white font-semibold px-4 py-2 bg-gray-600 rounded-full"
            : "text-black"
        }
      >
        Create
      </NavLink>
      <NavLink
        to="/favourites"
        className={({ isActive }) =>
          isActive
            ? "text-white font-semibold px-4 py-2 bg-gray-600 rounded-full"
            : "text-black"
        }
      >
        Favourites
      </NavLink>
    </nav>
  );
};

export default NavBar;
