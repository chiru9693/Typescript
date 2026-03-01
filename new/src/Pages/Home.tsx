import "./Home.css"
import cc from "./cc.png"
function Home(){
  return (
    <>
    <div className="page">
      
      <h1>Welcome to CC Technologys</h1>
      
      <p>CC Technologies is a global Digital Acceleration and IT solutions partner serving enterprises with technology and business solutions.
         Its website (cc-technologies.com) presents the company as focused on enabling modern businesses to grow, innovate,
         and improve operational efficiency through digital transformation services.</p>
         <h1>📍 Company Identity Summary</h1>
<p>Name: CC Technologies IT (P) Ltd. 

Founded: 1980 

Industry: Software development, digital transformation, IT consulting. 

Headquarters: Cochin (kadapa), andhrapradesh, India with international presence. 

Focus: Helping enterprises digitally transform with modern platforms, automation, SAP & cloud</p>
    </div>
    <img src={cc} alt="cc"/></>
  );
};

export default Home;
