const express = require('express');
const router = express.Router();
const products = require('../data/products');

// GET /products
router.get('/', (req, res) => {
  const { category, sort, q } = req.query;
  let filtered = [...products];

  if (q) {
    const query = q.toLowerCase();
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
  }

  if (category && category !== 'all') {
    filtered = filtered.filter(p => p.category === category);
  }

  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'rating') filtered.sort((a, b) => b.rating - a.rating);
  else if (sort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));

  const categories = ['all', 'electronics', 'clothing', 'accessories', 'home'];

  res.render('products/index', {
    title: 'All Products',
    products: filtered,
    categories,
    currentCategory: category || 'all',
    currentSort: sort || '',
    query: q || ''
  });
});

// GET /products/:id
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).render('404', { title: 'Not Found' });

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  res.render('products/detail', { title: product.name, product, related });
});

module.exports = router;
