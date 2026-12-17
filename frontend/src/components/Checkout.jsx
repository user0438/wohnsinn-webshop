import Button from './UI/Button';
import Modal from './UI/Modal';
import { useCart } from './../store/CartContext';
import { useUserProgress } from './../store/UserProgressContext';
import { formatPrice } from './../utils/formatting.js';

// Platzhalter für CART-02: Das Bestellformular folgt in ORDER-01.
export default function Checkout() {
  const { items } = useCart();
  const { progress, closeDialog } = useUserProgress();
  const isOpen = progress === 'checkout';

  const cartTotal = items.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  return (
    <Modal className="checkout" open={isOpen} onClose={closeDialog}>
      <h2>Zur Kasse</h2>
      <p>Gesamtbetrag: {formatPrice(cartTotal)}</p>
      <p>Das Bestellformular folgt in ORDER-01.</p>
      <div className="modal-actions">
        <Button type="button" textOnly onClick={closeDialog}>
          Abbrechen
        </Button>
      </div>
    </Modal>
  );
}
