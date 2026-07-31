import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-800 text-white p-4 flex justify-between items-center shadow-md">
      <Link to="/productos" className="text-xl font-bold tracking-wide">
        ShopPanel 🛒
      </Link>
      
      {user && (
        <div className="flex items-center gap-6">
          <Link to="/productos" className="hover:underline">Productos</Link>
          <Link to="/pedidos" className="hover:underline">Mis Pedidos</Link>
          <span className="bg-slate-700 px-3 py-1 rounded-full text-sm">
            👤 {user.firstName || user.username}
          </span>
          <button 
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm transition"
          >
            Cerrar Sesión
          </button>
        </div>
      )}
    </nav>
  );
};