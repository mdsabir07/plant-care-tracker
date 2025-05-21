import React from 'react';
import ThemeToggle from '../ThemeToggle'; // Ensure this path is correct
import { Link, NavLink } from 'react-router';
import logo from '../../assets/PlantCare_Logo.png';

const Header = () => {
    const navLinks = (
        <>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/addplant">Add Plant</NavLink></li>
            <li><NavLink to="/myplants">My Plants</NavLink></li>
            <li><NavLink to="/allplants">All Plants</NavLink></li>
        </>
    );

    return (
        <div className="navbar shadow-sm">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                        </svg>
                    </div>
                    <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {navLinks}
                    </ul>
                </div>
                <Link to="/">
                    <img src={logo} alt="Logo" className='max-w-40' />
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {navLinks}
                </ul>
            </div>
            <div className="navbar-end gap-6">
                <NavLink to="/signin">SignIn</NavLink>
                <NavLink to="/signup">SignUp</NavLink>
                <ThemeToggle />
            </div>
        </div>
    );
};

export default Header;
