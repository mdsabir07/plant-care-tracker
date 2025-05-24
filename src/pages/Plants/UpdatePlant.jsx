import React from 'react';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';

const UpdatePlant = () => {
    const { _id, photo, plantName, Description, category, wateringFrequency, lastWateredDate, nextWateredDate, healthStatus, userName, email, careLevel } = useLoaderData();
    const handleUpdatePlant = e => {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);
        const updatePlant = Object.fromEntries(formData.entries());
        console.log(updatePlant);

        // send updated coffee to the db
        fetch(`https://b11a10-server-side-mdsabir07.vercel.app/plants/${_id}`, {
            method: "PUT",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(updatePlant)
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount) {
                    Swal.fire({
                        position: "center",
                        icon: "success",
                        title: `Successfully updated data!`,
                        showConfirmButton: false,
                        timer: 1500
                    });
                }
            })
    }
    return (
        <div className='px-8 lg:px-28 py-6 lg:py-18'>
            <h1 className='mt-6 md:mt-10 mb-6 md:mb-12 text-4xl font-bold leading-none text-center sm:text-5xl'>Update Plant</h1>

            <form onSubmit={handleUpdatePlant} className="flex flex-col mx-auto shadow-lg p-0 lg:p-6 w-full lg:w-8/12 space-y-12">
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-full">
                        <label className="text-sm">Photo URL</label>
                        <input defaultValue={photo} name='photo' type="text" placeholder="Enter Photo URL" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full">
                        <label className="text-sm">Plant Name</label>
                        <input defaultValue={plantName} name='plantName' type="text" placeholder="Enter Plant Name" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>


                    <div className="col-span-full">
                        <label className="text-sm">Description</label>
                        <textarea defaultValue={Description} name='Description' placeholder="Description" rows={2} className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3"></textarea>
                    </div>

                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Category</label>
                        <input defaultValue={category} name='wateringFrequency' type="text" placeholder="category" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>

                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Care Level</label>
                        <input defaultValue={careLevel} name='wateringFrequency' type="text" placeholder="Care Level" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Watering Frequency</label>
                        <input defaultValue={wateringFrequency} name='wateringFrequency' type="text" placeholder="(e.g., every 3 days)" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>

                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Last Watered Date</label>
                        <input defaultValue={lastWateredDate} name='lastWateredDate' type="date" placeholder="Last Watered Date" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Next Watered Date</label>
                        <input defaultValue={nextWateredDate} name='nextWateredDate' type="date" placeholder="Next Watered Date" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">Health Status</label>
                        <input defaultValue={healthStatus} name='healthStatus' type="text" placeholder="Health Status" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">User Name</label>
                        <input defaultValue={userName} name='userName' type="text" placeholder="User Name" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>
                    <div className="col-span-full sm:col-span-6">
                        <label className="text-sm">User Email</label>
                        <input defaultValue={email} name='email' type="email" placeholder="User Email" className="w-full border-1 border-[#00A63E] rounded-sm focus:outline-0 p-3" />
                    </div>

                    <button type="submit" className="cursor-pointer px-8 col-span-full text-2xl py-2 w-full font-semibold rounded bg-clrPrimary text-white">Update Plant</button>
                </div>
            </form>

        </div>
    );
};

export default UpdatePlant;