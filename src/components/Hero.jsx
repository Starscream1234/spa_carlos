import React from 'react';
import heroBg from '../assets/images/spa_hero_bg.png'; // Will need to ensure this path is correct after generation

const Hero = () => {
    return (
        <section className="hero" style={{
            position: 'relative',
            height: '90vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-light)',
            overflow: 'hidden'
        }}>
            {/* Background Image with Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: `url(${heroBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: -2
            }}></div>
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(44, 74, 66, 0.4)', // Primary color with opacity
                zIndex: -1
            }}></div>

            <div className="container text-center" style={{ position: 'relative', zIndex: 1 }}>
                <h1 style={{
                    fontSize: '4rem',
                    marginBottom: 'var(--spacing-md)',
                    textShadow: '0 2px 4px rgba(0,0,0,0.3)'
                }}>
                    Elevating Beauty, Empowering Excellence
                </h1>
                <p style={{
                    fontSize: '1.5rem',
                    marginBottom: 'var(--spacing-lg)',
                    maxWidth: '800px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    textShadow: '0 1px 2px rgba(0,0,0,0.3)'
                }}>
                    From luxury spas to innovative training academies, we’re redefining beauty standards with every client, every touch, and every service.
                </p>
                <button style={{
                    backgroundColor: 'var(--accent-color)',
                    color: 'var(--text-light)',
                    padding: '1rem 2.5rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    letterSpacing: '0.5px',
                    boxShadow: 'var(--shadow-md)',
                    transition: 'transform 0.2s ease'
                }}
                    onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
                    onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
                >
                    Explore Our Brands
                </button>
            </div>
        </section>
    );
};

export default Hero;
