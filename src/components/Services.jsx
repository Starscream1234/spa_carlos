import React from 'react';

const ServiceItem = ({ name, description, price, duration }) => (
    <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        padding: 'var(--spacing-sm) 0',
        borderBottom: '1px solid var(--secondary-dark)'
    }}>
        <div>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>{name}</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{description} • {duration}</p>
        </div>
        <div style={{ fontWeight: 'bold', color: 'var(--accent-color)', fontSize: '1.1rem' }}>
            {price}
        </div>
    </div>
);

const PricingCard = ({ title, price, features, recommended }) => (
    <div style={{
        backgroundColor: recommended ? 'var(--primary-color)' : 'var(--bg-surface)',
        color: recommended ? 'var(--text-light)' : 'var(--text-primary)',
        padding: 'var(--spacing-md)',
        borderRadius: 'var(--radius-md)',
        boxShadow: recommended ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        border: recommended ? 'none' : '1px solid var(--secondary-dark)',
        position: 'relative',
        transform: recommended ? 'scale(1.05)' : 'none'
    }}>
        {recommended && (
            <span style={{
                position: 'absolute',
                top: '-10px',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: 'var(--accent-color)',
                color: 'white',
                padding: '0.25rem 1rem',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: 'bold'
            }}>MOST POPULAR</span>
        )}
        <h3 style={{ marginBottom: 'var(--spacing-sm)', fontSize: '1.5rem' }}>{title}</h3>
        <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: 'var(--spacing-sm)' }}>
            {price}<span style={{ fontSize: '1rem', fontWeight: 'normal' }}>/mo</span>
        </div>
        <ul style={{ listStyle: 'none', marginBottom: 'var(--spacing-md)' }}>
            {features.map((feature, idx) => (
                <li key={idx} style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center' }}>
                    <span style={{ marginRight: '0.5rem', color: recommended ? 'var(--accent-color)' : 'var(--primary-color)' }}>✓</span>
                    {feature}
                </li>
            ))}
        </ul>
        <button style={{
            width: '100%',
            padding: '0.75rem',
            backgroundColor: recommended ? 'var(--accent-color)' : 'transparent',
            border: `1px solid ${recommended ? 'var(--accent-color)' : 'var(--primary-color)'}`,
            color: recommended ? 'white' : 'var(--primary-color)',
            borderRadius: 'var(--radius-sm)',
            fontWeight: 'bold',
            marginTop: 'auto'
        }}>Choose Plan</button>
    </div>
);

const Services = () => {
    return (
        <section id="services-menu" style={{ padding: 'var(--spacing-xl) 0', backgroundColor: 'var(--bg-body)' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <h2 style={{ color: 'var(--primary-color)' }}>Our Menu</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>Restore your body and mind.</p>
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-xl)' }}>
                    <div>
                        <h3 style={{ marginBottom: 'var(--spacing-md)', borderBottom: '2px solid var(--accent-color)', display: 'inline-block' }}>Massages</h3>
                        <ServiceItem name="Swedish Relaxation" description="Gentle full body massage" price="$90" duration="60 min" />
                        <ServiceItem name="Deep Tissue" description="Targeted relief for chronic tension" price="$110" duration="60 min" />
                        <ServiceItem name="Hot Stone Therapy" description="Heated stones for deep relaxation" price="$120" duration="75 min" />
                    </div>
                    <div>
                        <h3 style={{ marginBottom: 'var(--spacing-md)', borderBottom: '2px solid var(--accent-color)', display: 'inline-block' }}>Facials & Skincare</h3>
                        <ServiceItem name="Signature Radiance" description="Deep cleansing and hydration" price="$95" duration="60 min" />
                        <ServiceItem name="Age-Defying Lift" description="Collagen boosting treatment" price="$130" duration="75 min" />
                        <ServiceItem name="Acne Clarifying" description="Purifying treatment for clear skin" price="$85" duration="50 min" />
                    </div>
                </div>

                <div className="text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <h2 style={{ color: 'var(--primary-color)' }}>Wellness Memberships</h2>
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'var(--spacing-md)', maxWidth: '900px', margin: '0 auto' }}>
                    <PricingCard
                        title="Essential"
                        price="$79"
                        features={['1 Massage or Facial per month', 'Access to relaxation lounge', '10% off retail products']}
                    />
                    <PricingCard
                        title="Premium"
                        price="$149"
                        recommended={true}
                        features={['2 Treatements per month', 'Unlimited sauna access', '15% off retail products', 'Priority booking']}
                    />
                    <PricingCard
                        title="Ultimate"
                        price="$299"
                        features={['4 Treatments per month', 'Unlimited access to all facilities', '20% off retail products', 'Free guest pass monthly']}
                    />
                </div>
            </div>
        </section>
    );
};

export default Services;
