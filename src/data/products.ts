export interface Product {
    id: number;
    name: string;
    category: string;
    description: string;
    priceRange: string;
    image: string;
    features: string[];
}

export interface Testimonial {
    id: number;
    name: string;
    role: string;
    company: string;
    avatar: string;
    rating: number;
    comment: string;
    product: string;
}

export interface PortfolioItem {
    id: number;
    title: string;
    category: string;
    image: string;
    client: string;
    description: string;
}

export interface ProcessStep {
    id: number;
    title: string;
    description: string;
    icon: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "Kaos Custom",
        category: "kaos",
        description: "Kaos berkualitas premium dengan berbagai pilihan bahan dan desain custom sesuai kebutuhan Anda.",
        priceRange: "Rp 45.000 - Rp 85.000",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
        features: ["Cotton Combed 20s/24s/30s", "Sablon Digital/Plastisol/DTF", "Ukuran S-XXXL", "Minimal 24 pcs"]
    },
    {
        id: 2,
        name: "Hoodie Custom",
        category: "hoodie",
        description: "Hoodie tebal dan nyaman dengan desain eksklusif untuk komunitas atau brand Anda.",
        priceRange: "Rp 95.000 - Rp 150.000",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
        features: ["Fleece/Cotton Tiger", "Sablon/Bordir", "Ukuran M-XXXL", "Minimal 12 pcs"]
    },
    {
        id: 3,
        name: "Seragam Kerja",
        category: "seragam",
        description: "Seragam kerja profesional yang nyaman dipakai sehari-hari.",
        priceRange: "Rp 85.000 - Rp 150.000",
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
        features: ["Oxford/Twill", "Bordir logo", "Ukuran S-XXXL", "Minimal 24 pcs"]
    },
    {
        id: 4,
        name: "Jaket Custom",
        category: "jaket",
        description: "Jaket dengan desain unik dan bahan berkualitas.",
        priceRange: "Rp 90.000 - Rp 180.000",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
        features: ["Parasut/Taslan/Fleece", "Sablon/Bordir", "Ukuran M-XXXL", "Minimal 12 pcs"]
    },
    {
        id: 5,
        name: "Kemeja Custom",
        category: "kemeja",
        description: "Kemeja berkualitas untuk acara formal maupun kasual.",
        priceRange: "Rp 75.000 - Rp 130.000",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",
        features: ["Oxford/Chambray", "Bordir logo", "Ukuran S-XXXL", "Minimal 24 pcs"]
    },
    {
        id: 6,
        name: "Polo Shirt",
        category: "polo",
        description: "Polo shirt elegan untuk seragam kantor atau event.",
        priceRange: "Rp 65.000 - Rp 120.000",
        image: "https://images.unsplash.com/photo-1625910513413-5fc421e0a06c?w=800&q=80",
        features: ["Lacoste CVC/Cotton", "Bordir logo", "Ukuran S-XXXL", "Minimal 24 pcs"]
    }
];

export const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Ahmad Fauzi",
        role: "CEO",
        company: "PT Maju Bersama",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
        rating: 5,
        comment: "Kami sudah bekerja sama selama 3 tahun. Kualitasnya konsisten bagus dan pengiriman selalu tepat waktu.",
        product: "Seragam Kerja"
    },
    {
        id: 2,
        name: "Siti Nurhaliza",
        role: "Ketua Panitia",
        company: "EO Nusantara",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
        rating: 5,
        comment: "Untuk event 1000+ orang, Konveksi Pro mampu menyelesaikan kaos dengan sablon yang sangat baik.",
        product: "Kaos Event"
    },
    {
        id: 3,
        name: "Budi Santoso",
        role: "Ketua Komunitas",
        company: "Riders Club ID",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
        rating: 4,
        comment: "Jaket komunitas kami jadi sangat keren dengan bordir logo yang detail dan bahan yang tebal.",
        product: "Jaket Komunitas"
    },
    {
        id: 4,
        name: "Diana Putri",
        role: "Kepala Sekolah",
        company: "SMA Negeri 1 Jakarta",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
        rating: 5,
        comment: "Seragam sekolah sangat berkualitas dan tahan lama. Warna tidak mudah pudar.",
        product: "Seragam Sekolah"
    }
];

export const portfolioItems: PortfolioItem[] = [
    {
        id: 1,
        title: "Seragam PT Maju Jaya",
        category: "seragam",
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
        client: "PT Maju Jaya",
        description: "Seragam kerja formal dengan bahan oxford premium."
    },
    {
        id: 2,
        title: "Kaos Event Marathon",
        category: "kaos",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
        client: "Panitia Marathon Jakarta",
        description: "Kaos event dengan sablon DTF berkualitas tinggi."
    },
    {
        id: 3,
        title: "Hoodie Komunitas Gamer",
        category: "hoodie",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
        client: "Gamer Community ID",
        description: "Hoodie dengan desain gaming eksklusif."
    },
    {
        id: 4,
        title: "Jaket Touring Harley",
        category: "jaket",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
        client: "Harley Owners Group",
        description: "Jaket touring premium dengan bahan tahan air."
    },
    {
        id: 5,
        title: "Kemeja Hotel Bintang 5",
        category: "kemeja",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",
        client: "Grand Luxury Hotel",
        description: "Kemeja formal dengan detail jahitan rapi."
    },
    {
        id: 6,
        title: "Polo Shirt Tim Futsal",
        category: "polo",
        image: "https://images.unsplash.com/photo-1625910513413-5fc421e0a06c?w=800&q=80",
        client: "Futsal Club Jakarta",
        description: "Polo shirt dengan bahan dry-fit."
    }
];

export const processSteps: ProcessStep[] = [
    { id: 1, title: "Pilih Produk", description: "Tentukan jenis produk yang Anda butuhkan.", icon: "👗" },
    { id: 2, title: "Konsultasi Desain", description: "Diskusikan desain dan detail lainnya.", icon: "🎨" },
    { id: 3, title: "Produksi", description: "Quality control ketat untuk kualitas terbaik.", icon: "🏭" },
    { id: 4, title: "Pengiriman", description: "Packaging aman ke seluruh Indonesia.", icon: "🚚" }
];

export const categories = [
    { id: "all", name: "Semua" },
    { id: "kaos", name: "Kaos" },
    { id: "hoodie", name: "Hoodie" },
    { id: "seragam", name: "Seragam" },
    { id: "jaket", name: "Jaket" },
    { id: "kemeja", name: "Kemeja" },
    { id: "polo", name: "Polo Shirt" }
];

export const materials = [
    { id: 1, name: "Cotton Combed 20s", description: "Bahan kaos standar, nyaman", priceMultiplier: 1.0 },
    { id: 2, name: "Cotton Combed 24s", description: "Lebih halus dan lembut", priceMultiplier: 1.1 },
    { id: 3, name: "Cotton Combed 30s", description: "Premium, sangat halus", priceMultiplier: 1.2 },
    { id: 4, name: "Cotton Bamboo", description: "Eco-friendly, anti bakteri", priceMultiplier: 1.3 },
    { id: 5, name: "Polyester", description: "Sintetis, tahan lama", priceMultiplier: 0.9 },
    { id: 6, name: "Fleece", description: "Tebal dan hangat", priceMultiplier: 1.5 }
];