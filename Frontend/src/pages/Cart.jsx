
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  if (!cart.length) return <div className="p-8"> Cart is empty</div>;

  return (
    <div className="max-w-4xl mx-auto p-8 bg-white shadow rounded-xl space-y-6">
      <h1 className="text-2xl font-bold text-emerald-600">My Cart</h1>
      {cart.map(item => (
        <div key={item.id} className="p-4 border rounded-md shadow flex justify-between">
          <div>
            <h3 className="font-semibold">{item.title}</h3>
            <p className="text-gray-600">{item.description}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => removeFromCart(item.id)}
              className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}