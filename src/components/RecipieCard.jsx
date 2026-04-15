import React from "react";
import { Link } from "react-router-dom";

const RecipieCard = (props) => {
  const { id, image, title, description, instructions } = props.recipie;

  return (
    <Link to={`/recipies/detail/${id}`}>
      <div className="w-[20vw] p-4 text-center border border-black mb-2 rounded-2xl overflow-hidden">
        <img
          className="w-full object-cover object-center rounded-2xl"
          src={image}
          alt=""
        />
        <h1 className="text-2xl font-bold underline p-2">{title}</h1>
        <p className="text-xl italic p-2">
          {description.slice(0, 100)}...
          <small className="text-blue-500">more</small>
        </p>
        <p className="text-md font-semibold text-center">
          {instructions.slice(0, 100)}...
          <small className="text-blue-500">more</small>
        </p>
      </div>
    </Link>
  );
};

export default RecipieCard;
