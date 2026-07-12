import os

class Config:
    SECRET_KEY = os.getenv('SECRET_KEY', 'default-key-for-dev-only')
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL', 'sqlite:///kalpforge.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
