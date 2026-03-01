import { BrowserRouter,Route,Routes } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Home from "../Home/Home";
import Login from "../Login/Login";
export default function Link1(){
    return(
        <>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Navbar/>}></Route>
            <Route path="/home" element={<Home/>}></Route>
            <Route path="/login" element={<Login/>}></Route>
            </Routes>
            </BrowserRouter>
            </>
    )
}