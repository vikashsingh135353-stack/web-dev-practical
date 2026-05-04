import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./home";
import About from "./about";
import Contact from "./contact";
import Liveinput from "./liveinput";

function App(){
    return(
        <Router>
            <nav>
              <Link to="/">Home</Link> |{" "}
              <Link to="/about">About</Link> |{" "}
              <Link to="/contact">Contact</Link> |{" "}
              <Link to="/input">Live Input</Link>
            </nav>

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/input" element={<Liveinput />} /> 
            </Routes>
        </Router>
    );
}
export default App;