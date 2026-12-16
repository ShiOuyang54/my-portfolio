import '../style.css';
import { HashRouter, Routes, Route } from 'react-router-dom';

import Header from '../components/Header.jsx';
import Footer from '../components/Footer.jsx';

import Home from '../pages/Home.jsx';
import About from '../pages/About.jsx';
import Work from '../pages/Work.jsx';
import Resume from '../pages/Resume.jsx';

function App() {
  return (
    <HashRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/work" element={<Work />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>

      <Footer />
    </HashRouter>
  );
}

export default App;