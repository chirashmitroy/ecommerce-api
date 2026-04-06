const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// In-memory store (replace with MongoDB in production)
const users = [];
let idCounter = 1;

class User {
  constructor({ name, email, password, role = 'user' }) {
    this.id = idCounter++;
    this.name = name;
    this.email = email;
    this.password = password; // already hashed
    this.role = role;
    this.createdAt = new Date();
  }

  static async create({ name, email, password, role }) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = new User({ name, email, password: hashedPassword, role });
    users.push(user);
    return user;
  }

  static findByEmail(email) {
    return users.find((u) => u.email === email) || null;
  }

  static findById(id) {
    return users.find((u) => u.id === id) || null;
  }

  async matchPassword(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
  }

  getSignedJWT() {
    return jwt.sign({ id: this.id, role: this.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRE || '7d',
    });
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      role: this.role,
      createdAt: this.createdAt,
    };
  }
}

module.exports = User;
