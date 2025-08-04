import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';

// Import portfolio components
import HomePage from './components/HomePage';
import SoftwareDeveloper from './components/portfolios/SoftwareDeveloper';
import GraphicDesigner from './components/portfolios/GraphicDesigner';
import MarketingSpecialist from './components/portfolios/MarketingSpecialist';
import Photographer from './components/portfolios/Photographer';
import DataScientist from './components/portfolios/DataScientist';

// Global styles
const GlobalContainer = styled.div`
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  margin: 0;
  padding: 0;
  box-sizing: border-box;

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
`;

const App: React.FC = () => {
  return (
    <GlobalContainer>
      <Router>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/software-developer" element={<SoftwareDeveloper />} />
            <Route path="/graphic-designer" element={<GraphicDesigner />} />
            <Route path="/marketing-specialist" element={<MarketingSpecialist />} />
            <Route path="/photographer" element={<Photographer />} />
            <Route path="/data-scientist" element={<DataScientist />} />
          </Routes>
        </motion.div>
      </Router>
    </GlobalContainer>
  );
};

export default App;
