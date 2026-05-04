import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../data/products';
import { generateWhatsAppLink } from '../utils/helpers';
import './ProductCard.css';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const whatsappMessage = `Halo, saya tertarik dengan ${product.name}. Bisa tolong jelaskan lebih detail?`;

    return (
        <div className="product-card hover-lift">
            <div className="product-image-container">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                />
                <div className="product-overlay">
                    <Link to={`/products?category=${product.category}`} className="btn btn-primary">
                        Lihat Detail
                    </Link>
                </div>
            </div>
            <div className="product-content">
                <span className="product-category">{product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
                <h3 className="product-title">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-features">
                    {product.features.slice(0, 2).map((feature, index) => (
                        <span key={index} className="product-feature">{feature}</span>
                    ))}
                </div>
                <div className="product-footer">
                    <span className="product-price">{product.priceRange}</span>
                    <a
                        href={generateWhatsAppLink(whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp btn-sm"
                    >
                        Pesan
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;