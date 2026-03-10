import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [auth] = useState({
    user: "Supervisor_Alpha",
    permissions: {
       "page_dashboard": { "view": true },
       "page_cities": { "view": true, "edit": true, "del": false, "new": true },
       "page_categories": { "view": true, "edit": true, "del": true, "new": true },
       "page_types": { "view": true, "edit": true, "del": false, "new": true },
      "page_transactions": { "view": true, "edit": false, "del": false }
    }
  });

  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);