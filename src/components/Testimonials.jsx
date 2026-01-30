import React from 'react';

const TestimonialCard = ({ name, text, rating }) => (
    <div style={{
        backgroundColor: 'var(--bg-surface)',
        padding: 'var(--spacing-md)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-sm)',
        margin: 'var(--spacing-sm)'
    }}>
        <div style={{ color: 'var(--accent-color)', marginBottom: 'var(--spacing-xs)' }}>
            {'★'.repeat(rating)}
        </div>
        <p style={{ fontStyle: 'italic', color: 'var(--text-secondary)', marginBottom: 'var(--spacing-sm)' }}>
            "{text}"
        </p>
        <div style={{ fontWeight: 'bold', color: 'var(--primary-color)' }}>
            - {name}
        </div>
    </div>
);

const Testimonials = () => {
    return (
        <section id="testimonials" style={{ padding: 'var(--spacing-xl) 0', backgroundColor: 'var(--bg-subtle)' }}>
            <div className="container text-center">
                <h2 style={{ color: 'var(--primary-color)', marginBottom: 'var(--spacing-lg)' }}>What Our Guests Say</h2>

                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-md)' }}>
                    <TestimonialCard
                        name="Sarah J."
                        rating={5}
                        text="The most relaxing experience of my life. I felt the stress melt away the moment I walked in."
                    />
                    <TestimonialCard
                        name="Michael T."
                        rating={5}
                        text="Truly premium service. The hot stone massage is a game changer. Highly recommended!"
                    />
                    <TestimonialCard
                        name="Elena R."
                        rating={5}
                        text="A hidden gem. The facilities are pristine and the staff are incredibly attentive."
                    />
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
