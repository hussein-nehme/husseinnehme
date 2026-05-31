import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Donation from "./Donation";
import News from "./News";
import Join from "./Join";
import Emergency from "./Emergency";




function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
            <Route path="/donation" element={<Donation />} />
      <Route path="/news" element={<News />} />
            <Route path="/join" element={<Join />} />
      <Route path="/emergency" element={<Emergency />} />


    </Routes>
  );
}

export default App;