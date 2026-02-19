import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";

import About from "../pages/About";
import Post from "../pages/Post";
import SurvivalGuide from "../pages/SurvivalGuide";
import Room from "../pages/Room";
import PG from "../pages/PG";
import Jobs from "../pages/Jobs";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Food from "../pages/Food";
import Travel from "../pages/Travel";
import Contact from "../pages/Contact";
import Healthcare from "../pages/Healthcare";



const Navroutings = () => {
  return (
    <Routes>
      {/* Home Page Route */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={< About />} />
      <Route path="/post" element={< Post />} />
      <Route path="/rooms" element={< Room />} />
      <Route path="/pg" element={< PG />} />
      <Route path="/jobs" element={< Jobs />} />
      <Route path="/food" element={< Food />} />
      <Route path="/travel" element={< Travel />} />
      <Route path="/healthcare" element={< Healthcare />} />
      <Route path="/contact" element={< Contact />} />
      <Route path="/login" element={< Login />} />
      <Route path="/register" element={< Register />} />
      {/* About Page Route */}


      {/* You can add more routes here */}
    </Routes>
  );
};

export default Navroutings;
