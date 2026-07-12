from datetime import datetime
from app.extensions import db
from sqlalchemy.sql import func

class ReserveInterest(db.Model):
    __tablename__ = 'reserve_interests'

    id = db.Column(db.Integer, primary_key=True)
    collectible_id = db.Column(db.Integer, db.ForeignKey('collectibles.id'), nullable=False)
    full_name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(30), nullable=True)
    country = db.Column(db.String(100), nullable=True)
    message = db.Column(db.Text, nullable=True)
    created_at = db.Column(db.DateTime(timezone=True), server_default=func.now(), default=func.now())

    # Relationship
    collectible = db.relationship('Collectible', back_populates='reserve_interests')

    def __repr__(self):
        return f"<ReserveInterest id={self.id} email='{self.email}' collectible_id={self.collectible_id}>"
