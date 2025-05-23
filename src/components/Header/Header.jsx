import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom'; // Correct import for react-router v6+
import ThemeToggle from '../ThemeToggle';
import Swal from 'sweetalert2';
import { AuthContext } from '../../provider/AuthContexts';
import logo from '../../assets/PlantCare_Logo.png';

const Header = () => {
    const { user, logOut } = useContext(AuthContext);
    const { photo, name } = user || {};

    const handleLogOut = () => {
        logOut()
            .then(() => {
                Swal.fire({
                    position: "center",
                    icon: "success",
                    title: `LogOut successful!`,
                    showConfirmButton: false,
                    timer: 1500
                });
            })
            .catch(error => {
                console.log(error);
            })
    };

    const navLinks = (
        <>
            <li><NavLink to="/">Home</NavLink></li>
            <li><NavLink to="/addplant">Add Plant</NavLink></li>
            <li><NavLink to="/myplants">My Plants</NavLink></li>
            <li><NavLink to="/allplants">All Plants</NavLink></li>
        </>
    );

    const userLinks = (
        <>
            {user?.email ? (
                <>
                    <Link to="/myplants">
                        <img
                            src={photo}
                            alt={name || 'User'}
                            title={name || 'User'}
                            className="h-10 w-10 rounded-full"
                        />
                    </Link>
                    <Link onClick={handleLogOut}>LogOut</Link>
                </>
            ) : (
                <>
                    <NavLink to="/signin">Login</NavLink>
                    <NavLink to="/signup">Register</NavLink>
                </>
            )}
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
                        {userLinks}
                    </ul>
                </div>
                <Link to="/">
                    <img src={logo} alt="Logo" className="max-w-30 md:max-w-40" />
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {navLinks}
                </ul>
            </div>
            <div className="navbar-end gap-6">
                <div className="hidden lg:flex lg:items-center gap-5">
                    {userLinks}
                </div>
                <ThemeToggle />
            </div>
        </div>
    );
};

export default Header;