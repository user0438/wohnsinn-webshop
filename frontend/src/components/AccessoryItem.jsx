import Button from './UI/Button.jsx';
import { formatPrice } from '../utils/formatting.js';

export default function AccessoryItem({ accessory }) {
  return (
    <li className="accessory-item">
      <article>
        <img
          src={`http://localhost:3000/${accessory.image}`}
          alt={accessory.name}
        />
        <div className="accessory-item-content">
          <h3>{accessory.name}</h3>
          <p className="accessory-item-price">{formatPrice(accessory.price)}</p>
          <p className="accessory-item-description">{accessory.description}</p>
        </div>
        <p className="accessory-item-actions">
          <Button type="button" disabled>
            Warenkorb folgt in CART-01
          </Button>
        </p>
      </article>
    </li>
  );
}
