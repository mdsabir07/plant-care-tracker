import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../../provider/AuthContexts';
import Swal from 'sweetalert2';

const SignUp = () => {
    const { createUser } = use(AuthContext);

    const handleSignUp = e => {
        e.preventDefault();
        const form = e.target;
        console.log(form);

        const formData = new FormData(form);
        const { email, password, ...restFormData } = Object.fromEntries(formData.entries());

        // creating user to firebase
        createUser(email, password)
            .then(res => {
                console.log(res.user);
                const userProfile = {
                    email,
                    name,
                    ...restFormData,
                    creationTime: res.user?.metadata?.creationTime,
                    lastSignInTime: res.user?.metadata?.lastSignInTime
                }

                // save the profile information to DB
                fetch('http://localhost:3000/users', {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json'
                    },
                    body: JSON.stringify(userProfile)
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.insertedId) {
                            Swal.fire({
                                position: "center",
                                icon: "success",
                                title: `Successfully updated user data to the database!`,
                                showConfirmButton: false,
                                timer: 1500
                            });
                        }
                    })
            })
            .catch(error => {
                console.log(error);
            })
    }
    return (
        <div className="flex items-center justify-center text-center">
            <form onSubmit={handleSignUp} className="flex flex-col w-full max-w-lg p-12 rounded shadow-lg">
                <h1 className='text-4xl font-bold'>Sing up</h1>
                <label htmlFor="name" className="self-start text-xs font-semibold">Name</label>
                <input id="name" type="text" name='name' className="flex items-center h-12 px-4 mt-2 rounded  focus:outline-none focus:ring-2 border-1 border-[#00A63E]" />
                <label htmlFor="address" className="self-start text-xs font-semibold">Address</label>
                <input id="address" type="text" name='address' className="flex items-center h-12 px-4 mt-2 rounded focus:outline-none focus:ring-2 border-1 border-[#00A63E]" />
                <label htmlFor="phone" className="self-start text-xs font-semibold">Phone</label>
                <input id="phone" type="text" name='phone' className="flex items-center h-12 px-4 mt-2 rounded focus:outline-none focus:ring-2 border-1 border-[#00A63E]" />
                <label htmlFor="photo" className="self-start text-xs font-semibold">Photo URL</label>
                <input id="photo" type="text" name='photo' className="flex items-center h-12 px-4 mt-2 rounded focus:outline-none focus:ring-2 border-1 border-[#00A63E]" />
                <label htmlFor="email" className="self-start text-xs font-semibold">Email</label>
                <input id="email" type="email" name='email' className="flex items-center h-12 px-4 mt-2 rounded focus:outline-none focus:ring-2 border-1 border-[#00A63E]" />
                <label htmlFor="password" className="self-start mt-3 text-xs font-semibold">Password</label>
                <input id="password" type="password" name='password' className="flex items-center h-12 px-4 mt-2 rounded focus:outline-none focus:ring-2 border-1 border-[#00A63E]" />
                <button type="submit" className="cursor-pointer w-full bg-clrPrimary flex items-center justify-center h-12 px-6 mt-8 text-sm font-semibold rounded">Sign up</button>
                <div className="flex justify-center mt-6 space-x-2 text-xs">
                    <span className="">Already have an account?</span>
                    <Link to="/signin" className="clrPrimary">Sign In</Link>
                </div>
            </form>
        </div>
    );
};

export default SignUp;