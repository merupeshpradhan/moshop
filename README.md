# 🛍️ MoShop – Full-Stack E-commerce Website

MoShop is a modern, responsive, full-stack e-commerce web application built using Next.js, React.js and JavaScript.

Customers will be able to explore products, browse categories, manage shopping carts, add products to wishlists, place orders and make secure online payments.

The application will also provide an admin dashboard to manage products, categories, customers, orders and sales.

---

## 🚀 Technology Stack

### Frontend

- Next.js 16 (App Router)
- React.js
- JavaScript (ES6+)
- JSX (`.jsx` for React components and pages)
- Tailwind CSS
- Lucide React (planned)

### Backend

- Next.js API Route Handlers
- Node.js
- JavaScript (`.js` for backend logic)
- JWT Authentication
- Bcrypt.js
- Zod Validation

### Database

- PostgreSQL (Neon Cloud Database)
- Prisma ORM 7

### Payment Integration

- Razorpay

### Package Manager

- pnpm

---

## 📌 Project Development Status

| No. | Development Phase                        | Status                |
| --- | ---------------------------------------- | --------------------- |
| 1   | Next.js Project Setup                    | ✅ Completed          |
| 2   | Neon Project Creation                    | ✅ Completed          |
| 3   | Neon Connection Strings Obtained         | ✅ Completed          |
| 4   | Prisma ORM Installation                  | ✅ Completed          |
| 5   | Prisma Initialization                    | ✅ Completed          |
| 6   | Neon Environment Variables Configuration | ⏳ Pending            |
| 7   | Prisma Configuration for Neon            | ⏳ Pending            |
| 8   | Prisma Database Connection Code          | ⏳ Pending            |
| 9   | Database Connection Testing              | ⏳ Pending            |
| 10  | Folder Structure Setup                   | 🟡 In Progress        |
| 11  | Global Styling Setup                     | ✅ Completed          |
| 12  | Navbar and Footer                        | ✅ Basic UI Completed |
| 13  | Login and Register UI                    | ⏳ Pending            |
| 14  | Home Page UI                             | ✅ Basic UI Completed |
| 15  | Shop and Products UI                     | 🟡 In Progress        |
| 16  | Categories UI                            | ⏳ Pending            |
| 17  | Product Details UI                       | ⏳ Pending            |
| 18  | Cart Functionality                       | ⏳ Pending            |
| 19  | Wishlist Functionality                   | ⏳ Pending            |
| 20  | User Profile and Orders                  | ⏳ Pending            |
| 21  | Database Models and Relations            | ⏳ Pending            |
| 22  | Authentication APIs                      | ⏳ Pending            |
| 23  | Product and Category APIs                | ⏳ Pending            |
| 24  | Cart and Wishlist APIs                   | ⏳ Pending            |
| 25  | Order Management APIs                    | ⏳ Pending            |
| 26  | Razorpay Integration                     | ⏳ Pending            |
| 27  | Admin Dashboard                          | ⏳ Pending            |
| 28  | Testing and Validation                   | ⏳ Pending            |
| 29  | Deployment                               | ⏳ Pending            |

### Current Progress

- Next.js project created successfully.
- Neon account and MoShop project created successfully.
- Neon PostgreSQL database created successfully.
- Pooled and direct Neon connection strings obtained.
- Node.js v24.13.0 installed.
- pnpm v11.17.0 installed.
- Prisma ORM v7.10.1 installed.
- Prisma Client v7.10.1 installed.
- Prisma Neon adapter installed.
- Neon serverless driver installed.
- dotenv installed.
- Prisma initialized successfully.
- `prisma/schema.prisma` created.
- `prisma7.config.ts` created.
- `.env` created by Prisma initialization.
- Root layout configured.
- Navbar and Footer components created.
- Container component created.
- Store layout created.
- Home page basic UI created.
- Shop page created with eight sample products.
- Shop sidebar UI created with category, price, brand and rating sections.
- Eight product images downloaded and added to `public/images/products/`.
- Next.js Image component integrated into the Shop page.
- Global CSS updated to use a light theme and white background.

**Important:** Prisma installation and initialization do not mean the database is connected. Database integration will be marked completed only after configuring Neon, writing the connection code and successfully testing the connection.

---

## 📁 Project Folder Structure

The following is the planned folder structure. We will create files and folders gradually during development.

```text
moshop/
├── public/
│   ├── images/
│   │   ├── banners/
│   │   ├── products/
│   │   │   ├── glow-serum.jpg
│   │   │   ├── smartphone.jpg
│   │   │   ├── headphones.jpg
│   │   │   ├── sneakers.jpg
│   │   │   ├── backpack.jpg
│   │   │   ├── watch.jpg
│   │   │   ├── running-shoes.jpg
│   │   │   └── earrings.jpg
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
│   │   │   ├── login/page.jsx
│   │   │   ├── register/page.jsx
│   │   │   ├── forgot-password/page.jsx
│   │   │   └── reset-password/page.jsx
│   │   │
│   │   ├── (store)/
│   │   │   ├── layout.jsx
│   │   │   ├── page.jsx
│   │   │   ├── shop/page.jsx
│   │   │   ├── products/[slug]/page.jsx
│   │   │   ├── categories/page.jsx
│   │   │   ├── categories/[slug]/page.jsx
│   │   │   ├── cart/page.jsx
│   │   │   ├── checkout/page.jsx
│   │   │   ├── wishlist/page.jsx
│   │   │   ├── profile/page.jsx
│   │   │   ├── orders/page.jsx
│   │   │   └── addresses/page.jsx
│   │   │
│   │   ├── admin/
│   │   │   ├── layout.jsx
│   │   │   ├── page.jsx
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
│   │   ├── globals.css
│   │   └── not-found.jsx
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
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   ├── WishlistContext.jsx
│   │   └── AppProviders.jsx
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
├── prisma7.config.ts
├── .env
├── .env.example
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── next.config.mjs
└── README.md
```

### File Extension Convention

| File Type            | Extension | Example             |
| -------------------- | --------- | ------------------- |
| Frontend React pages | `.jsx`    | `page.jsx`          |
| React layouts        | `.jsx`    | `layout.jsx`        |
| React components     | `.jsx`    | `Header.jsx`        |
| Context providers    | `.jsx`    | `AuthContext.jsx`   |
| Custom hooks         | `.js`     | `useCart.js`        |
| API Route Handlers   | `.js`     | `route.js`          |
| Backend services     | `.js`     | `productService.js` |
| Database utilities   | `.js`     | `prisma.js`         |
| Validators           | `.js`     | `authValidator.js`  |
| Utility functions    | `.js`     | `formatPrice.js`    |
| CSS files            | `.css`    | `globals.css`       |
| Prisma schema        | `.prisma` | `schema.prisma`     |
| Prisma configuration | `.ts`     | `prisma7.config.ts` |

**Note:** Next.js supports both `.js` and `.jsx` for React pages and components. We are choosing `.jsx` for frontend React files to keep our project convention clear. Backend files will use `.js`.

---

# ⚙️ Complete Project Setup

## Step 1: Create Next.js Project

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

Open:

http://localhost:3000

**Status: Completed**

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

---

# 🔧 Prisma ORM and Neon Integration

## Step 8: Check Node.js and pnpm Versions

```bash
node -v
pnpm -v
```

Installed versions:

- Node.js: v24.13.0
- pnpm: v11.17.0

**Status: Completed**

## Step 9: Install Prisma ORM

```bash
pnpm add -D prisma@7
pnpm add @prisma/client@7 @prisma/adapter-neon @neondatabase/serverless
pnpm add dotenv
```

### Installed Packages

| Package                  | Version |
| ------------------------ | ------- |
| prisma                   | 7.10.1  |
| @prisma/client           | 7.10.1  |
| @prisma/adapter-neon     | 7.10.1  |
| @neondatabase/serverless | 1.2.2   |
| dotenv                   | 18.0.10 |

**Status: Completed**

## Step 10: Initialize Prisma

```bash
pnpm exec prisma init --datasource-provider postgresql
```

### Generated Files

```text
prisma/
└── schema.prisma

prisma7.config.ts
.env
```

**Status: Completed**

## Step 11: Configure Neon Environment Variables

Add the actual Neon connection strings to the root `.env` file:

```env
DATABASE_URL="YOUR_ACTUAL_NEON_POOLED_CONNECTION_STRING"
DATABASE_URL_UNPOOLED="YOUR_ACTUAL_NEON_DIRECT_CONNECTION_STRING"
```

Add matching placeholder variables to `.env.example`:

```env
DATABASE_URL="YOUR_NEON_POOLED_CONNECTION_STRING"
DATABASE_URL_UNPOOLED="YOUR_NEON_DIRECT_CONNECTION_STRING"
```

### Important

- `.env` contains actual private values.
- `.env.example` contains placeholders.
- `.env` must never be uploaded to GitHub.
- `.env.example` can be uploaded to GitHub.

Whenever we add a new environment variable to `.env`, we will also add its placeholder to `.env.example`.

**Status: Pending Verification**

## Step 12: Configure Prisma for Neon

Configure Prisma using the generated `prisma7.config.ts` and `prisma/schema.prisma`.

Tasks:

- Configure the PostgreSQL provider.
- Configure the Prisma schema.
- Configure pooled and direct database URLs.
- Set up Prisma Client.
- Configure the Neon database adapter.

**Status: Pending**

## Step 13: Create Prisma Database Connection Code

Create:

```text
src/
└── lib/
    └── prisma.js
```

Implement the Prisma Client connection code and connect the Next.js backend with Neon PostgreSQL.

**Status: Pending**

## Step 14: Test Neon Database Connection

Verify that the application can successfully connect to the Neon PostgreSQL database.

Tasks:

- Run the required Prisma commands.
- Check the database connection.
- Handle connection errors.
- Verify successful database communication.

**Status: Pending**

**Neon + Prisma Database Integration will be marked Completed after successful connection testing.**

## Step 15: Create Prisma Database Models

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

## Step 16: Create Database Migration

After creating the Prisma schema, run the appropriate Prisma migration command.

```bash
pnpm exec prisma migrate dev --name init
pnpm exec prisma generate
```

The exact commands and configuration will depend on the installed Prisma version.

**Status: Pending**

---

# 🎨 Frontend Development

## Step 17: Create Frontend and Backend Folder Structure

Create the required folders inside `src`:

- components
- context
- hooks
- lib
- services
- validators
- utils

Create page directories inside `app` according to the planned project structure.

**Status: In Progress**

## Step 18: Install Frontend Packages

```bash
pnpm add lucide-react
```

**Status: Pending**

## Step 19: Configure Global Styling

Configure:

- Primary and secondary colors
- Typography
- Background colors
- Button styles
- Input styles
- Responsive breakpoints
- Reusable UI styles

Global CSS has been updated to use a light theme with a white background and dark text. Dark-mode override has been removed.

**Status: Basic Styling Completed; Further Design Styling Pending**

## Step 20: Build Navbar and Footer

Develop:

- Logo
- Navigation links
- Search bar
- Shopping cart icon
- Wishlist icon
- User profile menu
- Mobile navigation
- Footer sections

Basic Navbar and Footer components have been created and displayed on the website.

**Status: Basic UI Completed; Figma Design Improvements Pending**

## Step 21: Build Authentication Pages

Develop:

- Login page
- Registration page
- Forgot password page
- Reset password page
- Form validation

**Status: Pending**

## Step 22: Build Home Page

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

A basic MoShop home page has been created. The complete Figma homepage design is still pending.

**Status: Basic UI Completed; Remaining Sections Pending**

## Step 23: Build Shop and Product Pages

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

### Completed Shop UI

- All Products heading
- Eight sample products
- Product brand, category and price
- Product ratings and review counts
- Discount labels
- Category sidebar
- Price range slider UI
- Brand filter UI
- Rating filter UI
- Search input UI
- Sorting dropdown UI
- Add to Cart buttons (UI only)
- Wishlist buttons (UI only)
- Eight local product images using Next.js Image component

Product images are stored in:

```text
public/images/products/
```

Current product image filenames:

```text
glow-serum.jpg
smartphone.jpg
headphones.jpg
sneakers.jpg
backpack.jpg
watch.jpg
running-shoes.jpg
earrings.jpg
```

**Status: Shop UI and Product Images Completed; Functional Filters and Product Details Pending**

## Step 24: Build Shopping Features

Develop:

- Shopping cart
- Add to cart
- Remove from cart
- Update quantity
- Wishlist
- Move wishlist items to cart

**Status: Pending**

## Step 25: Build User Account Pages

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

## Step 26: Install Authentication Packages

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

## Step 27: Develop REST APIs

Create API Route Handlers using JavaScript (`.js`).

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

## Step 28: Install Razorpay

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

## Step 29: Develop Admin Panel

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

## Step 30: Testing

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

## Step 31: Production Build

```bash
pnpm build
```

Start production server:

```bash
pnpm start
```

**Status: Pending**

## Step 32: Deployment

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
| `pnpm exec prisma generate`    | Generate Prisma Client   |

---

# 🎯 Project Objectives

- Build a modern e-commerce application.
- Develop responsive UI using Next.js, React.js and Tailwind CSS.
- Use JSX for frontend React files.
- Use JavaScript for backend development.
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

**Frontend:** Next.js + React.js + JavaScript + JSX

**Backend:** Next.js API Route Handlers + JavaScript

**Database:** Neon PostgreSQL

**ORM:** Prisma 7

**Styling:** Tailwind CSS

**Package Manager:** pnpm

**Development Status:** In Progress

---

⭐ Built with Next.js, JavaScript, Neon PostgreSQL and Prisma ORM.
