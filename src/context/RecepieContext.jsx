import React, { createContext, useState } from "react";

export const recepiecontext = createContext(null);

const RecepieContext = (props) => {
  const initialData = [
    {
      id: "pizza",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
      title: "Margherita Pizza",
      description:
        "Simple and delicious pizza with tomato, mozzarella, and basil.",
      ingredients: [
        "1 pizza dough",
        "1/2 cup tomato sauce",
        "200g mozzarella cheese",
        "Fresh basil leaves",
        "1 tbsp olive oil",
      ],
      instructions: [
        "Preheat oven to 220°C.",
        "Spread tomato sauce over pizza dough.",
        "Add mozzarella slices evenly.",
        "Bake for 12-15 minutes until crust is golden.",
        "Top with fresh basil leaves before serving.",
      ],
    },
  ];

  const [data, setdata] = useState(initialData);
  console.log(data);

  return (
    <recepiecontext.Provider value={{ data, setdata }}>
      {props.children}
    </recepiecontext.Provider>
  );
};

export default RecepieContext;
