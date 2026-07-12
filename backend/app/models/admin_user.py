from datetime import datetime
from app.extensions import db
from sqlalchemy.sql import func

class AdminUser(db.Model):
    __tablename__ = 'admin_users'

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), nullable=False, unique=True, index=True)
    email = db.Column(db.String(100), nullable=False, unique=True, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), server_default=func.now(), default=func.now())

    def __repr__(self):
        return f"<AdminUser id={self.id} username='{self.username}'>"
