import React from 'react';
import { generateWhatsAppLink } from '../utils/helpers';
import './WhatsAppButton.css';

const WhatsAppButton: React.FC = () => {
    const message = "Halo, saya tertarik dengan jasa konveksi Anda";

    return (
        <a
            href={generateWhatsAppLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-float"
            aria-label="Chat via WhatsApp"
        >
            <div className="whatsapp-icon">💬</div>
            <div className="whatsapp-text">Chat Kami</div>
        </a>
    );
};

export default WhatsAppButton;