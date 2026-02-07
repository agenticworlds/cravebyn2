'use client';

import { useState } from 'react';
import styles from './AIChat.module.css';

const AIChat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Namaste! I am the Crave Assistant. How can I help you find the perfect fusion dessert today?' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newMessages = [...messages, { role: 'user', content: input }];
        setMessages(newMessages);
        setInput('');

        // Mock response
        setTimeout(() => {
            setMessages([...newMessages, {
                role: 'assistant',
                content: 'That sounds like a great choice! Our Mango Rasmalai Tiramisu is a customer favorite. Would you like to see more details in the menu?'
            }]);
        }, 1000);
    };

    return (
        <div className={styles.wrapper}>
            {isOpen && (
                <div className={styles.chatWindow}>
                    <div className={styles.header}>
                        <h3>Crave AI Assistant</h3>
                        <button onClick={() => setIsOpen(false)}>×</button>
                    </div>
                    <div className={styles.messages}>
                        {messages.map((msg, i) => (
                            <div key={i} className={`${styles.message} ${styles[msg.role]}`}>
                                {msg.content}
                            </div>
                        ))}
                    </div>
                    <form className={styles.footer} onSubmit={handleSend}>
                        <input
                            type="text"
                            placeholder="Ask about our desserts..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button type="submit">Send</button>
                    </form>
                </div>
            )}
            <button className={styles.toggle} onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? 'Close' : 'Chat with AI'}
            </button>
        </div>
    );
};

export default AIChat;
