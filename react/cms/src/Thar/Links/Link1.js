import { BrowserRouter,Route,Routes } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Home from "../Home/Home";

import About from "../About/About";
import Services from "../Services/Services";

import Login from "../Login/Login";
import Signup from "../Signup/Signup";


import Contact from "../Contact/Contact";
export default function Link1(){
    return(
        <>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Navbar/>}></Route>
            <Route path="/home" element={<Home/>}></Route>
            
            <Route path="/about" element={<About/>}></Route>
            <Route path="/services" element={<Services/>}></Route>
          
            <Route path="/contact" element={<Contact/>}></Route>
            
            <Route path="/login" element={<Login/>}></Route>
            <Route path="/signup" element={<Signup/>}></Route>
            
            
        </Routes>
        </BrowserRouter>
        </>
    )
}