import React from 'react';
import { Link } from 'react-router-dom';
import { generateWhatsAppLink } from '../utils/helpers';
import './Footer.css';

const Footer: React.FC = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link to="/" className="footer-logo">
                            <span className="logo-icon">✂️</span>
                            <span className="logo-text">Konveksi<span className="logo-accent">Pro</span></span>
                        </Link>
                        <p className="footer-description">
                            Mitra terpercaya untuk kebutuhan konveksi custom Anda. Kualitas premium, harga terjangkau, dan pengiriman tepat waktu.
                        </p>
                        <div className="footer-social">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                                📷
                            </a>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
                                📘
                            </a>
                            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="TikTok">
                                🎵
                            </a>
                            <a href={generateWhatsAppLink("Halo, saya ingin bertanya tentang jasa konveksi Anda")} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="WhatsApp">
                                💬
                            </a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading">Menu</h4>
                        <ul>
                            <li><Link to="/">Beranda</Link></li>
                            <li><Link to="/products">Produk</Link></li>
                            <li><Link to="/portfolio">Portofolio</Link></li>
                            <li><Link to="/about">Tentang Kami</Link></li>
                            <li><Link to="/contact">Kontak</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading">Produk</h4>
                        <ul>
                            <li><Link to="/products?category=kaos">Kaos Custom</Link></li>
                            <li><Link to="/products?category=hoodie">Hoodie Custom</Link></li>
                            <li><Link to="/products?category=seragam">Seragam Kerja</Link></li>
                            <li><Link to="/products?category=jaket">Jaket Custom</Link></li>
                            <li><Link to="/products?category=kemeja">Kemeja Custom</Link></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4 className="footer-heading">Kontak Kami</h4>
                        <div className="contact-item">
                            <span className="contact-icon">📍</span>
                            <p>Jl. Konveksi No. 123, Jakarta Selatan, Indonesia</p>
                        </div>
                        <div className="contact-item">
                            <span className="contact-icon">📞</span>
                            <p>+62 812-3456-7890</p>
                        </div>
                        <div className="contact-item">
                            <span className="contact-icon">✉️</span>
                            <p>info@konveksipro.com</p>
                        </div>
                        <div className="contact-item">
                            <span className="contact-icon">🕐</span>
                            <p>Senin - Sabtu: 08.00 - 17.00 WIB</p>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} KonveksiPro. All Rights Reserved.</p>
                    <p>Designed with ❤️ for Indonesian Businesses</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;