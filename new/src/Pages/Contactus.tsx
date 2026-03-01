import './Contactus.css';
function Contact(){
    return(
        <>
        <div className="contact">
            <h1>Contact Us</h1>
        
            <b>Address</b>
            <p>999 DEV Street, Resarch City, Tc 12349</p>
            <b>Email</b>
            <p>contact@CCtechnologies.com</p>
        </div>
        <div className="contact-form">
           Name: <input type="text" placeholder="enter your name" /><br></br>
            Email:<input type="email" placeholder="enter your email" /><br></br>
            Message<textarea placeholder="enter your message"></textarea><br></br>
            <button className="submitbutton">Submit</button>
        
        </div>
        </>
    )
}
export default Contact;