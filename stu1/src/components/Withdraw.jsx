import React, { useState, useContext, useEffect, useRef } from 'react';
import { AccountContext } from '../contexts/AccountContext';
import { SpeechContext } from '../contexts/SpeechContext';
import { useNavigate } from 'react-router-dom';

const Withdraw = () => {
  const [amount, setAmount] = useState('');
  const [confirming, setConfirming] = useState(false);
  const { withdraw } = useContext(AccountContext);
  const { say } = useContext(SpeechContext);
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    say('Enter withdrawal amount and press submit.');
    inputRef.current && inputRef.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (confirming) {
      // final confirmation
      withdraw(num);
      say(`Dispensing ${num} dollars. Please take your cash.`);
      navigate('/menu');
      return;
    }
    if (!isNaN(num) && num > 0) {
      setConfirming(true);
      say(`You are about to withdraw ${num} dollars. Press submit again to confirm or cancel to abort.`);
    } else {
      say('Invalid amount, please try again');
      setAmount('');
      inputRef.current.focus();
    }
  };

  return (
    <>
      <header>BlueSky ATM</header>
      <main role="main" aria-labelledby="withdrawHeading">
        <h1 id="withdrawHeading">Cash Withdrawal</h1>
        <form onSubmit={handleSubmit}>
        <label htmlFor="withdrawAmount" className="sr-only">
          Amount in dollars
        </label>
        <input
          ref={inputRef}
          id="withdrawAmount"
          type="number"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          aria-label="Withdrawal amount"
        />
        <button type="submit">Submit</button>
      </form>
      {confirming && <p aria-live="polite">Please confirm the transaction or press cancel.</p>}
      <button onClick={() => navigate('/menu')}>Cancel</button>
      </main>
    </>
  );
};

export default Withdraw;