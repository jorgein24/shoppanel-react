import { useEffect, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { getProductsService } from '../services/api';

export const Productos = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProductsService();
        setProducts(data);
      } catch (err) {
        setError('Error al cargar la lista de productos de DummyJSON.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddOrder = (product) => {
    // Obtener pedidos existentes de localStorage
    const savedOrders = JSON.parse(localStorage.getItem('shop_orders') || '[]');

    const newOrder = {
      id: Date.now(), // ID único de pedido
      productId: product.id,
      title: product.title,
      price: product.price,
      image: product.thumbnail,
      status: 'Pendiente', // Estado inicial
      createdAt: new Date().toLocaleDateString()
    };

    const updatedOrders = [...savedOrders, newOrder];
    localStorage.setItem('shop_orders', JSON.stringify(updatedOrders));

    setMsg(`¡Producto "${product.title}" agregado a tus pedidos con estado Pendiente!`);
    setTimeout(() => setMsg(''), 3000);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <p className="text-xl font-semibold text-blue-600 animate-pulse">Cargando productos desde la API...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 text-center text-red-600 font-bold">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Catálogo de Productos</h1>

      {msg && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddOrder={handleAddOrder} />
        ))}
      </div>
    </div>
  );
};