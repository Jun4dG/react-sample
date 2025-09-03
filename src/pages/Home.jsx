import React from "react";
import handImage from "/hand.png";
import junfordImage from "/junford.jpg";

function Home() {
  return (
    <section id="home" className="section">
      <div className="content">
        <div className="contact">
          <h1>Hi, I'm Junford.</h1>
          <img src={handImage} alt="Hand" className="hand-image" />
        </div>
        <h6>------------- a CCCI, Inc. Intern</h6>
        <img src={junfordImage} className="junford" alt="Junford" />
        <div>
          <p>
            A 21 year-old 4th year Computer Science student at Mindanao State
            University - Marawi City.
          </p>
          <p>A Research Enthusiast and an Aspiring Data Scientist.</p>
          <div id="cvLink">
            <a
              href="https://drive.google.com/file/d/131OkLZfptAbHISb_W9GBzKhxLtfA9g1x/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              Curriculum Vitae
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
