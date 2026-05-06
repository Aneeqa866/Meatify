import "../styles/production.css";
import piecesraw from "../assets/piecesraw.png";
import group286 from "../assets/Group 286.png";
import group285 from "../assets/Group 285.png";

function Production() {
  return (  
    <div className="production-main-container">
      <div className="production-container">
        <div className="production-images">
          <img src={piecesraw} alt="Production quality" className="production-img" />
        </div>
        <div className="production-text">
          <h2>PRODUCTION QUALITY<br/> COMPLIANCE</h2>
          <p>
            The quality of our product starts with the careful selection of animals. For the
            best compliance, we prefer slaughtering of our animals in the government
            slaughter houses.
          </p>
          <div className="production-info-item">
            <img src={group286} alt="Care Icon" className="info-icon" />
            <div className="info-content">
              <h3>We care for your money!</h3>
              <p>
                When you choose us, you will feel the benefit of multiple year’s experience in meat industry. Our pride is in customer
                statisfication.
              </p>
            </div>
          </div>
          <div className="production-info-item">
            <img src={group285} alt="hygiene Icon" className="info-icon" />
            <div className="info-content">
              <h3>We care for your health</h3>
              <p>
                We understand the importance of hygiene and cleanliness
                from our cattle farms to our slaughter house and from our
                slaughter house to our retail stores.
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>
  );
  
}

export default Production; 