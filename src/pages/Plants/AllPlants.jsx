import React from 'react';
import { FaEye } from "react-icons/fa";
import { Link, useLoaderData } from 'react-router';

const AllPlants = () => {
    const plants = useLoaderData();

    const handleSortChange = (sortBy) => {
        const url = new URL(window.location);
        url.searchParams.set('sortBy', sortBy); 
        window.history.pushState({}, '', url); 
    };

    return (
        <div className="container flex flex-col justify-center p-4 mx-auto md:p-8">
            <h2 className="mt-6 md:mt-10 mb-6 md:mb-12 text-4xl font-bold leading-none text-center sm:text-5xl">All plants : <span className='clrPrimary'>{plants?.length}</span></h2>
            <select onChange={(e) => handleSortChange(e.target.value)}>
                <option value="">Sort By</option>
                <option value="nextWateredDate">Next Watering Date</option>
                <option value="careLevel">Care Level</option>
            </select>

            <div className="overflow-x-auto">
                <table className="table w-full p-6 text-xs text-left whitespace-nowrap">
                    <thead>
                        <tr className="bg-clrPrimary text-white text-base border-1 border-[#6EA820]">
                            <th className="p-3">No.</th>
                            <th className="p-3">Photo</th>
                            <th className="p-3">Plant Name</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Care Level</th>
                            <th className="p-3">Watering Frequency</th>
                            <th className="p-3">Health Status</th>
                            <th className="p-3">
                                <span className="sr-only">View details</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody className="border-b">
                        {
                            plants?.map((plant, index) =>
                                <tr key={plant._id} className='border-1 border-[#6EA820]'>
                                    <td className="px-3 text-lg clrPrimary font-medium">{index + 1}</td>
                                    <td className="px-3 py-2">
                                        <img src={plant.photo} alt={plant.plantName} className='w-14 h-14 rounded-sm object-cover' />
                                    </td>
                                    <td className="px-3 py-2">
                                        <h4 className='font-medium text-lg'>{plant.plantName}</h4>
                                    </td>
                                    <td className="px-3 py-2">
                                        <p className='clrPrimary text-base'>{plant.category}</p>
                                    </td>
                                    <td className="px-3 py-2">
                                        <p className='clrPrimary text-base'>{plant.careLevel}</p>
                                    </td>
                                    <td className="px-3 py-2">
                                        <p>{plant.wateringFrequency}</p>
                                    </td>
                                    <td className="px-3 py-2">
                                        <p className='font-semibold clrPrimary text-base'>{plant.healthStatus}</p>
                                    </td>
                                    <td className="px-3 py-2">
                                        <Link to={`/plants/${plant._id}`} title="View details" className="p-2 rounded-sm bg-clrPrimary text-white inline-block">
                                            <FaEye size={20} />
                                        </Link>
                                    </td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AllPlants;