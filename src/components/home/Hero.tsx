import Link from 'next/link';
import Image from 'next/image';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={`container ${styles.heroContainer}`}>
                <div className={styles.content}>
                    <h1 className={styles.title}>
                        The Art of <span className={styles.highlight}>Indo-fusion</span> Desserts
                    </h1>
                    <p className={styles.description}>
                        Experience the perfect blend of traditional Indian flavors and modern Western pastry. Handcrafted with love, shared for joy.
                    </p>
                    <div className={styles.cta}>
                        <Link href="/menu" className="btn-primary">
                            View Our Menu
                        </Link>
                        <Link href="/about" className={styles.secondaryBtn}>
                            Our Story
                        </Link>
                    </div>
                </div>
                <div className={styles.imageWrapper}>
                    <div className={styles.mainImage}>
                        <Image
                            src="/images/tiramisu-menu.jpg"
                            alt="Delicious Mango Rasmalai Tiramisu"
                            fill
                            style={{ objectFit: 'cover' }}
                            className={styles.img}
                            priority
                        />
                    </div>
                    <div className={styles.floatingCard}>
                        <span className={styles.tagLine}>Signature Dish</span>
                        <h3>Mango Rasmalai Tiramisu</h3>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
