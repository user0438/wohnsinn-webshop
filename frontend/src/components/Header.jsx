import Button from './UI/Button.jsx';
import logoImg from '../assets/logo.png';

export default function Header() {
  return (
    <header id="main-header">
      <div id="title">
        <img src={logoImg} alt="Gaming Accessoires" />
        <h1>Gaming Accessoires</h1>
      </div>
      <nav aria-label="Hauptnavigation">
        <Button type="button" textOnly disabled>
          Warenkorb (0)
        </Button>
      </nav>
    </header>
  );
}
