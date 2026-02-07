import Image from 'next/image';
import Link from 'next/link';
import styles from './FeaturedMenu.module.css';

const features = [
    {
        title: 'Mango Rasmalai Tiramisu',
        description: 'Our signature fusion dish layering fresh mango pulp with traditional Rasmalai cream.',
        image: '/images/tiramisu-menu.jpg'
    },
    {
        title: 'Gourmet Cakepops',
        description: 'Bite-sized delights available in a variety of Indian-inspired and classic flavors.',
        image: '/images/cakepops-menu.jpg'
    },
    {
        title: 'Artisan Tres Leches',
        description: 'Ultra-moist cake soaked in three kinds of milk with exotic saffron and cardamom notes.',
        image: '/images/tresleches-menu.jpg'
    }
];

const FeaturedMenu = () => {
    return (
        <section className="section-padding">
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.subtitle}>Taste the Fusion</h2>
                    <h2 className={styles.title}>Our Signature Creations</h2>
                </div>
                <div className={styles.grid}>
                    {features.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.imageBox}>
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    style={{ objectFit: 'cover' }}
                                />
                            </div>
                            <div className={styles.content}>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                                <Link href="/menu" className={styles.more}>
                                    Learn More
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
                <div className={styles.footer}>
                    <Link href="/menu" className="btn-primary">
                        View Full Menu
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FeaturedMenu;
