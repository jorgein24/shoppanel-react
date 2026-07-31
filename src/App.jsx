import { Navigate, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { DetalleProducto } from './pages/DetalleProducto';
import { Login } from './pages/Login';
import { NotFound } from './pages/NotFound';
import { Pedidos } from './pages/Pedidos';
import { Productos } from './pages/Productos';

export function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/productos" replace />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/productos" element={<Productos />} />
          <Route path="/productos/:id" element={<DetalleProducto />} />
          <Route path="/pedidos" element={<Pedidos />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;