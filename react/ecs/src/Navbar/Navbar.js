import './Navbar.css'
import { Link } from 'react-router-dom';
function Navbar(){
    return(
        <>
        
         <nav class="navbar">
            <div class="logo">ARCS</div>
            <div class="nav-links">
                <p><Link to="/home">Home</Link></p>
                <p>Fashion</p>
                <p>Mobiles</p>
                <p>Electronics</p>
                <p><Link to="/login">Login/Signup</Link></p>
                <p>🛒Cart(0)</p>
            </div>
        </nav>
         <h1>Welcome to ARCS</h1>
        </>
    )
}
export default Navbar;