import React, { useContext, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import { AccountProvider, AccountContext } from './contexts/AccountContext';
import { SpeechProvider, SpeechContext } from './contexts/SpeechContext';

import PinEntry from './components/PinEntry';
import Menu from './components/Menu';
import Balance from './components/Balance';
import Withdraw from './components/Withdraw';
import Deposit from './components/Deposit';
import History from './components/History';

function App() {
  const { isAuthenticated } = useContext(AccountContext);
  const { language, setLanguage, say } = useContext(SpeechContext);
  const [contrast, setContrast] = useState(false);
  const [textSize, setTextSize] = useState('medium');

  useEffect(() => {
    document.documentElement.setAttribute('data-contrast', contrast ? 'high' : 'normal');
    document.documentElement.setAttribute('data-textsize', textSize);
  }, [contrast, textSize]);

  return (
    <Router>
      <div className="settings" aria-label="accessibility settings">
        <button onClick={() => setContrast((c) => !c)} aria-label="Toggle high contrast">
          High Contrast
        </button>
        <label>
          Text size:
          <select
            value={textSize}
            onChange={(e) => setTextSize(e.target.value)}
            aria-label="Select text size"
          >
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large</option>
          </select>
        </label>
        <label>
          Language:
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select language"
          >
            <option value="en-US">English</option>
            <option value="es-ES">Español</option>
          </select>
        </label>
      </div>
      <Routes>
        <Route path="/" element={<PinEntry />} />
        <Route
          path="/menu"
          element={isAuthenticated ? <Menu /> : <Navigate to="/" />}
        />
        <Route
          path="/balance"
          element={isAuthenticated ? <Balance /> : <Navigate to="/" />}
        />
        <Route
          path="/withdraw"
          element={isAuthenticated ? <Withdraw /> : <Navigate to="/" />}
        />
        <Route
          path="/deposit"
          element={isAuthenticated ? <Deposit /> : <Navigate to="/" />}
        />
        <Route
          path="/history"
          element={isAuthenticated ? <History /> : <Navigate to="/" />}
        />
      </Routes>
    </Router>
  );
}

export default function WrappedApp() {
  return (
    <SpeechProvider>
      <AccountProvider>
        <App />
      </AccountProvider>
    </SpeechProvider>
  );
}
