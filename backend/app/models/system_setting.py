from app.extensions import db

class SystemSetting(db.Model):
    __tablename__ = 'system_settings'

    id = db.Column(db.Integer, primary_key=True)
    studio_name = db.Column(db.String(100), nullable=False, default='KalpForge')
    contact_email = db.Column(db.String(100), nullable=False, default='studio@kalpforge.com')
    instagram_url = db.Column(db.String(255), nullable=True)
    youtube_url = db.Column(db.String(255), nullable=True)
    behance_url = db.Column(db.String(255), nullable=True)

    def to_dict(self):
        return {
            "studio_name": self.studio_name,
            "contact_email": self.contact_email,
            "instagram_url": self.instagram_url,
            "youtube_url": self.youtube_url,
            "behance_url": self.behance_url
        }

    def __repr__(self):
        return f"<SystemSetting id={self.id} studio_name='{self.studio_name}'>"
