import React from 'react';
import useSlider from '../hooks/useSlider';
import { testimonials } from '../data/products';
import './TestimonialSlider.css';

const TestimonialSlider: React.FC = () => {
    const { currentSlide, nextSlide, prevSlide, goToSlide } = useSlider({
        totalSlides: testimonials.length,
        autoSlideInterval: 7000
    });

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <span key={i} className={`star ${i < rating ? 'active' : ''}`}>★</span>
        ));
    };

    return (
        <div className="testimonial-slider">
            <div className="testimonial-track" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
                {testimonials.map((testimonial) => (
                    <div key={testimonial.id} className="testimonial-card">
                        <div className="testimonial-header">
                            <img src={testimonial.avatar} alt={testimonial.name} className="testimonial-avatar" loading="lazy" />
                            <div className="testimonial-info">
                                <h4 className="testimonial-name">{testimonial.name}</h4>
                                <p className="testimonial-role">{testimonial.role}, {testimonial.company}</p>
                            </div>
                        </div>
                        <div className="testimonial-rating">
                            {renderStars(testimonial.rating)}
                            <span className="testimonial-product">{testimonial.product}</span>
                        </div>
                        <p className="testimonial-comment">"{testimonial.comment}"</p>
                    </div>
                ))}
            </div>

            <div className="testimonial-controls">
                <button className="testimonial-nav" onClick={prevSlide} aria-label="Previous testimonial">❮</button>
                <div className="testimonial-dots">
                    {testimonials.map((_, index) => (
                        <div
                            key={index}
                            className={`testimonial-dot ${index === currentSlide ? 'active' : ''}`}
                            onClick={() => goToSlide(index)}
                        />
                    ))}
                </div>
                <button className="testimonial-nav" onClick={nextSlide} aria-label="Next testimonial">❯</button>
            </div>
        </div>
    );
};

export default TestimonialSlider;