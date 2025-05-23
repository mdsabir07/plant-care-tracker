import React, { useEffect } from 'react';
import { useLoaderData } from 'react-router';

const PlantDetails = () => {

    const plants = useLoaderData();
    // const [plantDetails, setplantDetails] = useState([]);
    const { _id, photo, plantName, healthStatus, Description, category, wateringFrequency, lastWateredDate, nextWateredDate, userName, careLevel } = plants || {};
    // console.log(plantDetails);

    useEffect(() => {
        document.title = `${plants.plantName} - Plant Care Tracker`;
    }, [])
    return (
        <div className="p-5 mx-auto sm:p-10 md:p-16 shadow-lg">
            <div className="flex flex-col max-w-3xl mx-auto overflow-hidden rounded">
                <img src={photo} alt={plantName} className="w-full h-60 object-cover sm:h-96" />
                <div className="p-4 pb-12 m-4 mx-auto mt-0 lg:-mt-16 shadow-xl space-y-3 lg:max-w-2xl sm:px-6 sm:mx-12 lg:rounded-md">
                    <div className="space-y-2">
                        <h1 className='text-4xl font-bold clrPrimary'>{plantName}</h1>
                        <p className="text-xs">By
                            <span className="text-xs clrPrimary font-semibold hover:underline"> {userName}</span>
                        </p>
                    </div>
                    <div className="">
                        {Description}
                    </div>
                    <div className='flex flex-col md:flex-row justify-between gap-3 border-t border-gray-200 pt-3 mt-4'>
                        <p className="">Category:
                            <strong className='clrPrimary'> {category}</strong>
                        </p>
                        <p className="">Health status:
                            <strong className='clrPrimary'> {healthStatus}</strong>
                        </p>
                    </div>
                    <div className='grid gap-4'>
                        {careLevel &&
                            <p className="">Care Level:
                                <strong className='clrPrimary'> {careLevel}</strong>
                            </p>
                        }
                        <p className="">Watering Frequency:
                            <strong className='clrPrimary'> {wateringFrequency}</strong>
                        </p>
                        <p className="">Last Watered Date:
                            <strong className='clrPrimary'> {lastWateredDate}</strong>
                        </p>
                        <p className="">Next Watered Date:
                            <strong className='clrPrimary'> {nextWateredDate}</strong>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlantDetails;