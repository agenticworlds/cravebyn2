'use client';

import Image from 'next/image';
import styles from './menu.module.css';
import { useCart } from '@/context/CartContext';

const menuCategories = [
    // ... (rest of the menuCategories array remains the same)
    {
        name: 'Tiramisu',
        items: [
            { name: 'Traditional', price: '$3.00' },
            { name: 'Mango', price: '$3.50' },
            { name: 'Mango Rasmalai', price: '$4.00' },
            { name: 'Rasmalai', price: '$3.50' },
            { name: 'Raspberry', price: '$3.50' },
        ]
    },
    {
        name: 'Tres Leches',
        items: [
            { name: 'Jamun', price: '$3.50' },
            { name: 'Rasagulla', price: '$4.00' },
            { name: 'Mango', price: '$3.50' },
            { name: 'Lemon', price: '$3.50' },
            { name: 'Rose', price: '$3.00' },
            { name: 'Pistachio', price: '$3.50' },
            { name: 'Coconut', price: '$3.50' },
            { name: 'Lemon', price: '$3.50' },
            { name: 'Cookies n Cream', price: '$3.50' },
        ]
    },
    {
        name: 'Ice Creams',
        items: [
            { name: 'Rose Kulfi', price: '$3.00' },
            { name: 'Gulab Jamun', price: '$3.00' },
            { name: 'Rasmalai', price: '$3.50' },
            { name: 'Gajar Halwa', price: '$3.50' },
            { name: 'Paan', price: '$3.50' },
            { name: 'Mango', price: '$3.00' },
            { name: 'Tutti Frutti', price: '$3.00' },
            { name: 'Cassatta', price: '$4.00' },
            { name: 'Apricot', price: '$3.50' },
            { name: 'Pistachio', price: '$3.50' },
            { name: 'Biscoff', price: '$3.00' },
            { name: 'Pecan Pie', price: '$3.50' },
            { name: 'Cinnamon Roll', price: '$3.50' },
            { name: 'Pina Colada', price: '$3.50' },
            { name: 'Blueberry', price: '$3.00' },
            { name: 'Birthday Cake', price: '$3.00' },
            { name: 'Avocado', price: '$3.50' },
        ]
    },
    {
        name: 'Speciality Shooters',
        items: [
            { name: 'Kova Jamun', price: '$3.00' },
            { name: 'Cup Jamun', price: '$3.00' },
            { name: 'Custard Jamun', price: '$3.00' },
            { name: 'Mango Parfait', price: '$3.50' },
            { name: 'Mango Panacotta', price: '$3.50' },
            { name: 'Mango Coconut Chia Seed', price: '$3.50' },
            { name: 'Mango Sago', price: '$3.00' },
            { name: 'Strawberry Sago', price: '$3.50' },
            { name: 'Coconut Sago', price: '$3.00' },
            { name: 'Custard Rasagulla', price: '$3.00' },
            { name: 'Fruit Tarts', price: '$3.00' },
            { name: 'Fruit / Semiya Custard', price: '$3.50' },
            { name: 'Dessert Pizza', price: '$3.50' },
            { name: 'Cookie Pizza', price: '$3.00' },
            { name: 'Apple Oats Crisp', price: '$3.00' },
            { name: 'Dump Cake', price: '$3.50' },
            { name: 'Strawberry Pretzel Salad', price: '$3.50' },
            { name: 'Apricot Delight', price: '$3.50' },
            { name: 'Arabian Bread Pudding', price: '$3.00' },
            { name: 'Halwa Varities', price: '$3.00' },
            { name: 'Shahi Ka Tukda', price: '$3.00' },
        ]
    },
    {
        name: 'Cheesecakes',
        items: [
            { name: 'Jamun', price: '$3.00' },
            { name: 'Mango', price: '$3.00' },
            { name: 'Gajar Halwa', price: '$3.50' },
            { name: 'Mithai', price: '$4.00' },
            { name: 'Rasmalai', price: '$3.50' },
            { name: 'Biscoff', price: '$3.00' },
            { name: 'Strawberry', price: '$3.00' },
            { name: 'Blueberry', price: '$3.00' },
            { name: 'Cherry', price: '$3.00' },
            { name: 'Oreo', price: '$3.00' },
            { name: 'Brownie', price: '$3.00' },
            { name: 'Pistachio', price: '$3.00' },
            { name: 'Lemon', price: '$3.50' },
            { name: 'Cinnamon', price: '$3.50' },
            { name: 'Salted Caramel', price: '$3.50' },
        ]
    }
];

export default function MenuPage() {
    const { addToCart } = useCart();

    return (
        <div className={styles.menuPage}>
            <section className={styles.heroSection}>
                <div className="container">
                    <h1 className={styles.pageTitle}>Our Fusion Menu</h1>
                    <p className={styles.pageSubtitle}>A symphony of flavors handcrafted for your indulgence.</p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container">
                    <div className={styles.menuGrid}>
                        {menuCategories.map((category, idx) => (
                            <div key={idx} className={styles.categoryCard}>
                                <h2 className={styles.categoryName}>{category.name}</h2>
                                <div className={styles.itemList}>
                                    {category.items.map((item, i) => (
                                        <div key={i} className={styles.menuItem}>
                                            <div className={styles.itemMain}>
                                                <span className={styles.itemName}>{item.name}</span>
                                                <span className={styles.itemSeparator}></span>
                                                <span className={styles.itemPrice}>{item.price}</span>
                                            </div>
                                            <button
                                                className={styles.addBtn}
                                                onClick={() => addToCart({
                                                    id: `${category.name}-${item.name}`.toLowerCase().replace(/ /g, '-'),
                                                    name: `${category.name}: ${item.name}`,
                                                    price: parseFloat(item.price.replace('$', ''))
                                                })}
                                            >
                                                Add
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={styles.minimumOrder}>
                <div className="container">
                    <p>****** Minimum Order - 1 DOZEN *******</p>
                </div>
            </section>
        </div>
    );
}
