import "../styles/feature.css";
import group273 from "../assets/Group 273.png";
import group274 from "../assets/Group 274.png";
import group275 from "../assets/Group 275.png";
import group276 from "../assets/Group 276.png";
import group277 from "../assets/Group 277.png";


function Features() {
  return (
    <div className="features">
      <h2>REASONS TO BUY FROM PEARL MEAT</h2>
      <div className="textalign">
      <p>
        Pearl meat is one of the best quality meat providers in Pakistan. It is a brand of MHM foods and Beverages.<br />
Products that Pearl Meat currently supplying in market includes fresh Goat meat, fresh Beef meat, poultry, special meat,<br /> frozen mutton parts, vale parts and beef parts.
      </p>
      </div> 
      <div className="feature-labels">
        <span className="feature-item">
          <img src={group273} alt="Hygiene" className="feature-icon" />
          Hygiene
        </span>

        <span className="feature-item">
          <img src={group274} alt="Temperature-control-vehicles" className="feature-icon" />
          Temperature <br/>control vehicles</span>
          <span className="feature-item">
          <img src={group275} alt="bacteria-free" className="feature-icon" />
          Bacteria<br/>free</span>
           <span className="feature-item">
            <img src={group276} alt="Quality-compliance" className="feature-icon" />
          Quality<br/>compliance</span>
           <span className="feature-item">
            <img src={group277} alt="Medically-Checked" className="feature-icon" />
          Medically<br/>Checked</span>


      </div>
    </div>
  );
}

export default Features;