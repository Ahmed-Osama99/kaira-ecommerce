import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="container mx-auto px-4 py-24 text-center">
    <h2 className="text-3xl md:text-4xl font-['Marcellus'] text-(--primary-black) uppercase tracking-widest">
      Page not found
    </h2>
    <Link
      to="/shop"
      className="mt-8 inline-block bg-(--primary-black) px-8 py-3 text-sm uppercase tracking-wide text-white"
    >
      Browse products
    </Link>
  </section>
);

export default NotFound;
