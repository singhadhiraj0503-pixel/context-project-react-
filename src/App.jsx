import React from "react";
import MainRoutes from "./routes/MainRoutes";
import NavBar from "./components/NavBar";

const App = () => {
  return (
    <div className="size-full p-4">
      <NavBar />
      <MainRoutes />
    </div>
  );
};

export default App;
