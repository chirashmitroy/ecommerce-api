// In-memory product store (replace with MongoDB in production)
const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    description: 'Premium noise-cancelling wireless headphones',
    price: 2999,
    category: 'Electronics',
    stock: 50,
    image: null,
    createdAt: new Date(),
  },
  {
    id: 2,
    name: 'Running Shoes',
    description: 'Lightweight running shoes for all terrains',
    price: 1499,
    category: 'Sports',
    stock: 100,
    image: null,
    createdAt: new Date(),
  },
];
let idCounter = 3;

class Product {
  static findAll() {
    return products;
  }

  static findById(id) {
    return products.find((p) => p.id === parseInt(id)) || null;
  }

  static create({ name, description, price, category, stock, image }) {
    const product = {
      id: idCounter++,
      name,
      description,
      price: parseFloat(price),
      category,
      stock: parseInt(stock),
      image: image || null,
      createdAt: new Date(),
    };
    products.push(product);
    return product;
  }

  static update(id, data) {
    const index = products.findIndex((p) => p.id === parseInt(id));
    if (index === -1) return null;
    products[index] = { ...products[index], ...data, id: products[index].id };
    return products[index];
  }

  static delete(id) {
    const index = products.findIndex((p) => p.id === parseInt(id));
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
  }
}

module.exports = Product;
