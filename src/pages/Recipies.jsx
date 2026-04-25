import React, { useContext } from "react";
import { recepiecontext } from "../context/RecepieContext";
import RecipieCard from "../components/RecipieCard";

const Recipies = () => {
  let { data } = useContext(recepiecontext);

  let render = data.map((recipie) => (
    <RecipieCard recipie={recipie} key={recipie.id} />
  ));

  return (
    <div className="flex gap-5 flex-wrap">
      {data.length > 0 ? render : "No recipie found"}
    </div>
  );
};

export default Recipies;
