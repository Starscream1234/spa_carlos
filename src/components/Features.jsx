import React from 'react';

const FeatureCard = ({ icon, title, description }) => (
    <div style={{
        padding: 'var(--spacing-md)',
        textAlign: 'center',
        backgroundColor: 'var(--bg-surface)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-sm)'
    }}>
        <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-sm)' }}>{icon}</div>
        <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-xs)' }}>{title}</h3>
        <p style={{ color: 'var(--text-secondary)' }}>{description}</p>
    </div>
);

const Features = () => {
    return (
        <section style={{ padding: 'var(--spacing-xl) 0', backgroundColor: 'var(--bg-subtle)' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <h2 style={{ color: 'var(--primary-color)' }}>Why Choose Serenity?</h2>
                    <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-secondary)' }}>
                        We combine ancient healing traditions with modern luxury.
                    </p>
                </div>

                <div className="grid" style={{
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 'var(--spacing-md)'
                }}>
                    <FeatureCard
                        icon="🌿"
                        title="Organic Products"
                        description="We use only the finest 100% organic, cruelty-free botanical products for your skin."
                    />
                    <FeatureCard
                        icon="🙌"
                        title="Expert Therapists"
                        description="Our certified specialists bring years of experience and intuitive touch to every session."
                    />
                    <FeatureCard
                        icon="🤫"
                        title="Private Sanctuary"
                        description="Soundproofed private suites ensure your relaxation is never disturbed."
                    />
                </div>
            </div>
        </section>
    );
};

export default Features;
