import React from 'react';

const About: React.FC = () => {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem 1rem' }}>
      <h1 style={{ fontFamily: 'Georgia, serif', color: '#e2a857', fontSize: '3rem', marginBottom: '1.5rem' }}>
        Ethos & Atelier
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#fff', lineHeight: '1.7', marginBottom: '2rem', fontFamily: 'Georgia, serif' }}>
        KalpForge is not a factory. It is a dedicated workshop where philosophy, history, and craft merge into tangible form.
      </p>

      <div style={{ color: '#aaa', fontSize: '1.05rem', lineHeight: '1.8', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <p>
          We believe that collectibles should not be disposable plastic commodities. Our sculptures are envisioned as modern-day heirlooms — studies in bronze, marble, and composite resins designed to outlast their owners and carry narratives forward.
        </p>
        <p>
          Each subject is selected for its spiritual and narrative weight. Our team of sculptors spends months researching iconographic treatises, classical literature, and historical armor to ensure that every fold of drapery and tension in the bow is grounded in classical tradition.
        </p>
        <p>
          Once a maquette is finalized, it is cast in limited quantities. We finish, patinate, and certify each individual piece by hand in our studios, ensuring that no two items are completely identical.
        </p>
      </div>

      <div style={{ marginTop: '4rem', padding: '2rem', border: '1px solid #27272a', borderRadius: '8px', backgroundColor: '#18181b' }}>
        <h3 style={{ margin: '0 0 1rem 0', color: '#fff', fontSize: '1.2rem', fontFamily: 'Georgia, serif' }}>The Editions</h3>
        <p style={{ color: '#aaa', margin: 0, fontSize: '0.95rem', lineHeight: '1.6' }}>
          To maintain strict fidelity to the original sculpt, our editions are capped permanently. Once an edition sells out, the mold is broken and will never be cast again.
        </p>
      </div>
    </div>
  );
};

export default About;
