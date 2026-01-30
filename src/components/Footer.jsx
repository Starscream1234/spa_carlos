import React from 'react';

const Footer = () => {
    return (
        <footer style={{ backgroundColor: 'var(--primary-color)', color: 'var(--text-light)', padding: 'var(--spacing-lg) 0' }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--spacing-md)' }}>
                <div>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', marginBottom: 'var(--spacing-sm)' }}>EVE GROUP</h3>
                    <p style={{ maxWidth: '300px', fontSize: '0.9rem', color: '#D1E0DD' }}>
                        Redefining beauty standards with every client, every touch, and every service.
                    </p>
                </div>
                <div>
                    <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>Quick Links</h4>
                    <ul style={{ listStyle: 'none', lineHeight: '2' }}>
                        <li><a href="#essence">Our Essence</a></li>
                        <li><a href="#aspirations">Aspirations</a></li>
                        <li><a href="#brands">Our Brands</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>Connect</h4>
                    <ul style={{ listStyle: 'none', lineHeight: '2' }}>
                        <li>Instagram</li>
                        <li>Facebook</li>
                        <li>TikTok</li>
                        <li>WhatsApp</li>
                    </ul>
                </div>
            </div>
            <div className="container text-center" style={{ marginTop: 'var(--spacing-md)', paddingTop: 'var(--spacing-md)', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.8rem', color: '#D1E0DD' }}>
                <p>&copy; 2026 Eve Group. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
