import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SelectProfile from './pages/SelectProfile';
import Game from './pages/Game';
import Profile from './pages/Profile';
import './App.css';


export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SelectProfile />} />
        <Route path="/game/:id" element={<Game />} />
        <Route path="/profile/:id" element={<Profile />} />
      </Routes>
    </Router>
  );
}
