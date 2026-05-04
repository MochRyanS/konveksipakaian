import { useState, useEffect, useRef, useCallback } from 'react';

interface UseSliderProps {
    totalSlides: number;
    autoSlideInterval?: number;
}

const useSlider = ({ totalSlides, autoSlideInterval = 5000 }: UseSliderProps) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);

    const goToSlide = useCallback((index: number) => {
        if (isTransitioning) return;

        setIsTransitioning(true);
        setCurrentSlide(index);

        setTimeout(() => {
            setIsTransitioning(false);
        }, 500);
    }, [isTransitioning]);

    const nextSlide = useCallback(() => {
        goToSlide((currentSlide + 1) % totalSlides);
    }, [currentSlide, totalSlides, goToSlide]);

    const prevSlide = useCallback(() => {
        goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
    }, [currentSlide, totalSlides, goToSlide]);

    const toggleAutoSlide = useCallback(() => {
        setIsPlaying((prev: any) => !prev);
    }, []);

    useEffect(() => {
        if (isPlaying) {
            timeoutRef.current = setTimeout(() => {
                nextSlide();
            }, autoSlideInterval);
        }

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, [isPlaying, currentSlide, nextSlide, autoSlideInterval]);

    return {
        currentSlide,
        isPlaying,
        isTransitioning,
        nextSlide,
        prevSlide,
        goToSlide,
        toggleAutoSlide
    };
};

export default useSlider;