import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, logout } = useAuth();
  if (!user) return <Navigate to="/" replace />;

  return (
    <section className="container mx-auto px-4 py-24 text-center">
      <h2 className="text-3xl md:text-4xl font-['Marcellus'] text-(--primary-black) uppercase tracking-widest">
        My Profile
      </h2>
      <p className="mt-6 text-gray-600">Logged in as {user.email}</p>
      <button
        onClick={logout}
        className="mt-8 bg-(--primary-black) px-8 py-3 text-sm uppercase tracking-wide text-white"
      >
        Log out
      </button>
    </section>
  );
};

export default Profile;
