import {Link} from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import "./Login.css";


export default function Login(){
    return(
        <>
        <Navbar/>
        
        <div className="log">
        <label>Email:</label>
        <input type="text" placeholder="username"></input><br></br>
        <label>password:</label>
        <input type="password" placeholder="enter your password"></input><br></br>
        
        <Link to="/home"><button>Login</button></Link>
        
        </div>

        
        </>
    )

} 