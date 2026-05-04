import React, { useState, FormEvent, useEffect } from 'react';
import { generateWhatsAppLink } from '../utils/helpers';
import './Contact.css';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) newErrors.name = 'Nama wajib diisi';
        if (!formData.email.trim()) {
            newErrors.email = 'Email wajib diisi';
        } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            newErrors.email = 'Format email tidak valid';
        }
        if (!formData.phone.trim()) {
            newErrors.phone = 'Nomor telepon wajib diisi';
        } else if (!/^[0-9+]{10,15}$/.test(formData.phone.replace(/\s/g, ''))) {
            newErrors.phone = 'Format nomor telepon tidak valid';
        }
        if (!formData.subject) newErrors.subject = 'Pilih subjek';
        if (!formData.message.trim()) newErrors.message = 'Pesan wajib diisi';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (validateForm()) {
            const message = `Halo, saya ingin bertanya tentang:
      
Nama: ${formData.name}
Email: ${formData.email}
Telepon: ${formData.phone}
Subjek: ${formData.subject}
Pesan: ${formData.message}`;

            window.open(generateWhatsAppLink(message), '_blank');
            setIsSubmitted(true);

            // Reset form after 3 seconds
            setTimeout(() => {
                setIsSubmitted(false);
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    subject: '',
                    message: ''
                });
            }, 3000);
        }
    };

    useEffect(() => {
        // Animation observer
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        const elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
        elements.forEach(el => observer.observe(el));

        return () => {
            elements.forEach(el => observer.unobserve(el));
        };
    }, []);

    return (
        <div className="contact-page">
            <div className="contact-hero">
                <div className="container">
                    <h1 className="page-title fade-in">Hubungi Kami</h1>
                    <p className="page-subtitle fade-in">
                        Ada pertanyaan atau ingin konsultasi? Jangan ragu untuk menghubungi kami
                    </p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="contact-grid">
                        <div className="contact-info fade-in slide-in-left">
                            <h2>Informasi Kontak</h2>
                            <p className="contact-description">
                                Silakan hubungi kami melalui salah satu metode di bawah ini atau isi form di samping untuk mengirim pesan langsung.
                            </p>

                            <div className="contact-details">
                                <div className="contact-item">
                                    <div className="contact-icon">📍</div>
                                    <div>
                                        <h4>Alamat</h4>
                                        <p>Jl. Konveksi No. 123, Jakarta Selatan, Indonesia</p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">📞</div>
                                    <div>
                                        <h4>Telepon</h4>
                                        <p>+62 812-3456-7890</p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">✉️</div>
                                    <div>
                                        <h4>Email</h4>
                                        <p>info@konveksipro.com</p>
                                    </div>
                                </div>

                                <div className="contact-item">
                                    <div className="contact-icon">🕐</div>
                                    <div>
                                        <h4>Jam Operasional</h4>
                                        <p>Senin - Sabtu: 08.00 - 17.00 WIB</p>
                                    </div>
                                </div>
                            </div>

                            <div className="contact-social">
                                <h4>Ikuti Kami</h4>
                                <div className="social-links">
                                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link">
                                        📷 Instagram
                                    </a>
                                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-link">
                                        📘 Facebook
                                    </a>
                                    <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="social-link">
                                        🎵 TikTok
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="contact-form-container fade-in slide-in-right">
                            {isSubmitted ? (
                                <div className="success-message">
                                    <div className="success-icon">✅</div>
                                    <h3>Pesan Terkirim!</h3>
                                    <p>Terima kasih telah menghubungi kami. Tim kami akan segera merespons melalui WhatsApp.</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="contact-form">
                                    <h2>Kirim Pesan</h2>

                                    <div className="form-group">
                                        <label htmlFor="name" className="form-label">Nama Lengkap</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className={`form-input ${errors.name ? 'error' : ''}`}
                                            placeholder="Masukkan nama lengkap"
                                        />
                                        {errors.name && <p className="form-error">{errors.name}</p>}
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <label htmlFor="email" className="form-label">Email</label>
                                            <input
                                                type="email"
                                                id="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className={`form-input ${errors.email ? 'error' : ''}`}
                                                placeholder="email@contoh.com"
                                            />
                                            {errors.email && <p className="form-error">{errors.email}</p>}
                                        </div>

                                        <div className="form-group">
                                            <label htmlFor="phone" className="form-label">No. Telepon</label>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                className={`form-input ${errors.phone ? 'error' : ''}`}
                                                placeholder="08xxxxxxxxxx"
                                            />
                                            {errors.phone && <p className="form-error">{errors.phone}</p>}
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="subject" className="form-label">Subjek</label>
                                        <select
                                            id="subject"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            className={`form-input form-select ${errors.subject ? 'error' : ''}`}
                                        >
                                            <option value="">Pilih subjek</option>
                                            <option value="general">Pertanyaan Umum</option>
                                            <option value="order">Pemesanan Produk</option>
                                            <option value="quote">Permintaan Harga</option>
                                            <option value="complaint">Keluhan / Komplain</option>
                                            <option value="other">Lainnya</option>
                                        </select>
                                        {errors.subject && <p className="form-error">{errors.subject}</p>}
                                    </div>

                                    <div className="form-group">
                                        <label htmlFor="message" className="form-label">Pesan</label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className={`form-input form-textarea ${errors.message ? 'error' : ''}`}
                                            placeholder="Tulis pesan Anda di sini..."
                                            rows={5}
                                        />
                                        {errors.message && <p className="form-error">{errors.message}</p>}
                                    </div>

                                    <button type="submit" className="btn btn-primary contact-submit">
                                        Kirim Pesan via WhatsApp
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <section className="section map-section">
                <div className="container">
                    <div className="section-title fade-in">
                        <h2>Lokasi Kami</h2>
                        <p>Kunjungi workshop kami untuk konsultasi langsung</p>
                    </div>

                    <div className="map-container fade-in">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.290420870714!2d106.82710341476934!3d-6.229384995493371!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta!5e0!3m2!1sid!2sid!4v1623456789012!5m2!1sid!2sid"
                            width="100%"
                            height="450"
                            style={{ border: 0, borderRadius: 'var(--border-radius-lg)' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Lokasi KonveksiPro"
                        ></iframe>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;