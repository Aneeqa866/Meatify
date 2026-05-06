import React from "react";
import "../styles/WhyPearl.css";
import butcher from "../assets/butcher.png"; // adjust path if needed
import image1 from "../assets/image 1.png";
import group122 from "../assets/Group 122.png";
import logo1 from "../assets/logo 1.png";

const Whypearl = () => {
  return (
    <section className="why-container" id="whypearl">
      <div className="why-content">
        <h2 className="why-heading">
          We are trusted by Professionals!
        </h2>

        <p className="why-text">
          Our meat is supplied to Pakistan’s best hotel chain’s including
          Pearl Continental and Marriott. We have our retail stores at
          CSD Super and CSD Westridge Rawalpindi.
        </p>

        <div className="why-brands">
          <img src={image1} alt="Brand 1" />
          <img src={group122} alt="Brand 2" />
          <img src={logo1} alt="Brand 3" />
        </div>
      </div>

      <div className="why-image">
        <img src={butcher} alt="butcher" />
      </div>
    </section>
  );
};

export default Whypearl;