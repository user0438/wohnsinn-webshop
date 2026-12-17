import { useActionState, useState } from 'react';

import Input from './UI/Input.jsx';
import Button from './UI/Button';
import Modal from './UI/Modal';
// Heißt hier ErrorMessage, damit new Error(...) weiterhin den JavaScript-Fehler erzeugt.
import ErrorMessage from './Error.jsx';
import { useCart } from './../store/CartContext';
import { useUserProgress } from './../store/UserProgressContext';
import { formatPrice } from './../utils/formatting.js';

export default function Checkout() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const { items, clearCart } = useCart();
  const { progress, closeDialog } = useUserProgress();
  const isOpen = progress === 'checkout';

  const cartTotal = items.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );
  const orderSucceeded = Boolean(data) && !error;

  async function checkoutAction(_prevState, formData) {
    const customer = Object.fromEntries(formData.entries());
    const order = { customer, items };
    setError('');

    try {
      const response = await fetch('http://localhost:3000/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order }),
      });
      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(
          responseData.message ||
            `Request fehlgeschlagen (HTTP ${response.status}).`
        );
      }

      setData(responseData);
      // Sofort leeren (nicht erst bei "Fertig"), damit der Warenkorb auch dann
      // leer ist, wenn die Seite direkt nach der Bestellung neu geladen wird.
      clearCart();
      return null;
    } catch (requestError) {
      setError(requestError.message || 'Unbekannter HTTP-Fehler.');
      // React setzt das Formular nach der Action zurück. Bei einem Fehler werden
      // die Eingaben als defaultValue zurückgegeben, damit sie erhalten bleiben.
      return customer;
    }
  }

  const [enteredValues, formAction, isSending] = useActionState(
    checkoutAction,
    null
  );

  function handleFinish() {
    setData(null);
    closeDialog();
  }

  if (orderSucceeded) {
    return (
      <Modal
        open={progress === 'checkout'}
        onClose={handleFinish}
        className="checkout"
      >
        <h2>Bestellung erfolgreich</h2>
        <p>Vielen Dank für deine Bestellung.</p>
        <div className="modal-actions">
          <Button type="button" onClick={handleFinish}>
            Fertig
          </Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal className="checkout" open={isOpen} onClose={closeDialog}>
      <h2>Checkout</h2>
      <form action={formAction}>
        <h2>Zur Kasse</h2>
        <p>Gesamtbetrag: {formatPrice(cartTotal)}</p>

        <Input
          label="Name"
          type="text"
          id="name"
          autoComplete="name"
          defaultValue={enteredValues?.name}
        />
        <Input
          label="E-Mail-Adresse"
          type="email"
          id="email"
          autoComplete="email"
          defaultValue={enteredValues?.email}
        />
        <Input
          label="Straße"
          type="text"
          id="street"
          autoComplete="street-address"
          defaultValue={enteredValues?.street}
        />
        <div className="control-row">
          <Input
            label="Postleitzahl"
            type="text"
            id="postal-code"
            autoComplete="postal-code"
            defaultValue={enteredValues?.['postal-code']}
          />
          <Input
            label="Ort"
            type="text"
            id="city"
            autoComplete="address-level2"
            defaultValue={enteredValues?.city}
          />
        </div>

        {error && (
          <ErrorMessage title="Bestellung fehlgeschlagen" message={error} />
        )}

        <div className="modal-actions">
          <Button type="button" textOnly onClick={closeDialog}>
            Abbrechen
          </Button>
          <Button
            type="submit"
            disabled={isSending || items.length === 0}
          >
            {isSending ? 'Bestellung wird gesendet...' : 'Bestellung absenden'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
