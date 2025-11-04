
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import WorksheetPage from './pages/WorksheetPage';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/worksheet" element={<WorksheetPage />} />
      </Routes>
    </HashRouter>
  );
}
