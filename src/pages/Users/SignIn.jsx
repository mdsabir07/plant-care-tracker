import React from 'react';
import { Link } from 'react-router';

const SignIn = () => {

    const handleSignIn = e => {
        e.preventDefault();
        const form = e.target;
        console.log(form)
    }
    return (
        <div className="flex items-center justify-center text-center">
            <form onSubmit={handleSignIn} className="flex flex-col w-full max-w-lg p-12 rounded shadow-lg">
                <h1 className='text-4xl font-bold'>Sing In</h1>
                <label htmlFor="email" className="self-start text-xs font-semibold">Email</label>
                <input id="email" type="email" name='email' className="flex items-center h-12 px-4 mt-2 rounded focus:outline-none focus:ring-2 border-1 border-[#00A63E]" />
                <label htmlFor="password" className="self-start mt-3 text-xs font-semibold">Password</label>
                <input id="password" type="password" name='password' className="flex items-center h-12 px-4 mt-2 rounded focus:outline-none focus:ring-2 border-1 border-[#00A63E]" />
                <button type="submit" className="cursor-pointer w-full bg-clrPrimary flex items-center justify-center h-12 px-6 mt-8 text-sm font-semibold rounded">Sign up</button>
                <div className="flex justify-center mt-6 space-x-2 text-xs">
                    <span className="">Don't have an account?</span>
                    <Link to="/signup" className="clrPrimary">Sign Up</Link>
                </div>
            </form>
        </div>
    );
};

export default SignIn;