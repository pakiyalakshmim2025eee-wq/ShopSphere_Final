
import React, { createContext } from 'react';

const NameContext = createContext();

export const ContextProvider = ({ children }) => {
  const data = {
    name: "Pakiyalakshmi"
  };

  return (
    <NameContext.Provider value={data}>
      {children}
    </NameContext.Provider>
  );
};

export default NameContext;
