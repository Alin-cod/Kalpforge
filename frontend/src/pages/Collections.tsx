import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiService, Collection } from '../services/api';

const Collections: React.FC = () => {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCollections = async () => {
      try {
        const response = await apiService.getCollections();
        setCollections(response.data);
      } catch (err: any) {
        setError(err.message || 'Failed to load collections.');
      } finally {
        setLoading(false);
      }
    };
    fetchCollections();
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>Loading collections...</div>;
  }

  if (error) {
    return <div style={{ textAlign: 'center', padding: '4rem', color: '#ef4444' }}>Error: {error}</div>;
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{ fontFamily: 'Georgia, serif', color: '#e2a857', fontSize: '2.5rem', marginBottom: '2rem' }}>
        Studio Collections
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem' }}>
        {collections.map((col) => (
          <div key={col.id} style={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: '220px', backgroundColor: '#27272a', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
              {col.cover_image ? (
                <img src={col.cover_image} alt={col.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <span style={{ color: '#555' }}>No Image</span>
              )}
            </div>
            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <h3 style={{ margin: 0, fontSize: '1.4rem', color: '#fff', fontFamily: 'Georgia, serif' }}>{col.name}</h3>
                  <span style={{
                    fontSize: '0.7rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '4px',
                    backgroundColor: col.status === 'published' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(226, 168, 87, 0.1)',
                    color: col.status === 'published' ? '#22c55e' : '#e2a857'
                  }}>
                    {col.status.replace('_', ' ')}
                  </span>
                </div>
                <p style={{ color: '#aaa', fontSize: '0.95rem', lineHeight: '1.5', margin: '0 0 1.5rem 0' }}>{col.description}</p>
              </div>

              {col.status === 'published' ? (
                <Link to={`/collections/${col.slug}`} style={{
                  display: 'inline-block',
                  textAlign: 'center',
                  padding: '0.75rem',
                  backgroundColor: '#e2a857',
                  color: '#0b0b0c',
                  borderRadius: '4px',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  fontSize: '0.85rem'
                }}>
                  View Collection
                </Link>
              ) : (
                <div style={{
                  textAlign: 'center',
                  padding: '0.75rem',
                  border: '1px solid #27272a',
                  color: '#555',
                  borderRadius: '4px',
                  fontSize: '0.85rem',
                  textTransform: 'uppercase',
                  fontWeight: 'bold'
                }}>
                  In the Workshop
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Collections;
