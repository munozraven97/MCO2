
import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('Light');
  const [saving, setSaving] = useState(false);

  const updateTheme = (newTheme) => {
    setSaving(true);

    setTimeout(() => {
      setTheme(newTheme);
      setSaving(false);
    }, 1000);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        saving,
        updateTheme
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
