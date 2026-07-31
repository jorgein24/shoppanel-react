import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { formatearCOP } from '../components/ProductCard';
import { getProductByIdService } from '../services/api';

export const DetalleProducto = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setLoading(true);
        const data = await getProductByIdService(id);
        setProduct(data);
      } catch (err) {
        setError('No se pudo encontrar la información del producto.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  if (loading) return <div className="p-8 text-center text-gray-600">Cargando detalles del producto...</div>;
  if (error) return <div className="p-8 text-center text-red-500 font-bold">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <button 
        onClick={() => navigate('/productos')}
        className="mb-6 bg-gray-200 text-gray-700 font-medium px-4 py-2 rounded-lg hover:bg-gray-300 transition"
      >
        ← Volver al catálogo de productos
      </button>

      {product && (
        <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-50 p-4 rounded-lg flex items-center justify-center">
            <img src={product.thumbnail} alt={product.title} className="max-h-80 object-contain rounded" />
          </div>
          <div>
            <span className="text-xs font-semibold bg-blue-100 text-blue-800 px-3 py-1 rounded-full uppercase">
              {product.category}
            </span>
            <h1 className="text-3xl font-extrabold text-gray-800 mt-3 mb-4">{product.title}</h1>
            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
            
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
              <span className="text-xs text-green-700 font-bold uppercase block mb-1">Precio comercial estimado:</span>
              <p className="text-3xl font-black text-emerald-600">{formatearCOP(product.price)}</p>
            </div>

            <p className="text-sm text-gray-600 mb-2">Marca: <b className="text-gray-800">{product.brand || 'Genérica'}</b></p>
            <p className="text-sm text-gray-600 mb-2">Disponibilidad: <b className="text-gray-800">{product.stock || 10} unidades disponibles</b></p>
            <p className="text-sm text-gray-600">Valoración de clientes: <b className="text-yellow-600">⭐️ {product.rating} / 5.0</b></p>
          </div>
        </div>
      )}
    </div>
  );
};