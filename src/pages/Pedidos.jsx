import { useEffect, useState } from 'react';
import { formatearCOP } from '../components/ProductCard';

export const Pedidos = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('shop_orders') || '[]');
    setOrders(saved);
  }, []);

  const handleStatusChange = (orderId, newStatus) => {
    const updated = orders.map((ord) => 
      ord.id === orderId ? { ...ord, status: newStatus } : ord
    );
    setOrders(updated);
    localStorage.setItem('shop_orders', JSON.stringify(updated));
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6">Gestión de Pedidos Realizados</h1>

      {orders.length === 0 ? (
        <div className="bg-amber-50 border border-amber-200 text-amber-800 p-6 rounded-xl text-center shadow-sm">
          <p className="text-lg font-medium">No tienes ningún pedido registrado en este momento.</p>
          <p className="text-sm text-amber-700 mt-1">Explora nuestro catálogo de productos y realiza tu primera compra simulada.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((ord) => (
            <div key={ord.id} className="bg-white p-5 rounded-xl shadow-md border border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <img src={ord.image} alt={ord.title} className="w-20 h-20 object-contain rounded-lg bg-gray-50 p-2 border" />
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">{ord.title}</h3>
                  <p className="text-xs text-gray-500 mb-1">Fecha de solicitud: {ord.createdAt}</p>
                  <p className="text-lg font-black text-emerald-600">{formatearCOP(ord.price)}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg border">
                <span className="text-xs font-bold text-gray-700 uppercase">Estado del Pedido:</span>
                <select
                  value={ord.status}
                  onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                  className="p-2 border rounded-lg font-bold text-sm bg-white text-gray-800 outline-none shadow-sm focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="Confirmado">Confirmado</option>
                  <option value="Enviado">Enviado</option>
                  <option value="Cancelado">Cancelado</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};