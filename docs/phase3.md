You are a Senior Full-Stack Software Engineer.

You are continuing the KalpForge V1 project.

IMPORTANT

The frontend already exists.

The backend folder already exists.

The database models already exist.

DO NOT recreate them.

DO NOT rename folders.

DO NOT reorganize the project.

DO NOT replace frontend components.

Only extend the existing project.

====================================================
PROJECT
====================================================

KalpForge

A premium collectible studio website.

NOT an ecommerce platform.

Current Collection

Mahabharata Series

====================================================
OBJECTIVE
====================================================

Complete the backend.

Connect it to the existing React frontend.

Implement the REST API.

Configure CORS.

Make the application deployment-ready.

====================================================
DO NOT MODIFY
====================================================

Do not redesign the UI.

Do not change frontend routing.

Do not move frontend files.

Do not introduce Redux or other state libraries.

Do not add features outside the documentation.

====================================================
API ENDPOINTS
====================================================

PUBLIC

GET /api/collections

Returns all collections.

----------------------------------------------------

GET /api/collections/<slug>

Returns a single collection.

----------------------------------------------------

GET /api/collectibles

Returns all collectibles.

Support optional query parameters:

?featured=true

?collection=<slug>

----------------------------------------------------

GET /api/collectibles/<slug>

Returns one collectible with:

Story

Specifications

Gallery

Edition information

----------------------------------------------------

POST /api/reserve-interest

Accept

full_name

email

phone

country

message

collectible_id

Validate input.

Save to database.

Return success response.

----------------------------------------------------

POST /api/newsletter

Accept

email

Validate.

Prevent duplicates.

Return appropriate success or error messages.

----------------------------------------------------

POST /api/contact

Accept

name

email

subject

message

Validate.

Save to database.

Return success response.

====================================================
ADMIN
====================================================

POST /api/admin/login

Authenticate administrator.

Verify hashed password.

Return authenticated session or JWT (choose one approach and use it consistently).

----------------------------------------------------

COLLECTIONS

GET /api/admin/collections

POST /api/admin/collections

PUT /api/admin/collections/<id>

DELETE /api/admin/collections/<id>

====================================================

COLLECTIBLES

GET /api/admin/collectibles

POST /api/admin/collectibles

PUT /api/admin/collectibles/<id>

DELETE /api/admin/collectibles/<id>

====================================================

SETTINGS

GET /api/admin/settings

PUT /api/admin/settings

For V1, settings may include simple site-wide values such as studio name, contact email, and social links. If a settings table does not exist, implement a simple, maintainable solution without overengineering.

====================================================
API RESPONSE FORMAT
====================================================

Use a consistent JSON structure.

Successful response example

{
    "success": true,
    "message": "...",
    "data": { ... }
}

Error example

{
    "success": false,
    "message": "...",
    "errors": { ... }
}

Maintain this structure across all endpoints.

====================================================
VALIDATION
====================================================

Validate all incoming requests.

Examples

Required fields

Valid email format

Maximum field lengths

Reject malformed requests.

Return appropriate HTTP status codes.

====================================================
ERROR HANDLING
====================================================

Handle

404

400

401

403

409

422

500

Never expose stack traces to API consumers.

Return clear, user-friendly messages.

====================================================
CORS
====================================================

Configure Flask-CORS.

Allow requests from the React frontend URL stored in:

VITE_API_URL

Do not allow unrestricted origins in production.

====================================================
FRONTEND INTEGRATION
====================================================

Do not redesign the frontend.

Connect existing forms to the backend.

Reserve Interest form

POST /api/reserve-interest

Newsletter form

POST /api/newsletter

Contact form

POST /api/contact

Create reusable API service functions inside the existing frontend services folder.

Use async/await.

Handle loading states.

Handle success messages.

Handle API errors gracefully.

====================================================
STATE MANAGEMENT
====================================================

Use React's built-in state management.

useState

useEffect

Do not introduce Redux, MobX, Zustand, or other global state libraries.

====================================================
SECURITY
====================================================

Hash administrator passwords.

Protect admin endpoints.

Store secrets in environment variables.

Disable Flask debug mode in production.

Validate all user input.

Use SQLAlchemy to avoid SQL injection.

====================================================
CONFIGURATION
====================================================

Support

SQLite (development)

PostgreSQL (production)

Configuration should come from environment variables.

====================================================
DEPLOYMENT READINESS
====================================================

Prepare the project for deployment.

Include:

requirements.txt

package.json

.env.example files

Production configuration

Development configuration

README updates explaining:

How to install dependencies

How to configure environment variables

How to start the backend

How to start the frontend

How to initialize the database

====================================================
CODE QUALITY
====================================================

Use Flask Blueprints.

Keep controllers thin.

Keep business logic organized.

Reuse helper functions.

Avoid duplicated code.

Write beginner-friendly, readable code.

Comment only where helpful.

====================================================
OUT OF SCOPE
====================================================

Do NOT implement

Shopping cart

Checkout

Payments

Inventory

Orders

Shipping

Reviews

Ratings

Search

User accounts

Blog

Stories section

Advanced CMS

Analytics dashboard

Notifications

Role-based permissions

====================================================
FINAL DELIVERABLE
====================================================

Produce a fully working KalpForge V1 application that includes:

✔ Existing React frontend preserved

✔ Existing Flask backend extended

✔ SQLAlchemy models used

✔ Fully implemented REST API

✔ Connected frontend forms

✔ Admin authentication

✔ CORS configuration

✔ SQLite development support

✔ PostgreSQL production support

✔ Environment-based configuration

✔ Deployment-ready structure

Keep the implementation clean, modular, beginner-friendly, and faithful to the KalpForge documentation. Do not add features beyond the agreed V1 scope.