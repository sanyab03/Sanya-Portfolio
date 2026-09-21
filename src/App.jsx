import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Footer from './components/Footer';
// import topography from './assets/topography.svg';
import Skills from './components/Skills';


function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Home Route with combined sections */}
          <Route
            path="/"
            element={
              <>
                <Home />
                <div
                  className="shared-background-wrapper"
                  style={{
                    backgroundRepeat: 'repeat',
                    backgroundSize: '54rem',
                    backgroundColor: '#101010ff',
                  
                  }}
                >
                  <Experience />
                  <Projects />
                  <Skills />
                </div>
                <Footer />
              </>
            }
          />
         
        </Routes>
      </div>
    </Router>
  );
}

export default App;
