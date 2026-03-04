import React, { useState, useContext, useEffect, useRef } from 'react';
import { AccountContext } from '../contexts/AccountContext';
import { useNavigate } from 'react-router-dom';
import { SpeechContext } from '../contexts/SpeechContext';

const PinEntry = () => {
  const [pin, setPin] = useState('');
  const { login } = useContext(AccountContext);
  const { say } = useContext(SpeechContext);
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const liveRef = useRef(null);

  useEffect(() => {
    say('Please enter your 4 digit PIN.');
    inputRef.current && inputRef.current.focus();
  }, []);

  const handleChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    if (value.length <= 4) {
      setPin(value);
      say('Digit entered');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(pin)) {
      say('PIN accepted. Welcome.');
      navigate('/menu');
    } else {
      say('PIN incorrect, try again');
      setPin('');
      inputRef.current.focus();
    }
  };

  return (
    <>
      <header style={{backgroundColor:'#2d6a4f',color:'#fff',padding:'1rem',textAlign:'center',borderRadius:'0 0 8px 8px'}}>GreenValley ATM Login</header>
      <main role="main" aria-labelledby="pinHeading">
        <h1 id="pinHeading">Secure Login</h1>
      <form onSubmit={handleSubmit} aria-describedby="pinInstructions">
        <div id="pinInstructions" className="sr-only">
          Enter your 4 digit PIN. The input is masked for security.
        </div>
        <input
          ref={inputRef}
          type="password"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={4}
          value={pin}
          onChange={handleChange}
          aria-label="PIN" 
        />
        <button type="submit">Enter</button>
      </form>
      <div aria-live="assertive" ref={liveRef}></div>
    </main>
    </>
  );
};

export default PinEntry;
