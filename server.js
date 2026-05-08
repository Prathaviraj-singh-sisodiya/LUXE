const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
const { UserStore } = require('./models/store');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Body parsing
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session
app.use(session({
  secret: 'luxe-ecommerce-secret-2024',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 * 7 } // 7 days
}));

// Flash
app.use(flash());

// Global middleware - user & cart
app.use((req, res, next) => {
  res.locals.flashSuccess = req.flash('success');
  res.locals.flashError = req.flash('error');
  res.locals.cartCount = (req.session.cart || []).reduce((s, i) => s + i.quantity, 0);

  if (req.session.userId) {
    req.user = UserStore.findById(req.session.userId);
    res.locals.user = req.user;
  } else {
    res.locals.user = null;
  }
  next();
});

// Routes
app.use('/auth', require('./routes/auth'));
app.use('/products', require('./routes/products'));
app.use('/cart', require('./routes/cart'));
app.use('/checkout', require('./routes/checkout'));

// Home
app.get('/', (req, res) => {
  const products = require('./data/products');
  const featured = products.filter(p => p.badge).slice(0, 6);
  const newArrivals = products.filter(p => p.badge === 'NEW');
  const bestsellers = products.filter(p => p.badge === 'BESTSELLER');
  res.render('index', { title: 'LUXE — Premium Store', featured, newArrivals, bestsellers, products });
});

// Profile
app.get('/profile', (req, res) => {
  if (!req.session.userId) return res.redirect('/auth/signin');
  res.render('profile', { title: 'My Profile' });
});

// 404
app.use((req, res) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

app.listen(PORT, () => {
  console.log(`\n🛍️  LUXE Ecommerce running at http://localhost:${PORT}\n`);
});
