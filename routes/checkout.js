const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');
const { OrderStore } = require('../models/store');

function getCart(req) {
  return req.session.cart || [];
}
function cartTotal(cart) {
  return cart.reduce((sum, i) => sum + i.price * i.quantity, 0);
}

// GET /checkout
router.get('/', requireAuth, (req, res) => {
  const cart = getCart(req);
  if (cart.length === 0) {
    req.flash('error', 'Your cart is empty.');
    return res.redirect('/cart');
  }
  res.render('checkout/index', {
    title: 'Checkout',
    cart,
    total: cartTotal(cart),
    user: req.user
  });
});

// POST /checkout
router.post('/', requireAuth, (req, res) => {
  const cart = getCart(req);
  if (cart.length === 0) return res.redirect('/cart');

  const { firstName, lastName, email, address, city, state, zip, country, paymentMethod, cardNumber } = req.body;

  // Basic validation
  if (!firstName || !lastName || !address || !city || !zip) {
    req.flash('error', 'Please fill in all required fields.');
    return res.redirect('/checkout');
  }

  const order = OrderStore.create({
    userId: req.session.userId,
    items: [...cart],
    total: cartTotal(cart),
    address: { firstName, lastName, email, address, city, state, zip, country },
    paymentMethod: paymentMethod || 'card'
  });

  req.session.cart = [];
  req.flash('success', 'Order placed successfully!');
  res.redirect('/checkout/success/' + order.id);
});

// GET /checkout/success/:orderId
router.get('/success/:orderId', requireAuth, (req, res) => {
  const order = OrderStore.findById(req.params.orderId);
  if (!order || order.userId !== req.session.userId) {
    return res.redirect('/');
  }
  res.render('checkout/success', { title: 'Order Confirmed', order });
});

// GET /orders
router.get('/orders', requireAuth, (req, res) => {
  const orders = OrderStore.findByUser(req.session.userId);
  res.render('checkout/orders', { title: 'My Orders', orders });
});

// GET /orders/:id
router.get('/orders/:id', requireAuth, (req, res) => {
  const order = OrderStore.findById(req.params.id);
  if (!order || order.userId !== req.session.userId) {
    req.flash('error', 'Order not found.');
    return res.redirect('/checkout/orders');
  }
  res.render('checkout/order-detail', { title: `Order ${order.id}`, order });
});

module.exports = router;
