import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../utils/constants';

/**
 * Professional footer with company info, quick links, and contact details
 */
const Footer = () => {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-color)',
      padding: '60px 24px 24px',
    }}>
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '40px',
        marginBottom: '40px',
      }}>
        {/* Company Info */}
        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '16px',
          }}>
            <span style={{
              width: '36px',
              height: '36px',
              background: 'var(--accent-gradient)',
              borderRadius: 'var(--radius-sm)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '900',
              fontSize: '0.9rem',
              color: 'var(--text-dark)',
            }}>UF</span>
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.2rem',
              fontWeight: '700',
            }}>United <span style={{ color: 'var(--accent)' }}>Fabricators</span></span>
          </div>
          <p style={{
            fontSize: '0.88rem',
            color: 'var(--text-secondary)',
            lineHeight: '1.7',
            maxWidth: '320px',
          }}>
            Your trusted partner in industrial fabrication and steel solutions. Over 25 years of excellence in metal engineering.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            fontWeight: '600',
            marginBottom: '16px',
            color: 'var(--text-primary)',
          }}>Quick Links</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { to: '/', label: 'Home' },
              { to: '/products', label: 'Products' },
              { to: '/login', label: 'Login' },
              { to: '/register', label: 'Register' },
            ].map((link) => (
              <Link
                key={link.to}
                to={link.to}
                style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}
                onMouseEnter={(e) => (e.target.style.color = 'var(--accent)')}
                onMouseLeave={(e) => (e.target.style.color = 'var(--text-secondary)')}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            fontWeight: '600',
            marginBottom: '16px',
            color: 'var(--text-primary)',
          }}>Our Services</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {['Metal Fabrication', 'Steel Supply', 'Custom Engineering', 'Industrial Consulting', 'Quality Testing'].map((service) => (
              <span key={service} style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {service}
              </span>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            fontWeight: '600',
            marginBottom: '16px',
            color: 'var(--text-primary)',
          }}>Contact Us</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
            <div>📍 {COMPANY.address}</div>
            <div>📞 {COMPANY.phone}</div>
            <div>✉️ {COMPANY.email}</div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{
        borderTop: '1px solid var(--border-color)',
        paddingTop: '20px',
        textAlign: 'center',
        fontSize: '0.82rem',
        color: 'var(--text-muted)',
      }}>
        © {new Date().getFullYear()} United Fabricators. All rights reserved. | Industrial Solutions & Metal Fabrication
      </div>
    </footer>
  );
};

export default Footer;
