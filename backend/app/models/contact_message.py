from datetime import datetime
from app.extensions import db
from sqlalchemy.sql import func

class ContactMessage(db.Model):
    __tablename__ = 'contact_messages'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    subject = db.Column(db.String(150), nullable=True)
    message = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), server_default=func.now(), default=func.now())

    def __repr__(self):
        return f"<ContactMessage id={self.id} name='{self.name}' email='{self.email}'>"
