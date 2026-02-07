import styles from './Footer.module.css';
import Link from 'next/link';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                <div className={styles.info}>
                    <h3 className={styles.footerLogo}>Crave By N</h3>
                    <p>Indo-fusion desserts that celebrate tradition and innovation.</p>
                </div>
                <div className={styles.links}>
                    <h4>Quick Links</h4>
                    <ul>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/menu">Menu</Link></li>
                        <li><Link href="/about">About</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </div>
                <div className={styles.contact}>
                    <h4>Contact Us</h4>
                    <p>Phone: 603-568-6555</p>
                    <p>Email: cravebynk@gmail.com</p>
                </div>
                <div className={styles.social}>
                    <h4>Follow Us</h4>
                    <div className={styles.socialIcons}>
                        <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
                        <a href="#" target="_blank" rel="noopener noreferrer">WhatsApp</a>
                    </div>
                </div>
            </div>
            <div className={styles.bottom}>
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Crave By N. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
