import React from 'react';
import heroBg from '../assets/images/spa_hero_bg.png';
import massageImg from '../assets/images/massage_thumb.png';
import facialImg from '../assets/images/facial_thumb.png';
import saunaImg from '../assets/images/sauna_thumb.png';

const Gallery = () => {
    const images = [heroBg, massageImg, facialImg, saunaImg];

    return (
        <section id="gallery" style={{ padding: 'var(--spacing-xl) 0' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <h2 style={{ color: 'var(--primary-color)' }}>A Glimpse of Paradise</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Immerse yourself in our tranquil environment.</p>
                </div>

                <div className="grid" style={{
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: 'var(--spacing-sm)',
                    alignItems: 'center'
                }}>
                    {images.map((img, index) => (
                        <div key={index} style={{
                            height: '300px',
                            borderRadius: 'var(--radius-md)',
                            overflow: 'hidden',
                            boxShadow: 'var(--shadow-md)',
                            transition: 'transform 0.3s ease'
                        }}
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        >
                            <img src={img} alt={`Gallery ${index}`} style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover'
                            }} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
