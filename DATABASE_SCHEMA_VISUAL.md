# MySQL Database Schema - Visual Overview

## Database Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    MAHAMAYA MART MySQL Database                 │
└─────────────────────────────────────────────────────────────────┘

                        ┌──────────────┐
                        │    USERS     │
                        ├──────────────┤
                        │ id (PK)      │
                        │ name         │───────┐
                        │ email        │       │
                        │ phone        │       │
                        │ password     │       │ 1:1
                        │ role         │       │
                        │ avatar       │       │
                        │ isActive     │       │
                        │ isBlocked    │       │
                        │ timestamps   │       │
                        └──────────────┘       │
                                               │
                        ┌──────────────┐       │
                        │    CARTS     │◄──────┘
                        ├──────────────┤
                        │ id (PK)      │
                        │ userId (FK)  │
                        │ subtotal     │
                        │ taxAmount    │
                        │ totalAmount  │
                        │ couponCode   │
                        │ timestamps   │
                        └──────────────┘
                                ▲
                                │ 1:N
                                │
                        ┌──────────────┐
                        │  CARTITEMS   │
                        ├──────────────┤
                        │ id (PK)      │
                        │ cartId (FK)  │
                        │ productId(FK)│
                        │ quantity     │
                        │ price        │
                        │ totalPrice   │
                        └──────────────┘
                                │
                                └────────────┐
                                             │
                        ┌──────────────┐     │
                        │   PRODUCTS   │◄────┘
                        ├──────────────┤
                        │ id (PK)      │
                        │ name         │
                        │ slug         │
                        │ categoryId(FK)│───┐
                        │ description  │   │
                        │ price        │   │ N:1
                        │ stock        │   │
                        │ images (JSON)│   │
                        │ tags (JSON)  │   │
                        │ rating       │   │
                        │ isActive     │   │
                        │ timestamps   │   │
                        └──────────────┘   │
                                           │
                        ┌──────────────┐   │
                        │  CATEGORIES  │◄──┘
                        ├──────────────┤
                        │ id (PK)      │
                        │ name         │
                        │ slug         │
                        │ description  │
                        │ image        │
                        │ icon         │
                        │ isActive     │
                        │ productCount │
                        │ timestamps   │
                        └──────────────┘

                        ┌──────────────┐
                        │    ORDERS    │──────┐ 1:N
                        ├──────────────┤      │
                        │ id (PK)      │      │
                        │ orderId      │      │
                        │ userId (FK)  │      ▼
                        │ totalAmount  │  ┌──────────────┐
                        │ paymentStatus│  │  ORDERITEMS  │
                        │ orderStatus  │  ├──────────────┤
                        │ timestamps   │  │ id (PK)      │
                        │ delivery     │  │ orderId (FK) │
                        │ address info │  │ productId(FK)│
                        │ cancel reason│  │ quantity     │
                        │ return info  │  │ price        │
                        └──────────────┘  │ totalPrice   │
                             │            └──────────────┘
                             │
                        1:1  │  │  1:N
                             │  └────────────┐
                             │               │
                        ┌────────────┐   ┌──────────────┐
                        │  PAYMENTS  │   │ORDERSTATUSHISTORY
                        ├────────────┤   ├──────────────┤
                        │ id (PK)    │   │ id (PK)      │
                        │ orderId(FK)│   │ orderId (FK) │
                        │ userId (FK)│   │ status       │
                        │ amount     │   │ note         │
                        │ status     │   │ timestamp    │
                        │ method     │   └──────────────┘
                        │ gateway IDs│
                        │ refund info│
                        │ timestamps │
                        └────────────┘

                        ┌──────────────┐
                        │    ADMINS    │
                        ├──────────────┤
                        │ id (PK)      │
                        │ name         │
                        │ email        │
                        │ password     │
                        │ role         │
                        │ permissions[]│
                        │ isActive     │
                        │ lastLogin    │
                        │ timestamps   │
                        └──────────────┘

                    ┌──────────────────────┐
                    │   SUPPORTING TABLES  │
                    ├──────────────────────┤
                    │ REVIEWS              │
                    │ - productId (FK)     │
                    │ - userId (FK)        │
                    │ - rating             │
                    │ - comment            │
                    │                      │
                    │ WISHLIST             │
                    │ - userId (FK)        │
                    │ - productId (FK)     │
                    └──────────────────────┘
```

## Table Relationships

```
USERS (1) ──────────────────────────────── (N) CARTS
   │
   │
   │──────────────────────────── (1) CARTITEMS
   │
   │
   ├──────────────────────────── (N) ORDERS
   │                                    │
   │                                    ├─── (N) ORDERITEMS
   │                                    │
   │                                    ├─── (1) PAYMENTS
   │                                    │
   │                                    └─── (N) ORDERSTATUSHISTORY
   │
   ├──────────────────────────── (N) REVIEWS
   │
   └──────────────────────────── (N) WISHLIST


CATEGORIES (1) ────────────────────────── (N) PRODUCTS
                                                │
                                                ├─── (N) REVIEWS
                                                │
                                                └─── (N) CARTITEMS
                                                │
                                                └─── (N) ORDERITEMS

ADMINS (MANAGERS)
   │
   ├─── CREATES CATEGORIES
   ├─── CREATES PRODUCTS
   ├─── MANAGES ORDERS
   └─── VIEWS ANALYTICS
```

## Data Flow

```
User Registration
┌─────────┐
│ REQUEST │ → Email, Phone, Password, Name
└────┬────┘
     │
     ▼
┌──────────────┐
│   VALIDATE   │ → Check email/phone unique
└────┬─────────┘
     │
     ▼
┌──────────────┐
│  HASH PWD    │ → bcryptjs hashing
└────┬─────────┘
     │
     ▼
┌──────────────┐
│ INSERT USERS │ → Store in users table
└────┬─────────┘
     │
     ▼
┌──────────────┐
│ CREATE JWT   │ → Generate token
└────┬─────────┘
     │
     ▼
┌─────────┐
│ RESPONSE│ → User data + token
└─────────┘


Shopping Cart Flow
┌────────────────┐
│ SELECT PRODUCT │
└────────┬───────┘
         │
         ▼
┌────────────────┐
│  CHECK STOCK   │ → From products table
└────────┬───────┘
         │
         ▼
┌────────────────┐
│  CHECK CART    │ → Find user's cart
└────────┬───────┘
         │
    NO   ├──→ CREATE CART ──┐
         │                   │
    YES  └──────────────────┬┘
                            │
                            ▼
                    ┌───────────────┐
                    │  ADD/UPDATE   │
                    │  CARTITEMS    │
                    └───────┬───────┘
                            │
                            ▼
                    ┌───────────────┐
                    │ CALCULATE     │
                    │ TOTALS        │
                    │ (subtotal,    │
                    │  tax,         │
                    │  discount)    │
                    └───────┬───────┘
                            │
                            ▼
                    ┌───────────────┐
                    │ UPDATE CART   │
                    │ TOTALS        │
                    └───────────────┘


Order Creation Flow
┌──────────────┐
│ CREATE ORDER │
└────┬─────────┘
     │
     ▼
┌──────────────────┐
│ VALIDATE ADDRESS │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│ INSERT INTO      │
│ ORDERS TABLE     │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│ INSERT INTO      │
│ ORDERITEMS       │
│ (from cart)      │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│ CREATE PAYMENT   │
│ RECORD           │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│ UPDATE ORDER     │
│ STATUS TO        │
│ CONFIRMED        │
└────┬─────────────┘
     │
     ▼
┌──────────────────┐
│ CLEAR CART ITEMS │
└─────────────────┘
```

## Index Strategy

```
INDEXED COLUMNS:
┌──────────────────────────────────────────┐
│ TABLE     │ COLUMN          │ TYPE        │
├───────────┼─────────────────┼─────────────┤
│ users     │ email           │ UNIQUE      │
│           │ phone           │ UNIQUE      │
├───────────┼─────────────────┼─────────────┤
│ products  │ slug            │ UNIQUE      │
│           │ categoryId      │ FOREIGN KEY │
│           │ name+desc       │ FULLTEXT    │
│           │ isActive        │ Regular     │
│           │ isFeatured      │ Regular     │
├───────────┼─────────────────┼─────────────┤
│ categories│ slug            │ UNIQUE      │
│           │ isActive        │ Regular     │
├───────────┼─────────────────┼─────────────┤
│ orders    │ userId          │ FOREIGN KEY │
│           │ orderId         │ UNIQUE      │
│           │ orderStatus     │ Regular     │
│           │ createdAt       │ Regular     │
├───────────┼─────────────────┼─────────────┤
│ payments  │ orderId         │ FOREIGN KEY │
│           │ userId          │ FOREIGN KEY │
│           │ status          │ Regular     │
│           │ paymentId       │ Regular     │
└──────────────────────────────────────────┘
```

## Data Types Used

```
NUMERIC:
├─ INT           → IDs, counts, quantities
├─ DECIMAL(10,2) → Prices, amounts
└─ BIGINT        → Large numbers

STRING:
├─ VARCHAR(n)    → Fixed-length strings
├─ TEXT          → Longer content
└─ LONGTEXT      → Very long content (JSON)

BOOLEAN:
└─ BOOLEAN       → true/false flags

TIMESTAMP:
├─ TIMESTAMP     → Auto-timestamps
└─ DATE          → Date-only values

JSON:
├─ JSON          → Arrays (images, tags)
└─ LONGTEXT      → Complex objects (responses)

ENUM:
├─ ENUM(a,b,c)   → Limited options
└─ Used for: status, roles, payment methods
```

## Connection Pooling

```
┌─────────────────────────────────────────┐
│         MySQL Connection Pool            │
├─────────────────────────────────────────┤
│ MAX CONNECTIONS: 10                     │
│ MIN: Auto-managed                       │
│ IDLE TIMEOUT: Auto-released            │
│ WAIT FOR CONNECTIONS: Enabled           │
└─────────────────────────────────────────┘

Request Flow:
┌─────────┐    ┌──────────┐    ┌─────────┐
│Request 1│──→ │ Get Conn │──→ │  Query  │
└─────────┘    │          │    └─────────┘
               │  (Pool)  │
┌─────────┐    │          │    ┌─────────┐
│Request 2│──→ │ Get Conn │──→ │  Query  │
└─────────┘    │          │    └─────────┘
               │          │
               │ Max: 10  │
               │          │
               └──────────┘
                    │
            Release after use
```

---

**Database is fully normalized and optimized for e-commerce operations!**
