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
                        <h2 style={{ color: 'var(--primary-color)', marginBottom: 'var(--spacing-md)' }}>Get In Touch</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-md)' }}>
                            Connect with any of our branches or our head office.
                        </p>

                        <div style={{ marginBottom: 'var(--spacing-sm)' }}>
                            <h4 style={{ color: 'var(--primary-color)' }}>Our Branches</h4>
                            <p>Northriding: 010 541 2414</p>
                            <p>Midrand: 010 541 2412</p>
                            <p>Rivonia: 010 541 2422</p>
                            <p>Pretoria: 010 541 2423</p>
                            <p>Rosebank: 010 541 2421</p>
                        </div>
                        <div style={{ marginBottom: 'var(--spacing-sm)' }}>
                            <h4 style={{ color: 'var(--primary-color)' }}>Head Office</h4>
                            <p>Homeworld Décor Centre South, 6 Rocky St, Strydompark, Randburg</p>
                            <p>info@evegroupsa.com</p>
                        </div>
                        <div style={{ marginBottom: 'var(--spacing-sm)' }}>
                            <h4 style={{ color: 'var(--primary-color)' }}>Hours</h4>
                            <p>Tue-Fri: 08:30 - 18:00</p>
                            <p>Sat: 08:30 - 16:00</p>
                            <p>Sun: 08:30 - 14:00</p>
                            <p>Mon: Closed</p>
                        </div>
                    </div>

                    <div style={{ flex: '1 1 400px', backgroundColor: 'var(--bg-subtle)', padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)' }}>
                        <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Send Us a Message</h3>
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
                                <option>Academy Course</option>
                                <option>Spa Appointment</option>
                                <option>Product Order</option>
                            </select>
                            <textarea
                                name="message"
                                rows="4"
                                placeholder="How can we help you?"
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
                                Send Message
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
