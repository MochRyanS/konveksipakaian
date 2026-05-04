import React, { useState } from 'react';
import { products, materials } from '../data/products';
import { calculatePrice, formatCurrency, getDiscountPercentage } from '../utils/helpers';
import './PriceCalculator.css';

const PriceCalculator: React.FC = () => {
    const [selectedProduct, setSelectedProduct] = useState<string>('');
    const [selectedMaterial, setSelectedMaterial] = useState<string>('');
    const [quantity, setQuantity] = useState<number>(24);

    const selectedProductData = products.find(p => p.id === Number.parseInt(selectedProduct));
    const selectedMaterialData = materials.find(m => m.id === Number.parseInt(selectedMaterial));

    const basePrice = selectedProductData
        ? Number.parseInt(selectedProductData.priceRange.replace(/[^\d]/g, ''))
        : 0;

    const materialMultiplier = selectedMaterialData?.priceMultiplier || 1;

    const totalPrice = selectedProduct && selectedMaterial
        ? calculatePrice(basePrice, quantity, materialMultiplier)
        : 0;

    const discount = getDiscountPercentage(quantity);
    const pricePerItem = quantity > 0 ? totalPrice / quantity : 0;

    return (
        <div className="price-calculator">
            <h3 className="calculator-title">Kalkulator Harga</h3>
            <p className="calculator-subtitle">Hitung estimasi biaya pemesanan Anda</p>

            <div className="calculator-form">
                <div className="form-group">
                    <label htmlFor="calc-product" className="form-label">Jenis Produk</label>
                    <select
                        id="calc-product"
                        value={selectedProduct}
                        onChange={(e) => setSelectedProduct(e.target.value)}
                        className="form-input form-select"
                    >
                        <option value="">Pilih produk</option>
                        {products.map(product => (
                            <option key={product.id} value={product.id}>{product.name}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="calc-material" className="form-label">Pilihan Bahan</label>
                    <select
                        id="calc-material"
                        value={selectedMaterial}
                        onChange={(e) => setSelectedMaterial(e.target.value)}
                        className="form-input form-select"
                    >
                        <option value="">Pilih bahan</option>
                        {materials.map(material => (
                            <option key={material.id} value={material.id}>{material.name}</option>
                        ))}
                    </select>
                    {selectedMaterialData && (
                        <p className="material-description">{selectedMaterialData.description}</p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="calc-quantity" className="form-label">Jumlah Pesanan (pcs)</label>
                    <input
                        type="range"
                        id="calc-quantity"
                        min="12"
                        max="500"
                        value={quantity}
                        onChange={(e) => setQuantity(Number.parseInt(e.target.value))}
                        className="range-input"
                    />
                    <div className="range-labels">
                        <span>12</span>
                        <span className="current-quantity">{quantity} pcs</span>
                        <span>500</span>
                    </div>
                    {discount > 0 && (
                        <p className="discount-badge">Diskon {discount}% untuk pembelian {quantity}+ pcs</p>
                    )}
                </div>

                {selectedProduct && selectedMaterial && (
                    <div className="price-result">
                        <div className="price-row">
                            <span>Harga per item:</span>
                            <span>{formatCurrency(pricePerItem)}</span>
                        </div>
                        <div className="price-row">
                            <span>Total harga:</span>
                            <span className="total-price">{formatCurrency(totalPrice)}</span>
                        </div>
                        <p className="price-note">*Harga estimasi, dapat berubah setelah konsultasi</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default PriceCalculator;