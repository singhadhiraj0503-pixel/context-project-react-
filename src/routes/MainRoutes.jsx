import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Recipies from "../pages/Recipies";
import About from "../pages/About";
import Create from "../pages/Create";
import SingleRecipie from "../pages/SingleRecipie";
import NotFound from "../pages/NotFound";
import Favourite from "../pages/Favourite";

const MainRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/recipies" element={<Recipies />} />
      <Route path="/recipies/detail/:id" element={<SingleRecipie />} />
      <Route path="/about" element={<About />} />
      <Route path="/create-recipie" element={<Create />} />
      <Route path="/favourites" element={<Favourite />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default MainRoutes;
