import React from 'react';

const Newsletter = () => {
    return (
        <div className="container flex flex-col justify-center p-4 mx-auto md:p-16 bg-clrPrimary">
            <h2 className="mb-12 text-4xl font-bold leading-none text-center sm:text-5xl">
                Stay Updated on Plant Care!
            </h2>
            <p className="text-lg mb-6 text-center">
                Sign up for our newsletter and receive the latest plant care tips, tricks, and special offers straight to your inbox!
            </p>
            <div className="max-w-lg mx-auto flex justify-center items-center">
                <div className="p-3 w-64 rounded-l-lg border-2 border-white">
                    {/* <p className="">Subscribe to our newsletter!</p> */}
                    <input type="text" placeholder='Subscribe to our newsletter!' className='focus:outline-0 w-full' />
                </div>
                <button className="p-3 border-2 border-white rounded-r-lg font-semibold cursor-pointer">
                    Subscribe
                </button>
            </div>
        </div>
    );
};

export default Newsletter;
