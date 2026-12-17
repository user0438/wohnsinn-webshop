import { useCart } from './../store/CartContext';
import { useUserProgress } from './../store/UserProgressContext';
import { formatPrice } from './../utils/formatting.js';
import Button from './UI/Button';
import CartItem from './CartItem';
import Modal from './UI/Modal';

export default function Cart() {
  const { items, addItem, removeItem } = useCart();
  const { progress, closeDialog, showCheckout } = useUserProgress();
  const cartTotal = items.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );
  const isOpen = progress === 'cart';

  return (
    <Modal className="cart" open={isOpen} onClose={closeDialog}>
      <h2>Warenkorb</h2>
      {items.length === 0 ? (
        <p>Dein Warenkorb ist leer.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={() => addItem(item)}
              onDecrease={() => removeItem(item.id)}
            />
          ))}
        </ul>
      )}
      <p className="cart-total">
        Summe: {formatPrice(cartTotal)}
      </p>
      <div className="modal-actions">
        <Button type="button" textOnly onClick={closeDialog}>
          Weiter einkaufen
        </Button>
        {items.length > 0 && (
          <Button type="button" onClick={showCheckout}>
            Zur Kasse
          </Button>
        )}
      </div>
    </Modal>
  );
}
