# db_er.md

## Technology

Development:

* SQLite

Production:

* PostgreSQL

---

## Entity: Collection

Fields

* id (PK)
* name
* slug
* description
* cover_image
* status
* created_at
* updated_at

Relationship

One Collection → Many Collectibles

---

## Entity: Collectible

Fields

* id (PK)
* collection_id (FK)
* name
* slug
* short_description
* full_story
* specifications
* edition_size
* hero_image
* gallery_images
* status
* featured
* created_at
* updated_at

Relationship

Many Collectibles → One Collection

---

## Entity: ReserveInterest

Fields

* id (PK)
* collectible_id (FK)
* full_name
* email
* phone
* country
* message
* created_at

Relationship

One Collectible → Many Reserve Interest Requests

---

## Entity: NewsletterSubscriber

Fields

* id (PK)
* email
* subscribed_at

---

## Entity: ContactMessage

Fields

* id (PK)
* name
* email
* subject
* message
* created_at

---

## Entity: AdminUser

Fields

* id (PK)
* username
* email
* password_hash
* created_at

---

## Relationships

Collection
└── Collectible
├── ReserveInterest
└── Gallery Images (stored as JSON or separate table later)

---

## Recommended Indexes

Collection

* slug (Unique)

Collectible

* slug (Unique)
* collection_id
* featured

ReserveInterest

* collectible_id
* email

NewsletterSubscriber

* email (Unique)

AdminUser

* username (Unique)
* email (Unique)

ContactMessage

* created_at
