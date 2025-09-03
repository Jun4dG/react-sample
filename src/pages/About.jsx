import React, { useState } from "react";
import EducationCard from "../components/EducationCard";

function About() {
  const educationList = [
    {
      image: "/msu.jpg",
      level: "College",
      institution: "Mindanao State University - Marawi City",
      year: "2021 - present",
      description: "Bachelor of Science in Computer Science",
      standing: "CGPA: 1.48",
    },
    {
      image: "/socotech.jpg",
      level: "Senior High School",
      institution: "Southway College of Technology",
      year: "2019 - 2021",
      description: "TVL - ICT Computer System Servicing NCII",
      standing: "With High Honors",
    },
    {
      image: "/dlmnhs.jpg",
      level: "Junior High School",
      institution: "Datu Lipus Makapandong National High School",
      year: "2015 - 2019",
      description: "",
      standing: "With Honors",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentEducation = educationList[currentIndex];

  const nextEducation = () => {
    if (currentIndex < educationList.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevEducation = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <>
      <div id="educ" className="educsection-title">
        <h1>Educations</h1>
      </div>
      <section className="section">
        <div className="content">
          <EducationCard education={currentEducation} />
          <div className="navigation-arrows">
            <button onClick={prevEducation} disabled={currentIndex === 0}>
              &#9664;
            </button>
            <button
              onClick={nextEducation}
              disabled={currentIndex === educationList.length - 1}
            >
              &#9654;
            </button>
          </div>
        </div>
      </section>

      <div id="org" className="orgsection-title">
        <h1>Organizations</h1>
      </div>
      <section className="section-organizations">
        <div className="scrollable-content">
          <div className="organization-item">
            <img src="/ssg.jpg" alt="MSU-Main SSG" />
            <h3>MSU-Main SSG</h3>
            <p>CICS Chief Minister 2024-2025</p>
          </div>
          <div className="organization-item">
            <img src="/bytes.jpg" alt="MSU-BYTES" />
            <h3>MSU-BYTES CICS Student Council</h3>
            <p>President 2024-2025</p>
          </div>
          <div className="organization-item">
            <img src="/chc.jpg" alt="MSU-Commuters Hardcore" />
            <h3>MSU-Commuters Hardcore</h3>
            <p>VP for Press and Information 2024-2025</p>
          </div>
          <div className="organization-item">
            <img src="/cursor.jpg" alt="The Cursor" />
            <h3>The Cursor - CICS Student Publication</h3>
            <p>Layout Editor 2023-2024</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
