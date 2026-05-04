import React, { useEffect } from 'react';
import './About.css';

const About: React.FC = () => {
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
        <div className="about-page">
            <div className="about-hero">
                <div className="container">
                    <h1 className="page-title fade-in">Tentang Kami</h1>
                    <p className="page-subtitle fade-in">
                        Mengenal lebih dekat KonveksiPro, mitra terpercaya untuk kebutuhan clothing custom Anda
                    </p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="about-content">
                        <div className="about-image fade-in slide-in-left">
                            <img
                                src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                                alt="Tim KonveksiPro"
                                loading="lazy"
                            />
                        </div>
                        <div className="about-text fade-in slide-in-right">
                            <h2>Cerita Kami</h2>
                            <p>
                                KonveksiPro didirikan pada tahun 2012 dengan visi menjadi konveksi custom terpercaya di Indonesia. Bermula dari garasi kecil dengan 2 mesin jahit, kami terus berkembang berkat kepercayaan pelanggan yang terus bertambah.
                            </p>
                            <p>
                                Selama lebih dari 10 tahun, kami telah melayani ribuan klien dari berbagai sektor: UMKM, komunitas, sekolah, hingga perusahaan besar. Setiap produk yang kami hasilkan mencerminkan komitmen kami terhadap kualitas dan kepuasan pelanggan.
                            </p>
                            <p>
                                Hari ini, KonveksiPro telah memiliki pabrik dengan fasilitas modern, tim profesional yang berpengalaman, dan sistem produksi yang terorganisir untuk memastikan setiap pesanan diselesaikan dengan kualitas terbaik dan tepat waktu.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section vision-mission-section">
                <div className="container">
                    <div className="vision-mission-grid">
                        <div className="vision-card fade-in slide-in-left">
                            <div className="vm-icon">🔭</div>
                            <h2>Visi</h2>
                            <p>
                                Menjadi konveksi custom terdepan di Indonesia yang dikenal akan kualitas produk, inovasi desain, dan pelayanan terbaik yang mengutamakan kepuasan pelanggan.
                            </p>
                        </div>
                        <div className="mission-card fade-in slide-in-right">
                            <div className="vm-icon">🎯</div>
                            <h2>Misi</h2>
                            <ul>
                                <li>Menyediakan produk clothing custom dengan kualitas premium namun harga terjangkau</li>
                                <li>Menggunakan bahan-bahan berkualitas tinggi yang nyaman dan tahan lama</li>
                                <li>Mengutamakan inovasi dalam desain dan teknologi produksi</li>
                                <li>Membangun hubungan jangka panjang dengan pelanggan berdasarkan kepercayaan</li>
                                <li>Berkontribusi pada pertumbuhan UMKM di Indonesia</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section values-section">
                <div className="container">
                    <div className="section-title fade-in">
                        <h2>Nilai-Nilai Kami</h2>
                        <p>Prinsip yang kami pegang teguh dalam setiap aspek bisnis kami</p>
                    </div>

                    <div className="values-grid">
                        <div className="value-card fade-in stagger-1">
                            <div className="value-icon">💎</div>
                            <h3>Kualitas Tanpa Kompromi</h3>
                            <p>Kami tidak pernah mengorbankan kualitas untuk mengejar keuntungan sesaat. Setiap produk melewati quality control ketat.</p>
                        </div>
                        <div className="value-card fade-in stagger-2">
                            <div className="value-icon">🤝</div>
                            <h3>Kepercayaan & Transparansi</h3>
                            <p>Kami membangun hubungan dengan pelanggan berdasarkan kejujuran dan transparansi dalam setiap proses.</p>
                        </div>
                        <div className="value-card fade-in stagger-3">
                            <div className="value-icon">🚀</div>
                            <h3>Inovasi Berkelanjutan</h3>
                            <p>Kami terus belajar dan berinovasi untuk memberikan produk dan layanan yang lebih baik dari hari ke hari.</p>
                        </div>
                        <div className="value-card fade-in stagger-4">
                            <div className="value-icon">⏱️</div>
                            <h3>Tepat Waktu</h3>
                            <p>Kami memahami pentingnya deadline bagi pelanggan. Sistem produksi kami dirancang untuk memastikan ketepatan waktu.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section team-section">
                <div className="container">
                    <div className="section-title fade-in">
                        <h2>Tim Kami</h2>
                        <p>Orang-orang hebat di balik KonveksiPro</p>
                    </div>

                    <div className="team-grid">
                        <div className="team-card fade-in stagger-1">
                            <div className="team-image-container">
                                <img
                                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                                    alt="CEO"
                                    className="team-image"
                                    loading="lazy"
                                />
                            </div>
                            <h3>Budi Santoso</h3>
                            <p className="team-role">CEO & Founder</p>
                        </div>
                        <div className="team-card fade-in stagger-2">
                            <div className="team-image-container">
                                <img
                                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                                    alt="COO"
                                    className="team-image"
                                    loading="lazy"
                                />
                            </div>
                            <h3>Siti Rahayu</h3>
                            <p className="team-role">COO</p>
                        </div>
                        <div className="team-card fade-in stagger-3">
                            <div className="team-image-container">
                                <img
                                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                                    alt="Head of Production"
                                    className="team-image"
                                    loading="lazy"
                                />
                            </div>
                            <h3>Ahmad Fauzi</h3>
                            <p className="team-role">Head of Production</p>
                        </div>
                        <div className="team-card fade-in stagger-4">
                            <div className="team-image-container">
                                <img
                                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
                                    alt="Head of Design"
                                    className="team-image"
                                    loading="lazy"
                                />
                            </div>
                            <h3>Diana Putri</h3>
                            <p className="team-role">Head of Design</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;