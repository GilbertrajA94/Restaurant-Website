import "./App.css";
//import Hero from "../components/Hero";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Reservation from "./pages/Reservation";
import Register from "./pages/Register";
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  return (
   
      <BrowserRouter>
      <Navbar/>
      <div>
        <p>
          Welcome to KRF Restaurant!
          </p>
          
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/about" element={<About />} />
        <Route path="/register" element={<Register />} />
      </Routes>
        </div>
      </BrowserRouter>
   
    
  );
}
export default App;