# 🛍️ MoShop – Project Documentation

This document contains the technical documentation, technology stack, database design, business rules, project architecture, implementation plan, and development progress of the MoShop full-stack e-commerce application.

---

# 1. Project Overview

MoShop is a modern, responsive, full-stack e-commerce web application developed using Next.js, React.js, JavaScript, PostgreSQL, and Prisma ORM.

The application provides two main interfaces:

1. **Customer Interface** – Allows customers to browse products, manage carts and wishlists, place orders, and make payments.
2. **Admin Interface** – Allows administrators to manage products, categories, brands, customers, orders, inventory, coupons, and sales.

The application also includes warehouse staff functionality for inventory management.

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
- JWT Authentication
- Bcrypt.js
- Zod Validation

## Database

- Neon PostgreSQL
- Prisma ORM 7.10.1
- Prisma Client 7.10.1
- Prisma Neon Adapter
- Neon Serverless Driver

## Payment Gateway

- Razorpay

## Image Storage

- Cloudinary

## Package Manager

- pnpm

## Development Environment

- Node.js v24.13.0
- pnpm v11.17.0

# 3. Project Setup

## Step 1: Create Next.js Application

The project was created using:

```bash
pnpm create next-app@latest moshop --js --tailwind --eslint --app --src-dir --import-alias "@/*"
```

The application uses:

- JavaScript
- App Router
- Tailwind CSS
- ESLint
- `src/` directory
- `@/*` import alias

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

The Neon database was configured with the following details:

- Project name: MoShop
- Region: AWS Asia Pacific 1 (Singapore)
- Branch: production
- Database name: `neondb`
- Database role: `neondb_owner`

## Step 2: Configure Database Connection Strings

Neon provides two connection strings:

1. **Pooled connection string** – Used by the application for normal database operations.
2. **Direct connection string** – Used for database operations such as Prisma migrations.

Both connection strings must remain private.

## Step 3: Configure Environment Variables

The project uses the following environment variables:

```env
DATABASE_URL="YOUR_NEON_POOLED_CONNECTION_STRING"
DATABASE_URL_UNPOOLED="YOUR_NEON_DIRECT_CONNECTION_STRING"
```

The `DATABASE_URL` is used for the application database connection.

The `DATABASE_URL_UNPOOLED` is used by Prisma CLI through `prisma7.config.ts` for migration operations.

Create `.env.example` with placeholder values:

```env
DATABASE_URL=""
DATABASE_URL_UNPOOLED=""
```

**Security:** Never commit `.env` or actual database credentials to GitHub.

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

## Step 4: Configure Prisma

The project uses the following Prisma configuration:

- `prisma/schema.prisma` – Defines database models, fields, enums, and relationships.
- `prisma7.config.ts` – Configures Prisma CLI and the direct database connection.
- `src/lib/prisma.js` – Prisma Client integration with the Next.js application.
- `generated/prisma/` – Generated Prisma Client files.
- `.env` – Stores local environment variables.
- `prisma/migrations/` – Stores database migration history.

## Step 5: Configure Prisma 7

The Prisma configuration file is:

`prisma7.config.ts`

It specifies the schema location, migration directory, and database connection URL.

## Step 6: Test Database Connection

The initial database connection was tested successfully using a Prisma raw query.

The database connection test returned:

```text
HTTP 200
```

This confirmed that the application could connect to Neon PostgreSQL.

## Step 7: Validate Prisma Schema

The schema was validated successfully using:

```bash
pnpm exec prisma validate
```

## Step 8: Create Initial Migration

The initial migration was created using:

```bash
pnpm exec prisma migrate dev --name init --create-only
```

This generated the SQL migration file without applying it to the database.

Migration location:

```text
prisma/
└── migrations/
    └── 20261216055912_init/
        └── migration.sql
```

Additional PostgreSQL constraints and indexes were included in the migration SQL.

## Step 9: Apply Migration to Neon

The migration was applied using:

```bash
pnpm exec prisma migrate deploy
```

The migration was successfully applied to the Neon PostgreSQL database.

## Step 10: Verify Migration Status

```bash
pnpm exec prisma migrate status
```

Result:

```text
1 migration found in prisma/migrations

Database schema is up to date!
```

## Step 11: Verify Database Tables

The following SQL query was executed in Neon SQL Editor:

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
```

The query successfully returned **28 database tables**.

## Step 12: Generate Prisma Client

Prisma Client was generated successfully using:

```bash
pnpm exec prisma generate
```

Generated output:

```text
Generated Prisma Client (7.10.1)
to .\generated\prisma
```

**Current status:** Prisma Client has been generated. Integration with the Next.js application is the next development task.

# 6. Database Models

The MoShop database currently contains 28 models.

| Model              | Purpose                                                         |
| ------------------ | --------------------------------------------------------------- |
| User               | Stores customer, administrator, and warehouse staff information |
| Account            | Stores linked authentication accounts                           |
| EmailOtp           | Stores email OTP information                                    |
| Session            | Manages user sessions and device information                    |
| Product            | Stores product details                                          |
| ProductVariant     | Stores product variations, prices, and stock                    |
| VariantImage       | Stores images associated with product variants                  |
| StockMovement      | Tracks inventory changes                                        |
| Category           | Stores product categories and subcategories                     |
| Brand              | Stores product brands                                           |
| Cart               | Stores customer cart information                                |
| CartItem           | Stores selected product variants in carts                       |
| Wishlist           | Stores customer wishlists                                       |
| WishlistItem       | Stores wishlist products                                        |
| Order              | Stores customer orders                                          |
| OrderItem          | Stores purchased product information                            |
| Address            | Stores customer delivery addresses                              |
| Shipment           | Stores shipment information                                     |
| Payment            | Stores payment transactions                                     |
| Refund             | Stores refund information                                       |
| Review             | Stores customer product reviews                                 |
| ReviewImage        | Stores review images                                            |
| Coupon             | Stores discount coupon information                              |
| CouponCustomer     | Stores customer-specific coupon assignments                     |
| CouponCodeRegistry | Keeps coupon codes reserved                                     |
| CouponUsage        | Tracks coupon usage                                             |
| CouponCombination  | Defines coupon combination rules                                |

# 7. Database Relationships

The database uses relational relationships to maintain consistency between records.

## User and Authentication

- A User can have multiple Account records.
- A User can have multiple Session records.
- A User can have multiple EmailOtp records.
- User roles include CUSTOMER, ADMIN, and WAREHOUSE_STAFF.

## User and Cart

- One User can have one Cart.
- One Cart belongs to one User.
- Each user has one active cart.

## Cart and CartItem

- One Cart can contain multiple CartItems.
- Each CartItem belongs to one Cart.
- A CartItem references a ProductVariant rather than a Product directly.
- Each product variant can appear in multiple CartItems.
- Deleting a Cart automatically deletes its CartItems.

## Product and ProductVariant

- One Product can have multiple ProductVariants.
- Every Product must have at least one variant as a business rule.
- Each ProductVariant belongs to one Product.
- Each variant has its own SKU, barcode, price, and stock quantity.
- A ProductVariant can have multiple VariantImage records.
- Every variant must have at least one image as a business rule.

## Product and Category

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

## ProductVariant and StockMovement

- One ProductVariant can have multiple StockMovement records.
- Each StockMovement belongs to a ProductVariant.
- Stock movements record previous stock, new stock, quantity, movement type, and responsible user.

## User and Wishlist

- One User can have multiple Wishlists.
- Each Wishlist belongs to one User.
- One Wishlist can contain multiple WishlistItems.
- Each WishlistItem references a Product.

## Order and OrderItem

- One Order can contain multiple OrderItems.
- Each OrderItem belongs to one Order.
- OrderItems preserve purchased product information and price snapshots.

## Order and Payment

- One Order can have multiple Payment records.
- Each Payment belongs to one Order.
- Payment records track gateway, status, amount, and transaction information.

## Order and Shipment

- An Order can have shipment information.
- Shipment records track shipping and delivery status.

## Review and ReviewImage

- One Review can have multiple ReviewImage records.
- Each Review belongs to a User and Product.

## Coupon Relationships

- Coupons can be assigned to specific customers.
- CouponUsage tracks successful coupon usage.
- CouponCodeRegistry reserves coupon codes.
- CouponCombination stores permitted or restricted coupon combinations.

# 8. Important Business Rules

## User and Authentication Rules

- Customer, Admin, and Warehouse Staff have different permissions.
- Registration uses email OTP verification.
- Login supports email OTP authentication.
- Google login is supported.
- Multiple active sessions are allowed.
- Users can log out from individual devices.
- Passwords must be securely hashed.
- Sessions must be securely managed.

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
- Every product must have at least one variant.
- Product variants require size and color.
- Every variant has a unique SKU.
- Every variant has a unique generated barcode.
- Variant price is stored using Decimal.
- Original price is optional.
- Stock quantity is maintained separately for each variant.
- Each variant must have at least one image.
- Products have a separate cover image.
- Product slugs must be unique.
- Products are active by default.
- Products belonging to inactive categories are hidden from customers.
- Product records are preserved in the database when hidden.

## Cart Rules

- Each customer has one cart.
- A cart can contain multiple cart items.
- Each cart item references a ProductVariant.
- Adding an existing variant increases its quantity instead of creating another cart item.
- The same variant cannot appear more than once in the same cart.
- Removing a product variant removes only its cart item.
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
- Stock movements must record inventory changes.
- Admins and Warehouse Staff can manage inventory according to their permissions.

## Price Rules

- Product variant prices use Decimal.
- Original price is optional.
- Cart items can store price snapshots.
- The server must validate prices during checkout.
- Never trust prices submitted by the browser.
- Warehouse Staff cannot directly change product variant prices.
- Product price change requests require Admin approval. This feature is planned for later implementation.

## Order Rules

- Orders belong to customers.
- Orders contain one or more order items.
- Order items preserve purchased product details and prices.
- Order status follows the defined order workflow.
- Stock availability must be checked before order confirmation.
- Payment status must be verified on the server.
- Order and stock changes must use safe database transactions.

## Payment Rules

- Razorpay is the selected payment gateway.
- Payment currency is INR.
- One order can have multiple payment records.
- Razorpay order ID is required.
- Razorpay payment ID is optional until available.
- Payment success must be verified on the server.
- Refund records track refunded amounts and status.
- Client-side payment success messages must never be trusted alone.

## Review Rules

- Only customers who purchased and received a product can submit a review.
- A customer can submit only one review per product.
- Review comments are required.
- A review can contain a maximum of five images.
- New reviews require Admin approval.
- Admins can respond to reviews.
- Review statuses include PENDING, APPROVED, and REJECTED.

## Coupon Rules

- Coupons support percentage-based discounts.
- Minimum order amount is optional.
- Coupons have start and end dates.
- Coupons support maximum usage limits.
- Coupon usage is counted only after successful payment.
- Coupons are rejected when their usage limit is reached.
- Deactivated coupons become invalid immediately, including coupons already added to carts.
- Coupons with usage history cannot be permanently deleted.
- After the first successful use, only permitted fields such as name and description can be edited.
- Discount values, dates, and usage limits cannot be changed after the first use.
- Multiple coupons per order are supported according to coupon combination rules.
- Coupon codes remain reserved after use.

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

Additional PostgreSQL constraints and indexes are maintained in the migration SQL.

# 10. Project Folder Structure

The following represents the current and planned application structure. Some folders and files will be created as development progresses.

```text
moshop/
│
├── generated/
│   └── prisma/
│
├── prisma/
│   ├── migrations/
│   │   └── 20261216055912_init/
│   │       └── migration.sql
│   └── schema.prisma
│
├── public/
│   └── images/
│       ├── products/
│       ├── categories/
│       └── banners/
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

# 11. Frontend Development Plan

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
- Product variants
- Size and color selection
- Variant price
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
- Inventory management
- Coupon management
- Review management

# 12. Backend API Development Plan

The backend will use Next.js API Route Handlers.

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
- Email OTP verification for registration.
- Email OTP authentication for login.
- Google login.
- Multiple device sessions.
- Individual device logout.
- Customer, Admin, and Warehouse Staff roles.
- Protected customer routes.
- Protected admin routes.
- Protected warehouse staff operations.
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

| No. | Development Task                               | Status             |
| --- | ---------------------------------------------- | ------------------ |
| 1   | Create Next.js application                     | Completed          |
| 2   | Configure project environment                  | Completed          |
| 3   | Install required dependencies                  | Completed          |
| 4   | Create Neon PostgreSQL project                 | Completed          |
| 5   | Configure database connection                  | Completed          |
| 6   | Install Prisma dependencies                    | Completed          |
| 7   | Initialize Prisma                              | Completed          |
| 8   | Configure Prisma 7                             | Completed          |
| 9   | Create initial Prisma database connection test | Completed          |
| 10  | Test Neon database connection                  | Completed          |
| 11  | Design all database models                     | Completed          |
| 12  | Define database relationships                  | Completed          |
| 13  | Review database business rules                 | Completed          |
| 14  | Validate Prisma schema                         | Completed          |
| 15  | Create initial migration SQL                   | Completed          |
| 16  | Add custom SQL constraints and indexes         | Completed          |
| 17  | Apply initial migration to Neon                | Completed          |
| 18  | Verify migration status                        | Completed          |
| 19  | Verify database tables (28 tables)             | Completed          |
| 20  | Generate Prisma Client                         | Completed          |
| 21  | Integrate Prisma Client with Next.js           | Pending            |
| 22  | Create global application layout               | In Progress        |
| 23  | Build Navbar and Footer                        | Basic UI Completed |
| 24  | Build Home Page                                | Basic UI Completed |
| 25  | Build Shop Page                                | UI In Progress     |
| 26  | Build Product Details Page                     | Pending            |
| 27  | Implement Authentication                       | Pending            |
| 28  | Implement Cart and Wishlist                    | Pending            |
| 29  | Implement Checkout and Orders                  | Pending            |
| 30  | Integrate Razorpay                             | Pending            |
| 31  | Build Admin Dashboard                          | Pending            |
| 32  | Implement Admin Management                     | Pending            |
| 33  | Implement Warehouse Inventory Management       | Pending            |
| 34  | Implement Product Price Change Requests        | Pending            |
| 35  | Test Application                               | Pending            |
| 36  | Deploy Application                             | Pending            |

# 16. Useful Development Commands

## Next.js

Start development server:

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

## Prisma

Check Prisma CLI version:

```bash
pnpm exec prisma -v
```

Validate Prisma schema:

```bash
pnpm exec prisma validate
```

Generate Prisma Client:

```bash
pnpm exec prisma generate
```

Check migration status:

```bash
pnpm exec prisma migrate status
```

Apply pending migrations:

```bash
pnpm exec prisma migrate deploy
```

Create a development migration:

```bash
pnpm exec prisma migrate dev --name migration_name
```

**Important:** Review database changes and migration SQL before applying migrations to the production Neon branch. Avoid destructive reset commands on a database containing important data.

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
- Product price change request and approval workflow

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
- Inventory management
- Admin dashboard development
- Full-stack application architecture
- Deployment and testing

---

**Project Name:** MoShop  
**Project Type:** Full-Stack E-commerce Application  
**Frontend:** Next.js, React.js, JavaScript, Tailwind CSS  
**Backend:** Next.js API Route Handlers, Node.js  
**Database:** Neon PostgreSQL  
**ORM:** Prisma 7.10.1  
**Payment Gateway:** Razorpay  
**Package Manager:** pnpm
