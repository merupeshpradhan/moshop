# 🛍️ MoShop – Full-Stack E-commerce Website

MoShop is a modern, responsive, full-stack e-commerce web application built using Next.js and JavaScript.

Customers will be able to explore products, browse categories, manage shopping carts, add products to wishlists, place orders, and make secure online payments.

The application will also provide an admin dashboard to manage products, categories, customers, orders, and sales.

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

- PostgreSQL (Neon Cloud Database)
- Prisma ORM

### Payment Integration

- Razorpay

### Package Manager

- pnpm

---

## 📌 Project Development Status

| No. | Development Phase                  | Status       |
| --- | ---------------------------------- | ------------ |
| 1   | Next.js Project Setup              | ✅ Completed |
| 2   | Neon Project Creation              | ✅ Completed |
| 3   | Neon Connection Strings Obtained   | ✅ Completed |
| 4   | Neon + Prisma Database Integration | ⏳ Pending   |
| 5   | Prisma ORM Installation            | ⏳ Pending   |
| 6   | Prisma Configuration for Neon      | ⏳ Pending   |
| 7   | Prisma Database Connection Code    | ⏳ Pending   |
| 8   | Database Connection Testing        | ⏳ Pending   |
| 9   | Folder Structure Setup             | ⏳ Pending   |
| 10  | Global Styling Setup               | ⏳ Pending   |
| 11  | Navbar and Footer                  | ⏳ Pending   |
| 12  | Login and Register UI              | ⏳ Pending   |
| 13  | Home Page UI                       | ⏳ Pending   |
| 14  | Shop and Products UI               | ⏳ Pending   |
| 15  | Categories UI                      | ⏳ Pending   |
| 16  | Product Details UI                 | ⏳ Pending   |
| 17  | Cart Functionality                 | ⏳ Pending   |
| 18  | Wishlist Functionality             | ⏳ Pending   |
| 19  | User Profile and Orders            | ⏳ Pending   |
| 20  | Database Models and Relations      | ⏳ Pending   |
| 21  | Authentication APIs                | ⏳ Pending   |
| 22  | Product and Category APIs          | ⏳ Pending   |
| 23  | Cart and Wishlist APIs             | ⏳ Pending   |
| 24  | Order Management APIs              | ⏳ Pending   |
| 25  | Razorpay Integration               | ⏳ Pending   |
| 26  | Admin Dashboard                    | ⏳ Pending   |
| 27  | Testing and Validation             | ⏳ Pending   |
| 28  | Deployment                         | ⏳ Pending   |

### Current Progress

- Next.js project created successfully.
- Neon account and MoShop project created successfully.
- Neon PostgreSQL database created successfully.
- Pooled and direct Neon connection strings obtained.
- Prisma ORM installation and configuration are pending.
- Actual database connection code has not been written yet.
- Database connection testing is pending.

**Important:** We will mark Neon + Prisma Database Integration as completed only after installing Prisma, configuring Neon, writing the connection code, and successfully testing the database connection.

---

## 📁 Project Folder Structure

```text
moshop/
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
├── prisma.config.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── next.config.mjs
└── README.md
```

_This is the planned folder structure. Files and folders will be created gradually during development. Prisma configuration files may vary depending on the installed Prisma version._

---

# ⚙️ Complete Project Setup

## Step 1: Create Next.js Project

Run the following command:

```bash
pnpm create next-app@latest moshop --js --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### Selected Configurations

- JavaScript: Yes
- Tailwind CSS: Yes
- ESLint: Yes
- App Router: Yes
- src Directory: Yes
- Import Alias: @/\*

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

**Status: Initial Next.js project created successfully.**

---

# 🗄️ Neon PostgreSQL Database Setup

## Step 5: Create Neon Account

Visit:

https://neon.com/

Create an account and sign in.

## Step 6: Create Neon Project

### Project Configuration

| Setting       | Value                          |
| ------------- | ------------------------------ |
| Project Name  | MoShop                         |
| Region        | AWS Asia Pacific 1 (Singapore) |
| Database      | PostgreSQL                     |
| Branch        | production                     |
| Database Name | neondb                         |
| Role          | neondb_owner                   |
| Plan          | Free                           |

**Status: Neon Project Created Successfully.**

## Step 7: Get Neon Connection Strings

Open your Neon project and click **Connect**.

Get two connection strings:

1. Pooled connection string for application database queries.
2. Direct connection string for Prisma migrations.

### Connection String Configuration

The following environment variables will be used:

```env
DATABASE_URL="YOUR_NEON_POOLED_CONNECTION_STRING"

DATABASE_URL_UNPOOLED="YOUR_NEON_DIRECT_CONNECTION_STRING"
```

### Important

- The pooled URL hostname contains `-pooler`.
- The direct URL hostname does not contain `-pooler`.
- Keep database credentials private.
- Never upload `.env` to GitHub.
- Do not use the same connection URL for both variables.

**Status: Connection Strings Obtained. Application Integration Pending.**

## Step 8: Install Prisma ORM

Prisma ORM will be used to communicate between the Next.js backend and Neon PostgreSQL database.

Tasks:

- Check the installed Node.js version.
- Install compatible Prisma packages.
- Configure Prisma for JavaScript and Neon PostgreSQL.
- Install and configure the Neon database adapter if required by the selected Prisma version.

**Status: Pending**

## Step 9: Configure Prisma for Neon

Configure Prisma using the appropriate configuration files for the installed Prisma version.

Tasks:

- Configure the PostgreSQL provider.
- Configure the Prisma schema.
- Configure pooled and direct database URLs.
- Set up the Prisma Client.
- Configure the Neon database adapter.

**Status: Pending**

## Step 10: Create Prisma Database Connection Code

Create:

```text
src/
└── lib/
    └── prisma.js
```

Implement the Prisma Client connection code.

Use the Prisma Client to connect the Next.js backend with Neon PostgreSQL.

**Status: Pending**

## Step 11: Test Neon Database Connection

Verify that the application can successfully connect to the Neon PostgreSQL database.

Tasks:

- Run the required Prisma commands.
- Check the database connection.
- Handle connection errors.
- Verify successful database communication.

**Status: Pending**

**Neon + Prisma Database Integration will be marked Completed after successful connection testing.**

## Step 12: Create Prisma Database Models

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

**Status: Pending**

## Step 13: Create Database Migration

After creating the Prisma schema, run the appropriate Prisma migration command.

```bash
pnpm exec prisma migrate dev --name init
```

Generate Prisma Client:

```bash
pnpm exec prisma generate
```

_The exact commands and configuration will depend on the installed Prisma version._

**Status: Pending**

---

# 🎨 Frontend Development

## Step 14: Create Folder Structure

Create the following folders inside `src`:

- components
- context
- hooks
- lib
- services
- validators
- utils

Create page directories inside `app` according to the planned project structure.

**Status: Pending**

## Step 15: Install Frontend Packages

```bash
pnpm add lucide-react
```

**Status: Pending**

## Step 16: Configure Global Styling

Configure:

- Primary and secondary colors
- Typography
- Background colors
- Button styles
- Input styles
- Responsive breakpoints
- Reusable UI styles

**Status: Pending**

## Step 17: Build Navbar and Footer

Develop:

- Logo
- Navigation links
- Search bar
- Shopping cart icon
- Wishlist icon
- User profile menu
- Mobile navigation
- Footer sections

**Status: Pending**

## Step 18: Build Authentication Pages

Develop:

- Login page
- Registration page
- Forgot password page
- Reset password page
- Form validation

**Status: Pending**

## Step 19: Build Home Page

Develop:

- Hero banner
- Shop by categories
- Trending products
- Best sellers
- Special offers
- New arrivals
- Featured products
- Customer testimonials
- Newsletter subscription

**Status: Pending**

## Step 20: Build Shop and Product Pages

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

**Status: Pending**

## Step 21: Build Shopping Features

Develop:

- Shopping cart
- Add to cart
- Remove from cart
- Update quantity
- Wishlist
- Move wishlist items to cart

**Status: Pending**

## Step 22: Build User Account Pages

Develop:

- User profile
- Edit profile
- Saved addresses
- My orders
- Order details
- Order tracking

**Status: Pending**

---

# 🔐 Authentication Development

## Step 23: Install Authentication Packages

```bash
pnpm add bcryptjs jsonwebtoken zod
```

### Implement

- User registration
- Password hashing
- User login
- JWT generation
- Secure cookie handling
- Logout
- Protected routes
- Admin authorization
- Input validation

**Status: Pending**

---

# 🔌 API Development

## Step 24: Develop REST APIs

Create API Route Handlers for the following features.

### Authentication APIs

- POST `/api/auth/register`
- POST `/api/auth/login`
- POST `/api/auth/logout`
- GET `/api/auth/me`

### Product APIs

- GET `/api/products`
- POST `/api/products`
- GET `/api/products/[id]`
- PUT `/api/products/[id]`
- DELETE `/api/products/[id]`

### Category APIs

- GET `/api/categories`
- POST `/api/categories`
- PUT `/api/categories/[id]`
- DELETE `/api/categories/[id]`

### Cart APIs

- GET `/api/cart`
- POST `/api/cart`
- PUT `/api/cart`
- DELETE `/api/cart`

### Wishlist APIs

- GET `/api/wishlist`
- POST `/api/wishlist`
- DELETE `/api/wishlist/[id]`

### Order APIs

- GET `/api/orders`
- POST `/api/orders`
- GET `/api/orders/[id]`

**Status: Pending**

---

# 💳 Payment Integration

## Step 25: Install Razorpay

```bash
pnpm add razorpay
```

### Implement

- Create payment order
- Payment checkout
- Payment verification
- Payment status management
- Store payment details in PostgreSQL

Always verify payment signatures on the server before marking an order as paid.

**Status: Pending**

---

# 📊 Admin Dashboard

## Step 26: Develop Admin Panel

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

**Status: Pending**

---

# 🧪 Testing and Deployment

## Step 27: Testing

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

**Status: Pending**

## Step 28: Production Build

```bash
pnpm build
```

Start production server:

```bash
pnpm start
```

**Status: Pending**

## Step 29: Deployment

Deploy the application using:

- Vercel – Next.js hosting
- Neon – PostgreSQL database hosting

Configure production environment variables before deployment.

**Status: Pending**

---

# 📦 Available Commands

| Command                        | Description              |
| ------------------------------ | ------------------------ |
| `pnpm dev`                     | Start development server |
| `pnpm build`                   | Create production build  |
| `pnpm start`                   | Start production server  |
| `pnpm lint`                    | Run ESLint               |
| `pnpm install`                 | Install dependencies     |
| `pnpm add package`             | Install package          |
| `pnpm remove package`          | Remove package           |
| `pnpm exec prisma studio`      | Open Prisma Studio       |
| `pnpm exec prisma migrate dev` | Run database migrations  |

---

# 🎯 Project Objectives

- Build a modern e-commerce application.
- Develop responsive UI using Next.js and Tailwind CSS.
- Implement REST API development.
- Integrate PostgreSQL using Neon and Prisma ORM.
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

**Database:** Neon PostgreSQL

**ORM:** Prisma

**Styling:** Tailwind CSS

**Package Manager:** pnpm

**Development Status:** In Progress

---

⭐ Built with Next.js, JavaScript, Neon PostgreSQL and Prisma ORM.