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
      <header>RedStar ATM</header>
      <main role="main" onKeyDown={handleKey} tabIndex={0} aria-labelledby="menuHeading">
        <h1 id="menuHeading">Main Menu</h1>
        <ul className="menu-horizontal">
          <li>
            <button onClick={() => navigate('/balance')} aria-label="Balance inquiry">
              💰
            </button>
          </li>
        <li>
          <button onClick={() => navigate('/withdraw')} aria-label="Withdraw cash">
            🧾
          </button>
        </li>
        <li>
          <button onClick={() => navigate('/deposit')} aria-label="Deposit funds">
            📥
          </button>
        </li>
        <li>
          <button onClick={() => navigate('/history')} aria-label="Transaction history">
            📜
          </button>
        </li>
        <li>
          <button onClick={() => { logout(); navigate('/'); }} aria-label="Logout">
            🚪
          </button>
        </li>
      </ul>
    </main>
    </>
  );
};

export default Menu;