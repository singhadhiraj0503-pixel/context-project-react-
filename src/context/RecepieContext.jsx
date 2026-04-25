import React, { createContext, useEffect, useState } from "react";

export const recepiecontext = createContext(null);

const RecepieContext = (props) => {
  // const initialData = [
  //   {
  //     id: "pizza",
  //     image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
  //     title: "Margherita Pizza",
  //     description:
  //       "Simple and delicious pizza with tomato, mozzarella, and basil.",
  //     ingredients: "1 pizza dough",
  //     instructions: "Preheat oven to 220°C.",
  //   },
  // ];

  const [data, setdata] = useState([]);
  // console.log(data);

  useEffect(() => {
    setdata(JSON.parse(localStorage.getItem("recipies")) || []);
  }, []);

  return (
    <recepiecontext.Provider value={{ data, setdata }}>
      {props.children}
    </recepiecontext.Provider>
  );
};

export default RecepieContext;
