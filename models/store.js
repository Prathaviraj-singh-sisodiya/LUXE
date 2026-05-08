const { v4: uuidv4 } = require('uuid');

// In-memory user store (replace with a real DB in production)
const users = [];
const orders = [];

const UserStore = {
  findByEmail(email) {
    return users.find(u => u.email === email.toLowerCase());
  },
  findById(id) {
    return users.find(u => u.id === id);
  },
  create({ name, email, password }) {
    const user = {
      id: uuidv4(),
      name,
      email: email.toLowerCase(),
      password,
      createdAt: new Date(),
      avatar: name.charAt(0).toUpperCase()
    };
    users.push(user);
    return user;
  },
  all() { return users; }
};

const OrderStore = {
  create({ userId, items, total, address, paymentMethod }) {
    const order = {
      id: 'ORD-' + Date.now(),
      userId,
      items,
      total,
      address,
      paymentMethod,
      status: 'confirmed',
      createdAt: new Date()
    };
    orders.push(order);
    return order;
  },
  findByUser(userId) {
    return orders.filter(o => o.userId === userId).sort((a,b) => b.createdAt - a.createdAt);
  },
  findById(id) {
    return orders.find(o => o.id === id);
  }
};

module.exports = { UserStore, OrderStore };
