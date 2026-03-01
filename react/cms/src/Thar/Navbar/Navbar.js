import "./Navbar.css";


   
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/home">Home</Link> |
      <Link to="/about">About</Link> |
    <Link to="/services">Services</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/login">Login</Link>
      <Link to="/signup">Signup</Link>
      <Link to="/login">Logout</Link>
    </nav>
  );
}

export default Navbar;
