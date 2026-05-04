import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import './Products.css';

const Products: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
    const [filteredProducts, setFilteredProducts] = useState(products);

    useEffect(() => {
        const category = searchParams.get('category') || 'all';
        setActiveCategory(category);
        filterProducts(category);
    }, [searchParams]);

    const filterProducts = (category: string) => {
        if (category === 'all') {
            setFilteredProducts(products);
        } else {
            setFilteredProducts(products.filter(product => product.category === category));
        }
    };

    const handleCategoryChange = (categoryId: string) => {
        setActiveCategory(categoryId);
        setSearchParams(categoryId === 'all' ? {} : { category: categoryId });
        filterProducts(categoryId);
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
    }, [filteredProducts]);

    return (
        <div className="products-page">
            <div className="products-hero">
                <div className="container">
                    <h1 className="page-title fade-in">Produk Kami</h1>
                    <p className="page-subtitle fade-in">
                        Berbagai pilihan produk custom berkualitas premium untuk kebutuhan Anda
                    </p>
                </div>
            </div>

            <section className="section">
                <div className="container">
                    <div className="products-filter fade-in">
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

                    {filteredProducts.length > 0 ? (
                        <div className="products-grid">
                            {filteredProducts.map((product, index) => (
                                <div key={product.id} className={`fade-in stagger-${(index % 3) + 1}`}>
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-products fade-in">
                            <h3>Produk tidak ditemukan</h3>
                            <p>Coba pilih kategori lain atau kembali ke semua produk</p>
                            <button
                                className="btn btn-primary"
                                onClick={() => handleCategoryChange('all')}
                            >
                                Lihat Semua Produk
                            </button>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Products;