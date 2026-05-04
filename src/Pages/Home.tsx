import React, { useEffect } from 'react';
import Slider from '../components/Slider';
import ProductCard from '../components/ProductCard';
import TestimonialSlider from '../components/TestimonialSlider';
import OrderForm from '../components/OrderForm';
import PriceCalculator from '../components/PriceCalculator';
import DesignUpload from '../components/DesignUploud';
import { products, processSteps } from '../data/products';
import { generateWhatsAppLink, scrollToSection } from '../utils/helpers';
import './Home.css';

const Home: React.FC = () => {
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
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <Slider />
            </section>

            {/* Trust Section */}
            <section className="section trust-section">
                <div className="container">
                    <div className="section-title fade-in">
                        <h2>Kenapa Harus Kami?</h2>
                        <p>Kami bukan sekadar konveksi biasa. Kami mitra terpercaya untuk kebutuhan clothing custom Anda.</p>
                    </div>

                    <div className="trust-grid">
                        <div className="trust-card fade-in stagger-1">
                            <div className="trust-icon">🏆</div>
                            <h3>Pengalaman 10+ Tahun</h3>
                            <p>Berpengalaman melayani ribuan klien dari berbagai sektor dengan hasil yang memuaskan.</p>
                        </div>
                        <div className="trust-card fade-in stagger-2">
                            <div className="trust-icon">🧵</div>
                            <h3>Kualitas Bahan Premium</h3>
                            <p>Hanya menggunakan bahan berkualitas tinggi yang nyaman dan tahan lama.</p>
                        </div>
                        <div className="trust-card fade-in stagger-3">
                            <div className="trust-icon">⚡</div>
                            <h3>Produksi Cepat & Tepat Waktu</h3>
                            <p>Sistem produksi terorganisir dengan baik untuk memastikan deadline selalu terpenuhi.</p>
                        </div>
                        <div className="trust-card fade-in stagger-4">
                            <div className="trust-icon">💰</div>
                            <h3>Harga Kompetitif</h3>
                            <p>Harga bersaing dengan kualitas premium. Diskon khusus untuk order dalam jumlah besar.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Section */}
            <section className="section products-section">
                <div className="container">
                    <div className="section-title fade-in">
                        <h2>Produk Unggulan</h2>
                        <p>Berbagai pilihan produk custom yang bisa disesuaikan dengan kebutuhan Anda.</p>
                    </div>

                    <div className="products-grid">
                        {products.map((product, index) => (
                            <div key={product.id} className={`fade-in stagger-${index + 1}`}>
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="section process-section">
                <div className="container">
                    <div className="section-title fade-in">
                        <h2>Cara Order</h2>
                        <p>Proses pemesanan yang mudah dan transparan. Tanpa ribet, tanpa drama.</p>
                    </div>

                    <div className="process-timeline">
                        {processSteps.map((step, index) => (
                            <div key={step.id} className={`process-step fade-in stagger-${index + 1}`}>
                                <div className="step-number">{step.id}</div>
                                <div className="step-icon">{step.icon}</div>
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                                {index < processSteps.length - 1 && <div className="step-connector"></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Order Section */}
            <section className="section order-section" id="order-section">
                <div className="container">
                    <div className="order-grid">
                        <div className="fade-in slide-in-left">
                            <OrderForm />
                            <DesignUpload />
                        </div>
                        <div className="fade-in slide-in-right">
                            <PriceCalculator />
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="section testimonials-section">
                <div className="container">
                    <div className="section-title fade-in">
                        <h2>Apa Kata Mereka?</h2>
                        <p>Testimoni dari klien yang telah mempercayakan kebutuhan clothing mereka kepada kami.</p>
                    </div>

                    <div className="fade-in">
                        <TestimonialSlider />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section cta-section">
                <div className="container">
                    <div className="cta-content fade-in scale-in">
                        <h2>Siap Membuat Pakaian Custom Impian Anda?</h2>
                        <p>Konsultasikan kebutuhan Anda sekarang dan dapatkan penawaran terbaik dari tim kami.</p>
                        <div className="cta-actions">
                            <a
                                href={generateWhatsAppLink("Halo, saya ingin konsultasi tentang pemesanan pakaian custom")}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-whatsapp btn-lg"
                            >
                                💬 Chat via WhatsApp
                            </a>
                            <button
                                className="btn btn-outline btn-lg"
                                style={{ color: 'white', borderColor: 'white' }}
                                onClick={() => scrollToSection('order-section')}
                            >
                                📝 Isi Form Order
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;