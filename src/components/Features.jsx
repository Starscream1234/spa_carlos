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
        <section id="essence" style={{ padding: 'var(--spacing-xl) 0', backgroundColor: 'var(--bg-subtle)' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <h2 style={{ color: 'var(--primary-color)' }}>Our Essence</h2>
                    <p style={{ maxWidth: '800px', margin: '0 auto', color: 'var(--text-secondary)' }}>
                        Eve Group is a dynamic consortium of beauty enterprises, growing from our first branch in 2020 to a thriving network today.
                    </p>
                </div>

                <div className="grid" style={{
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: 'var(--spacing-md)'
                }}>
                    <FeatureCard
                        icon="🚀"
                        title="Dynamic Growth"
                        description="Founded in 2015, we've rapidly expanded from our first physical branch in 2020 to a leader in the industry."
                    />
                    <FeatureCard
                        icon="👩‍🦰"
                        title="Empowered Workforce"
                        description="We employ a dedicated workforce of 120 individuals, with an inspiring 119 of them being talented women."
                    />
                    <FeatureCard
                        icon="🤝"
                        title="Social Impact"
                        description="Our EveBeauty Empowerment Initiative nurtures young talent, offering hands-on experience and career paths."
                    />
                </div>
            </div>
        </section>
    );
};

export default Features;
