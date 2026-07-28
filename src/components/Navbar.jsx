import logo from "../assets/Media.jpg";
import { Link } from "react-router-dom";

function Navbar(){
    return(
        <nav className="navbar">
            <div className="logo-container">
                <img src={logo} alt="KRF Logo" className="logo-image" />
                <p className="logo-name">KRF</p>
               </div>
               <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/menu">Menu</Link></li>
                <li><Link to="/reservation">Reservation</Link></li>
                <li><Link to="/about">About</Link></li>
                
                <li><Link to="/register">Register</Link></li>
               </ul>
               
              
        </nav>
    );
}
export default Navbar;