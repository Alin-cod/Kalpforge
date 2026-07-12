from app import create_app
from app.extensions import db
from app.models import Collection, Collectible, AdminUser, SystemSetting
from werkzeug.security import generate_password_hash

app = create_app()

def seed_database():
    # 1. Create Default Admin User
    admin = AdminUser.query.filter_by(username='admin').first()
    if not admin:
        admin = AdminUser(
            username='admin',
            email='admin@kalpforge.com',
            password_hash=generate_password_hash('adminpassword')
        )
        db.session.add(admin)
        print("Seeded default admin user: admin / adminpassword")

    # 2. Create Default System Settings
    settings = SystemSetting.query.first()
    if not settings:
        settings = SystemSetting(
            studio_name='KalpForge',
            contact_email='studio@kalpforge.com',
            instagram_url='https://instagram.com/kalpforge',
            youtube_url='https://youtube.com/kalpforge',
            behance_url='https://behance.net/kalpforge'
        )
        db.session.add(settings)
        print("Seeded default system settings")

    # 3. Create Collections
    mahabharata = Collection.query.filter_by(slug='mahabharata-series').first()
    if not mahabharata:
        mahabharata = Collection(
            name='Mahabharata Series',
            slug='mahabharata-series',
            description='The inaugural collection from KalpForge — a meditation in bronze, resin, and reverence on the epic that shaped a civilization.',
            cover_image='/src/assets/hero-studio.jpg',
            status='published'
        )
        db.session.add(mahabharata)
        db.session.flush()  # Generate ID for collectibles
        print("Seeded collection: Mahabharata Series")

    ramayana = Collection.query.filter_by(slug='ramayana-series').first()
    if not ramayana:
        ramayana = Collection(
            name='Ramayana Series',
            slug='ramayana-series',
            description='Coming soon — the exile, the arrow, and the return.',
            cover_image='/src/assets/hero-studio.jpg',
            status='coming_soon'
        )
        db.session.add(ramayana)
        print("Seeded collection: Ramayana Series")

    cinema = Collection.query.filter_by(slug='cinema-golden-age').first()
    if not cinema:
        cinema = Collection(
            name='Cinema of the Golden Age',
            slug='cinema-golden-age',
            description="Coming soon — a tribute to Indian cinema's silver decades.",
            cover_image='/src/assets/hero-studio.jpg',
            status='coming_soon'
        )
        db.session.add(cinema)
        print("Seeded collection: Cinema of the Golden Age")

    # 4. Create Collectibles inside Mahabharata
    if mahabharata:
        arjuna = Collectible.query.filter_by(slug='arjuna-the-doubting-archer').first()
        if not arjuna:
            arjuna = Collectible(
                collection_id=mahabharata.id,
                name='Arjuna — The Doubting Archer',
                slug='arjuna-the-doubting-archer',
                short_description='The moment before the war. Gāṇḍīva lowered. A prince becoming a student.',
                full_story='On the field of Kurukshetra, before the first conch was blown, Arjuna set down his bow. This piece captures that stillness — the greatest warrior of his age suspended between duty and grief, listening. Sculpted from a single reference maquette and cast in cold-cast bronze, each figure is hand-finished and numbered.',
                specifications={"material": "Cold-cast bronze on marble base", "height": "32 cm", "weight": "3.8 kg", "finish": "Hand-patinated"},
                edition_size=108,
                hero_image='/src/assets/hero-arjuna.jpg',
                gallery_images=['/src/assets/piece-arjuna.jpg'],
                featured=True,
                status='published'
            )
            db.session.add(arjuna)
            print("Seeded collectible: Arjuna — The Doubting Archer")

        krishna = Collectible.query.filter_by(slug='krishna-the-charioteer').first()
        if not krishna:
            krishna = Collectible(
                collection_id=mahabharata.id,
                name='Krishna — The Charioteer',
                slug='krishna-the-charioteer',
                short_description='Reins in hand, gaze forward. The friend who became the guide.',
                full_story='A study of Krishna as sārathi — not the flute-player of Vrindavan, but the counselor whose voice steadied a kingdom. Composed with quiet asymmetry so the eye travels from the wheel, up the reins, to the faint smile that has puzzled scholars for centuries.',
                specifications={"material": "Cold-cast bronze on marble base", "height": "34 cm", "weight": "4.1 kg", "finish": "Hand-patinated"},
                edition_size=108,
                hero_image='/src/assets/krishna.jpg',
                gallery_images=['/src/assets/piece-krishna.jpg'],
                featured=True,
                status='published'
            )
            db.session.add(krishna)
            print("Seeded collectible: Krishna — The Charioteer")

        bhishma = Collectible.query.filter_by(slug='bhishma-vow-of-the-ganga-born').first()
        if not bhishma:
            bhishma = Collectible(
                collection_id=mahabharata.id,
                name='Bhishma — Vow of the Ganga-Born',
                slug='bhishma-vow-of-the-ganga-born',
                short_description='The pledge that outlived kings.',
                full_story='Bhishma stands at the moment of his terrible oath — a young prince renouncing throne and lineage so his father might love again. The piece is deliberately unadorned; the burden is the story.',
                specifications={"material": "Cold-cast bronze on marble base", "height": "36 cm", "weight": "4.4 kg", "finish": "Hand-patinated"},
                edition_size=108,
                hero_image='/src/assets/piece-bhishma.jpg',
                gallery_images=['/src/assets/piece-bhishma.jpg'],
                featured=False,
                status='published'
            )
            db.session.add(bhishma)
            print("Seeded collectible: Bhishma — Vow of the Ganga-Born")

    db.session.commit()
    print("Database seeding completed successfully.")

def initialize_database():
    with app.app_context():
        # Create all tables defined by models
        db.create_all()
        print("--------------------------------------------------")
        print("Database tables initialized successfully!")
        print("--------------------------------------------------")
        seed_database()

if __name__ == '__main__':
    initialize_database()
