import { formatPrice } from '../utils/formatting.js';
import Button from './UI/Button';

function CartItem({ item, onIncrease, onDecrease }) {
  return (
    <li className="cart-item">
      <p>
        {item.name} – {item.quantity} × {formatPrice(item.price)}
      </p>
      <div className="cart-item-actions">
        <Button
          type="button"
          aria-label={`${item.name} Menge verringern`}
          onClick={onDecrease}
        >
          −
        </Button>
        <span aria-live="polite">{item.quantity}</span>
        <Button
          type="button"
          aria-label={`${item.name} Menge erhöhen`}
          onClick={onIncrease}
        >
          +
        </Button>
      </div>
    </li>
  );
}

export default CartItem;
