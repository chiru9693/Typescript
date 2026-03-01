import Navbar from '../Navbar/Navbar';
import './Signup.css';
import { Link } from 'react-router-dom';
function Signup(){
    return(
        <>
        <Navbar/>
        <h2>Signup Page</h2>
        <div class="signup">
        <label>Full Name:</label>
        <input type="text" placeholder='Enter your Full Name'></input><br></br>
        <label>Email:</label>
        <input type="email" placeholder='Enter your Email'></input><br></br>
        <label>Create Password:</label>
        <input type='password' placeholder='Enter your Password'></input><br></br>
        <label>Confirm Password:</label>
        <input type='password' placeholder='Confirm your Password'></input><br></br>
        <Link to="/Login"><button>Signup</button></Link></div>
        </>
    )
}
export default Signup;