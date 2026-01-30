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

const PricingCard = ({ title, price, features, recommended, buttonText = "View Details" }) => (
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
            }}>FEATURED</span>
        )}
        <h3 style={{ marginBottom: 'var(--spacing-sm)', fontSize: '1.5rem' }}>{title}</h3>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: 'var(--spacing-sm)', color: recommended ? 'inherit' : 'var(--accent-color)' }}>
            {price}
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
        }}>{buttonText}</button>
    </div>
);

const Services = () => {
    return (
        <section id="brands" style={{ padding: 'var(--spacing-xl) 0', backgroundColor: 'var(--bg-body)' }}>
            <div className="container">
                <div className="text-center" style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <h2 style={{ color: 'var(--primary-color)' }}>Our Brands</h2>
                    <p style={{ color: 'var(--text-secondary)' }}>A comprehensive range of beauty services and career opportunities.</p>
                </div>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--spacing-md)' }}>
                    <PricingCard
                        title="Eve Beauty Academy"
                        price="Training"
                        features={['Professional Courses', 'Skill Development', 'Certified Trainers']}
                    />
                    <PricingCard
                        title="Eve On Board"
                        price="Spa"
                        recommended={true}
                        features={['Luxury Treatments', 'Corporate Packages', 'Mobile Spa']}
                        buttonText="Book Now"
                    />
                    <PricingCard
                        title="Milano"
                        price="Style"
                        features={['Hair Styling', 'Nail Bar', 'Beauty Essentials']}
                    />
                    <PricingCard
                        title="Eve Luxury"
                        price="Premium"
                        features={['Exclusive Products', 'High-end Care', 'Personalized']}
                    />
                    <PricingCard
                        title="Eve Recruitment"
                        price="Careers"
                        features={['Job Placement', 'Staffing Solutions', 'Talent Scouting']}
                        buttonText="Find Talent"
                    />
                    <PricingCard
                        title="ENB Supplies"
                        price="Retail"
                        features={['Professional Equipment', 'Salon Supplies', 'Bulk Orders']}
                        buttonText="Shop Now"
                    />
                </div>
            </div>
        </section>
    );
};

export default Services;
