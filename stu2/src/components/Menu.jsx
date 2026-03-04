import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SpeechContext } from '../contexts/SpeechContext';
import { AccountContext } from '../contexts/AccountContext';

const Menu = () => {
  const navigate = useNavigate();
  const { say } = useContext(SpeechContext);
  const { logout } = useContext(AccountContext);

  useEffect(() => {
    say('Main menu. Press 1 for balance, 2 for withdrawal, 3 for deposit, 4 for history, 5 to logout.');
  }, []);

  const handleKey = (e) => {
    switch (e.key) {
      case '1':
        navigate('/balance');
        break;
      case '2':
        navigate('/withdraw');
        break;
      case '3':
        navigate('/deposit');
        break;
      case '4':
        navigate('/history');
        break;
      case '5':
        logout();
        navigate('/');
        break;
      default:
        break;
    }
  };

  return (
    <>
      <header style={{backgroundColor: '#2d6a4f', color: '#fff', padding: '1rem', textAlign: 'center', fontSize: '1.8rem', borderRadius: '0 0 8px 8px'}}>GreenValley ATM</header>
      <main role="main" onKeyDown={handleKey} tabIndex={0} aria-labelledby="menuHeading">
        <h1 id="menuHeading">Main Menu</h1>
        <ul className="menu-grid">
          <li>
            <button onClick={() => navigate('/balance')} aria-label="Balance inquiry">
              1. Balance
            </button>
          </li>
        <li>
          <button onClick={() => navigate('/withdraw')} aria-label="Withdraw cash">
            2. Withdraw
          </button>
        </li>
        <li>
          <button onClick={() => navigate('/deposit')} aria-label="Deposit funds">
            3. Deposit
          </button>
        </li>
        <li>
          <button onClick={() => navigate('/history')} aria-label="Transaction history">
            4. History
          </button>
        </li>
        <li>
          <button onClick={() => { logout(); navigate('/'); }} aria-label="Logout">
            5. Logout
          </button>
        </li>
      </ul>
    </main>
    </>
  );
};

export default Menu;