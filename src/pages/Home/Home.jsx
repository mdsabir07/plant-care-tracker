import React from 'react';
import { useLoaderData } from 'react-router';
import PlantCard from '../../components/PlantCard/PlantCard';
import { useState, useEffect } from 'react';
import HeroSlider from '../../components/Hero/HeroSlider';
import TopPlantCareMistakes from '../../components/TopPlantCareMistakes';
import Newsletter from '../../components/NewsLetter';
import { Tooltip } from 'react-tooltip'
import ToolTipWrap from '../../components/ToolTipWrap';
import DateFnsCard from '../../components/DateFnsCard';

const Home = () => {
    const plants = useLoaderData();
    const [displayPlants, setDisplayPlants] = useState([]);

    useEffect(() => {
        if (plants && plants.length) {
            setDisplayPlants(plants.slice(0, 8));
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

            <div className="flex flex-col justify-center items-center py-10">
                <h2 className="mb-12 text-4xl font-bold leading-none text-center sm:text-5xl">React tooltip and Date-Fns</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    <p className='text-center text-xl'>ToolTip <br />
                        <ToolTipWrap id="my-tooltip" />
                    </p>
                    <DateFnsCard title="ISO Format" date="2023-10-01" />
                    <DateFnsCard title="US Format - MM/DD/YYYY" date="10/01/2023" />
                </div>
                {/* <LottieAnim /> */}
            </div>
        </>
    );
};

export default Home;