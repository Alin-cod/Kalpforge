from datetime import datetime
from app.extensions import db
from sqlalchemy.sql import func

class NewsletterSubscriber(db.Model):
    __tablename__ = 'newsletter_subscribers'

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(100), nullable=False, unique=True, index=True)
    subscribed_at = db.Column(db.DateTime(timezone=True), server_default=func.now(), default=func.now())

    def __repr__(self):
        return f"<NewsletterSubscriber id={self.id} email='{self.email}'>"
