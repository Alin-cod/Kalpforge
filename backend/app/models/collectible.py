from datetime import datetime
from app.extensions import db
from sqlalchemy.sql import func

class Collectible(db.Model):
    __tablename__ = 'collectibles'

    id = db.Column(db.Integer, primary_key=True)
    collection_id = db.Column(db.Integer, db.ForeignKey('collections.id'), nullable=False)
    name = db.Column(db.String(100), nullable=False)
    slug = db.Column(db.String(100), nullable=False, unique=True, index=True)
    short_description = db.Column(db.String(255), nullable=True)
    full_story = db.Column(db.Text, nullable=True)
    specifications = db.Column(db.JSON, nullable=True)  # Store key-value pairs of specifications
    edition_size = db.Column(db.Integer, nullable=True)
    hero_image = db.Column(db.String(255), nullable=True)
    gallery_images = db.Column(db.JSON, nullable=True)  # Store list of image URLs
    featured = db.Column(db.Boolean, nullable=False, default=False)
    status = db.Column(db.String(20), nullable=False, default='draft')  # draft, active, retired
    created_at = db.Column(db.DateTime(timezone=True), server_default=func.now(), default=func.now())
    updated_at = db.Column(db.DateTime(timezone=True), server_default=func.now(), default=func.now(), onupdate=func.now())

    # Relationships
    collection = db.relationship('Collection', back_populates='collectibles')
    reserve_interests = db.relationship('ReserveInterest', back_populates='collectible', cascade='all, delete-orphan')

    def __repr__(self):
        return f"<Collectible id={self.id} name='{self.name}' slug='{self.slug}'>"
