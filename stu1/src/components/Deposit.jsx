import React, { useState, useContext, useEffect, useRef } from 'react';
import { AccountContext } from '../contexts/AccountContext';
import { SpeechContext } from '../contexts/SpeechContext';
import { useNavigate } from 'react-router-dom';

const Deposit = () => {
  const [amount, setAmount] = useState('');
  const [confirming, setConfirming] = useState(false);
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
    if (confirming) {
      deposit(num);
      say(`Deposited ${num} dollars. Thank you.`);
      navigate('/menu');
      return;
    }
    if (!isNaN(num) && num > 0) {
      setConfirming(true);
      say(`You are about to deposit ${num} dollars. Press submit again to confirm or cancel to abort.`);
    } else {
      say('Invalid amount, please try again');
      setAmount('');
      inputRef.current.focus();
    }
  };

  return (
    <>
      <header>BlueSky ATM</header>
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
      {confirming && <p aria-live="polite">Please confirm the transaction or press cancel.</p>}
      <button onClick={() => navigate('/menu')}>Cancel</button>
      </main>
    </>
  );
};

export default Deposit;