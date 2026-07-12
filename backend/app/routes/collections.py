import re
from flask import Blueprint, jsonify, request
from app.models import Collection, Collectible, ReserveInterest
from app.extensions import db

collections_bp = Blueprint('collections', __name__)

# Email validation helper
EMAIL_REGEX = re.compile(r'^[\w\.-]+@[\w\.-]+\.\w+$')

@collections_bp.route('/collections', methods=['GET'])
def get_collections():
    """Retrieve all collections."""
    try:
        collections = Collection.query.all()
        data = [{
            "id": c.id,
            "name": c.name,
            "slug": c.slug,
            "description": c.description,
            "cover_image": c.cover_image,
            "status": c.status,
            "created_at": c.created_at.isoformat() if c.created_at else None,
            "updated_at": c.updated_at.isoformat() if c.updated_at else None
        } for c in collections]

        return jsonify({
            "success": True,
            "message": "Collections retrieved successfully.",
            "data": data
        }), 200
    except Exception as e:
        return jsonify({
            "success": False,
            "message": "Failed to retrieve collections.",
            "errors": {"server": str(e)}
        }), 500

@collections_bp.route('/collections/<slug>', methods=['GET'])
def get_collection(slug):
    """Retrieve a single collection by slug."""
    try:
        collection = Collection.query.filter_by(slug=slug).first()
        if not collection:
            return jsonify({
                "success": False,
                "message": f"Collection '{slug}' not found."
            }), 404

        data = {
            "id": collection.id,
            "name": collection.name,
            "slug": collection.slug,
            "description": collection.description,
            "cover_image": collection.cover_image,
            "status": collection.status,
            "created_at": collection.created_at.isoformat() if collection.created_at else None,
            "updated_at": collection.updated_at.isoformat() if collection.updated_at else None
        }

        return jsonify({
            "success": True,
            "message": "Collection retrieved successfully.",
            "data": data
        }), 200
    except Exception as e:
        return jsonify({
            "success": False,
            "message": "Failed to retrieve collection.",
            "errors": {"server": str(e)}
        }), 500

@collections_bp.route('/collectibles', methods=['GET'])
def get_collectibles():
    """Retrieve collectibles with optional filters (?featured=true, ?collection=slug)."""
    try:
        query = Collectible.query.filter_by(status='published')

        featured = request.args.get('featured')
        if featured == 'true':
            query = query.filter_by(featured=True)

        collection_slug = request.args.get('collection')
        if collection_slug:
            collection = Collection.query.filter_by(slug=collection_slug).first()
            if not collection:
                return jsonify({
                    "success": True,
                    "message": "No collectibles found for non-existent collection.",
                    "data": []
                }), 200
            query = query.filter_by(collection_id=collection.id)

        collectibles = query.all()
        data = [{
            "id": c.id,
            "collection_id": c.collection_id,
            "name": c.name,
            "slug": c.slug,
            "short_description": c.short_description,
            "full_story": c.full_story,
            "specifications": c.specifications,
            "edition_size": c.edition_size,
            "hero_image": c.hero_image,
            "gallery_images": c.gallery_images,
            "featured": c.featured,
            "status": c.status,
            "created_at": c.created_at.isoformat() if c.created_at else None,
            "updated_at": c.updated_at.isoformat() if c.updated_at else None
        } for c in collectibles]

        return jsonify({
            "success": True,
            "message": "Collectibles retrieved successfully.",
            "data": data
        }), 200
    except Exception as e:
        return jsonify({
            "success": False,
            "message": "Failed to retrieve collectibles.",
            "errors": {"server": str(e)}
        }), 500

@collections_bp.route('/collectibles/<slug>', methods=['GET'])
def get_collectible(slug):
    """Retrieve a single collectible by slug."""
    try:
        collectible = Collectible.query.filter_by(slug=slug, status='published').first()
        if not collectible:
            return jsonify({
                "success": False,
                "message": f"Collectible '{slug}' not found or is not published."
            }), 404

        data = {
            "id": collectible.id,
            "collection_id": collectible.collection_id,
            "name": collectible.name,
            "slug": collectible.slug,
            "short_description": collectible.short_description,
            "full_story": collectible.full_story,
            "specifications": collectible.specifications,
            "edition_size": collectible.edition_size,
            "hero_image": collectible.hero_image,
            "gallery_images": collectible.gallery_images,
            "featured": collectible.featured,
            "status": collectible.status,
            "created_at": collectible.created_at.isoformat() if collectible.created_at else None,
            "updated_at": collectible.updated_at.isoformat() if collectible.updated_at else None
        }

        return jsonify({
            "success": True,
            "message": "Collectible retrieved successfully.",
            "data": data
        }), 200
    except Exception as e:
        return jsonify({
            "success": False,
            "message": "Failed to retrieve collectible.",
            "errors": {"server": str(e)}
        }), 500

@collections_bp.route('/reserve-interest', methods=['POST'])
def create_reserve_interest():
    """Submit a reservation interest request."""
    try:
        body = request.get_json() or {}
        
        # Extract inputs
        collectible_id = body.get('collectible_id')
        full_name = body.get('full_name', '').strip()
        email = body.get('email', '').strip()
        phone = body.get('phone', '').strip()
        country = body.get('country', '').strip()
        message = body.get('message', '').strip()

        # Validation
        errors = {}
        if not collectible_id:
            errors['collectible_id'] = "Collectible ID is required."
        else:
            collectible = Collectible.query.get(collectible_id)
            if not collectible:
                errors['collectible_id'] = "Invalid collectible ID."

        if not full_name:
            errors['full_name'] = "Name is required."
        elif len(full_name) < 2 or len(full_name) > 100:
            errors['full_name'] = "Name must be between 2 and 100 characters."

        if not email:
            errors['email'] = "Email is required."
        elif not EMAIL_REGEX.match(email):
            errors['email'] = "Invalid email format."
        elif len(email) > 100:
            errors['email'] = "Email cannot exceed 100 characters."

        if phone and len(phone) > 30:
            errors['phone'] = "Phone number cannot exceed 30 characters."
        if country and len(country) > 100:
            errors['country'] = "Country cannot exceed 100 characters."
        if message and len(message) > 1000:
            errors['message'] = "Message cannot exceed 1000 characters."

        if errors:
            return jsonify({
                "success": False,
                "message": "Validation failed.",
                "errors": errors
            }), 400

        # Save to database
        interest = ReserveInterest(
            collectible_id=collectible_id,
            full_name=full_name,
            email=email,
            phone=phone or None,
            country=country or None,
            message=message or None
        )
        db.session.add(interest)
        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Your reservation interest has been saved. The studio will reach out shortly.",
            "data": {
                "id": interest.id,
                "collectible_id": interest.collectible_id,
                "full_name": interest.full_name,
                "email": interest.email
            }
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": "Failed to save reservation request.",
            "errors": {"server": str(e)}
        }), 500
