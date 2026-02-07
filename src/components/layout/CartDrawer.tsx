'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import styles from './CartDrawer.module.css';
import Link from 'next/link';

const CartDrawer = () => {
    const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, isOpen, setIsOpen } = useCart();

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={() => setIsOpen(false)}>
            <div className={styles.drawer} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <h2>Your Cart ({totalItems})</h2>
                    <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>×</button>
                </div>

                <div className={styles.items}>
                    {cart.length === 0 ? (
                        <p className={styles.emptyMsg}>Your cart is empty.</p>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className={styles.item}>
                                <div className={styles.itemInfo}>
                                    <h3>{item.name}</h3>
                                    <p>${item.price.toFixed(2)} each</p>
                                </div>
                                <div className={styles.controls}>
                                    <div className={styles.quantity}>
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    </div>
                                    <button className={styles.remove} onClick={() => removeFromCart(item.id)}>Remove</button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div className={styles.footer}>
                        <div className={styles.total}>
                            <span>Total</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <p className={styles.minOrderNote}>Minimum order is 1 dozen items.</p>
                        <Link
                            href="/checkout"
                            className={`btn-primary ${styles.checkoutBtn}`}
                            onClick={() => setIsOpen(false)}
                        >
                            Checkout
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartDrawer;
