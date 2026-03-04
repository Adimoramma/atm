import React, { createContext, useState } from 'react';
import { speak } from '../speech';

export const SpeechContext = createContext();

export function SpeechProvider({ children }) {
  // default to British English voice for stu3
  const [language, setLanguage] = useState('en-GB');

  const say = (text) => {
    speak(text, language);
  };

  return (
    <SpeechContext.Provider value={{ language, setLanguage, say }}>
      {children}
    </SpeechContext.Provider>
  );
}
