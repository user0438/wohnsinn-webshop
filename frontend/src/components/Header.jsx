import Button from './UI/Button';
import logoImg from '../assets/logo.png';
import { useCart } from './../store/CartContext';

function Header() {
  const { items } = useCart();
  const totalCartItems = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header id="main-header">
      <div id="title">
        <img src={logoImg} alt="Gaming Accessoires" />
        <h1>Gaming Accessoires</h1>
      </div>
      <nav aria-label="Hauptnavigation">
        <Button type="button" textOnly disabled>
          Warenkorb ({totalCartItems})
        </Button>
      </nav>
    </header>
  );
}

export default Header;
