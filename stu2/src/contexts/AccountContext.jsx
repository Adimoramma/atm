import React, { createContext, useState } from 'react';

export const AccountContext = createContext();

export function AccountProvider({ children }) {
  const [isAuthenticated, setAuthenticated] = useState(false);
  const [balance, setBalance] = useState(1000);
  const [history, setHistory] = useState([]);

  const login = (pin) => {
    // For demo purposes PIN is hardcoded 1234
    if (pin === '1234') {
      setAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setAuthenticated(false);
  };

  const withdraw = (amount) => {
    setBalance((b) => b - amount);
    setHistory((h) => [...h, { type: 'withdraw', amount, date: new Date() }]);
  };

  const deposit = (amount) => {
    setBalance((b) => b + amount);
    setHistory((h) => [...h, { type: 'deposit', amount, date: new Date() }]);
  };

  return (
    <AccountContext.Provider value={{
      isAuthenticated,
      login,
      logout,
      balance,
      withdraw,
      deposit,
      history,
    }}>
      {children}
    </AccountContext.Provider>
  );
}
