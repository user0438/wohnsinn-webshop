import Button from './UI/Button';
import { formatPrice } from '../utils/formatting.js';
import { useCart } from './../store/CartContext';

function AccessoryItem({ accessory }) {
  const { addItem } = useCart();
  const imageUrl = `http://localhost:3000/${accessory.image}`;

  return (
    <li className="accessory-item">
      <article>
        <img src={imageUrl} alt={accessory.name} />
        <h3>{accessory.name}</h3>
        <p className="accessory-item-description">{accessory.description}</p>
        <p className="accessory-item-price">{formatPrice(accessory.price)}</p>
        <p className="accessory-item-actions">
          <Button type="button" onClick={() => addItem(accessory)}>
            In den Warenkorb
          </Button>
        </p>
      </article>
    </li>
  );
}

export default AccessoryItem;
