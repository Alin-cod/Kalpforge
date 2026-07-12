# api.md

## Public API

GET /api/collections

GET /api/collections/{slug}

GET /api/collectibles

GET /api/collectibles/{slug}

POST /api/reserve-interest

POST /api/newsletter

POST /api/contact

---

## Admin API

POST /api/admin/login

GET /api/admin/collections

POST /api/admin/collections

PUT /api/admin/collections/{id}

DELETE /api/admin/collections/{id}

GET /api/admin/collectibles

POST /api/admin/collectibles

PUT /api/admin/collectibles/{id}

DELETE /api/admin/collectibles/{id}

GET /api/admin/settings

PUT /api/admin/settings

---

# security.md

## Authentication

* Admin-only authentication
* Passwords stored using a strong hashing algorithm (never plain text)
* Session or JWT authentication for admin access
* No public user accounts in V1

---

## Data Protection

Protect:

* Admin credentials
* Reserve Interest submissions
* Newsletter subscribers
* Contact messages

Always use HTTPS in production.

Validate and sanitize all user input.

Restrict admin routes to authenticated users only.

Store secrets (database URL, secret keys) in environment variables.

---

## Deferred Until Later Versions

* Role-based permissions
* Two-factor authentication
* Audit logs
* Rate limiting
* CAPTCHA
* Full monitoring and alerting

---

# future.md

## V2

* Stories section
* Blog/CMS
* Legal pages
* Rich admin dashboard
* Search
* Multiple collections

## V3+

* User accounts
* Ecommerce checkout
* Payment gateway
* Inventory management
* Order tracking
* Wishlist
* International shipping
* Collector profiles
* Exclusive member releases
* Analytics dashboard
