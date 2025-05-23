import React from 'react';
import { useLoaderData } from 'react-router';
import PlantCard from '../../components/PlantCard/PlantCard';
import { useState, useEffect } from 'react';
import HeroSlider from '../../components/Hero/HeroSlider';
import TopPlantCareMistakes from '../../components/TopPlantCareMistakes';
import Newsletter from '../../components/NewsLetter';

const Home = () => {
    const plants = useLoaderData();
    const [displayPlants, setDisplayPlants] = useState([]);

    useEffect(() => {
        console.log('Fetched Plants:', plants);  // Debug log
        if (plants && plants.length) {
            setDisplayPlants(plants.slice(0, 8)); // Slice the first 8 plants
        }
    }, [plants]);

    return (
        <>
            <HeroSlider />

            <div className="container flex flex-col justify-center p-4 mt-8 md:mt-14 mx-auto md:p-8">
                <h2 className="mb-12 text-4xl font-bold leading-none text-center sm:text-5xl">The best plant</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {
                        displayPlants?.map(plant => <PlantCard key={plant._id} plant={plant} />)
                    }
                </div>
            </div>

            <TopPlantCareMistakes />

            {/* Newsletter */}
            <Newsletter />
        </>
    );
};

export default Home;