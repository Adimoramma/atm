import React, { useContext, useEffect } from 'react';
import { AccountContext } from '../contexts/AccountContext';
import { SpeechContext } from '../contexts/SpeechContext';
import { useNavigate } from 'react-router-dom';

const History = () => {
  const { history } = useContext(AccountContext);
  const { say } = useContext(SpeechContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (history.length === 0) {
      say('No transactions yet.');
    } else {
      say(`You have ${history.length} transactions.`);
    }
  }, [history]);

  return (
    <>
      <header style={{textAlign:'center',fontSize:'1.5rem',marginBottom:'1rem'}}>RedStar ATM</header>
      <main role="main" aria-labelledby="historyHeading">
        <h1 id="historyHeading">Transaction History</h1>
        {history.length === 0 ? (
          <p>No records</p>
        ) : (
          <ul>
            {history.map((tx, idx) => (
              <li key={idx}>
                {tx.date.toLocaleString()}: {tx.type} ${tx.amount}
              </li>
            ))}
          </ul>
        )}
        <button onClick={() => navigate('/menu')}>Back to Menu</button>
      </main>
    </>
  );
};

export default History;