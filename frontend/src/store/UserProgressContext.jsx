import { createContext, useContext, useState } from 'react';

const UserProgressContext = createContext(null);

export function UserProgressContextProvider({ children }) {
  const [progress, setProgress] = useState(null);

  const showCart = () => setProgress('cart');
  const showCheckout = () => setProgress('checkout');
  const closeDialog = () => setProgress(null);

  return (
    <UserProgressContext.Provider
      value={{ progress, showCart, showCheckout, closeDialog }}
    >
      {children}
    </UserProgressContext.Provider>
  );
}

// Provider und Hook gehören fachlich zusammen und bleiben deshalb in einer Datei.
// eslint-disable-next-line react-refresh/only-export-components
export function useUserProgress() {
  const context = useContext(UserProgressContext);
  if (context === null) {
    throw new Error(
      'useUserProgress muss innerhalb von UserProgressContextProvider laufen.'
    );
  }
  return context;
}
