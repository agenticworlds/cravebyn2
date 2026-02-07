import Image from 'next/image';

export default function AboutPage() {
    return (
        <div className="about-page">
            <section className="section-padding" style={{ backgroundColor: 'var(--foreground)', color: 'var(--white)', textAlign: 'center' }}>
                <div className="container">
                    <h1 style={{ fontSize: '3.5rem', color: 'var(--secondary)' }}>Our Story</h1>
                    <p style={{ fontSize: '1.2rem', opacity: 0.8 }}>Fusion that feels like home.</p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Where Tradition Meets Innovation</h2>
                            <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem', lineHeight: '1.8' }}>
                                Crave By N was founded on the belief that the best desserts are those that tell a story.
                                Our journey began with a simple idea: what if we could take the beloved flavors of Indian sweets—the
                                creamy texture of Rasmalai, the deep aroma of cardamom, the golden sweetness of Gulab Jamun—and
                                reimagine them within the canvas of modern pastry?
                            </p>
                            <p style={{ marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.8' }}>
                                Each of our creations, from the signature Mango Rasmalai Tiramisu to our artisan Tres Leches,
                                is handcrafted using premium ingredients. We don&apos;t just make desserts; we create experiences
                                that bridge cultures and generations.
                            </p>
                        </div>
                        <div style={{ position: 'relative', height: '600px', borderRadius: '40px', overflow: 'hidden', transform: 'rotate(-2deg)', boxShadow: '20px 20px 60px rgba(0,0,0,0.1)' }}>
                            <Image
                                src="/images/full-menu.jpg"
                                alt="Our Craft"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
                        <div style={{ position: 'relative', height: '500px', borderRadius: '40px', overflow: 'hidden' }}>
                            <Image
                                src="/images/festivals-calendar.jpg"
                                alt="Festivals"
                                fill
                                style={{ objectFit: 'cover' }}
                            />
                        </div>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Celebrating Every Moment</h2>
                            <p style={{ marginBottom: '1.5rem', fontSize: '1.1rem', lineHeight: '1.8' }}>
                                Whether it&apos;s a wedding, a festival, or just a Tuesday craving, we believe every moment is worth
                                celebrating. Our dessert shooters and mini cakes are designed to be the highlight of your gatherings,
                                bringing people together through the universal language of sweetness.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
