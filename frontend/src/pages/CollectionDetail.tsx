import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiService, Collectible } from '../services/api';

const CollectionDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [collectible, setCollectible] = useState<Collectible | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Reserve Interest form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [message, setMessage] = useState('');
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchCollectible = async () => {
      if (!slug) return;
      setLoading(true);
      setError(null);
      try {
        const response = await apiService.getCollectible(slug);
        setCollectible(response.data);
      } catch (err: any) {
        setError(err.message || 'Failed to load collectible details.');
      } finally {
        setLoading(false);
      }
    };
    fetchCollectible();
  }, [slug]);

  const handleReserve = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!collectible) return;

    setSubmitLoading(true);
    setSubmitSuccess(null);
    setSubmitError(null);
    setFieldErrors({});

    try {
      const response = await apiService.submitReserveInterest({
        collectible_id: collectible.id,
        full_name: fullName,
        email,
        phone,
        country,
        message
      });
      setSubmitSuccess(response.message || 'Interest submitted successfully!');
      setFullName('');
      setEmail('');
      setPhone('');
      setCountry('');
      setMessage('');
    } catch (err: any) {
      setSubmitError(err.message || 'Failed to submit interest.');
      if (err.errors) {
        setFieldErrors(err.errors);
      }
    } finally {
      setSubmitLoading(false);
    }
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '4rem', color: '#888' }}>Loading collectible details...</div>;
  }

  if (error || !collectible) {
    return <div style={{ textAlign: 'center', padding: '4rem', color: '#ef4444' }}>Collectible not found.</div>;
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1rem' }}>
      {/* Hero Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>
        <div style={{ backgroundColor: '#18181b', borderRadius: '8px', overflow: 'hidden', height: '450px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {collectible.hero_image ? (
            <img src={collectible.hero_image} alt={collectible.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <span style={{ color: '#555' }}>No Image</span>
          )}
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span style={{ color: '#e2a857', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: '0.5rem', display: 'block' }}>
            Edition of {collectible.edition_size || 'N/A'}
          </span>
          <h1 style={{ fontFamily: 'Georgia, serif', color: '#fff', fontSize: '2.5rem', margin: '0 0 1rem 0', lineHeight: '1.2' }}>
            {collectible.name}
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#ccc', lineHeight: '1.6', margin: '0 0 2rem 0' }}>
            {collectible.short_description}
          </p>

          {/* Specifications */}
          {collectible.specifications && Object.keys(collectible.specifications).length > 0 && (
            <div style={{ borderTop: '1px solid #27272a', paddingTop: '1.5rem' }}>
              <h3 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#e2a857', margin: '0 0 1rem 0' }}>Specifications</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                <tbody>
                  {Object.entries(collectible.specifications).map(([key, val]) => (
                    <tr key={key} style={{ borderBottom: '1px solid #1f1f22' }}>
                      <td style={{ padding: '0.5rem 0', color: '#888', textTransform: 'capitalize' }}>{key}</td>
                      <td style={{ padding: '0.5rem 0', color: '#fff', textAlign: 'right' }}>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Story Section */}
      {collectible.full_story && (
        <div style={{ borderTop: '1px solid #27272a', paddingTop: '3rem', paddingBottom: '3rem' }}>
          <h2 style={{ fontFamily: 'Georgia, serif', color: '#e2a857', fontSize: '1.8rem', marginBottom: '1.5rem' }}>The Story</h2>
          <p style={{ color: '#aaa', fontSize: '1.1rem', lineHeight: '1.8', whiteSpace: 'pre-line' }}>{collectible.full_story}</p>
        </div>
      )}

      {/* Gallery Section */}
      {collectible.gallery_images && collectible.gallery_images.length > 0 && (
        <div style={{ borderTop: '1px solid #27272a', paddingTop: '3rem', paddingBottom: '3rem' }}>
          <h2 style={{ fontFamily: 'Georgia, serif', color: '#e2a857', fontSize: '1.8rem', marginBottom: '1.5rem' }}>Gallery</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {collectible.gallery_images.map((imgUrl, idx) => (
              <div key={idx} style={{ height: '200px', backgroundColor: '#18181b', borderRadius: '4px', overflow: 'hidden' }}>
                <img src={imgUrl} alt={`${collectible.name} gallery ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reserve Form Section */}
      <div id="reserve" style={{ borderTop: '1px solid #27272a', paddingTop: '3rem', maxWidth: '600px' }}>
        <h2 style={{ fontFamily: 'Georgia, serif', color: '#e2a857', fontSize: '1.8rem', marginBottom: '0.5rem' }}>Reserve Interest</h2>
        <p style={{ color: '#888', marginBottom: '2rem' }}>This is an expression of interest. The studio will verify allocation and contact you.</p>

        {submitSuccess && (
          <div style={{ padding: '1rem', backgroundColor: 'rgba(226, 168, 87, 0.1)', border: '1px solid #e2a857', borderRadius: '4px', color: '#e2a857', marginBottom: '2rem' }}>
            {submitSuccess}
          </div>
        )}

        {submitError && !Object.keys(fieldErrors).length && (
          <div style={{ padding: '1rem', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', borderRadius: '4px', color: '#ef4444', marginBottom: '2rem' }}>
            {submitError}
          </div>
        )}

        <form onSubmit={handleReserve} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', color: '#ccc' }}>Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              maxLength={100}
              style={{ width: '100%', padding: '0.75rem', backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '4px', color: '#fff', boxSizing: 'border-box' }}
            />
            {fieldErrors.full_name && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{fieldErrors.full_name}</p>}
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', color: '#ccc' }}>Email Address</label>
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

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', color: '#ccc' }}>Phone (Optional)</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                maxLength={30}
                style={{ width: '100%', padding: '0.75rem', backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '4px', color: '#fff', boxSizing: 'border-box' }}
              />
              {fieldErrors.phone && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{fieldErrors.phone}</p>}
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', color: '#ccc' }}>Country (Optional)</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                maxLength={100}
                style={{ width: '100%', padding: '0.75rem', backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '4px', color: '#fff', boxSizing: 'border-box' }}
              />
              {fieldErrors.country && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{fieldErrors.country}</p>}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', color: '#ccc' }}>Message / Special Request (Optional)</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              maxLength={1000}
              style={{ width: '100%', padding: '0.75rem', backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '4px', color: '#fff', boxSizing: 'border-box', fontFamily: 'inherit', resize: 'vertical' }}
            />
            {fieldErrors.message && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{fieldErrors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={submitLoading}
            style={{
              padding: '0.75rem 2rem',
              backgroundColor: '#e2a857',
              border: 'none',
              borderRadius: '4px',
              color: '#0b0b0c',
              fontWeight: 'bold',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              cursor: 'pointer',
              fontSize: '0.9rem',
              opacity: submitLoading ? 0.7 : 1,
              transition: 'background-color 0.2s',
              marginTop: '1rem',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f7d070')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#e2a857')}
          >
            {submitLoading ? 'Submitting Request...' : 'Submit Reservation Request'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CollectionDetail;
