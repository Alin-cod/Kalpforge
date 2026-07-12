import re
from flask import Blueprint, jsonify, request
from app.models import NewsletterSubscriber, ContactMessage
from app.extensions import db

community_bp = Blueprint('community', __name__)

EMAIL_REGEX = re.compile(r'^[\w\.-]+@[\w\.-]+\.\w+$')

@community_bp.route('/newsletter', methods=['POST'])
def subscribe_newsletter():
    """Subscribe to the newsletter."""
    try:
        body = request.get_json() or {}
        email = body.get('email', '').strip()

        # Validation
        if not email:
            return jsonify({
                "success": False,
                "message": "Validation failed.",
                "errors": {"email": "Email is required."}
            }), 400

        if not EMAIL_REGEX.match(email):
            return jsonify({
                "success": False,
                "message": "Validation failed.",
                "errors": {"email": "Invalid email format."}
            }), 400

        if len(email) > 100:
            return jsonify({
                "success": False,
                "message": "Validation failed.",
                "errors": {"email": "Email cannot exceed 100 characters."}
            }), 400

        # Prevent duplicates
        existing = NewsletterSubscriber.query.filter_by(email=email).first()
        if existing:
            return jsonify({
                "success": True,  # Return True but friendly warning or message
                "message": "You are already subscribed to the list.",
                "data": {"email": email}
            }), 200

        # Save subscriber
        subscriber = NewsletterSubscriber(email=email)
        db.session.add(subscriber)
        db.session.commit()

        return jsonify({
            "success": True,
            "message": "You have successfully subscribed to the newsletter.",
            "data": {"id": subscriber.id, "email": subscriber.email}
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": "Failed to subscribe.",
            "errors": {"server": str(e)}
        }), 500

@community_bp.route('/contact', methods=['POST'])
def create_contact():
    """Submit a contact message."""
    try:
        body = request.get_json() or {}
        name = body.get('name', '').strip()
        email = body.get('email', '').strip()
        subject = body.get('subject', '').strip()
        message = body.get('message', '').strip()

        # Validation
        errors = {}
        if not name:
            errors['name'] = "Name is required."
        elif len(name) < 2 or len(name) > 100:
            errors['name'] = "Name must be between 2 and 100 characters."

        if not email:
            errors['email'] = "Email is required."
        elif not EMAIL_REGEX.match(email):
            errors['email'] = "Invalid email format."
        elif len(email) > 100:
            errors['email'] = "Email cannot exceed 100 characters."

        if not message:
            errors['message'] = "Message is required."
        elif len(message) < 10 or len(message) > 1000:
            errors['message'] = "Message must be between 10 and 1000 characters."

        if subject and len(subject) > 150:
            errors['subject'] = "Subject cannot exceed 150 characters."

        if errors:
            return jsonify({
                "success": False,
                "message": "Validation failed.",
                "errors": errors
            }), 400

        # Save message
        contact_msg = ContactMessage(
            name=name,
            email=email,
            subject=subject or None,
            message=message
        )
        db.session.add(contact_msg)
        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Message sent successfully. The studio will get back to you shortly.",
            "data": {
                "id": contact_msg.id,
                "name": contact_msg.name,
                "email": contact_msg.email
            }
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": "Failed to send message.",
            "errors": {"server": str(e)}
        }), 500
