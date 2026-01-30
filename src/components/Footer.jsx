import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--primary-color)', color: 'var(--text-light)', padding: 'var(--spacing-lg) 0' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--spacing-md)' }}>
                <div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: 'var(--spacing-sm)' }}>SERENITY SPA</h3>
                    <p style={{ maxWidth: '300px', fontSize: '0.9rem', color: '#D1E0DD' }}>
                        A sanctuary of peace in the heart of the city. We are dedicated to restoring your natural balance.
                    </p>
                </div>
                <div>
                    <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none', lineHeight: '2' }}>
                        <li><a href="#services-menu">Services</a></li>
                        <li><a href="#testimonials">Testimonials</a></li>
                        <li><a href="#gallery">Gallery</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>Connect</h4>
                    <ul style={{ listStyle: 'none', lineHeight: '2' }}>
                        <li>Instagram</li>
                        <li>Facebook</li>
                        <li>Twitter</li>
                    </ul>
                </div>
            </div>
            <div className="container text-center" style={{ marginTop: 'var(--spacing-md)', paddingTop: 'var(--spacing-md)', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.8rem', color: '#D1E0DD' }}>
                <p>&copy; 2024 Serenity Spa. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
