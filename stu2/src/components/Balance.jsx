import React, { useContext, useEffect } from 'react';
import { AccountContext } from '../contexts/AccountContext';
import { SpeechContext } from '../contexts/SpeechContext';
import { useNavigate } from 'react-router-dom';

const Balance = () => {
  const { balance } = useContext(AccountContext);
  const { say } = useContext(SpeechContext);
  const navigate = useNavigate();

  useEffect(() => {
    const msg = `Your current balance is ${balance} dollars.`;
    say(msg);
  }, [balance]);

  return (
    <>
      <header style={{backgroundColor:'#2d6a4f',color:'#fff',padding:'0.8rem',textAlign:'center'}}>GreenValley ATM</header>
      <main role="main" aria-labelledby="balanceHeading">
        <h1 id="balanceHeading">Balance Inquiry</h1>
        <p>Your balance: ${balance.toFixed(2)}</p>
        <button onClick={() => navigate('/menu')}>Back to Menu</button>
      </main>
    </>
  );
};

export default Balance;