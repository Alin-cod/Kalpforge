# security.md

# KalpForge V1 – Security Guidelines

## Objective

Protect collector information and admin access while keeping the implementation simple enough for a validation-stage product.

---

# Authentication

Only administrators can log into the website.

There are no public user accounts in V1.

Requirements:

* Store passwords as secure hashes (never plain text).
* Use secure session-based or JWT authentication for the admin panel.
* Restrict all `/admin` routes to authenticated users.

---

# Data Protection

The following data should be protected:

* Admin credentials
* Reserve Interest submissions
* Newsletter email addresses
* Contact form messages

Sensitive data should never be exposed through public APIs.

---

# Input Validation

Validate all user input on the backend.

Examples:

* Required fields cannot be empty.
* Email addresses must be valid.
* Limit the maximum length of text fields.
* Reject unexpected or malformed input.

---

# Environment Variables

Never store secrets in the source code.

Use environment variables for:

* Flask Secret Key
* Database URL
* Admin credentials (or initial setup values)

---

# Database Security

* Use parameterized queries through SQLAlchemy.
* Enable foreign key constraints.
* Use unique constraints where appropriate (e.g., newsletter email, slugs).

---

# Production Security

Before deployment:

* Enable HTTPS.
* Disable Flask debug mode.
* Use strong, unique passwords.
* Keep dependencies updated.

---

# Basic Abuse Prevention

For V1, implement lightweight protections:

* Limit the frequency of contact, newsletter, and Reserve Interest submissions.
* Display generic error messages instead of exposing internal details.
* Log unexpected server errors for troubleshooting.

---

# Out of Scope for V1

The following are intentionally deferred to keep the project simple:

* Two-factor authentication
* Role-based access control
* CAPTCHA
* Audit logs
* Advanced monitoring
* Single Sign-On (SSO)
* OAuth login

These features can be introduced if KalpForge evolves into a larger platform.
