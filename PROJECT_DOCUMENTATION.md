# 🛍️ MoShop – Project Documentation

This document contains the detailed technical documentation, development plan, database design, business rules, project structure, and implementation progress of the MoShop full-stack e-commerce application.

---

# 1. Project Overview

MoShop is a modern, responsive, full-stack e-commerce web application developed using Next.js, React.js, JavaScript, PostgreSQL, and Prisma ORM.

The application provides two main interfaces:

1. Customer Interface – Allows customers to browse products, manage carts and wishlists, place orders, and make payments.
2. Admin Interface – Allows administrators to manage products, categories, brands, customers, orders, inventory, and sales.

# 2. Technology Stack

## Frontend

- Next.js 16 (App Router)
- React.js
- JavaScript (ES6+)
- JSX
- Tailwind CSS
- Lucide React

## Backend

- Next.js API Route Handlers
- Node.js
- JavaScript
- JWT
- Bcrypt.js
- Zod

## Database

- Neon PostgreSQL
- Prisma ORM 7.10.1
- Prisma PostgreSQL Adapter
- Neon Serverless Driver

## Payment Gateway

- Razorpay

## Package Manager

- pnpm

## Development Environment

- Node.js v24.13.0
- pnpm v11.17.0

# 3. Project Setup

## Step 1: Create Next.js Application

Create the project using the Next.js application setup command.

```bash
pnpm create next-app@latest moshop
```

Configure the application to use:

- JavaScript
- App Router
- Tailwind CSS
- ESLint
- `src/` directory

## Step 2: Navigate to the Project

```bash
cd moshop
```

## Step 3: Install Dependencies

```bash
pnpm install
```

## Step 4: Run the Development Server

```bash
pnpm dev
```

Open:

```text
http://localhost:3000
```

# 4. Database Configuration

## Step 1: Create Neon PostgreSQL Database

- Create a Neon account.
- Create a PostgreSQL project named MoShop.
- Select AWS Asia Pacific 1 (Singapore).
- Use the production branch.
- Database name: `neondb`.
- Database role: `neondb_owner`.

## Step 2: Get Database Connection Strings

Neon provides two connection strings:

1. Pooled connection string – Used by the application for normal database operations.
2. Direct connection string – Used for database operations that require a direct connection, such as migrations.

Keep both connection strings private.

## Step 3: Configure Environment Variables

Create `.env` in the project root.

Example:

```env
DATABASE_URL="YOUR_NEON_POOLED_CONNECTION_STRING"
DIRECT_URL="YOUR_NEON_DIRECT_CONNECTION_STRING"
```

Create `.env.example` for sharing the required variable names without exposing credentials.

```env
DATABASE_URL=""
DIRECT_URL=""
```

**Security:** Never commit `.env` to GitHub.

# 5. Prisma Setup

## Step 1: Install Prisma

```bash
pnpm add -D prisma
```

## Step 2: Install Prisma Client

```bash
pnpm add @prisma/client
```

## Step 3: Install Neon Adapter Dependencies

```bash
pnpm add @prisma/adapter-neon @neondatabase/serverless dotenv
```

## Step 4: Initialize Prisma

```bash
pnpm prisma init --output ../generated/prisma
```

## Step 5: Configure Prisma

The project uses:

- `prisma/schema.prisma` – Database schema.
- `prisma7.config.ts` – Prisma 7 configuration.
- `src/lib/prisma.js` – Prisma client setup.
- `.env` – Local environment variables.

The database connection was tested successfully using a Prisma raw query.

The initial database connection test returned HTTP 200.

**Important:** The initial connection test does not mean the complete application schema has been validated or migrated. The final schema must be reviewed before generating the client and applying migrations.

# 6. Database Models

The planned database contains the following models.

| Model        | Purpose                                       |
| ------------ | --------------------------------------------- |
| User         | Stores customer and administrator information |
| Product      | Stores product details                        |
| Category     | Stores product categories and subcategories   |
| Brand        | Stores product brands                         |
| Cart         | Stores customer cart information              |
| CartItem     | Stores products added to carts                |
| Wishlist     | Stores customer wishlist information          |
| WishlistItem | Stores wishlist products                      |
| Order        | Stores customer orders                        |
| OrderItem    | Stores purchased product information          |
| Payment      | Stores payment details                        |
| Address      | Stores customer delivery addresses            |
| Review       | Stores product reviews                        |
| Coupon       | Stores discount coupon information            |

These models are part of the database design. Each model must be finalized before the first application migration.

# 7. Database Relationships

## User and Cart

- One User can have one Cart.
- One Cart belongs to one User.
- Each user has one active cart.

## Cart and CartItem

- One Cart can contain multiple CartItems.
- Each CartItem belongs to one Cart.
- Deleting a Cart automatically deletes its CartItems.

## Product and CartItem

- One Product can appear in multiple CartItems.
- Each CartItem belongs to one Product.
- Deleting a Product is restricted while cart items reference it.

## Category and Product

- One Category can contain multiple Products.
- Each Product belongs to one Category.
- A Product cannot exist without its required Category.

## Brand and Product

- One Brand can have multiple Products.
- Each Product belongs to one Brand.
- Every Product must have a Brand.

## Category Hierarchy

- A Category can have one parent Category.
- A Category can have multiple child Categories.
- Parent and child Categories use a self-relation.

# 8. Important Business Rules

## Category Rules

- Every new category is active by default.
- Category names must be unique.
- Category slugs must be unique.
- Categories can contain subcategories.
- Admins can rearrange categories using `sortOrder`.
- Categories are displayed by `sortOrder`, followed by category name.
- A category cannot be deleted while products or subcategories are assigned to it.
- A parent category cannot be deleted while child categories exist.
- Deactivating a parent category hides its entire category subtree from customers.
- Inactive category and product records remain in the database.
- Reactivating a parent category must not automatically reactivate manually inactive subcategories.
- Customer-facing visibility checks the active status of the category and all its ancestors.

## Product Rules

- Every product belongs to one category.
- Every product belongs to one brand.
- Product price uses Decimal.
- Original price is optional.
- Stock quantity uses an integer.
- Product slug must be unique.
- Products are active by default.
- Products belonging to inactive categories are hidden from customers.
- Product records are preserved in the database when hidden.

## Cart Rules

- Each customer has one cart.
- A cart can contain multiple cart items.
- Each cart item belongs to one product.
- Adding an existing product increases its quantity instead of creating another cart item.
- The same product cannot appear more than once in the same cart.
- Removing a product removes only its cart item.
- Cart items are deleted when their cart is deleted.
- The cart is retained after successful checkout.
- Purchased cart items are cleared after successful order completion.

## Stock Rules

- Adding products to the cart does not reduce stock.
- Viewing a product does not reduce stock.
- Cart quantity cannot exceed available stock.
- Stock must be revalidated during checkout.
- Stock is reduced only after successful order/payment confirmation.
- Stock updates should use database transactions to prevent overselling.

## Price Rules

- Cart items can store a price snapshot.
- The server must validate prices during checkout.
- Never trust prices submitted by the browser.
- The final checkout price policy must be consistently implemented.

# 9. Prisma Relationship and Field Notes

| Prisma Feature       | Purpose                                                   |
| -------------------- | --------------------------------------------------------- |
| `@id`                | Makes a field the primary key                             |
| `@unique`            | Ensures a field has unique values                         |
| `@default(cuid())`   | Automatically generates a unique ID                       |
| `@default(true)`     | Sets the default Boolean value to true                    |
| `@updatedAt`         | Automatically updates the timestamp when a record changes |
| `String?`            | Makes a String field optional                             |
| `Decimal`            | Stores decimal values such as prices                      |
| `Int`                | Stores whole numbers such as stock quantities             |
| `@relation`          | Defines relationships between models                      |
| `fields`             | Identifies the foreign-key field                          |
| `references`         | Identifies the referenced field                           |
| `onDelete: Restrict` | Prevents deletion while dependent records exist           |
| `onDelete: Cascade`  | Automatically deletes dependent records                   |
| `onDelete: SetNull`  | Sets the foreign key to null when supported               |

# 10. Project Folder Structure

The following is the planned application structure. Some folders and files will be created as development progresses.

```text
moshop/
│
├── public/
│   └── images/
│       ├── products/
│       ├── categories/
│       └── banners/
│
├── prisma/
│   └── schema.prisma
│
├── generated/
│   └── prisma/
│
├── src/
│   │
│   ├── app/
│   │   ├── (shop)/
│   │   │   ├── page.js
│   │   │   ├── shop/
│   │   │   ├── products/
│   │   │   ├── cart/
│   │   │   ├── wishlist/
│   │   │   ├── checkout/
│   │   │   ├── orders/
│   │   │   └── account/
│   │   │
│   │   ├── admin/
│   │   │   ├── dashboard/
│   │   │   ├── products/
│   │   │   ├── categories/
│   │   │   ├── brands/
│   │   │   ├── customers/
│   │   │   ├── orders/
│   │   │   ├── coupons/
│   │   │   └── reviews/
│   │   │
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   ├── products/
│   │   │   ├── categories/
│   │   │   ├── brands/
│   │   │   ├── cart/
│   │   │   ├── wishlist/
│   │   │   ├── orders/
│   │   │   ├── payments/
│   │   │   ├── addresses/
│   │   │   ├── reviews/
│   │   │   └── coupons/
│   │   │
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   │
│   ├── components/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── products/
│   │   ├── cart/
│   │   ├── wishlist/
│   │   ├── checkout/
│   │   ├── admin/
│   │   └── ui/
│   │
│   ├── lib/
│   │   ├── prisma.js
│   │   ├── auth.js
│   │   ├── razorpay.js
│   │   └── utils.js
│   │
│   ├── hooks/
│   ├── context/
│   ├── services/
│   ├── validations/
│   └── utils/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── prisma7.config.ts
├── next.config.js
├── jsconfig.json
└── README.md
```

# 11. Frontend Development

## Common Layout

- Navbar
- Footer
- Main content container
- Responsive navigation
- Global styles

## Home Page

- Hero section
- Featured categories
- Featured products
- Promotional banners
- New arrivals

## Shop Page

- Product listing
- Product cards
- Category filtering
- Brand filtering
- Price filtering
- Sorting
- Search

## Product Details

- Product images
- Product name
- Description
- Price
- Original price
- Stock availability
- Add to Cart
- Add to Wishlist
- Product reviews

## Customer Pages

- Login
- Registration
- Cart
- Wishlist
- Checkout
- Order history
- Account profile
- Address management

## Admin Pages

- Dashboard
- Product management
- Category management
- Brand management
- Customer management
- Order management
- Coupon management
- Review management

# 12. Backend API Development Plan

The backend will use Next.js API Route Handlers.

Planned API groups:

| API Group         | Responsibility                  |
| ----------------- | ------------------------------- |
| `/api/auth`       | Registration and authentication |
| `/api/products`   | Product operations              |
| `/api/categories` | Category operations             |
| `/api/brands`     | Brand operations                |
| `/api/cart`       | Cart operations                 |
| `/api/wishlist`   | Wishlist operations             |
| `/api/orders`     | Order operations                |
| `/api/payments`   | Payment operations              |
| `/api/addresses`  | Address operations              |
| `/api/reviews`    | Review operations               |
| `/api/coupons`    | Coupon operations               |

All APIs must include appropriate validation, authentication, authorization, and error handling.

# 13. Authentication and Security

Planned security implementation:

- JWT-based authentication.
- Bcrypt.js password hashing.
- Customer and Admin roles.
- Protected customer routes.
- Protected admin routes.
- Server-side input validation using Zod.
- Secure environment variables.
- Authorization checks on sensitive APIs.
- Server-side payment verification.

# 14. Razorpay Payment Integration

Planned payment workflow:

1. Customer adds products to the cart.
2. Customer proceeds to checkout.
3. Server validates product availability and prices.
4. Server creates an order and payment request.
5. Customer completes payment through Razorpay.
6. Server verifies payment authenticity.
7. Order is marked as paid only after successful verification.
8. Stock is updated safely.
9. Purchased cart items are cleared.

Payment verification must happen on the server. Do not trust client-side payment success messages alone.

# 15. Development Progress

| No. | Development Task                  | Status             |
| --- | --------------------------------- | ------------------ |
| 1   | Create Next.js application        | Completed          |
| 2   | Configure project environment     | Completed          |
| 3   | Install required dependencies     | Completed          |
| 4   | Create Neon PostgreSQL project    | Completed          |
| 5   | Configure database connection     | Completed          |
| 6   | Install Prisma dependencies       | Completed          |
| 7   | Initialize Prisma                 | Completed          |
| 8   | Configure Prisma 7                | Completed          |
| 9   | Create Prisma client setup        | Completed          |
| 10  | Test database connection          | Completed          |
| 11  | Design User model                 | In Progress        |
| 12  | Design Product model              | In Progress        |
| 13  | Design Category model             | In Progress        |
| 14  | Design Brand model                | In Progress        |
| 15  | Design Cart and CartItem models   | In Progress        |
| 16  | Design remaining database models  | Pending            |
| 17  | Review complete database schema   | Pending            |
| 18  | Validate final Prisma schema      | Pending            |
| 19  | Configure and run first migration | Pending            |
| 20  | Generate Prisma Client            | Pending            |
| 21  | Create global application layout  | In Progress        |
| 22  | Build Navbar and Footer           | Basic UI Completed |
| 23  | Build Home Page                   | Basic UI Completed |
| 24  | Build Shop Page                   | UI In Progress     |
| 25  | Build Product Details Page        | Pending            |
| 26  | Implement Authentication          | Pending            |
| 27  | Implement Cart and Wishlist       | Pending            |
| 28  | Implement Checkout and Orders     | Pending            |
| 29  | Integrate Razorpay                | Pending            |
| 30  | Build Admin Dashboard             | Pending            |
| 31  | Implement Admin Management        | Pending            |
| 32  | Test Application                  | Pending            |
| 33  | Deploy Application                | Pending            |

# 16. Useful Development Commands

Start the development server:

```bash
pnpm dev
```

Build the application:

```bash
pnpm build
```

Start production server:

```bash
pnpm start
```

Run ESLint:

```bash
pnpm lint
```

Check Prisma CLI:

```bash
pnpm prisma -v
```

Validate Prisma schema after completing it:

```bash
pnpm prisma validate
```

Generate Prisma Client after schema review:

```bash
pnpm prisma generate
```

Run the first migration only after the final schema and Prisma 7 migration configuration have been reviewed:

```bash
pnpm prisma migrate dev --name init
```

# 17. Future Improvements

- Product recommendations
- Advanced product search
- Product ratings and reviews
- Order tracking
- Email notifications
- Sales analytics
- Discount campaigns
- Responsive admin dashboard
- Performance optimization
- Improved security and testing

# 18. Project Objective

The objective of MoShop is to develop a complete, scalable, and secure e-commerce application using modern full-stack web development technologies.

This project provides practical experience in:

- React and Next.js development
- API development
- PostgreSQL database management
- Prisma ORM
- Database relationships
- Authentication and authorization
- Payment gateway integration
- Admin dashboard development
- Full-stack application architecture
- Deployment and testing

---

**Project Name:** MoShop  
**Project Type:** Full-Stack E-commerce Application  
**Frontend:** Next.js, React.js, JavaScript, Tailwind CSS  
**Backend:** Next.js API Route Handlers, Node.js  
**Database:** Neon PostgreSQL  
**ORM:** Prisma  
**Payment Gateway:** Razorpay
