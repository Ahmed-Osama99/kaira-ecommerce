import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import CartProduct from "../components/CartProduct";
export default function Cart() {
  const { cart } = useCart();
  const total = cart.reduce((sum, p) => sum + p.price * (p.quantity || 1), 0);

  return (
    <section className="py-16 bg-transparent">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-center text-3xl md:text-4xl font-['Marcellus'] text-(--primary-black) mb-4 uppercase tracking-widest">
          My Cart
        </h2>
        {cart && cart.length > 0 ? (
          <div className="space-y-4">
            {cart.map((product) => (
              <CartProduct key={product.id} product={product} />
            ))}
            <div className="flex flex-col items-end gap-2 border-t border-gray-300 pt-6">
              <p className="text-2xl font-semibold text-(--primary-black)">
                Total: ${total.toFixed(2)}
              </p>
              <p className="text-sm text-gray-500">
                This is a demo store, so there is no checkout.
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              Your cart is empty.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-block bg-(--primary-black) px-8 py-3 text-sm uppercase tracking-wide text-white"
            >
              Browse products
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
