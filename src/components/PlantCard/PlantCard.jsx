import React from 'react';
import { Link } from 'react-router';

const PlantCard = ({ plant }) => {
    console.log('Plant Card Data:', plant); // Debug log
    const { _id, photo, plantName, category, healthStatus } = plant || {};
    return (
        <div className="max-w-xs rounded-md shadow-md relative">
            <span className='absolute right-5 top-5 rounded-sm px-2 bg-amber-300 font-medium' title='Health Status'>{healthStatus}</span>
            <img src={photo} alt="" className="object-cover object-center w-full rounded-t-md h-72" />
            <div className="flex flex-col justify-between p-3 space-y-3">
                <div className="space-y-2 flex justify-between gap-3">
                    <h2 className="text-xl font-semibold tracking-wide">{plantName}</h2>
                    <p className="clrPrimary font-semibold" title='Category'>{category}</p>
                </div>
                <Link to={`/plants/${_id}`} className="flex items-center justify-center w-full p-3 font-semibold tracking-wide rounded-md bg-clrPrimary">View Details</Link>
            </div>
        </div>
    );
};

export default PlantCard;
