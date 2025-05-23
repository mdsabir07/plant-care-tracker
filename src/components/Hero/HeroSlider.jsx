import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const slides = [
    {
        id: 1,
        image: 'https://i.ibb.co/7xLZ6DbP/pexels-dothanhyb-5173850.jpg',
        title: 'Track Your Plants with Ease',
        description: 'Stay on top of watering, fertilizing, and sunlight schedules effortlessly.',
        buttonText: 'Start Tracking',
        buttonLink: '/plants/682d5e23d3349bdabdb72bc9',
    },
    {
        id: 2,
        image: 'https://i.ibb.co/Kch4scmK/Spider-Plant-4-2048x-9db66466-44cb-4db2-ac78-00b34a7699b5-5000x.webp',
        title: 'Never Miss a Watering Day',
        description: 'Smart reminders help you give your plants the care they deserve.',
        buttonText: 'Set Reminders',
        buttonLink: '/plants/682d6110d3349bdabdb72bcf',
    },
    {
        id: 3,
        image: 'https://i.ibb.co/mVwnrF07/pexels-psrvsky-pi-54155085-8600338.jpg',
        title: 'Grow Smarter, Not Harder',
        description: 'Get personalized tips and guides to help your plants thrive.',
        buttonText: 'Learn More',
        buttonLink: '/plants/682d5f40d3349bdabdb72bcc',
    },
];

const HeroSlider = () => {
    return (
        <div className="w-full h-[500px] md:h-[700px] relative">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                loop={true}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                navigation
                pagination={{ clickable: true }}
                className="w-full h-full"
            >
                {slides.map((slide) => (
                    <SwiperSlide key={slide.id}>
                        <div className="relative w-full h-full">
                            {/* Background Image */}
                            <img
                                src={slide.image}
                                alt={slide.title}
                                className="w-full h-full object-cover"
                            />

                            {/* Overlay Content */}
                            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4">
                                <h2 className="text-white text-4xl md:text-5xl font-bold mb-4">{slide.title}</h2>
                                <p className="text-white text-lg md:text-xl mb-6">{slide.description}</p>
                                <a
                                    href={slide.buttonLink}
                                    className="bg-[#00A63E] hover:bg-[#199123] text-white font-semibold py-3 px-6 rounded transition"
                                >
                                    {slide.buttonText}
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Custom styles for arrows and bullets */}
            <style>
                {`
                    .swiper-button-next,
                    .swiper-button-prev {
                        color: #00A63E;
                    }

                    .swiper-pagination-bullet {
                        background-color: #ccc;
                        opacity: 1;
                    }

                    .swiper-pagination-bullet-active {
                        background-color: #00A63E;
                    }
                `}
            </style>
        </div>
    );
};

export default HeroSlider;