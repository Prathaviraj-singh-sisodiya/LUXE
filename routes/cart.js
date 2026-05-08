const express = require('express');
const router = express.Router();
const products = require('../data/products');

function getCart(req) {
  if (!req.session.cart) req.session.cart = [];
  return req.session.cart;
}

function cartTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

// GET /cart
router.get('/', (req, res) => {
  const cart = getCart(req);
  res.render('cart/index', {
    title: 'Your Cart',
    cart,
    total: cartTotal(cart)
  });
});

// POST /cart/add
router.post('/add', (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = products.find(p => p.id === productId);
  if (!product) return res.status(404).json({ error: 'Product not found' });

  const cart = getCart(req);
  const existing = cart.find(i => i.id === productId);

  if (existing) {
    existing.quantity += parseInt(quantity);
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: parseInt(quantity)
    });
  }

  req.session.cart = cart;

  if (req.headers['x-requested-with'] === 'XMLHttpRequest') {
    return res.json({
      success: true,
      cartCount: cart.reduce((s, i) => s + i.quantity, 0),
      message: `${product.name} added to cart`
    });
  }

  req.flash('success', `${product.name} added to cart!`);
  res.redirect('back');
});

// POST /cart/update
router.post('/update', (req, res) => {
  const { productId, quantity } = req.body;
  const cart = getCart(req);
  const item = cart.find(i => i.id === productId);

  if (item) {
    if (parseInt(quantity) <= 0) {
      req.session.cart = cart.filter(i => i.id !== productId);
    } else {
      item.quantity = parseInt(quantity);
    }
  }

  res.redirect('/cart');
});

// POST /cart/remove
router.post('/remove', (req, res) => {
  const { productId } = req.body;
  req.session.cart = getCart(req).filter(i => i.id !== productId);
  req.flash('success', 'Item removed from cart.');
  res.redirect('/cart');
});

// POST /cart/clear
router.post('/clear', (req, res) => {
  req.session.cart = [];
  res.redirect('/cart');
});

module.exports = router;
