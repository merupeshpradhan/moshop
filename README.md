# 🛍️ MoShop – Full-Stack E-commerce Website

MoShop is a modern, responsive, full-stack e-commerce web application built using Next.js and JavaScript. The platform allows customers to explore products, browse categories, manage shopping carts, add products to their wishlist, place orders, and make secure online payments.

It also provides an admin dashboard to manage products, categories, customers, orders, and sales.

---

## 🚀 Technology Stack

### Frontend
- Next.js (App Router)
- React.js
- JavaScript (ES6+)
- Tailwind CSS
- Lucide React

### Backend
- Next.js API Route Handlers
- Node.js
- JWT Authentication
- Bcrypt.js
- Zod Validation

### Database
- PostgreSQL
- Prisma ORM

### Payment Integration
- Razorpay

### Package Manager
- pnpm

---

# 📌 Project Development Status

| No. | Development Phase | Status |
|---|---|---|
| 1 | Next.js Project Setup | ✅ Completed |
| 2 | Folder Structure Setup | ⏳ Pending |
| 3 | Global Styling Setup | ⏳ Pending |
| 4 | Navbar and Footer | ⏳ Pending |
| 5 | Login and Register UI | ⏳ Pending |
| 6 | Home Page UI | ⏳ Pending |
| 7 | Shop and Products UI | ⏳ Pending |
| 8 | Categories UI | ⏳ Pending |
| 9 | Product Details UI | ⏳ Pending |
| 10 | Cart Functionality | ⏳ Pending |
| 11 | Wishlist Functionality | ⏳ Pending |
| 12 | User Profile and Orders | ⏳ Pending |
| 13 | PostgreSQL Configuration | ⏳ Pending |
| 14 | Prisma ORM Integration | ⏳ Pending |
| 15 | Database Models and Relations | ⏳ Pending |
| 16 | Authentication APIs | ⏳ Pending |
| 17 | Product and Category APIs | ⏳ Pending |
| 18 | Cart and Wishlist APIs | ⏳ Pending |
| 19 | Order Management APIs | ⏳ Pending |
| 20 | Razorpay Integration | ⏳ Pending |
| 21 | Admin Dashboard | ⏳ Pending |
| 22 | Testing and Validation | ⏳ Pending |
| 23 | Deployment | ⏳ Pending |

**Current Progress:** Initial Next.js project setup completed. Other features are yet to be implemented.

---

# 📁 Project Folder Structure

```text
moshop/
│
├── public/
│   ├── images/
│   │   ├── banners/
│   │   ├── products/
│   │   ├── categories/
│   │   └── testimonials/
│   ├── icons/
│   └── logo/
│
├── prisma/
│   ├── schema.prisma
│   ├── seed.js
│   └── migrations/
│
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/page.js
│   │   │   ├── register/page.js
│   │   │   ├── forgot-password/page.js
│   │   │   └── reset-password/page.js
│   │   │
│   │   ├── (store)/
│   │   │   ├── layout.js
│   │   │   ├── page.js
│   │   │   ├── shop/page.js
│   │   │   ├── products/[slug]/page.js
│   │   │   ├── categories/page.js
│   │   │   ├── categories/[slug]/page.js
│   │   │   ├── cart/page.js
│   │   │   ├── checkout/page.js
│   │   │   ├── wishlist/page.js
│   │   │   ├── profile/page.js
│   │   │   ├── orders/page.js
│   │   │   └── addresses/page.js
│   │   │
│   │   ├── admin/
│   │   │   ├── layout.js
│   │   │   ├── page.js
│   │   │   ├── products/
│   │   │   ├── categories/
│   │   │   ├── orders/
│   │   │   ├── users/
│   │   │   └── settings/
│   │   │
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── products/
│   │   │   ├── categories/
│   │   │   ├── cart/
│   │   │   ├── wishlist/
│   │   │   ├── orders/
│   │   │   ├── addresses/
│   │   │   ├── reviews/
│   │   │   └── payments/
│   │   │
│   │   ├── layout.js
│   │   ├── page.js
│   │   ├── globals.css
│   │   └── not-found.js
│   │
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── products/
│   │   ├── cart/
│   │   ├── wishlist/
│   │   ├── orders/
│   │   ├── auth/
│   │   └── admin/
│   │
│   ├── context/
│   │   ├── AuthContext.js
│   │   ├── CartContext.js
│   │   ├── WishlistContext.js
│   │   └── AppProviders.js
│   │
│   ├── hooks/
│   │   ├── useAuth.js
│   │   ├── useCart.js
│   │   └── useWishlist.js
│   │
│   ├── lib/
│   │   ├── prisma.js
│   │   ├── auth.js
│   │   ├── jwt.js
│   │   ├── password.js
│   │   ├── razorpay.js
│   │   └── utils.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   ├── productService.js
│   │   ├── categoryService.js
│   │   ├── cartService.js
│   │   ├── orderService.js
│   │   ├── wishlistService.js
│   │   └── paymentService.js
│   │
│   ├── validators/
│   │   ├── authValidator.js
│   │   ├── productValidator.js
│   │   ├── orderValidator.js
│   │   └── addressValidator.js
│   │
│   └── utils/
│       ├── constants.js
│       ├── formatPrice.js
│       └── apiResponse.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── next.config.mjs
└── README.md
```

---

# ⚙️ Complete Project Setup

## Step 1: Create Next.js Project

Create the project using pnpm.

```bash
pnpm create next-app@latest moshop --js --tailwind --eslint --app --src-dir --import-alias "@/*"
```

Selected configurations:

- JavaScript: Yes
- Tailwind CSS: Yes
- ESLint: Yes
- App Router: Yes
- src Directory: Yes
- Import Alias: @/*

**Status: Completed**

## Step 2: Navigate to Project

```bash
cd moshop
```

## Step 3: Install Dependencies

```bash
pnpm install
```

## Step 4: Start Development Server

```bash
pnpm dev
```

Open the browser:

http://localhost:3000

**Status: Initial project setup completed.**

---

# 🎨 Frontend Development

## Step 5: Create Folder Structure

Create the following folders inside src:

- components
- context
- hooks
- lib
- services
- validators
- utils

Create the page directories inside app according to the project structure.

## Step 6: Install Frontend Packages

```bash
pnpm add lucide-react
```

## Step 7: Configure Global Styling

Configure:

- Primary and secondary colors
- Typography
- Background colors
- Button styles
- Input styles
- Responsive breakpoints
- Reusable UI styles

## Step 8: Build Navbar and Footer

Develop:

- Logo
- Navigation links
- Search bar
- Shopping cart icon
- Wishlist icon
- User profile menu
- Mobile navigation
- Footer sections

## Step 9: Build Authentication Pages

Develop:

- Login page
- Registration page
- Forgot password page
- Reset password page
- Form validation

## Step 10: Build Home Page

Develop the following sections:

- Hero banner
- Shop by categories
- Trending products
- Best sellers
- Special offers
- New arrivals
- Featured products
- Customer testimonials
- Newsletter subscription

## Step 11: Build Shop and Product Pages

Develop:

- All products page
- Product listing
- Product details
- Product images
- Product search
- Category filters
- Price filters
- Sorting
- Product ratings

## Step 12: Build Shopping Features

Develop:

- Shopping cart
- Add to cart
- Remove from cart
- Update quantity
- Wishlist
- Move wishlist items to cart

## Step 13: Build User Account Pages

Develop:

- User profile
- Edit profile
- Saved addresses
- My orders
- Order details
- Order tracking

---

# 🗄️ Backend and Database Development

## Step 14: Install Prisma

```bash
pnpm add @prisma/client
pnpm add -D prisma
```

## Step 15: Initialize PostgreSQL

```bash
pnpm exec prisma init --datasource-provider postgresql
```

## Step 16: Configure Environment Variables

Create your PostgreSQL database named moshop.

Configure `.env`:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/moshop"
```

Replace YOUR_PASSWORD with your actual PostgreSQL password.

## Step 17: Create Prisma Database Models

Create the following models:

1. User
2. Product
3. Category
4. Brand
5. Cart
6. CartItem
7. Wishlist
8. WishlistItem
9. Order
10. OrderItem
11. Payment
12. Address
13. Review
14. Coupon

## Step 18: Create Database Migration

After writing your Prisma schema:

```bash
pnpm exec prisma migrate dev --name init
```

Generate Prisma Client:

```bash
pnpm exec prisma generate
```

## Step 19: Create Database Connection

Create:

`src/lib/prisma.js`

This file will manage the Prisma database connection.

---

# 🔐 Authentication Development

## Step 20: Install Authentication Packages

```bash
pnpm add bcryptjs jsonwebtoken zod
```

Implement:

- User registration
- Password hashing
- User login
- JWT generation
- Secure cookie handling
- Logout
- Protected routes
- Admin authorization
- Input validation

---

# 🔌 API Development

## Step 21: Develop REST APIs

Create API Route Handlers for:

### Authentication APIs
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/logout
- GET /api/auth/me

### Product APIs
- GET /api/products
- POST /api/products
- GET /api/products/[id]
- PUT /api/products/[id]
- DELETE /api/products/[id]

### Category APIs
- GET /api/categories
- POST /api/categories
- PUT /api/categories/[id]
- DELETE /api/categories/[id]

### Cart APIs
- GET /api/cart
- POST /api/cart
- PUT /api/cart
- DELETE /api/cart

### Wishlist APIs
- GET /api/wishlist
- POST /api/wishlist
- DELETE /api/wishlist/[id]

### Order APIs
- GET /api/orders
- POST /api/orders
- GET /api/orders/[id]

---

# 💳 Payment Integration

## Step 22: Install Razorpay

```bash
pnpm add razorpay
```

Implement:

- Create payment order
- Payment checkout
- Payment verification
- Payment status management
- Store payment details in PostgreSQL

Always verify payment signatures on the server before marking an order as paid.

---

# 📊 Admin Dashboard

## Step 23: Develop Admin Panel

Implement:

- Admin dashboard
- Total sales
- Total customers
- Total products
- Total orders
- Product management
- Category management
- Customer management
- Order management
- Payment management

---

# 🧪 Testing and Deployment

## Step 24: Testing

Test the following:

- Registration and login
- Authentication security
- Product CRUD operations
- Search and filtering
- Cart functionality
- Wishlist functionality
- Checkout process
- Payment verification
- Order management
- Admin access control
- Responsive design

## Step 25: Production Build

```bash
pnpm build
```

Start production server:

```bash
pnpm start
```

## Step 26: Deployment

Deploy the application using:

- Vercel – Next.js hosting
- Supabase or Neon – PostgreSQL hosting

Configure production environment variables before deployment.

---

# 📦 Available Commands

| Command | Description |
|---|---|
| pnpm dev | Start development server |
| pnpm build | Create production build |
| pnpm start | Start production server |
| pnpm lint | Run ESLint |
| pnpm install | Install dependencies |
| pnpm add package | Install package |
| pnpm remove package | Remove package |
| pnpm exec prisma studio | Open Prisma Studio |
| pnpm exec prisma migrate dev | Run database migrations |

---

# 🎯 Project Objectives

- Build a modern e-commerce application.
- Develop responsive UI using Next.js and Tailwind CSS.
- Implement REST API development.
- Integrate PostgreSQL using Prisma ORM.
- Implement secure authentication and authorization.
- Manage relational database operations.
- Integrate online payment functionality.
- Develop a complete admin dashboard.
- Follow reusable component architecture and clean coding practices.

---

# 👨‍💻 Project Information

**Project Name:** MoShop

**Project Type:** Full-Stack E-commerce Application

**Frontend:** Next.js + JavaScript

**Backend:** Next.js API Route Handlers

**Database:** PostgreSQL

**ORM:** Prisma

**Styling:** Tailwind CSS

**Package Manager:** pnpm

**Development Status:** In Progress

---

⭐ Built with Next.js, JavaScript, PostgreSQL and Prisma ORM.