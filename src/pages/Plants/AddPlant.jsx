import React from 'react';
import Swal from 'sweetalert2';

const AddPlant = () => {

    const handleAddPlant = e => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const newPlant = Object.fromEntries(formData.entries());
        console.log(newPlant);

        // Send plant data to db
        fetch('http://localhost:3000/plants', {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(newPlant)

        })
            .then(res => res.json())
            .then(data => {
                console.log("After adding plant for send to db", data);
                // if (data.insertedId) {
                Swal.fire({
                    title: "Plant data added successfully to the database!",
                    icon: "success",
                    draggable: true
                });

                // }

                form.reset();
            })
    }
    return (
        <div className='px-28 py-18'>
            <div className='px-18 text-center'>
                <h1 className='text-5xl font-bold'>Add New Plant</h1>
            </div>

            <form onSubmit={handleAddPlant} className="flex flex-col mx-auto shadow-lg p-6 w-full md:w-8/12 space-y-12">
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-full">
                        <label className="text-sm">Photo URL</label>
                        <input name='photo' type="text" placeholder="Enter Photo URL" className="w-full border-1 border-[#6EA820] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full">
                        <label className="text-sm">Plant Name</label>
                        <input name='plantName' type="text" placeholder="Enter Plant Name" className="w-full border-1 border-[#6EA820] rounded-sm focus:outline-0 p-3" />
                    </div>


                    <div className="col-span-full">
                        <label className="text-sm">Description</label>
                        <textarea name='Description' placeholder="Description" rows={2} className="w-full border-1 border-[#6EA820] rounded-sm focus:outline-0 p-3"></textarea>
                    </div>

                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Category</label>
                        <select defaultValue="Select a category" name='category' className="w-full border-1 border-[#6EA820] rounded-sm focus:outline-0 p-3">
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
                        <select defaultValue="Select Care Level" name='category' className="w-full border-1 border-[#6EA820] rounded-sm focus:outline-0 p-3">
                            <option disabled={true}>Select Care Level</option>
                            <option>Easy</option>
                            <option>Moderate</option>
                            <option>Difficult</option>
                        </select>
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Watering Frequency</label>
                        <input name='wateringFrequency' type="text" placeholder="(e.g., every 3 days)" className="w-full border-1 border-[#6EA820] rounded-sm focus:outline-0 p-3" />
                    </div>

                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Last Watered Date</label>
                        <input name='lastWateredDate' type="date" placeholder="Last Watered Date" className="w-full border-1 border-[#6EA820] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Next Watered Date</label>
                        <input name='nextWateredDate' type="date" placeholder="Next Watered Date" className="w-full border-1 border-[#6EA820] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Health Status</label>
                        <input name='healthStatus' type="text" placeholder="Health Status" className="w-full border-1 border-[#6EA820] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">User Name</label>
                        <input name='userName' type="text" placeholder="User Name" className="w-full border-1 border-[#6EA820] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">User Email</label>
                        <input name='userEmail' type="email" placeholder="User Email" className="w-full border-1 border-[#6EA820] rounded-sm focus:outline-0 p-3" />
                    </div>

                    <button type="submit" className="cursor-pointer px-8 col-span-full text-2xl py-2 w-full font-semibold rounded bg-clrPrimary text-white">Add Plant</button>
                </div>
            </form>

        </div>
    );
};

export default AddPlant;