import Accessories from './components/Accessories';
import Header from './components/Header';
import Cart from './components/Cart';
import { CartContextProvider } from './store/CartContext';

function App() {
  return (
    <>
      <CartContextProvider>
        <Header />
        <main>
          <Accessories />
          <Cart />
        </main>
      </CartContextProvider>
    </>
  );
}

export default App;
