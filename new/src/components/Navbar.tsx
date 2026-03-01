import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "./logo.png";
function Navbar(){
  return (
    <nav className="navbar">
    <img src={logo} alt="Logo"/>
      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/contact">Contactus</Link>
        
      </div>
    </nav>
  );
};

export default Navbar;
