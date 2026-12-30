import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { Home, Calculator, Learn, About, Contact } from './components/Pages';
import { Projects, ProjectDetail } from './components/Projects';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div className="wrap"><h1>Page not found</h1><Link to="/">Go to the home page</Link></div>} />
        </Routes>
      </main>
      <Footer designer="Josh Zechariah" />
    </BrowserRouter>
  );
}
