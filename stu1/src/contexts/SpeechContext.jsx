import React, { createContext, useState } from 'react';
import { speak } from '../speech';

export const SpeechContext = createContext();

export function SpeechProvider({ children }) {
  const [language, setLanguage] = useState('en-US');

  const say = (text) => {
    speak(text, language);
  };

  return (
    <SpeechContext.Provider value={{ language, setLanguage, say }}>
      {children}
    </SpeechContext.Provider>
  );
}
