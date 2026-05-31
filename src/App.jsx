import { Routes, Route } from "react-router-dom";
import Home from "./home";
import About from "./about";
import Donation from "./donation";
import News from "./news";
import Join from "./join";
import Emergency from "./emergency";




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
