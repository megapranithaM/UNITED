import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import productService from '../services/productService';
import authService from '../services/authService';
import { COMPANY } from '../utils/constants';

/**
 * Home page with hero section, about, services, featured products, testimonials, and contact
 */
const Home = ({ onAddToCart }) => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await productService.getAll({ featured: true });
        setFeaturedProducts(data.slice(0, 4));
      } catch (err) {
        console.error(err);
      }
    };
    fetchFeatured();
  }, []);

  const user = authService.getCurrentUser();

  return (
    <div>
      {/* ─── Hero Section ───────────────────────────────────── */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(135deg, var(--bg-primary) 0%, var(--primary-dark) 50%, var(--bg-primary) 100%)',
      }}>
        {/* Animated background elements */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: '800px',
          height: '800px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(249,168,37,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-30%',
          left: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(26,35,126,0.2) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '100px', paddingBottom: '60px' }}>
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap',
            gap: '60px', 
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div style={{ 
              flex: '1.2', 
              minWidth: '350px',
              animation: 'fadeInLeft 0.8s ease' 
            }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(249,168,37,0.1)',
                border: '1px solid rgba(249,168,37,0.2)',
                borderRadius: '50px',
                padding: '8px 20px',
                fontSize: '0.85rem',
                color: 'var(--accent)',
                fontWeight: '600',
                marginBottom: '28px',
              }}>
                ⚡ 25+ Years of Industrial Excellence
              </div>

              <h1 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(3rem, 6vw, 4.5rem)',
                fontWeight: '800',
                lineHeight: '1.05',
                marginBottom: '24px',
              }}>
                Precision. Strength.<br />
                <span style={{
                  background: 'var(--accent-gradient)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>Innovation.</span>
              </h1>

              <p style={{
                fontSize: '1.2rem',
                color: 'var(--text-secondary)',
                lineHeight: '1.7',
                marginBottom: '40px',
                maxWidth: '600px',
              }}>
                {COMPANY.description}
              </p>

              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                <Link to="/products" className="btn btn-primary btn-lg" style={{ padding: '16px 32px' }}>
                  Browse Products →
                </Link>
                <a href="#about" className="btn btn-secondary btn-lg" style={{ padding: '16px 32px' }}>
                  Learn More
                </a>
              </div>

              {/* Stats row */}
              <div style={{
                display: 'flex',
                gap: '40px',
                marginTop: '60px',
                flexWrap: 'wrap',
              }}>
                {[
                  { value: '25+', label: 'Years Experience' },
                  { value: '500+', label: 'Products' },
                  { value: '2000+', label: 'Happy Clients' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '2rem',
                      fontWeight: '800',
                      color: 'var(--accent)',
                    }}>{stat.value}</div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              flex: '1',
              minWidth: '400px',
              animation: 'fadeInRight 1s ease',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <div style={{
                padding: '12px',
                background: 'rgba(255, 255, 255, 0.03)',
                borderRadius: '32px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 40px 80px -15px rgba(0, 0, 0, 0.7)',
                width: '100%',
              }}>
                <img 
                  src="/assets/hero-tools.png" 
                  alt="Industrial Tools" 
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    borderRadius: '24px',
                    objectFit: 'cover',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── About Section ──────────────────────────────────── */}
      <section id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="section-title">About United Fabricators</h2>
          <p className="section-subtitle">
            Leading the industry with cutting-edge fabrication solutions and premium quality materials
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
          }}>
            {[
              {
                icon: '🏗️',
                title: 'Industrial Heritage',
                desc: 'Founded in 1999, we have been at the forefront of industrial fabrication, serving major infrastructure projects across the nation.',
              },
              {
                icon: '🔬',
                title: 'Quality Assurance',
                desc: 'Every product undergoes rigorous quality testing with ISO 9001:2015 certified processes to ensure premium grade materials.',
              },
              {
                icon: '🤝',
                title: 'Client-Centric Approach',
                desc: 'Our dedicated team works closely with clients to deliver customized solutions that meet exact engineering specifications.',
              },
            ].map((item) => (
              <div key={item.title} className="glass-card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '16px' }}>{item.icon}</div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
                  fontWeight: '600',
                  marginBottom: '12px',
                  color: 'var(--text-primary)',
                }}>{item.title}</h3>
                <p style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.7',
                }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Services Section ───────────────────────────────── */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive industrial solutions tailored to your project requirements
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
          }}>
            {[
              { icon: '⚙️', title: 'Metal Fabrication', desc: 'Custom metal fabrication for structural, architectural, and industrial applications.' },
              { icon: '🔧', title: 'Steel Supply', desc: 'Premium grade steel products including pipes, plates, bars, and sheets.' },
              { icon: '📐', title: 'Custom Engineering', desc: 'Bespoke engineering solutions designed to meet your precise specifications.' },
              { icon: '🏭', title: 'Industrial Consulting', desc: 'Expert consultancy on material selection, design optimization, and project management.' },
              { icon: '🔩', title: 'Welding Services', desc: 'Professional MIG, TIG, and arc welding for heavy-duty industrial projects.' },
              { icon: '✅', title: 'Quality Testing', desc: 'Comprehensive material testing and certification services ensuring compliance.' },
            ].map((service) => (
              <div key={service.title} style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '28px',
                transition: 'var(--transition)',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-accent)';
                e.currentTarget.style.transform = 'translateY(-4px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-color)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '14px' }}>{service.icon}</div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.05rem',
                  fontWeight: '600',
                  marginBottom: '8px',
                  color: 'var(--text-primary)',
                }}>{service.title}</h3>
                <p style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.6',
                }}>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured Products ──────────────────────────────── */}
      {featuredProducts.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-secondary)' }}>
          <div className="container">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-subtitle">
              Top-quality industrial products trusted by professionals nationwide
            </p>

            <div className="products-grid">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAddToCart={user ? onAddToCart : null}
                />
              ))}
            </div>

            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <Link to="/products" className="btn btn-primary btn-lg">
                View All Products →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ─── Testimonials ───────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="section-subtitle">Trusted by industry leaders across the nation</p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px',
          }}>
            {[
              {
                name: 'Rajesh Sharma',
                company: 'Bluestar Infrastructure',
                text: 'United Fabricators consistently delivers premium quality steel products. Their attention to detail and timely delivery have made them our go-to supplier for all major projects.',
                rating: 5,
              },
              {
                name: 'Priya Patel',
                company: 'GreenBuild Engineering',
                text: 'The custom fabrication work done by UF was outstanding. Their team understood our specifications perfectly and delivered exactly what we needed for our bridge construction project.',
                rating: 5,
              },
              {
                name: 'Amit Verma',
                company: 'TechSteel Industries',
                text: 'Working with United Fabricators for over 10 years now. Their welding equipment and safety gear are top-notch. Excellent after-sales support and competitive pricing.',
                rating: 5,
              },
            ].map((testimonial) => (
              <div key={testimonial.name} style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                padding: '28px',
              }}>
                <div style={{ color: 'var(--accent)', fontSize: '1.1rem', marginBottom: '12px' }}>
                  {'★'.repeat(testimonial.rating)}
                </div>
                <p style={{
                  fontSize: '0.92rem',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.7',
                  marginBottom: '20px',
                  fontStyle: 'italic',
                }}>"{testimonial.text}"</p>
                <div>
                  <div style={{
                    fontWeight: '600',
                    fontSize: '0.95rem',
                    color: 'var(--text-primary)',
                  }}>{testimonial.name}</div>
                  <div style={{
                    fontSize: '0.8rem',
                    color: 'var(--accent)',
                  }}>{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Contact Section ────────────────────────────────── */}
      <section id="contact" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">Ready to start your next project? Contact us today for a free consultation</p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px',
            maxWidth: '900px',
            margin: '0 auto',
          }}>
            {[
              { icon: '📍', title: 'Visit Us', content: COMPANY.address },
              { icon: '📞', title: 'Call Us', content: COMPANY.phone },
              { icon: '✉️', title: 'Email Us', content: COMPANY.email },
            ].map((info) => (
              <div key={info.title} className="glass-card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{info.icon}</div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: '600',
                  fontSize: '1rem',
                  marginBottom: '8px',
                  color: 'var(--text-primary)',
                }}>{info.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{info.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
