import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useSlider from '../hooks/useSlider';
import { products } from '../data/products';
import '../styles/slider.css';

const Slider: React.FC = () => {
    const featuredProducts = products.slice(0, 4);
    const { currentSlide, isPlaying, nextSlide, prevSlide, goToSlide, toggleAutoSlide } = useSlider({
        totalSlides: featuredProducts.length,
        autoSlideInterval: 5000
    });
    const navigate = useNavigate();

    const handleSlideClick = (category: string) => {
        navigate(`/products?category=${category}`);
    };

    return (
        <div
            className="slider-container"
            onMouseEnter={toggleAutoSlide}
            onMouseLeave={toggleAutoSlide}
        >
            <div className="slider-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {featuredProducts.map((product, index) => (
                    <div
                        key={product.id}
                        className={`slider-slide ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => handleSlideClick(product.category)}
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            className="slider-image"
                            loading="lazy"
                        />
                        <div className="slider-overlay">
                            <div className="slider-content">
                                <h2>{product.name} Berkualitas Premium</h2>
                                <p>{product.description}</p>
                                <div className="slider-actions">
                                    <Link to={`/products?category=${product.category}`} className="btn btn-primary">
                                        Pesan Sekarang
                                    </Link>
                                    <Link to="/products" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>
                                        Lihat Katalog
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="slider-nav prev" onClick={(e) => { e.stopPropagation(); prevSlide(); }} aria-label="Previous slide">
                ❮
            </button>
            <button className="slider-nav next" onClick={(e) => { e.stopPropagation(); nextSlide(); }} aria-label="Next slide">
                ❯
            </button>

            <div className="slider-dots">
                {featuredProducts.map((_, index) => (
                    <div
                        key={index}
                        className={`slider-dot ${index === currentSlide ? 'active' : ''}`}
                        onClick={(e) => { e.stopPropagation(); goToSlide(index); }}
                    />
                ))}
            </div>
        </div>
    );
};

export default Slider;