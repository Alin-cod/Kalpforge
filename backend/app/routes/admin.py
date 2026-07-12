from functools import wraps
from flask import Blueprint, jsonify, request, current_app
from werkzeug.security import check_password_hash
from itsdangerous import URLSafeTimedSerializer
from app.models import Collection, Collectible, AdminUser, SystemSetting
from app.extensions import db

admin_bp = Blueprint('admin', __name__)

# Token authentication helpers
def generate_token(username):
    serializer = URLSafeTimedSerializer(current_app.config['SECRET_KEY'])
    return serializer.dumps(username, salt='admin-auth')

def verify_token(token, max_age=86400):  # 24 hour expiry
    serializer = URLSafeTimedSerializer(current_app.config['SECRET_KEY'])
    try:
        username = serializer.loads(token, salt='admin-auth', max_age=max_age)
        return username
    except Exception:
        return None

def admin_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({
                "success": False,
                "message": "Access denied. Authentication token missing or invalid."
            }), 401
        
        token = auth_header.split(' ')[1]
        username = verify_token(token)
        if not username:
            return jsonify({
                "success": False,
                "message": "Access denied. Invalid or expired token."
            }), 401
            
        admin = AdminUser.query.filter_by(username=username).first()
        if not admin:
            return jsonify({
                "success": False,
                "message": "Access denied. Admin user not found."
            }), 401
            
        return f(*args, **kwargs)
    return decorated

# --- AUTH ---

@admin_bp.route('/login', methods=['POST'])
def login():
    """Authenticate admin and return token."""
    try:
        body = request.get_json() or {}
        username = body.get('username', '').strip()
        password = body.get('password', '')

        if not username or not password:
            return jsonify({
                "success": False,
                "message": "Username and password are required."
            }), 400

        admin = AdminUser.query.filter_by(username=username).first()
        if not admin or not check_password_hash(admin.password_hash, password):
            return jsonify({
                "success": False,
                "message": "Invalid username or password."
            }), 401

        token = generate_token(admin.username)
        return jsonify({
            "success": True,
            "message": "Login successful.",
            "data": {
                "token": token,
                "user": {
                    "id": admin.id,
                    "username": admin.username,
                    "email": admin.email
                }
            }
        }), 200
    except Exception as e:
        return jsonify({
            "success": False,
            "message": "Login failed.",
            "errors": {"server": str(e)}
        }), 500

# --- COLLECTIONS CRUD ---

@admin_bp.route('/collections', methods=['GET'])
@admin_required
def get_collections():
    """Retrieve all collections (admin view)."""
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
            "data": data
        }), 200
    except Exception as e:
        return jsonify({
            "success": False,
            "message": "Failed to retrieve collections.",
            "errors": {"server": str(e)}
        }), 500

@admin_bp.route('/collections', methods=['POST'])
@admin_required
def create_collection():
    """Create a new collection."""
    try:
        body = request.get_json() or {}
        name = body.get('name', '').strip()
        slug = body.get('slug', '').strip()
        description = body.get('description', '').strip()
        cover_image = body.get('cover_image', '').strip()
        status = body.get('status', 'draft').strip()

        # Validation
        errors = {}
        if not name:
            errors['name'] = "Name is required."
        if not slug:
            errors['slug'] = "Slug is required."
        else:
            existing = Collection.query.filter_by(slug=slug).first()
            if existing:
                errors['slug'] = "Slug must be unique."
        if status not in ['draft', 'published', 'coming_soon']:
            errors['status'] = "Invalid status value."

        if errors:
            return jsonify({
                "success": False,
                "message": "Validation failed.",
                "errors": errors
            }), 400

        collection = Collection(
            name=name,
            slug=slug,
            description=description or None,
            cover_image=cover_image or None,
            status=status
        )
        db.session.add(collection)
        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Collection created successfully.",
            "data": {
                "id": collection.id,
                "name": collection.name,
                "slug": collection.slug
            }
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": "Failed to create collection.",
            "errors": {"server": str(e)}
        }), 500

@admin_bp.route('/collections/<int:id>', methods=['PUT'])
@admin_required
def update_collection(id):
    """Update an existing collection."""
    try:
        collection = Collection.query.get(id)
        if not collection:
            return jsonify({
                "success": False,
                "message": "Collection not found."
            }), 404

        body = request.get_json() or {}
        name = body.get('name')
        slug = body.get('slug')
        description = body.get('description')
        cover_image = body.get('cover_image')
        status = body.get('status')

        # Validation & Update
        errors = {}
        if name is not None:
            name_str = name.strip()
            if not name_str:
                errors['name'] = "Name cannot be empty."
            else:
                collection.name = name_str

        if slug is not None:
            slug_str = slug.strip()
            if not slug_str:
                errors['slug'] = "Slug cannot be empty."
            elif slug_str != collection.slug:
                existing = Collection.query.filter_by(slug=slug_str).first()
                if existing:
                    errors['slug'] = "Slug must be unique."
                else:
                    collection.slug = slug_str

        if status is not None:
            status_str = status.strip()
            if status_str not in ['draft', 'published', 'coming_soon']:
                errors['status'] = "Invalid status value."
            else:
                collection.status = status_str

        if errors:
            return jsonify({
                "success": False,
                "message": "Validation failed.",
                "errors": errors
            }), 400

        if description is not None:
            collection.description = description.strip() or None
        if cover_image is not None:
            collection.cover_image = cover_image.strip() or None

        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Collection updated successfully.",
            "data": {
                "id": collection.id,
                "name": collection.name,
                "slug": collection.slug
            }
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": "Failed to update collection.",
            "errors": {"server": str(e)}
        }), 500

@admin_bp.route('/collections/<int:id>', methods=['DELETE'])
@admin_required
def delete_collection(id):
    """Delete a collection."""
    try:
        collection = Collection.query.get(id)
        if not collection:
            return jsonify({
                "success": False,
                "message": "Collection not found."
            }), 404

        db.session.delete(collection)
        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Collection deleted successfully."
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": "Failed to delete collection.",
            "errors": {"server": str(e)}
        }), 500

# --- COLLECTIBLES CRUD ---

@admin_bp.route('/collectibles', methods=['GET'])
@admin_required
def get_collectibles_admin():
    """Retrieve all collectibles (admin view)."""
    try:
        collectibles = Collectible.query.all()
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
            "data": data
        }), 200
    except Exception as e:
        return jsonify({
            "success": False,
            "message": "Failed to retrieve collectibles.",
            "errors": {"server": str(e)}
        }), 500

@admin_bp.route('/collectibles', methods=['POST'])
@admin_required
def create_collectible():
    """Create a new collectible."""
    try:
        body = request.get_json() or {}
        collection_id = body.get('collection_id')
        name = body.get('name', '').strip()
        slug = body.get('slug', '').strip()
        short_description = body.get('short_description', '').strip()
        full_story = body.get('full_story', '').strip()
        specifications = body.get('specifications', {})
        edition_size = body.get('edition_size')
        hero_image = body.get('hero_image', '').strip()
        gallery_images = body.get('gallery_images', [])
        featured = body.get('featured', False)
        status = body.get('status', 'draft').strip()

        # Validation
        errors = {}
        if not collection_id:
            errors['collection_id'] = "Collection ID is required."
        else:
            collection = Collection.query.get(collection_id)
            if not collection:
                errors['collection_id'] = "Invalid collection ID."

        if not name:
            errors['name'] = "Name is required."
        if not slug:
            errors['slug'] = "Slug is required."
        else:
            existing = Collectible.query.filter_by(slug=slug).first()
            if existing:
                errors['slug'] = "Slug must be unique."

        if status not in ['draft', 'published']:
            errors['status'] = "Invalid status value."

        if errors:
            return jsonify({
                "success": False,
                "message": "Validation failed.",
                "errors": errors
            }), 400

        collectible = Collectible(
            collection_id=collection_id,
            name=name,
            slug=slug,
            short_description=short_description or None,
            full_story=full_story or None,
            specifications=specifications or {},
            edition_size=edition_size,
            hero_image=hero_image or None,
            gallery_images=gallery_images or [],
            featured=bool(featured),
            status=status
        )
        db.session.add(collectible)
        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Collectible created successfully.",
            "data": {
                "id": collectible.id,
                "name": collectible.name,
                "slug": collectible.slug
            }
        }), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": "Failed to create collectible.",
            "errors": {"server": str(e)}
        }), 500

@admin_bp.route('/collectibles/<int:id>', methods=['PUT'])
@admin_required
def update_collectible(id):
    """Update an existing collectible."""
    try:
        collectible = Collectible.query.get(id)
        if not collectible:
            return jsonify({
                "success": False,
                "message": "Collectible not found."
            }), 404

        body = request.get_json() or {}
        collection_id = body.get('collection_id')
        name = body.get('name')
        slug = body.get('slug')
        short_description = body.get('short_description')
        full_story = body.get('full_story')
        specifications = body.get('specifications')
        edition_size = body.get('edition_size')
        hero_image = body.get('hero_image')
        gallery_images = body.get('gallery_images')
        featured = body.get('featured')
        status = body.get('status')

        # Validation & Update
        errors = {}
        if collection_id is not None:
            collection = Collection.query.get(collection_id)
            if not collection:
                errors['collection_id'] = "Invalid collection ID."
            else:
                collectible.collection_id = collection_id

        if name is not None:
            name_str = name.strip()
            if not name_str:
                errors['name'] = "Name cannot be empty."
            else:
                collectible.name = name_str

        if slug is not None:
            slug_str = slug.strip()
            if not slug_str:
                errors['slug'] = "Slug cannot be empty."
            elif slug_str != collectible.slug:
                existing = Collectible.query.filter_by(slug=slug_str).first()
                if existing:
                    errors['slug'] = "Slug must be unique."
                else:
                    collectible.slug = slug_str

        if status is not None:
            status_str = status.strip()
            if status_str not in ['draft', 'published']:
                errors['status'] = "Invalid status value."
            else:
                collectible.status = status_str

        if errors:
            return jsonify({
                "success": False,
                "message": "Validation failed.",
                "errors": errors
            }), 400

        if short_description is not None:
            collectible.short_description = short_description.strip() or None
        if full_story is not None:
            collectible.full_story = full_story.strip() or None
        if specifications is not None:
            collectible.specifications = specifications
        if edition_size is not None:
            collectible.edition_size = edition_size
        if hero_image is not None:
            collectible.hero_image = hero_image.strip() or None
        if gallery_images is not None:
            collectible.gallery_images = gallery_images
        if featured is not None:
            collectible.featured = bool(featured)

        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Collectible updated successfully.",
            "data": {
                "id": collectible.id,
                "name": collectible.name,
                "slug": collectible.slug
            }
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": "Failed to update collectible.",
            "errors": {"server": str(e)}
        }), 500

@admin_bp.route('/collectibles/<int:id>', methods=['DELETE'])
@admin_required
def delete_collectible(id):
    """Delete a collectible."""
    try:
        collectible = Collectible.query.get(id)
        if not collectible:
            return jsonify({
                "success": False,
                "message": "Collectible not found."
            }), 404

        db.session.delete(collectible)
        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Collectible deleted successfully."
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": "Failed to delete collectible.",
            "errors": {"server": str(e)}
        }), 500

# --- SETTINGS ---

@admin_bp.route('/settings', methods=['GET'])
@admin_required
def get_settings():
    """Retrieve studio settings."""
    try:
        settings = SystemSetting.query.first()
        if not settings:
            # Fallback default if deleted somehow
            settings = SystemSetting()
            db.session.add(settings)
            db.session.commit()

        return jsonify({
            "success": True,
            "data": settings.to_dict()
        }), 200
    except Exception as e:
        return jsonify({
            "success": False,
            "message": "Failed to retrieve settings.",
            "errors": {"server": str(e)}
        }), 500

@admin_bp.route('/settings', methods=['PUT'])
@admin_required
def update_settings():
    """Update studio settings."""
    try:
        settings = SystemSetting.query.first()
        if not settings:
            settings = SystemSetting()
            db.session.add(settings)

        body = request.get_json() or {}
        studio_name = body.get('studio_name')
        contact_email = body.get('contact_email')
        instagram_url = body.get('instagram_url')
        youtube_url = body.get('youtube_url')
        behance_url = body.get('behance_url')

        errors = {}
        if studio_name is not None:
            studio_name_str = studio_name.strip()
            if not studio_name_str:
                errors['studio_name'] = "Studio name cannot be empty."
            else:
                settings.studio_name = studio_name_str

        if contact_email is not None:
            contact_email_str = contact_email.strip()
            if not contact_email_str:
                errors['contact_email'] = "Contact email cannot be empty."
            else:
                settings.contact_email = contact_email_str

        if errors:
            return jsonify({
                "success": False,
                "message": "Validation failed.",
                "errors": errors
            }), 400

        if instagram_url is not None:
            settings.instagram_url = instagram_url.strip() or None
        if youtube_url is not None:
            settings.youtube_url = youtube_url.strip() or None
        if behance_url is not None:
            settings.behance_url = behance_url.strip() or None

        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Settings updated successfully.",
            "data": settings.to_dict()
        }), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({
            "success": False,
            "message": "Failed to update settings.",
            "errors": {"server": str(e)}
        }), 500
