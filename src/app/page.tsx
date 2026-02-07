import Hero from "@/components/home/Hero";
import FeaturedMenu from "@/components/home/FeaturedMenu";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedMenu />

      <section className="section-padding" style={{ backgroundColor: 'var(--white)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
            <div style={{ position: 'relative', height: '500px', borderRadius: '40px', overflow: 'hidden' }}>
              <Image
                src="/images/festival-desserts.jpg"
                alt="Our Heritage"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Our Heritage, Your Craving</h2>
              <p style={{ fontSize: '1.1rem', opacity: 0.8, marginBottom: '2rem' }}>
                Born from a passion for both traditional Indian sweets and modern Western baking techniques,
                Crave By N brings you a unique fusion experience. Every dessert is a journey through flavors
                that are both familiar and excitingly new.
              </p>
              <Link href="/about" className="btn-primary">
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Stay Connected</h2>
          <p style={{ opacity: 0.8, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Follow our journey on social media for the latest dessert drops and festival specials.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '30px' }}>
            <a href="#" className="btn-primary" style={{ backgroundColor: '#E1306C' }}>Instagram</a>
            <a href="#" className="btn-primary" style={{ backgroundColor: '#25D366' }}>WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}
