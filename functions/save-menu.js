const fs = require('fs');
const path = require('path');
const DATA_FILE = path.join(__dirname, '..', 'data', 'products.json');

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };

  const token = event.headers['x-admin-token'] || (event.queryStringParameters && event.queryStringParameters.token);
  if (token !== process.env.ADMIN_TOKEN) {
    return { statusCode: 401, body: JSON.stringify({ error: 'Unauthorized' }) };
  }

  let { products } = JSON.parse(event.body || '{}');
  if (!Array.isArray(products)) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid products array' }) };
  }

  // Sanitize: ensure each product has required fields
  const clean = products.map(p => ({
    id: Number(p.id) || Date.now() + Math.random(),
    name: String(p.name || '').trim(),
    price: Number(p.price) || 0,
    cat: String(p.cat || 'waffle'),
    desc: String(p.desc || ''),
    img: String(p.img || ''),
    badge: String(p.badge || ''),
    featured: Boolean(p.featured)
  }));

  fs.writeFileSync(DATA_FILE, JSON.stringify(clean, null, 2));
  return { statusCode: 200, body: JSON.stringify({ success: true, count: clean.length }) };
};
