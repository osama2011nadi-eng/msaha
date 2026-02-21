import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Index from './pages/Index';
import Login from './pages/Login';
import Assessment from './pages/Assessment';
import Plan from './pages/Plan';
import Routines from './pages/Routines';
import Settings from './pages/Settings';
import DistressTools from './pages/DistressTools';
import { SettingsProvider } from './context/SettingsContext';

function App() {
  return (
    <SettingsProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/routines" element={<Routines />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/distress-tools" element={<DistressTools />} />
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  );
}

export default App;
