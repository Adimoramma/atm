import React, { useState, useContext, useEffect, useRef } from 'react';
import { AccountContext } from '../contexts/AccountContext';
import { SpeechContext } from '../contexts/SpeechContext';
import { useNavigate } from 'react-router-dom';

const Deposit = () => {
  const [amount, setAmount] = useState('');
  const { deposit } = useContext(AccountContext);
  const { say } = useContext(SpeechContext);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    say('Enter deposit amount and press submit.');
    inputRef.current && inputRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!isNaN(num) && num > 0) {
      deposit(num);
      say(`Deposited ${num} dollars. Thank you.`);
      navigate('/menu');
    } else {
      say('Invalid amount, please try again');
      setAmount('');
      inputRef.current.focus();
    }
  };

  return (
    <>
      <header style={{backgroundColor:'#2d6a4f',color:'#fff',padding:'0.8rem',textAlign:'center'}}>GreenValley ATM</header>
      <main role="main" aria-labelledby="depositHeading">
        <h1 id="depositHeading">Deposit Funds</h1>
        <form onSubmit={handleSubmit}>
        <label htmlFor="depositAmount" className="sr-only">
          Amount in dollars
        </label>
        <input
          ref={inputRef}
          id="depositAmount"
          type="number"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-label="Deposit amount"
        />
        <button type="submit">Submit</button>
      </form>
      <button onClick={() => navigate('/menu')}>Cancel</button>
    </main>
    </>
  );
};

export default Deposit;