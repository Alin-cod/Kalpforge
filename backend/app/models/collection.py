from datetime import datetime
from app.extensions import db
from sqlalchemy.sql import func

class Collection(db.Model):
    __tablename__ = 'collections'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    slug = db.Column(db.String(100), nullable=False, unique=True, index=True)
    description = db.Column(db.Text, nullable=True)
    cover_image = db.Column(db.String(255), nullable=True)
    status = db.Column(db.String(20), nullable=False, default='draft')  # draft, published
    created_at = db.Column(db.DateTime(timezone=True), server_default=func.now(), default=func.now())
    updated_at = db.Column(db.DateTime(timezone=True), server_default=func.now(), default=func.now(), onupdate=func.now())

    # Relationship: One Collection has many Collectibles
    collectibles = db.relationship('Collectible', back_populates='collection', cascade='all, delete-orphan')

    def __repr__(self):
        return f"<Collection id={self.id} name='{self.name}' slug='{self.slug}'>"
