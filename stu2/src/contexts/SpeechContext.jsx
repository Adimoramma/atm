import React, { createContext, useState } from 'react';
import { speak } from '../speech';

export const SpeechContext = createContext();

export function SpeechProvider({ children }) {
  // default to Spanish voice for stu2
  const [language, setLanguage] = useState('es-ES');

  const say = (text) => {
    speak(text, language);
  };

  return (
    <SpeechContext.Provider value={{ language, setLanguage, say }}>
      {children}
    </SpeechContext.Provider>
  );
}
