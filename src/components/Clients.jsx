import "../styles/Clients.css";
import groupImg from "../assets/Group 122.png";
import image1 from "../assets/image 1.png";
import logo1 from "../assets/logo 1.png";

function Clients() {
  return (
    <div className="clients">
      <div className="client-item">
        <div className="hex"><img src={groupImg} alt="Pearl Continental" className="hex-img" /></div>
      </div>
      <div className="client-item">
        <div className="hex"><img src={image1} alt="Marriott" className="hex-img marriott-logo" /></div>
      </div>
      <div className="client-item">
        <div className="hex"><img src={logo1} alt="CSD" className="hex-img" /></div>
      </div>
    </div>
  );
}

export default Clients;