import React from "react";
import "./Card.css";

const Card = ({ title, description, image }) => {
  return (
    <div className="card">
      {image && <img src={image} alt="card" />}
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default Card;
