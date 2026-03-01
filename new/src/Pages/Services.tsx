
import "./Services.css";
import se from "./se.png"
function Services(){
  return (
    <>
    <div className="page"></div>
      <img src={se} alt="se"/>
      <div className=" web">
      <ul>
        <li>Web Development</li>
        <p>🌐 What is Web Development?
Web Development is the process of building websites and web applications that run in a browser (Chrome, Edge, etc.).

It includes:

Designing pages

Adding styles

Making them interactive

Connecting to servers & databases</p>
        <li>Mobile App Development</li>
        <p>Mobile App Development is the process of creating applications that run on:

Android phones 🤖

iPhones (iOS) 🍎

Tablets

Examples:

WhatsApp

Instagram

Swiggy

Paytm

Flipkart</p>
        <li>UI / UX Design</li>
        <p>🟣 UI (User Interface)

👉 How the app looks

Includes:

Colors

Buttons

Layout

Fonts

Icons

Spacing

Example:
Navbar, cards, forms, design style

🔵 UX (User Experience)

👉 How the app feels and works

Includes:

Easy navigation

Fast loading

Simple flow

User satisfaction

Example:

Easy login

2-click checkout

Clear menus</p>
      </ul>
      </div>
    
    </>
  );
};

export default Services;
