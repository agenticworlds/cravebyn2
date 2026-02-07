import { CartItem } from '@/context/CartContext';

interface OrderData {
    customerName: string;
    email: string;
    phone: string;
    date: string;
    items: CartItem[];
    total: number;
}

export const sendToGoogleSheets = async (order: OrderData) => {
    // This URL will be provided by the user after setting up the Apps Script
    const WEBHOOK_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK;

    if (!WEBHOOK_URL) {
        console.warn('Google Sheets Webhook URL not configured. Order added to console instead.');
        console.log('Order Details:', order);
        return true;
    }

    try {
        const response = await fetch(WEBHOOK_URL, {
            method: 'POST',
            mode: 'no-cors', // Apps Script web apps often require no-cors for simple posts
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                ...order,
                itemsFormatted: order.items.map(i => `${i.name} (${i.quantity})`).join(', ')
            }),
        });
        return true;
    } catch (error) {
        console.error('Error sending order to Google Sheets:', error);
        return false;
    }
};

export const getWhatsAppUrl = (order: OrderData) => {
    const businessPhone = '6035686555'; // Crave By N Business Phone
    const itemsText = order.items
        .map(item => `• ${item.name} x ${item.quantity} ($${(item.price * item.quantity).toFixed(2)})`)
        .join('%0A');

    const text = `*New Order from Crave By N website*%0A%0A` +
        `*Customer:* ${order.customerName}%0A` +
        `*Phone:* ${order.phone}%0A` +
        `*Pickup Date:* ${order.date}%0A%0A` +
        `*Items:*%0A${itemsText}%0A%0A` +
        `*Total:* $${order.total.toFixed(2)}%0A%0A` +
        `_Thank you for your order!_`;

    return `https://wa.me/${businessPhone}?text=${text}`;
};
