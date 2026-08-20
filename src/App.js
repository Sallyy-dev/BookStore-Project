import './App.css';
import Navbar from './component/Navbar';
import Home from './pages/Home';
import Productdetails from './pages/Productdetails';
import { Routes, Route } from "react-router-dom";
import Searchbutton from './pages/SearchPage';
import ContactUS from './pages/ContactUS';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';

function App() {
  return (
    <div className="App">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/works/:id" element={<Productdetails />} />
        <Route path="/search" element={<Searchbutton />} />
        <Route path="/contact" element={<ContactUS />} />
      </Routes>
    </div>
  );
}

export default App;
