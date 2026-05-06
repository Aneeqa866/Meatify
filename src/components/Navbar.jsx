import "../styles/Navbar.css";
import logo from "../assets/Asset 2@4x-8 1.png";

function Navbar() {
  return (
    <nav className="navbar">
      <ul className="nav-links nav-left">
        <li><a href="#home">Home</a></li>
        <li><a href="#products">Products</a></li>
      </ul>

      <div className="nav-logo">
        <img src={logo} alt="Pearl Meat Logo" className="nav-logo-img" />
      </div>

      <ul className="nav-links nav-right">
        <li><a href="#whypearl">Why Pearlmeat?</a></li>
        <li><a href="#aboutus">Any queries?</a></li>
        <li><a href="#contactus"><button className="connect-btn">Let's connect</button></a></li>
      </ul>
    </nav>
  );
}

export default Navbar;