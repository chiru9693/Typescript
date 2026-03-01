import "./Services.css";
import Navbar from "../Navbar/Navbar";

import veh from "./veh.jpeg";
import aft from "./aft.jpeg"
import bot from "./bot.jpeg"
import nty from "./nty.jpeg"
import fin from "./fin.jpeg"
export default function Services(){
    return(
    
        <>
        <Navbar/>
        
  <div class="Services">

        <dt>Vehicle Manufacturing</dt>
<dd>Designing and producing cars (petrol, diesel, electric, hybrid)</dd>
<img src={veh} alt="veh"/>
<dt>Car Sales</dt>
<dd>Selling new cars
    <img src={bot} alt="bot"/>
Selling used/pre-owned cars</dd>
<dt>After sales services</dt>
<dd>Regular servicing and maintenance
Repairs and spare parts replacement</dd>
<img src={aft} alt="aft"/>
<dt>Warranty Services</dt>
<dd>
Free repairs or replacements during warranty period
Extended warranty plans</dd>
<img src={nty} alt="nty"/>




<dt>Financing & Insurance</dt>
<dd>car loans and Insurance operations</dd>
<img src={fin} alt="fin"/>
</div>
 </>
    )
}