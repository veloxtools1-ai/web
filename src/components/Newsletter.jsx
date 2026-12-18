import React, { useState } from 'react';
import { subscribeNewsletter } from '../services/dataService';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setStatus('loading');
    try {
      await subscribeNewsletter(email);
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="velox-newsletter" aria-label="Atelier Newsletter">
      <div className="velox-container">
        <div className="velox-newsletter-inner">
          <span className="velox-section-tag">Private Access</span>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.75rem, 1.25rem + 1.5vw, 2.75rem)', fontWeight: 600, margin: '0.5rem 0 1rem' }}>
            Join the VELOX Inner Circle
          </h2>
          <p style={{ color: 'var(--velox-graphite)', fontSize: '0.9rem', maxWidth: '28rem', margin: '0 auto' }}>
            Receive exclusive drops, limited capsule access, and private invitations before public release.
          </p>

          {status === 'success' ? (
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                marginTop: '2rem',
                padding: '0.75rem 1.5rem',
                background: 'rgba(74, 124, 89, 0.1)',
                color: 'var(--velox-success)',
                borderRadius: 'var(--radius-sm)',
                fontWeight: 500,
                fontSize: '0.875rem',
              }}
            >
              <CheckCircle2 size={16} /> Welcome to the VELOX community. Check your inbox soon.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="velox-newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="velox-newsletter-input"
                aria-label="Email address for newsletter"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="velox-btn velox-btn--primary"
                style={{ padding: '0.75rem 1.5rem' }}
              >
                {status === 'loading' ? 'Joining...' : 'Subscribe'} <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
