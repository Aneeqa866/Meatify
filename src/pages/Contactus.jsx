import React from "react";
import "../styles/Contact.css";
import logo from "../assets/Asset 2@4x-8 1.png";
import { FiChevronsRight } from "react-icons/fi";
const Contactus = () => {
  return (
    <footer className="contact-section" id="contactus">
      <div className="contact-container">
        
        {/* Logo Column */}
        <div className="contact-column logo-column">
          <img src={logo} alt="Pearl Meat Logo" className="footer-logo" />
        </div>

        {/* Content Group (Links + Info) */}
        <div className="content-group">
          {/* Company Links Column */}
          <div className="contact-column links-column">
            <h3>COMPANY LINKS</h3>
            <ul> 
              <li><a className="align-items-center gap-1" href="#home"><FiChevronsRight /> HOME</a></li>
              <li><a className="align-items-center gap-1" href="#products"><FiChevronsRight /> PRODUCTS</a></li>
              <li><a className="align-items-center gap-1" href="#whypearl"><FiChevronsRight /> WHY PEARL MEAT</a></li>
              <li><a className="align-items-center gap-1" href="#aboutus"><FiChevronsRight /> ABOUT US</a></li>
             
            </ul>
          </div>

          {/* Contact Info Column */}
          <div className="contact-column info-column">
            <h3>CONTACT INFO</h3>
            <p><strong>Head office:</strong> F-11/1, Major Road <br/>opposite PTCL Exchange
  office, Islamabad.</p>
            <p><strong>Regional office:</strong> 84/B Main Iqbal Road <br/> Peshawer Road
  Rawalpindi.</p>
            <p><strong>UAN No:</strong> 0330 222 9 222</p>
            <p><strong>Email:</strong> contact@pearlmeat.com</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Contactus;
