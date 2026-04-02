import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import EOQConstant from './components/EOQConstant';
import ProductionModel from './components/ProductionModel';
import EOQShortage from './components/EOQShortage';
import EOQGradualShortage from './components/EOQGradualShortage';
import ABCAnalysis from './components/ABCAnalysis';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/model/eoq-constant" element={<EOQConstant />} />
        <Route path="/model/production-model" element={<ProductionModel />} />
        <Route path="/model/eoq-shortage" element={<EOQShortage />} />
        <Route path="/model/eoq-gradual-shortage" element={<EOQGradualShortage />} />
        <Route path="/model/abc-analysis" element={<ABCAnalysis />} />
      </Routes>
    </Router>
  );
}

export default App;
