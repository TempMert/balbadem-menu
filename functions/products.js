const fs = require('fs');
const path = require('path');
const DATA_FILE = path.join(__dirname, '..', 'data', 'products.json');

function readProducts() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeProducts(products) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2));
}

exports.handler = async (event) => {
  const { httpMethod, path } = event;

  // Public: list
  if (httpMethod === 'GET' && path === '/products') {
    const products = readProducts();
    return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(products) };
  }

  // Admin ops: require simple token auth (X-Admin-Token)
  const token = event.headers['x-admin-token'];
  if (token !== process.env.ADMIN_TOKEN) {
    return { statusCode: 401, body: JSON.stringify({ error: 'Unauthorized' }) };
  }

  const body = JSON.parse(event.body || '{}');

  if (httpMethod === 'POST' && path === '/products') {
    const products = readProducts();
    const newProduct = { id: Date.now(), ...body };
    products.push(newProduct);
    writeProducts(products);
    return { statusCode: 201, body: JSON.stringify(newProduct) };
  }

  if (httpMethod === 'PUT' && path.startsWith('/products/')) {
    const id = parseInt(path.split('/')[2]);
    const products = readProducts();
    const idx = products.findIndex(p => p.id === id);
    if (idx === -1) return { statusCode: 404, body: JSON.stringify({ error: 'Not found' }) };
    products[idx] = { ...products[idx], ...body };
    writeProducts(products);
    return { statusCode: 200, body: JSON.stringify(products[idx]) };
  }

  if (httpMethod === 'DELETE' && path.startsWith('/products/')) {
    const id = parseInt(path.split('/')[2]);
    const products = readProducts().filter(p => p.id !== id);
    writeProducts(products);
    return { statusCode: 204, body: '' };
  }

  return { statusCode: 404, body: JSON.stringify({ error: 'Not found' }) };
};
