import React from "react";
import "../styles/About.css";
import chef from "../assets/chef.png"; 

const About = () => {
  return (
    <section className="about-container" id="aboutus">
      
      
      <div className="about-image">
        <img src={chef} alt="chef" />
      </div>

      
      <div className="about-content">
        <h2 className="about-heading">
          Got a question in mind? Get in touch Today!
        </h2>

        <div className="underline"></div>

        <form className="about-form">
          <div className="form-row">
            <input type="text" placeholder="Name *" />
            <input type="email" placeholder="E-mail *" />
          </div>

          <div className="form-row">
            <input type="text" placeholder="Phone Number" />
            <input type="text" placeholder="Subject *" />
          </div>

          <textarea placeholder="Message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>

    </section>
  );
};

export default About;