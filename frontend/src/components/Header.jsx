import { useCart } from './../store/CartContext';
import { useUserProgress } from './../store/UserProgressContext';
import Button from './UI/Button';
import logoImg from '../assets/logo.png';

function Header() {
  const { items } = useCart();
  const { showCart } = useUserProgress();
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
        <Button type="button" textOnly onClick={showCart}>
          Warenkorb ({totalCartItems})
        </Button>
      </nav>
    </header>
  );
}

export default Header;
