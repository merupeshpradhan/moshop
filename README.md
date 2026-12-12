# 🛍️ MoShop – Full-Stack E-commerce Website

MoShop is a modern, responsive, full-stack e-commerce web application built using **Next.js, React.js, JavaScript, and PostgreSQL**.

Customers can explore products, browse categories, manage shopping carts, add products to wishlists, place orders, and make secure online payments.

The application also includes an admin dashboard to manage products, categories, customers, orders, and sales.

## 🚀 Tech Stack

### Frontend

- Next.js 16 (App Router)
- React.js
- JavaScript (ES6+)
- JSX
- Tailwind CSS
- Lucide React

### Backend

- Next.js API Route Handlers
- Node.js
- JavaScript
- JWT Authentication
- Bcrypt.js
- Zod Validation

### Database

- PostgreSQL (Neon)
- Prisma ORM 7.10.1

### Payment Integration

- Razorpay

### Package Manager

- pnpm

## ✨ Key Features

### Customer Features

- User registration and login
- Secure authentication
- Browse and search products
- Browse product categories and brands
- View product details
- Add products to cart
- Update cart quantities
- Add and remove wishlist products
- Manage delivery addresses
- Place orders
- Secure online payments
- View order history
- Submit product reviews

### Admin Features

- Admin dashboard
- Manage products
- Manage categories and subcategories
- Manage brands
- Manage customers
- Manage orders
- Manage inventory and stock
- Manage coupons and discounts
- View sales and order statistics

## 📂 Project Structure

```text
moshop/
├── public/
│   └── images/
│       └── products/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── app/
│   │   ├── (shop)/
│   │   ├── admin/
│   │   ├── api/
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   ├── components/
│   ├── lib/
│   ├── hooks/
│   ├── context/
│   ├── services/
│   ├── utils/
│   └── validations/
├── .env.example
├── .gitignore
├── package.json
├── pnpm-lock.yaml
└── README.md
```

See `PROJECT_DOCUMENTATION.md` for the detailed folder structure and project architecture.

## 🗄️ Database Design

MoShop uses PostgreSQL with Prisma ORM.

The database design includes these planned models:

- User
- Product
- Category
- Brand
- Cart
- CartItem
- Wishlist
- WishlistItem
- Order
- OrderItem
- Payment
- Address
- Review
- Coupon

The database schema and relationships are being developed and reviewed before the first application migration.

## 📊 Project Progress

| Module                     | Status             |
| -------------------------- | ------------------ |
| Project setup              | Completed          |
| Neon PostgreSQL connection | Completed          |
| Prisma initial setup       | Completed          |
| Database schema design     | In Progress        |
| Global layout and styling  | In Progress        |
| Navbar and Footer          | Basic UI Completed |
| Home page                  | Basic UI Completed |
| Shop page                  | UI In Progress     |
| Authentication             | Pending            |
| Cart and Wishlist          | Pending            |
| Order management           | Pending            |
| Razorpay integration       | Pending            |
| Admin dashboard            | Pending            |

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd moshop
```

### 3. Install dependencies

```bash
pnpm install
```

### 4. Configure environment variables

Create a `.env` file in the project root and configure your database connection and other required environment variables.

Use `.env.example` as a reference.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 5. Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Project Documentation

For complete project information, including:

- Development setup
- Database configuration
- Prisma models and relationships
- Business rules
- Complete folder structure
- API development plan
- Authentication and payment implementation
- Development roadmap

See **[PROJECT_DOCUMENTATION.md](./PROJECT_DOCUMENTATION.md)**.

## 🎯 Project Objective

The main objective of MoShop is to build a complete, scalable, and secure e-commerce application while gaining practical experience in full-stack web development, database management, API development, authentication, and payment integration.

## 👨‍💻 Author

**MoShop – Full-Stack E-commerce Project**

Built with ❤️ using Next.js, React.js, JavaScript, and PostgreSQL.
