import React from "react";
import "./Card.css";


const Card = ({ image, technologies, title }) => {
  return (
    <div className="card">
      <img src={image} alt=" " className="card-image" />
      <div className="total-card">
        <div className="card-content">
          <h3 className="card-title">
            {title}</h3>
          <p className="card-technologies">{technologies}</p>
        </div>
        <div className="card-icon">
          <img src="/assets/images/Icon (8).svg" alt="" />
        </div>
      </div>
    </div>
  );
};

export default Card;
