import React, { useState } from 'react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: 'General Inquiry',
        message: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for your message. We will contact you shortly to confirm your appointment.'); // Placeholder logic
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    return (
        <section id="contact" style={{ padding: 'var(--spacing-xl) 0', backgroundColor: 'var(--bg-body)' }}>
            <div className="container">
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--spacing-lg)' }}>

                    <div style={{ flex: '1 1 400px' }}>
                        <h2 style={{ color: 'var(--primary-color)', marginBottom: 'var(--spacing-md)' }}>Visit Our Sanctuary</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-md)' }}>
                            Ready to restore your balance? Book your appointment today.
                        </p>

                        <div style={{ marginBottom: 'var(--spacing-sm)' }}>
                            <h4 style={{ color: 'var(--primary-color)' }}>Location</h4>
                            <p>123 Serenity Lane, Wellness Valley, CA 90210</p>
                        </div>
                        <div style={{ marginBottom: 'var(--spacing-sm)' }}>
                            <h4 style={{ color: 'var(--primary-color)' }}>Hours</h4>
                            <p>Mon-Fri: 9am - 8pm</p>
                            <p>Sat-Sun: 10am - 6pm</p>
                        </div>
                        <div style={{ marginBottom: 'var(--spacing-sm)' }}>
                            <h4 style={{ color: 'var(--primary-color)' }}>Contact</h4>
                            <p>(555) 123-4567</p>
                            <p>hello@serenityspa.com</p>
                        </div>
                    </div>

                    <div style={{ flex: '1 1 400px', backgroundColor: 'var(--bg-subtle)', padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)' }}>
                        <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Request an Appointment</h3>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                required
                                style={{ padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--secondary-dark)' }}
                                onChange={handleChange}
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                required
                                style={{ padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--secondary-dark)' }}
                                onChange={handleChange}
                            />
                            <select
                                name="service"
                                style={{ padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--secondary-dark)' }}
                                onChange={handleChange}
                            >
                                <option>General Inquiry</option>
                                <option>Massage Therapy</option>
                                <option>Facial Treatment</option>
                                <option>Sauna Access</option>
                            </select>
                            <textarea
                                name="message"
                                rows="4"
                                placeholder="Message or Preferred Time"
                                style={{ padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--secondary-dark)' }}
                                onChange={handleChange}
                            ></textarea>
                            <button type="submit" style={{
                                backgroundColor: 'var(--primary-color)',
                                color: 'white',
                                padding: '1rem',
                                borderRadius: 'var(--radius-sm)',
                                fontWeight: 'bold',
                                marginTop: 'var(--spacing-sm)'
                            }}>
                                Send Request
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
