import React, { useEffect, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';

const PlantDetails = () => {

    const plants = useLoaderData();
    // const { id } = useParams();
    // const [plantDetails, setplantDetails] = useState([]);
    // const { _id, photo, plantName, healthStatus, Description, category, wateringFrequency, lastWateredDate, nextWateredDate, userName, userEmail } = singlePlant || {};
    // console.log(plantDetails);

    useEffect(() => {
        const plantTitle = "Plant Details - Plant Care Tracker";
        document.title = `${plantTitle} - Plant Care Tracker`;
        // const plantDetails = plants?.find(singlePlant => singlePlant._id === id);
        // setplantDetails(plantDetails);
    }, [])
    return (
        <div className="p-5 mx-auto sm:p-10 md:p-16 dark:bg-gray-100 dark:text-gray-800">
            <div className="flex flex-col max-w-3xl mx-auto overflow-hidden rounded">
                <img src={plants.photo} alt="" className="w-full h-60 sm:h-96 dark:bg-gray-500" />
                <div className="p-6 pb-12 m-4 mx-auto -mt-16 space-y-6 lg:max-w-2xl sm:px-10 sm:mx-12 lg:rounded-md dark:bg-gray-50">
                    <div className="space-y-2">
                        <h1 className='text-6xl font-bold'>{plants.plantName}</h1>
                        <p className="text-xs dark:text-gray-600">By
                            <a rel="noopener noreferrer" href="#" className="text-xs hover:underline">{plants.userName}</a>
                        </p>
                    </div>
                    <div className="dark:text-gray-800">
                        {plants.Description}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlantDetails;