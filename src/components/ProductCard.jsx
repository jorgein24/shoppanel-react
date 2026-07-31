import { Link } from 'react-router-dom';

const traducirCategoria = (cat) => {
  const mapa = {
    beauty: 'Belleza',
    fragrances: 'Fragancias',
    furniture: 'Muebles',
    groceries: 'Víveres y Mercado',
    'home-decoration': 'Hogar y Decoración',
    kitchen: 'Cocina',
    laptops: 'Computadores Portátiles',
    'mens-shirts': 'Camisas para Hombre',
    'mens-shoes': 'Calzado para Hombre',
    'mens-watches': 'Relojes para Hombre',
    'mobile-accessories': 'Accesorios para Celular',
    motorcycle: 'Motos y Accesorios',
    'skin-care': 'Cuidado de la Piel',
    smartphones: 'Celulares y Smartphones',
    'sports-accessories': 'Deportes',
    sunglasses: 'Gafas de Sol',
    tops: 'Ropa Superior',
    'womens-bags': 'Bolsos para Mujer',
    'womens-dresses': 'Vestidos para Mujer',
    'womens-jewellery': 'Joyería para Mujer',
    'womens-shoes': 'Calzado para Mujer',
    'womens-watches': 'Relojes para Mujer'
  };
  return mapa[cat] || cat;
};

export const formatearCOP = (precioUSD) => {
  const tasaCOP = 4000;
  const valorCOP = precioUSD * tasaCOP;
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(valorCOP);
};

export const ProductCard = ({ product, onAddOrder }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col justify-between overflow-hidden">
      <div className="relative bg-gray-50 flex items-center justify-center p-4 h-52">
        <img 
          src={product.thumbnail} 
          alt={product.title} 
          className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute top-3 right-3 bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full capitalize">
          {traducirCategoria(product.category)}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-1">{product.title}</h3>
          <p className="text-gray-600 text-xs mb-4 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xl font-black text-emerald-600">
              {formatearCOP(product.price)}
            </span>
            <span className="text-xs text-gray-500 font-medium">Stock: {product.stock || 10} unids.</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link 
              to={`/productos/${product.id}`}
              className="text-center bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs font-bold py-2.5 px-3 rounded-lg transition"
            >
              Ver Detalle
            </Link>
            <button
              onClick={() => onAddOrder(product)}
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2.5 px-3 rounded-lg transition shadow-md hover:shadow-blue-200"
            >
              Realizar Pedido
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};