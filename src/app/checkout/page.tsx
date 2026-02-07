'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import styles from './checkout.module.css';
import Link from 'next/link';
import { sendToGoogleSheets, getWhatsAppUrl } from '@/lib/orderActions';

export default function CheckoutPage() {
    const { cart, totalPrice, clearCart } = useCart();
    const [isOrdered, setIsOrdered] = useState(false);
    const [whatsappUrl, setWhatsappUrl] = useState('');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePlaceOrder = async () => {
        if (!formData.name || !formData.phone || !formData.date || !formData.email) {
            alert('Please fill in your name, email, phone number, and preferred date.');
            return;
        }

        setIsSubmitting(true);

        const orderData = {
            customerName: formData.name,
            email: formData.email,
            phone: formData.phone,
            date: formData.date,
            items: cart,
            total: totalPrice * 1.08 // including tax
        };

        const url = getWhatsAppUrl(orderData);
        setWhatsappUrl(url);

        // 1. Send to Google Sheets (Will work if URL is set in env)
        await sendToGoogleSheets(orderData);

        // 2. Try redirect (might be blocked)
        window.open(url, '_blank');

        setIsOrdered(true);
        clearCart();
        setIsSubmitting(false);
    };

    if (isOrdered) {
        return (
            <div className={`container section-padding ${styles.success}`}>
                <div className={styles.successCard}>
                    <h1>Namaste! Order Received.</h1>
                    <p>Your order for Crave By N fusion desserts has been placed successfully.</p>

                    <div className={styles.whatsappAction}>
                        <p className={styles.actionNote}>Please click the button below to send your order details to us via WhatsApp for confirmation.</p>
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`btn-primary ${styles.whatsappBtn}`}
                        >
                            Send Order to WhatsApp
                        </a>
                    </div>

                    <p style={{ marginTop: '2rem', fontSize: '0.9rem', opacity: 0.7 }}>Order reference: #CRAVE-{Math.floor(Math.random() * 10000)}</p>
                    <Link href="/" className={styles.backHome}>Return Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container section-padding">
            <h1 className={styles.title}>Checkout</h1>

            <div className={styles.checkoutGrid}>
                <div className={styles.formSection}>
                    <div className={styles.card}>
                        <h3>Contact Information</h3>
                        <form className={styles.form}>
                            <div className={styles.inputGroup}>
                                <label>Full Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className={styles.inputGroup}>
                                <label>Phone *</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="603-555-0123"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </form>
                    </div>

                    <div className={styles.card}>
                        <h3>Delivery/Pickup Details</h3>
                        <p className={styles.note}>Pickup currently available in Concord, NH. We will contact you for custom delivery requests.</p>
                        <div className={styles.inputGroup}>
                            <label>Preferred Date *</label>
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleInputChange}
                                required
                            />
                        </div>
                    </div>

                    <div className={styles.card}>
                        <h3>Payment Method (Mocked)</h3>
                        <div className={styles.paymentMock}>
                            <div className={styles.squareLogo}>Square</div>
                            <p>Secure payment processed by Square</p>
                        </div>
                    </div>
                </div>

                <div className={styles.summarySection}>
                    <div className={styles.summaryCard}>
                        <h3>Order Summary</h3>
                        <div className={styles.summaryItems}>
                            {cart.map((item) => (
                                <div key={item.id} className={styles.summaryItem}>
                                    <span>{item.name} x {item.quantity}</span>
                                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className={styles.totalLine}>
                            <span>Subtotal</span>
                            <span>${totalPrice.toFixed(2)}</span>
                        </div>
                        <div className={styles.totalLine}>
                            <span>Tax (8%)</span>
                            <span>${(totalPrice * 0.08).toFixed(2)}</span>
                        </div>
                        <div className={`${styles.totalLine} ${styles.grandTotal}`}>
                            <span>Total</span>
                            <span>${(totalPrice * 1.08).toFixed(2)}</span>
                        </div>
                        <button
                            className={`btn-primary ${styles.orderBtn}`}
                            onClick={handlePlaceOrder}
                            disabled={cart.length === 0 || isSubmitting}
                        >
                            {isSubmitting ? 'Processing...' : 'Place Order & Send WhatsApp'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
