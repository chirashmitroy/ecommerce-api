# 🛒 E-Commerce REST API

A full-featured REST API built with **Node.js** and **Express** implementing JWT Authentication, Payment Mockup, Image Upload, Data Validation, and full Postman test coverage.

---

## 🚀 Features

- **JWT Authentication** — Register, Login, protected routes, role-based access (admin/user)
- **Password Hashing** — bcryptjs with salt rounds
- **Payment Mockup** — Checkout, order history, refund simulation
- **Image Upload** — Multer with file type and size validation
- **Data Validation** — express-validator on all inputs with detailed error messages
- **CORS Enabled** — Cross-origin requests supported
- **Environment Config** — All secrets in `.env`

---

## 📁 Project Structure

```
ecommerce-api/
├── index.js                    # Entry point
├── .env.example                # Environment template
└── src/
    ├── controllers/            # Business logic
    ├── middleware/             # Auth + Multer
    ├── models/                 # User + Product
    └── routes/                 # API routes
```

---

## ⚙️ Setup & Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/ecommerce-api.git
cd ecommerce-api

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env
# Edit .env with your values

# 4. Start the server
npm start

# Development (auto-reload)
npm run dev
```

---

## 🔑 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGO_URI` | MongoDB connection | `mongodb://localhost:27017/ecommerce` |
| `JWT_SECRET` | JWT signing secret | `your_secret_key` |
| `JWT_EXPIRE` | Token expiry | `7d` |
| `NODE_ENV` | Environment | `development` |

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login & get JWT |
| GET | `/api/auth/me` | Private | Get current user |

### Products
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/products` | Public | List all products |
| GET | `/api/products/:id` | Public | Get single product |
| POST | `/api/products` | Admin | Create product |
| PUT | `/api/products/:id` | Admin | Update product |
| DELETE | `/api/products/:id` | Admin | Delete product |

### Payment (Mockup)
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/payment/checkout` | Private | Process payment |
| GET | `/api/payment/orders` | Private | My orders |
| GET | `/api/payment/orders/:id` | Private | Single order |
| POST | `/api/payment/refund` | Private | Request refund |

### Upload
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/upload/image` | Private | Upload 1 image |
| POST | `/api/upload/images` | Private | Upload up to 5 images |

---

## 🧪 Testing with Postman

1. Import `postman/ECommerce_API_Collection.postman_collection.json`
2. The collection uses variables — token is **auto-saved** after login
3. Run requests in order (Register → Login → others)
4. All requests include automated test assertions

### Payment Test Cards
| Card Number | Result |
|-------------|--------|
| `4111111111111111` | ✅ Success |
| `4111111111110000` | ❌ Declined |

---

## 🌐 Deployment (Render)

1. Push to GitHub
2. Create account at [render.com](https://render.com)
3. New → Web Service → Connect GitHub repo
4. Build command: `npm install`
5. Start command: `node index.js`
6. Add environment variables in Render dashboard

---

## 🛡️ Security Features

- Passwords hashed with bcrypt (10 salt rounds)
- JWT tokens expire after 7 days
- Protected routes require `Authorization: Bearer <token>` header
- Admin-only routes use role-based authorization
- File uploads restricted to images, max 5MB
- Input validation on all POST/PUT endpoints

---

## 📄 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Auth**: JSON Web Tokens (jsonwebtoken) + bcryptjs
- **Validation**: express-validator
- **Upload**: Multer
- **Config**: dotenv

---

*Practical submission for Web API Development course*
