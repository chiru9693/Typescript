import Navbar from "../Navbar/Navbar";
import "./Home.css";
import tsg from "./tsg.png";


export default function Home(){
    return(
        <>
        <Navbar/>
        
        <section className="Home">

            <h1>welcome to Thar Groups</h1>
            <img src={tsg} alt="tsg" className="thar"/>
            <p> Driven by Power. Designed for the Future.

At Thar Groups, we build vehicles that combine strength, style, and advanced technology. Our mission is to deliver reliable,
 high-performance automobiles that match modern lifestyles and conquer every road with confidence. </p>
 <div className="veh">
 <h1>🚙 Our Vehicles</h1>

<p>Discover a range of:

SUVs

Off-road vehicles

Smart mobility solutions

Future-ready electric models</p>
</div>

                
            
        
           
           
           
        </section>
        
        </>
    )
}