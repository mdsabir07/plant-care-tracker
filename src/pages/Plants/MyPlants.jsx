import React, { useEffect, useState, useContext } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../../provider/AuthContexts';
import { useNavigate } from 'react-router-dom';  // Import useNavigate from react-router-dom
import { GrUpdate } from "react-icons/gr";
import { MdDelete } from "react-icons/md";

const MyPlants = () => {
    const { user } = useContext(AuthContext);
    const [plants, setPlants] = useState([]);
    const navigate = useNavigate();  // Initialize useNavigate

    useEffect(() => {
        if (user?.email) {
            fetch(`http://localhost:3000/plants?email=${user.email}`)
                .then(res => res.json())
                .then(data => setPlants(data))
                .catch(err => {
                    console.error("Error fetching plants", err);
                    Swal.fire({
                        title: "Error fetching plants!",
                        icon: "error",
                        draggable: true,
                    });
                });
        }
    }, [user]);

    const handleUpdate = (id) => {
        // Navigate to the update page using the plant's ID
        navigate(`/updateplant/${id}`);
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: "Are you sure you want to delete this plant?",
            showCancelButton: true,
            confirmButtonText: 'Yes, delete it!',
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:3000/plants/${id}`, {
                    method: 'DELETE',
                })
                    .then(res => res.json())
                    .then(() => {
                        setPlants(plants.filter(plant => plant._id !== id));
                        Swal.fire('Deleted!', '', 'success');
                    })
                    .catch(err => Swal.fire('Error deleting plant', '', 'error'));
            }
        });
    };

    return (
        <div className='container flex flex-col justify-center p-4 mx-auto md:p-8'>
            <h2 className="mt-6 md:mt-10 mb-6 md:mb-12 text-4xl font-bold leading-none text-center sm:text-5xl">
                All plants : <span className='clrPrimary'>{plants?.length}</span>
            </h2>
            {plants.length === 0 ? (
                <p>No plants found</p>
            ) : (
                <>
                    <div className="overflow-x-auto">
                        <table className="table">
                            <tbody>
                                {/* row 1 */}
                                {plants.map((plant) => (
                                    <tr key={plant._id} className='p-3 border-1 border-[#579D55] rounded-lg mt-5 flex items-center justify-between gap-2'>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar">
                                                    <div className="mask mask-squircle h-12 w-12">
                                                        <img
                                                            src={plant.photo}
                                                            alt={plant.plantName} />
                                                    </div>
                                                </div>

                                                <div>
                                                    <div className="font-bold">{plant.plantName}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            {plant.category}
                                        </td>
                                        <td>
                                            {plant.healthStatus}
                                        </td>
                                        <td>{plant.wateringFrequency}</td>
                                        <th className='flex gap-2'>
                                            <button
                                                onClick={() => handleUpdate(plant._id)}
                                                title='Update'
                                                className='p-2 rounded-sm flex justify-center items-center bg-clrPrimary text-white cursor-pointer'>
                                                <GrUpdate size={20} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(plant._id)}
                                                title='Delete'
                                                className='p-2 rounded-sm flex justify-center items-center bg-red-600 text-white cursor-pointer'>
                                                <MdDelete size={20} />
                                            </button>
                                        </th>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </>
            )}
        </div>
    );
};

export default MyPlants;
