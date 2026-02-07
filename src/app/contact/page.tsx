export default function ContactPage() {
    return (
        <div className="contact-page">
            <section className="section-padding" style={{ backgroundColor: 'var(--foreground)', color: 'var(--white)', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '3.5rem', color: 'var(--secondary)' }}>Contact Us</h1>
                    <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>We&apos;d love to hear from you!</p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>
                        <div>
                            <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Get in Touch</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginBottom: '5px' }}>Phone</h3>
                                    <p style={{ fontSize: '1.5rem', fontWeight: '700' }}>603-568-6555</p>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginBottom: '5px' }}>Email</h3>
                                    <p style={{ fontSize: '1.5rem', fontWeight: '700' }}>cravebynk@gmail.com</p>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', marginBottom: '5px' }}>Follow Us</h3>
                                    <div style={{ display: 'flex', gap: '20px', marginTop: '10px' }}>
                                        <a href="#" style={{ fontSize: '1.1rem', fontWeight: '600', color: '#E1306C' }}>Instagram @cravebyn</a>
                                        <a href="#" style={{ fontSize: '1.1rem', fontWeight: '600', color: '#25D366' }}>WhatsApp</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div style={{ background: 'var(--white)', padding: '40px', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Send us a Message</h3>
                            <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                    <label style={{ fontWeight: '600' }}>Name</label>
                                    <input type="text" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--gray-light)', background: 'var(--gray-light)' }} placeholder="Your Name" />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                    <label style={{ fontWeight: '600' }}>Email</label>
                                    <input type="email" style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--gray-light)', background: 'var(--gray-light)' }} placeholder="Your Email" />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                                    <label style={{ fontWeight: '600' }}>Message</label>
                                    <textarea rows={4} style={{ padding: '12px', borderRadius: '10px', border: '1px solid var(--gray-light)', background: 'var(--gray-light)', resize: 'none' }} placeholder="How can we help?"></textarea>
                                </div>
                                <button type="button" className="btn-primary" style={{ width: '100%' }}>Send Message</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-padding" style={{ textAlign: 'center', backgroundColor: 'var(--secondary)', color: 'var(--foreground)' }}>
                <div className="container">
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Ready to Order?</h2>
                    <p style={{ marginBottom: '2rem' }}>Minimum order is 1 dozen. Call or message us to place your custom order.</p>
                    <a href="tel:6035686555" className="btn-primary">Call Now</a>
                </div>
            </section>
        </div>
    );
}
