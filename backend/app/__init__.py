from flask import Flask
from flask_cors import CORS
from app.config import Config
from app.extensions import db

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize extensions
    import os
    flask_env = os.getenv('FLASK_ENV', 'development')
    if flask_env == 'development':
        CORS(app, resources={r"/api/*": {"origins": "*"}})
    else:
        frontend_url = os.getenv('FRONTEND_URL', 'http://localhost:3000')
        CORS(app, resources={r"/api/*": {"origins": [frontend_url]}})
    db.init_app(app)

    # Import models to register them with SQLAlchemy
    import app.models as app_models

    # Register Blueprints
    from app.routes import collections_bp, community_bp, admin_bp
    app.register_blueprint(collections_bp, url_prefix='/api')
    app.register_blueprint(community_bp, url_prefix='/api')
    app.register_blueprint(admin_bp, url_prefix='/api/admin')

    return app
