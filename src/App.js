import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CarteList from './components/CarteList';
import CarteDetail from './components/CarteDetail';
import './styles.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<CarteList />} />
          <Route path="/carte/:id" element={<CarteDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;