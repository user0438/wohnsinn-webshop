import AccessoryItem from './AccessoryItem.jsx';

const sampleAccessories = [
  {
    id: 'g1',
    name: 'RGB Gaming Mouse',
    price: '49.99',
    description: 'Gaming-Maus mit RGB-Beleuchtung und programmierbaren Tasten.',
    image: 'images/gaming-mouse.png',
  },
  {
    id: 'g2',
    name: 'Mechanical Keyboard',
    price: '89.99',
    description: 'Mechanische Tastatur mit RGB-Beleuchtung.',
    image: 'images/mechanical-keyboard.png',
  },
  {
    id: 'g3',
    name: 'Gaming Headset',
    price: '69.99',
    description: 'Headset mit Surround-Sound und Mikrofon.',
    image: 'images/gaming-headset.png',
  },
];

export default function Accessories() {
  return (
    <section aria-labelledby="accessories-heading">
      <h2 id="accessories-heading" className="center">
        Produkte
      </h2>
      <ul id="accessories">
        {sampleAccessories.map((accessory) => (
          <AccessoryItem key={accessory.id} accessory={accessory} />
        ))}
      </ul>
    </section>
  );
}
