import React from 'react';
import overWatering from '../assets/Overwatering.jpg';
import wrongLight from '../assets/wrong-light.jpg';
import wrongSoil from '../assets/wrong-soil.jpg';

const TopPlantCareMistakes = () => {
    const mistakes = [
        {
            title: "Overwatering",
            image: overWatering,
            description: "Overwatering is one of the most common mistakes. Ensure your plant's soil is dry before watering again."
        },
        {
            title: "Wrong Light Exposure",
            image: wrongLight,
            description: "Different plants have different light requirements. Make sure to place your plant in an appropriate spot."
        },
        {
            title: "Using the Wrong Soil",
            image: wrongSoil,
            description: "Choosing the wrong soil can suffocate the plant's roots. Always check the plant's specific soil needs."
        }
    ];

    return (
        <div className="container flex flex-col justify-center p-4 mx-auto md:p-8">
            <h2 className="mb-12 text-4xl font-bold leading-none text-center sm:text-5xl">Top Plant Care Mistakes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {mistakes.map((mistake, index) => (
                    <div key={index} className="p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <img
                            src={mistake.image}
                            alt={mistake.title}
                            className="w-full h-60 object-cover rounded-lg mb-4"
                        />
                        <h3 className="text-xl font-semibold clrPrimary">{mistake.title}</h3>
                        <p className="mt-2">{mistake.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TopPlantCareMistakes;