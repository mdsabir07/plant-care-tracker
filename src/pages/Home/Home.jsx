import React from 'react';
import { useLoaderData } from 'react-router';
import PlantCard from '../../components/PlantCard/PlantCard';
import { useState } from 'react';
import { useEffect } from 'react';

const Home = () => {
    const plants = useLoaderData();
    const [displayPlants, setDisplayPlants] = useState([]);

    useEffect(()=>{
        setDisplayPlants(plants.slice(0,8));
    },[plants])
    console.log(plants);
    return (
        <>
            <h1 className='min-h-screen flex items-center justify-center text-7xl clrPrimary font-bold'>Slider section</h1>

            <section className="dark:bg-gray-100 dark:text-gray-800">
                <div className="container flex flex-col justify-center p-4 mx-auto md:p-8">
                    <h2 className="mb-12 text-4xl font-bold leading-none text-center sm:text-5xl">The best plant</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {
                            displayPlants?.map(plant => <PlantCard key={plant._id} plant={plant}></PlantCard>)
                        }
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;