const BASE_URL = 'https://dummyjson.com';


export const loginService = async (username, password) => {
  const response = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'Credenciales incorrectas');
  }

  return data; 
};


export const getProductsService = async () => {
  const response = await fetch(`${BASE_URL}/products`);
  if (!response.ok) throw new Error('Error al obtener los productos');
  const data = await response.json();
  return data.products;
};


export const getProductByIdService = async (id) => {
  const response = await fetch(`${BASE_URL}/products/${id}`);
  if (!response.ok) throw new Error('Producto no encontrado');
  return await response.json();
};