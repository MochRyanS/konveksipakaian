import React, { useState, FormEvent } from 'react';
import { products, materials } from '../data/products';
import { generateWhatsAppLink, calculatePrice, formatCurrency, getDiscountPercentage } from '../utils/helpers';
import './OrderForm.css';

const OrderForm: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        product: '',
        material: '',
        quantity: '',
        notes: ''
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [priceEstimate, setPriceEstimate] = useState<number | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Clear error when user types
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }

        // Calculate price estimate if all required fields are filled
        if (name === 'product' || name === 'material' || name === 'quantity') {
            calculateEstimate({ ...formData, [name]: value });
        }
    };

    const calculateEstimate = (data: typeof formData) => {
        if (data.product && data.material && data.quantity) {
            const selectedProduct = products.find(p => p.id === parseInt(data.product));
            const selectedMaterial = materials.find(m => m.id === parseInt(data.material));

            if (selectedProduct && selectedMaterial) {
                const basePrice = parseInt(selectedProduct.priceRange.replace(/[^\d]/g, ''));
                const quantity = parseInt(data.quantity);
                const estimate = calculatePrice(basePrice, quantity, selectedMaterial.priceMultiplier);
                setPriceEstimate(estimate);
            }
        } else {
            setPriceEstimate(null);
        }
    };

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!formData.name.trim()) newErrors.name = 'Nama wajib diisi';
        if (!formData.product) newErrors.product = 'Pilih produk';
        if (!formData.material) newErrors.material = 'Pilih bahan';
        if (!formData.quantity) {
            newErrors.quantity = 'Jumlah wajib diisi';
        } else if (parseInt(formData.quantity) < 12) {
            newErrors.quantity = 'Minimal order 12 pcs';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (validateForm()) {
            const selectedProduct = products.find(p => p.id === parseInt(formData.product));
            const selectedMaterial = materials.find(m => m.id === parseInt(formData.material));

            const message = `Halo, saya ingin melakukan pemesanan:
      
Nama: ${formData.name}
Produk: ${selectedProduct?.name}
Bahan: ${selectedMaterial?.name}
Jumlah: ${formData.quantity} pcs
Estimasi Harga: ${priceEstimate ? formatCurrency(priceEstimate) : 'N/A'}
 ${formData.notes ? `Catatan: ${formData.notes}` : ''}`;

            window.open(generateWhatsAppLink(message), '_blank');
        }
    };

    return (
        <div className="order-form-container">
            <h3 className="order-form-title">Formulir Pemesanan</h3>
            <p className="order-form-subtitle">Isi form di bawah untuk mendapatkan estimasi harga</p>

            <form onSubmit={handleSubmit} className="order-form">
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
                        <label htmlFor="product" className="form-label">Jenis Produk</label>
                        <select
                            id="product"
                            name="product"
                            value={formData.product}
                            onChange={handleChange}
                            className={`form-input form-select ${errors.product ? 'error' : ''}`}
                        >
                            <option value="">Pilih produk</option>
                            {products.map(product => (
                                <option key={product.id} value={product.id}>{product.name}</option>
                            ))}
                        </select>
                        {errors.product && <p className="form-error">{errors.product}</p>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="material" className="form-label">Pilihan Bahan</label>
                        <select
                            id="material"
                            name="material"
                            value={formData.material}
                            onChange={handleChange}
                            className={`form-input form-select ${errors.material ? 'error' : ''}`}
                        >
                            <option value="">Pilih bahan</option>
                            {materials.map(material => (
                                <option key={material.id} value={material.id}>{material.name}</option>
                            ))}
                        </select>
                        {errors.material && <p className="form-error">{errors.material}</p>}
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="quantity" className="form-label">Jumlah Pesanan (pcs)</label>
                    <input
                        type="number"
                        id="quantity"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className={`form-input ${errors.quantity ? 'error' : ''}`}
                        placeholder="Minimal 12 pcs"
                        min="12"
                    />
                    {errors.quantity && <p className="form-error">{errors.quantity}</p>}
                    {formData.quantity && parseInt(formData.quantity) >= 12 && (
                        <p className="discount-info">
                            {getDiscountPercentage(parseInt(formData.quantity)) > 0
                                ? `Anda mendapat diskon ${getDiscountPercentage(parseInt(formData.quantity))}% untuk pembelian ${formData.quantity} pcs!`
                                : 'Diskon tersedia untuk pembelian 24+ pcs'}
                        </p>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="notes" className="form-label">Catatan Tambahan (Opsional)</label>
                    <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        className="form-input form-textarea"
                        placeholder="Deskripsi desain, ukuran, warna, dll."
                    />
                </div>

                {priceEstimate !== null && (
                    <div className="price-estimate">
                        <p className="estimate-label">Estimasi Harga:</p>
                        <p className="estimate-value">{formatCurrency(priceEstimate)}</p>
                        <p className="estimate-note">*Harga dapat berubah setelah konsultasi detail</p>
                    </div>
                )}

                <button type="submit" className="btn btn-whatsapp order-submit">
                    Kirim via WhatsApp
                </button>
            </form>
        </div>
    );
};

export default OrderForm;