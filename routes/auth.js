const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const { UserStore } = require('../models/store');
const { redirectIfAuth } = require('../middleware/auth');

// GET /auth/signin
router.get('/signin', redirectIfAuth, (req, res) => {
  res.render('auth/signin', {
    title: 'Sign In',
    errors: [],
    redirect: req.query.redirect || '/'
  });
});

// POST /auth/signin
router.post('/signin', [
  body('email').isEmail().normalizeEmail(),
  body('password').notEmpty()
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('auth/signin', {
      title: 'Sign In',
      errors: errors.array(),
      redirect: req.body.redirect || '/'
    });
  }

  const { email, password, redirect } = req.body;
  const user = UserStore.findByEmail(email);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.render('auth/signin', {
      title: 'Sign In',
      errors: [{ msg: 'Invalid email or password.' }],
      redirect: redirect || '/'
    });
  }

  req.session.userId = user.id;
  req.flash('success', `Welcome back, ${user.name}!`);
  res.redirect(redirect || '/');
});

// GET /auth/signup
router.get('/signup', redirectIfAuth, (req, res) => {
  res.render('auth/signup', { title: 'Create Account', errors: [] });
});

// POST /auth/signup
router.post('/signup', [
  body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters.'),
  body('email').isEmail().normalizeEmail().withMessage('Valid email required.'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters.'),
  body('confirmPassword').custom((val, { req }) => {
    if (val !== req.body.password) throw new Error('Passwords do not match.');
    return true;
  })
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.render('auth/signup', {
      title: 'Create Account',
      errors: errors.array(),
      formData: req.body
    });
  }

  const { name, email, password } = req.body;

  if (UserStore.findByEmail(email)) {
    return res.render('auth/signup', {
      title: 'Create Account',
      errors: [{ msg: 'Email already in use.' }],
      formData: req.body
    });
  }

  const hashed = await bcrypt.hash(password, 12);
  const user = UserStore.create({ name, email, password: hashed });
  req.session.userId = user.id;
  req.flash('success', `Welcome to LUXE, ${user.name}!`);
  res.redirect('/');
});

// POST /auth/signout
router.post('/signout', (req, res) => {
  req.session.destroy();
  res.redirect('/');
});

module.exports = router;
