import React from 'react';
import massageImg from '../assets/images/massage_thumb.png';
import facialImg from '../assets/images/facial_thumb.png';
import saunaImg from '../assets/images/sauna_thumb.png';

const ServiceCard = ({ image, title, price }) => (
    <div style={{
        position: 'relative',
        height: '350px',
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-md)',
        cursor: 'pointer'
    }}
        className="service-card"
    >
        <div style={{
            height: '100%',
            width: '100%',
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transition: 'transform 0.5s ease'
        }}
            className="bg-image"
        ></div>

        <div style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            padding: 'var(--spacing-md)',
            background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
            color: 'white'
        }}>
            <h3 style={{ color: 'white', marginBottom: '0.25rem' }}>{title}</h3>
            <p style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>Starts at {price}</p>
        </div>
    </div>
);

const ServiceTeaser = () => {
    return (
        <section id="services" style={{ padding: 'var(--spacing-xl) 0' }}>
            <div className="container">
                <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-md)' }}>
                    <div>
                        <h2 style={{ color: 'var(--primary-color)' }}>Popular Treatments</h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Curated for your complete relaxation.</p>
                    </div>
                    <button style={{
                        color: 'var(--primary-color)',
                        border: '1px solid var(--primary-color)',
                        padding: '0.5rem 1.5rem',
                        borderRadius: 'var(--radius-sm)',
                        fontWeight: '600'
                    }}>
                        View All Services
                    </button>
                </div>

                <div className="grid" style={{
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 'var(--spacing-md)'
                }}>
                    <ServiceCard image={massageImg} title="Hot Stone Massage" price="$120" />
                    <ServiceCard image={facialImg} title="Radiance Facial" price="$95" />
                    <ServiceCard image={saunaImg} title="Hydrotherapy Access" price="$45" />
                </div>
            </div>
        </section>
    );
};

export default ServiceTeaser;
