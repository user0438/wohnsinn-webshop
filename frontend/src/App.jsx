import Accessories from './components/Accessories';
import Header from './components/Header';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import { CartContextProvider } from './store/CartContext';
import { UserProgressContextProvider } from './store/UserProgressContext';

function App() {
  return (
    <>
      <UserProgressContextProvider>
        <CartContextProvider>
          <Header />
          <main>
            <Accessories />
          </main>
          <Cart />
          <Checkout />
        </CartContextProvider>
      </UserProgressContextProvider>
    </>
  );
}

export default App;
