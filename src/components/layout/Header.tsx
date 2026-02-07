'use client';

import Link from 'next/link';
import styles from './Header.module.css';
import { useCart } from '@/context/CartContext';

const Header = () => {
    const { totalItems, setIsOpen } = useCart();

    return (
        <header className={styles.header}>
            <div className={`container ${styles.headerContainer}`}>
                <Link href="/" className={styles.logo}>
                    Crave By N
                </Link>
                <nav className={styles.nav}>
                    <ul className={styles.navList}>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/menu">Menu</Link></li>
                        <li><Link href="/about">About</Link></li>
                        <li><Link href="/contact">Contact</Link></li>
                    </ul>
                </nav>
                <div className={styles.actions}>
                    <button className={styles.cartBtn} onClick={() => setIsOpen(true)}>
                        Cart ({totalItems})
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
