import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import heroImage1 from '../assets/hero.jpeg';
import heroImage2 from '../assets/hero2.jpeg';
import heroImage3 from '../assets/hero3.jpeg';
import heroImage4 from '../assets/hero4.jpeg';

function Hero() {
    const navigate = useNavigate();
    const [currentImage, setCurrentImage] = useState(0);

    const images = [heroImage1, heroImage2, heroImage3, heroImage4];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <>
            <div className="hero">
                <div className="hero-text">
                    <h1>Osimhe Provision Store</h1>
                    <p>Your one-stop shop for physical and digital products</p>
                    <button className="btn" onClick={() => navigate('/register')}>
                        Get Started
                    </button>
                </div>
                <div className="hero-image">
                    <img
                        src={images[currentImage]}
                        alt="Shopping"
                        className="slider-image"
                    />
                    <div className="slider-dots">
                        {images.map((_, index) => (
                            <span
                                key={index}
                                className={index === currentImage ? 'dot active' : 'dot'}
                                onClick={() => setCurrentImage(index)}
                            ></span>
                        ))}
                    </div>
                </div>
            </div>
            <footer className="footer">
                <p>© 2026 <span>Osimhe Provision Store</span>. All rights reserved.</p>
            </footer>
        </>
    );
}

export default Hero;