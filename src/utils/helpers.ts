export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

export const generateWhatsAppLink = (message: string): string => {
    const phoneNumber = '6281234567890';
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
};

export const calculatePrice = (basePrice: number, quantity: number, materialMultiplier: number): number => {
    let price = basePrice * quantity * materialMultiplier;
    if (quantity >= 100) {
        price *= 0.85;
    } else if (quantity >= 50) {
        price *= 0.9;
    } else if (quantity >= 24) {
        price *= 0.95;
    }
    return Math.round(price);
};

export const scrollToSection = (elementId: string): void => {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};

export const getDiscountPercentage = (quantity: number): number => {
    if (quantity >= 100) return 15;
    if (quantity >= 50) return 10;
    if (quantity >= 24) return 5;
    return 0;
};