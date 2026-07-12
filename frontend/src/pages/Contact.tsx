import React, { useState } from 'react';
import { apiService } from '../services/api';

const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);
    setFieldErrors({});

    try {
      const response = await apiService.submitContact({ name, email, subject, message });
      setSuccess(response.message || 'Thank you! Your message has been sent.');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err: any) {
      setError(err.message || 'Failed to send message.');
      if (err.errors) {
        setFieldErrors(err.errors);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem 1rem' }}>
      <h1 style={{ fontFamily: 'Georgia, serif', color: '#e2a857', fontSize: '2.5rem', marginBottom: '0.5rem' }}>
        Write to the studio.
      </h1>
      <p style={{ color: '#888', marginBottom: '2rem' }}>We read and reply to every message.</p>

      {success && (
        <div style={{ padding: '1rem', backgroundColor: 'rgba(226, 168, 87, 0.1)', border: '1px solid #e2a857', borderRadius: '4px', color: '#e2a857', marginBottom: '2rem' }}>
          {success}
        </div>
      )}

      {error && !Object.keys(fieldErrors).length && (
        <div style={{ padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', borderRadius: '4px', color: '#ef4444', marginBottom: '2rem' }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.5rem', color: '#ccc' }}>Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            maxLength={100}
            style={{ width: '100%', padding: '0.75rem', backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '4px', color: '#fff', boxSizing: 'border-box' }}
          />
          {fieldErrors.name && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{fieldErrors.name}</p>}
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.5rem', color: '#ccc' }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            maxLength={100}
            style={{ width: '100%', padding: '0.75rem', backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '4px', color: '#fff', boxSizing: 'border-box' }}
          />
          {fieldErrors.email && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{fieldErrors.email}</p>}
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.5rem', color: '#ccc' }}>Subject (Optional)</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            maxLength={150}
            style={{ width: '100%', padding: '0.75rem', backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '4px', color: '#fff', boxSizing: 'border-box' }}
          />
          {fieldErrors.subject && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{fieldErrors.subject}</p>}
        </div>

        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.5rem', color: '#ccc' }}>Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={6}
            style={{ width: '100%', padding: '0.75rem', backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '4px', color: '#fff', boxSizing: 'border-box', fontFamily: 'inherit', resize: 'vertical' }}
          />
          {fieldErrors.message && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{fieldErrors.message}</p>}
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            alignSelf: 'flex-start',
            padding: '0.75rem 2rem',
            backgroundColor: '#e2a857',
            border: 'none',
            borderRadius: '4px',
            color: '#0b0b0c',
            fontWeight: 'bold',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            opacity: loading ? 0.7 : 1,
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f7d070')}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#e2a857')}
        >
          {loading ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
};

export default Contact;
