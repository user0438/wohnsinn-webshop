import { useCart } from './../store/CartContext';
import { formatPrice } from './../utils/formatting.js';
import CartItem from './CartItem';

function Cart() {
  const { items, addItem, removeItem } = useCart();
  const cartTotal = items.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  return (
    <section className="cart" aria-labelledby="cart-heading">
      <h2 id="cart-heading">Warenkorb</h2>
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
      <p className="cart-total">Summe: {formatPrice(cartTotal)}</p>
    </section>
  );
}

export default Cart;
