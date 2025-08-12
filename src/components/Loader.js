import React, { useContext } from "react";
import { LoadingContext } from "../context/LoadingContext";
import "./Loader.css";

const Loader = () => {
  const { loading } = useContext(LoadingContext);

  if (!loading) return null;

  return (
    <div className="loader-overlay">
      <div className="spinner"></div>
    </div>
  );
};

export default Loader;
