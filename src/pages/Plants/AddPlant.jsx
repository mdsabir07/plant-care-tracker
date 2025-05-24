import React from 'react';
import { useContext } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../../provider/AuthContexts';

const AddPlant = () => {

    const { user } = useContext(AuthContext); // Get the logged-in user

    const handleAddPlant = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newPlant = Object.fromEntries(formData.entries());

        // Add user email or ID to the new plant object
        newPlant.userEmail = user.email; // or use user.uid if you're using user IDs

        console.log(newPlant);

        // Send plant data to DB
        fetch('https://b11a10-server-side-mdsabir07.vercel.app/plants', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newPlant),
        })
            .then((res) => res.json())
            .then((data) => {
                console.log("After adding plant for send to db", data);

                Swal.fire({
                    title: "Plant data added successfully to the database!",
                    icon: "success",
                    draggable: true,
                });

                form.reset();
            })
            .catch((err) => {
                console.log("Error while adding plant", err);
                Swal.fire({
                    title: "Something went wrong!",
                    icon: "error",
                    draggable: true,
                });
            });
    };
    return (
        <div className='px-8 lg:px-28 py-6 lg:py-18'>
            <h1 className='mt-6 md:mt-10 mb-6 md:mb-12 text-4xl font-bold leading-none text-center sm:text-5xl'>Add New Plant</h1>

            <form onSubmit={handleAddPlant} className="flex flex-col mx-auto shadow-lg p-0 lg:p-6 w-full lg:w-8/12 space-y-12">
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-full">
                        <label className="text-sm">Photo URL</label>
                        <input name='photo' type="text" placeholder="Enter Photo URL" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full">
                        <label className="text-sm">Plant Name</label>
                        <input name='plantName' type="text" placeholder="Enter Plant Name" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>


                    <div className="col-span-full">
                        <label className="text-sm">Description</label>
                        <textarea name='Description' placeholder="Description" rows={2} className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3"></textarea>
                    </div>

                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Category</label>
                        <select defaultValue="Select a category" name='category' className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3">
                            <option disabled={true}>Select a category</option>
                            <option>Succulents</option>
                            <option>Ferns</option>
                            <option>Tropical plants</option>
                            <option>Bonsai</option>
                            <option>Flowering</option>
                        </select>
                    </div>

                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Care Level</label>
                        <select defaultValue="Select Care Level" name='careLevel' className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3">
                            <option disabled={true}>Select Care Level</option>
                            <option>Easy</option>
                            <option>Moderate</option>
                            <option>Difficult</option>
                        </select>
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Watering Frequency</label>
                        <input name='wateringFrequency' type="text" placeholder="(e.g., every 3 days)" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>

                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Last Watered Date</label>
                        <input name='lastWateredDate' type="date" placeholder="Last Watered Date" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Next Watered Date</label>
                        <input name='nextWateredDate' type="date" placeholder="Next Watered Date" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Health Status</label>
                        <input name='healthStatus' type="text" placeholder="Health Status" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">User Name</label>
                        <input name='userName' type="text" placeholder="User Name" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">User Email</label>
                        <input name='email' type="email" placeholder="User Email" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>

                    <button type="submit" className="cursor-pointer px-8 col-span-full text-2xl py-2 w-full font-semibold rounded bg-clrPrimary text-white">Add Plant</button>
                </div>
            </form>

        </div>
    );
};

export default AddPlant;