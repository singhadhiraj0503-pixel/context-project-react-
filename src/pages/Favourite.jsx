import React from "react";
import RecipieCard from "../components/RecipieCard";

const Favourite = () => {
  const favourite = JSON.parse(localStorage.getItem("favourite")) || [];

  let render = favourite.map((recipie) => (
    <RecipieCard recipie={recipie} key={recipie.id} />
  ));

  return (
    <div className="flex gap-5 flex-wrap">
      {favourite.length > 0 ? render : "No recipie found"}
    </div>
  );
};

export default Favourite;
