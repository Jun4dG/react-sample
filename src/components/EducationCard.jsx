import React from "react";

function EducationCard({ education }) {
  return (
    <div className="education">
      <img
        src={education.image}
        alt="Education"
        className="education-image"
      />
      <h2>{education.level}</h2>
      <h3>{education.institution}</h3>
      <p>{education.year}</p>
      <p>{education.description}</p>
      <p>{education.standing}</p>
    </div>
  );
}

export default EducationCard;
