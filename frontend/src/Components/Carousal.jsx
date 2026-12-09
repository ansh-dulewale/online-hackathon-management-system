import { useState, useEffect } from 'react';
import Banner0 from '../assets/Images/Carousal/Banner0.webp';
import Banner1 from '../assets/Images/Carousal/Banner1.webp';
import Banner2 from '../assets/Images/Carousal/Banner2.webp';
import Banner3 from '../assets/Images/Carousal/Banner3.webp';

const banners = [
    Banner0,
    Banner1,
    Banner2,
    Banner3
]


function Carousal() {
    const [currentIndex, setCurrentIndex] = useState(0)



    const nextSlide = () => {
        setCurrentIndex(next => (next + 1) % banners.length)
    }

    const prevSlide = () => {
        setCurrentIndex(prev => (prev - 1 + banners.length) % banners.length)
    }

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(next => (next + 1) % banners.length)
        }, 5000)

        return () => {
            clearInterval(interval)
        }

    }, [banners.length])

    return (
        <div
            className="flex transition-transform duration-5000 ease-in-out"
            style={{
                transform: `translateX(-${currentIndex * 100}%)`
            }}
        >
            {banners.map((banner, index) => (
                <img
                    key={index}
                    src={banner}
                    alt={`Hackathon Banner ${index + 1}`}
                    className="w-full shrink-0"
                />
            ))}
            <div className="absolute left-5 right-5 top-1/2 flex justify-between">
                <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous banner"
                    className="btn btn-circle"
                >
                    ❮
                </button>

                <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next banner"
                    className="btn btn-circle"
                >
                    ❯
                </button>
            </div>
        </div >
    )
}

export default Carousal
