import React, { useState, useEffect } from 'react';
import { portfolioItems, categories } from '../data/products';
import './Portfolio.css';

const Portfolio: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('all');
    const [filteredItems, setFilteredItems] = useState(portfolioItems);

    const filterItems = (category: string) => {
        if (category === 'all') {
            setFilteredItems(portfolioItems);
        } else {
            setFilteredItems(portfolioItems.filter(item => item.category === category));
        }
    };

    const handleCategoryChange = (categoryId: string) => {
        setActiveCategory(categoryId);
        filterItems(categoryId);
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
    }, [filteredItems]);

    return (
        <div className="portfolio-page">
            <div className="portfolio-hero">
                <div className="container">
                    <h1 className="page-title fade-in">Portofolio Kami</h1>
                    <p className="page-subtitle fade-in">
                        Lihat hasil karya kami yang telah digunakan oleh berbagai klien
                    </p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="portfolio-filter fade-in">
                        {categories.map(category => (
                            <button
                                key={category.id}
                                className={`filter-btn ${activeCategory === category.id ? 'active' : ''}`}
                                onClick={() => handleCategoryChange(category.id)}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>

                    {filteredItems.length > 0 ? (
                        <div className="portfolio-grid">
                            {filteredItems.map((item, index) => (
                                <div key={item.id} className={`portfolio-item fade-in stagger-${(index % 3) + 1}`}>
                                    <div className="portfolio-image-container">
                                        <img
                                            src={item.image}
                                            alt={item.title}
                                            className="portfolio-image"
                                            loading="lazy"
                                        />
                                        <div className="portfolio-overlay">
                                            <div className="portfolio-info">
                                                <h3>{item.title}</h3>
                                                <p className="portfolio-category">
                                                    {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                                                </p>
                                                <p className="portfolio-client">Klien: {item.client}</p>
                                                <p className="portfolio-description">{item.description}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-portfolio fade-in">
                            <h3>Portofolio tidak ditemukan</h3>
                            <p>Coba pilih kategori lain atau kembali ke semua portofolio</p>
                            <button
                                className="btn btn-primary"
                                onClick={() => handleCategoryChange('all')}
                            >
                                Lihat Semua Portofolio
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Portfolio;