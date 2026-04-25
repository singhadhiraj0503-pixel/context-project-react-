import React, { useEffect } from "react";
import axios from "../utils/axios";

const Home = () => {
  const productData = async () => {
    try {
      const { data } = await axios.get("/products");
      console.log(data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    productData();
  });

  return (
    <div className="w-full font-mono text-center">
      <h1 className="text-3xl mb-10">Home page</h1>
      <button
        onClick={productData}
        className="text-2xl px-5 py-2 bg-emerald-600 text-white rounded"
      >
        Get Data
      </button>
    </div>
  );
};

export default Home;
