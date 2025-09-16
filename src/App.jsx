import React from 'react';
import './App.css';
import Login from './components/Login';
import DummyData from './pages/dummydata';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dummydata" element={<DummyData />} />
      </Routes>
    </Router>
  );
};
  
export default App;