You are a Senior Python Backend Engineer.

Continue building the KalpForge project.

IMPORTANT

The frontend already exists.

DO NOT modify the frontend.

DO NOT change the folder structure.

DO NOT implement API routes yet.

This phase ONLY builds the database layer.

==================================================
PROJECT
==================================================

KalpForge

Premium collectible studio

Validation-stage website

Backend

Flask

SQLAlchemy

SQLite (development)

PostgreSQL (production)

==================================================
OBJECTIVE
==================================================

Implement all SQLAlchemy database models.

Configure relationships.

Initialize the database.

Do NOT create API endpoints.

Do NOT implement authentication.

Do NOT build frontend features.

==================================================
DATABASE CONFIGURATION
==================================================

Configure SQLAlchemy.

Read DATABASE_URL from environment variables.

If DATABASE_URL is missing, default to SQLite.

Use Flask application factory.

Initialize SQLAlchemy inside extensions.py.

==================================================
MODELS
==================================================

Create one model per file inside:

app/models/

==================================================
1. Collection
==================================================

Fields

id

name

slug

description

cover_image

status

created_at

updated_at

Relationship

One Collection has many Collectibles.

==================================================
2. Collectible
==================================================

Fields

id

collection_id

name

slug

short_description

full_story

specifications

edition_size

hero_image

gallery_images

featured

status

created_at

updated_at

Relationship

Belongs to one Collection.

Has many ReserveInterest records.

gallery_images may be stored as JSON/Text for V1.

==================================================
3. ReserveInterest
==================================================

Fields

id

collectible_id

full_name

email

phone

country

message

created_at

==================================================
4. NewsletterSubscriber
==================================================

Fields

id

email

subscribed_at

Email must be unique.

==================================================
5. ContactMessage
==================================================

Fields

id

name

email

subject

message

created_at

==================================================
6. AdminUser
==================================================

Fields

id

username

email

password_hash

created_at

Username must be unique.

Email must be unique.

==================================================
MODEL REQUIREMENTS
==================================================

Every model should:

Have __tablename__

Have readable __repr__()

Use SQLAlchemy relationships

Use nullable correctly

Use unique constraints where needed

Automatically populate timestamps

==================================================
RELATIONSHIPS
==================================================

Collection

↓

Collectible

↓

ReserveInterest

NewsletterSubscriber is independent.

ContactMessage is independent.

AdminUser is independent.

==================================================
DATABASE INITIALIZATION
==================================================

Create initialization code so the database tables can be created easily.

Do NOT use Alembic.

Do NOT generate migrations.

Keep setup beginner friendly.

==================================================
VALIDATION
==================================================

Apply reasonable constraints.

Examples

Required names

Required emails

Unique slugs

Unique newsletter email

Unique admin username

==================================================
PROJECT STRUCTURE
==================================================

Use

app/models/

Each model in its own file.

Create __init__.py to export all models.

==================================================
OUTPUT
==================================================

Generate

All SQLAlchemy model files

Model exports

Database initialization

Configuration updates required

Example command for creating the database

Example command for running the backend

No API routes.

No authentication.

No frontend changes.

No business logic.

Only the database layer.