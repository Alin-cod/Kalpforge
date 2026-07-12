import React, { useState } from 'react';
import { apiService } from '../services/api';

const Community: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      const response = await apiService.subscribeNewsletter(email);
      setSuccess(response.message || 'Thank you! You are now subscribed.');
      setEmail('');
    } catch (err: any) {
      setError(err.message || 'Subscription failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 1rem', textAlign: 'center' }}>
      <h1 style={{ fontFamily: 'Georgia, serif', color: '#e2a857', fontSize: '3rem', marginBottom: '1.5rem' }}>
        The KalpForge Circle
      </h1>
      <p style={{ color: '#aaa', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
        Subscribe to receive studio diaries, production chronicles, and private collection previews. We write rarely, always with intent.
      </p>

      <div style={{ maxWidth: '500px', margin: '0 auto', backgroundColor: '#18181b', padding: '2.5rem', borderRadius: '8px', border: '1px solid #27272a' }}>
        <h3 style={{ margin: '0 0 1.5rem 0', fontSize: '1.2rem', color: '#fff' }}>Join the Newsletter</h3>
        
        {success && (
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(226, 168, 87, 0.1)', border: '1px solid #e2a857', borderRadius: '4px', color: '#e2a857', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            {success}
          </div>
        )}

        {error && (
          <div style={{ padding: '0.75rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', borderRadius: '4px', color: '#ef4444', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            maxLength={100}
            style={{
              padding: '0.75rem',
              backgroundColor: '#0b0b0c',
              border: '1px solid #27272a',
              borderRadius: '4px',
              color: '#fff',
              fontSize: '1rem',
              textAlign: 'center',
              boxSizing: 'border-box'
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '0.75rem',
              backgroundColor: '#e2a857',
              border: 'none',
              borderRadius: '4px',
              color: '#0b0b0c',
              fontWeight: 'bold',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontSize: '0.9rem',
              transition: 'background-color 0.2s',
              opacity: loading ? 0.7 : 1
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f7d070')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#e2a857')}
          >
            {loading ? 'Subscribing...' : 'Join the list'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Community;
