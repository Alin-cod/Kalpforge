import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiService, Collectible } from '../services/api';

const Home: React.FC = () => {
  const [featuredItems, setFeaturedItems] = useState<Collectible[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await apiService.getCollectibles({ featured: true });
        setFeaturedItems(response.data);
      } catch (err: any) {
        setError(err.message || 'Failed to load featured collectibles.');
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section style={{
        padding: '6rem 1rem',
        textAlign: 'center',
        background: 'radial-gradient(circle, #1a1a1c 0%, #0b0b0c 100%)',
        borderBottom: '1px solid #1f1f22',
        marginBottom: '4rem'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <span style={{ color: '#e2a857', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.3em', display: 'block', marginBottom: '1rem' }}>
            Premium Collectible Studio
          </span>
          <h1 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '3.5rem', margin: '0 0 1.5rem 0', lineHeight: '1.15' }}>
            Stories Cast in Bronze, <br />
            <em style={{ color: '#e2a857', fontStyle: 'italic' }}>Revered Across Ages.</em>
          </h1>
          <p style={{ color: '#aaa', fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '2.5rem' }}>
            KalpForge is a specialized atelier crafting highly detailed, limited-edition museum-grade sculptures. Our inaugural chapter begins with the Mahabharata Series.
          </p>
          <Link to="/collections" style={{
            display: 'inline-block',
            padding: '0.85rem 2.5rem',
            backgroundColor: '#e2a857',
            color: '#0b0b0c',
            borderRadius: '4px',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            fontSize: '0.9rem',
            transition: 'background-color 0.2s'
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f7d070')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#e2a857')}
          >
            Explore Collections
          </Link>
        </div>
      </section>

      {/* Featured Collectibles */}
      <section style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 1rem 4rem 1rem' }}>
        <h2 style={{ fontFamily: 'Georgia, serif', color: '#e2a857', fontSize: '2rem', marginBottom: '0.5rem', textAlign: 'center' }}>
          Featured Maquettes
        </h2>
        <p style={{ color: '#888', textAlign: 'center', marginBottom: '3rem' }}>
          Currently available for reservation. Hand-patinated, numbered, and certified.
        </p>

        {loading ? (
          <div style={{ textAlign: 'center', color: '#888', padding: '2rem' }}>Loading featured works...</div>
        ) : error ? (
          <div style={{ textAlign: 'center', color: '#ef4444', padding: '2rem' }}>Failed to load featured works.</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem' }}>
            {featuredItems.map((item) => (
              <Link
                to={`/collections/${item.slug}`}
                key={item.id}
                style={{
                  backgroundColor: '#18181b',
                  border: '1px solid #27272a',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: 'transform 0.2s, border-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = '#e2a857';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = '#27272a';
                }}
              >
                <div style={{ height: '300px', backgroundColor: '#27272a', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {item.hero_image ? (
                    <img src={item.hero_image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <span style={{ color: '#555' }}>No Image</span>
                  )}
                </div>
                <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ color: '#e2a857', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '0.5rem' }}>
                      Edition of {item.edition_size || 'N/A'}
                    </span>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.3rem', color: '#fff', fontFamily: 'Georgia, serif' }}>
                      {item.name}
                    </h3>
                    <p style={{ color: '#aaa', fontSize: '0.9rem', lineHeight: '1.4', margin: 0 }}>
                      {item.short_description}
                    </p>
                  </div>
                  <span style={{
                    display: 'inline-block',
                    marginTop: '1.5rem',
                    color: '#e2a857',
                    fontWeight: 'bold',
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em'
                  }}>
                    View Details &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
