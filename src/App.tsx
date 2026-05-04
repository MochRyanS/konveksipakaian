import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './Pages/Home';
import Products from './Pages/Products';
import Portfolio from './Pages/Portfolio';
import About from './Pages/About';
import Contact from './Pages/Contact';
import './styles/global.css';
import './styles/animations.css';

const App: React.FC = () => {
    useEffect(() => {
        // Update document title
        document.title = 'KonveksiPro - Jasa Pembuatan Pakaian Custom Berkualitas Premium';

        // Add meta description
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', 'KonveksiPro adalah mitra terpercaya untuk kebutuhan konveksi custom. Kami menyediakan kaos, hoodie, seragam, jaket, dan berbagai produk custom lainnya dengan kualitas premium dan harga terjangkau.');
        }

        // Scroll to top on route change
        const handleScrollToTop = () => {
            window.scrollTo(0, 0);
        };

        globalThis.addEventListener('popstate', handleScrollToTop);

        return () => {
            globalThis.removeEventListener('popstate', handleScrollToTop);
        };
    }, []);

    return (
        <Router>
            <div className="app">
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/products" element={<Products />} />
                        <Route path="/portfolio" element={<Portfolio />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>
                <Footer />
                <WhatsAppButton />
            </div>
        </Router>
    );
};

export default App;